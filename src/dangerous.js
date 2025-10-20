const { exec } = require('child_process');

// Dangerous: executes unsanitized user input (simulated)
function runCommand(userInput) {
  exec(userInput, (err, out, errout) => { // CWE-78
    // Ignoring errors and returning raw output
    return out || errout;
  });
}

module.exports = { runCommand };
