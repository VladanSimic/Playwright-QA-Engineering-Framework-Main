# Traceability Matrix

This matrix connects requirements, risk, manual test coverage, automated coverage and evidence. It is intentionally written like a real QA asset, not only a GitHub README.

| Requirement ID | Requirement | Risk | Manual Test | Automated UI | Automated API | DB / Contract / Security | Status |
|---|---|---:|---|---|---|---|---|
| REQ-AUTH-001 | User can register with valid username, email and password | High | TC-AUTH-001 | `tests/ui/auth.ui.spec.ts` | `tests/api/auth.api.spec.ts` | `tests/db/user-article-db-validation.spec.ts` | Automated |
| REQ-AUTH-002 | User cannot register with invalid email or duplicate identity | High | TC-AUTH-002 | `tests/ui/auth.ui.spec.ts` | `tests/boundary/api-boundary.spec.ts` | `tests/security/input-validation.security.spec.ts` | Automated |
| REQ-AUTH-003 | User can login and logout safely | High | TC-AUTH-003 | `tests/ui/auth.ui.spec.ts` | `tests/api/auth.api.spec.ts` | `tests/security/session-jwt.security.spec.ts` | Automated |
| REQ-ARTICLE-001 | Authenticated user can create article | High | TC-ARTICLE-001 | `tests/ui/articles.ui.spec.ts` | `tests/api/articles.api.spec.ts` | `tests/integration/api-ui-db.article.spec.ts` | Automated |
| REQ-ARTICLE-002 | Global feed displays created articles | High | TC-ARTICLE-002 | `tests/integration/api-to-ui.article.spec.ts` | `tests/api/articles.api.spec.ts` | `tests/contract/conduit-api.contract.spec.ts` | Automated |
| REQ-ARTICLE-003 | Article author can edit/delete own article | High | TC-ARTICLE-003 | `tests/ui/articles.ui.spec.ts` | `tests/security/authorization-matrix.spec.ts` | `tests/db/user-article-db-validation.spec.ts` | Automated |
| REQ-ARTICLE-004 | Non-owner cannot edit/delete another user article | Critical | TC-SEC-001 | N/A | `tests/security/authorization-matrix.spec.ts` | Authorization matrix | Automated |
| REQ-COMMENT-001 | Authenticated user can create and delete own comments | Medium | TC-COMMENT-001 | `tests/ui/articles.ui.spec.ts` | `tests/api/articles.api.spec.ts` | `tests/security/authorization-matrix.spec.ts` | Automated |
| REQ-COMMENT-002 | User cannot delete another user comment | High | TC-SEC-002 | N/A | `tests/security/authorization-matrix.spec.ts` | Authorization matrix | Automated |
| REQ-FAVORITE-001 | Authenticated user can favorite/unfavorite article | Medium | TC-FAVORITE-001 | `tests/ui/articles.ui.spec.ts` | `tests/api/articles.api.spec.ts` | `tests/security/authorization-matrix.spec.ts` | Automated |
| REQ-API-001 | API responses follow expected schema | High | N/A | N/A | `tests/contract/conduit-api.contract.spec.ts` | `openapi/conduit-openapi.yaml` | Automated |
| REQ-A11Y-001 | Public pages have no serious accessibility issues | Medium | TC-A11Y-001 | `tests/accessibility/*.spec.ts` | N/A | Axe + keyboard checks | Automated |
| REQ-PERF-001 | Critical API endpoints stay within smoke thresholds | Medium | N/A | N/A | `tests/performance/api-performance.smoke.spec.ts` | k6 smoke scripts | Automated |
| REQ-RES-001 | UI handles empty, slow and failed API states | Medium | TC-RES-001 | `tests/resilience/*.spec.ts` | N/A | Network mocking | Automated |
| REQ-MOBILE-001 | Core navigation and editor work on mobile viewport | Medium | TC-MOBILE-001 | `tests/responsive/mobile-navigation.spec.ts` | N/A | Cross-device Playwright projects | Automated |

## How to use this document

1. Add new requirements before writing automation.
2. Mark risk and priority first.
3. Decide whether UI, API, DB, contract, security or manual testing gives the best coverage.
4. Link the test file and report evidence in pull requests.
5. Keep this matrix updated whenever a test is added, deleted or moved.
