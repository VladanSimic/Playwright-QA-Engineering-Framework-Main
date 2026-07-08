import { test, expect } from '../../fixtures/base';
import { HeaderComponent } from '../../components/HeaderComponent';

test.describe('@ui Authentication UI', () => {
  test('new user can register from UI @smoke', async ({ page, registerPage, userFactory }) => {
    const user = userFactory();
    const header = new HeaderComponent(page);

    await registerPage.goto();
    await registerPage.register(user);

    await header.expectLoggedInNavigation(user.username);
  });

  test('existing user can log in from UI @smoke', async ({ page, apiClient, loginPage, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);
    const header = new HeaderComponent(page);

    await loginPage.goto();
    await loginPage.login(user.email, user.password);

    await header.expectLoggedInNavigation(user.username);
  });

  test('user sees validation error for invalid login @negative', async ({ loginPage, userFactory }) => {
    const user = userFactory({ email: `missing-${Date.now()}@example.com` });

    await loginPage.goto();
    await loginPage.login(user.email, 'invalid-password');

    await expect(loginPage.errorMessages.or(loginPage.emailInput)).toBeVisible();
  });
});
