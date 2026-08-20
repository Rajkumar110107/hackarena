import { NextRequest } from "next/server";
import { createApiError, createApiSuccess, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { GamificationEngine } from "@/lib/gamification/gamification-engine";
import { createClient } from "@/lib/supabase/server";
import { LeaderboardEntry } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`leaderboard_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Try again in ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const supabase = createClient();
    
    // Query public.user_progress joined with public.profiles sorted by total_xp DESC
    const { data: dbProgress, error } = await supabase
      .from("user_progress")
      .select("user_id, total_xp, solved_challenges, completed_labs, current_streak_days, unlocked_badges, profiles(username, display_name)")
      .order("total_xp", { ascending: false })
      .limit(50);

    if (!error && dbProgress && dbProgress.length > 0) {
      const dbLeaderboard: LeaderboardEntry[] = dbProgress.map((row, index) => {
        const solvedChallenges = Array.isArray(row.solved_challenges) ? row.solved_challenges : [];
        const completedLabs = Array.isArray(row.completed_labs) ? row.completed_labs : [];
        const unlockedBadges = Array.isArray(row.unlocked_badges) ? row.unlocked_badges : [];
        const profile = Array.isArray(row.profiles) ? row.profiles[0] : row.profiles;

        const rankInfo = GamificationEngine.calculateRank(Number(row.total_xp || 0));

        return {
          rank: index + 1,
          userId: row.user_id,
          username: profile?.username || "operative",
          displayName: profile?.display_name || profile?.username || "Operative",
          currentRank: rankInfo.currentRank,
          totalXP: Number(row.total_xp || 0),
          solvedChallengesCount: solvedChallenges.length,
          completedLabsCount: completedLabs.length,
          streakDays: Number(row.current_streak_days || 0),
          badgesCount: unlockedBadges.filter((b: { isUnlocked: boolean }) => b.isUnlocked).length,
        };
      });

      return createApiSuccess(dbLeaderboard, "Database leaderboard rankings retrieved successfully.");
    }

    // Fallback to seed leaderboard if DB returns empty
    const fallbackLeaderboard = GamificationEngine.getSeedLeaderboard();
    return createApiSuccess(fallbackLeaderboard, "Leaderboard retrieved successfully.");
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "Failed to calculate global leaderboard rankings.",
      500
    );
  }
}
