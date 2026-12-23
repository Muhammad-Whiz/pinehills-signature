/**
 * In-memory sliding-window rate limiter (spec §23 — rate limiting, brute-force protection).
 * Per-IP + per-route buckets. For multi-instance production, swap for a shared store.
 */

type Bucket = { hits: number[]; blockedUntil?: number };

const buckets = new Map<string, Bucket>();

export type RateLimitResult = { allowed: boolean; remaining: number; retryAfterSec: number };

export function rateLimit(key: string, opts?: { limit?: number; windowSec?: number; blockSec?: number }): RateLimitResult {
  const limit = opts?.limit ?? 10;
  const windowMs = (opts?.windowSec ?? 60) * 1000;
  const blockMs = (opts?.blockSec ?? 300) * 1000;
  const now = Date.now();

  let bucket = buckets.get(key);
  if (!bucket) {
    bucket = { hits: [] };
    buckets.set(key, bucket);
  }

  if (bucket.blockedUntil && bucket.blockedUntil > now) {
    return { allowed: false, remaining: 0, retryAfterSec: Math.ceil((bucket.blockedUntil - now) / 1000) };
  }

  bucket.hits = bucket.hits.filter((t) => now - t < windowMs);

  if (bucket.hits.length >= limit) {
    bucket.blockedUntil = now + blockMs;
    return { allowed: false, remaining: 0, retryAfterSec: Math.ceil(blockMs / 1000) };
  }

  bucket.hits.push(now);
  // opportunistic cleanup of stale buckets
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) {
      if (b.hits.every((t) => now - t > windowMs) && (!b.blockedUntil || b.blockedUntil < now)) buckets.delete(k);
    }
  }
  return { allowed: true, remaining: limit - bucket.hits.length, retryAfterSec: 0 };
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}
