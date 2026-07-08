import { test, expect } from '../../fixtures/base';

test.describe('Component visual regression @visual', () => {
  test('empty feed visual state is stable', async ({ page }) => {
    await page.route('**/api/articles?**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ articles: [], articlesCount: 0 }),
      });
    });

    await page.goto('/');
    await expect(page.locator('#feed')).toHaveScreenshot('empty-feed.png', { maxDiffPixelRatio: 0.02 });
  });
});
