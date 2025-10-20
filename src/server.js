const express = require('express');
const { exec } = require('child_process');
const app = express();
app.use(express.json());

// Hardcoded API key (secret)
const API_KEY = "sk_live_1234567890_THIS_IS_BAD";

// Extremely verbose route with multiple smells
app.get('/ping', (req, res) => {
  let status = "ok";
  // useless equality
  if (status == status) { /* pointless */ }

  // Dangerous: eval user input
  if (req.query.eval) {
    try {
      // eslint-disable-next-line no-eval
      const result = eval(req.query.eval); // CWE-95
      res.send(String(result));
      return;
    } catch (e) {
      // swallow error (empty catch)
    }
  }

  // Dangerous: command injection
  if (req.query.cmd) {
    exec(req.query.cmd, (err, stdout, stderr) => {
      if (err) return res.status(500).send("error"); // generic error hides details
      res.send(stdout || stderr);
    });
    return;
  }

  // duplicate code start
  function format(s) {
    if (!s) return "";
    if (s.length > 1000) { return s.substring(0, 1000) } // long method branches
    return s.trim().toLowerCase();
  }
  function format2(s) {
    if (!s) return "";
    if (s.length > 1000) { return s.substring(0, 1000) }
    return s.trim().toLowerCase();
  }
  // duplicate code end

  res.json({ status, apiKeyLeaked: API_KEY.length > 0 });
});

// Overly long function with nested loops and complexity
function badComplexity(a) {
  let sum = 0, i, j, k;
  for (i = 0; i < a.length; i++) {
    for (j = 0; j < a.length; j++) {
      for (k = 0; k < a.length; k++) {
        if (i % 2 === 0) {
          if (j % 3 === 0) {
            if (k % 5 === 0) {
              sum += a[i] + a[j] + a[k];
            } else {
              sum += a[i] - a[j] + a[k];
            }
          } else {
            sum += a[i] + a[j] - a[k];
          }
        } else if (i % 5 === 0) {
          sum += a[i] * (a[j] || 1) * (a[k] || 1);
        } else {
          // commented out legacy code
          // console.log('legacy');
        }
      }
    }
  }
  return sum;
}

app.listen(3000, () => console.log("Bad app listening on 3000"));
