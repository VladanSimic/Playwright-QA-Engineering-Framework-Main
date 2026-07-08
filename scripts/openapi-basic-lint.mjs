import fs from 'node:fs';
import yaml from 'js-yaml';

const specPath = 'openapi/conduit-openapi.yaml';
const raw = fs.readFileSync(specPath, 'utf8');
const spec = yaml.load(raw);
const requiredPaths = ['/users', '/users/login', '/user', '/articles', '/articles/{slug}', '/articles/{slug}/comments', '/tags'];
const missing = requiredPaths.filter((path) => !spec.paths?.[path]);

if (!spec.openapi || !spec.info?.title || missing.length) {
  console.error(JSON.stringify({ specPath, missing, hasOpenApiVersion: Boolean(spec.openapi), hasTitle: Boolean(spec.info?.title) }, null, 2));
  process.exit(1);
}

console.log(`OpenAPI basic lint passed for ${specPath}`);
