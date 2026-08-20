import crypto from "crypto";
import { CHALLENGES_DATABASE } from "@/data/challenges";
import { ServerChallenge, ValidationResult, ValidationCompletionState, ValidationNextAction } from "@/types";
import { SecuritySanitizer } from "../security/sanitizer";
import { ProgressEngine } from "../progress/progress-engine";
import { SupabaseClient } from "@supabase/supabase-js";

export class ValidationEngine {
  // In-memory attempt and solved registry for fallback session state
  private static attemptsRegistry = new Map<string, number>();
  private static solvedChallengesRegistry = new Set<string>();

  /**
   * Deterministic server-side challenge submission validator.
   * Submission Flow:
   * Client -> API -> request validation -> challenge lookup -> answer normalization -> validator -> result -> XP calculation -> DB Audit -> response
   */
  public static async validateSubmission(
    challengeId: string,
    rawSubmission: string,
    userId = "anonymous_operative",
    supabase?: SupabaseClient
  ): Promise<ValidationResult> {
    const startTime = performance.now();
    const sessionKey = `${userId}:${challengeId}`;

    // 1. Request / Empty Input Validation
    if (!rawSubmission || rawSubmission.trim().length === 0) {
      return {
        correct: false,
        isValid: false,
        challengeId,
        message: "Submission cannot be empty. Please enter a valid flag.",
        xpEarned: 0,
        attempts: this.getAttempts(sessionKey),
        completionState: {
          isCompleted: false,
          isAlreadySolved: false,
          currentSolvesCount: 0,
        },
        nextAction: {
          type: "retry_with_hint",
          label: "Enter a non-empty flag or request a hint",
        },
        executionTimeMs: Math.round(performance.now() - startTime),
      };
    }

    // Increment attempts
    const currentAttempts = this.incrementAttempts(sessionKey);

    // 2. Challenge Lookup
    const challenge: ServerChallenge | undefined = CHALLENGES_DATABASE.find(
      (c) => c.id === challengeId
    );

    if (!challenge) {
      return {
        correct: false,
        isValid: false,
        challengeId,
        message: `Challenge with identifier '${challengeId}' was not found.`,
        xpEarned: 0,
        attempts: currentAttempts,
        completionState: {
          isCompleted: false,
          isAlreadySolved: false,
          currentSolvesCount: 0,
        },
        nextAction: {
          type: "explore_next_challenge",
          label: "Browse available challenges",
          targetUrl: "/challenges",
        },
        executionTimeMs: Math.round(performance.now() - startTime),
      };
    }

    // 3. Answer Normalization
    const normalizedInput = SecuritySanitizer.normalizeFlag(rawSubmission);
    const targetFlag = challenge.expectedFlag ?? challenge.exactFlag;

    // 4. Deterministic Validator Execution
    let isCorrect = false;

    if (targetFlag) {
      const normalizedTarget = SecuritySanitizer.normalizeFlag(targetFlag);
      isCorrect = this.timingSafeEqual(normalizedInput, normalizedTarget);
    }

    if (!isCorrect && challenge.flagPattern) {
      try {
        const regex = new RegExp(challenge.flagPattern);
        isCorrect = regex.test(normalizedInput);
      } catch {
        // Safety fallback
      }
    }

    if (!isCorrect && challenge.flagHash) {
      const inputHash = crypto
        .createHash("sha256")
        .update(normalizedInput)
        .digest("hex");
      isCorrect = this.timingSafeEqual(inputHash, challenge.flagHash);
    }

    const elapsed = Math.round(performance.now() - startTime);
    const currentIndex = CHALLENGES_DATABASE.findIndex((c) => c.id === challengeId);
    const nextChallenge = CHALLENGES_DATABASE[currentIndex + 1];

    // 5. DB Submission Audit Logging
    if (supabase && userId && userId !== "usr_current" && userId !== "anonymous_operative") {
      try {
        await supabase.from("challenge_submissions").insert({
          user_id: userId,
          challenge_id: challengeId,
          submission: normalizedInput,
          is_correct: isCorrect,
          xp_earned: isCorrect ? challenge.points : 0,
        });
      } catch {
        // Non-blocking log failure
      }
    }

    // 6. Result & XP Calculation
    if (isCorrect) {
      // Check first solve via Supabase or memory registry
      let isFirstSolve = true;
      let xpAwarded = challenge.points;

      if (supabase && userId && userId !== "usr_current" && userId !== "anonymous_operative") {
        const solveResult = await ProgressEngine.recordSolveAsync(supabase, userId, {
          id: challenge.id,
          type: "challenge",
          title: challenge.title,
          category: challenge.category,
          xpEarned: challenge.points,
          solvedAt: new Date().toISOString(),
          attemptsCount: currentAttempts,
        });
        isFirstSolve = solveResult.isFirstSolve;
        xpAwarded = solveResult.xpAwarded;
      } else {
        const isAlreadySolved = this.solvedChallengesRegistry.has(sessionKey);
        if (isAlreadySolved) {
          isFirstSolve = false;
          xpAwarded = 0;
        } else {
          this.solvedChallengesRegistry.add(sessionKey);
          ProgressEngine.recordSolve(
            {
              id: challenge.id,
              type: "challenge",
              title: challenge.title,
              category: challenge.category,
              xpEarned: challenge.points,
              solvedAt: new Date().toISOString(),
              attemptsCount: currentAttempts,
            },
            userId
          );
        }
      }

      if (!isFirstSolve) {
        const completionState: ValidationCompletionState = {
          isCompleted: true,
          isAlreadySolved: true,
          currentSolvesCount: challenge.solvesCount,
        };
        const nextAction: ValidationNextAction = {
          type: nextChallenge ? "explore_next_challenge" : "view_leaderboard",
          label: nextChallenge ? `Proceed to ${nextChallenge.title}` : "View Arena Leaderboard",
          targetId: nextChallenge?.id,
          targetUrl: nextChallenge ? `/challenges/${nextChallenge.id}` : "/leaderboard",
        };

        return {
          correct: true,
          isValid: true,
          challengeId,
          message: `Challenge already solved. You conquered '${challenge.title}'. No additional XP awarded.`,
          xpEarned: 0,
          attempts: currentAttempts,
          completionState,
          nextAction,
          explanation: challenge.explanation,
          remediation: challenge.remediation,
          executionTimeMs: elapsed,
        };
      }

      const completionState: ValidationCompletionState = {
        isCompleted: true,
        isAlreadySolved: false,
        currentSolvesCount: challenge.solvesCount + 1,
      };

      const nextAction: ValidationNextAction = {
        type: nextChallenge ? "explore_next_challenge" : "review_remediation",
        label: nextChallenge ? `Proceed to ${nextChallenge.title}` : "Review Remediation Guide",
        targetId: nextChallenge?.id,
        targetUrl: nextChallenge ? `/challenges/${nextChallenge.id}` : undefined,
      };

      return {
        correct: true,
        isValid: true,
        challengeId,
        message: `Correct! Flag accepted. You conquered '${challenge.title}'.`,
        xpEarned: xpAwarded,
        attempts: currentAttempts,
        completionState,
        nextAction,
        explanation: challenge.explanation,
        remediation: challenge.remediation,
        executionTimeMs: elapsed,
      };
    }

    // Incorrect submission
    const completionState: ValidationCompletionState = {
      isCompleted: false,
      isAlreadySolved: false,
      currentSolvesCount: challenge.solvesCount,
    };

    const nextAction: ValidationNextAction = {
      type: "retry_with_hint",
      label: currentAttempts >= 3 ? "Unlock Conceptual Hint" : "Analyze Attack Vector and Retry",
      targetId: challengeId,
    };

    return {
      correct: false,
      isValid: false,
      challengeId,
      message: "Incorrect flag or submission format. Review your attack strategy and retry.",
      xpEarned: 0,
      attempts: currentAttempts,
      completionState,
      nextAction,
      executionTimeMs: elapsed,
    };
  }

  private static timingSafeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a, "utf-8");
    const bufB = Buffer.from(b, "utf-8");

    if (bufA.length !== bufB.length) {
      crypto.timingSafeEqual(bufA, bufA);
      return false;
    }

    return crypto.timingSafeEqual(bufA, bufB);
  }

  private static getAttempts(sessionKey: string): number {
    return this.attemptsRegistry.get(sessionKey) || 0;
  }

  private static incrementAttempts(sessionKey: string): number {
    const count = (this.attemptsRegistry.get(sessionKey) || 0) + 1;
    this.attemptsRegistry.set(sessionKey, count);
    return count;
  }

  public static resetState(): void {
    this.attemptsRegistry.clear();
    this.solvedChallengesRegistry.clear();
  }
}
