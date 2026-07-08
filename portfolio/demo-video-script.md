# Demo Video Script — 7 Minute QA Portfolio Walkthrough

Use this script for a Loom/YouTube/LinkedIn demo.

## 0:00 — Intro

"This is my Playwright QA engineering framework for a RealWorld Conduit-style application. It covers not only UI automation, but the full QA process: API, DB, contract, security, accessibility, performance, CI/CD, reporting and release evidence."

## 0:30 — Architecture

Open `README.md` and `docs/ARCHITECTURE.md`.

Say:

"The framework supports two modes: public hosted mode for quick demo and local Docker mode for full UI + API + DB validation."

## 1:15 — Test layers

Show `tests/` folder.

Point out:

- `tests/api`
- `tests/ui`
- `tests/integration`
- `tests/db`
- `tests/security`
- `tests/contract`
- `tests/accessibility`
- `tests/performance`
- `tests/resilience`
- `tests/responsive`

## 2:15 — Run a fast API test

```bash
npm run test:api
```

Say:

"API tests cover positive and negative flows, and contract tests verify response shape, not only status code."

## 3:00 — Run a UI smoke test

```bash
npm run test:smoke
```

Say:

"UI tests use Page Object Model, fixtures, stable locators and trace/video/screenshot artifacts on failure."

## 3:45 — Show strongest integration flow

Open:

- `tests/integration/api-ui-db.article.spec.ts`

Say:

"This is the strongest flow: API creates data, UI validates it, database confirms it."

## 4:30 — Show quality gates

Open `.github/workflows/`.

Show:

- PR quality gate
- sharded regression
- CodeQL
- dependency review
- SBOM
- Lighthouse CI
- ZAP baseline

## 5:15 — Show quality evidence

Open:

- `quality-dashboard/index.html`
- `test-evidence/`
- `release-reports/release-1.0.0.md`

Say:

"The project includes evidence, not only code. This is important in real QA work because stakeholders need understandable quality status."

## 6:15 — Manual QA process

Open `manual-testing/` and `docs/TRACEABILITY_MATRIX.md`.

Say:

"I connected manual QA and automation through test plan, test cases, exploratory charters, risk-based testing and traceability matrix."

## 6:50 — Closing pitch

"This project demonstrates how I think as a QA engineer: not just automating clicks, but validating product risk across UI, API, DB, security, accessibility, performance, CI quality gates and release readiness."
