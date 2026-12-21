# YA. Studio - Backend Architecture

## Purpose

A shared hosted backend for the public YA. portfolio,
browser admin dashboard and Windows desktop application.

## Architecture

Public website and admin clients communicate with
versioned HTTPS APIs.

Database credentials remain server-side.

Business logic is separated into services and repositories.

## Proposed infrastructure

- Next.js backend
- PostgreSQL
- Prisma ORM
- Secure authentication
- Electron Windows application

## Security requirements

- Deny access by default.
- Authenticate every private request.
- Enforce permissions on the server.
- Validate ownership and workspace membership.
- Rate-limit public submission endpoints.
- Never expose database credentials to desktop clients.
- Store secrets outside committed source files.
- Maintain audit records for sensitive changes.
- Prevent private data from being publicly cached.

## Analytics requirements

- Store server-generated timestamps in UTC.
- Display Pakistan Standard Time by default.
- Separate search impressions from website page views.
- Separate search clicks from website CTA clicks.
- Identify data source and last successful sync.
- Mark incomplete and delayed data.
- Never fabricate missing analytics.
- Respect consent and privacy restrictions.
- Exclude known bot, development and admin traffic.

## Future agency transformation

Support workspace-based ownership and multiple roles.

Keep personal branding separate from business records.

Allow future team management, marketplace services,
multiple clients and expanded project management.

## Stage 015-A status

Architecture and shared contracts only.

Database, authentication, authorization enforcement,
rate limiting, analytics collection and desktop packaging
are not implemented by this stage.