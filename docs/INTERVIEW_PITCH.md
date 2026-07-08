# Interview Pitch

## 30-second version

I built a Playwright and TypeScript QA framework for a RealWorld Conduit-style app. It covers UI, API, integration, DB, contract, security, accessibility, performance, visual regression, mobile, resilience and load-smoke testing. I also included QA process documentation: test strategy, risk-based testing, traceability matrix, exploratory charters, regression checklist and release readiness.

## Strongest technical example

The strongest flow is:

```text
API creates data → UI validates data → DB confirms persistence → CI publishes report
```

This proves I can test beyond simple UI clicks and understand the whole system.

## What this demonstrates

- Playwright Test architecture
- Page Object Model
- Custom fixtures
- API setup/cleanup
- Schema and contract validation
- Security negative testing
- SQL/DB validation
- CI/CD quality gates
- Manual QA thinking
- Risk-based prioritization
- Debugging with traces/reports

## How to explain local vs hosted mode

Hosted mode is useful for quick demo execution. Local Docker mode is stronger because it gives deterministic control over the API, frontend and database, which enables true integration and DB validation.
