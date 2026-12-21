# YA. Studio - Client Management CRM

## Interface

Responsive Midnight Copper CRM.
Client statistics.
Search and status filters.
Client directory.
Client profile overview.
Associated project, conversation and booking counts.

## Backend

Workspace-scoped client retrieval.
Paginated search.
Client profile retrieval.
Manual client creation.
Client information updates.
Client status changes.
Membership and permission validation.
Optimistic concurrency checks.
Audit logging.

## Data integrity

No dummy clients or business statistics.

Unavailable statistics are null.

Zero is displayed only after successful
database retrieval establishes a zero count.

Client email addresses are normalized.

Workspace-level email uniqueness is enforced.

Concurrent uniqueness conflicts require
safe API-level error reconciliation.

## Privacy

Client notes are private administrative data.

Client scope must originate from a verified
server session.

No public client management endpoints.

No destructive client deletion is introduced.

Archive status preserves associated history.

## Pending integration

Persistent authentication.
Neon connection and migration.
Authenticated client API.
Live frontend data retrieval.
Client creation and editing dialogs.
Private notes editor.
Detailed related-record history.
Server-side pagination controls.
Runtime and concurrency tests.

The current CRM displays unavailable data
until secure integration is complete.