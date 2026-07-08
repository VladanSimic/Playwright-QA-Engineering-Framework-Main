# Consumer-Driven Contract Testing

This project includes Pact-ready consumer contract checks.

## Layers

| Layer | Purpose |
|---|---|
| OpenAPI contract | Validates generic API shape |
| Zod/schema assertions | Validates runtime response bodies |
| Consumer contracts | Validates fields the frontend/API client actually depends on |

## CI recommendation

- Run consumer contract tests on every PR touching API client or backend.
- Publish Pact files to a broker in a real team environment.
- Run provider verification before backend deployment.
