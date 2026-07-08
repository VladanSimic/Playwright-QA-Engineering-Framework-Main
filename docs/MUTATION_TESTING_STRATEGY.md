# Mutation Testing Strategy

Mutation testing checks whether tests can detect intentional code defects.

## What is mutated

- Assertion helpers
- Schemas
- Security matrices
- Test data factories

## Why not mutate everything?

Full mutation testing can be slow. This project targets high-value helper code where silent mistakes would weaken many tests.

## Interview pitch

> I do not rely only on code coverage. Mutation testing gives stronger evidence that tests actually detect wrong behavior.
