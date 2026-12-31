const { redis, isRedisReady } = require("../config/redis")

function createRateLimiter({ prefix, maxRequests = 5, windowSeconds = 600 }) {
    return async function rateLimitMiddleware(req, res, next) {
        if (!isRedisReady()) {
            console.warn(`Redis unavailable: skipping rate limit for ${prefix}`)
            return next()
        }

        const identifier = req.user?.id || req.ip || "anonymous"
        const key = `${prefix}:${identifier}`

        try {
            const count = await redis.incr(key)

            if (count === 1) {
                await redis.expire(key, windowSeconds)
            }

            if (count > maxRequests) {
                let ttl = await redis.ttl(key)
                if (ttl < 0) ttl = windowSeconds

                const minutes = Math.floor(ttl / 60)
                const seconds = ttl % 60
                const waitText = minutes > 0
                    ? `${minutes} minute${minutes > 1 ? "s" : ""}${seconds > 0 ? ` and ${seconds} second${seconds > 1 ? "s" : ""}` : ""}`
                    : `${seconds} second${seconds > 1 ? "s" : ""}`

                res.set("Retry-After", String(ttl))
                return res.status(429).json({
                    message: `Rate limit reached (${maxRequests} requests per ${Math.round(windowSeconds / 60)} minutes). Please try again in ${waitText}.`,
                    retryAfterSeconds: ttl
                })
            }

            res.set("X-RateLimit-Limit", String(maxRequests))
            res.set("X-RateLimit-Remaining", String(Math.max(0, maxRequests - count)))
            return next()
        } catch (err) {
            console.warn(`Redis rate limit error for ${prefix} (failing open):`, err.message)
            return next()
        }
    }
}

module.exports = { createRateLimiter }
