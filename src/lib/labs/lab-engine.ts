import { LABS_DATABASE, ServerLab } from "@/data/labs";
import { Lab, LabCategory, LabResult, LabValidationPayload, SimulatedHttpResponse, LabCompletionState, LabNextAction } from "@/types";
import { ProgressEngine } from "@/lib/progress/progress-engine";

export interface LabFilters {
  readonly category?: LabCategory;
  readonly difficulty?: string;
  readonly search?: string;
}

export class LabEngine {
  private static attemptsRegistry = new Map<string, number>();

  /**
   * Sanitizes a server lab definition for public consumption.
   */
  public static toPublicLab(lab: ServerLab): Lab {
    return {
      id: lab.id,
      slug: lab.slug,
      title: lab.title,
      vulnerability: lab.vulnerability,
      category: lab.category,
      difficulty: lab.difficulty,
      scenario: lab.scenario,
      objective: lab.objective,
      instructions: lab.instructions,
      labState: lab.labState,
      steps: lab.steps,
      hints: lab.hints,
      explanation: lab.explanation,
      remediation: lab.remediation,
      points: lab.points,
      estimatedMinutes: lab.estimatedMinutes,
      tags: lab.tags,
      createdAt: lab.createdAt,
    };
  }

  /**
   * Retrieves all public labs.
   */
  public static getLabs(filters?: LabFilters): readonly Lab[] {
    let list = LABS_DATABASE.map((l) => this.toPublicLab(l));

    if (filters?.category) {
      list = list.filter((l) => l.category === filters.category);
    }

    if (filters?.difficulty) {
      list = list.filter((l) => l.difficulty === filters.difficulty);
    }

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      list = list.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.vulnerability.toLowerCase().includes(q) ||
          l.scenario.toLowerCase().includes(q) ||
          l.objective.toLowerCase().includes(q) ||
          l.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return list;
  }

  /**
   * Retrieves a single lab by ID or Slug.
   */
  public static getLabById(idOrSlug: string): Lab | null {
    const found = LABS_DATABASE.find(
      (l) => l.id === idOrSlug || l.slug === idOrSlug
    );
    if (!found) return null;
    return this.toPublicLab(found);
  }

  /**
   * Evaluates a user's simulated payload against the controlled sandbox step rules.
   */
  public static validateStep(payload: LabValidationPayload): LabResult {
    const sessionKey = `${payload.userId || "anon"}:${payload.labId}:${payload.stepId}`;
    const attempts = this.incrementAttempts(sessionKey);

    const lab = LABS_DATABASE.find((l) => l.id === payload.labId);
    if (!lab) {
      const emptyRes: SimulatedHttpResponse = {
        status: 404,
        statusText: "Not Found",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Target lab environment not found." }),
        executionLogs: ["Target environment resolution failed."],
      };
      return {
        correct: false,
        success: false,
        labId: payload.labId,
        stepId: payload.stepId,
        isLabCompleted: false,
        message: "Target laboratory environment does not exist.",
        technicalFeedback: "Check lab ID and retry.",
        simulatedResponse: emptyRes,
        xpEarned: 0,
        attempts,
        completionState: { isCompleted: false, currentStepNumber: 1, totalSteps: 1 },
        nextAction: { type: "retry_step", label: "Select valid laboratory environment", targetUrl: "/labs" },
      };
    }

    const validator = lab.stepValidators[payload.stepId];
    if (!validator) {
      const emptyRes: SimulatedHttpResponse = {
        status: 400,
        statusText: "Bad Request",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ error: "Invalid step identifier." }),
        executionLogs: ["Step validation handler missing."],
      };
      return {
        correct: false,
        success: false,
        labId: payload.labId,
        stepId: payload.stepId,
        isLabCompleted: false,
        message: "Specified step is not valid for this laboratory.",
        technicalFeedback: "Step validator not found.",
        simulatedResponse: emptyRes,
        xpEarned: 0,
        attempts,
        completionState: { isCompleted: false, currentStepNumber: 1, totalSteps: lab.steps.length },
        nextAction: { type: "retry_step", label: "Select valid step" },
      };
    }

    const evalResult = validator({
      method: payload.method,
      endpoint: payload.endpoint,
      body: payload.body,
      queryParams: payload.queryParams,
      headers: payload.headers,
    });

    const currentStepIndex = lab.steps.findIndex((s) => s.id === payload.stepId);
    const nextStep = lab.steps[currentStepIndex + 1];
    const isLabCompleted = evalResult.passed && !nextStep;

    const stepPoints = Math.round(lab.points / Math.max(1, lab.steps.length));
    const xpEarned = evalResult.passed ? stepPoints : 0;

    const simulatedResponse: SimulatedHttpResponse = {
      status: evalResult.status,
      statusText: evalResult.status === 200 ? "OK" : "Bad Request",
      headers: {
        "Content-Type": "application/json",
        "X-Simulated-Target": lab.labState.target.host,
        "X-Backend-Framework": lab.labState.target.framework,
      },
      body: evalResult.simulatedBody,
      renderedHtmlPreview: evalResult.renderedHtmlPreview,
      executionLogs: [
        `[INCOMING] ${payload.method} ${payload.endpoint}`,
        `[SANDBOX] Dispatched to simulated target: ${lab.labState.target.host}`,
        `[EVAL] Result: ${evalResult.passed ? "SUCCESS / EXPLOIT TRIGGERED" : "FAILURE / MISSED OBJECTIVE"}`,
      ],
    };

    const completionState: LabCompletionState = {
      isCompleted: isLabCompleted,
      currentStepNumber: currentStepIndex + 1,
      totalSteps: lab.steps.length,
    };

    if (isLabCompleted) {
      ProgressEngine.recordSolve(
        {
          id: lab.id,
          type: "lab",
          title: lab.title,
          category: lab.category,
          xpEarned: lab.points,
          solvedAt: new Date().toISOString(),
          attemptsCount: attempts,
        },
        payload.userId
      );
    }

    const nextAction: LabNextAction = isLabCompleted
      ? { type: "review_remediation", label: "Review Defensive Remediation", targetUrl: "/labs" }
      : evalResult.passed
      ? { type: "advance_to_next_step", label: `Advance to Step ${nextStep ? nextStep.stepNumber : 1}`, targetStepId: nextStep?.id }
      : { type: "retry_step", label: "Adjust parameters and retry step" };

    return {
      correct: evalResult.passed,
      success: evalResult.passed,
      labId: lab.id,
      stepId: payload.stepId,
      isLabCompleted,
      message: evalResult.passed
        ? isLabCompleted
          ? `Lab Complete! You successfully mastered '${lab.title}'.`
          : `Step Objective Achieved! Advancing to Step ${nextStep ? nextStep.stepNumber : "complete"}.`
        : "Step objective not yet satisfied. Analyze the technical feedback and refine your payload.",
      technicalFeedback: evalResult.technicalFeedback,
      simulatedResponse,
      xpEarned,
      attempts,
      completionState,
      nextAction,
      nextStepId: nextStep?.id,
      capturedEvidence: evalResult.evidence,
      explanation: isLabCompleted ? lab.explanation : undefined,
      remediation: isLabCompleted ? lab.remediation : undefined,
    };
  }

  private static incrementAttempts(sessionKey: string): number {
    const count = (this.attemptsRegistry.get(sessionKey) || 0) + 1;
    this.attemptsRegistry.set(sessionKey, count);
    return count;
  }
}
