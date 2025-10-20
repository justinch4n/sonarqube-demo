# Bad App — SonarCloud Demo Project

This repository is intentionally full of code smells, bugs, and security issues to showcase SonarCloud findings.

## Quick Start (GitHub + SonarCloud)
1) Create an org and project at https://sonarcloud.io, choose **GitHub** and import your repo.
2) In SonarCloud, generate a **SONAR_TOKEN** and add it to GitHub Secrets:
   - Repo → Settings → Secrets → Actions → New repository secret
   - Name: `SONAR_TOKEN`, Value: <your token>
3) Edit `sonar-project.properties` and set:
   - `sonar.organization=...`
   - `sonar.projectKey=...`
4) Commit & push. The included GitHub Action will run and send analysis to SonarCloud.

## What to Expect
- Hardcoded secrets and credentials
- SQL injection via string concatenation
- Command injection (child_process.exec with user input)
- Weak crypto (MD5), weak randomness
- Duplicated code, long functions, commented-out code, unused vars
- Empty catch blocks, broad exception handling

## Local Run (not necessary for analysis)
```bash
npm install
npm start
```
