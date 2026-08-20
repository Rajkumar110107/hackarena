import { NextRequest } from "next/server";
import { AIMentorRequestSchema, createApiError, createApiSuccess, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { AIMentorEngine } from "@/lib/ai/ai-mentor-engine";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`mentor_${ip}`, 2);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `AI Mentor rate limit exceeded. Please wait ${Math.ceil(rateCheck.resetInMs / 1000)} seconds before requesting more guidance.`,
      429
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return createApiError("MALFORMED_JSON", "Request body must be a valid JSON object.", 400);
  }

  const parseResult = AIMentorRequestSchema.safeParse(rawBody);

  if (!parseResult.success) {
    const details = parseResult.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`);
    return createApiError("VALIDATION_ERROR", "Invalid mentor request parameters.", 400, details);
  }

  try {
    const aiGuidance = await AIMentorEngine.generateGuidance(parseResult.data);
    return createApiSuccess(aiGuidance, "Mentor guidance generated successfully.");
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.error("[AI Mentor API Error]:", errorMessage);
    return createApiError("INTERNAL_ERROR", "Failed to generate AI mentor guidance.", 500);
  }
}
