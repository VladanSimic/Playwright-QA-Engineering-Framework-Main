# Exploratory Testing Charters

## Charter 1: Article editor robustness

Mission: Explore how the editor behaves with unusual input.

Ideas:
- Very long title/body
- Special characters
- Markdown-like text
- Empty tags
- Duplicate tags
- XSS-like strings
- Rapid publish clicks

Risks:
- Broken layout
- Unhandled validation
- Duplicate article creation
- Unsafe rendering

## Charter 2: Auth and session behavior

Mission: Explore session behavior across browser states.

Ideas:
- Refresh after login
- Logout and back button
- Two tabs with same user
- Expired/invalid token in local storage
- Protected route direct navigation

Risks:
- Unauthorized access
- Confusing stale UI
- Token leakage

## Charter 3: Mobile feed and navigation

Mission: Explore usability on small screens.

Ideas:
- Feed scrolling
- Navigation links
- Editor inputs
- Comment box
- Long titles/tags

Risks:
- Horizontal scroll
- Hidden controls
- Hard-to-tap buttons

## Charter 4: API error resilience

Mission: Explore how UI behaves under backend failures.

Ideas:
- 500 feed response
- Slow article creation
- Missing comments response
- Network offline after typing article

Risks:
- Data loss
- Blank screen
- No error message
