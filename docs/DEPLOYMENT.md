# Deployment
## Local
Use Node 22, npm ci, npm run check and npm run build. Docker Compose runs PostgreSQL and the standalone app. Generate unique database and auth secrets. Set APP_PORT, POSTGRES_PASSWORD, DATABASE_URL, BETTER_AUTH_SECRET and BETTER_AUTH_URL before docker compose up --build. Do not commit secrets. Back up database volumes before upgrades.
## Vercel + Neon
Import the GitHub repository as Astro; use Node 22 and npm run build. Connect a dedicated Neon database. Configure DATABASE_URL (pooled TLS), DATABASE_URL_UNPOOLED (direct migration connection), BETTER_AUTH_SECRET and BETTER_AUTH_URL. Separate preview and production databases. Do not use ephemeral function filesystems for media. Keep deployment protected until owner setup, migrations and authorization are verified.
## Other platforms
Build the Dockerfile and provide the same runtime configuration. ECS/EKS or bare-metal deployments must supply durable PostgreSQL and private media storage, TLS termination and health monitoring. Detailed manifests are pending.
## Verification and rollback
Check /api/v1/health for database reachability; test sign-in and tenant isolation before release. Retain the previous image/deployment and database backups. Never roll back across incompatible migrations without a tested recovery plan.

## Database initialization
Run npm run migrate with DATABASE_URL_UNPOOLED (preferred for Neon) or DATABASE_URL. Run once before deployment and after schema updates; the migration uses a PostgreSQL advisory lock. Tested twice against a disposable PostgreSQL 17 container. Owner provisioning is still pending.
