# Security requirements (non-negotiable)

- OWASP ASVS Level 2
- Proven auth library, verified email, admin two-factor, role-based access
- Server-side validation; injection/XSS/CSRF protection; rate limiting; strict security headers
- M-Pesa/card payments confirmed server-side; prices never trusted from browser; duplicate callbacks ignored; never store card details
- Paid videos on protected streaming with short-lived signed links
- Secrets in environment variables, encrypted backups, audit logs, dependency scanning
- Chat moderation and spam control

## Status report
Passed (prototype): multi-page routing, real episodes, chat slow-mode/link-spam moderation, cart, RSVP/contact rate limits, owner-only admin, server-side validation, no card storage.
Not yet built: aggregator payments/webhooks, signed streaming, fan accounts/verified email, admin 2FA, audit logs.
Untested: payment callbacks, signed-link leakage, ASVS L2 pen test, low-end Android 60fps, public-hosting headers.
