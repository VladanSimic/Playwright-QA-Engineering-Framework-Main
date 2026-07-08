# Debugging Guide

## Run one test

```bash
npx playwright test tests/ui/auth.ui.spec.ts --project=chromium
```

## Run headed

```bash
npm run test:headed
```

## Use Playwright UI mode

```bash
npm run test:ui-mode
```

## Open HTML report

```bash
npm run report
```

## Use trace viewer

Traces are collected on first retry by default. After a failed run:

```bash
npx playwright show-trace test-results/**/trace.zip
```

## Debug flaky tests

1. Check whether the test shares data with another test.
2. Replace hard waits with locator assertions.
3. Inspect network requests in trace.
4. Check console errors and failed requests from observability attachments.
5. Run the test locally in headed mode.
6. Run the same test repeatedly to reproduce instability.
7. Add reliable test data setup and cleanup.

## Useful commands

```bash
npm run quality
npm run test:api
npm run test:smoke
npm run test:security
npm run test:local:ultimate
```
