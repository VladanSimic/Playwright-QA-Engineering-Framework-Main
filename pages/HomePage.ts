import { expect, type Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  readonly navbar = this.page.locator('.navbar');
  readonly logo = this.page.getByText('conduit').first();
  readonly globalFeedTab = this.page.getByText('Global Feed');
  readonly articlePreview = this.page.locator('.article-preview');
  readonly newArticleLink = this.page.getByRole('link', { name: /New Article/i });
  readonly settingsLink = this.page.getByRole('link', { name: /Settings/i });

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.logo).toBeVisible();
  }

  async expectUserIsLoggedIn(username: string): Promise<void> {
    await expect(this.navbar.getByText(username)).toBeVisible();
  }

  async openEditor(): Promise<void> {
    await this.newArticleLink.click();
  }

  async openSettings(): Promise<void> {
    await this.settingsLink.click();
  }

  async expectArticleVisible(title: string): Promise<void> {
    await expect(this.page.getByText(title, { exact: true })).toBeVisible();
  }

  async openArticleByTitle(title: string): Promise<void> {
    await this.page.getByText(title, { exact: true }).click();
  }
}
