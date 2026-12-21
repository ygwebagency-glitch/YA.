# YA. Studio - Authentication Interface

## Components

AdminLogin
AdminLoginForm
login.validation
AdminLoading
AdminError

## Design

Responsive split-screen login.
Midnight Copper color system.
CSS-based brand artwork.
Accessible labels and keyboard controls.
Reduced-motion support.

## Authentication status

The login form validates input locally only.

It does not transmit credentials.
It does not create authenticated sessions.
It does not persist passwords or preferences.
It does not bypass the existing access guard.

The password is cleared after a valid form submission.

Use dummy credentials during interface development.

## Production

The development dashboard link is hidden outside
development mode.

The preview route independently enforces its
development-only restriction.

Private admin routes retain noindex metadata.

## Pending integration

Actual sign-in endpoint
Persistent session storage
CSRF and origin protection
Rate limiting
Administrator initialization
Password recovery
Remember-device session duration
Desktop authentication
Security and browser testing

## Error handling

The error boundary displays generic recovery text.
Raw internal errors and database details are not
displayed to the user.