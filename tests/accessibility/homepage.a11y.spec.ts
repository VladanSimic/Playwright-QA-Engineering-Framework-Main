import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/base';
import { mockGlobalFeedWithStableArticle } from '../../support/mocks/conduitApiMocks';

test.describe('@a11y Accessibility', () => {
  test('home page has no serious or critical WCAG violations', async ({ page, homePage }) => {
    await mockGlobalFeedWithStableArticle(page);

    await homePage.goto();

    const scanResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();

    const seriousViolations = scanResults.violations.filter((violation) =>
      ['serious', 'critical'].includes(violation.impact ?? ''),
    );

    expect(seriousViolations).toEqual([]);
  });
});
