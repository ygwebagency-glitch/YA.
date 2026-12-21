# YA. Studio - Project Management

## Interface

Responsive Midnight Copper project workspace.
Project statistics.
Search and lifecycle filters.
Project cards.
Progress indicators.
Project details panel.

## Backend

Workspace-scoped project retrieval.
Client association validation.
Project creation and editing.
Project progress management.
Controlled lifecycle transitions.
Budget and deadline validation.
Optimistic concurrency checks.
Administrative audit logging.

## Lifecycle

PROPOSED -> APPROVED
APPROVED -> IN_PROGRESS
IN_PROGRESS -> COMPLETED

Eligible projects may be placed on hold.
On-hold projects may resume.
Eligible projects may be cancelled.

Completed and cancelled projects are terminal
under the current lifecycle policy.

Completion records a server timestamp
and sets progress to 100 percent.

## Financial integrity

Project budgets use database decimal values.

Budget amounts are not treated as revenue,
payments, profit or verified income.

Different currencies must not be combined
without explicit conversion rules.

## Time handling

Database timestamps are stored in UTC.

Project dates are displayed using Asia/Karachi.

Overdue counts use actual deadlines and
eligible project lifecycle states.

## Security

Scope must originate from an authenticated
server session.

All project operations validate membership
and project permissions.

No destructive deletion.

No public project management endpoints.

## Pending integration

Persistent authentication.
Neon connection and migration.
Authenticated project API.
Project creation and editing dialogs.
Live progress and status controls.
Server-side pagination.
Project notifications.
Creation idempotency.
Database-level constraints.
Runtime and concurrency testing.

No fabricated project records or statistics.