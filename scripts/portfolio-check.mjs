import { existsSync } from 'node:fs';

const required = [
  'README.md',
  'docs/ARCHITECTURE.md',
  'docs/TRACEABILITY_MATRIX.md',
  'docs/RISK_BASED_TESTING.md',
  'portfolio/interview-demo-script.md',
  'quality-dashboard/README.md',
];
const missing = required.filter((file) => !existsSync(file));
if (missing.length) {
  console.error(`Missing portfolio files:\n${missing.join('\n')}`);
  process.exit(1);
}
console.log('Portfolio readiness check passed.');
