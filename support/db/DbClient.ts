import { Pool, type QueryResultRow } from 'pg';
import { env } from '../config/env';

export type DbUser = QueryResultRow & {
  id: string;
  username: string;
  email: string;
  bio: string | null;
  image: string | null;
  created_at: Date;
  updated_at: Date;
};

export type DbArticle = QueryResultRow & {
  id: string;
  slug: string;
  title: string;
  description: string;
  body: string;
  tag_list: string[];
  author_username: string;
  created_at: Date;
  updated_at: Date;
};

export type DbComment = QueryResultRow & {
  id: number;
  body: string;
  article_slug: string;
  author_username: string;
};

export class DbClient {
  private readonly pool: Pool;

  constructor(connectionString = env.dbUrl) {
    if (!connectionString) {
      throw new Error('DB_URL is required for database validation tests. Use .env.local or export DB_URL.');
    }

    this.pool = new Pool({ connectionString });
  }

  async getUserByEmail(email: string): Promise<DbUser | null> {
    const result = await this.pool.query<DbUser>('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] ?? null;
  }

  async getArticleBySlug(slug: string): Promise<DbArticle | null> {
    const result = await this.pool.query<DbArticle>(
      `SELECT a.*, u.username AS author_username
       FROM articles a
       JOIN users u ON u.id = a.author_id
       WHERE a.slug = $1`,
      [slug],
    );
    return result.rows[0] ?? null;
  }

  async getCommentsByArticleSlug(slug: string): Promise<DbComment[]> {
    const result = await this.pool.query<DbComment>(
      `SELECT c.id, c.body, a.slug AS article_slug, u.username AS author_username
       FROM comments c
       JOIN articles a ON a.id = c.article_id
       JOIN users u ON u.id = c.author_id
       WHERE a.slug = $1
       ORDER BY c.id ASC`,
      [slug],
    );
    return result.rows;
  }

  async cleanupAutomationData(prefix: string): Promise<void> {
    await this.pool.query(
      `DELETE FROM users
       WHERE username LIKE $1 OR email LIKE $2`,
      [`${prefix}%`, `${prefix}%`],
    );
  }

  async close(): Promise<void> {
    await this.pool.end();
  }
}
