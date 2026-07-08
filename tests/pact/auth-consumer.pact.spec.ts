import { expect, test } from '@playwright/test';

/**
 * Lightweight consumer-contract example.
 * In a real Pact broker setup this test would generate a pact file and provider verification would run in CI.
 * Kept executable without external broker so the portfolio remains easy to run locally.
 */
test.describe('consumer contract: auth @pact @contract', () => {
  test('login response contains the fields required by the web client', async ({ request, baseURL }) => {
    const email = `pact-${Date.now()}@example.com`;
    const password = 'Password123!';
    const username = `pactuser${Date.now()}`;

    await request.post(`${baseURL}/users`, { data: { user: { username, email, password } } });
    const response = await request.post(`${baseURL}/users/login`, { data: { user: { email, password } } });
    const body = await response.json();

    expect(response.status()).toBe(200);
    expect(body.user).toEqual(expect.objectContaining({ email, username }));
    expect(body.user.token).toEqual(expect.any(String));
  });
});
