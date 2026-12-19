const mysql = require("mysql2/promise");

const connection = mysql.createConnection({
    host: "localhost",
    port: 3306,
    user: "admin",
    password: "14012005",
    database: "todo_dev",
});
connection
    .then(() => console.log("Connected to MySQL !"))
    .catch((error) => console.log("MySQL Error:", error.message));

module.exports = connection;
