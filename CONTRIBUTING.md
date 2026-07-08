# Contributing Guidelines

## Adding a new test

Before adding automation, answer:

1. What requirement or risk does it cover?
2. Which layer is best: API, UI, DB, contract, security, accessibility, performance or visual?
3. What data does it need?
4. How will the data be cleaned up?
5. What report evidence will help debug failures?

## Test naming

Use descriptive titles with tags:

```ts
test('user cannot delete another user article @security @api', async () => {});
```

## Pull request expectations

- Run `npm run quality`
- Run impacted test suite
- Update docs if coverage changes
- Attach report/trace for relevant failures
- Update traceability matrix for new requirements
