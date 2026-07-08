# Bug Report Examples

## BUG-001: User can publish an article with empty body

**Severity:** Medium  
**Priority:** High  
**Area:** Article editor  
**Environment:** demo.realworld.show  

### Preconditions

User is registered and logged in.

### Steps to reproduce

1. Open `/editor`.
2. Fill Article Title.
3. Fill Description.
4. Leave Body empty.
5. Click Publish Article.

### Expected result

The app should show validation error for required article body.

### Actual result

Article is published without body.

### Notes

Add API validation and UI validation for required fields.

---

## BUG-002: Empty feed message is not displayed when articles API returns empty list

**Severity:** Low  
**Priority:** Medium  
**Area:** Home feed  

### Preconditions

Articles API returns:

```json
{
  "articles": [],
  "articlesCount": 0
}
```

### Steps to reproduce

1. Mock `GET /api/articles` with an empty result.
2. Open home page.

### Expected result

User sees: `No articles are here... yet.`

### Actual result

Feed area remains blank.

### Notes

This can be covered with Playwright `page.route` mocking.

---

## BUG-003: Article created from UI is not returned by API

**Severity:** Critical  
**Priority:** High  
**Area:** UI/API integration  

### Preconditions

User is logged in.

### Steps to reproduce

1. Create an article from the UI.
2. Extract slug from `/article/:slug` URL.
3. Send `GET /api/articles/:slug`.

### Expected result

API returns the same article title, description and body.

### Actual result

API returns 404 or mismatched article data.

### Notes

This is a strong integration test candidate.
