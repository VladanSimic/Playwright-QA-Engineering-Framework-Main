# OpenAPI Contract Strategy

The project includes an OpenAPI file at `openapi/conduit-openapi.yaml` and contract tests in `tests/contract`.

## Goals

- Verify response structure, not only status code.
- Detect breaking changes early.
- Keep API documentation and automation aligned.
- Support future consumer-driven contract testing.

## Current approach

- Zod schemas validate runtime responses.
- OpenAPI basic lint validates required paths.
- API contract tests cover user, article, comments and tags responses.

## Future extension

- Add full OpenAPI request/response validation.
- Add consumer contract examples.
- Publish API docs from the OpenAPI file.
