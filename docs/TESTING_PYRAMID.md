# Testing Pyramid and Layering

This project intentionally avoids testing everything through the UI.

```text
                 Visual / E2E UI
              Accessibility / Resilience
          UI smoke + Integration workflows
       API functional + Security + Contract
  DB validation + Data setup + Local schema checks
```

## Layer responsibilities

| Layer | Responsibility | Why |
|---|---|---|
| API | Business rules, validation, auth, permissions | Fast and stable |
| DB | Persistence and relationship validation | Strong local confidence |
| UI | Critical user behavior | Validates real user experience |
| Integration | Cross-layer confidence | Catches wiring issues |
| Contract | Response/request structure | Prevents breaking API changes |
| Security | Auth, permission and input safety | Prevents high-risk defects |
| Accessibility | Inclusive usability | Quality requirement |
| Performance | Regression budgets | Prevents slow releases |
| Visual | Layout stability | Catches unintended UI changes |

## Practical rule

Use the lowest layer that gives reliable confidence. Use UI tests only when user-visible behavior matters.
