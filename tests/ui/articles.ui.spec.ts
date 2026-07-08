import { test, expect } from '../../fixtures/base';
import { extractArticleSlugFromUrl } from '../../support/utils/url';
import { HeaderComponent } from '../../components/HeaderComponent';

test.describe('@ui Article editor UI', () => {
  test('logged-in user can publish and delete an article @smoke', async ({ page, apiClient, loginPage, editorPage, articlePage, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);
    const article = articleFactory();
    const header = new HeaderComponent(page);
    let slug: string | undefined;

    await test.step('Login through the UI with an API-created account', async () => {
      await loginPage.goto();
      await loginPage.login(user.email, user.password);
      await header.expectLoggedInNavigation(user.username);
    });

    await test.step('Create article through UI', async () => {
      await editorPage.goto();
      await editorPage.createArticle(article);
      await expect(page).toHaveURL(/\/article\//);
      slug = extractArticleSlugFromUrl(page.url());
      await articlePage.expectArticle(article.title, article.body);
    });

    await test.step('Delete article through UI and confirm redirect', async () => {
      await articlePage.deleteArticleFromUi();
      await expect(page).toHaveURL(/\/$/);
    });

    await apiClient.deleteArticleIfExists(slug);
  });

  test('logged-in user can update profile settings', async ({ page, apiClient, loginPage, settingsPage, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);
    const newBio = `Updated by Playwright UI test ${Date.now()}`;

    await loginPage.goto();
    await loginPage.login(user.email, user.password);
    await settingsPage.goto();
    await settingsPage.updateBio(newBio);

    await expect(page.getByPlaceholder('Short bio about you')).toHaveValue(newBio);
  });
});
