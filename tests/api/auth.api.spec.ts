import { test, expect } from '../../fixtures/base';
import { expectValidUser } from '../../support/assertions/apiSchemas';

test.describe('@api Authentication API', () => {
  test('registers a unique user and returns current user @smoke', async ({ apiClient, userFactory }) => {
    const user = userFactory();

    const registeredUser = await apiClient.registerUser(user);
    expectValidUser(registeredUser);
    expect(registeredUser.email).toBe(user.email);
    expect(registeredUser.username).toBe(user.username);

    const currentUser = await apiClient.getCurrentUser();
    expect(currentUser.email).toBe(user.email);
    expect(currentUser.username).toBe(user.username);
  });

  test('logs in an existing user', async ({ apiClient, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const loggedInUser = await apiClient.login(user.email, user.password);

    expectValidUser(loggedInUser);
    expect(loggedInUser.email).toBe(user.email);
  });

  test('rejects invalid credentials @negative', async ({ apiClient, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const response = await apiClient.loginExpectingFailure(user.email, 'wrong-password');

    expect(response.status()).toBeGreaterThanOrEqual(400);
    expect(response.status()).toBeLessThan(500);
  });
});
