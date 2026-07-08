# Ultimate Testing Coverage Overview

This document summarizes every testing angle covered by the v3 framework.

## Functional testing

- Registration
- Login/logout
- Current user
- Article create/read/update/delete
- Comments
- Favorites
- Tags
- Feed listing and filtering

## Integration testing

- API data setup, UI validation
- UI data creation, API validation
- API + UI + DB validation in local mode

## Negative testing

- Missing required fields
- Invalid credentials
- Duplicate user
- Invalid token
- Unauthorized resource modification
- Invalid payload shapes
- Long fields and boundary values

## Security-oriented testing

- Authorization matrix
- JWT/session validation
- Missing/malformed token
- User ownership enforcement
- XSS-safe rendering checks
- SQL-like payload stability checks

## Non-functional testing

- Accessibility
- Performance smoke
- Load smoke with k6
- Visual regression
- Browser observability
- Network resilience
- Mobile responsiveness

## Process coverage

- Test strategy
- Test cases
- Risk-based testing
- Traceability matrix
- Release checklist
- Debugging guide
- Codegen workflow
- Flaky test tracking
- Manual exploratory charters

## CI quality gates

- PR quality gate
- Nightly full regression
- Security and resilience checks
- Performance smoke workflow
