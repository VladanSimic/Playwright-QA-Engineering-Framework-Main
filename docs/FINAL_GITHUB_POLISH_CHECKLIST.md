# Final GitHub Polish Checklist

Use this before making the repository public or sending it with job applications.

## Repository metadata

- [ ] Add a clear repository description
- [ ] Add topics: `playwright`, `typescript`, `qa-automation`, `e2e-testing`, `api-testing`, `test-automation`, `docker`, `ci-cd`
- [ ] Add README badges after pushing to GitHub
- [ ] Enable GitHub Pages
- [ ] Enable CodeQL
- [ ] Enable Dependabot alerts
- [ ] Enable branch protection

## Local verification

- [ ] `npm install`
- [ ] `npx playwright install`
- [ ] `npm run quality`
- [ ] `npm run openapi:lint`
- [ ] `npm run docs:final-check`
- [ ] `npm run test:api`
- [ ] `npm run test:smoke`
- [ ] `npm run local:up`
- [ ] `npm run test:local:ultimate`
- [ ] `npm run local:down`

## Documentation verification

- [ ] README commands are accurate
- [ ] Architecture diagram renders correctly
- [ ] Known limitations are honest
- [ ] Test strategy, risk matrix and traceability matrix are consistent
- [ ] Portfolio demo script is easy to follow in 5–7 minutes
- [ ] Release report has a clear Go/No-Go recommendation

## Evidence verification

- [ ] Quality dashboard generated
- [ ] Playwright HTML report generated
- [ ] Allure report generated or documented as optional
- [ ] Lighthouse report generated or documented as optional
- [ ] Sample test evidence files are present
- [ ] Browser compatibility report is present

## Cleanup

- [ ] No `.env` file committed
- [ ] No auth JSON files committed
- [ ] No `node_modules` committed
- [ ] No real secrets in logs or screenshots
- [ ] No outdated comments or TODOs that weaken the repo presentation
