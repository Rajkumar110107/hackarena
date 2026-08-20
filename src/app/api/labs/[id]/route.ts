import { NextRequest } from "next/server";
import { LabEngine } from "@/lib/labs/lab-engine";
import { createApiSuccess, createApiError, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";

interface Params {
  params: {
    id: string;
  };
}

export async function GET(req: NextRequest, { params }: Params) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`lab_detail_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Try again in ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const { id } = params;
    if (!id) {
      return createApiError("BAD_REQUEST", "Lab ID parameter is required.", 400);
    }

    const lab = LabEngine.getLabById(id);
    if (!lab) {
      return createApiError(
        "NOT_FOUND",
        `WebSecLab with identifier '${id}' was not found.`,
        404
      );
    }

    return createApiSuccess(lab, "Lab details retrieved successfully.");
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "Failed to retrieve laboratory details.",
      500
    );
  }
}
