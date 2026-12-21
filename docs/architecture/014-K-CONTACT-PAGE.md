# YA. Contact and Booking Hub

Route: /contact

## Feature architecture

src/features/contact-page/

ContactPage:
Server-rendered page composition.

ContactHub:
Accessible contact mode tabs.
Each form retains its state when switching tabs.

ProjectBrief:
Four-step project inquiry form.

BriefSummary:
Live project preference preview.

BookingRequest:
Preferred date, time, timezone and topic.

QuickMessage:
Compact inquiry form.

ContactFields:
Reusable client identity fields.

ContactChannels:
Existing centralized email and WhatsApp links.

contact.utils.ts:
Client-side validation and email draft transport.

## Data sources

src/types/contact-page.ts
src/content/contact-page.ts
src/content/contact-cta.ts
src/content/services-page.ts

Service options are derived from the existing
active service repository.

## Current transport

The interface prepares mailto email drafts.

The visitor must open an email application,
review the draft and send the message.

No server-side delivery is implemented.
No inquiry is stored in a database.
No booking is reserved automatically.

Form state is held in React memory.
Refreshing the page clears the form.

Email draft length and client compatibility
depend on the visitor's email application.

## Future backend integration

Stage 015 should implement:

Server-side schema validation.
Secure inquiry API.
Rate limiting and spam protection.
Database-backed client records.
Conversation history and admin inbox.
Read/unread message states.
Email delivery and notifications.
Secure attachment upload and scanning.
Booking availability and conflict prevention.
Timezone-aware appointment scheduling.
Consent and privacy information.
Audit logs and retention policies.

Never trust client-side validation alone.

## Next.js compatibility

Static route without runtime URL parameters.
No changes to Cache Components.
Current date is accessed only during
client-side booking validation.

## Pending

Owner verification of contact details.
Owner approval of suggested budget ranges.
Browser and responsive testing.
Backend transport and file uploads.
Actual booking provider integration.