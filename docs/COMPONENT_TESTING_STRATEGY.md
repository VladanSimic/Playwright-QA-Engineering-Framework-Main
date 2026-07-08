# Component Testing Strategy

Component-style tests cover isolated UI elements before running full E2E flows.

## Why this layer exists

E2E tests prove user journeys. Component-style tests prove small UI building blocks quickly and with precise failure reasons.

## What is covered

- Login form accessibility and field behavior
- Article card rendering and navigation contract
- Editor form layout and long input behavior

## Portfolio explanation

> I avoid putting every UI check into slow E2E tests. Component-level checks catch rendering and accessibility issues earlier, while E2E tests stay focused on business-critical flows.
