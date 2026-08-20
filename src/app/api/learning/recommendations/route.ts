import { NextRequest } from "next/server";
import { createApiError, createApiSuccess, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { SmartLearningEngine } from "@/lib/learning/smart-learning-engine";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`recommendations_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Please wait ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const supabase = createClient();
    const { data: authData } = await supabase.auth.getUser();

    if (authData.user) {
      const recommendations = await SmartLearningEngine.getRecommendationsAsync(
        supabase,
        authData.user.id
      );
      return createApiSuccess(
        recommendations,
        "Smart learning recommendations generated successfully from user progress."
      );
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId") || "usr_current";
    const recommendations = await SmartLearningEngine.getRecommendations(userId);
    return createApiSuccess(recommendations, "Guest smart learning recommendations generated successfully.");
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    console.error("[Smart Learning API Error]:", errorMessage);
    return createApiError("INTERNAL_ERROR", "Failed to generate smart learning recommendations.", 500);
  }
}
