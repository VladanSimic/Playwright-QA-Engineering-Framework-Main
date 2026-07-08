import { test, expect } from '../../fixtures/base';

test.describe('Session and JWT security @security @jwt', () => {
  test('protected current-user endpoint rejects missing token', async ({ apiClient }) => {
    const response = await apiClient.rawGet('/user', undefined);
    expect([401, 403]).toContain(response.status());
  });

  test('protected current-user endpoint rejects malformed token', async ({ apiClient }) => {
    const response = await apiClient.rawGet('/user', 'this.is.not.a.valid.jwt');
    expect([401, 403]).toContain(response.status());
  });

  test('valid token returns only the current user identity', async ({ apiClient, userFactory }) => {
    const user = await apiClient.registerUser(userFactory());
    const currentUser = await apiClient.getCurrentUser();

    expect(currentUser.email).toBe(user.email);
    expect(currentUser.username).toBe(user.username);
    expect(currentUser.token).toBeTruthy();
  });

});
