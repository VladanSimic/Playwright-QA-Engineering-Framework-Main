# OWASP ASVS Mapping

This document maps the security-focused tests in this project to OWASP ASVS-style areas.

| ASVS Area | Risk | Automated Coverage | Evidence |
|---|---:|---|---|
| Authentication | High | `tests/api/auth.api.spec.ts`, `tests/security/session-jwt.security.spec.ts` | Invalid credentials, invalid token, protected user endpoint |
| Session Management | High | `tests/ui/session.ui.spec.ts`, `tests/security/session-jwt.security.spec.ts` | Logout clears local session, token required for protected API |
| Access Control | Critical | `tests/security/authorization-matrix.spec.ts` | User A cannot edit/delete User B resources |
| Input Validation | High | `tests/security/input-validation.security.spec.ts`, `tests/security/api-fuzzing.security.spec.ts` | XSS-like payloads, invalid payload types, long strings |
| Error Handling | Medium | `tests/resilience/network-errors.spec.ts`, API negative tests | Controlled 4xx/5xx behavior, no raw stack traces in UI |
| API Security | High | `tests/contract`, `tests/security`, `openapi/conduit-openapi.yaml` | Contract + auth + permission checks |

## Manual follow-up checklist

- Review secrets handling in CI.
- Review production CORS configuration.
- Verify token expiration policy with product/security owner.
- Run OWASP ZAP baseline before release.
- Review dependency vulnerabilities before merging.
