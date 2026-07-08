import { test, expect } from '../../fixtures/base';
import { expectResponseMatchesSchema } from '../../support/assertions/contractAssertions';
import {
  articleResponseSchema,
  articlesResponseSchema,
  authResponseSchema,
  commentsResponseSchema,
  errorResponseSchema,
  tagsResponseSchema,
} from '../../support/schemas/conduitSchemas';

test.describe('@contract Conduit API response contracts', () => {
  test('auth endpoints return expected user contract @api', async ({ apiClient, userFactory }) => {
    const user = userFactory();
    const registerResponse = await apiClient.rawPost('/users', { user }, undefined);
    const registerBody = await expectResponseMatchesSchema(registerResponse, authResponseSchema, 'POST /users contract');

    expect(registerBody.user.email).toBe(user.email);
    expect(registerBody.user.username).toBe(user.username);
  });

  test('article endpoints return expected article contracts @api', async ({ apiClient, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);
    const input = articleFactory();

    const createResponse = await apiClient.rawPost('/articles', { article: input });
    const createBody = await expectResponseMatchesSchema(createResponse, articleResponseSchema, 'POST /articles contract');

    const listResponse = await apiClient.rawGet(`/articles?author=${user.username}&limit=10&offset=0`);
    await expectResponseMatchesSchema(listResponse, articlesResponseSchema, 'GET /articles contract');

    const commentsResponse = await apiClient.rawGet(`/articles/${createBody.article.slug}/comments`);
    await expectResponseMatchesSchema(commentsResponse, commentsResponseSchema, 'GET /comments contract');

    await apiClient.deleteArticleIfExists(createBody.article.slug);
  });

  test('tags endpoint and error format are contract checked @api', async ({ apiClient, userFactory }) => {
    const tagsResponse = await apiClient.rawGet('/tags', undefined);
    await expectResponseMatchesSchema(tagsResponse, tagsResponseSchema, 'GET /tags contract');

    const invalidRegisterResponse = await apiClient.registerUserExpectingFailure(userFactory({ email: '' }));
    expect([400, 422]).toContain(invalidRegisterResponse.status());
    const invalidRegisterBody = await invalidRegisterResponse.json();
    expect(errorResponseSchema.safeParse(invalidRegisterBody).success).toBe(true);
  });
});
