# Email Testing Strategy

The local API exposes a fake test outbox under `/test-support/emails`.

## Covered scenario

- Registration creates a welcome email event
- Test reads the outbox through API
- Test validates recipient and subject

## Why fake outbox?

It avoids sending real email and keeps the test deterministic. A real company setup could replace this with Mailpit, MailHog, SendGrid sandbox or an internal email test service.
