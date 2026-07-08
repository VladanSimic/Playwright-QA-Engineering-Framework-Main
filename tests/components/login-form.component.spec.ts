import { expect, test } from '../../fixtures/base';

test.describe('component-style: login form @component', () => {
  test('renders accessible login form elements in isolation', async ({ page }) => {
    await page.setContent(`
      <main>
        <form aria-label="Sign in form" id="login-form">
          <h1>Sign in</h1>
          <label>Email <input name="email" type="email" /></label>
          <label>Password <input name="password" type="password" /></label>
          <button type="submit">Sign in</button>
        </form>
      </main>
    `);

    await expect(page.getByRole('heading', { name: 'Sign in' })).toBeVisible();
    await page.getByLabel('Email').fill('qa@example.com');
    await page.getByLabel('Password').fill('password123');
    await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled();
  });
});
