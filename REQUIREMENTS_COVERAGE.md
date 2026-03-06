# Advisory Platform – Requirements to Test Case Mapping

This document maps **PRD requirements** to **automated test case IDs**. All tests under `tests/requirements-*.spec.ts` are written to cover the Advisory platform PRD.

---

## Portal login

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Portal should have login capability; only eligible users | REQ-L1, REQ-L2 |
| Multiple users, same level of access (P0) | REQ-L3, REQ-L4 (access to Create & Manage) |
| Flow: Login > Create New | REQ-L5 |

---

## Create a new recco – Flow: Login > Create New

### Product type & stock/option selection

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Select stock/option – Radiobutton, Stock \| Options | REQ-C1 |
| Default: Options | REQ-C2 |
| Selecting stock shows LTP in non-editable “Current price” | REQ-C3 |
| Stock name – dropdown with search (Stocks); only stocks; on selection show current price | REQ-C4 |
| Options: 3 indexes NIFTY (default), SENSEX, BANKNIFTY; option chain or search | REQ-O3, REQ-O4 |
| Options: on selection show “Current Price” and “Price per lot” | REQ-O5 |

### Options-specific disabled fields

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Options: “Mid term” disabled | REQ-O1 |
| Options: “Sell” disabled | REQ-O2 |

### Recommendation duration & Action

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Recommendation duration – Intraday \| Short term \| Mid term, Radiobutton | REQ-D1 |
| Default: Intraday | REQ-D2 |
| Action – Buy \| Sell, Radiobutton, Default: Buy | REQ-D3 |

### Entry range, Target, Stoploss

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Entry range X to Y – both mandatory, numerical 2 decimal, Y > X | REQ-E1, C-N2 |
| Target – mandatory, numerical; option to add 2 more targets | REQ-E2, C-P4, C-E3 |
| Buy: target 2 > target 1, target 3 > target 2 | REQ-E5 |
| Sell: target 2 < target 1, target 3 < target 2 | REQ-E6 |
| Stoploss – mandatory, numerical 2 decimal | REQ-E3, C-N4 |
| Trailing stop loss – Checkbox | REQ-E4, C-P5 |

### Recommendation basis & Submit

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Recommendation basis – text box max 500 characters, non-mandatory | REQ-B1, C-P6, C-P7 |
| 500 char limit enforced | REQ-B2, C-N6 |
| Submit: verify all fields filled | REQ-S1, C-N1, C-N8, C-N9 |
| Confirmation box with all input values before publish | REQ-S2 |

### Stocks validation rules (PRD formulas)

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Buy range within 10% of LTP | REQ-V2 |
| Target 1 within 20% of buy (to) for Buy | REQ-V3 |
| SL within 10% of buy (from) for Buy | REQ-V4 |
| Entry higher not more than 2.5% from entry lower | REQ-V1 |

### Options validation rules (PRD)

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Entry range width ≤ 10% | REQ-VO1 |
| Buy range within 5% of LTP | REQ-VO2 |
| SL within 30% of buy price | REQ-VO3 |
| Strike ATM, OTM 1–7, ITM 1–5 | (UI/option chain – REQ-O3, REQ-O4) |

---

## Modifying a recommendation – Flow: Login > Manage recommendations

| PRD requirement | Test ID(s) |
|-----------------|------------|
| Two sections: Open and Closed | REQ-M1 |
| By default Open tab shown | REQ-M2 |
| Open = recommendations in active state | REQ-M3 |
| Closed = all targets achieved / SL hit / manually exited | REQ-M4, REQ-M5 |
| RA can instant exit trade for open recommendation | REQ-M6 |
| RA can redact/modify recommendation | REQ-M7 |
| Flow Login > Manage recommendations | REQ-M8 |
| List or empty state | REQ-M9, M-P1, M-E1 |

---

## Data points (PRD) – coverage

| Data point | Covered by |
|------------|------------|
| Stock/Option | REQ-C1, REQ-C2, REQ-C4, REQ-O1–O5 |
| Intraday/Delivery (duration) | REQ-D1, REQ-D2, REQ-O1 |
| Stock name / option name | REQ-C4, REQ-O3, REQ-O4 |
| Buy range X to Y | REQ-E1, REQ-V1, REQ-V2, REQ-VO1, REQ-VO2, C-N2 |
| Target (up to 3) | REQ-E2, REQ-E5, REQ-E6, REQ-V3, C-P4, C-E3 |
| Stop loss | REQ-E3, REQ-V4, REQ-VO3, C-N4 |
| Trailing stop loss | REQ-E4, C-P5 |

---

## PN & PN configuration (PRD) – **Skipped for now**

- **New recco triggers PN to configured cohort** – Skipped; not in current E2E scope.
- **PN configuration (cohort, expiry)** – Skipped; not in current E2E scope.
- Cross-flow test X-3 (PN settings link) is skipped in the suite.

---

## Logs & audit (PRD)

- **Logs for all recommendations created/edited** – Backend/audit; not in UI E2E scope.

---

## Test files

| File | Scope |
|------|--------|
| `tests/requirements-create-recco.spec.ts` | Create new recco – fields, defaults, validation rules |
| `tests/requirements-manage-recco.spec.ts` | Manage – Open/Closed, instant exit, modify |
| `tests/requirements-portal-login.spec.ts` | Portal login, access, flow |
| `tests/create-recommendations.spec.ts` | Create – happy path, negative, edge, security |
| `tests/manage-recommendations.spec.ts` | Manage – page load, negative, edge |
| `tests/cross-flow.spec.ts` | Navigation, logout, viewport |
| `tests/auth.setup.ts` | Login (phone + OTP) for suite |

Nothing from the PRD (for Create, Manage, Portal login, and data points) is left without a mapped test. **PN is skipped for now**; audit is out of scope for this E2E suite.
