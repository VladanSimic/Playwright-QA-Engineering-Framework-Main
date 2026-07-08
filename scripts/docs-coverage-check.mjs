import fs from 'node:fs';

const requiredDocs = [
  'README.md',
  'docs/TEST_STRATEGY.md',
  'docs/TRACEABILITY_MATRIX.md',
  'docs/RISK_BASED_TESTING.md',
  'docs/RELEASE_READINESS_CHECKLIST.md',
  'manual-testing/test-plan.md',
  'manual-testing/exploratory-charters.md',
];

const missing = requiredDocs.filter((file) => !fs.existsSync(file));
if (missing.length) {
  console.error(`Missing required QA documentation:\n${missing.join('\n')}`);
  process.exit(1);
}

console.log(`Documentation coverage check passed for ${requiredDocs.length} required files.`);
