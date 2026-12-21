# YA. Studio - Website Inquiry Foundation

## Supported inquiries

Project inquiry
Quick message

Booking requests belong to stage 015-G.

## Database workflow

Client lookup or creation
Conversation creation
Inbound message storage
Owner notification creation
Audit logging

Related operations use one database transaction.

Existing client details are not overwritten
by an unverified public submission.

A submitted email address does not establish
the identity of the sender.

## Duplicate protection

Every submission uses a UUID.

The same UUID must be retained when retrying
an uncertain submission.

Database uniqueness prevents duplicate messages.

Concurrent duplicate conflicts and complete
payload fingerprinting require integration work.

## Public API

POST /api/v1/inquiries

The endpoint intentionally returns HTTP 503.

Before activation, implement distributed rate
limiting, bot protection, request-size limits,
origin policy and runtime tests.

## Email delivery

Resend adapter uses server-only credentials.

Provider acceptance does not establish delivery.

Delivery does not establish client read status.

Unknown delivery outcomes require reconciliation.

Add durable delivery jobs, provider message IDs,
bounded retries and verified webhooks.

Internal notes must never be emailed externally.

Incoming replies require inbound email integration.

## Existing website

Existing contact forms and direct contact
options remain unchanged.

The submission client is not connected
to the existing form components yet.

## Real analytics

Count successful inquiries only after
the database transaction commits.

Deduplicate conversions by submission ID.

Never count failed or uncertain submissions
as successful conversions.

No dummy impressions, clicks, visitors,
messages or conversion statistics.

## Pending integration

Neon connection and migration
Workspace and owner initialization
Authenticated inbox API
Public endpoint security
Frontend form integration
Verified email sender domain
Resend credentials
Durable email delivery worker
Inbound email and verified webhooks
Runtime and end-to-end testing