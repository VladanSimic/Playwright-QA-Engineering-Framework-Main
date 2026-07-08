import { test, expect } from '../../fixtures/base';

test.describe('API negative fuzzing smoke @security @fuzzing', () => {
  const malformedBodies = [null, [], 'plain-string', 123, { user: null }, { article: [] }];

  for (const body of malformedBodies) {
    test(`malformed registration body does not return 500: ${JSON.stringify(body)}`, async ({ apiClient }) => {
      const response = await apiClient.rawPost('/users', body, undefined);
      expect(response.status()).not.toBe(500);
      expect([400, 401, 403, 422]).toContain(response.status());
    });
  }

  test('malformed authenticated article body does not return 500', async ({ apiClient, userFactory }) => {
    await apiClient.registerUser(userFactory());

    for (const body of malformedBodies) {
      const response = await apiClient.rawPost('/articles', body);
      expect(response.status(), `Body ${JSON.stringify(body)} should not crash`).not.toBe(500);
      expect([400, 401, 403, 422]).toContain(response.status());
    }
  });
});
