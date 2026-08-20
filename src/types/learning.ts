import { Difficulty } from "./challenges";

export interface WeakAreaAnalysis {
  readonly category: string;
  readonly categoryDisplayName: string;
  readonly accuracy: number; // 0 - 100 percentage
  readonly solvedCount: number;
  readonly totalAvailable: number;
  readonly averageAttempts: number;
  readonly severity: "high" | "medium" | "low";
  readonly diagnosis: string;
  readonly recommendedRemediation: string;
}

export type LearningStepType =
  | "foundation_lab"
  | "easy_challenge"
  | "progression_challenge";

export interface RecommendedStepItem {
  readonly stepOrder: 1 | 2 | 3;
  readonly stepType: LearningStepType;
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly difficulty: Difficulty;
  readonly points: number;
  readonly url: string;
  readonly rationale: string;
  readonly isCompleted: boolean;
}

export interface CategoryMasteryScore {
  readonly category: string;
  readonly displayName: string;
  readonly accuracy: number;
  readonly completionPercentage: number;
  readonly solvedCount: number;
  readonly totalCount: number;
  readonly masteryScore: number; // 0 - 100
  readonly status: "mastered" | "proficient" | "developing" | "weak" | "unstarted";
}

export interface SmartLearningRecommendations {
  readonly userId: string;
  readonly overallAccuracy: number;
  readonly totalSolvesCount: number;
  readonly weakAreas: readonly WeakAreaAnalysis[];
  readonly primaryWeakArea: WeakAreaAnalysis | null;
  readonly nextRecommendedChallenge: RecommendedStepItem | null;
  readonly nextRecommendedLab: RecommendedStepItem | null;
  readonly learningPathSequence: readonly RecommendedStepItem[];
  readonly aiCoachingNote: string;
  readonly categoryMastery: readonly CategoryMasteryScore[];
  readonly isFallback: boolean;
  readonly generatedAt: string;
}
