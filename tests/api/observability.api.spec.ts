import { expect, test } from '@playwright/test';

test.describe('observability endpoints @api @observability', () => {
  test('health endpoint is available', async ({ request, baseURL }) => {
    const response = await request.get(`${baseURL?.replace('/api', '')}/health`);
    expect(response.status()).toBe(200);
    expect(response.headers()['x-request-id']).toBeTruthy();
  });

  test('metrics endpoint exposes Prometheus-style metrics in local mode', async ({ request, baseURL }) => {
    test.skip(!String(baseURL).includes('localhost'), 'Metrics are validated against the local Docker backend.');
    const response = await request.get(`${baseURL?.replace('/api', '')}/metrics`);
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain('conduit_requests_total');
    expect(text).toContain('conduit_users_total');
  });
});
