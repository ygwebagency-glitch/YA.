# YA. Studio - Client Inbox

## Components

AdminInbox
InboxStats
ConversationList
MessageHistory
ReplyComposer
ClientDetails

## Data contracts

InboxConversation
InboxClient
InboxMessage
InboxSnapshot
InboxReplyInput

## Data integrity

No dummy clients, conversations or messages.

Unavailable counts are null rather than zero.

Conversation filtering is implemented locally.
Actual database retrieval and pagination are pending.

The reply composer is disabled until secure
message delivery is available.

## Message states

Inbound
Outbound
Internal note

Pending
Sent
Delivered
Failed

Seen status requires an actual recorded read event.
Email delivery alone does not establish seen status.

## Security requirements

Authenticated workspace-scoped queries.
Permission checks for all read and write operations.
Server-side input validation.
Plain-text message rendering.
No private client data in public bundles.
Audit records for administrative changes.
Idempotent delivery and retry handling.

## Pending integration

Conversation repository
Message repository
Message delivery service
Read and unread persistence
Website inquiry ingestion
Email integration
Notification synchronization
Database migration