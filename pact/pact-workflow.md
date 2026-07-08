# Pact / Consumer-Driven Contract Workflow

This repository includes executable consumer-contract checks and a documented Pact-ready workflow.

## Intended enterprise flow

1. Consumer tests describe the fields required by the UI/API client.
2. Pact files are generated and published to a Pact Broker.
3. Provider verification runs against the backend before deployment.
4. Breaking API changes fail the CI quality gate before they reach users.

## Why this matters

OpenAPI/schema tests validate the API shape. Consumer-driven contracts validate whether the API still satisfies real frontend expectations.

## Portfolio explanation

> I use schema validation for generic API correctness and consumer-driven contracts for frontend/backend compatibility. This protects the UI from backend breaking changes.
