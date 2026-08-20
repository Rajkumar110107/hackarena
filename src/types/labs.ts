import { Difficulty, Hint } from "./challenges";

export type LabCategory =
  | "sql_injection"
  | "xss"
  | "authentication"
  | "access_control"
  | "security_headers"
  | "api_security";

export interface LabStep {
  readonly id: string;
  readonly stepNumber: number;
  readonly title: string;
  readonly instruction: string;
  readonly hint?: string;
  readonly expectedOutcomeDescription: string;
}

export interface LabSimulatedTarget {
  readonly host: string;
  readonly framework: string;
  readonly database?: string;
  readonly vulnerableEndpoint: string;
}

export interface LabState {
  readonly initialUrl: string;
  readonly target: LabSimulatedTarget;
  readonly currentStepNumber?: number;
  readonly completedStepIds?: readonly string[];
  readonly sessionTokens?: Record<string, string>;
}

export interface Lab {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly vulnerability: string;
  readonly category: LabCategory;
  readonly difficulty: Difficulty;
  readonly scenario: string;
  readonly objective: string;
  readonly instructions: string;
  readonly labState: LabState;
  readonly steps: readonly LabStep[];
  readonly hints: readonly Hint[];
  readonly explanation: string;
  readonly remediation: string;
  readonly points: number; // XP
  readonly estimatedMinutes: number;
  readonly tags: readonly string[];
  readonly createdAt: string;
}

export interface LabValidationPayload {
  readonly labId: string;
  readonly stepId: string;
  readonly method: "GET" | "POST" | "PUT" | "DELETE" | "OPTIONS";
  readonly endpoint: string;
  readonly queryParams?: Record<string, string>;
  readonly headers?: Record<string, string>;
  readonly body?: string;
  readonly simulatedPayload?: string;
  readonly userId?: string;
}

export interface SimulatedHttpResponse {
  readonly status: number;
  readonly statusText: string;
  readonly headers: Record<string, string>;
  readonly body: string;
  readonly renderedHtmlPreview?: string;
  readonly executionLogs: readonly string[];
}

export interface LabNextAction {
  readonly type: "advance_to_next_step" | "complete_lab" | "review_remediation" | "retry_step";
  readonly label: string;
  readonly targetStepId?: string;
  readonly targetUrl?: string;
}

export interface LabCompletionState {
  readonly isCompleted: boolean;
  readonly currentStepNumber: number;
  readonly totalSteps: number;
}

export interface LabResult {
  readonly correct: boolean;
  readonly success: boolean; // Alias for backward compatibility
  readonly labId: string;
  readonly stepId: string;
  readonly isLabCompleted: boolean;
  readonly message: string;
  readonly technicalFeedback: string;
  readonly simulatedResponse: SimulatedHttpResponse;
  readonly xpEarned: number;
  readonly attempts: number;
  readonly completionState: LabCompletionState;
  readonly nextAction: LabNextAction;
  readonly nextStepId?: string;
  readonly capturedEvidence?: string;
  readonly explanation?: string;
  readonly remediation?: string;
}
