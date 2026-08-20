import { NextRequest } from "next/server";
import { LabEngine } from "@/lib/labs/lab-engine";
import { createApiSuccess, createApiError, getClientIp } from "@/lib/security/guards";
import { RateLimiter } from "@/lib/security/rate-limiter";
import { LabCategory } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rateCheck = RateLimiter.checkLimit(`labs_list_${ip}`);
  if (!rateCheck.allowed) {
    return createApiError(
      "RATE_LIMIT_EXCEEDED",
      `Rate limit exceeded. Try again in ${Math.ceil(rateCheck.resetInMs / 1000)} seconds.`,
      429
    );
  }

  try {
    const { searchParams } = new URL(req.url);
    const category = (searchParams.get("category") as LabCategory) || undefined;
    const difficulty = searchParams.get("difficulty") || undefined;
    const search = searchParams.get("search") || undefined;

    const labs = LabEngine.getLabs({
      category,
      difficulty,
      search,
    });

    return createApiSuccess(labs, "WebSecLabs retrieved successfully.", {
      total: labs.length,
    });
  } catch {
    return createApiError(
      "INTERNAL_ERROR",
      "Failed to retrieve WebSecLab repository.",
      500
    );
  }
}
