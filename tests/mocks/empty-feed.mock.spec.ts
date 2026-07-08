import { test, expect } from '../../fixtures/base';
import { mockGlobalFeedAsEmpty } from '../../support/mocks/conduitApiMocks';

test.describe('@mock Network mocking', () => {
  test('home page shows empty state when API returns no articles @negative', async ({ page, homePage }) => {
    await mockGlobalFeedAsEmpty(page);

    await homePage.goto();

    await expect(page.getByText(/No articles are here/i)).toBeVisible();
  });
});
