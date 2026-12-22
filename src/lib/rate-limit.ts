export interface CloudflareRateLimitBinding {
  limit: (options: { key: string }) => Promise<{ success: boolean }>;
}

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 10 * 60 * 1000; // 10 minutes (fallback in-memory window)
const MAX_REQUESTS_PER_WINDOW = 5;

// In-memory fallback used only for local Node.js development/testing (`next dev` / `next start`).
// On Cloudflare Workers, the native free-plan `CONTACT_RATE_LIMITER` binding is used instead.
const store = new Map<string, RateLimitEntry>();

function pruneExpired(now: number) {
  if (store.size < 500) return;
  for (const [key, entry] of store.entries()) {
    if (entry.resetAt <= now) {
      store.delete(key);
    }
  }
}

export async function checkRateLimit(
  identifier: string,
  binding?: CloudflareRateLimitBinding
): Promise<{
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
  mode: "cloudflare-binding" | "in-memory-fallback";
}> {
  const key = identifier || "unknown";

  if (binding && typeof binding.limit === "function") {
    try {
      const outcome = await binding.limit({ key });
      return {
        allowed: outcome.success,
        remaining: outcome.success ? 1 : 0,
        retryAfterSeconds: outcome.success ? 0 : 60,
        mode: "cloudflare-binding",
      };
    } catch {
      // Fall through safely to in-memory check if binding unexpectedly errors
    }
  }

  const now = Date.now();
  pruneExpired(now);

  const existing = store.get(key);

  if (!existing || existing.resetAt <= now) {
    store.set(key, {
      count: 1,
      resetAt: now + WINDOW_MS,
    });
    return {
      allowed: true,
      remaining: MAX_REQUESTS_PER_WINDOW - 1,
      retryAfterSeconds: 0,
      mode: "in-memory-fallback",
    };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      mode: "in-memory-fallback",
    };
  }

  existing.count += 1;
  store.set(key, existing);

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - existing.count),
    retryAfterSeconds: 0,
    mode: "in-memory-fallback",
  };
}
