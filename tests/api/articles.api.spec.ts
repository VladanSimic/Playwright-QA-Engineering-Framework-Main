import { test, expect } from '../../fixtures/base';
import { expectValidArticle } from '../../support/assertions/apiSchemas';

test.describe('@api Articles API', () => {
  test('creates, reads, updates and deletes an article @smoke', async ({ apiClient, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const article = articleFactory();
    const createdArticle = await apiClient.createArticle(article);
    expectValidArticle(createdArticle);
    expect(createdArticle.title).toBe(article.title);
    expect(createdArticle.author.username).toBe(user.username);

    const fetchedArticle = await apiClient.getArticle(createdArticle.slug);
    expect(fetchedArticle.slug).toBe(createdArticle.slug);

    const updatedTitle = `${article.title} - updated`;
    const updatedArticle = await apiClient.updateArticle(createdArticle.slug, { title: updatedTitle });
    expect(updatedArticle.title).toBe(updatedTitle);
    expect(updatedArticle.slug).not.toBe(createdArticle.slug);

    await apiClient.deleteArticle(updatedArticle.slug);
  });

  test('lists articles by author', async ({ apiClient, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const article = await apiClient.createArticle(articleFactory());

    const list = await apiClient.listArticles({ author: user.username, limit: 10, offset: 0 });
    expect(list.articles.some((item) => item.slug === article.slug)).toBe(true);

    await apiClient.deleteArticleIfExists(article.slug);
  });

  test('adds and reads comments for an article', async ({ apiClient, userFactory, articleFactory }) => {
    const user = userFactory();
    await apiClient.registerUser(user);

    const article = await apiClient.createArticle(articleFactory());
    const commentText = `Comment created by Playwright ${Date.now()}`;

    const comment = await apiClient.addComment(article.slug, commentText);
    expect(comment.body).toBe(commentText);

    const comments = await apiClient.getComments(article.slug);
    expect(comments.some((item) => item.body === commentText)).toBe(true);

    await apiClient.deleteArticleIfExists(article.slug);
  });
});
