import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { HomePage } from '../pages/HomePage';
import { EditorPage } from '../pages/EditorPage';
import { ArticlePage } from '../pages/ArticlePage';
import { SettingsPage } from '../pages/SettingsPage';
import { ConduitApiClient } from '../support/api/ConduitApiClient';
import { createTestArticle, createTestUser, type TestArticleInput, type TestUserInput } from '../support/factories/testDataFactory';

type TestFixtures = {
  apiClient: ConduitApiClient;
  loginPage: LoginPage;
  registerPage: RegisterPage;
  homePage: HomePage;
  editorPage: EditorPage;
  articlePage: ArticlePage;
  settingsPage: SettingsPage;
  userFactory: (overrides?: Partial<TestUserInput>) => TestUserInput;
  articleFactory: (overrides?: Partial<TestArticleInput>) => TestArticleInput;
};

export const test = base.extend<TestFixtures>({
  apiClient: async ({ request }, use) => {
    await use(new ConduitApiClient(request));
  },

  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  editorPage: async ({ page }, use) => {
    await use(new EditorPage(page));
  },

  articlePage: async ({ page }, use) => {
    await use(new ArticlePage(page));
  },

  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },

  userFactory: async ({}, use) => {
    await use((overrides = {}) => createTestUser(overrides));
  },

  articleFactory: async ({}, use) => {
    await use((overrides = {}) => createTestArticle(overrides));
  },
});

export { expect } from '@playwright/test';
