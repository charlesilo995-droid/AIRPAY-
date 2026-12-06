# AIRPAY — Clean Rebuild

This branch is the clean starting point for the AIRPAY rebuild.

## Infrastructure
- Cloudflare D1 database: `airpay-core-db`
- Worker binding: `DB`
- D1 migrations: `migrations/`
- Worker entry: `src/worker.js`

## Authentication API
- `POST /api/auth/register` — create a pending account and email a verification link
- `GET /api/auth/verify?token=...` — verify the email address
- `POST /api/auth/login` — sign in and set a secure HttpOnly session cookie
- `GET /api/auth/me` — read the current signed-in user
- `POST /api/auth/logout` — revoke the current session
- `POST /api/auth/forgot-password` — request a password reset email
- `POST /api/auth/reset-password` — set a new password and revoke existing sessions
- `GET /health` — Worker health status

## Required Worker configuration
Set these as Cloudflare Worker secrets/variables before enabling registration and password reset:
- Secret `RESEND_API_KEY`
- Variable `EMAIL_FROM` (a verified sender address on a domain you control)
- D1 binding `DB` pointing to `airpay-core-db`

Never commit API keys or passwords to GitHub. Do not share secret values in chat.

## Security notes
- Passwords are PBKDF2-HMAC-SHA256 hashes with unique random salts (310,000 iterations).
- Session tokens are random and only their SHA-256 hashes are stored.
- Session cookie is HttpOnly, Secure and SameSite=Strict.
- Verification and password reset tokens are single-use and expire after 30 minutes.
- Authentication attempts are rate limited.
- Resetting a password revokes all active sessions.

## Current limitations
The authentication source and database schema are committed, but this branch has not been deployed to the production Worker. The live frontend is not yet wired to these endpoints. Do not use this rebuild for real deposits, transfers, card payments or bill payments.
