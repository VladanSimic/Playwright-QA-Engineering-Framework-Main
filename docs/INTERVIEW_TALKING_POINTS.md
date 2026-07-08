# Interview Talking Points

## Strong 30-second explanation

I built a Playwright TypeScript framework for the RealWorld Conduit app. I chose this app because it has both a frontend and a backend API following the same specification, so I can test real integration flows. The framework covers UI, API, UI/API integration, network mocking, accessibility, visual regression, CI and reporting.

## What makes it better than a basic Playwright repo?

- It is not only login tests.
- It has custom fixtures and Page Objects.
- Test data is generated dynamically.
- API is used for setup and cleanup.
- UI-created data is validated through API.
- API-created data is validated through UI.
- Dynamic feed content is mocked for deterministic tests.
- CI uploads reports and traces.

## How to explain UI + API integration

Example:

1. Register user through API.
2. Create article through API.
3. Login through UI.
4. Open article page in browser.
5. Verify that UI displays the API-created article.
6. Cleanup through API.

Reverse example:

1. Register user through API.
2. Login through UI.
3. Create article through UI editor.
4. Extract article slug from URL.
5. Fetch article through API.
6. Assert title, description, body and author.

## Why use API setup?

API setup is faster and less flaky than repeating long UI setup steps. It keeps browser tests focused on the behavior they are actually testing.

## Why use mocks?

Mocks allow me to test edge cases that are hard to create manually, such as an empty feed or backend error. They also make visual tests stable.

## What would I improve next?

- Add Docker Compose with a local backend and database.
- Add DB validation.
- Add OpenAPI schema validation.
- Add Allure reports.
- Add GitHub Pages report publishing.
