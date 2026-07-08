# Browser and Device Matrix

| Suite | Chromium | Firefox | WebKit | Mobile Chrome | Mobile Safari | When |
|---|---:|---:|---:|---:|---:|---|
| API | N/A | N/A | N/A | N/A | N/A | Every PR |
| UI Smoke | Yes | Optional | Optional | Yes | Optional | Every PR |
| Full UI Regression | Yes | Yes | Yes | Yes | Yes | Nightly |
| Visual | Yes | No | No | Optional | No | On demand / Nightly |
| Accessibility | Yes | Optional | Optional | Optional | Optional | Every PR / Nightly |
| Resilience | Yes | Optional | Optional | Optional | Optional | Nightly |
| Performance | Yes | No | No | Optional | No | On demand |

## Why this matrix exists

Running every test on every browser in every PR is expensive and slow. The framework uses a layered approach:

- PR checks focus on fast confidence.
- Nightly checks broaden coverage.
- Release checks include the full browser/device matrix.
