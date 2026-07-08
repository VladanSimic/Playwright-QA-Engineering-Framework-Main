import { test, expect } from '../../fixtures/base';
import { env } from '../../support/config/env';
import { DbClient } from '../../support/db/DbClient';

test.describe('@db Local database validation', () => {
  test.skip(!env.dbUrl, 'DB_URL is not configured. Run docker compose and use .env.local for DB validation tests.');

  test('API-created user is persisted in database @integration', async ({ apiClient, userFactory }) => {
    const db = new DbClient();
    const user = userFactory();

    try {
      await apiClient.registerUser(user);
      const dbUser = await db.getUserByEmail(user.email);

      expect(dbUser).not.toBeNull();
      expect(dbUser?.username).toBe(user.username);
      expect(dbUser?.email).toBe(user.email);
    } finally {
      await db.close();
    }
  });

  test('API-created article is persisted with correct author and tags @integration', async ({ apiClient, userFactory, articleFactory }) => {
    const db = new DbClient();
    const user = userFactory();
    await apiClient.registerUser(user);
    const articleInput = articleFactory({ tagList: ['playwright', 'db-validation'] });
    const article = await apiClient.createArticle(articleInput);

    try {
      const dbArticle = await db.getArticleBySlug(article.slug);

      expect(dbArticle).not.toBeNull();
      expect(dbArticle?.title).toBe(articleInput.title);
      expect(dbArticle?.body).toBe(articleInput.body);
      expect(dbArticle?.author_username).toBe(user.username);
      expect(dbArticle?.tag_list).toEqual(expect.arrayContaining(articleInput.tagList));
    } finally {
      await apiClient.deleteArticleIfExists(article.slug);
      await db.close();
    }
  });

  test('comment created through API is persisted in database @integration', async ({ apiClient, userFactory, articleFactory }) => {
    const db = new DbClient();
    const user = userFactory();
    await apiClient.registerUser(user);
    const article = await apiClient.createArticle(articleFactory());
    const commentBody = `DB validation comment ${Date.now()}`;

    try {
      await apiClient.addComment(article.slug, commentBody);
      const comments = await db.getCommentsByArticleSlug(article.slug);

      expect(comments.map((comment) => comment.body)).toContain(commentBody);
      expect(comments[0].article_slug).toBe(article.slug);
    } finally {
      await apiClient.deleteArticleIfExists(article.slug);
      await db.close();
    }
  });
});
