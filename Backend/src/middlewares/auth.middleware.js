const jwt = require("jsonwebtoken")
const { redis, isRedisReady } = require("../config/redis")



async function authUser(req, res, next) {

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided."
        })
    }

    let decoded
    try {
        decoded = jwt.verify(token, process.env.JWT_SECRET)
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token."
        })
    }

    if (isRedisReady()) {
        try {
            const isTokenBlacklisted = await redis.get(`bl:${token}`)

            if (isTokenBlacklisted) {
                return res.status(401).json({
                    message: "token is invalid"
                })
            }
        } catch (err) {
            console.warn("Redis blacklist check failed (failing open):", err.message)
        }
    }

    req.user = decoded
    next()

}


module.exports = { authUser }
