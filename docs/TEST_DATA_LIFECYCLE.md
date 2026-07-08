# Test Data Lifecycle

The framework follows this lifecycle:

```text
create data → use data → verify data → cleanup data
```

## Rules

- Every automated user has a unique username and email.
- Every automated article has a unique title and slug.
- Tests must not depend on execution order.
- Tests must not depend on shared mutable data.
- API setup is preferred over UI setup when the setup itself is not under test.
- Local mode can clean data through DB.
- Hosted mode uses unique test data and API cleanup where possible.

## Data sources

| Source | Purpose |
|---|---|
| `support/factories/testDataFactory.ts` | Unique users/articles |
| `support/api/ConduitApiClient.ts` | API setup and cleanup |
| `support/db/DbClient.ts` | Local DB validation and cleanup |
| `apps/conduit-api/db/init.sql` | Local schema |

## Anti-patterns

- Reusing the same email across tests.
- Relying on pre-existing public demo data.
- Chaining tests together.
- Hiding cleanup failures.
- Testing everything through UI when API setup is faster and more reliable.
