import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '../../fixtures/base';

test.describe('Accessibility semantic checks @a11y @aria', () => {
  test('registration form has no serious automated accessibility violations', async ({ page }) => {
    await page.goto('/register');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();

    expect(results.violations.filter((violation) => ['critical', 'serious'].includes(violation.impact ?? ''))).toEqual([]);
  });

  test('article editor exposes form controls through accessible placeholders or names', async ({ page, apiClient, userFactory }) => {
    const user = await apiClient.registerUser(userFactory());
    await page.goto('/');
    await page.evaluate(({ token, username }) => {
      localStorage.setItem('conduitToken', token);
      localStorage.setItem('conduitUsername', username);
    }, { token: user.token, username: user.username });

    await page.goto('/editor');
    await expect(page.getByPlaceholder('Article Title')).toBeVisible();
    await expect(page.getByPlaceholder("What's this article about?")).toBeVisible();
    await expect(page.getByPlaceholder('Write your article (in markdown)')).toBeVisible();
    await expect(page.getByRole('button', { name: /Publish Article/i })).toBeVisible();
  });
});
