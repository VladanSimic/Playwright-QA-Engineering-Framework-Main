# Test Impact Analysis

`npm run test:smart` inspects changed files and suggests the most relevant test buckets.

## Examples

| Changed area | Suggested tests |
|---|---|
| `apps/conduit-api/**` | API, contract, security |
| `apps/conduit-web/**` | UI, component, visual/accessibility smoke |
| `openapi/**` | Contract tests and OpenAPI lint |
| `apps/conduit-api/db/**` | DB validation and migration checks |

This is intentionally conservative. Critical PRs should still run the full quality gate.
