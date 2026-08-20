import { z } from "zod";
import { NextResponse } from "next/server";
import { ApiErrorResponse, ApiSuccessResponse } from "@/types";

export const ChallengeSubmissionSchema = z
  .object({
    challengeId: z.string().min(1, "challengeId is required").max(128),
    submission: z.string().max(4096).optional(),
    answer: z.string().max(4096).optional(),
    userId: z.string().max(128).optional(),
  })
  .refine((data) => Boolean((data.submission && data.submission.trim().length > 0) || (data.answer && data.answer.trim().length > 0)), {
    message: "submission cannot be empty",
    path: ["submission"],
  })
  .transform((data) => ({
    challengeId: data.challengeId,
    submission: (data.submission || data.answer || "").trim(),
    userId: data.userId,
  }));

export const LabValidationSchema = z.object({
  labId: z.string().min(1, "labId is required").max(128),
  stepId: z.string().min(1, "stepId is required").max(128),
  method: z.enum(["GET", "POST", "PUT", "DELETE", "OPTIONS"]),
  endpoint: z.string().min(1, "endpoint is required").max(2048),
  queryParams: z.record(z.string()).optional(),
  headers: z.record(z.string()).optional(),
  body: z.string().max(65536).optional(),
  simulatedPayload: z.string().max(8192).optional(),
  userId: z.string().max(128).optional(),
});

export const AIMentorRequestSchema = z.object({
  contextType: z.enum([
    "progressive_hint",
    "challenge_hint",
    "concept_explanation",
    "vulnerability_explanation",
    "lab_guidance",
    "methodology_guide",
    "remediation_explanation",
    "remediation_advice",
    "code_review",
    "post_solve_explanation",
    "next_topic_recommendation",
  ]),
  prompt: z.string().min(3, "Prompt must be at least 3 characters").max(2048),
  challengeId: z.string().max(128).optional(),
  labId: z.string().max(128).optional(),
  stepId: z.string().max(128).optional(),
  topicId: z.string().max(128).optional(),
  currentCodeOrPayload: z.string().max(8192).optional(),
  previousAttemptsCount: z.number().int().nonnegative().optional(),
  requestedHintLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
  userId: z.string().max(128).optional(),
  isSolved: z.boolean().optional(),
});

/**
 * Standardized API error response builder.
 * Never leaks stack traces or sensitive internal paths to client.
 */
export function createApiError(
  code: string,
  message: string,
  status = 400,
  details?: string[]
): NextResponse<ApiErrorResponse> {
  const payload: ApiErrorResponse = {
    success: false,
    error: {
      code,
      message,
      ...(details && details.length > 0 ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
  };
  return NextResponse.json(payload, { status });
}

/**
 * Standardized API success response builder.
 */
export function createApiSuccess<T>(
  data: T,
  message?: string,
  meta?: { total?: number; page?: number; limit?: number },
  status = 200
): NextResponse<ApiSuccessResponse<T>> {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    data,
    ...(message ? { message } : {}),
    meta: {
      ...meta,
      timestamp: new Date().toISOString(),
    },
  };
  return NextResponse.json(payload, { status });
}

/**
 * Extracts client IP safely from standard headers.
 */
export function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const ips = forwardedFor.split(",");
    const clientIp = ips[0]?.trim();
    if (clientIp) return clientIp;
  }
  return req.headers.get("x-real-ip") || "127.0.0.1";
}
