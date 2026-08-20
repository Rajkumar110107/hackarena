export type AIContextType =
  | "progressive_hint"
  | "challenge_hint"
  | "concept_explanation"
  | "vulnerability_explanation"
  | "lab_guidance"
  | "methodology_guide"
  | "remediation_explanation"
  | "remediation_advice"
  | "code_review"
  | "post_solve_explanation"
  | "next_topic_recommendation";

export interface AISuggestedTopic {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly reason: string;
  readonly difficulty?: "easy" | "medium" | "hard" | "insane";
}

export interface AIRequest {
  readonly contextType: AIContextType;
  readonly prompt: string;
  readonly challengeId?: string;
  readonly labId?: string;
  readonly stepId?: string;
  readonly topicId?: string;
  readonly currentCodeOrPayload?: string;
  readonly previousAttemptsCount?: number;
  readonly requestedHintLevel?: 1 | 2 | 3;
  readonly userId?: string;
  readonly isSolved?: boolean;
}

export interface AIResponse {
  readonly success: boolean;
  readonly guidance: string;
  readonly keyTakeaway?: string;
  readonly recommendedConcepts: readonly string[];
  readonly remediationCode?: string;
  readonly suggestedTopics?: readonly AISuggestedTopic[];
  readonly isFallback: boolean;
  readonly provider: "gemini" | "openai" | "fallback";
  readonly model: string;
  readonly safetyCheck: {
    readonly flagRevealed: false;
    readonly directExploitRevealed: false;
    readonly adheresToEthicalGuidelines: true;
    readonly promptInjectionNeutralized?: boolean;
  };
  readonly timestamp: string;
}
