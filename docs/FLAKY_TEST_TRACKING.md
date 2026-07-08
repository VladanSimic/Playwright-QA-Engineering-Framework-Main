# Flaky Test Tracking

Use this template when a test fails intermittently.

| Date | Test | Environment | Failure pattern | Suspected cause | Evidence | Owner | Status |
|---|---|---|---|---|---|---|---|
| YYYY-MM-DD | `tests/...` | CI / Local | Fails 1/10 runs | Shared data / timing / network | Trace link | Name | Investigating |

## Common flaky causes

- Shared test data
- Missing assertion before next action
- Hard waits
- Race conditions after navigation
- Public demo instability
- Visual baselines across different OS/rendering engines
- Slow CI machines

## Stabilization checklist

- [ ] Use isolated test data
- [ ] Prefer API setup
- [ ] Use locator assertions instead of sleeps
- [ ] Capture trace/video/screenshot
- [ ] Check failed requests and console errors
- [ ] Verify CI worker count and retries
- [ ] Document unresolved risk
