import { test, expect } from '../../fixtures/base';
import { ConduitApiClient } from '../../support/api/ConduitApiClient';

test.describe('@security Auth and permission negative checks', () => {
  test('anonymous user cannot create an article @negative @api', async ({ apiClient, articleFactory }) => {
    const response = await apiClient.rawPost('/articles', { article: articleFactory() }, undefined);
    expect([401, 403]).toContain(response.status());
  });

  test('invalid token cannot access current user @negative @api', async ({ apiClient }) => {
    const response = await apiClient.rawGet('/user', 'invalid-token-from-security-test');
    expect([401, 403]).toContain(response.status());
  });

  test('user cannot delete another author article @negative @api', async ({ request, apiClient, userFactory, articleFactory }) => {
    const author = userFactory();
    await apiClient.registerUser(author);
    const article = await apiClient.createArticle(articleFactory());

    const attackerClient = new ConduitApiClient(request);
    const attacker = userFactory();
    await attackerClient.registerUser(attacker);

    const forbidden = await attackerClient.rawDelete(`/articles/${article.slug}`);
    expect([401, 403]).toContain(forbidden.status());

    await apiClient.deleteArticleIfExists(article.slug);
  });

  test('duplicate registration email is rejected @negative @api', async ({ apiClient, userFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const duplicateResponse = await apiClient.registerUserExpectingFailure({
      username: `${user.username}_duplicate`,
      email: user.email,
      password: user.password,
    });

    expect([400, 409, 422]).toContain(duplicateResponse.status());
  });
});
