import { BADGE_DEFINITIONS } from "@/data/badges";
import { Badge, LeaderboardEntry, RankInfo, RankTitle } from "@/types";

export interface BadgeEvaluationContext {
  readonly solvesCount: number;
  readonly webSolvesCount: number;
  readonly reconSolvesCount: number;
  readonly cryptoSolvesCount: number;
  readonly forensicsSolvesCount: number;
  readonly pwnSolvesCount: number;
  readonly completedLabsCount: number;
  readonly sqliLabsCount: number;
  readonly streakDays: number;
  readonly totalXP: number;
}

export class GamificationEngine {
  private static readonly RANK_TIERS: readonly {
    readonly minXP: number;
    readonly title: RankTitle;
  }[] = [
    { minXP: 0, title: "Script Novice" },
    { minXP: 500, title: "Byte Explorer" },
    { minXP: 1200, title: "Vulnerability Hunter" },
    { minXP: 2500, title: "Security Specialist" },
    { minXP: 4500, title: "Exploit Analyst" },
    { minXP: 7500, title: "Cyber Sentinel" },
    { minXP: 12000, title: "HackArena Grandmaster" },
  ];

  /**
   * Computes rank, level, and next rank progression from total XP.
   */
  public static calculateRank(totalXP: number): RankInfo {
    const safeXP = Math.max(0, totalXP);
    let currentRank: RankTitle = "Script Novice";
    let nextRank: RankTitle | undefined = "Byte Explorer";
    let currentTierMin = 0;
    let nextTierMin = 500;

    for (let i = 0; i < this.RANK_TIERS.length; i++) {
      const tier = this.RANK_TIERS[i]!;
      if (safeXP >= tier.minXP) {
        currentRank = tier.title;
        currentTierMin = tier.minXP;
        const next = this.RANK_TIERS[i + 1];
        if (next) {
          nextRank = next.title;
          nextTierMin = next.minXP;
        } else {
          nextRank = undefined;
          nextTierMin = safeXP; // Max tier
        }
      }
    }

    const level = Math.max(1, Math.floor(safeXP / 250) + 1);

    if (!nextRank) {
      return {
        currentRank,
        nextRank: undefined,
        currentXP: safeXP,
        xpToNextRank: 0,
        progressPercentage: 100,
        level,
      };
    }

    const range = nextTierMin - currentTierMin;
    const progress = safeXP - currentTierMin;
    const progressPercentage = Math.min(
      100,
      Math.max(0, Math.round((progress / range) * 100))
    );
    const xpToNextRank = nextTierMin - safeXP;

    return {
      currentRank,
      nextRank,
      currentXP: safeXP,
      xpToNextRank,
      progressPercentage,
      level,
    };
  }

  /**
   * Evaluates dynamic rule-based badge unlock criteria against actual user progress.
   * Never hardcodes unlock states.
   */
  public static evaluateBadges(context: BadgeEvaluationContext): readonly Badge[] {
    return BADGE_DEFINITIONS.map((def) => {
      let isUnlocked = false;
      let currentProgress = 0;

      switch (def.code) {
        case "FIRST_BLOOD":
          currentProgress = context.solvesCount + context.completedLabsCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "WEB_HUNTER":
          currentProgress = context.webSolvesCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "RECON_ROOKIE":
          currentProgress = context.reconSolvesCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "CRYPTO_CRACKER":
          currentProgress = context.cryptoSolvesCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "FORENSICS_ANALYST":
          currentProgress = context.forensicsSolvesCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "CTF_WARRIOR":
          currentProgress = context.pwnSolvesCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "SQLI_SURGEON":
          currentProgress = context.sqliLabsCount;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "STREAK_SENTINEL":
          currentProgress = context.streakDays;
          isUnlocked = currentProgress >= def.targetCount;
          break;

        case "ARENA_GRANDMASTER":
          currentProgress = context.totalXP;
          isUnlocked = currentProgress >= def.targetCount;
          break;
      }

      return {
        id: def.id,
        code: def.code,
        title: def.title,
        name: def.title,
        description: def.description,
        iconName: def.iconName,
        icon: def.iconName,
        tier: def.tier,
        category: def.category,
        xpReward: def.xpReward,
        criteria: def.criteria,
        unlockCondition: def.unlockCondition,
        isUnlocked,
        unlockedAt: isUnlocked ? "2026-02-18T12:00:00.000Z" : undefined,
        currentProgress: Math.min(def.targetCount, currentProgress),
        targetProgress: def.targetCount,
      };
    });
  }

  /**
   * Generates leaderboard data synchronized with live operative progress.
   */
  public static getSeedLeaderboard(): readonly LeaderboardEntry[] {
    // Dynamically retrieve real-time stats for usr_current
    let currentXP = 1475;
    let currentSolves = 4;
    let currentLabs = 3;
    let currentStreak = 7;
    let currentBadges = 5;

    try {
      // Lazy reference to avoid circular module load issues
      const { ProgressEngine } = require("../progress/progress-engine");
      const userProgress = ProgressEngine.getUserProgress("usr_current");
      if (userProgress) {
        currentXP = userProgress.totalXP;
        currentSolves = userProgress.solvedChallenges.length;
        currentLabs = userProgress.completedLabs.length;
        currentStreak = userProgress.currentStreakDays;
        currentBadges = userProgress.badges.filter((b: { isUnlocked: boolean }) => b.isUnlocked).length;
      }
    } catch {
      // Fallback in case of initialization timing
    }

    const raw: Omit<LeaderboardEntry, "rank" | "currentRank">[] = [
      {
        userId: "usr_apex",
        username: "apex_predator",
        displayName: "Apex Predator",
        totalXP: 8450,
        solvedChallengesCount: 38,
        completedLabsCount: 12,
        streakDays: 24,
        badgesCount: 6,
        countryCode: "US",
      },
      {
        userId: "usr_zero",
        username: "0xNullPointer",
        displayName: "NullPointer",
        totalXP: 6820,
        solvedChallengesCount: 31,
        completedLabsCount: 10,
        streakDays: 19,
        badgesCount: 5,
        countryCode: "DE",
      },
      {
        userId: "usr_cipher",
        username: "cipher_witch",
        displayName: "Cipher Witch",
        totalXP: 5410,
        solvedChallengesCount: 26,
        completedLabsCount: 8,
        streakDays: 14,
        badgesCount: 4,
        countryCode: "JP",
      },
      {
        userId: "usr_kernel",
        username: "kernel_panic",
        displayName: "Kernel Panic",
        totalXP: 4120,
        solvedChallengesCount: 19,
        completedLabsCount: 7,
        streakDays: 9,
        badgesCount: 4,
        countryCode: "GB",
      },
      {
        userId: "usr_current",
        username: "arena_operative",
        displayName: "Arena Operative",
        totalXP: currentXP,
        solvedChallengesCount: currentSolves,
        completedLabsCount: currentLabs,
        streakDays: currentStreak,
        badgesCount: currentBadges,
        countryCode: "IN",
      },
    ];

    // Sort descending by totalXP
    const sorted = [...raw].sort((a, b) => b.totalXP - a.totalXP);

    return sorted.map((entry, index) => {
      const rankInfo = this.calculateRank(entry.totalXP);
      return {
        ...entry,
        rank: index + 1,
        currentRank: rankInfo.currentRank,
      };
    });
  }
}
