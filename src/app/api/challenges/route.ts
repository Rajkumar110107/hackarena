import { NextRequest } from "next/server";
import { ChallengeEngine } from "@/lib/challenges/challenge-engine";
import { createApiSuccess, createApiError, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { Category, Difficulty } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`challenges_list_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Try again in ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const category = (searchParams.get("category") as Category) || undefined;
    const difficulty = (searchParams.get("difficulty") as Difficulty) || undefined;
    const search = searchParams.get("search") || undefined;
    const tag = searchParams.get("tag") || undefined;

    const challenges = ChallengeEngine.getChallenges({
      category,
      difficulty,
      search,
      tag,
    });

    return createApiSuccess(challenges, "Challenges retrieved successfully", {
      total: challenges.length,
    });
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "Failed to fetch challenges repository.",
      500
    );
  }
}
