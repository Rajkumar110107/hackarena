import { NextRequest } from "next/server";
import { ChallengeSubmissionSchema, createApiError, createApiSuccess, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { ValidationEngine } from "@/lib/validation/validation-engine";
import { ChallengeEngine } from "@/lib/challenges/challenge-engine";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  
  // Rate limit for submissions to prevent brute forcing
  const rateCheck = RateLimiter.checkLimit(`submit_${ip}`, 1);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Too many submission attempts. Please wait ${Math.ceil(rateCheck.resetInMs / 1000)} seconds before trying again.`,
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

  // Handle empty or missing body
  if (!rawBody || typeof rawBody !== "object") {
    return createApiError(
      "INVALID_REQUEST",
      "Request body must contain challengeId and submission.",
      400
    );
  }

  const parseResult = ChallengeSubmissionSchema.safeParse(rawBody);

  if (!parseResult.success) {
    const details = parseResult.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`);
    const isEmpty = parseResult.error.errors.some((e) => e.message.includes("empty"));
    return createApiError(
      isEmpty ? "EMPTY_SUBMISSION" : "VALIDATION_ERROR",
      isEmpty ? "Submission cannot be empty." : "Invalid submission payload structure.",
      400,
      details
    );
  }

  const { challengeId, submission } = parseResult.data;

  // Challenge lookup check
  const challengeExists = ChallengeEngine.getChallengeById(challengeId);
  if (!challengeExists) {
    return createApiError(
      "NOT_FOUND",
      `Challenge with identifier '${challengeId}' was not found.`,
      404
    );
  }

  // Derive identity from authenticated Supabase session, fallback to guest sandbox
  const supabase = createClient();
  const { data: authData } = await supabase.auth.getUser();
  const authenticatedUserId = authData.user?.id || "usr_current";

  try {
    const result = await ValidationEngine.validateSubmission(
      challengeId,
      submission,
      authenticatedUserId,
      supabase
    );

    return createApiSuccess(
      result,
      result.message,
      undefined,
      200
    );
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "An unexpected error occurred processing your submission.",
      500
    );
  }
}
