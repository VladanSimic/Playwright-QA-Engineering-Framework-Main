import { expect, type Page } from '@playwright/test';

export class ArticlePage {
  constructor(private readonly page: Page) {}

  readonly title = this.page.locator('.article-page h1, h1').first();
  readonly body = this.page.locator('.article-content, .article-page').first();
  readonly deleteButton = this.page.getByRole('button', { name: /Delete Article/i }).first();
  readonly editButton = this.page.getByRole('link', { name: /Edit Article/i }).first();
  readonly favoriteButton = this.page.getByRole('button', { name: /Favorite Article/i }).first();
  readonly commentTextArea = this.page.getByPlaceholder('Write a comment...');
  readonly postCommentButton = this.page.getByRole('button', { name: /Post Comment/i });

  async goto(slug: string): Promise<void> {
    await this.page.goto(`/article/${slug}`);
    await expect(this.title).toBeVisible();
  }

  async expectArticle(title: string, body?: string): Promise<void> {
    await expect(this.title).toHaveText(title);

    if (body) {
      await expect(this.body).toContainText(body);
    }
  }

  async addComment(comment: string): Promise<void> {
    await this.commentTextArea.fill(comment);
    await this.postCommentButton.click();
  }

  async deleteArticleFromUi(): Promise<void> {
    await this.deleteButton.click();
  }
}
