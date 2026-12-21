# YA. Studio Authentication Foundation

## Current implementation

- Password input validation.
- Salted scrypt password hashing.
- Timing-safe password verification.
- Cryptographically random session tokens.
- SHA-256 session token hashing.
- Session expiration utilities.
- HTTP-only cookie configuration.
- Shared authentication contracts.
- Role-based access guard.
- Fail-closed unavailable authentication provider.

## Database integration postponed

Neon connection and database migrations are deferred.

No real administrator account has been created.
No login endpoint issues an authenticated session.
No default username or password is provided.

## Required before production

- Persistent session storage.
- Verified administrator initialization.
- Account and membership validation.
- Login rate limiting with shared storage.
- CSRF and origin validation.
- Session rotation and revocation.
- Logout endpoint.
- Password recovery.
- Optional MFA.
- Audit logging.
- Server-side route and API protection.
- Desktop authentication integration.

## Security decisions

Raw session tokens must never be stored in the database.
Only token hashes should be persisted.

Password hashes must never be included in API responses.

Authentication must fail closed when the database
or authentication provider is unavailable.

Development UI previews must not expose real data
or bypass production authentication.

The configured login attempt limits are policies only.
Rate limiting is not enforced by this stage.