import { test, expect } from '../../fixtures/base';
import { expectTabOrderContains } from '../../support/accessibility/keyboard';

test.describe('Keyboard accessibility @a11y @keyboard', () => {
  test('login form can be reached and submitted by keyboard', async ({ page }) => {
    await page.goto('/login');

    await expectTabOrderContains(page, [/Email/i, /Password/i, /Sign in/i]);
    await page.getByPlaceholder('Email').fill('wrong@example.com');
    await page.getByPlaceholder('Password').fill('wrong-password');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');

    await expect(page.locator('.error-messages')).toBeVisible();
  });

  test('main navigation links have accessible names', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('link', { name: /Sign in/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Sign up/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /conduit/i })).toBeVisible();
  });
});
