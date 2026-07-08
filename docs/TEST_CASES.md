# Example Test Cases

## Authentication

| ID | Area | Scenario | Type | Priority |
|---|---|---|---|---|
| AUTH-001 | API | Register unique user | Positive | High |
| AUTH-002 | API | Login existing user | Positive | High |
| AUTH-003 | API | Reject invalid password | Negative | High |
| AUTH-004 | UI | Register from browser | Positive | High |
| AUTH-005 | UI | Login from browser | Positive | High |
| AUTH-006 | UI | Invalid login shows error | Negative | High |

## Articles

| ID | Area | Scenario | Type | Priority |
|---|---|---|---|---|
| ART-001 | API | Create article | Positive | High |
| ART-002 | API | Get article by slug | Positive | High |
| ART-003 | API | Update article title | Positive | Medium |
| ART-004 | API | Delete article | Positive | High |
| ART-005 | UI | Publish article from editor | Positive | High |
| ART-006 | UI | Delete article from article page | Positive | High |
| ART-007 | Integration | API article visible in UI | Positive | High |
| ART-008 | Integration | UI article visible through API | Positive | High |

## Comments

| ID | Area | Scenario | Type | Priority |
|---|---|---|---|---|
| COM-001 | API | Add comment to article | Positive | Medium |
| COM-002 | API | Read comments for article | Positive | Medium |

## Feed and mocking

| ID | Area | Scenario | Type | Priority |
|---|---|---|---|---|
| FEED-001 | UI | Empty feed message appears | Mocked Negative | Medium |
| FEED-002 | UI | Stable mocked feed renders article | Mocked Positive | Medium |

## Accessibility and visual

| ID | Area | Scenario | Type | Priority |
|---|---|---|---|---|
| A11Y-001 | Accessibility | Home page has no serious/critical WCAG violations | Non-functional | Medium |
| VIS-001 | Visual | Mocked homepage matches baseline screenshot | Non-functional | Low |
