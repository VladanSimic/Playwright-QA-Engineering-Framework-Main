# Playwright Codegen Workflow

Codegen is useful for discovery, not for final framework code.

## Recommended workflow

1. Run codegen only to discover selectors.
2. Prefer role, label, placeholder and text locators.
3. Move selectors into Page Objects.
4. Replace repeated sequences with methods.
5. Add assertions after meaningful user-visible outcomes.
6. Remove unnecessary clicks, waits and generated noise.
7. Add the test to the correct layer: UI, API, integration, security, accessibility, visual or resilience.

## Example

Generated code should become:

```ts
await loginPage.goto();
await loginPage.login(email, password);
await homePage.expectUserIsLoggedIn(username);
```

not a long script full of brittle CSS selectors.
