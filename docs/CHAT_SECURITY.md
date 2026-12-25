# Chat security and limits

The chat API accepts POST requests only from the site's own origin. It validates
the request before applying rate limits or contacting OpenRouter.

Rate limits use fixed UTC-aligned windows:

- Each visitor: 6 requests per minute and 30 requests per day.
- Whole site: 40 requests per UTC day by default. `CHAT_DAILY_CAP` can lower
  this limit (values above 40 are capped at 40 to preserve provider quota).
- The global counter resets at 00:00 UTC.

Visitor identifiers come from the first `x-forwarded-for` address, then
`x-real-ip`, or `unknown`. The address is SHA-256 hashed with
`RATE_LIMIT_SALT` before it is used as a Redis identifier. Raw addresses are
not stored.

Configure `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and a strong,
private `RATE_LIMIT_SALT` in the deployment environment. In development, when
these settings are unavailable, a process-local in-memory limiter is used.
Production fails closed with a friendly 503 if rate-limit configuration or
Redis is unavailable. The in-memory fallback does not share state across
processes and is for development only.

To adjust limits, update the visitor limits in `lib/rate-limit.ts`. Set
`CHAT_DAILY_CAP` to a positive integer from 1 through 40 to lower the global
daily cap; leave it empty to use 40.
