import { expect, type Page } from '@playwright/test';
import type { TestUserInput } from '../support/factories/testDataFactory';

export class RegisterPage {
  constructor(private readonly page: Page) {}

  readonly heading = this.page.getByRole('heading', { name: /^Sign up$/i });
  readonly usernameInput = this.page.getByPlaceholder('Username');
  readonly emailInput = this.page.getByPlaceholder('Email');
  readonly passwordInput = this.page.getByPlaceholder('Password');
  readonly signUpButton = this.page.getByRole('button', { name: /^Sign up$/i });
  readonly errorMessages = this.page.locator('.error-messages');

  async goto(): Promise<void> {
    await this.page.goto('/register');
    await expect(this.heading).toBeVisible();
  }

  async register(user: TestUserInput): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.signUpButton.click();
  }
}
