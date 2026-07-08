import { expect, type Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  readonly heading = this.page.getByRole('heading', { name: /^Sign in$/i });
  readonly emailInput = this.page.getByPlaceholder('Email');
  readonly passwordInput = this.page.getByPlaceholder('Password');
  readonly signInButton = this.page.getByRole('button', { name: /^Sign in$/i });
  readonly errorMessages = this.page.locator('.error-messages');

  async goto(): Promise<void> {
    await this.page.goto('/login');
    await expect(this.heading).toBeVisible();
  }

  async login(email: string, password: string): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async expectLoginError(): Promise<void> {
    await expect(this.errorMessages.or(this.page.getByText(/email|password|error/i))).toBeVisible();
  }
}
