import { NextRequest } from "next/server";
import { createApiError, createApiSuccess, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { ProgressEngine } from "@/lib/progress/progress-engine";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`progress_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Try again in ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const supabase = createClient();
    const { data: authData } = await supabase.auth.getUser();

    if (authData.user) {
      const progress = await ProgressEngine.getUserProgressAsync(supabase, authData.user.id);
      return createApiSuccess(progress, "User progress snapshot retrieved successfully from database.");
    }

    // Unauthenticated guest snapshot
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId") || "usr_current";
    const progress = ProgressEngine.getUserProgress(userId);

    return createApiSuccess(progress, "Guest progress snapshot retrieved successfully.");
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "Failed to calculate user progress snapshot.",
      500
    );
  }
}
