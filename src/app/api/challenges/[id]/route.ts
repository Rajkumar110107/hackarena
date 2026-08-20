import { NextRequest } from "next/server";
import { ChallengeEngine } from "@/lib/challenges/challenge-engine";
import { createApiSuccess, createApiError, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(req: NextRequest, { params }: Params) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`challenge_detail_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Try again in ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const { id } = params;
    if (!id) {
      return createApiError("BAD_REQUEST", "Challenge ID parameter is required.", 400);
    }

    const challenge = ChallengeEngine.getChallengeById(id);
    if (!challenge) {
      return createApiError(
        "NOT_FOUND",
        `Challenge with identifier '${id}' was not found.`,
        404
      );
    }

    return createApiSuccess(challenge, "Challenge details retrieved successfully.");
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "Failed to retrieve challenge details.",
      500
    );
  }
}
