# Sprints
## Sprint 1 — in progress
- Foundation: implemented; local check/build passed.
- Pending: migrations, secure owner setup, tenant RBAC, jobs, photos, review, PDF, isolation tests.
## Sprint 2
Branding, templates, annotations, revisions, scoped API credentials and webhooks.

- Database foundation: auth and shop/job schema migration tested twice on PostgreSQL 17; permission helper added. Owner setup and route enforcement pending.
- Dependency overrides: audit clean; both adapters build. Review overrides when upstream dependencies update.

- Shop workspace: authenticated shop selector, assigned-job listing, delegated job creation and sign-out implemented; runtime authorization tests and owner bootstrap pending.
