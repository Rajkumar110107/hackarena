import { Category } from "./challenges";
import { LabCategory } from "./labs";
import { Badge, RankInfo, XPEvent } from "./gamification";

export interface CategoryProgress {
  readonly category: Category | LabCategory;
  readonly solvedCount: number;
  readonly totalCount: number;
  readonly totalXPEarned: number;
  readonly percentage: number;
}

export interface SolvedItemRecord {
  readonly id: string;
  readonly type: "challenge" | "lab";
  readonly title: string;
  readonly category: string;
  readonly xpEarned: number;
  readonly solvedAt: string;
  readonly attemptsCount: number;
}

export interface UserProgress {
  readonly userId: string;
  readonly username: string;
  readonly displayName: string;
  readonly email?: string;
  readonly avatarUrl?: string;
  readonly bio?: string;
  readonly joinDate: string;
  readonly rankInfo: RankInfo;
  readonly totalXP: number;
  readonly currentStreakDays: number;
  readonly longestStreakDays: number;
  readonly accuracy: number; // Percentage e.g. 82
  readonly lastActiveTimestamp: string;
  readonly solvedChallenges: readonly SolvedItemRecord[];
  readonly completedLabs: readonly SolvedItemRecord[];
  readonly badges: readonly Badge[];
  readonly categoryProgress: readonly CategoryProgress[];
  readonly recentXPEvents: readonly XPEvent[];
}
