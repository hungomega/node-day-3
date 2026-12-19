function responseFormat(req, res, next) {
    res.success = function (data, status = 200) {
        return res.status(status).json({
            status: "success",
            data,
        });
    };

    res.error = function (status, message, error = null) {
        return res.status(status).json({
            status: "error",
            error,
            message,
        });
    };

    next(); // cho phép middleware đi đến nơi tiếp theo
}

module.exports = responseFormat;