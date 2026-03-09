const mysql = require('mysql2/promise');

// Create a connection with db
const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Prince-zoho1',
    database: 'TodoList',
});

module.exports = db;
