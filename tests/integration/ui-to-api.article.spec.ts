import { test, expect } from '../../fixtures/base';
import { extractArticleSlugFromUrl } from '../../support/utils/url';

test.describe('@integration UI-created data verified in API', () => {
  test('article published through UI can be fetched through API @smoke', async ({ page, apiClient, loginPage, editorPage, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);
    const article = articleFactory();

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await editorPage.goto();
    await editorPage.createArticle(article);

    await expect(page).toHaveURL(/\/article\//);
    const slug = extractArticleSlugFromUrl(page.url());

    const apiArticle = await apiClient.getArticle(slug);
    expect(apiArticle.title).toBe(article.title);
    expect(apiArticle.description).toBe(article.description);
    expect(apiArticle.body).toBe(article.body);
    expect(apiArticle.author.username).toBe(user.username);

    await apiClient.deleteArticleIfExists(slug);
  });
});
