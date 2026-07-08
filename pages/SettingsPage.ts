import { expect, type Page } from '@playwright/test';

export class SettingsPage {
  constructor(private readonly page: Page) {}

  readonly heading = this.page.getByRole('heading', { name: /Your Settings/i });
  readonly bioInput = this.page.getByPlaceholder('Short bio about you');
  readonly updateSettingsButton = this.page.getByRole('button', { name: /Update Settings/i });
  readonly logoutButton = this.page.getByRole('button', { name: /click here to logout/i });

  async goto(): Promise<void> {
    await this.page.goto('/settings');
    await expect(this.heading).toBeVisible();
  }

  async updateBio(bio: string): Promise<void> {
    await this.bioInput.fill(bio);
    await this.updateSettingsButton.click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
