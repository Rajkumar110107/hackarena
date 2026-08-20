import { CHALLENGES_DATABASE } from "@/data/challenges";
import { LABS_DATABASE } from "@/data/labs";
import { ProgressEngine } from "@/lib/progress/progress-engine";
import { SupabaseClient } from "@supabase/supabase-js";
import {
  CategoryMasteryScore,
  RecommendedStepItem,
  SmartLearningRecommendations,
  UserProgress,
  WeakAreaAnalysis,
} from "@/types";

export class SmartLearningEngine {
  /**
   * Async method reading authenticated progress from Supabase user_progress.
   */
  public static async getRecommendationsAsync(
    supabase: SupabaseClient,
    userId: string
  ): Promise<SmartLearningRecommendations> {
    const progress = await ProgressEngine.getUserProgressAsync(supabase, userId);
    return this.generateRecommendationsFromProgress(userId, progress);
  }

  /**
   * Generates intelligent, performance-driven pedagogical recommendations.
   */
  public static async getRecommendations(
    userId = "usr_current"
  ): Promise<SmartLearningRecommendations> {
    const progress = ProgressEngine.getUserProgress(userId);
    return this.generateRecommendationsFromProgress(userId, progress);
  }

  private static generateRecommendationsFromProgress(
    userId: string,
    progress: UserProgress
  ): SmartLearningRecommendations {
    const categoryMastery = this.calculateCategoryMastery(progress);
    const weakAreas = this.detectWeakAreas(progress, categoryMastery);

    const primaryWeak = weakAreas[0] || null;
    const learningPathSequence = this.buildLearningPath(
      primaryWeak ? primaryWeak.category : "web_security",
      progress
    );

    const nextRecommendedChallenge = this.getNextRecommendedChallenge(
      progress,
      primaryWeak?.category
    );
    const nextRecommendedLab = this.getNextRecommendedLab(
      progress,
      primaryWeak?.category
    );

    const aiCoachingNote = this.generateCoachingNote(
      progress,
      primaryWeak,
      learningPathSequence
    );

    return {
      userId,
      overallAccuracy: progress.accuracy,
      totalSolvesCount: progress.solvedChallenges.length + progress.completedLabs.length,
      weakAreas,
      primaryWeakArea: primaryWeak,
      nextRecommendedChallenge,
      nextRecommendedLab,
      learningPathSequence,
      aiCoachingNote,
      categoryMastery,
      isFallback: true,
      generatedAt: new Date().toISOString(),
    };
  }

  /**
   * Evaluates performance across all security domains to detect weak areas.
   */
  public static detectWeakAreas(
    progress: UserProgress,
    masteryScores?: readonly CategoryMasteryScore[]
  ): WeakAreaAnalysis[] {
    const mastery = masteryScores || this.calculateCategoryMastery(progress);
    const weakList: WeakAreaAnalysis[] = [];

    for (const cat of mastery) {
      if (cat.accuracy > 0 && cat.accuracy < 65) {
        weakList.push({
          category: cat.category,
          categoryDisplayName: cat.displayName,
          accuracy: cat.accuracy,
          solvedCount: cat.solvedCount,
          totalAvailable: cat.totalCount,
          averageAttempts: cat.accuracy > 0 ? Number((100 / cat.accuracy).toFixed(1)) : 3,
          severity: "high",
          diagnosis: `Low accuracy (${cat.accuracy}%) detected with multiple submission retries in ${cat.displayName}.`,
          recommendedRemediation: `Complete hands-on ${cat.displayName} foundation labs followed by structured progressive challenges.`,
        });
      } else if (cat.accuracy >= 65 && cat.accuracy < 75) {
        weakList.push({
          category: cat.category,
          categoryDisplayName: cat.displayName,
          accuracy: cat.accuracy,
          solvedCount: cat.solvedCount,
          totalAvailable: cat.totalCount,
          averageAttempts: Number((100 / cat.accuracy).toFixed(1)),
          severity: "medium",
          diagnosis: `Moderate accuracy (${cat.accuracy}%) with minor attempt friction in ${cat.displayName}.`,
          recommendedRemediation: `Solidify core theory and edge-case boundary testing in ${cat.displayName}.`,
        });
      } else if (cat.solvedCount === 0 && cat.totalCount > 0) {
        weakList.push({
          category: cat.category,
          categoryDisplayName: cat.displayName,
          accuracy: 0,
          solvedCount: 0,
          totalAvailable: cat.totalCount,
          averageAttempts: 0,
          severity: "low",
          diagnosis: `Unstarted security domain (${cat.solvedCount}/${cat.totalCount} completed).`,
          recommendedRemediation: `Initiate foundational ${cat.displayName} modules to broaden your offensive-defensive skill tree.`,
        });
      }
    }

    return weakList.sort((a, b) => {
      const severityOrder = { high: 3, medium: 2, low: 1 };
      if (severityOrder[b.severity] !== severityOrder[a.severity]) {
        return severityOrder[b.severity] - severityOrder[a.severity];
      }
      if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
      return a.solvedCount - b.solvedCount;
    });
  }

