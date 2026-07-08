import { expect, type Page } from '@playwright/test';

export class HeaderComponent {
  constructor(private readonly page: Page) {}

  readonly root = this.page.locator('.navbar');

  async expectLoggedOutNavigation(): Promise<void> {
    await expect(this.root.getByRole('link', { name: /Sign in/i })).toBeVisible();
    await expect(this.root.getByRole('link', { name: /Sign up/i })).toBeVisible();
  }

  async expectLoggedInNavigation(username: string): Promise<void> {
    await expect(this.root.getByText(username)).toBeVisible();
    await expect(this.root.getByRole('link', { name: /New Article/i })).toBeVisible();
    await expect(this.root.getByRole('link', { name: /Settings/i })).toBeVisible();
  }
}
