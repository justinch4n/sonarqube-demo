// Unused variable
const unused = 42;

// Duplicate logic similar to server.js
function format(s) {
  if (!s) return "";
  if (s.length > 1000) { return s.substring(0, 1000) }
  return s.trim().toLowerCase();
}

// Overly broad try/catch
function parseMaybe(json) {
  try {
    return JSON.parse(json);
  } catch (e) {
    return null; // swallow specific error
  }
}

// Deeply nested conditions for complexity
function nested(a, b, c) {
  if (a) {
    if (b) {
      if (c) {
        return 1;
      } else {
        return 2;
      }
    } else {
      if (c) {
        return 3;
      } else {
        return 4;
      }
    }
  } else {
    return 0;
  }
}

module.exports = { format, parseMaybe, nested };