  public static buildLearningPath(
    targetCategory: string,
    progress: UserProgress
  ): RecommendedStepItem[] {
    const solvedChallengeIds = new Set(progress.solvedChallenges.map((s) => s.id));
    const completedLabIds = new Set(progress.completedLabs.map((l) => l.id));

    const categoryAliases: Record<string, string[]> = {
      xss: ["xss", "web_security"],
      sql_injection: ["sql_injection", "web_security"],
      web_security: ["web_security", "sql_injection", "xss", "authentication", "access_control", "security_headers"],
      access_control: ["access_control", "web_security"],
      authentication: ["authentication", "web_security"],
      cryptography: ["cryptography"],
      network_security: ["network_security"],
      digital_forensics: ["digital_forensics"],
      linux_security: ["linux_security", "ctf"],
      ctf: ["ctf", "linux_security"],
    };

    const matchingCategories = categoryAliases[targetCategory] || [targetCategory, "web_security"];

    const candidateLabs = LABS_DATABASE.filter((l) =>
      matchingCategories.includes(l.category)
    );
    const chosenLab =
      candidateLabs.find((l) => !completedLabIds.has(l.id)) ||
      candidateLabs[0] ||
      LABS_DATABASE[0]!;

    const candidateEasyChallenges = CHALLENGES_DATABASE.filter(
      (c) =>
        matchingCategories.includes(c.category) &&
        (c.difficulty === "easy" || c.points <= 175)
    );
    const chosenEasyChallenge =
      candidateEasyChallenges.find((c) => !solvedChallengeIds.has(c.id)) ||
      candidateEasyChallenges[0] ||
      CHALLENGES_DATABASE.find((c) => c.difficulty === "easy") ||
      CHALLENGES_DATABASE[0]!;

    const candidateMediumChallenges = CHALLENGES_DATABASE.filter(
      (c) =>
        matchingCategories.includes(c.category) &&
        (c.difficulty === "medium" || c.difficulty === "hard" || c.points >= 200) &&
        c.id !== chosenEasyChallenge.id
    );
    const chosenMediumChallenge =
      candidateMediumChallenges.find((c) => !solvedChallengeIds.has(c.id)) ||
      candidateMediumChallenges[0] ||
      CHALLENGES_DATABASE.find((c) => c.difficulty === "medium" && c.id !== chosenEasyChallenge.id) ||
      CHALLENGES_DATABASE[1]!;

    return [
      {
        stepOrder: 1,
        stepType: "foundation_lab",
        id: chosenLab.id,
        title: chosenLab.title,
        category: chosenLab.category,
        difficulty: chosenLab.difficulty,
        points: chosenLab.points,
        url: `/labs/${chosenLab.id}`,
        rationale: `Hands-on simulation to experience ${chosenLab.title} vulnerability mechanics in a guided HTTP sandbox.`,
        isCompleted: completedLabIds.has(chosenLab.id),
      },
      {
        stepOrder: 2,
        stepType: "easy_challenge",
        id: chosenEasyChallenge.id,
        title: chosenEasyChallenge.title,
        category: chosenEasyChallenge.category,
        difficulty: chosenEasyChallenge.difficulty,
        points: chosenEasyChallenge.points,
        url: `/challenges/${chosenEasyChallenge.id}`,
        rationale: `Targeted beginner challenge to solidify identification of ${chosenEasyChallenge.title} boundaries.`,
        isCompleted: solvedChallengeIds.has(chosenEasyChallenge.id),
      },
      {
        stepOrder: 3,
        stepType: "progression_challenge",
        id: chosenMediumChallenge.id,
        title: chosenMediumChallenge.title,
        category: chosenMediumChallenge.category,
        difficulty: chosenMediumChallenge.difficulty,
        points: chosenMediumChallenge.points,
        url: `/challenges/${chosenMediumChallenge.id}`,
        rationale: `Progression target testing defensive evasion, boundary conditions, and real-world exploit patterns.`,
        isCompleted: solvedChallengeIds.has(chosenMediumChallenge.id),
      },
    ];
  }

  public static getNextRecommendedChallenge(
    progress: UserProgress,
    preferredCategory?: string
  ): RecommendedStepItem | null {
    const solvedIds = new Set(progress.solvedChallenges.map((s) => s.id));

    let candidate = CHALLENGES_DATABASE.find(
      (c) =>
        !solvedIds.has(c.id) &&
        (preferredCategory ? c.category === preferredCategory : true) &&
        (c.difficulty === "easy" || c.difficulty === "medium")
    );

    if (!candidate) {
      candidate = CHALLENGES_DATABASE.find((c) => !solvedIds.has(c.id));
    }

    if (!candidate) return null;

    return {
      stepOrder: 1,
      stepType: candidate.difficulty === "easy" ? "easy_challenge" : "progression_challenge",
      id: candidate.id,
      title: candidate.title,
      category: candidate.category,
      difficulty: candidate.difficulty,
      points: candidate.points,
      url: `/challenges/${candidate.id}`,
      rationale: `Next sequential target matching operative rank (${progress.rankInfo.currentRank}) and skill readiness.`,
      isCompleted: false,
    };
  }

