# Known Limitations

A professional QA project should be transparent about what is covered and what is intentionally out of scope.

## Public hosted mode

- Depends on external demo availability.
- Public data may change between runs.
- Database validation is not available in hosted mode.
- Some negative tests are safer to run only against local mode.

## Local mode

- The local app is intentionally lightweight and built for QA demonstration.
- It is not a production Conduit backend.
- Docker must be available for DB validation, email outbox and observability examples.

## Security testing

- Security tests are QA-level regression checks.
- ZAP baseline is a safety net, not a full DAST engagement.
- OWASP ASVS mapping is partial and focused on the features implemented in the demo app.
- This project does not replace threat modeling, code review or penetration testing.

## Performance testing

- API and frontend performance checks are smoke/regression guards.
- k6 scripts are load smoke examples, not capacity planning.
- Lighthouse budgets should be tuned after real production baselines are known.

## Visual testing

- Visual regression is intentionally limited to stable UI areas.
- Visual tests are expected to run mainly on Chromium to reduce cross-browser screenshot noise.

## Component testing

- Component-style tests are provided to show architecture and test strategy.
- Full framework-native component testing depends on the chosen frontend implementation.

## Reports and dashboard

- Dashboard values are designed as portfolio evidence.
- In a real company, dashboard data should be pulled from CI artifacts, test management and observability tools.
