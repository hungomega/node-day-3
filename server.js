const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

// Import middleware
const responseFormat = require("./src/middlewares/responseFormat");
const notFoundHandler = require("./src/middlewares/notFoundHandler");
const exceptionHandler = require("./src/middlewares/exceptionHandler");
const { apiRateLimiter } = require("./src/middlewares/rateLimiter");

// Import routes
const taskRoutes = require("./src/routes/task.routes");

// 1. Middleware toàn cục
app.use(express.json()); // Đọc dữ liệu JSON từ request body
app.use(responseFormat); // Chuẩn hóa response trả về

// 2. Khai báo routes
app.use("/api/tasks", taskRoutes); // CRUD Task

// Route test middleware success
app.get("/test-success", (req, res) => {
    res.success({ message: "Hello World" });
});

// Route test exception handler
app.get("/test-error", (req, res) => {
    throw new Error("Test exception");
});

// Route test rate limiter
app.get("/test-limit", apiRateLimiter, (req, res) => {
    res.success({ message: "Request successful" });
});

// 3. Middleware xử lý lỗi cuối cùng
app.use(notFoundHandler); // Xử lý route không tồn tại
app.use(exceptionHandler); // Xử lý exception

// 4. Khởi chạy server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});
