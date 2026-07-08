import { test } from '../../fixtures/base';
import { HeaderComponent } from '../../components/HeaderComponent';

test.describe('@integration API-created data verified in UI', () => {
  test('article created through API is visible on its UI article page @smoke', async ({ page, apiClient, loginPage, articlePage, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);
    const articleInput = articleFactory();
    const article = await apiClient.createArticle(articleInput);
    const header = new HeaderComponent(page);

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await header.expectLoggedInNavigation(user.username);

    await articlePage.goto(article.slug);
    await articlePage.expectArticle(articleInput.title, articleInput.body);

    await apiClient.deleteArticleIfExists(article.slug);
  });
});
