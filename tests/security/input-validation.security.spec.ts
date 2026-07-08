import { test, expect } from '../../fixtures/base';
import { sqlLikePayloads } from '../../support/fuzzing/invalidPayloadFactory';

test.describe('Input validation and XSS safety @security @input-validation', () => {
  test('SQL-like payloads are handled safely and do not cause server errors', async ({ apiClient, userFactory, articleFactory }) => {
    await apiClient.registerUser(userFactory());

    for (const payload of sqlLikePayloads) {
      const response = await apiClient.rawPost('/articles', {
        article: articleFactory({ title: `Security ${Date.now()}`, body: payload }),
      });
      expect(response.status(), `${payload} should not crash API`).not.toBe(500);

      if (response.ok()) {
        const body = await response.json();
        await apiClient.deleteArticleIfExists(body.article?.slug);
      }
    }
  });
});
