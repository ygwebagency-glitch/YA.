# YA. Studio - Windows Desktop Application

## Target platform

Windows desktop application with an installable EXE.

## Proposed implementation

Electron with a restricted renderer and secure preload.

The desktop application communicates with the same
hosted backend as the browser admin dashboard.

## Security requirements

- Disable Node integration in the renderer.
- Enable context isolation and sandboxing.
- Restrict navigation and external URL handling.
- Validate IPC messages.
- Store credentials using secure OS-backed storage.
- Never embed database credentials or server API secrets.
- Support session expiration and logout.
- Use HTTPS in production.

## Planned features

- Desktop and Start Menu shortcuts
- Secure admin login
- Client inbox
- Windows notifications
- Project and pricing management
- Website content management
- Analytics and SEO reports
- Data synchronization
- Installer and update mechanism

## Availability

The hosted website remains operational when the
administrator's computer is turned off.

Complete offline operation is not included.

Desktop implementation begins in Stage 015-L.