# Playwright RealWorld Conduit QA Framework — Enterprise v5 Final Polish

A GitHub-ready QA engineering portfolio project built with **Playwright + TypeScript** around a RealWorld Conduit-style application.

This repository demonstrates the full QA process, not just automated clicks:

```text
requirements → risk analysis → test strategy → UI/API/DB tests → security/accessibility/performance → CI quality gates → evidence → release decision
```

## Why this project stands out

Most QA portfolio projects stop at login tests. This one shows how a QA engineer thinks across product risk, test layers, CI/CD, reporting and release readiness.

| Area | Included |
|---|---|
| UI automation | Page Object Model, fixtures, smoke/regression flows |
| API testing | Auth, articles, comments, tags, negative cases |
| Integration testing | API creates data → UI validates it; UI creates data → API verifies it |
| Database testing | Local PostgreSQL validation for users, articles and comments |
| Contract testing | Zod schemas, OpenAPI strategy and Pact-ready consumer contract examples |
| Security testing | JWT/session, permissions, authorization matrix, XSS/input validation, ASVS mapping, ZAP workflow |
| Supply chain security | Dependabot, dependency review, SBOM generation and CodeQL workflow |
| Boundary testing | Invalid emails, long fields, missing payloads, pagination edges |
| Accessibility | Axe scans, keyboard navigation, ARIA/form control checks |
| Performance | API budgets, frontend budgets, Core Web Vitals checks, Lighthouse CI and k6 load smoke |
| Resilience | Mocked 500, empty, slow and failed network states |
| Visual regression | Stable component/page screenshot checks |
| Mobile/responsive | Mobile viewport and navigation coverage |
| Observability | Console errors, page errors, failed request capture, request IDs, metrics endpoint |
| CI/CD | PR gate, nightly regression, sharded reports, smart test selection, dashboard publishing |
| Manual QA | Test plan, test cases, exploratory charters, regression checklist, release checklist |
| Evidence | Quality dashboard, release report, bug evidence, trace analysis and interview demo script |

## Tech stack

- Playwright Test
- TypeScript
- Node.js / Express
- PostgreSQL
- Docker Compose
- Zod
- Axe accessibility checks
- Allure report
- k6 load testing scripts
- Lighthouse CI
- Pact-ready contract examples
- CodeQL / Dependabot / Dependency Review / SBOM
- GitHub Actions
- ESLint / Prettier / Husky

## Execution modes

### 1. Hosted public mode

Default mode uses hosted Conduit-compatible demo URLs from `.env.example`.

```bash
npm install
npx playwright install
cp .env.example .env
npm run test:api
npm run test:smoke
```

Use this for quick demos.

### 2. Local enterprise mode

Local mode runs the app, API and PostgreSQL through Docker.

```bash
npm install
npx playwright install
npm run local:up
npm run test:local:ultimate
npm run local:down
```

Use this for the strongest interview story because it enables real UI + API + DB validation.

## Main commands

```bash
npm run quality
npm run test:api
npm run test:contract
npm run test:pact
npm run test:security
npm run test:boundary
npm run test:db
npm run test:ui
npm run test:integration
npm run test:a11y
npm run test:visual
npm run test:resilience
npm run test:mobile
npm run test:frontend-performance
npm run test:local:ultimate
npm run test:release-candidate
```

## Security and supply chain commands

```bash
npm run openapi:lint
npm run mutation
npm run sbom:generate
npm run lighthouse
```

## Reports and evidence

```bash
npm run report
npm run test:allure
npm run allure:generate
npm run allure:open
npm run quality:dashboard
npm run release:report
```

Evidence folders:

- `quality-dashboard/`
- `test-evidence/`
- `release-reports/`
- `docs/assets/`
- `portfolio/`
- `portfolio-site/`

## Architecture overview

```mermaid
flowchart LR
  QA[QA Process] --> Strategy[Risk + Traceability + Test Strategy]
  Strategy --> Tests[Playwright Test Suite]
  Tests --> UI[UI Layer]
  Tests --> API[API Layer]
  Tests --> DB[DB Layer]
  Tests --> Security[Security + ASVS + ZAP]
  Tests --> A11y[Accessibility]
  Tests --> Perf[Performance + Lighthouse + k6]
  Tests --> Reports[HTML / Allure / Dashboard]
  Reports --> Release[Release Readiness + Evidence]
  CI[GitHub Actions] --> Tests
  CI --> CodeQL[CodeQL]
  CI --> Deps[Dependabot + Dependency Review]
  CI --> SBOM[SBOM]
```

## Project structure

```text
apps/                    Local API and frontend
components/              Reusable UI components
fixtures/                Custom Playwright fixtures
pages/                   Page Object Model
support/                 API, DB, factories, schemas, observability helpers
tests/                   UI, API, DB, contract, security, a11y, performance, mobile
load-tests/              k6 load smoke scripts
manual-testing/          Manual QA assets
docs/                    Strategy, risk, traceability, security, release and polish docs
portfolio/               Interview walkthrough and pitch docs
portfolio-site/          Static portfolio landing page for GitHub Pages
quality-dashboard/       Static dashboard generator and dashboard page
test-evidence/           Sample bug, trace and failed-test analysis
release-reports/         Release report templates and examples
.github/workflows/       CI quality gates and publishing workflows
```

## Best interview explanation

> I built a full QA framework around a RealWorld Conduit-style application. It covers UI, API, database, contract, security, accessibility, visual, performance, resilience and mobile testing. I also documented the QA process with risk-based testing, traceability matrix, manual test plan, exploratory charters, flaky-test tracking and release readiness. The strongest integration flow is: API creates data, UI validates it, DB confirms it, and CI publishes the report.

## 5-minute demo path

1. Open this README and show the architecture diagram.
2. Show `tests/integration/api-ui-db.article.spec.ts`.
3. Run `npm run test:api`.
4. Run `npm run test:smoke`.
5. Open `quality-dashboard/index.html`.
6. Show `.github/workflows/pr-quality-gate.yml`.
7. Show `release-reports/release-1.0.0.md`.

A full script is available in `portfolio/demo-video-script.md`.

## Final GitHub setup after upload

After pushing the repository to GitHub:

1. Enable GitHub Pages with GitHub Actions as source.
2. Enable Dependabot alerts.
3. Enable CodeQL code scanning.
4. Configure branch protection using `docs/BRANCH_PROTECTION.md`.
5. Run `Publish QA Dashboard` workflow.
6. Replace placeholder report assets in `docs/assets/` with real screenshots from your machine or CI.

## Known limitations

See `docs/KNOWN_LIMITATIONS.md`. This project is intentionally honest about the difference between QA-level regression checks, demo infrastructure and production-grade security/performance programs.

## License

MIT. See `LICENSE`.
