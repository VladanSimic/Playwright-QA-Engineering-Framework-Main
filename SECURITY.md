# Security Policy

This repository is a QA engineering portfolio project. It includes security-oriented QA checks, but it is not a substitute for a full penetration test.

## Supported version

| Version | Supported |
|---|---|
| v5.x | Yes |
| v4.x and older | No |

## What this project covers

- Authentication and authorization negative tests
- JWT/session handling checks
- XSS/input validation checks
- OWASP ASVS mapping
- ZAP baseline workflow
- CodeQL workflow
- Dependency review workflow
- SBOM generation
- Dependabot configuration

## Reporting a security issue

For a real production repository, security issues should be reported privately through GitHub Security Advisories. For this portfolio repository, create a private advisory or contact the maintainer directly.

Include:

- Affected area
- Steps to reproduce
- Expected result
- Actual result
- Evidence: logs, screenshots, request/response data
- Severity and impact

## Security testing limits

The automated checks are designed to catch common QA-level security regressions. They do not replace manual threat modeling, code review, infrastructure hardening, DAST/SAST tuning, or penetration testing.
