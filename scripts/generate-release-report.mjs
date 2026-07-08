import fs from 'node:fs';
import path from 'node:path';

const now = new Date().toISOString();
const outDir = path.resolve('release-reports');
fs.mkdirSync(outDir, { recursive: true });

const report = `# Generated Release Report

Generated at: ${now}

## Recommended final checks

- npm run quality
- npm run openapi:lint
- npm run docs:final-check
- npm run test:api
- npm run test:contract
- npm run test:security
- npm run test:smoke
- npm run quality:dashboard

## Evidence folders

- playwright-report/
- allure-report/
- quality-dashboard/
- test-evidence/
- release-reports/

## Recommendation template

Go / No-Go: TBD after latest execution.
`;

const file = path.join(outDir, `generated-release-report-${now.slice(0, 10)}.md`);
fs.writeFileSync(file, report);
console.log(`Release report generated: ${file}`);
