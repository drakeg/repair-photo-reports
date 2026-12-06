# Repair Photo Reports

[![Astro](https://img.shields.io/badge/Astro-web-BC52EE?logo=astro)](https://astro.build/)
[![TypeScript](https://img.shields.io/badge/TypeScript-language-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-database-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-container-2496ED?logo=docker)](https://www.docker.com/)

[![CI](https://github.com/drakeg/repair-photo-reports/actions/workflows/ci.yml/badge.svg)](https://github.com/drakeg/repair-photo-reports/actions/workflows/ci.yml)
[![Issues](https://img.shields.io/github/issues/drakeg/repair-photo-reports)](https://github.com/drakeg/repair-photo-reports/issues)
[![PRs](https://img.shields.io/github/issues-pr/drakeg/repair-photo-reports)](https://github.com/drakeg/repair-photo-reports/pulls)

Private development preview. Not ready for customer data. License pending owner decision.

## Development
Node 22; npm ci; npm run check; npm run build.
Docker Compose requires DATABASE_URL, POSTGRES_PASSWORD, BETTER_AUTH_SECRET and BETTER_AUTH_URL. APP_PORT defaults to 4321. Use a randomly generated secret and password; do not commit credentials. Authentication migrations and first-owner provisioning are pending; do not expose publicly.

Developed by Mad Mallard Solutions.

## Vercel and Neon
Import this repository into Vercel as an Astro project. Connect a dedicated Neon PostgreSQL database using the Marketplace integration or an existing Neon account. Set DATABASE_URL to the pooled TLS connection string and reserve DATABASE_URL_UNPOOLED for migrations. Set BETTER_AUTH_SECRET to a strong random secret and BETTER_AUTH_URL to the canonical HTTPS deployment origin. Keep preview databases separate from production. Do not expose the application to customer data until migrations, owner provisioning and tenant authorization are tested. Vercel uses its official Astro adapter automatically; Docker retains the standalone Node adapter. Persistent photos and PDFs will require private durable storage rather than the Vercel filesystem.

## Documentation
- [Architecture](docs/ARCHITECTURE.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security](docs/SECURITY.md)
- [API](docs/API.md)
- [Testing](docs/TESTING.md)
- [Product and pilot](docs/PRODUCT.md)
