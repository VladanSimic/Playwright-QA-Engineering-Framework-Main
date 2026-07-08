# Architecture Overview

```mermaid
flowchart TD
  QA[Playwright QA Framework]
  UI[Conduit Web]
  API[Conduit API]
  DB[(PostgreSQL)]
  Reports[HTML / Allure / Lighthouse / Dashboard]
  CI[GitHub Actions]
  Obs[OpenTelemetry / Prometheus / Grafana]

  QA --> UI
  QA --> API
  QA --> DB
  API --> DB
  QA --> Reports
  CI --> QA
  API --> Obs
```

## Key design choices

- Public hosted mode for quick demo
- Local Docker mode for full UI/API/DB validation
- Separate test layers to keep execution focused
- Documentation-first QA process for interview clarity
