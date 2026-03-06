# Automated Test Cases – Summary

## Total automated test cases: **133**

| Module | File | Count | Description |
|--------|------|--------|-------------|
| **Auth (setup)** | `tests/auth.setup.ts` | 1 | Login with phone + OTP, save session |
| **Create Recommendations** | `tests/create-recommendations.spec.ts` | 31 | Happy path, negative, edge, security |
| **Manage Recommendations** | `tests/manage-recommendations.spec.ts` | 14 | Page load, negative, edge, security |
| **Cross-flow** | `tests/cross-flow.spec.ts` | 10 | Navigation, logout, auth, viewport |
| **Requirements: Create Recco** | `tests/requirements-create-recco.spec.ts` | 54 | PRD + neg + edge + **Stocks/Options + Intraday/Short/Mid + Buy/Sell (10)** |
| **Requirements: Manage Recco** | `tests/requirements-manage-recco.spec.ts` | 14 | PRD + negative (2) + edge (3) |
| **Requirements: Portal Login** | `tests/requirements-portal-login.spec.ts` | 9 | PRD + negative (2) + edge (2) |
| **Total** | | **133** | |

See **REQUIREMENTS_COVERAGE.md** for PRD requirement → test case mapping.

---

## Breakdown by suite

### Create Recommendations (31)

- **Happy path (8):** C-P1–C-P8 – form load, product/options/action, add target, trailing stoploss, basis, character count.
- **Negative (9):** C-N1–C-N9 – no stock, From > To, target 0, stoploss 0, entry 0–0, basis >500 chars, negative numbers, no option type, no action.
- **Edge (8):** C-E1–C-E8 – large numbers, decimals, add more target, switch product, stock search, double submit, current price, character count.
- **Extreme/Security (6):** C-X1–C-X6 – XSS in basis/search, SQL-like input, unicode, default 0 values, submit enabled.

### Manage Recommendations (14)

- **Happy path (5):** M-P1–M-P5 – page load, URL, main content, console errors, nav.
- **Negative (3):** M-N1–M-N3 – invalid/zero/negative ID in URL.
- **Edge (4):** M-E1–M-E4 – empty list, search, title, refresh.
- **Extreme (2):** M-X1–M-X2 – XSS in query, long query.

### Cross-flow (10)

- **X-1–X-10:** Create→Manage, Manage→Create, PN settings, Logout, direct URL without auth, refresh, user name, Advisor Portal title, keyboard Tab, mobile viewport.

### Requirements: Create Recco (44)

- **Product & defaults (4):** REQ-C1–REQ-C4.
- **Options-specific (5):** REQ-O1–REQ-O5.
- **Duration & Action (3):** REQ-D1–REQ-D3.
- **Entry/Target/SL (6):** REQ-E1–REQ-E6.
- **Basis & Submit (2):** REQ-B1–B2, REQ-S1–S2.
- **Stocks validation (4):** REQ-V1–REQ-V4.
- **Options validation (3):** REQ-VO1–REQ-VO3.
- **Stocks/Options + Intraday/Short term/Mid term + Buy/Sell (10):** Stocks+Intraday+Buy, Stocks+Intraday+Sell, Stocks+Short term+Buy, Stocks+Short term+Sell, Stocks+Mid term+Buy, Stocks+Mid term+Sell, Options+Intraday+Buy, Options+Short term+Buy, Options Mid term disabled, Options Sell disabled.
- **Negative (8):** REQ-N1–REQ-N8.
- **Edge (7):** REQ-EC1–REQ-EC7.

### Requirements: Manage Recco (14)

- **REQ-M1–REQ-M9:** Open/Closed, instant exit, modify, flow.
- **Negative (2):** REQ-MN1–REQ-MN2 – invalid ID, non-existent closed.
- **Edge (3):** REQ-ME1–REQ-ME3 – rapid tab switch, empty Open, refresh.

### Requirements: Portal Login (9)

- **REQ-L1–REQ-L5:** Login capability, access, flow.
- **Negative (2):** REQ-LN1–REQ-LN2 – Create/Manage without auth.
- **Edge (2):** REQ-LE1–REQ-LE2 – root redirect, deep link.

---

## Where to get test results

| Output | Location | Description |
|--------|----------|-------------|
| **TestNG results** | `test-results/testng-results.xml` | TestNG XML (Jenkins Publish TestNG Results). |
| **Test report** | `TEST_REPORT.md` | Run summary: passed/failed/skipped, failed list, issues count. |
| **HTML report** | `playwright-report/index.html` | Open in browser for details. |
| **This summary** | `TEST_CASES_SUMMARY.md` | Total count and breakdown (this file). |

After a Jenkins run, use **Build Artifacts** to download `TEST_REPORT.md`, `test-results/testng-results.xml`, and `TEST_CASES_SUMMARY.md`.
