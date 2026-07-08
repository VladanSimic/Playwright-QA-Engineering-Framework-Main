import { test, expect } from '../../fixtures/base';
import { env } from '../../support/config/env';
import { measureAsync } from '../../support/utils/performance';

test.describe('@performance Lightweight API performance smoke', () => {
  test('GET /tags responds within fast threshold @api', async ({ apiClient }) => {
    const { result: tags, durationMs } = await measureAsync(() => apiClient.getTags());

    expect(tags.length).toBeGreaterThanOrEqual(0);
    expect(durationMs, `GET /tags took ${durationMs}ms`).toBeLessThan(env.apiFastThresholdMs);
  });

  test('GET /articles responds within slow threshold @api', async ({ apiClient }) => {
    const { result, durationMs } = await measureAsync(() => apiClient.listArticles({ limit: 10, offset: 0 }));

    expect(result.articlesCount).toBeGreaterThanOrEqual(0);
    expect(durationMs, `GET /articles took ${durationMs}ms`).toBeLessThan(env.apiSlowThresholdMs);
  });

  test('login responds within slow threshold @api', async ({ apiClient, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const { result, durationMs } = await measureAsync(() => apiClient.login(user.email, user.password));

    expect(result.email).toBe(user.email);
    expect(durationMs, `POST /users/login took ${durationMs}ms`).toBeLessThan(env.apiSlowThresholdMs);
  });
});
