# DevOps and Operations

## Environments

Use separate environments:

- `local`: developer machines and docker compose.
- `dev`: shared development.
- `staging`: production-like validation.
- `prod`: client production.

Production data must never be copied to lower environments unless anonymised and approved.

## Hosting

Primary hosting:

- AWS `af-south-1` Cape Town.
- EKS for workloads.
- PostgreSQL 16 in South Africa.
- Redis 7.
- MinIO for S3-compatible object storage.
- OpenSearch for ICD-10, drug, and note search.

Disaster recovery:

- Multi-AZ within `af-south-1`.
- Quarterly DR runbook test.
- RTO target under 4 hours.
- Cross-region replication requires legal and client approval because of POPIA.

## CI/CD

Use GitHub Actions and ArgoCD.

Required pipeline stages:

1. Install dependencies.
2. Lint and format check.
3. Unit tests.
4. Integration tests with Testcontainers.
5. Frontend build.
6. Backend build.
7. Database migration validation.
8. Container build.
9. Container security scan.
10. Deploy to dev or staging.
11. Smoke tests.

Production deploys must be GitOps-driven. No manual production changes.

## Database Migrations

- Use Flyway.
- All schema changes require migration files.
- Migrations must be forward-only after merge.
- Seed data belongs in environment-scoped seed scripts.
- Audit trigger migrations require integration tests.

## Observability

Metrics:

- API latency P50, P95, P99.
- Error rate.
- Auth failures.
- Database connection pool usage.
- Redis queue depth.
- Notification delivery time.
- Claim submission failure rate.
- Offline sync failures.

Logs:

- Structured JSON logs.
- Include trace ID, user ID where safe, role, site ID, module, and action.
- Do not log PHI, access tokens, secrets, or full medical aid numbers.

Tracing:

- OpenTelemetry instrumentation.
- Trace external integration calls.
- Surface slow database queries.

Dashboards:

- Platform health.
- Phase 0 inventory operations.
- Notification delivery.
- Integration health.
- Security and auth events.
- Client SLA dashboard.

## Backups

- PostgreSQL point-in-time recovery.
- Daily encrypted backups.
- Backup restore test before go-live and quarterly.
- MinIO object lock for long-term audit archives.
- Minimum audit retention: 5 years.

## Load-Shedding Resilience

Required:

- PWA service worker.
- Offline cache for active session and current operational data.
- Local queue for offline commands.
- Idempotency keys on synced writes.
- Clear sync status in UI.
- UPS checklist for clinic router and front-desk machine.

## Notification Operations

WhatsApp is primary. SMS is fallback.

Rules:

- Low-stock WhatsApp alert within 60 seconds.
- SMS fallback if WhatsApp undelivered after 5 minutes.
- Appointment reminders at 24h and 1h.
- Critical lab values page doctor immediately in Phase 3.
- Notification templates must be versioned and approved.

## Secrets

Store in AWS Secrets Manager or Vault:

- Database credentials.
- Keycloak client secrets.
- Healthbridge certificates.
- SARS API keys.
- WhatsApp Business API keys.
- Payment gateway keys.
- MinIO credentials.

Secrets must not appear in git, `.env` files committed to source, logs, screenshots, or exported reports.
