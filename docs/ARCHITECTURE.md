# Framework Architecture

## Design principles

1. Keep test intent readable.
2. Put selectors and UI actions inside Page Objects.
3. Use API setup where it makes tests faster and more stable.
4. Keep test data unique and generated at runtime.
5. Mock dynamic backend responses where deterministic behavior matters.
6. Keep CI fast by separating API, smoke, integration and visual layers.

## Main folders

## `pages/`

Page Object classes for browser pages:

- `LoginPage`
- `RegisterPage`
- `HomePage`
- `EditorPage`
- `ArticlePage`
- `SettingsPage`

## `components/`

Reusable UI components used across pages.

Current example:

- `HeaderComponent`

## `fixtures/`

Custom Playwright fixtures that inject:

- page objects
- API client
- user factory
- article factory

## `support/api/`

API client and API types.

The API client wraps RealWorld Conduit endpoints and stores the auth token after registration/login.

## `support/factories/`

Runtime test data generation.

Every user and article gets unique values to avoid collisions in the public demo environment.

## `support/mocks/`

Reusable Playwright `page.route` mocks.

Used for:

- deterministic feed
- empty feed
- API error simulation

## `tests/api/`

Fast backend-level tests.

## `tests/ui/`

Browser tests focused on user workflows.

## `tests/integration/`

Tests that prove UI and API are connected.

## `tests/visual/`

Visual regression checks.

## `tests/accessibility/`

WCAG checks using axe.

## Why API setup is used

Instead of registering through UI for every test, tests can create users and articles through API.

Benefits:

- faster tests
- less UI flakiness
- clearer test intent
- easier cleanup

## Cleanup strategy

Articles created by tests are deleted through the API when a slug is available.

Users are not deleted because the public RealWorld API does not expose a user deletion endpoint in the standard spec.

## v3 quality architecture

```mermaid
flowchart TD
  R[Requirements] --> TM[Traceability Matrix]
  TM --> Risk[Risk-Based Testing]
  Risk --> UI[UI Tests]
  Risk --> API[API Tests]
  Risk --> DB[DB Tests]
  Risk --> SEC[Security Tests]
  Risk --> A11Y[Accessibility Tests]
  Risk --> PERF[Performance + k6]
  Risk --> RES[Resilience Tests]
  UI --> Report[HTML/Allure/Trace]
  API --> Report
  DB --> Report
  SEC --> Report
  A11Y --> Report
  PERF --> Report
  RES --> Report
  Report --> CI[GitHub Actions Quality Gates]
  CI --> Release[Release Readiness Checklist]
```

The framework separates hosted mode from local deterministic mode. Hosted mode is useful for quick demo runs. Local mode is the authoritative mode for DB, XSS rendering, resilience and full integration validation.
