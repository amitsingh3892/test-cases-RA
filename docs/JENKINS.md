# Running E2E Tests in Jenkins

## Create pipeline on builder.dev.tiqs.in

**Jenkins URL:** [https://builder.dev.tiqs.in/](https://builder.dev.tiqs.in/)

### Steps to create the pipeline

1. **Log in** to https://builder.dev.tiqs.in/ with your Jenkins credentials.

2. **New Item**
   - Click **New Item**.
   - Enter a name (e.g. `Advisory-Portal-E2E` or `test-cases-RA`).
   - Select **Pipeline**.
   - Click **OK**.

3. **Configure the job**
   - **General:** Leave defaults or add a description (e.g. “Playwright E2E – Create & Manage Recommendations”).
   - **Pipeline** section:
     - **Definition:** select **Pipeline script from SCM**.
     - **SCM:** select **Git**.
     - **Repository URL:** your repo URL (e.g. `https://github.com/your-org/test-cases-RA.git` or the actual clone URL).
     - **Credentials:** add Git credentials if the repo is private (e.g. username/password or SSH key).
     - **Branch:** `*/main` or your default branch (e.g. `*/master`).
   - Click **Save**.

4. **Run the pipeline**
   - Click **Build Now**.
   - Open the build number → **Console Output** to see logs.
   - After the run, open **Build Artifacts** (or **Workspace**) and download **TEST_REPORT.md** to share with the team.

5. **If the agent doesn’t have Node.js**
   - Go to **Manage Jenkins** → **Global Tool Configuration**.
   - Add **Node.js** (e.g. “NodeJS20”), install automatically, Save.
   - In the Jenkinsfile, you can wrap the pipeline in a `node { ... }` block or use the Node.js pipeline plugin’s `nodejs('NodeJS20')` so the job runs on an agent with Node.

6. **Network**
   - The build agent must be able to reach `https://advisory.dev.tiqs.in`. If that URL is behind VPN or allowlist, run the job on an agent that has access (e.g. **DeviceLab_Agent** or **tiqsios-machine** when online).

---

## Prerequisites

- **Node.js** (v18 or v20 recommended) installed on the Jenkins agent or use a Node.js Docker image.
- Network access from the agent to `https://advisory.dev.tiqs.in` (or the `baseURL` you set). If the URL is behind VPN or allowlist, the agent must have access.

## Pipeline (Jenkinsfile)

The repo includes a `Jenkinsfile` that:

1. **Checkout** – Checks out the repository.
2. **Install** – Runs `npm install` and `npx playwright install chromium --with-deps`.
3. **E2E Tests** – Runs `npx playwright test`.
4. **Post** – Publishes JUnit results and archives artifacts.

### Artifacts archived

| Artifact | Description |
|----------|-------------|
| `TEST_REPORT.md` | **Share with team** – Summary: total tests, passed, failed, skipped, duration, failed test list, and known application issues count. |
| `TEST_CASES_SUMMARY.md` | **Total automated test cases (56)** and breakdown by module. |
| `playwright-report/` | HTML report – Open `index.html` in browser for detailed results. |
| `test-results/` | **TestNG XML** (`testng-results.xml`), screenshots, traces, videos (on failure). |

### TestNG results

- **test-results/testng-results.xml** is generated in TestNG XML format. The Jenkins **TestNG Results** plugin is used via the `testNG` step so Jenkins shows the TestNG trend (passed/failed/skipped). Install the [TestNG Plugin](https://plugins.jenkins.io/testng-plugin/) if the step is not available.

## Setup in Jenkins

1. **New Item** → Pipeline.
2. **Pipeline** → Definition: “Pipeline script from SCM”.
3. **SCM**: Git, repo URL, branch.
4. **Save** and **Build Now**.

Optional:

- **Node.js**: In “Pipeline” or “Global Tool Configuration”, add Node.js and in the Jenkinsfile use e.g. `nodejs('NodeJS20')` or wrap the pipeline in a `node { ... }` block with the Node tool.
- **Docker**: Use a Docker agent with Node + Chromium deps if you prefer:
  ```groovy
  agent {
    docker {
      image 'mcr.microsoft.com/playwright:v1.49.0-jammy'
      args '-u root'
      reuseNode true
    }
  }
  ```
  Then you can use `npx playwright install chromium` (no `--with-deps` needed in the image).

## Report to share with team

After each run:

1. Open the build → **Build Artifacts** (or “Workspace”).
2. Download **TEST_REPORT.md** and share it.

It contains:

- **Test summary:** Total tests, Passed, Failed, Skipped, Duration.
- **Issues summary:** Test failures (this run) and Known application issues (15 from analysis).
- **Failed tests:** Table of failed test name, project, and error.
- **Known application issues:** Short list with link to ISSUES.md.

So the team gets both “how many tests failed” and “how many application issues we track” in one place.
