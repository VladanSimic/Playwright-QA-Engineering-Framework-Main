# Risk Analysis

## High-risk areas

## Authentication

Why risky:

- affects all authenticated flows
- token handling impacts API and UI behavior
- registration/login failures block most user journeys

Mitigation:

- API auth tests
- UI login/register smoke tests
- negative login validation

## Article publishing

Why risky:

- core application feature
- combines form validation, authenticated API calls and routing
- creates data used by feed/profile/article pages

Mitigation:

- UI publish test
- API CRUD test
- UI → API integration test
- API → UI integration test

## Public feed

Why risky:

- dynamic data can cause flaky tests
- API failures can make home page unstable

Mitigation:

- use mocks for visual checks
- avoid asserting random public article content
- assert controlled data when possible

## Comments

Why risky:

- depends on article state and authenticated user state
- nested API endpoint

Mitigation:

- API create/read comments test
- optional UI comment test

## Visual regression

Why risky:

- dynamic data changes frequently
- screenshots can differ by OS/browser/font rendering

Mitigation:

- mock API response
- run visual checks only in one browser/project
- use screenshots for stable screens only

## Hosted environment dependency

Why risky:

- public demo can be unavailable
- UI can change without notice
- test-created data lives in a public demo backend session model

Mitigation:

- isolate test users with unique generated data
- document environment assumptions
- add option to run compatible local backend later
