import { test, expect } from '../../fixtures/base';

test.describe('Slow API resilience @resilience', () => {
  test('feed remains usable after a delayed articles response', async ({ page }) => {
    await page.route('**/api/articles?**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 400));
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ articles: [], articlesCount: 0 }),
      });
    });

    await page.goto('/');
    await expect(page.getByText(/Global Feed/i)).toBeVisible();
    await expect(page.getByText(/No articles are here/i)).toBeVisible();
  });
});
