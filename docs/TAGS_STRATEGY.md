# Test Tags Strategy

Tags make the suite controllable. They allow fast PR checks, deeper nightly regression and targeted debugging.

## Core tags

| Tag | Meaning | Typical pipeline |
|---|---|---|
| `@smoke` | Critical happy path coverage | Every PR |
| `@critical` | Business-critical risk | Every PR |
| `@api` | API functional checks | Every PR / nightly |
| `@ui` | UI functional checks | Every PR smoke / nightly full |
| `@db` | Database validation | Local/nightly |
| `@contract` | API schema/OpenAPI checks | Every PR |
| `@security` | Auth, authorization and input safety | Every PR smoke / nightly full |
| `@a11y` | Accessibility checks | Nightly / pre-release |
| `@performance` | API/frontend performance budgets | Nightly / pre-release |
| `@visual` | Screenshot regression | Nightly / pre-release |
| `@mobile` | Mobile/responsive coverage | Nightly |
| `@resilience` | Slow/error network states | Nightly |
| `@flaky-watch` | Test under stability observation | Not merge-blocking |

## Suggested pipeline mapping

### Pull request

```bash
npm run quality
npm run test:api
npm run test:contract
npm run test:security
npm run test:smoke
```

### Nightly

```bash
npm run test:local:ultimate
npm run test:mobile
npm run test:a11y
npm run test:visual
npm run test:frontend-performance
```

### Weekly / release candidate

```bash
npm run test:release-candidate
npm run lighthouse
npm run mutation
npm run load:smoke
```

## Tagging rules

- Every critical business flow should have `@critical` or `@smoke`.
- Every test must belong to a layer: API, UI, DB, security, accessibility, performance or visual.
- Do not use `@smoke` for broad regression tests.
- Do not hide flaky tests with retries only; tag and track them in `docs/FLAKY_TEST_TRACKING.md`.
