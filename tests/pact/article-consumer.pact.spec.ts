import { expect, test } from '../../fixtures/base';
import { createTestArticle, createTestUser } from '../../support/factories/testDataFactory';

test.describe('consumer contract: articles @pact @contract', () => {
  test('article detail response supports the article page consumer contract', async ({ apiClient }) => {
    const user = createTestUser({ username: `pactarticle${Date.now()}` });
    await apiClient.registerUser(user);
    await apiClient.login(user.email, user.password);
    const article = await apiClient.createArticle(createTestArticle({ title: `Pact contract ${Date.now()}` }));

    const fetched = await apiClient.getArticle(article.slug);

    expect(fetched).toEqual(expect.objectContaining({
      slug: article.slug,
      title: article.title,
      description: expect.any(String),
      body: expect.any(String),
      tagList: expect.any(Array),
      author: expect.objectContaining({ username: user.username }),
    }));
  });
});
