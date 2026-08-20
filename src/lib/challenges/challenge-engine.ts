import { CHALLENGES_DATABASE } from "@/data/challenges";
import { Category, Challenge, Difficulty } from "@/types";

export interface ChallengeFilters {
  readonly category?: Category;
  readonly difficulty?: Difficulty;
  readonly search?: string;
  readonly tag?: string;
}

export class ChallengeEngine {
  /**
   * Sanitizes a server challenge into a client-safe Challenge representation.
   * Strips all flags, regexes, and verification scripts.
   */
  public static toPublicChallenge(chal: (typeof CHALLENGES_DATABASE)[number]): Challenge {
    return {
      id: chal.id,
      slug: chal.slug,
      title: chal.title,
      category: chal.category,
      difficulty: chal.difficulty,
      description: chal.description,
      objective: chal.objective,
      instructions: chal.instructions,
      hints: chal.hints,
      explanation: chal.explanation,
      remediation: chal.remediation,
      points: chal.points,
      estimatedMinutes: chal.estimatedMinutes,
      tags: chal.tags,
      author: chal.author,
      solvesCount: chal.solvesCount,
      acceptanceRate: chal.acceptanceRate,
      resources: chal.resources,
      initialCode: chal.initialCode,
      targetType: chal.targetType,
      createdAt: chal.createdAt,
      updatedAt: chal.updatedAt,
    };
  }

  /**
   * Retrieves all public challenges matching filter criteria.
   */
  public static getChallenges(filters?: ChallengeFilters): readonly Challenge[] {
    let list = CHALLENGES_DATABASE.map((c) => this.toPublicChallenge(c));

    if (filters?.category) {
      list = list.filter((c) => c.category === filters.category);
    }

    if (filters?.difficulty) {
      list = list.filter((c) => c.difficulty === filters.difficulty);
    }

    if (filters?.tag) {
      const tagLower = filters.tag.toLowerCase();
      list = list.filter((c) => c.tags.some((t) => t.toLowerCase() === tagLower));
    }

    if (filters?.search) {
      const query = filters.search.toLowerCase();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(query) ||
          c.description.toLowerCase().includes(query) ||
          c.objective.toLowerCase().includes(query) ||
          c.tags.some((t) => t.toLowerCase().includes(query))
      );
    }

    return list;
  }

  /**
   * Retrieves a single public challenge by ID or Slug.
   */
  public static getChallengeById(idOrSlug: string): Challenge | null {
    const found = CHALLENGES_DATABASE.find(
      (c) => c.id === idOrSlug || c.slug === idOrSlug
    );
    if (!found) return null;
    return this.toPublicChallenge(found);
  }

  /**
   * Gets stats on total challenges by category.
   */
  public static getCategoryCounts(): Record<string, number> {
    const counts: Record<string, number> = {};
    for (const c of CHALLENGES_DATABASE) {
      counts[c.category] = (counts[c.category] ?? 0) + 1;
    }
    return counts;
  }
}
