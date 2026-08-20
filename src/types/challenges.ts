export type Difficulty = "easy" | "medium" | "hard" | "expert";

export type Category =
  | "web_security"
  | "reconnaissance"
  | "cryptography"
  | "network_security"
  | "digital_forensics"
  | "linux_security"
  | "ctf";

export interface Hint {
  readonly id: string;
  readonly order: number;
  readonly content: string;
  readonly costXP: number;
}

export interface ChallengeTestCase {
  readonly id: string;
  readonly input: string;
  readonly expectedOutput?: string;
  readonly description?: string;
  readonly isHidden: boolean;
}

export interface ChallengeResource {
  readonly title: string;
  readonly url: string;
  readonly type: "documentation" | "cheatsheet" | "tool" | "writeup_guide";
}

/**
 * Public metadata for a Challenge (safe to expose to client).
 * Does NOT include the expected flag or validation logic.
 */
export interface Challenge {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: Category;
  readonly difficulty: Difficulty;
  readonly description: string;
  readonly objective: string;
  readonly instructions: string;
  readonly hints: readonly Hint[];
  readonly explanation: string;
  readonly remediation: string;
  readonly points: number; // XP
  readonly estimatedMinutes: number; // Estimated time
  readonly tags: readonly string[];
  readonly author: string;
  readonly solvesCount: number;
  readonly acceptanceRate: number;
  readonly resources?: readonly ChallengeResource[];
  readonly initialCode?: string;
  readonly targetType: "flag" | "code_execution" | "interactive_terminal" | "quiz";
  readonly createdAt: string;
  readonly updatedAt: string;
}

/**
 * Server-only Challenge definition containing validation secrets / flags.
 * NEVER exposed to client.
 */
export interface ServerChallenge extends Challenge {
  readonly expectedFlag?: string; // Static flag (e.g. HACKARENA{...})
  readonly exactFlag?: string; // Legacy alias for backward compatibility
  readonly flagHash?: string; // SHA-256 hash or secure salt
  readonly flagPattern?: string; // Regex pattern for dynamic flags
  readonly validationScript?: string;
  readonly testCases?: readonly ChallengeTestCase[];
}

export interface ChallengeSubmissionRequest {
  readonly challengeId: string;
  readonly submission: string; // The flag string, code snippet, or answer
  readonly userId?: string;
  readonly timestamp?: number;
}

export interface ValidationNextAction {
  readonly type: "explore_next_challenge" | "review_remediation" | "retry_with_hint" | "view_leaderboard";
  readonly label: string;
  readonly targetId?: string;
  readonly targetUrl?: string;
}

export interface ValidationCompletionState {
  readonly isCompleted: boolean;
  readonly isAlreadySolved: boolean;
  readonly currentSolvesCount: number;
}

export interface ValidationResult {
  readonly correct: boolean;
  readonly isValid: boolean; // Alias for backward compatibility
  readonly challengeId: string;
  readonly message: string;
  readonly xpEarned: number;
  readonly attempts: number;
  readonly completionState: ValidationCompletionState;
  readonly nextAction: ValidationNextAction;
  readonly explanation?: string;
  readonly remediation?: string;
  readonly executionTimeMs?: number;
  readonly testResults?: readonly {
    readonly testId: string;
    readonly passed: boolean;
    readonly output?: string;
    readonly error?: string;
  }[];
  readonly isFirstBlood?: boolean;
}
