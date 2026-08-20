export type BadgeTier = "bronze" | "silver" | "gold" | "platinum" | "legendary";

export interface Badge {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly name?: string;
  readonly description: string;
  readonly iconName: string;
  readonly icon?: string;
  readonly tier: BadgeTier;
  readonly category: "general" | "web" | "recon" | "crypto" | "forensics" | "linux" | "pwn" | "streak" | "mastery";
  readonly xpReward: number;
  readonly criteria: string;
  readonly unlockCondition: string;
  readonly isUnlocked: boolean;
  readonly unlockedAt?: string;
  readonly currentProgress?: number;
  readonly targetProgress?: number;
}

export type XPSource =
  | "challenge_solve"
  | "lab_complete"
  | "lab_step_complete"
  | "streak_bonus"
  | "first_blood"
  | "daily_challenge"
  | "hint_deduction";

export interface XPEvent {
  readonly id: string;
  readonly userId: string;
  readonly amount: number;
  readonly source: XPSource;
  readonly referenceId: string;
  readonly referenceTitle?: string;
  readonly timestamp: string;
}

export type RankTitle =
  | "Script Novice"
  | "Byte Explorer"
  | "Vulnerability Hunter"
  | "Security Specialist"
  | "Exploit Analyst"
  | "Cyber Sentinel"
  | "HackArena Grandmaster";

export interface RankInfo {
  readonly currentRank: RankTitle;
  readonly nextRank?: RankTitle;
  readonly currentXP: number;
  readonly xpToNextRank: number;
  readonly progressPercentage: number;
  readonly level: number;
}

export interface LeaderboardEntry {
  readonly rank: number;
  readonly userId: string;
  readonly username: string;
  readonly displayName: string;
  readonly avatarUrl?: string;
  readonly totalXP: number;
  readonly solvedChallengesCount: number;
  readonly completedLabsCount: number;
  readonly streakDays: number;
  readonly badgesCount: number;
  readonly currentRank: RankTitle;
  readonly countryCode?: string;
}
