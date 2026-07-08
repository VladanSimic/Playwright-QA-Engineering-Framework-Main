# Sample Bug Found by Automation

## Summary

User B can delete an article created by User A.

## Area

Authorization / access control

## Environment

Local Docker mode

## Severity

Critical

## Priority

P1

## Preconditions

- User A exists
- User B exists
- User A has created an article
- User B is authenticated

## Steps to reproduce

1. Create an article using User A.
2. Authenticate as User B.
3. Send `DELETE /api/articles/{slug}` for User A's article.
4. Check API response and database state.

## Expected result

API returns `403 Forbidden` or equivalent authorization error. Article remains in the database.

## Actual result

API returns success and article is deleted.

## Evidence

- Test: `tests/security/authorization-matrix.spec.ts`
- Layer: API + DB validation
- Artifact: Playwright trace / API response / DB query result

## Impact

Any authenticated user can delete content owned by another user. This violates access control and can cause data loss.

## Recommended fix

Validate resource ownership before update/delete operations. Add a backend authorization guard that checks `article.author_id === authenticated_user.id` before allowing mutation.

## Regression coverage

Keep the authorization matrix test in the PR quality gate and nightly regression pipeline.