  public static getNextRecommendedLab(
    progress: UserProgress,
    preferredCategory?: string
  ): RecommendedStepItem | null {
    const completedIds = new Set(progress.completedLabs.map((l) => l.id));

    let candidate = LABS_DATABASE.find(
      (l) =>
        !completedIds.has(l.id) &&
        (preferredCategory ? l.category === preferredCategory : true)
    );

    if (!candidate) {
      candidate = LABS_DATABASE.find((l) => !completedIds.has(l.id));
    }

    if (!candidate) return null;

    return {
      stepOrder: 1,
      stepType: "foundation_lab",
      id: candidate.id,
      title: candidate.title,
      category: candidate.category,
      difficulty: candidate.difficulty,
      points: candidate.points,
      url: `/labs/${candidate.id}`,
      rationale: `Interactive sandbox module to practice real HTTP parameter manipulation and defensive mitigation.`,
      isCompleted: false,
    };
  }

  public static calculateCategoryMastery(progress: UserProgress): CategoryMasteryScore[] {
    const categoryConfigs: Array<{ id: string; name: string }> = [
      { id: "web_security", name: "Web Security" },
      { id: "xss", name: "Cross-Site Scripting (XSS)" },
      { id: "sql_injection", name: "SQL Injection" },
      { id: "access_control", name: "Access Control & IDOR" },
      { id: "authentication", name: "Authentication & JWT" },
      { id: "cryptography", name: "Cryptography" },
      { id: "network_security", name: "Network Security" },
      { id: "digital_forensics", name: "Digital Forensics" },
      { id: "linux_security", name: "Linux Security" },
      { id: "ctf", name: "CTF & Binary Exploitation" },
    ];

    const solvedChallenges = progress.solvedChallenges;
    const completedLabs = progress.completedLabs;

    return categoryConfigs.map((cfg) => {
      const chalTotal = CHALLENGES_DATABASE.filter((c) => c.category === cfg.id).length;
      const labTotal = LABS_DATABASE.filter((l) => l.category === cfg.id).length;
      const totalCount = Math.max(1, chalTotal + labTotal);

      const solvedChal = solvedChallenges.filter((s) => s.category === cfg.id);
      const solvedLab = completedLabs.filter((l) => l.category === cfg.id);
      const solvedCount = solvedChal.length + solvedLab.length;

      const totalAttempts =
        solvedChal.reduce((acc, s) => acc + Math.max(1, s.attemptsCount), 0) +
        solvedLab.reduce((acc, l) => acc + Math.max(1, l.attemptsCount), 0);

      const accuracy =
        totalAttempts > 0 ? Math.min(100, Math.round((solvedCount / totalAttempts) * 100)) : 0;
      const completionPercentage = Math.min(100, Math.round((solvedCount / totalCount) * 100));

      const masteryScore = Math.round(completionPercentage * 0.6 + accuracy * 0.4);

      let status: CategoryMasteryScore["status"] = "unstarted";
      if (solvedCount === 0) {
        status = "unstarted";
      } else if (accuracy < 65) {
        status = "weak";
      } else if (masteryScore < 60) {
        status = "developing";
      } else if (masteryScore < 85) {
        status = "proficient";
      } else {
        status = "mastered";
      }

      return {
        category: cfg.id,
        displayName: cfg.name,
        accuracy,
        completionPercentage,
        solvedCount,
        totalCount,
        masteryScore,
        status,
      };
    });
  }

  private static generateCoachingNote(
    progress: UserProgress,
    weakArea: WeakAreaAnalysis | null,
    sequence: readonly RecommendedStepItem[]
  ): string {
    if (!weakArea) {
      return `Operative ${progress.displayName} demonstrates solid all-around fundamentals with ${progress.accuracy}% overall accuracy. Continue advancing through your sequential mastery track to tackle advanced CTF binary exploitation and cryptographic differential oracles.`;
    }

    const firstStep = sequence[0];
    const secondStep = sequence[1];

    return `### 🎯 Smart Learning Coach Insight
Analysis of your recent telemetry reveals friction in **${weakArea.categoryDisplayName}** (${weakArea.accuracy}% accuracy with ${weakArea.averageAttempts} avg attempts per solve).

To solidify your defensive and offensive posture:
1. **Interactive Foundation**: Start with **${firstStep?.title || "Foundation Lab"}** to inspect HTTP payloads and test boundary reflections without time pressure.
2. **Concept Reinforcement**: Follow up with **${secondStep?.title || "Easy Challenge"}** to verify payload construction and parameterization.
3. **Mastery Progression**: Complete the progression challenge to master defense-in-depth and real-world CVE mitigation patterns.`;
  }
}
