import { test, expect } from '../../fixtures/base';

test.describe('Network resilience @resilience @mock', () => {
  test('home page shows a controlled error when feed API returns 500', async ({ page }) => {
    await page.route('**/api/articles?**', async (route) => {
      await route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ errors: { server: ['temporary outage'] } }),
      });
    });

    await page.goto('/');
    await expect(page.locator('.error-messages')).toContainText(/server|temporary|unexpected/i);
  });

  test('empty feed response is handled as a valid user state', async ({ page }) => {
    await page.route('**/api/articles?**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ articles: [], articlesCount: 0 }),
      });
    });

    await page.goto('/');
    await expect(page.getByText(/No articles are here/i)).toBeVisible();
  });
});
