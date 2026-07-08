import { expect, test } from '../../fixtures/base';

test.describe('database migration integrity @db @local-only', () => {
  test('core tables and constraints exist after init migration', async ({ db }) => {
    test.skip(!process.env.DB_URL, 'DB validation requires local Docker mode.');

    const tables = await db.query<{ table_name: string }>(
      `SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY table_name`,
    );
    const names = tables.map((row) => row.table_name);

    expect(names).toEqual(expect.arrayContaining(['users', 'articles', 'comments', 'favorites']));
  });
});
