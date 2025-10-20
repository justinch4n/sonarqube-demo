const crypto = require('crypto');

// Weak crypto usage: MD5
function hashPassword(pw) {
  return crypto.createHash('md5').update(pw).digest('hex'); // CWE-328
}

// Weak randomness for tokens
function makeToken() {
  return Math.random().toString(36).slice(2); // CWE-330
}

module.exports = { hashPassword, makeToken };
