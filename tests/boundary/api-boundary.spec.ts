import { test, expect } from '../../fixtures/base';
import { invalidArticlePayloads, invalidEmailCases } from '../../support/fuzzing/invalidPayloadFactory';

test.describe('API boundary and edge cases @boundary @api', () => {
  for (const emailCase of invalidEmailCases) {
    test(`registration rejects ${emailCase.name}`, async ({ apiClient, userFactory }) => {
      const user = userFactory({ email: emailCase.payload as string });
      const response = await apiClient.registerUserExpectingFailure(user);

      expect(emailCase.expectedStatus).toContain(response.status());
      const body = await response.json();
      expect(body.errors).toBeTruthy();
    });
  }

  test('article title boundary: one-character title is accepted', async ({ apiClient, userFactory, articleFactory }) => {
    await apiClient.registerUser(userFactory());
    const article = await apiClient.createArticle(articleFactory({ title: 'A' }));

    expect(article.title).toBe('A');
    await apiClient.deleteArticleIfExists(article.slug);
  });

  test('article title boundary: overlong title is rejected', async ({ apiClient, userFactory, articleFactory }) => {
    await apiClient.registerUser(userFactory());
    const response = await apiClient.rawPost('/articles', {
      article: articleFactory({ title: 'T'.repeat(250) }),
    });

    expect([400, 422]).toContain(response.status());
    const body = await response.json();
    expect(body.errors).toBeTruthy();
  });

  for (const payloadCase of invalidArticlePayloads) {
    test(`article payload handles ${payloadCase.name} without server error`, async ({ apiClient, userFactory }) => {
      await apiClient.registerUser(userFactory());
      const response = await apiClient.rawPost('/articles', { article: payloadCase.payload });

      expect(response.status(), await response.text()).not.toBe(500);
      expect(payloadCase.expectedStatus).toContain(response.status());
    });
  }

  test('pagination limit zero returns a valid empty page instead of failing', async ({ apiClient }) => {
    const response = await apiClient.rawGet('/articles?limit=0&offset=0');

    await expect(response).toBeOK();
    const body = await response.json();
    expect(Array.isArray(body.articles)).toBeTruthy();
    expect(body.articles.length).toBe(0);
    expect(typeof body.articlesCount).toBe('number');
  });
});
