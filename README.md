# 📝 Todo API

🚀 Xây dựng REST API quản lý công việc (Todo) sử dụng Node.js, Express.js và MySQL.

## ✨ Chức năng
- 📋 Thêm, xem, cập nhật và xóa công việc (CRUD)
- 🗄️ Lưu trữ dữ liệu bằng MySQL
- 📦 Chuẩn hóa định dạng JSON response
- ⚠️ Middleware xử lý lỗi và ngoại lệ
- 🚦 Giới hạn số lượng request (Rate Limiter)
- 🔗 Xây dựng RESTful API

## 🛠️ Công nghệ
- Node.js
- Express.js
- MySQL
- mysql2

## 📥 Cài đặt

```bash
git clone https://github.com/hungomega/node-day-3.git
cd node-day-3
npm install
```

⚙️ Cấu hình database MySQL `todo_dev`, sau đó chạy server:

```bash
node server.js
```

🌐 Server: `http://localhost:3000`

## 🔗 API Endpoints

| Method | Endpoint | Chức năng |
|---|---|---|
| GET | `/api/tasks` | 📋 Lấy danh sách công việc |
| GET | `/api/tasks/:id` | 🔍 Lấy công việc theo ID |
| POST | `/api/tasks` | ➕ Thêm công việc |
| PUT | `/api/tasks/:id` | ✏️ Cập nhật công việc |
| DELETE | `/api/tasks/:id` | 🗑️ Xóa công việc |

## 🧪 API kiểm thử Middleware
- `/test-success` – Kiểm thử response thành công
- `/test-error` – Kiểm thử xử lý ngoại lệ
- `/test-limit` – Kiểm thử giới hạn request

---

📚 **Dự án thực hành**

Thực hành xây dựng REST API với Express.js, Middleware và MySQL.
