import { test, expect } from '../../fixtures/base';
import { env } from '../../support/config/env';
import { DbClient } from '../../support/db/DbClient';

test.describe('@integration Full API → UI → DB flow', () => {
  test.skip(!env.dbUrl, 'Full API/UI/DB flow requires local Docker mode with DB_URL.');

  test('article created by API is visible in UI and persisted in DB @smoke', async ({ apiClient, userFactory, articleFactory, loginPage, articlePage }) => {
    const db = new DbClient();
    const user = userFactory();
    await apiClient.registerUser(user);
    const articleInput = articleFactory();
    const article = await apiClient.createArticle(articleInput);

    try {
      await loginPage.goto();
      await loginPage.login(user.email, user.password);
      await articlePage.goto(article.slug);
      await articlePage.expectArticle(articleInput.title, articleInput.body);

      const dbArticle = await db.getArticleBySlug(article.slug);
      expect(dbArticle?.title).toBe(articleInput.title);
      expect(dbArticle?.author_username).toBe(user.username);
    } finally {
      await apiClient.deleteArticleIfExists(article.slug);
      await db.close();
    }
  });
});
