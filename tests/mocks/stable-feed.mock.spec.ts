import { test, expect } from '../../fixtures/base';
import { mockGlobalFeedWithStableArticle } from '../../support/mocks/conduitApiMocks';

test.describe('@mock Stable API feed', () => {
  test('home feed can be made deterministic with Playwright route mocking', async ({ page, homePage }) => {
    await mockGlobalFeedWithStableArticle(page);

    await homePage.goto();

    await expect(page.getByText('Mocked Playwright Portfolio Article')).toBeVisible();
    await expect(page.getByText('Stable feed response for visual and mock tests')).toBeVisible();
  });
});
