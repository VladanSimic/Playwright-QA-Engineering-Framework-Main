# Playwright QA Engineering Framework

![Playwright](https://img.shields.io/badge/Playwright-E2E%20Testing-2EAD33)
![TypeScript](https://img.shields.io/badge/TypeScript-Automation%20Framework-3178C6)
![Docker](https://img.shields.io/badge/Docker-Local%20Environment-2496ED)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database%20Validation-336791)
![GitHub Actions](https://img.shields.io/badge/GitHub%20Actions-CI%2FCD-2088FF)
![QA Engineering](https://img.shields.io/badge/QA-Engineering%20Portfolio-orange)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

## Overview

**Playwright QA Engineering Framework** is a production-style QA automation project built with **Playwright, TypeScript, Docker and PostgreSQL**.

This repository demonstrates a complete QA Engineering approach, not only basic UI automation. It covers multiple testing layers including **UI testing, API testing, database validation, integration testing, contract testing, security testing, accessibility testing, visual regression, performance smoke testing, mobile/responsive testing, network resilience testing and CI/CD quality gates**.

The purpose of this project is to show how a professional test automation framework can be designed, structured, documented and executed in a real-world software delivery environment.

---

## Why This Project Was Built

Many automation portfolio projects only include a few simple UI tests such as login, search or form validation.

This project goes much further.

It was designed to demonstrate how I would approach quality in a real engineering team by combining:

- scalable Playwright framework architecture
- Page Object Model
- custom fixtures
- reusable API clients
- test data factories
- database validation
- UI and API integration testing
- contract and schema validation
- security negative testing
- accessibility checks
- performance smoke checks
- visual regression testing
- responsive testing
- CI/CD quality gates
- test evidence and reporting
- manual QA documentation
- risk-based testing
- release readiness artifacts

The goal is to demonstrate both **Automation QA skills** and a broader **QA Engineering mindset**.

---

## Application Under Test

The project is based on a **RealWorld Conduit-style application**, which is a realistic demo application concept with authentication, articles, comments, profiles and user interactions.

The framework supports two execution approaches:

### Local Docker Mode

The local mode is intended for full-stack validation:

```text
Frontend Application
Backend API
PostgreSQL Database
Playwright Test Suite
```

This mode is useful for:

- stable local execution
- API and UI integration testing
- database validation
- controlled test data
- CI/CD execution
- isolated test environment

### Hosted / Demo Mode

The framework can also be adapted for selected hosted smoke checks, useful for:

- quick demos
- portfolio walkthroughs
- lightweight validation
- interview presentations

---

## High-Level Architecture

```mermaid
flowchart TD
    A[Playwright Test Suite] --> B[UI Tests]
    A --> C[API Tests]
    A --> D[Integration Tests]
    A --> E[Database Tests]
    A --> F[Contract Tests]
    A --> G[Security Tests]
    A --> H[Accessibility Tests]
    A --> I[Performance Tests]
    A --> J[Visual Tests]
    A --> K[Responsive Tests]
    A --> L[Resilience Tests]

    B --> M[Frontend Application]
    C --> N[Backend API]
    D --> M
    D --> N
    E --> O[PostgreSQL Database]
    N --> O

    A --> P[HTML Report]
    A --> Q[Allure-Ready Reports]
    A --> R[Traces / Screenshots / Videos]
    A --> S[GitHub Actions]

    S --> T[Quality Gates]
    T --> U[Release Readiness]
```

---

## Technology Stack

| Area | Tools / Technologies |
|---|---|
| Test Framework | Playwright |
| Language | TypeScript |
| Runtime | Node.js |
| UI Automation | Playwright Browser Automation |
| API Testing | Playwright APIRequestContext |
| Database | PostgreSQL |
| Local Environment | Docker, Docker Compose |
| Architecture Pattern | Page Object Model |
| Test Setup | Custom Playwright Fixtures |
| Test Data | Test Data Factories |
| Reporting | Playwright HTML Report, Allure-ready structure |
| Evidence | Traces, Screenshots, Videos, Logs |
| Contract Testing | OpenAPI / Schema Validation, Pact-ready structure |
| Security Testing | Auth, Permissions, JWT, XSS, Input Validation |
| Accessibility | Keyboard Navigation, ARIA, Form Accessibility |
| Performance | API Response Time Checks, Frontend Timing, k6-ready structure |
| CI/CD | GitHub Actions |
| Quality Gates | Linting, Type Checking, Smoke Tests, Security Checks |
| Documentation | Test Strategy, Traceability Matrix, Risk Analysis, Release Checklist |

---

## Main Testing Layers

### UI Testing

UI tests validate real user behavior in the browser.

Covered examples:

- user registration
- login and logout
- authenticated session handling
- global feed
- article creation
- article editing
- article deletion
- comments
- profile navigation
- validation messages
- XSS-safe rendering
- mobile navigation

Example folder:

```text
tests/ui/
```

---

### API Testing

API tests validate backend behavior directly and provide faster feedback than full UI flows.

Covered examples:

- registration API
- login API
- current user API
- articles API
- comments API
- tags API
- profiles API
- favorites API
- negative API scenarios
- invalid request payloads
- unauthorized access
- error response validation

Example folder:

```text
tests/api/
```

---

### UI + API Integration Testing

Integration tests prove that frontend and backend behavior are connected correctly.

Example scenarios:

- create data through API and verify it in UI
- create article through UI and verify it through API
- authenticate through API and reuse browser session
- validate that frontend state matches backend state
- reduce slow UI setup by preparing test data through API

Example folder:

```text
tests/integration/
```

---

### Database Validation

Database tests validate persistence and data integrity in local Docker mode.

Covered examples:

- user created through API exists in PostgreSQL
- article created through UI/API is stored correctly
- comments are persisted correctly
- deleted data is removed or handled correctly
- database constraints protect data integrity
- migration and backup/restore checks

Example folder:

```text
tests/db/
```

---

### Contract and Schema Testing

Contract tests verify that API responses keep the expected structure and prevent breaking changes.

Covered examples:

- user response schema
- article response schema
- comment response schema
- tags response schema
- error response schema
- OpenAPI-ready validation
- Pact-ready consumer contract structure

Example folders:

```text
tests/contracts/
openapi/
pact/
```

---

### Security Testing

Security tests focus on QA-level negative security validation.

Covered examples:

- missing token
- invalid token
- unauthorized access
- user cannot edit another user's article
- user cannot delete another user's content
- anonymous user cannot access protected actions
- XSS payloads are not executed
- invalid input is handled safely
- API should not return uncontrolled 500 errors for bad input

Example folder:

```text
tests/security/
```

Security-related documentation:

```text
SECURITY.md
docs/security/OWASP_ASVS_MAPPING.md
```

---

### Accessibility Testing

Accessibility tests validate that important flows are usable with accessibility in mind.

Covered examples:

- keyboard navigation
- focus order
- accessible form labels
- accessible button names
- ARIA attributes
- form error accessibility
- basic accessibility smoke checks

Example folder:

```text
tests/accessibility/
```

---

### Visual Regression Testing

Visual checks are used for selected stable screens and components.

Covered examples:

- homepage layout
- article card
- editor page
- profile page
- mobile layout

Example folder:

```text
tests/visual/
```

Visual testing is intentionally limited to reduce unnecessary flakiness.

---

### Performance Testing

Performance checks are lightweight regression-oriented checks, not full load or stress testing.

Covered examples:

- API response-time smoke checks
- frontend timing checks
- Core Web Vitals-style checks
- Lighthouse-ready configuration
- k6-ready load test structure

Example folders:

```text
tests/performance/
load-tests/
```

---

### Mobile and Responsive Testing

Responsive tests validate that important user flows work on smaller screens.

Covered examples:

- mobile navigation
- login on mobile viewport
- feed layout on mobile
- editor usability on mobile
- no broken layout on common device sizes

Example folder:

```text
tests/responsive/
```

---

### Network Resilience Testing

Resilience tests validate how the frontend behaves when backend services are slow or failing.

Covered examples:

- API returns 500
- API returns 503
- slow API response
- request timeout
- failed request handling
- user-friendly error messages

Example folder:

```text
tests/resilience/
```

---

## Framework Design

### Page Object Model

The framework uses Page Object Model to separate selectors and page actions from test logic.

Benefits:

- cleaner tests
- reusable page actions
- less duplicated code
- easier maintenance
- easier selector refactoring

Example folder:

```text
pages/
```

---

### Custom Fixtures

Custom Playwright fixtures are used for reusable setup and dependency injection.

Examples:

- authenticated user fixture
- API client fixture
- database client fixture
- test data fixture
- browser observability fixture

Example folder:

```text
fixtures/
```

---

### API Client Layer

API calls are wrapped in reusable API client classes.

Benefits:

- cleaner API tests
- reusable authentication
- easier setup and cleanup
- better integration testing
- less duplicated request code

Example folder:

```text
support/api/
```

---

### Test Data Factory

Dynamic test data is used to keep tests isolated and parallel-safe.

Examples:

- unique users
- unique article titles
- unique comments
- invalid payloads
- boundary values
- security payloads

Example folder:

```text
support/factories/
```

---

### Storage State Authentication

The framework supports Playwright storage state for authenticated browser sessions.

Benefits:

- faster UI execution
- less repetitive login through UI
- more stable tests
- better separation between authentication setup and test purpose

Example folder:

```text
playwright/.auth/
```

---

## Project Structure

```text
.
├── .github/
│   ├── workflows/
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── apps/
│   ├── api/
│   └── web/
│
├── components/
├── docs/
├── fixtures/
├── load-tests/
├── manual-testing/
├── observability/
├── openapi/
├── pact/
├── pages/
├── playwright/
├── portfolio/
├── portfolio-site/
├── quality-dashboard/
├── release-reports/
├── sbom/
├── scripts/
├── support/
├── test-evidence/
├── tests/
│   ├── accessibility/
│   ├── api/
│   ├── boundary/
│   ├── component/
│   ├── contracts/
│   ├── db/
│   ├── i18n/
│   ├── integration/
│   ├── performance/
│   ├── resilience/
│   ├── responsive/
│   ├── security/
│   ├── ui/
│   └── visual/
│
├── docker-compose.yml
├── docker-compose.observability.yml
├── playwright.config.ts
├── package.json
├── README.md
├── SECURITY.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── CHANGELOG.md
└── LICENSE
```

---

## Installation

### Prerequisites

Install the following tools:

- Node.js
- npm
- Git
- Docker Desktop
- Visual Studio Code

Check versions:

```bash
node -v
npm -v
git --version
docker --version
```

---

### Install Dependencies

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Environment Configuration

Create a local environment file.

For macOS/Linux:

```bash
cp .env.example .env.local
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Example environment variables:

```env
BASE_URL=http://localhost:3000
API_URL=http://localhost:4000/api
DB_HOST=localhost
DB_PORT=5432
DB_NAME=conduit
DB_USER=postgres
DB_PASSWORD=postgres
```

Real secrets and private environment files should not be committed to the repository.

---

## Running the Local Environment

Start the local application stack:

```bash
docker compose up -d
```

Check running containers:

```bash
docker compose ps
```

Stop containers:

```bash
docker compose down
```

Rebuild containers:

```bash
docker compose up -d --build
```

---

## Running Tests

Run all tests:

```bash
npm test
```

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

Run database tests:

```bash
npm run test:db
```

Run security tests:

```bash
npm run test:security
```

Run accessibility tests:

```bash
npm run test:a11y
```

Run performance tests:

```bash
npm run test:performance
```

Run visual tests:

```bash
npm run test:visual
```

Run mobile / responsive tests:

```bash
npm run test:mobile
```

Run contract tests:

```bash
npm run test:contract
```

---

## Debugging

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run one test file:

```bash
npx playwright test tests/ui/auth.ui.spec.ts
```

Run Playwright UI mode:

```bash
npx playwright test --ui
```

Run debug mode:

```bash
npx playwright test --debug
```

Open the latest HTML report:

```bash
npx playwright show-report
```

Additional debugging information is available in:

```text
docs/DEBUGGING_GUIDE.md
```

---

## Reports and Test Evidence

The framework is designed to collect different types of test evidence:

- Playwright HTML reports
- Allure-ready reports
- screenshots on failure
- videos on failure
- traces
- API response evidence
- database validation evidence
- sample bug reports
- sample failed test analysis
- release reports

Typical output folders:

```text
playwright-report/
test-results/
allure-results/
allure-report/
test-evidence/
release-reports/
quality-dashboard/
```

---

## CI/CD

The project includes GitHub Actions workflows for automated validation and quality gates.

Covered pipelines include:

- pull request quality gate
- smoke testing
- API testing
- UI testing
- security checks
- performance smoke checks
- nightly regression
- sharded regression
- ZAP baseline scan readiness
- Lighthouse CI readiness
- CodeQL analysis
- dependency review
- SBOM generation
- GitHub Pages dashboard publishing

Example folder:

```text
.github/workflows/
```

---

## Pull Request Quality Gate

A typical pull request quality gate can include:

```text
lint
typecheck
API smoke tests
UI smoke tests
database smoke tests
security smoke tests
dependency review
CodeQL
```

Branch protection recommendations are documented in:

```text
docs/BRANCH_PROTECTION.md
```

---

## Test Tagging Strategy

The project uses tags to control test execution by purpose.

Common tags:

```text
@smoke
@regression
@api
@ui
@db
@security
@a11y
@performance
@visual
@mobile
@contract
@critical
@flaky-watch
```

Example execution strategy:

```text
Pull Request:
- @smoke
- @api
- @critical

Nightly:
- @regression
- @security
- @a11y
- @mobile

Weekly:
- @visual
- @performance
- load tests
```

More details:

```text
docs/TAGS_STRATEGY.md
```

---

## Manual QA Documentation

This repository also includes manual QA documentation to demonstrate complete QA process understanding.

Included documents:

```text
manual-testing/test-plan.md
manual-testing/test-cases.md
manual-testing/exploratory-charters.md
manual-testing/regression-checklist.md
manual-testing/bug-reports.md
```

This shows how automation is connected with manual QA, exploratory testing and release readiness.

---

## QA Strategy Documentation

Important QA documentation included in this repository:

```text
docs/TEST_STRATEGY.md
docs/TRACEABILITY_MATRIX.md
docs/RISK_BASED_TESTING.md
docs/TEST_DATA_LIFECYCLE.md
docs/RELEASE_READINESS_CHECKLIST.md
docs/FLAKY_TEST_TRACKING.md
docs/TAGS_STRATEGY.md
docs/KNOWN_LIMITATIONS.md
docs/DEBUGGING_GUIDE.md
docs/CODEGEN_WORKFLOW.md
docs/BROWSER_MATRIX.md
docs/BROWSER_COMPATIBILITY_REPORT.md
```

---

## Risk-Based Testing

The framework follows a risk-based testing approach.

High-risk areas:

- authentication
- authorization
- token handling
- article creation
- article editing
- article deletion
- input validation
- database consistency
- protected actions
- security boundaries

Medium-risk areas:

- comments
- profiles
- tags
- favorites
- mobile navigation

Lower-risk areas:

- static content
- cosmetic UI details
- footer links

Detailed risk documentation:

```text
docs/RISK_BASED_TESTING.md
```

---

## Traceability Matrix

The framework connects requirements with manual and automated test coverage.

Example:

| Requirement | Manual Test | UI Test | API Test | DB Test | Risk | Priority |
|---|---|---|---|---|---|---|
| User can register | TC-AUTH-001 | Register UI test | Auth API test | User DB validation | High | P1 |
| User can create article | TC-ARTICLE-001 | Article UI test | Article API test | Article DB validation | High | P1 |
| User cannot edit another user's article | TC-SEC-001 | Permissions UI test | Authorization API test | N/A | Critical | P0 |

Full traceability matrix:

```text
docs/TRACEABILITY_MATRIX.md
```

---

## Test Data Lifecycle

The project follows this test data lifecycle:

```text
create data → use data → validate data → cleanup data
```

Principles:

- tests should be independent
- tests should not depend on execution order
- test data should be unique
- cleanup should happen after execution
- API setup is preferred over slow UI setup
- database validation is used where it adds real value
- public hosted mode avoids destructive cleanup

More details:

```text
docs/TEST_DATA_LIFECYCLE.md
```

---

## Security Scope

Security testing in this project is QA-level security validation, not a full penetration test.

Covered areas:

- authentication
- authorization
- token validation
- input validation
- XSS-safe rendering
- negative API testing
- OWASP ASVS mapping
- ZAP baseline scan readiness

Security documentation:

```text
SECURITY.md
docs/security/OWASP_ASVS_MAPPING.md
```

---

## Performance Scope

Performance testing in this repository is lightweight regression-oriented validation.

Covered areas:

- API response-time smoke checks
- frontend timing checks
- Core Web Vitals-style checks
- Lighthouse CI-ready configuration
- k6-ready smoke load structure

This is not intended to replace full capacity, stress or endurance testing.

Example folders:

```text
tests/performance/
load-tests/
```

---

## Quality Dashboard

The project includes a quality dashboard concept for presenting quality evidence.

The dashboard can show:

- test coverage by layer
- risk coverage
- requirement coverage
- security checks
- accessibility checks
- performance checks
- release readiness
- test evidence links

Example folder:

```text
quality-dashboard/
```

---

## Known Limitations

The project documents its own limitations because transparent QA communication is important.

Examples:

- hosted mode depends on external environment availability
- visual tests are limited to selected stable screens
- security tests are QA-level checks, not full penetration testing
- load tests are smoke-level, not full capacity testing
- some enterprise workflows require GitHub repository settings to be enabled
- some report screenshots should be replaced after real CI executions

Full list:

```text
docs/KNOWN_LIMITATIONS.md
```

---

## Recommended Interview Demo

A recommended 5-minute walkthrough:

1. Show README and architecture diagram
2. Explain the testing layers
3. Show the project structure
4. Run an API smoke test
5. Run a UI smoke test
6. Show a UI + API integration test
7. Show a database validation test
8. Show a security negative test
9. Open Playwright HTML report
10. Show trace/screenshot evidence
11. Show GitHub Actions workflows
12. Show test strategy and traceability matrix

Detailed demo script:

```text
portfolio/interview-demo-script.md
```

---

## Useful Commands

```bash
npm install
npx playwright install
docker compose up -d
npm run test:api
npm run test:ui
npm run test:smoke
npm run test:security
npm run test:a11y
npm run test:performance
npm run test:visual
npm run lint
npm run typecheck
npm run dashboard:generate
npx playwright show-report
docker compose down
```

---

## What This Project Demonstrates

This project demonstrates practical experience with:

- QA automation framework design
- Playwright with TypeScript
- UI automation
- API testing
- database validation
- test data management
- security testing
- accessibility testing
- performance smoke testing
- visual regression testing
- mobile testing
- network resilience testing
- CI/CD quality gates
- GitHub Actions
- Docker-based local environments
- reporting and evidence collection
- risk-based testing
- traceability
- manual QA documentation
- release readiness process

---

## Example Interview Explanation

Short version:

> I built a production-style QA automation framework using Playwright, TypeScript, Docker and PostgreSQL. It covers UI, API, database, integration, contract, security, accessibility, performance, visual, mobile and resilience testing, supported by CI/CD quality gates, reporting, test evidence and QA documentation.

Detailed version:

> This project demonstrates a complete QA Engineering approach. I designed a Playwright framework with Page Object Model, custom fixtures, API clients, test data factories and database helpers. The framework supports local Docker execution with frontend, backend API and PostgreSQL. It validates the application through UI tests, API tests, UI/API integration tests, DB checks, schema contracts, security negative scenarios, accessibility checks, performance smoke tests, visual regression, responsive testing and network resilience tests. It also includes GitHub Actions workflows, quality gates, reports, trace evidence, manual QA documentation, risk-based testing, traceability matrix and release readiness artifacts.

---

## Future Improvements

Potential future improvements:

- add real CI-generated report screenshots
- publish the quality dashboard using GitHub Pages
- add full Pact provider verification
- expand k6 load scenarios
- add more browser compatibility evidence
- record a short demo video
- add real release history after CI runs
- expand observability dashboards
- add more production-like monitoring examples

---

## License

This project is licensed under the MIT License.

See:

```text
LICENSE
```

---

## Author

Created by **Vladan Simic** as a QA Automation / QA Engineering portfolio project.

The project demonstrates not only automation scripting, but a full QA Engineering mindset: test strategy, risk analysis, automation design, test data lifecycle, reporting, CI/CD quality gates and release readiness.
