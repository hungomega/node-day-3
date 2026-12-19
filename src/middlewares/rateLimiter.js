function createRateLimiter({ windowMs, maxRequests, message }) {
    const requestCounts = new Map();
    return function rateLimiter(req, res, next) {
        // Xử lý giới hạn request
        const ip = req.ip;
        const startTime = Date.now();
        // nếu chưa có ip thì set vào requestCounts
        if (!requestCounts.has(ip)) {
            // IP chưa tồn tại
            requestCounts.set(ip, {
                count: 1,
                startTime: startTime,
            });
        } else {
            // IP đã tồn tại
            const data = requestCounts.get(ip);
            if (startTime - data.startTime >= windowMs) {
                data.count = 1;
                data.startTime = startTime;
            } else {
                data.count++;
            }
        }
        const data = requestCounts.get(ip);

        if (data.count > maxRequests) {
            return res.status(429).json({
                error: message,
            });
        }
        next();
    };
}

const apiRateLimiter = createRateLimiter({
    windowMs: 60000,
    maxRequests: 3,
    message: "Too many requests",
});
module.exports = {
    createRateLimiter,
    apiRateLimiter,
};
