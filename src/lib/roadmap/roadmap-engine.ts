import { ROADMAP_DEFINITIONS } from "@/data/roadmap";
import { ChallengeEngine } from "@/lib/challenges/challenge-engine";
import { LabEngine } from "@/lib/labs/lab-engine";
import { ProgressEngine } from "@/lib/progress/progress-engine";
import { RoadmapTopic, RoadmapResource } from "@/types";

export class RoadmapEngine {
  /**
   * Generates the dynamic learning roadmap computed against actual user completion data.
   */
  public static getRoadmap(userId?: string): readonly RoadmapTopic[] {
    const progress = ProgressEngine.getUserProgress(userId);
    const solvedChallengeIds = new Set(progress.solvedChallenges.map((s) => s.id));
    const completedLabIds = new Set(progress.completedLabs.map((l) => l.id));

    const allChallenges = ChallengeEngine.getChallenges();
    const allLabs = LabEngine.getLabs();

    const topics: RoadmapTopic[] = ROADMAP_DEFINITIONS.map((def) => {
      // Map related challenges
      const relatedChallenges: RoadmapResource[] = [];
      for (const cid of def.relatedChallengeIds) {
        const chal = allChallenges.find((c) => c.id === cid);
        if (chal) {
          relatedChallenges.push({
            id: chal.id,
            type: "challenge",
            title: chal.title,
            difficulty: chal.difficulty,
            points: chal.points,
            url: `/challenges/${chal.id}`,
            isCompleted: solvedChallengeIds.has(chal.id),
          });
        }
      }

      // Map related labs
      const relatedLabs: RoadmapResource[] = [];
      for (const lid of def.relatedLabIds) {
        const lab = allLabs.find((l) => l.id === lid);
        if (lab) {
          relatedLabs.push({
            id: lab.id,
            type: "lab",
            title: lab.title,
            difficulty: lab.difficulty,
            points: lab.points,
            url: `/labs/${lab.id}`,
            isCompleted: completedLabIds.has(lab.id),
          });
        }
      }

      const totalItems = relatedChallenges.length + relatedLabs.length;
      const completedChallenges = relatedChallenges.filter((c) => c.isCompleted).length;
      const completedLabs = relatedLabs.filter((l) => l.isCompleted).length;
      const completedItems = completedChallenges + completedLabs;

      const completionPercentage =
        totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

      const isUnlocked = true;

      return {
        id: def.id,
        stageNumber: def.stageNumber,
        title: def.title,
        summary: def.summary,
        explanation: def.explanation,
        prerequisites: def.prerequisites,
        estimatedHours: def.estimatedHours,
        relatedChallengeIds: def.relatedChallengeIds,
        relatedLabIds: def.relatedLabIds,
        relatedChallenges,
        relatedLabs,
        completionPercentage,
        completedItemsCount: completedItems,
        totalItemsCount: totalItems,
        isUnlocked,
      };
    });

    return topics;
  }
}
