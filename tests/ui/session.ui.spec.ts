import { test, expect } from '../../fixtures/base';

test.describe('Browser session behavior @smoke @session', () => {
  test('logout removes browser session state', async ({ page, apiClient, userFactory, homePage, settingsPage }) => {
    const user = await apiClient.registerUser(userFactory());
    await page.goto('/');
    await page.evaluate(({ token, username }) => {
      localStorage.setItem('conduitToken', token);
      localStorage.setItem('conduitUsername', username);
    }, { token: user.token, username: user.username });

    await homePage.goto();
    await homePage.openSettings();
    await settingsPage.logout();

    await expect(page.getByRole('link', { name: /Sign in/i })).toBeVisible();
    await expect.poll(() => page.evaluate(() => localStorage.getItem('conduitToken'))).toBeNull();
  });
});
