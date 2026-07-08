# Sample Playwright Trace Analysis

## Scenario

Checkout-style equivalent flow for Conduit: authenticated user creates an article through UI, then API verifies it.

## What to inspect in trace

- Actions tab: confirms the user path and locators used
- Network tab: confirms API requests and responses
- Console tab: checks for frontend runtime errors
- DOM snapshot: confirms UI state at assertion time
- Attachments: screenshots/video on failure

## Example finding

The UI assertion failed because the article title was not visible after clicking Publish. Trace showed that `POST /articles` returned `422` due to missing body validation, but the UI did not show a clear error message.

## QA conclusion

The functional failure is not only API validation. It is also a UX bug because the user receives no actionable feedback.

## Recommended bug title

Article editor does not show validation message when publish request fails with 422.
