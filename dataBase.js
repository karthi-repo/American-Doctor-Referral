const mysql = require('mysql2');
const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "/2632*",
    database: "newproject_1_8_25"
});

module.exports = pool.promise();