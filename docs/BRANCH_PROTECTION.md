# Branch Protection and Quality Gates

This file describes the recommended branch protection setup after pushing the repository to GitHub.

## Recommended default branch

Use `main` as the protected branch.

## Required pull request checks

Enable these checks as required before merge:

| Check | Why it matters |
|---|---|
| PR Quality Gate | Runs lint, typecheck, API, contract, security and smoke tests |
| Dependency Review | Blocks high severity dependency risk introduced in PRs |
| CodeQL | Static application security analysis |
| OpenAPI lint | Verifies API contract documentation remains valid enough for test use |
| Docs check | Prevents portfolio/QA documentation drift |
| Smart PR Checks | Selects focused tests based on changed files |

## Optional scheduled checks

Run these nightly or weekly instead of blocking every PR:

- Full regression
- Cross-browser regression
- Visual regression
- Accessibility suite
- Performance smoke
- Lighthouse CI
- ZAP baseline scan
- Mutation testing
- k6 load smoke
- SBOM generation

## Merge policy

Recommended settings:

- Require pull request before merging
- Require approvals: 1
- Dismiss stale approvals when new commits are pushed
- Require conversation resolution
- Require status checks to pass
- Require branches to be up to date before merging
- Require signed commits if your organization uses them
- Do not allow force pushes to `main`
- Do not allow deletions of `main`

## Why this matters for QA

Quality gates make testing part of the delivery process, not an afterthought. They prevent regressions from entering the protected branch and create visible evidence that each change was checked.
