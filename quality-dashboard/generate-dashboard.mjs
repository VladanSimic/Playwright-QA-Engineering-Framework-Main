import { readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const testsDir = path.join(root, 'tests');
const docsDir = path.join(root, 'docs');

function walk(dir, ext) {
  const out = [];
  for (const item of readdirSync(dir)) {
    const full = path.join(dir, item);
    if (statSync(full).isDirectory()) out.push(...walk(full, ext));
    else if (full.endsWith(ext)) out.push(full);
  }
  return out;
}

const tests = walk(testsDir, '.ts');
const docs = walk(docsDir, '.md');
const byArea = tests.reduce((acc, file) => {
  const area = path.relative(testsDir, file).split(path.sep)[0];
  acc[area] = (acc[area] || 0) + 1;
  return acc;
}, {});

const rows = Object.entries(byArea)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([area, count]) => `<tr><td>${area}</td><td>${count}</td></tr>`)
  .join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Conduit QA Quality Dashboard</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 40px; color: #172033; }
    .cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
    .card { border: 1px solid #d8dee9; border-radius: 12px; padding: 18px; background: #f8fafc; }
    .value { font-size: 42px; font-weight: 700; }
    table { margin-top: 24px; border-collapse: collapse; width: 100%; }
    th, td { border-bottom: 1px solid #e5e7eb; padding: 10px; text-align: left; }
  </style>
</head>
<body>
  <h1>Conduit QA Quality Dashboard</h1>
  <p>Generated from repository structure. Use this as a lightweight portfolio dashboard and extend it with CI trend data.</p>
  <section class="cards">
    <div class="card"><div class="value">${tests.length}</div><div>Automated test files</div></div>
    <div class="card"><div class="value">${Object.keys(byArea).length}</div><div>Test areas</div></div>
    <div class="card"><div class="value">${docs.length}</div><div>QA documents</div></div>
  </section>
  <h2>Coverage by test area</h2>
  <table><thead><tr><th>Area</th><th>Spec files</th></tr></thead><tbody>${rows}</tbody></table>
</body>
</html>`;

writeFileSync(path.join(root, 'quality-dashboard', 'index.html'), html);
console.log('Generated quality-dashboard/index.html');
