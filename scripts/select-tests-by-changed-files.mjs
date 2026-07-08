import { execSync } from 'node:child_process';

function changedFiles() {
  const base = process.env.GITHUB_BASE_REF ? `origin/${process.env.GITHUB_BASE_REF}` : 'HEAD~1';
  try {
    return execSync(`git diff --name-only ${base}...HEAD`, { encoding: 'utf8' })
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  } catch {
    return [];
  }
}

const files = changedFiles();
const buckets = new Set();

for (const file of files) {
  if (file.startsWith('apps/conduit-api/') || file.startsWith('support/api/') || file.startsWith('openapi/')) buckets.add('npm run test:api && npm run test:contract');
  if (file.startsWith('apps/conduit-web/') || file.startsWith('pages/') || file.startsWith('components/')) buckets.add('npm run test:ui && npm run test:components');
  if (file.includes('db/') || file.includes('docker-compose')) buckets.add('npm run test:db');
  if (file.includes('security') || file.includes('auth')) buckets.add('npm run test:security');
  if (file.includes('accessibility') || file.includes('a11y')) buckets.add('npm run test:a11y');
  if (file.includes('performance') || file.includes('lighthouse')) buckets.add('npm run test:frontend-performance');
}

if (buckets.size === 0) buckets.add('npm run test:smoke');

console.log('Changed files:');
console.log(files.length ? files.join('\n') : 'No changed files detected; defaulting to smoke.');
console.log('\nSuggested commands:');
for (const command of buckets) console.log(`- ${command}`);
