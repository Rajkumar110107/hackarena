export interface RoadmapResource {
  readonly id: string;
  readonly type: "lab" | "challenge";
  readonly title: string;
  readonly difficulty: "easy" | "medium" | "hard" | "expert";
  readonly points: number;
  readonly url: string;
  readonly isCompleted: boolean;
}

export interface RoadmapTopic {
  readonly id: string;
  readonly stageNumber: number;
  readonly title: string;
  readonly summary: string;
  readonly explanation: string;
  readonly prerequisites: readonly string[];
  readonly estimatedHours: number;
  readonly relatedChallengeIds: readonly string[];
  readonly relatedLabIds: readonly string[];
  readonly relatedChallenges: readonly RoadmapResource[];
  readonly relatedLabs: readonly RoadmapResource[];
  readonly completionPercentage: number;
  readonly completedItemsCount: number;
  readonly totalItemsCount: number;
  readonly isUnlocked: boolean;
}
