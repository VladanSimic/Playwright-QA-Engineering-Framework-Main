# Risk-Based Testing Strategy

The framework is organized around business risk rather than only around pages or endpoints.

## Risk levels

### Critical
Failures can block user access, cause unauthorized modification, data loss, or broken release confidence.

Examples:
- Token/session handling
- Unauthorized article or comment modification
- Article creation persistence
- API contract breakage
- Database consistency

### High
Failures affect core flows and most users.

Examples:
- Registration
- Login/logout
- Global feed visibility
- Article creation/edit/delete
- Input validation for required fields

### Medium
Failures affect important but recoverable experience.

Examples:
- Comments
- Favorites
- Tags
- Accessibility issues that block some users
- Mobile layout issues
- Slow API states

### Low
Failures are cosmetic or low-impact.

Examples:
- Non-critical static text
- Minor visual differences
- Footer links

## Test selection model

| Risk | Pull Request | Nightly | Before Release |
|---|---|---|---|
| Critical | Required | Required | Required |
| High | Required for impacted area | Required | Required |
| Medium | Selected smoke | Required | Required |
| Low | Optional | Selected | Optional |

## Automation priority

1. API tests for fast feedback and permission validation.
2. UI smoke tests for critical user journeys.
3. DB validation for local integration confidence.
4. Contract tests to detect breaking API changes.
5. Accessibility/security/performance smoke as quality gates.
6. Visual tests only for stable, high-value screens.

## What not to automate first

- Highly unstable visual details.
- One-time exploratory ideas.
- Test cases that require human judgment.
- Low-risk scenarios that slow down CI without improving release confidence.
