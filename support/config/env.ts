export const env = {
  uiBaseUrl: process.env.UI_BASE_URL ?? 'https://demo.realworld.show',
  apiBaseUrl: process.env.API_BASE_URL ?? 'https://api.realworld.show/api',
  dbUrl: process.env.DB_URL,
  testUserPrefix: process.env.TEST_USER_PREFIX ?? 'pwqa',
  testEmailDomain: process.env.TEST_EMAIL_DOMAIN ?? 'example.com',
  apiFastThresholdMs: Number(process.env.API_FAST_THRESHOLD_MS ?? 1200),
  apiSlowThresholdMs: Number(process.env.API_SLOW_THRESHOLD_MS ?? 2500),
  frontendLoadThresholdMs: Number(process.env.FRONTEND_LOAD_THRESHOLD_MS ?? 3500),
  maxAllowedConsoleErrors: Number(process.env.MAX_ALLOWED_CONSOLE_ERRORS ?? 0),
  isLocalMode: (process.env.UI_BASE_URL ?? '').includes('localhost') || (process.env.API_BASE_URL ?? '').includes('localhost'),
  isCi: Boolean(process.env.CI),
};
