# Local Backend and Database Extension

The hosted RealWorld backend is useful for portfolio testing because it provides a real public API without requiring local setup.

However, direct database validation is not possible against the hosted backend because database credentials are not public.

## How to extend this project with DB validation

To add true DB tests, run a RealWorld-compatible backend locally with PostgreSQL or SQLite.

Suggested target architecture:

```text
Playwright tests
   ├── UI: http://localhost:3000
   ├── API: http://localhost:3000/api
   └── DB: postgres://postgres:postgres@localhost:5432/conduit
```

## Suggested Docker Compose shape

```yaml
services:
  frontend:
    image: your-realworld-frontend
    ports:
      - "3000:3000"
    environment:
      API_URL: http://localhost:3001/api

  backend:
    image: your-realworld-backend
    ports:
      - "3001:3001"
    environment:
      DATABASE_URL: postgres://postgres:postgres@db:5432/conduit

  db:
    image: postgres:16
    environment:
      POSTGRES_DB: conduit
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
```

## Example DB validations to add

- After UI article publish, verify article row exists in DB.
- After API article delete, verify article is removed or marked deleted.
- After comment creation, verify comment row references the correct article and author.
- After profile update, verify user bio changed in DB.

## Suggested folder structure

```text
support/db/DbClient.ts
tests/db/article-db-validation.spec.ts
tests/db/comment-db-validation.spec.ts
```

## Example DB client idea

```ts
import { Client } from 'pg';

export class DbClient {
  private client = new Client({ connectionString: process.env.DB_URL });

  async connect() {
    await this.client.connect();
  }

  async getArticleBySlug(slug: string) {
    const result = await this.client.query('SELECT * FROM articles WHERE slug = $1', [slug]);
    return result.rows[0];
  }

  async close() {
    await this.client.end();
  }
}
```

This file is intentionally documentation only because the default hosted demo environment has no public DB access.
