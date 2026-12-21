# YA. Studio - Admin Application Shell

## Design

Midnight Copper.
Dark teal backgrounds, ivory typography,
copper accents and subtle borders.

## Components

AdminShell
AdminSidebar
AdminTopbar
AdminModulePlaceholder

## Routes

/admin
Protected private entry, currently unavailable.

/admin/login
Temporary authentication holding page.

/admin/preview
Development-only interface preview.

## Security

The preview uses no real business records.
It is disabled outside development mode.

Production access remains unavailable until
authentication and database integration are complete.

No private API endpoints are enabled by this stage.

## Responsive behavior

Desktop sidebar expands and collapses.
Mobile navigation uses a native modal dialog.
Keyboard focus is restored to module content.
Reduced-motion preferences are respected.

## Current limitations

Module switching uses local React state.
Dedicated management routes are not yet implemented.

Sidebar preference is not persisted.

Search, notifications, actual overview metrics,
login forms and business modules follow later.

Desktop application packaging is not implemented.

The preview does not grant authentication.