# Manual Test Cases

## TC-AUTH-001: Register valid user

Preconditions: User is not logged in.

Steps:
1. Open Sign up page.
2. Enter unique username, email and valid password.
3. Submit the form.

Expected:
- User is logged in.
- Username appears in navigation.
- Token/session is created.

## TC-AUTH-002: Register invalid email

Steps:
1. Open Sign up page.
2. Enter username and password.
3. Enter invalid email.
4. Submit.

Expected:
- Registration is rejected.
- Error is user-readable.
- User is not logged in.

## TC-AUTH-003: Login and logout

Steps:
1. Register or use existing valid user.
2. Login.
3. Open settings.
4. Click logout.

Expected:
- User sees authenticated nav after login.
- User sees public nav after logout.
- Protected links are hidden after logout.

## TC-ARTICLE-001: Create article

Steps:
1. Login.
2. Open New Article.
3. Fill title, description, body and tags.
4. Publish.

Expected:
- Article detail page opens.
- Article title/body/tags match entered data.
- Article appears in global feed.

## TC-SEC-001: Non-owner cannot edit article

Steps:
1. User A creates an article.
2. User B logs in.
3. User B attempts to update/delete User A's article using API or UI route.

Expected:
- Request is rejected with 401/403.
- Article remains unchanged.

## TC-A11Y-001: Keyboard-only login

Steps:
1. Open login page.
2. Use only keyboard to focus email, password and submit.
3. Submit invalid credentials.

Expected:
- Focus order is logical.
- Error is visible.
- No mouse interaction is required.
