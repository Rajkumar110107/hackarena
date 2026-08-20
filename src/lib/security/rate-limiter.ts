/**
 * In-Memory Token Bucket Rate Limiter
 * Serverless / Edge & Vercel friendly.
 */

interface RateLimitBucket {
  tokens: number;
  lastRefill: number;
}

export class RateLimiter {
  private static buckets = new Map<string, RateLimitBucket>();
  private static readonly MAX_TOKENS = 60; // 60 requests
  private static readonly REFILL_INTERVAL_MS = 60_000; // per 60 seconds
  private static readonly REFILL_RATE = 60 / 60_000; // tokens per ms

  public static checkLimit(
    identifier: string,
    cost = 1
  ): {
    readonly allowed: boolean;
    readonly remaining: number;
    readonly resetInMs: number;
  } {
    const now = Date.now();
    let bucket = this.buckets.get(identifier);

    if (!bucket) {
      bucket = { tokens: this.MAX_TOKENS, lastRefill: now };
      this.buckets.set(identifier, bucket);
    } else {
      // Refill tokens based on elapsed time
      const elapsed = now - bucket.lastRefill;
      const refilledTokens = elapsed * this.REFILL_RATE;
      bucket.tokens = Math.min(this.MAX_TOKENS, bucket.tokens + refilledTokens);
      bucket.lastRefill = now;
    }

    if (bucket.tokens >= cost) {
      bucket.tokens -= cost;
      return {
        allowed: true,
        remaining: Math.floor(bucket.tokens),
        resetInMs: Math.ceil((this.MAX_TOKENS - bucket.tokens) / this.REFILL_RATE),
      };
    }

    return {
      allowed: false,
      remaining: 0,
      resetInMs: Math.ceil((cost - bucket.tokens) / this.REFILL_RATE),
    };
  }

  /**
   * Periodic cleanup to prevent unbounded memory growth.
   */
  public static pruneStaleBuckets(): void {
    const cutoff = Date.now() - this.REFILL_INTERVAL_MS * 2;
    for (const [key, bucket] of this.buckets.entries()) {
      if (bucket.lastRefill < cutoff) {
        this.buckets.delete(key);
      }
    }
  }
}
