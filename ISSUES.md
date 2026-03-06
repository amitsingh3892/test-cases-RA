# Advisory Portal – Test Run Issues & Test Case List

**For a run summary (how many tests failed, how many issues):** see **TEST_REPORT.md** after each test run, or get it from Jenkins build artifacts.

---

## Test run result (current environment)

**Run date:** As of last execution  
**Base URL:** `https://advisory.dev.tiqs.in`

### Critical: Environment / access

| # | Issue | Severity | Details |
|---|--------|----------|---------|
| 1 | **Access Denied** when opening base URL | **Critical** | Navigating to `https://advisory.dev.tiqs.in/` returns an XML response: `<Code>AccessDenied</Code>`, `<Message>Access Denied</Message>`. The login page never loads. Likely causes: IP allowlist, VPN required, or env not exposed to the runner. |
| 2 | **Auth setup fails** | **Critical** | All 56 tests depend on auth setup. Because of (1), the setup step never finds the phone/OTP fields and times out. No tests run. |

**What to do:** Ensure the machine/CI running Playwright can reach `https://advisory.dev.tiqs.in` (VPN, network, or use a reachable `baseURL` in `playwright.config.ts`). Then re-run the suite.

---

## Application issues (from earlier analysis)

These are product/UX issues to fix in the app, not test failures.

### Create Recommendations

| # | Issue | Severity |
|---|--------|----------|
| 1 | Default **0** in required numeric fields (Entry From/To, Target price, Stoploss) | High |
| 2 | **Submit** enabled with invalid/default (0) values | High |
| 3 | **Stock name** required but empty; **Current price: --** with no selection | Medium |
| 4 | **Trailing stoploss** checked by default – confirm if intended | Low |
| 5 | Numeric inputs: step/UX for price fields | Low |
| 6 | **Add more target**: test add/remove and validation | To test |
| 7 | **Basis of recommendation**: enforce 500-char limit and counter | To verify |
| 8 | **Entry range**: validate From ≤ To and reject 0 where invalid | To verify |

### Manage Recommendations

| # | Issue | Severity |
|---|--------|----------|
| 1 | Behaviour for invalid/zero/negative IDs in URL | To verify |
| 2 | Empty list, search, filters, pagination | To test |
| 3 | Edit/delete and concurrent use | To test |

### Cross-flow / global

| # | Issue | Severity |
|---|--------|----------|
| 1 | Unauthenticated access to `/create-recommendations` (redirect vs 403) | To verify |
| 2 | Logout and session expiry handling | To verify |

---

## Playwright test cases added

All of the following are implemented in this repo. They did not run in the last execution because of **Access Denied** (see above).

### Create Recommendations (`tests/create-recommendations.spec.ts`)

- **A1. Happy path:** C-P1–C-P8 (form loads, product/options/action, add target, trailing stoploss, basis, character count, option types).
- **A2. Negative:** C-N1–C-N9 (no stock, From > To, target 0, stoploss 0, entry 0–0, basis >500 chars, negative numbers, no option type, no action).
- **A3. Edge:** C-E1–C-E8 (large numbers, decimals, add more target, switch product, stock search, double submit, current price, character count).
- **A4. Extreme/Security:** C-X1–C-X6 (XSS in basis/search, SQL-like input, unicode/emoji, default 0 values, submit enabled by default).

### Manage Recommendations (`tests/manage-recommendations.spec.ts`)

- **B1. Happy path:** M-P1–M-P5 (page load, URL, main content, console errors, nav).
- **B2. Negative:** M-N1–M-N3 (invalid/zero/negative ID in URL).
- **B3. Edge:** M-E1–M-E4 (empty list, search, title, refresh).
- **B4. Extreme:** M-X1–M-X2 (XSS in query, long query).

### Cross-flow (`tests/cross-flow.spec.ts`)

- **X-1–X-10:** Create→Manage, Manage→Create, PN settings, Logout, direct URL without auth, refresh on Create, user name, Advisor Portal title, keyboard Tab, mobile viewport.

---

## How to run tests

```bash
cd "/Users/amit-kumar-singh/test- cases-RA"
npm install
npx playwright install chromium
npx playwright test
```

- **When you get Access Denied:** Fix network/VPN or set `baseURL` in `playwright.config.ts` to a reachable instance, then run again.
- **Create-only:** `npm run test:create`
- **Manage-only:** `npm run test:manage`
- **Cross-flow only:** `npm run test:cross`
- **Report:** `npm run report` (after a run that produced HTML report).

---

## Summary

- **56 Playwright tests** are added; **0 ran** in the last run due to **Access Denied** from `https://advisory.dev.tiqs.in`.
- **First fix:** Make the Advisory Portal URL reachable from the test runner (or point `baseURL` to a reachable env), then re-run to get a real **list of failing tests** and app issues.
- **Second:** Address the **application issues** in the table above (default 0, validation, submit state, etc.) so the new failures from the test run go down.
