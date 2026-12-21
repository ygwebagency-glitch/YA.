# YA. Studio - Workspace Tools

## Search

AdminSearch searches the centralized navigation
registry using labels, descriptions and keywords.

Ctrl+K or Cmd+K opens the search dialog.

Arrow keys change the active result.
Enter opens the selected module.
Escape closes the native modal dialog.

Search currently covers navigation only.
Private business records are not indexed.

Future record search must use authenticated,
workspace-scoped and permission-checked APIs.

## Notifications

NotificationCenter provides a reusable drawer.

NotificationSnapshot distinguishes unavailable
data from an actual unread count of zero.

No fake notifications or unread counts are shown.

Persistent notification storage, read/unread
operations, synchronization and native Windows
notifications are deferred.

## Shared management components

ModuleHeader
ManagementPanel
ManagementEmptyState
StatusPill

These components provide consistent visual
foundations for future management modules.

## Security

No private API access is introduced.
Production authentication remains restricted.
No credentials or client records are stored.

## Testing

TypeScript and ESLint are checked by setup.
Browser, accessibility and responsive testing
remain part of stage 016.