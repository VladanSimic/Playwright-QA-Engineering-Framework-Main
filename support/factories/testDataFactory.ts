import { env } from '../config/env';

export type TestUserInput = {
  username: string;
  email: string;
  password: string;
};

export type TestArticleInput = {
  title: string;
  description: string;
  body: string;
  tagList: string[];
};

const randomId = () => `${Date.now()}${Math.floor(Math.random() * 10_000)}`;

export function createTestUser(overrides: Partial<TestUserInput> = {}): TestUserInput {
  const id = randomId();

  return {
    username: `${env.testUserPrefix}_${id}`,
    email: `${env.testUserPrefix}_${id}@${env.testEmailDomain}`,
    password: `P@ssw0rd-${id}`,
    ...overrides,
  };
}

export function createTestArticle(overrides: Partial<TestArticleInput> = {}): TestArticleInput {
  const id = randomId();

  return {
    title: `Playwright QA article ${id}`,
    description: `Portfolio automation article ${id}`,
    body: `This article was created by an automated Playwright test. Unique id: ${id}.`,
    tagList: ['playwright', 'qa', `tag-${id}`],
    ...overrides,
  };
}
