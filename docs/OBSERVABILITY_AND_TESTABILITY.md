# Observability and Testability

The local backend includes request IDs, structured logs, `/health`, `/metrics` and a fake test email outbox.

## Why QA cares

A failing test is only the start. Observability makes it faster to know whether the failure came from UI, API, database, network or test data.

## Included evidence

- `x-request-id` header for trace correlation
- Structured JSON logs from the API
- `/metrics` endpoint for smoke-level service visibility
- Optional OpenTelemetry/Prometheus/Grafana docker compose overlay
- Browser console/network error collection in Playwright
