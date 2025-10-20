const mysql = require('mysql');

// Hardcoded credentials (bad)
const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'P@ssw0rd',
  database: 'test'
});

// SQL Injection via string concatenation
function findUser(username) {
  const sql = "SELECT * FROM users WHERE name = '" + username + "'"; // CWE-89
  return new Promise((resolve, reject) => {
    conn.query(sql, (err, rows) => {
      if (err) reject(err); else resolve(rows);
    });
  });
}

module.exports = { findUser };
