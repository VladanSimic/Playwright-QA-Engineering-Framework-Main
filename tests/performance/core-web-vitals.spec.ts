import { test, expect } from '../../fixtures/base';
import { env } from '../../support/config/env';

type VitalSnapshot = {
  loadEventEnd: number;
  domContentLoadedEventEnd: number;
  transferSize: number;
  resourceCount: number;
};

test.describe('Frontend performance regression checks @performance @frontend', () => {
  test('home page navigation timing stays below configured budget', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const vitals = await page.evaluate<VitalSnapshot>(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      return {
        loadEventEnd: nav.loadEventEnd,
        domContentLoadedEventEnd: nav.domContentLoadedEventEnd,
        transferSize: resources.reduce((total, resource) => total + (resource.transferSize || 0), 0),
        resourceCount: resources.length,
      };
    });

    expect(vitals.domContentLoadedEventEnd).toBeLessThan(env.frontendLoadThresholdMs);
    expect(vitals.resourceCount).toBeLessThan(80);
  });

  test('feed interaction has no layout-breaking horizontal overflow', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(hasHorizontalOverflow).toBeFalsy();
  });
});
