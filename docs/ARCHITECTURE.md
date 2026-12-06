# Architecture
Astro SSR uses Node standalone for containers and the official Vercel adapter for hosted builds. PostgreSQL is the system of record; Neon is the hosted choice, not a mandatory dependency. Better Auth manages database-backed identity. All UI and versioned API operations must call shared authorization and service functions. Shop membership is the tenant boundary; never trust a client-supplied shop identifier without membership checks.
## Planned data model
Shops, memberships, delegated permissions, jobs, assigned technicians, photos, findings, templates, published revisions, integration credentials, webhook subscriptions and audit events. Published revisions snapshot branding, content and template. Originals and generated PDFs require private durable storage; local volumes and object storage are planned adapters.
## Security boundaries
Deny by default; validate authorization on every read/write/download. Strip metadata from customer-facing images. Use scoped hashed integration tokens, signed webhooks, bounded retries and audit logs. No public registration or default credentials. Secure first-owner provisioning and migrations remain pending.
