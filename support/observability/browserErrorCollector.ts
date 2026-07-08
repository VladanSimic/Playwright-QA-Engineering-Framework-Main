import type { Page, TestInfo } from '@playwright/test';

export type BrowserErrorCollector = {
  consoleErrors: string[];
  pageErrors: string[];
  failedRequests: string[];
  attachToReport: () => Promise<void>;
};

export function attachBrowserErrorCollector(page: Page, testInfo: TestInfo): BrowserErrorCollector {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const failedRequests: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });

  page.on('pageerror', (error) => {
    pageErrors.push(error.message);
  });

  page.on('requestfailed', (request) => {
    const failureText = request.failure()?.errorText ?? 'unknown failure';
    failedRequests.push(`${request.method()} ${request.url()} -> ${failureText}`);
  });

  return {
    consoleErrors,
    pageErrors,
    failedRequests,
    attachToReport: async () => {
      await testInfo.attach('browser-observability.json', {
        contentType: 'application/json',
        body: JSON.stringify({ consoleErrors, pageErrors, failedRequests }, null, 2),
      });
    },
  };
}
