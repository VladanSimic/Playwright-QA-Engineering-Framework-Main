import { readFileSync } from 'node:fs';

const sql = readFileSync('apps/conduit-api/db/init.sql', 'utf8');
const requiredTables = ['users', 'articles', 'comments', 'favorites'];
const missing = requiredTables.filter((table) => !new RegExp(`CREATE\\s+TABLE(\\s+IF\\s+NOT\\s+EXISTS)?\\s+${table}`, 'i').test(sql));
if (missing.length) {
  console.error(`Missing migration table definitions: ${missing.join(', ')}`);
  process.exit(1);
}
console.log('DB migration check passed.');
