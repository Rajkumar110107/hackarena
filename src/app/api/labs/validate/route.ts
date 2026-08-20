import { NextRequest } from "next/server";
import { createApiError, createApiSuccess, getClientIp, LabValidationSchema } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { LabEngine } from "@/lib/labs/lab-engine";
import { ProgressEngine } from "@/lib/progress/progress-engine";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`lab_validate_${ip}`, 1);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Please wait ${Math.ceil(rateCheck.resetInMs / 1000)} seconds before dispatching another lab request.`,
      429
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return createApiError(
      "MALFORMED_JSON",
      "Request body must be a valid JSON object.",
      400
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return createApiError(
      "INVALID_REQUEST",
      "Request body must contain labId, stepId, method, and endpoint.",
      400
    );
  }

  const parseResult = LabValidationSchema.safeParse(rawBody);

  if (!parseResult.success) {
    const details = parseResult.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`);
    return createApiError("VALIDATION_ERROR", "Invalid lab validation request payload.", 400, details);
  }

  const { labId, stepId } = parseResult.data;

  // Lab existence check
  const labExists = LabEngine.getLabById(labId);
  if (!labExists) {
    return createApiError(
      "NOT_FOUND",
      `WebSecLab with identifier '${labId}' was not found.`,
      404
    );
  }

  // Step existence check
  const stepExists = labExists.steps.some((s) => s.id === stepId);
  if (!stepExists) {
    return createApiError(
      "NOT_FOUND",
      `Step '${stepId}' does not exist on laboratory '${labId}'.`,
      404
    );
  }

  // Derive identity from authenticated Supabase session
  const supabase = createClient();
  const { data: authData } = await supabase.auth.getUser();
  const authenticatedUserId = authData.user?.id || "usr_current";

  try {
    const labResult = LabEngine.validateStep({
      ...parseResult.data,
      userId: authenticatedUserId,
    });

    // Record lab step persistence in database if authenticated
    if (authData.user && labResult.correct) {
      try {
        await supabase.from("lab_progress").upsert(
          {
            user_id: authenticatedUserId,
            lab_id: labId,
            step_id: stepId,
            completed: true,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,lab_id,step_id" }
        );

        if (labResult.isLabCompleted) {
          await ProgressEngine.recordSolveAsync(supabase, authenticatedUserId, {
            id: labExists.id,
            type: "lab",
            title: labExists.title,
            category: labExists.category,
            xpEarned: labExists.points,
            solvedAt: new Date().toISOString(),
            attemptsCount: 1,
          });
        }
      } catch {
        // Non-blocking persistence error fallback
      }
    }

    return createApiSuccess(
      labResult,
      labResult.message,
      undefined,
      200
    );
  } catch {
    return createApiError("INTERNAL_ERROR", "An error occurred executing the sandbox validation step.", 500);
  }
}
