# Testing and Definition of Done

## Testing Stack

Backend:

- JUnit 5.
- Mockito.
- Spring Boot Test.
- Testcontainers for PostgreSQL and Redis.
- Spring Security tests.
- Contract tests for integrations.
- k6 or JMeter for load tests.

Frontend:

- Vitest.
- React Testing Library.
- Playwright for dashboard flows.
- axe accessibility checks.
- TanStack Query mock handlers.

## Test Types

- Unit tests for services, validators, calculators, and state transitions.
- Integration tests for repositories, migrations, controllers, auth, Redis, and database triggers.
- Contract tests for external adapters.
- E2E tests for critical role workflows.
- Accessibility tests for dashboard shell and forms.
- Load tests for Phase 0 API target of P95 under 200ms.
- Offline tests for PWA queue and sync.
- Security tests for role and site access.

## Phase 0 Definition of Done

All items must pass before Phase 0 go-live:

1. All 6 staff roles can log in and see role-specific dashboards.
2. Owner sees live stock levels, stock value, and daily spend across all sites in under 2 seconds.
3. Manager captures a GRN and on-hand quantity updates in real time.
4. Low-stock WhatsApp alert fires within 60 seconds.
5. Transfer completes `DRAFT -> DISPATCHED -> RECEIVED -> CLOSED`.
6. Source stock is deducted at dispatch and destination stock is added at receipt.
7. Transfer variance is auto-flagged.
8. PostgreSQL trigger blocks `UPDATE` and `DELETE` on `stock_movements`.
9. PostgreSQL trigger blocks `UPDATE` and `DELETE` on `transfer_audit_log`.
10. Stocktake produces variance report.
11. PDF and CSV exports work.
12. PWA loads offline during simulated load-shedding.
13. Offline entries sync correctly on reconnect.
14. Unauthorized API calls return `403`.
15. SMS fallback triggers if WhatsApp is undelivered after 5 minutes.
16. P95 API response time is under 200ms with 50 concurrent users.

## Phase 1 Definition of Done

- SA ID validation works.
- Medical aid verification works where provider access exists.
- Duplicate patients are detected.
- POPIA consent is captured before clinical record creation.
- All PHI reads and writes are audited.
- SOAP note, ICD-10, invoice, and claim submission work in one workflow.
- eScript is issued, received, dispensed, and stock is deducted.
- Schedule 5/6 dispense logs contain all SAPC-required fields.
- Healthbridge claims submit and remittances reconcile, or CSV fallback is operational.
- PHI encryption at rest and TLS 1.3 in transit are verified.
- No clinical data leaves South Africa.

## Phase 2 Definition of Done

- PAYE is correct across all SARS brackets in regression tests.
- Certified tax practitioner signs off payroll calculations.
- EMP201 totals match manual calculation.
- Payslips generate and deliver by WhatsApp and email.
- Leave balances accrue correctly.
- Multi-entity payroll produces one EMP201 per legal entity.

## Phase 3 Definition of Done

- Patient self-books and receives WhatsApp confirmation.
- Released lab results appear in app within 60 seconds.
- Appointment reminders send 24h and 1h before appointment.
- Telehealth consent is captured before call start.
- Telemedicine billing uses correct tariff codes.

## Phase 4 Definition of Done

- Bed occupancy updates in real time.
- Theatre double-booking is rejected at API layer.
- AI ICD-10 suggestion reaches at least 85% accuracy on 100 clinician-reviewed notes.
- Notifiable disease alert fires within 24 hours.
- Public API developer portal works with OAuth2 client credentials.

## Go-Live Checklist

Before each phase:

- Product manager sign-off.
- CTO / lead architect sign-off.
- Compliance officer sign-off where regulated data is involved.
- Client representative sign-off for pilot go-live.
- Rollback plan documented.
- Monitoring dashboard live.
- Backup restore test completed.
- Access review completed.
