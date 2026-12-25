import { createHash } from "node:crypto";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

type LimitDecision =
  | { allowed: true }
  | { allowed: false; reason: "visitor"; retryAfterSeconds: number }
  | { allowed: false; reason: "daily_cap" | "unavailable" };

type MemoryWindow = { bucket: number; count: number };

const minuteMs = 60_000;
const dayMs = 86_400_000;
const memoryWindows = new Map<string, MemoryWindow>();

const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
const salt = process.env.RATE_LIMIT_SALT?.trim();
const hasRedisConfig = Boolean(redisUrl && redisToken && salt);
const isProduction = process.env.NODE_ENV === "production";

const capValue = process.env.CHAT_DAILY_CAP?.trim();
const parsedCap = capValue ? Number(capValue) : 40;
const dailyCap =
  Number.isSafeInteger(parsedCap) && parsedCap > 0
    ? Math.min(parsedCap, 40)
    : 40;

const redis = hasRedisConfig
  ? new Redis({ url: redisUrl, token: redisToken })
  : null;

const minuteLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.fixedWindow(6, "1 m"),
      prefix: "portfolio:chat:visitor:minute",
      analytics: false,
      enableTelemetry: false,
    })
  : null;

const visitorDailyLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.fixedWindow(30, "1 d"),
      prefix: "portfolio:chat:visitor:daily",
      analytics: false,
      enableTelemetry: false,
    })
  : null;

const globalDailyLimiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.fixedWindow(dailyCap, "1 d"),
      prefix: "portfolio:chat:global:daily",
      analytics: false,
      enableTelemetry: false,
    })
  : null;

function getVisitorHash(request: Request): string {
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",", 1)[0]
    ?.trim();
  const ip = forwardedIp || request.headers.get("x-real-ip")?.trim() || "unknown";
  const hashSalt = salt ?? "local-development-rate-limit-salt";

  return createHash("sha256").update(`${hashSalt}\0${ip}`).digest("hex");
}

function checkMemoryWindow(
  key: string,
  limit: number,
  windowMs: number,
  now: number,
): { allowed: boolean; reset: number } {
  const bucket = Math.floor(now / windowMs);
  let window = memoryWindows.get(key);
  if (!window || window.bucket !== bucket) {
    window = { bucket, count: 0 };
    memoryWindows.set(key, window);
  }

  const reset = (bucket + 1) * windowMs;
  if (window.count >= limit) return { allowed: false, reset };
  window.count += 1;
  if (memoryWindows.size > 1_000) {
    for (const [entryKey, entry] of memoryWindows) {
      const duration = entryKey.endsWith(":minute") ? minuteMs : dayMs;
      if ((entry.bucket + 1) * duration <= now) memoryWindows.delete(entryKey);
    }
  }
  return { allowed: true, reset };
}

function retrySeconds(reset: number): number {
  return Math.max(1, Math.ceil((reset - Date.now()) / 1000));
}

export async function checkChatRateLimit(
  request: Request,
): Promise<LimitDecision> {
  if (!hasRedisConfig) {
    if (isProduction) {
      console.error("missing configuration");
      return { allowed: false, reason: "unavailable" };
    }

    const visitorHash = getVisitorHash(request);
    const now = Date.now();
    const minute = checkMemoryWindow(
      `${visitorHash}:minute`,
      6,
      minuteMs,
      now,
    );
    if (!minute.allowed) {
      return {
        allowed: false,
        reason: "visitor",
        retryAfterSeconds: retrySeconds(minute.reset),
      };
    }

    const visitorDay = checkMemoryWindow(
      `${visitorHash}:day`,
      30,
      dayMs,
      now,
    );
    if (!visitorDay.allowed) {
      return {
        allowed: false,
        reason: "visitor",
        retryAfterSeconds: retrySeconds(visitorDay.reset),
      };
    }

    const globalDay = checkMemoryWindow("global:day", dailyCap, dayMs, now);
    return globalDay.allowed
      ? { allowed: true }
      : { allowed: false, reason: "daily_cap" };
  }

  try {
    if (!minuteLimiter || !visitorDailyLimiter || !globalDailyLimiter) {
      console.error("rate limiting unavailable");
      return { allowed: false, reason: "unavailable" };
    }

    const visitorHash = getVisitorHash(request);
    const minute = await minuteLimiter.limit(visitorHash);
    if (!minute.success) {
      return {
        allowed: false,
        reason: "visitor",
        retryAfterSeconds: retrySeconds(minute.reset),
      };
    }

    const visitorDay = await visitorDailyLimiter.limit(visitorHash);
    if (!visitorDay.success) {
      return {
        allowed: false,
        reason: "visitor",
        retryAfterSeconds: retrySeconds(visitorDay.reset),
      };
    }

    const globalDay = await globalDailyLimiter.limit("site");
    return globalDay.success
      ? { allowed: true }
      : { allowed: false, reason: "daily_cap" };
  } catch {
    console.error("rate limiting unavailable");
    return { allowed: false, reason: "unavailable" };
  }
}
