# Release Readiness Checklist

Use this before merging or presenting the project as release-ready.

## Code quality

- [ ] `npm run format:check` passed
- [ ] `npm run lint` passed
- [ ] `npm run typecheck` passed
- [ ] No `.only` tests
- [ ] No hard-coded secrets
- [ ] `.env.example` is up to date

## Automation quality gates

- [ ] API smoke passed
- [ ] UI smoke passed on Chromium
- [ ] Security negative tests passed
- [ ] Contract tests passed
- [ ] DB validation passed in local mode
- [ ] Accessibility smoke passed
- [ ] Performance smoke passed
- [ ] Resilience/mocking tests passed
- [ ] Mobile smoke passed
- [ ] Visual baselines reviewed intentionally

## Evidence

- [ ] HTML report uploaded
- [ ] Allure report generated when needed
- [ ] Trace/video/screenshot reviewed for failures
- [ ] GitHub Actions run linked in PR
- [ ] Known flaky tests documented

## Product risk

- [ ] No critical bugs open
- [ ] No high-priority regression open
- [ ] Impacted areas mapped in traceability matrix
- [ ] Risk-based test selection is documented
- [ ] Manual exploratory charters completed for risky changes

## Release decision

- [ ] Ready to release
- [ ] Ready with known risks
- [ ] Not ready

Decision owner:
Date:
Notes:
