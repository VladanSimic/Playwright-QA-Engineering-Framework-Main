# Manual Test Plan

## Scope

This manual plan covers the RealWorld Conduit demo application used by the Playwright framework.

In scope:

- Registration
- Login/logout
- Article feed
- Article creation/edit/delete
- Comments
- Favorites
- Tags
- Profile/settings
- API behavior
- Accessibility smoke
- Mobile smoke
- Security negative checks

Out of scope:

- Payment flows
- Admin panel
- Email delivery
- Third-party integrations

## Test levels

| Level | Goal |
|---|---|
| Smoke | Confirm critical flows work after deployment |
| Regression | Confirm existing behavior is stable |
| Integration | Confirm UI, API and DB remain consistent |
| Exploratory | Find unknown issues around risky areas |
| Non-functional | Accessibility, performance, security and resilience |

## Entry criteria

- Environment is deployed
- API health endpoint is available
- Test credentials or registration are available
- Known blocking defects are triaged

## Exit criteria

- Smoke suite passed
- No open critical defects
- No open high defects without accepted risk
- Regression results documented
- Evidence attached to release decision

## Test data

Manual testers should use unique values:

```text
manual_YYYYMMDD_HHMM@example.com
Manual article YYYYMMDD HHMM
```

## Defect severity

| Severity | Definition |
|---|---|
| Critical | System unusable, unauthorized access, data loss |
| High | Core flow broken |
| Medium | Important flow degraded with workaround |
| Low | Minor visual/copy issue |
