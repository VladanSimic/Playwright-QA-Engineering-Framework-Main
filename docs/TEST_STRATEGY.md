# Test Strategy

## Goal

The goal is to demonstrate a realistic QA automation framework for a full-stack application, not only isolated browser automation.

The system under test is RealWorld Conduit, a Medium-like demo app with a frontend and API that follow the same specification.

## Test layers

## 1. API tests

Purpose:

- verify backend behavior quickly
- create stable test data
- validate authentication, articles, comments and profile behavior

Examples:

- register user
- login user
- get current user
- create article
- update article
- delete article
- add comment
- get tags

## 2. UI tests

Purpose:

- verify user-facing workflows
- validate critical browser behavior
- confirm that the app is usable from a user's perspective

Examples:

- register from UI
- login from UI
- publish article
- update settings
- invalid login validation

## 3. Integration tests

Purpose:

- prove that UI and API are connected
- reduce slow UI setup by preparing data through the API
- validate data created by UI through the API

Examples:

- API creates article → UI verifies article
- UI creates article → API verifies article

## 4. Mock tests

Purpose:

- simulate edge cases that are difficult to create on demand
- make selected tests deterministic

Examples:

- empty global feed
- stable mocked article feed
- API error simulation

## 5. Visual tests

Purpose:

- catch layout regressions on stable screens

Rule:

Visual tests should use mocked API responses to avoid dynamic content noise.

## 6. Accessibility tests

Purpose:

- check serious and critical WCAG issues on important pages

## Test tagging

Tags used in this project:

- `@smoke`
- `@api`
- `@ui`
- `@integration`
- `@mock`
- `@visual`
- `@a11y`
- `@negative`

## CI strategy

Pull request pipeline should run:

1. typecheck
2. API tests
3. smoke UI tests
4. integration tests

Nightly pipeline can run:

1. full Chromium suite
2. Firefox smoke tests
3. WebKit smoke tests
4. mobile smoke tests
5. visual tests

## Flakiness controls

- Prefer user-facing locators like role, placeholder and text.
- Use API setup instead of long UI preconditions.
- Mock dynamic responses for visual tests.
- Use trace/video/screenshot only when useful.
- Keep retries enabled only in CI.

## Risk-based priorities

Highest priority:

- authentication
- article publishing
- article reading
- article deletion
- API create/read/update/delete

Medium priority:

- comments
- profile settings
- tags
- feed filtering

Lower priority:

- visual details
- non-critical mobile layout details

## Enterprise v3 additions

The v3 version expands the framework beyond standard UI/API coverage.

Additional layers:

- Boundary value tests for validation and pagination edges.
- Authorization matrix tests for owner/non-owner/anonymous behavior.
- JWT/session negative checks.
- XSS and SQL-like input validation checks.
- Keyboard accessibility and ARIA/form checks.
- Frontend performance regression checks.
- Network resilience tests for slow/empty/error API states.
- Mobile/responsive checks.
- k6 load smoke scripts.
- Traceability, risk-based testing and release readiness documents.
- Manual QA package with exploratory charters and regression checklist.

## Recommended CI split

| Pipeline | Purpose |
|---|---|
| PR Quality Gate | Fast feedback on code quality, API, contract, security and smoke UI |
| Nightly Full Regression | Local Docker stack, DB validation, full UI/API/security/accessibility/performance |
| Security and Resilience | Deeper negative and network-failure checks |
| Performance Smoke | API/frontend budgets and k6 smoke |

## Test ownership

Every new automated test should have:

- clear risk or requirement
- deterministic setup
- isolated data
- meaningful assertion
- cleanup strategy
- report evidence when it fails
