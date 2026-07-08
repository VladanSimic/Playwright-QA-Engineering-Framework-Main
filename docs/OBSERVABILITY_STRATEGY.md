# Test Observability Strategy

A test can pass while the browser still throws hidden errors. This framework therefore tracks more than only assertions.

## Captured evidence

- HTML report
- Allure report
- Screenshots on failure
- Video on failure
- Trace on retry
- Browser console errors
- Page errors
- Failed network requests
- API response bodies for negative tests

## Why it matters

Observability helps answer:

- Did the UI silently fail while the assertion still passed?
- Did an API request return 500 during a successful page load?
- Was the failure caused by product, test data, network or selector instability?
- Is the issue reproducible locally?
