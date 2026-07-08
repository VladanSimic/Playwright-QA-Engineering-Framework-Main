import { APIRequestContext, APIResponse, expect } from '@playwright/test';
import { env } from '../config/env';
import type { ConduitArticle, ConduitComment, ConduitUser } from './types';
import type { TestArticleInput, TestUserInput } from '../factories/testDataFactory';

export class ConduitApiClient {
  private token?: string;

  constructor(
    private readonly request: APIRequestContext,
    private readonly baseUrl: string = env.apiBaseUrl,
  ) {}

  setToken(token: string): void {
    this.token = token;
  }

  getToken(): string | undefined {
    return this.token;
  }

  url(path: string): string {
    const normalizedBase = this.baseUrl.replace(/\/$/, '');
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${normalizedBase}${normalizedPath}`;
  }

  private authHeaders(token = this.token): Record<string, string> {
    return token ? { Authorization: `Token ${token}` } : {};
  }

  async rawGet(path: string, token = this.token): Promise<APIResponse> {
    return this.request.get(this.url(path), { headers: this.authHeaders(token) });
  }

  async rawPost(path: string, data?: unknown, token = this.token): Promise<APIResponse> {
    return this.request.post(this.url(path), { headers: this.authHeaders(token), data });
  }

  async rawPut(path: string, data?: unknown, token = this.token): Promise<APIResponse> {
    return this.request.put(this.url(path), { headers: this.authHeaders(token), data });
  }

  async rawDelete(path: string, token = this.token): Promise<APIResponse> {
    return this.request.delete(this.url(path), { headers: this.authHeaders(token) });
  }

  async registerUser(user: TestUserInput): Promise<ConduitUser> {
    const response = await this.rawPost('/users', { user }, undefined);
    await expect(response, `Register user ${user.email}`).toBeOK();
    const body = (await response.json()) as { user: ConduitUser };
    this.token = body.user.token;
    return body.user;
  }

  async registerUserExpectingFailure(user: Partial<TestUserInput>): Promise<APIResponse> {
    return this.rawPost('/users', { user }, undefined);
  }

  async login(email: string, password: string): Promise<ConduitUser> {
    const response = await this.rawPost('/users/login', { user: { email, password } }, undefined);
    await expect(response, `Login user ${email}`).toBeOK();
    const body = (await response.json()) as { user: ConduitUser };
    this.token = body.user.token;
    return body.user;
  }

  async loginExpectingFailure(email: string, password: string): Promise<APIResponse> {
    return this.rawPost('/users/login', { user: { email, password } }, undefined);
  }

  async getCurrentUser(): Promise<ConduitUser> {
    const response = await this.rawGet('/user');
    await expect(response, 'Get current user').toBeOK();
    const body = (await response.json()) as { user: ConduitUser };
    return body.user;
  }

  async updateCurrentUser(data: Partial<Pick<ConduitUser, 'email' | 'username' | 'bio' | 'image'>> & { password?: string }): Promise<ConduitUser> {
    const response = await this.rawPut('/user', { user: data });
    await expect(response, 'Update current user').toBeOK();
    const body = (await response.json()) as { user: ConduitUser };
    return body.user;
  }

  async createArticle(article: TestArticleInput): Promise<ConduitArticle> {
    const response = await this.rawPost('/articles', { article });
    await expect(response, `Create article ${article.title}`).toBeOK();
    const body = (await response.json()) as { article: ConduitArticle };
    return body.article;
  }

  async listArticles(params: { author?: string; tag?: string; favorited?: string; limit?: number; offset?: number } = {}): Promise<{ articles: ConduitArticle[]; articlesCount: number }> {
    const response = await this.request.get(this.url('/articles'), {
      params,
      headers: this.authHeaders(),
    });
    await expect(response, 'List articles').toBeOK();
    return (await response.json()) as { articles: ConduitArticle[]; articlesCount: number };
  }

  async getArticle(slug: string): Promise<ConduitArticle> {
    const response = await this.rawGet(`/articles/${slug}`);
    await expect(response, `Get article ${slug}`).toBeOK();
    const body = (await response.json()) as { article: ConduitArticle };
    return body.article;
  }

  async updateArticle(slug: string, article: Partial<TestArticleInput>): Promise<ConduitArticle> {
    const response = await this.rawPut(`/articles/${slug}`, { article });
    await expect(response, `Update article ${slug}`).toBeOK();
    const body = (await response.json()) as { article: ConduitArticle };
    return body.article;
  }

  async deleteArticle(slug: string): Promise<void> {
    const response = await this.rawDelete(`/articles/${slug}`);
    expect([200, 202, 204]).toContain(response.status());
  }

  async deleteArticleIfExists(slug?: string): Promise<void> {
    if (!slug) return;
    const response = await this.rawDelete(`/articles/${slug}`);
    if (![200, 202, 204, 404].includes(response.status())) {
      throw new Error(`Could not delete article ${slug}. Status: ${response.status()}. Body: ${await response.text()}`);
    }
  }

  async favoriteArticle(slug: string): Promise<ConduitArticle> {
    const response = await this.rawPost(`/articles/${slug}/favorite`);
    await expect(response, `Favorite article ${slug}`).toBeOK();
    const body = (await response.json()) as { article: ConduitArticle };
    return body.article;
  }

  async unfavoriteArticle(slug: string): Promise<ConduitArticle> {
    const response = await this.rawDelete(`/articles/${slug}/favorite`);
    await expect(response, `Unfavorite article ${slug}`).toBeOK();
    const body = (await response.json()) as { article: ConduitArticle };
    return body.article;
  }

  async addComment(slug: string, body: string): Promise<ConduitComment> {
    const response = await this.rawPost(`/articles/${slug}/comments`, { comment: { body } });
    await expect(response, `Add comment to article ${slug}`).toBeOK();
    const responseBody = (await response.json()) as { comment: ConduitComment };
    return responseBody.comment;
  }

  async deleteComment(slug: string, commentId: number): Promise<void> {
    const response = await this.rawDelete(`/articles/${slug}/comments/${commentId}`);
    expect([200, 202, 204]).toContain(response.status());
  }

  async getComments(slug: string): Promise<ConduitComment[]> {
    const response = await this.rawGet(`/articles/${slug}/comments`);
    await expect(response, `Get comments for article ${slug}`).toBeOK();
    const body = (await response.json()) as { comments: ConduitComment[] };
    return body.comments;
  }

  async getTags(): Promise<string[]> {
    const response = await this.rawGet('/tags', undefined);
    await expect(response, 'Get tags').toBeOK();
    const body = (await response.json()) as { tags: string[] };
    return body.tags;
  }
}
