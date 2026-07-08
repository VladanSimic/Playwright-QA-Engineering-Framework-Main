import fs from 'node:fs';

const required = [
  'README.md',
  'LICENSE',
  'SECURITY.md',
  'CODE_OF_CONDUCT.md',
  '.github/dependabot.yml',
  '.github/workflows/codeql.yml',
  '.github/workflows/dependency-review.yml',
  '.github/workflows/sbom.yml',
  '.github/workflows/publish-dashboard.yml',
  'docs/BRANCH_PROTECTION.md',
  'docs/KNOWN_LIMITATIONS.md',
  'docs/TAGS_STRATEGY.md',
  'docs/FINAL_GITHUB_POLISH_CHECKLIST.md',
  'portfolio/demo-video-script.md',
  'portfolio-site/index.html',
  'test-evidence/sample-bug-found-by-test.md',
  'release-reports/release-1.0.0.md',
];

const missing = required.filter((file) => !fs.existsSync(file));

if (missing.length > 0) {
  console.error('Missing final polish files:');
  for (const file of missing) console.error(`- ${file}`);
  process.exit(1);
}

const gitignore = fs.readFileSync('.gitignore', 'utf8');
const requiredIgnores = ['node_modules/', '.env', 'playwright-report/', 'allure-results/', 'playwright/.auth/*.json'];
const missingIgnores = requiredIgnores.filter((entry) => !gitignore.includes(entry));

if (missingIgnores.length > 0) {
  console.error('Missing important .gitignore entries:');
  for (const entry of missingIgnores) console.error(`- ${entry}`);
  process.exit(1);
}

console.log('Final polish check passed.');
