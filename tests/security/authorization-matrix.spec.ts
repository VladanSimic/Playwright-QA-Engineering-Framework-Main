import { test, expect } from '../../fixtures/base';
import { authorizationMatrix } from '../../support/security/authorizationMatrix';

test.describe('Authorization matrix @security @authorization', () => {
  test('documents the supported authorization rules', async () => {
    expect(authorizationMatrix).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ action: 'create article', anonymous: 'deny', owner: 'allow' }),
        expect.objectContaining({ action: 'edit own article', owner: 'allow', otherUser: 'deny' }),
        expect.objectContaining({ action: 'delete own comment', owner: 'allow', otherUser: 'deny' }),
      ]),
    );
  });

  test('anonymous users cannot create protected resources', async ({ apiClient, articleFactory }) => {
    const createArticle = await apiClient.rawPost('/articles', { article: articleFactory() }, undefined);
    expect([401, 403]).toContain(createArticle.status());

    const favorite = await apiClient.rawPost('/articles/non-existing/favorite', undefined, undefined);
    expect([401, 403]).toContain(favorite.status());
  });

  test('user cannot update or delete another user article', async ({ apiClient, userFactory, articleFactory }) => {
    const owner = await apiClient.registerUser(userFactory());
    const article = await apiClient.createArticle(articleFactory());

    const otherUser = userFactory();
    await apiClient.registerUser(otherUser);
    const otherToken = apiClient.getToken();

    const updateResponse = await apiClient.rawPut(`/articles/${article.slug}`, { article: { title: 'Blocked edit' } }, otherToken);
    expect([401, 403]).toContain(updateResponse.status());

    const deleteResponse = await apiClient.rawDelete(`/articles/${article.slug}`, otherToken);
    expect([401, 403]).toContain(deleteResponse.status());

    await apiClient.setToken(owner.token);
    await apiClient.deleteArticleIfExists(article.slug);
  });

  test('comment ownership is enforced', async ({ apiClient, userFactory, articleFactory }) => {
    const owner = await apiClient.registerUser(userFactory());
    const article = await apiClient.createArticle(articleFactory());
    const comment = await apiClient.addComment(article.slug, 'Owner comment');

    const other = await apiClient.registerUser(userFactory());
    const otherDelete = await apiClient.rawDelete(`/articles/${article.slug}/comments/${comment.id}`, other.token);
    expect([401, 403]).toContain(otherDelete.status());

    apiClient.setToken(owner.token);
    await apiClient.deleteComment(article.slug, comment.id);
    await apiClient.deleteArticleIfExists(article.slug);
  });

  test('authenticated non-owner can comment and favorite public article', async ({ apiClient, userFactory, articleFactory }) => {
    const owner = await apiClient.registerUser(userFactory());
    const article = await apiClient.createArticle(articleFactory());

    const reader = await apiClient.registerUser(userFactory());
    apiClient.setToken(reader.token);
    const comment = await apiClient.addComment(article.slug, 'Reader comment');
    const favorited = await apiClient.favoriteArticle(article.slug);

    expect(comment.body).toBe('Reader comment');
    expect(favorited.favorited).toBeTruthy();

    apiClient.setToken(owner.token);
    await apiClient.deleteArticleIfExists(article.slug);
  });
});
