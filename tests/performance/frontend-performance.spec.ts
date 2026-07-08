import { test, expect } from '../../fixtures/base';
import { attachBrowserErrorCollector } from '../../support/observability/browserErrorCollector';
import { env } from '../../support/config/env';

test.describe('Browser observability and performance smoke @performance @observability', () => {
  test('critical user journey does not emit browser errors', async ({ page }, testInfo) => {
    const collector = attachBrowserErrorCollector(page, testInfo);

    await page.goto('/');
    await expect(page.getByText(/Global Feed/i)).toBeVisible();
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /Sign in/i })).toBeVisible();

    await collector.attachToReport();
    expect(collector.pageErrors).toEqual([]);
    expect(collector.consoleErrors.length).toBeLessThanOrEqual(env.maxAllowedConsoleErrors);
  });
});
