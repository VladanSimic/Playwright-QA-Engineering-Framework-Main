# 5-Minute Interview Demo Script

## 1. Start with architecture

Show `README.md` and `portfolio/architecture-overview.md`.

Say:

> This is not just a Playwright test repo. It is a QA framework covering UI, API, DB, security, accessibility, performance, contracts and CI.

## 2. Show local stack

```bash
npm run local:up
```

Explain:

> I can run a controlled local environment instead of depending only on public demo services.

## 3. Show integration test

Open:

```text
tests/integration/api-ui-db.article.spec.ts
```

Say:

> API creates data, UI verifies user-facing behavior, DB confirms persisted state.

## 4. Show security layer

Open:

```text
tests/security/authorization-matrix.spec.ts
docs/security/OWASP_ASVS_MAPPING.md
```

Say:

> I cover role/permission risk through an authorization matrix, not random negative tests.

## 5. Show quality gates

Open:

```text
.github/workflows/pr-quality-gate.yml
.github/workflows/sharded-regression.yml
.github/workflows/lighthouse-ci.yml
```

Say:

> PRs run fast quality gates. Nightly pipelines run broader coverage.

## 6. Show evidence

```bash
npm run quality:dashboard
npm run report
```

Explain reports, trace viewer, Allure and dashboard.
