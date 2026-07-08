# Bug Report Examples

## Example 1: Unauthorized article deletion allowed

Severity: Critical
Priority: P1

Steps:
1. User A creates article.
2. User B sends DELETE request to User A article endpoint.

Expected:
- API returns 401/403.
- Article remains available.

Actual:
- API returns 204.
- Article is deleted.

Evidence:
- API request/response
- DB query showing article removed

## Example 2: Feed page blank on API 500

Severity: High
Priority: P1

Steps:
1. Mock `GET /articles` to return 500.
2. Open home page.

Expected:
- Friendly error message.

Actual:
- Blank content area.

Evidence:
- Playwright trace
- Console error
