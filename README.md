# Advisory Portal – Playwright E2E Tests

E2E test suite for **Create Recommendations** and **Manage Recommendations** on the Advisory Portal (`https://advisory.dev.tiqs.in`).

## Setup

```bash
npm install
npx playwright install chromium
```

## Run tests

```bash
# Full suite (requires auth; baseURL must be reachable)
npx playwright test

# By area
npm run test:create   # Create Recommendations only
npm run test:manage  # Manage Recommendations only
npm run test:cross   # Cross-flow only

# With UI
npx playwright test --headed

# HTML report (after a run)
npm run report
```

## Auth

- **Phone:** `9999999991`
- **OTP:** `9991`

The `auth.setup.ts` project runs first and saves session to `playwright/.auth/user.json`. All other tests use this storage state.

If you see **Access Denied** when opening the base URL, the environment is not reachable (VPN/network/baseURL). Update `baseURL` in `playwright.config.ts` to a reachable instance and re-run.

## Test coverage

- **Create Recommendations:** Happy path, negative validation, edge cases, security (XSS, SQL-like, unicode).
- **Manage Recommendations:** Page load, invalid IDs, empty list, search, refresh, URL security.
- **Cross-flow:** Create↔Manage navigation, PN settings, Logout, unauthenticated access, refresh, keyboard, mobile viewport.

See **ISSUES.md** for the list of issues (from test run + app analysis) and the full test-case list.

## Test report (for team)

After every run, **TEST_REPORT.md** is generated in the project root. It includes:

- **Test summary:** Total tests, Passed, Failed, Skipped, Duration
- **Issues summary:** Number of test failures (this run) and number of known application issues (15)
- **Failed tests:** Table of each failed test with error message
- **Known application issues:** Short list (see ISSUES.md for full list)

Share **TEST_REPORT.md** with the team for a single view of test results and issue counts.

## Jenkins

To run in Jenkins and publish the report:

1. Create a **Pipeline** job and point it at this repo (Jenkinsfile at root).
2. Ensure the agent has **Node.js** and network access to the base URL.
3. After each run, Jenkins will:
   - Publish **JUnit** from `test-results/junit.xml` (test trend)
   - Archive **playwright-report/**, **test-results/**, and **TEST_REPORT.md**

See **docs/JENKINS.md** for detailed Jenkins setup and how to share the report with the team.
