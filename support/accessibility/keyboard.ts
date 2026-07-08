import { expect, type Page } from '@playwright/test';

export async function expectTabOrderContains(page: Page, expectedNames: RegExp[]): Promise<void> {
  const seen: string[] = [];
  for (let i = 0; i < expectedNames.length + 8; i += 1) {
    await page.keyboard.press('Tab');
    const active = page.locator(':focus');
    const label = (await active.evaluate((node) => {
      const element = node as HTMLElement;
      return element.getAttribute('aria-label') || element.textContent || element.getAttribute('placeholder') || element.getAttribute('name') || element.tagName;
    }).catch(() => '')).trim();
    if (label) seen.push(label);
  }

  for (const expected of expectedNames) {
    expect(seen.some((value) => expected.test(value)), `Expected tab order to include ${expected}. Seen: ${seen.join(' -> ')}`).toBeTruthy();
  }
}
