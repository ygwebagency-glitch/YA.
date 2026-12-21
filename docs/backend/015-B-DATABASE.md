# YA. Studio - Database Foundation

## Recovery stage

015-B.1-R reconstructs the local Prisma foundation.

The original PowerShell setup was unavailable.
The schema was reconstructed from the established
YA. Studio backend architecture.

## Database architecture

PostgreSQL
Prisma ORM 7
Prisma PostgreSQL adapter
Lazy server-only database client
Workspace-scoped business records

## Database models

Workspace
User
Membership
Client
Conversation
Message
Project
Booking
Service
ServicePackage
ContentEntry
Article
MediaAsset
WebsiteEvent
SearchMetric
Notification
AuditLog
WorkspaceSetting

## Security

Database credentials remain server-side.

No connection is created during module import.

Workspace membership and permissions must be
verified by authenticated server services.

Sender, actor and notification recipient identifiers
require application-level membership validation.

## Data integrity

No sample clients or messages.
No fake analytics records.
No artificial impressions, clicks or visitor counts.

Unavailable metrics must not be represented as zero.

## Analytics

WebsiteEvent stores actual first-party events.
SearchMetric stores actual search provider metrics.

Search reporting currently supports daily records.
Hourly provider reporting requires further schema work.

Real analytics collection and synchronization
will be implemented in stage 015-K.

## Pending work

Neon connection
Database migration
Database-level numeric check constraints
Authentication session storage
Durable email delivery jobs
Per-user read receipts
Draft and published article metadata separation
Production deployment generation strategy
Runtime database verification

No database migration or seed is performed
by this recovery stage.

The local generated Prisma client is excluded
from version control and must be generated
during the future deployment build.