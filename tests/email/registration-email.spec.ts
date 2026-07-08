import { expect, test } from '@playwright/test';

test.describe('email notification mock @email @local-only', () => {
  test('registration creates a welcome email in the local test outbox', async ({ request, baseURL }) => {
    test.skip(!String(baseURL).includes('localhost'), 'Local fake outbox exists only in Docker mode.');

    await request.delete(`${baseURL?.replace('/api', '')}/test-support/emails`);
    const email = `email-${Date.now()}@example.com`;
    const username = `emailuser${Date.now()}`;

    const register = await request.post(`${baseURL}/users`, { data: { user: { username, email, password: 'Password123!' } } });
    expect(register.status()).toBe(201);

    const outbox = await request.get(`${baseURL?.replace('/api', '')}/test-support/emails`);
    const body = await outbox.json();

    expect(body.emails).toEqual(expect.arrayContaining([
      expect.objectContaining({ to: email, subject: 'Welcome to Conduit' }),
    ]));
  });
});
