import { expect, type Page } from '@playwright/test';
import type { TestArticleInput } from '../support/factories/testDataFactory';

export class EditorPage {
  constructor(private readonly page: Page) {}

  readonly titleInput = this.page.getByPlaceholder('Article Title');
  readonly descriptionInput = this.page.getByPlaceholder("What's this article about?");
  readonly bodyInput = this.page.getByPlaceholder('Write your article (in markdown)');
  readonly tagInput = this.page.getByPlaceholder('Enter tags');
  readonly publishButton = this.page.getByRole('button', { name: /Publish Article/i });

  async goto(): Promise<void> {
    await this.page.goto('/editor');
    await expect(this.titleInput).toBeVisible();
  }

  async createArticle(article: TestArticleInput): Promise<void> {
    await this.titleInput.fill(article.title);
    await this.descriptionInput.fill(article.description);
    await this.bodyInput.fill(article.body);

    await this.tagInput.fill(article.tagList.join(' '));

    await this.publishButton.click();
  }
}
