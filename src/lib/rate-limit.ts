/* Sliding-window rate limiter.
 *
 * In-memory, so on serverless platforms each warm instance keeps its own
 * counters: a fast first line of defence that costs nothing. When MongoDB is
 * configured the contact route ALSO enforces a persistent per-IP limit that
 * works across instances (see api/contact/route.ts). */

type Store = Map<string, number[]>;

const globalForLimiter = globalThis as unknown as { __ajayverseRateStore?: Store };
const store: Store = (globalForLimiter.__ajayverseRateStore ??= new Map());

export interface RateLimitResult {
  ok: boolean;
  remaining: number;
  /** Seconds until the oldest hit expires (only meaningful when !ok). */
  retryAfterSec: number;
}

export function rateLimit(key: string, limit: number, windowMs: number): RateLimitResult {
  const now = Date.now();
  const cutoff = now - windowMs;
  const hits = (store.get(key) ?? []).filter((t) => t > cutoff);

  if (hits.length >= limit) {
    store.set(key, hits);
    return { ok: false, remaining: 0, retryAfterSec: Math.max(1, Math.ceil((hits[0] + windowMs - now) / 1000)) };
  }

  hits.push(now);
  store.set(key, hits);

  // Opportunistic cleanup so a long-lived instance can't grow without bound.
  if (store.size > 5000) {
    for (const [k, v] of store) {
      if (!v.some((t) => t > cutoff)) store.delete(k);
    }
  }
  return { ok: true, remaining: limit - hits.length, retryAfterSec: 0 };
}
