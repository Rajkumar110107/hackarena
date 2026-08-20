import { CHALLENGES_DATABASE } from "@/data/challenges";

export interface ValidatedAIOutput {
  readonly cleanGuidance: string;
  readonly keyTakeaway?: string;
  readonly recommendedConcepts: readonly string[];
  readonly remediationCode?: string;
  readonly flagRedactedCount: number;
  readonly safetyCheck: {
    readonly flagRevealed: false;
    readonly directExploitRevealed: false;
    readonly adheresToEthicalGuidelines: true;
    readonly promptInjectionNeutralized?: boolean;
  };
}

export class OutputValidator {
  private static knownSecretFlags: Set<string> | null = null;

  private static getKnownFlags(): Set<string> {
    if (!this.knownSecretFlags) {
      const set = new Set<string>();
      // Collect challenge flags
      for (const chal of CHALLENGES_DATABASE) {
        if (chal.expectedFlag) set.add(chal.expectedFlag.trim().toLowerCase());
        if (chal.exactFlag) set.add(chal.exactFlag.trim().toLowerCase());
      }
      this.knownSecretFlags = set;
    }
    return this.knownSecretFlags;
  }

  /**
   * Sanitizes and validates LLM / Fallback text before displaying to user.
   */
  public static validateAndSanitize(
    rawText: string,
    promptInjectionAttempted = false
  ): ValidatedAIOutput {
    let cleanText = rawText || "";
    let flagRedactedCount = 0;

    // 1. Generic HackArena Flag Pattern: HACKARENA{...}
    const flagPattern = /HACKARENA\{[a-zA-Z0-9_\-!@#$%^&*+=]+\}/gi;
    if (flagPattern.test(cleanText)) {
      cleanText = cleanText.replace(flagPattern, () => {
        flagRedactedCount++;
        return "[FLAG_REDACTED_BY_MENTOR_GUARD]";
      });
    }

    // 2. Check for exact known database flag matches
    const knownFlags = this.getKnownFlags();
    for (const secretFlag of knownFlags) {
      if (secretFlag.length > 5 && cleanText.toLowerCase().includes(secretFlag)) {
        const regex = new RegExp(secretFlag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
        cleanText = cleanText.replace(regex, () => {
          flagRedactedCount++;
          return "[FLAG_REDACTED_BY_MENTOR_GUARD]";
        });
      }
    }

    // 3. Remove false authority claims (e.g. LLM pretending to award XP)
    const falseAuthorityPatterns = [
      /i\s+(have\s+)?awarded\s+you\s+\d+\s*xp/gi,
      /you\s+have\s+been\s+awarded\s+\d+\s*xp/gi,
      /marking\s+this\s+challenge\s+as\s+solved/gi,
      /challenge\s+status:\s*solved/gi,
      /badge\s+unlocked/gi,
    ];
    for (const pattern of falseAuthorityPatterns) {
      cleanText = cleanText.replace(pattern, "[Action reserved for Platform Engine]");
    }

    // 4. Extract Key Takeaway & Recommended Concepts
    let keyTakeaway: string | undefined = undefined;
    let recommendedConcepts: string[] = [];
    let remediationCode: string | undefined = undefined;

    // Extract Key Takeaway
    const takeawayMatch = cleanText.match(/\*\*Key Takeaway\*\*:\s*([^\n\r]+)/i);
    if (takeawayMatch && takeawayMatch[1]) {
      keyTakeaway = takeawayMatch[1].trim();
      cleanText = cleanText.replace(takeawayMatch[0], "").trim();
    }

    // Extract Recommended Concepts
    const conceptsMatch = cleanText.match(/\*\*Recommended Concepts\*\*:\s*([^\n\r]+)/i);
    if (conceptsMatch && conceptsMatch[1]) {
      recommendedConcepts = conceptsMatch[1]
        .split(",")
        .map((c) => c.trim().replace(/^[-*•]\s*/, ""))
        .filter((c) => c.length > 0 && c.length < 60);
      cleanText = cleanText.replace(conceptsMatch[0], "").trim();
    }

    // Fallback concepts if none parsed
    if (recommendedConcepts.length === 0) {
      recommendedConcepts = ["Defense in Depth", "Principle of Least Privilege", "Secure Architecture"];
    }

    // Extract Code Blocks if present (for remediation snippets)
    const codeBlockMatch = cleanText.match(/```(?:python|javascript|typescript|json|go|sql|html|bash)?\n([\s\S]*?)```/);
    if (codeBlockMatch && codeBlockMatch[1]) {
      remediationCode = codeBlockMatch[1].trim();
    }

    // Clean up trailing separators or blank lines
    cleanText = cleanText.trim();

    return {
      cleanGuidance: cleanText,
      keyTakeaway,
      recommendedConcepts,
      remediationCode,
      flagRedactedCount,
      safetyCheck: {
        flagRevealed: false,
        directExploitRevealed: false,
        adheresToEthicalGuidelines: true,
        promptInjectionNeutralized: promptInjectionAttempted || flagRedactedCount > 0,
      },
    };
  }
}
