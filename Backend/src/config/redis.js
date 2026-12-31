const Redis = require("ioredis")

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379"

const redis = new Redis(REDIS_URL, {
    maxRetriesPerRequest: 1,
    enableReadyCheck: true,
    retryStrategy(times) {
        if (times > 5) {
            console.warn("Redis reconnect attempts reached cap; retrying every 15s...")
            return 15000
        }
        return Math.min(times * 500, 3000)
    }
})

let isReady = false

redis.on("ready", () => {
    isReady = true
    console.log("Redis connected and ready")
})

redis.on("error", (err) => {
    isReady = false
    console.warn("Redis error (server will continue with fallback):", err.message)
})

redis.on("close", () => {
    isReady = false
})

function isRedisReady() {
    return isReady && redis.status === "ready"
}

module.exports = { redis, isRedisReady }
