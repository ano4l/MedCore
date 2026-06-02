# Architecture

## Stack

| Layer | Technology |
| --- | --- |
| Backend | Java 17+, Spring Boot 3.x, Spring Security 6, Spring Data JPA, Hibernate 6 |
| API | REST via Spring Web MVC; WebFlux for real-time notifications where needed |
| Frontend | React 18, Next.js 14 App Router, TypeScript |
| State | TanStack Query for server state, Zustand for lightweight app state |
| UI | shadcn/ui, Tailwind CSS, Recharts, Tremor |
| Database | PostgreSQL 16 |
| Cache / Queues | Redis 7, Redis Streams / BullMQ |
| Search | OpenSearch |
| Auth | Self-hosted Keycloak 24 |
| Storage | MinIO S3-compatible storage |
| Hosting | AWS `af-south-1`, Kubernetes EKS |
| IaC | Terraform, Terragrunt, Helm, ArgoCD |
| Observability | Micrometer, Prometheus, Grafana, Loki, Tempo, OpenTelemetry |

## System Principles

- Backend authorization is mandatory on every controller method.
- Multi-site access is enforced by both service-layer checks and database policy where PHI exists.
- Patient data remains in South Africa.
- Audit logs are append-only.
- Phase 0 contains no patient data.
- PWA offline support is required for load-shedding resilience.
- External integrations are isolated behind adapter services.

## Modular Monolith Boundary

The Spring Boot application starts as a modular monolith. Modules communicate through services and events, not direct entity sharing.

Core modules:

- `auth`: JWT validation, Keycloak integration, RBAC, site access checks.
- `inventory`: stock item catalogue, GRNs, stock levels, movements, transfers, stocktakes.
- `patient`: identity, demographics, consent, record isolation.
- `emr`: SOAP notes, vitals, ICD-10, referrals, labs.
- `billing`: tariffs, invoices, claims, remittances, payments.
- `pharmacy`: eScripts, dispense, Schedule 5/6 log, drug catalogue.
- `payroll`: PAYE, UIF, SDL, payslips, EMP201, IRP5.
- `hr`: staff contracts, leave, disciplinary, CPD.
- `analytics`: reports, dashboards, BI views.
- `notifications`: WhatsApp, SMS, email, push.
- `integration`: Healthbridge, SARS, HL7 FHIR, DHA, DHIS2.
- `hospital`: wards, theatre, inpatient billing.
- `common`: exceptions, pagination, audit helpers, tenant context.

## Request Flow

1. User authenticates with Keycloak through PKCE.
2. Frontend sends JWT bearer token on API requests.
3. Spring Security validates JWT against Keycloak JWKS.
4. Controller-level `@PreAuthorize` validates role.
5. `AuthService.assertSiteAccess` validates site scope.
6. Service executes business logic in a transaction.
7. Audit events are written for regulated reads and writes.
8. Events enqueue notifications or async integration work.

## Offline and Load-Shedding

The web app is a PWA. Phase 0 must cache:

- Current authenticated session metadata.
- Current site stock levels.
- Pending stock movement drafts.
- Transfer drafts not yet dispatched.

Offline writes are queued locally and synced on reconnect. The API must support idempotency keys for client-generated offline commands.

## Integration Strategy

Each external integration uses an adapter module with:

- Provider-specific DTOs.
- Retry and backoff policy.
- Dead-letter queue.
- Integration test suite against sandbox where available.
- Manual fallback where approval is delayed.

Important adapters:

- Healthbridge / Mediswitch: medical aid claims.
- Discovery, Medscheme, Gems, Bonitas: eligibility checks.
- 360dialog: WhatsApp.
- BulkSMS / SMSPortal: SMS fallback.
- SARS eFiling: EMP201 and IRP5 / IT3(a).
- Lancet, Ampath, PathCare: HL7 FHIR R4.
- DHIS2: NDoH reporting.
- PayFast / Peach Payments: patient payments.
