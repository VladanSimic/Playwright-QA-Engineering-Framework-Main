import { Page } from '@playwright/test';

export async function mockGlobalFeedWithStableArticle(page: Page): Promise<void> {
  await page.route('**/api/articles*', async (route) => {
    if (route.request().method() !== 'GET') {
      await route.fallback();
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        articles: [
          {
            slug: 'mocked-playwright-portfolio-article',
            title: 'Mocked Playwright Portfolio Article',
            description: 'Stable feed response for visual and mock tests',
            body: 'This response is intercepted by Playwright route mocking.',
            tagList: ['playwright', 'mock', 'qa'],
            createdAt: '2026-01-01T10:00:00.000Z',
            updatedAt: '2026-01-01T10:00:00.000Z',
            favorited: false,
            favoritesCount: 7,
            author: {
              username: 'mocked-author',
              bio: 'Mock profile',
              image: 'https://api.realworld.show/images/smiley-cyrus.jpeg',
              following: false,
            },
          },
        ],
        articlesCount: 1,
      }),
    });
  });

  await page.route('**/api/tags', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ tags: ['playwright', 'api', 'qa', 'mock'] }),
    });
  });
}

export async function mockGlobalFeedAsEmpty(page: Page): Promise<void> {
  await page.route('**/api/articles*', async (route) => {
    if (route.request().method() !== 'GET') {
      await route.fallback();
      return;
    }

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ articles: [], articlesCount: 0 }),
    });
  });
}

export async function mockTagsApiError(page: Page): Promise<void> {
  await page.route('**/api/tags', async (route) => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ errors: { body: ['Mocked server error'] } }),
    });
  });
}
