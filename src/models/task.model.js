const connection = require("../config/database");

async function findAll() {
    const conn = await connection; // connection là  1 promise kêt nối vs MySQL được tạo trong database.js
    // conn nhận được đối tượng kết nối MySQL để thực hiện truy vấn
    const [rows] = await conn.query("SELECT * FROM tasks");

    return rows; // danh sách dữ liệu trả về
}

async function findOne(id) {
    const conn = await connection; // connection là  1 promise kêt nối vs MySQL được tạo trong database.js
    // conn nhận được đối tượng kết nối MySQL để thực hiện truy vấn
    const [rows] = await conn.query("SELECT * FROM tasks WHERE id = ?", [id]);

    return rows[0] || null;
}

async function create(taskData) {
    const conn = await connection;
    const [results] = await conn.query(
        "INSERT INTO tasks (title, completed) VALUES (?,?)",
        [taskData.title, taskData.completed ?? false],
    );
    return results.insertId;
}

async function update(id, taskData) {
    const conn = await connection;
    const [results] = await conn.query(
        "UPDATE tasks SET title = ?, completed = ? WHERE id = ?",
        [taskData.title, taskData.completed, id],
    );
    return results.affectedRows; // Trả về số dòng bị ảnh hưởng
}

async function destroy(id) {
    const conn = await connection;
    const [results] = await conn.query("DELETE FROM tasks WHERE id = ?", [id]);
    return results.affectedRows;
}

module.exports = {
    findAll,
    findOne,
    create,
    update,
    destroy,
};