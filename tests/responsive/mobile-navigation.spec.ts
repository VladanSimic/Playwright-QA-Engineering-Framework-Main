import { test, expect } from '../../fixtures/base';

test.describe('Responsive and mobile checks @mobile @responsive', () => {
  test('public navigation works on mobile viewport', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Sign in/i })).toBeVisible();
    await page.getByRole('link', { name: /Sign in/i }).click();
    await expect(page.getByRole('heading', { name: /Sign in/i })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(hasHorizontalOverflow).toBeFalsy();
  });

  test('editor remains usable on mobile after API login setup', async ({ page, apiClient, userFactory }) => {
    const user = await apiClient.registerUser(userFactory());
    await page.goto('/');
    await page.evaluate(({ token, username }) => {
      localStorage.setItem('conduitToken', token);
      localStorage.setItem('conduitUsername', username);
    }, { token: user.token, username: user.username });

    await page.goto('/editor');
    await expect(page.getByPlaceholder('Article Title')).toBeVisible();
    await expect(page.getByRole('button', { name: /Publish Article/i })).toBeVisible();
  });
});
