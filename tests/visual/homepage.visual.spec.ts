import { test, expect } from '../../fixtures/base';
import { mockGlobalFeedWithStableArticle } from '../../support/mocks/conduitApiMocks';

test.describe('@visual Visual regression', () => {
  test('home page with mocked feed matches baseline', async ({ page, homePage }) => {
    await mockGlobalFeedWithStableArticle(page);

    await homePage.goto();
    await expect(page.getByText('Mocked Playwright Portfolio Article')).toBeVisible();

    await expect(page).toHaveScreenshot('home-page-mocked-feed.png', {
      fullPage: true,
      animations: 'disabled',
    });
  });
});
