# Roadmap

## Delivery Model

Recommended team:

- 2 senior Java / Spring Boot engineers.
- 1-2 React / Next.js engineers.
- 1 DevOps / QA engineer.
- Product manager and CTO oversight.

Estimated build:

- Phase 0: 6 weeks.
- Full platform: 18-24 months.

## Phase Timeline

| Phase | Sprints | Duration | Key Deliverables | Revenue Milestone |
| --- | --- | --- | --- | --- |
| Phase 0 | 1-6 | Weeks 1-6 | Inventory MVP, role dashboards, stock, transfers, alerts, reports | First client at R5k-R8k/month |
| Phase 1A | 7-11 | Months 2-4 | Patient identity, POPIA vault, EMR, ICD-10, scheduling, queue | First EMR pilot |
| Phase 1B | 10-13 | Months 3-5 | HPCSA billing, invoices, Healthbridge claims, cash billing | Medical aid billing live |
| Phase 1C | 12-14 | Months 4-6 | eScript, dispense, Schedule 5/6, pharmacy stock | Pharmacy add-on |
| Phase 2A | 15-18 | Months 7-10 | PAYE, UIF, SDL, payslips, leave, EMP201 | Payroll add-on |
| Phase 2B | 19-20 | Months 9-11 | HR, contracts, performance, CPD | Full ops platform |
| Phase 2C | 20-21 | Months 10-11 | Revenue analytics, productivity, executive dashboard | 10+ clients |
| Phase 3A | 22-24 | Months 12-14 | Patient app, results, scripts, self-booking | Patient app add-on |
| Phase 3B | 25-26 | Months 14-16 | Telehealth and telemedicine billing | New billing category |
| Phase 3C | 22-24 | Months 13-15 | HL7 FHIR lab integrations | Lab integration complete |
| Phase 4A | 27-30 | Months 18-21 | Wards, theatre, inpatient billing, pre-auth | First hospital contract |
| Phase 4B | 31-33 | Months 20-22 | AI ICD-10, diagnosis prompts, note summaries | AI moat |
| Phase 4C | 31-32 | Months 21-23 | DHIS2, notifiable diseases, pharmacovigilance | Government reporting |
| Phase 4D | 33-34 | Months 22-24 | Public API, white-label, SSO, enterprise | R1M+ MRR target |

## External Dependency Gates

| Dependency | Start | Expected Duration | Fallback |
| --- | --- | --- | --- |
| Healthbridge / Mediswitch approval | Day 1 of Phase 1 | 6-10 weeks | CSV billing upload |
| POPIA legal review | Month 2 | 4-6 weeks | Block patient data go-live |
| SARS eFiling vendor approval | Month 4 | 8-12 weeks | EMP201 PDF manual upload |
| WhatsApp Business verification | Day 1 of Phase 3 | Provider-dependent | SMS fallback |

## Phase 0 Sprint Breakdown

### Sprint 1

- Project foundation.
- Keycloak integration.
- Role dashboards.
- PWA shell.
- Stock item catalogue.
- Initial GRN intake.

### Sprint 2

- Stock dispensing and usage.
- Site stock levels.
- Group and site dashboard metrics.
- Daily spend analytics.

### Sprint 3

- Low stock alerts.
- Expiry tracking.
- WhatsApp and email notification path.
- Transfer draft and dispatch.

### Sprint 4

- Transfer receive and close.
- Immutable transfer audit log.
- Stocktake reconciliation.
- Supplier directory.

### Sprint 5

- Purchase orders.
- Stock movement, spend, low stock, shrinkage, and expiry reports.
- PDF and CSV export.

### Sprint 6

- Bulk CSV import.
- PWA offline sync hardening.
- Load testing.
- Client onboarding.
- Go-live checklist.

## Risk Register

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Healthbridge approval delayed | High | Critical | Apply Day 1; build CSV fallback |
| POPIA legal review delayed | Medium | Critical | Engage lawyers at Phase 1 start |
| SARS vendor approval delayed | High | High | Apply Month 4; generate PDFs |
| Key developer leaves | Medium | High | Documentation, modular code, retention bonuses |
| PAYE calculation error | Low | Critical | Tax practitioner sign-off and regression tests |
| Scope creep | High | High | Published roadmap, CTO approval for exceptions |
| Stage 6 load-shedding | High | Medium | PWA offline mode, UPS checklist |
| Healthbridge SDK breaking change | Low | Medium | Isolated adapter, weekly sandbox tests |
| AWS `af-south-1` outage | Low | High | Multi-AZ, DR runbook, RTO under 4 hours |
| NHI policy disruption | Low | High | NDoH-compatible reporting and public sector tier |
