import { test, expect } from '../../fixtures/base';
import { env } from '../../support/config/env';
import { xssPayloads } from '../../support/fuzzing/invalidPayloadFactory';

test.describe('XSS-safe rendering @security @ui', () => {
  test('article body renders XSS payload as safe text in local UI', async ({ page, apiClient, userFactory, articleFactory }) => {
    test.skip(!env.isLocalMode, 'XSS rendering assertion is local-app specific because public demos may sanitize differently.');

    await apiClient.registerUser(userFactory());
    const payload = xssPayloads[0];
    const article = await apiClient.createArticle(articleFactory({ body: payload }));

    await page.addInitScript(() => {
      (window as Window & { __xssTriggered?: boolean }).__xssTriggered = false;
    });
    await page.goto(`/article/${article.slug}`);

    await expect(page.locator('.article-content')).toContainText(payload);
    await expect.poll(() => page.evaluate(() => (window as Window & { __xssTriggered?: boolean }).__xssTriggered)).toBeFalsy();

    await apiClient.deleteArticleIfExists(article.slug);
  });
});
