# Product Specification

## Product Summary

MedCore SA is a unified healthcare management platform for South African multi-site medical groups. It combines inventory, EMR, pharmacy dispensing, medical aid billing, payroll, HR, analytics, patient engagement, hospital operations, and AI decision support into one role-based platform.

The go-to-market motion is land-and-expand:

1. Sell Phase 0 inventory first because it has no patient data risk.
2. Earn operational trust through stock visibility, transfers, alerts, and reports.
3. Expand into EMR, billing, pharmacy, payroll, patient app, hospital operations, and AI.

## Target Customers

- Multi-site GP and specialist practices.
- Pharmacies attached to medical groups.
- Private hospitals and hospital groups.
- Healthcare groups requiring South African regulatory compliance and data residency.

## Core Differentiators

- South Africa-native healthcare operations stack.
- Multi-site inventory, EMR, pharmacy, payroll, and billing in one system.
- POPIA-first data residency in AWS `af-south-1`.
- Integrations with Healthbridge, Mediswitch, SARS, SAPC reporting, WhatsApp Business, DHIS2, and South African payment gateways.
- Long-term anonymised clinical, billing, payroll, and operational analytics moat.

## Roles

All users authenticate through Keycloak. Authorization is enforced in Spring Boot and never only in the frontend.

| Role | Keycloak Role | Primary Function | Key Restriction |
| --- | --- | --- | --- |
| Group Owner | `ROLE_OWNER` | Group dashboard, all-site visibility, payroll approval, configuration | Clinical data read-only where applicable |
| Site Manager | `ROLE_MANAGER` | Site stock, scheduling, staff, payroll input | Assigned sites only |
| Doctor / GP | `ROLE_DOCTOR` | Patient records, SOAP notes, prescriptions, lab orders | Cannot view other staff payroll |
| Pharmacist | `ROLE_PHARMACIST` | Dispense eScripts, pharmacy stock, Schedule 5/6 log | Cannot read SOAP notes |
| Nurse / Sister | `ROLE_NURSE` | Vitals, triage, nursing notes, procedure log | Cannot prescribe |
| Receptionist | `ROLE_RECEPTIONIST` | Bookings, check-in, medical aid checks, co-payments | No clinical, payroll, or group financial access |
| Patient | `ROLE_PATIENT` | Own records, results, scripts, invoices, self-booking | Own records only |

## Phase Scope

### Phase 0: Inventory MVP

Objective: launch within 6 weeks and win first paying client at R5,000-R8,000 per site/month.

Must include:

- Multi-site stock catalogue.
- Role-based authentication.
- GRN stock intake.
- Dispense and usage recording.
- Group and site dashboards.
- Daily spend analytics.
- Low stock alerts via WhatsApp and email.
- Expiry tracking.
- Inter-site stock transfer state machine.
- Immutable transfer audit log.
- PWA offline mode for load-shedding resilience.

Should include:

- Stocktake reconciliation.
- Supplier directory.
- Purchase orders.
- PDF and CSV reports.
- Bulk CSV import.

### Phase 1: Clinical Foundation

Phase 1A: patient identity, POPIA consent vault, audit trails, SOAP notes, ICD-10, vitals, appointments, queues, diaries, labs, referrals, self-booking.

Phase 1B: HPCSA tariff engine, invoices, Healthbridge and Mediswitch claims, remittance processing, cash billing, rejection management, accounts receivable, co-payments.

Phase 1C: eScripts, pharmacy dispensing, drug interactions, Schedule 5/6 logs, repeat scripts, stock integration, SAPC reports, labels, drug catalogue.

External dependencies:

- Apply for Healthbridge / Mediswitch access on Day 1 of Phase 1.
- Start POPIA legal review in Month 2.
- Patient data go-live requires POPIA legal sign-off.

### Phase 2: Revenue Engine

Includes payroll, HR, and analytics:

- Employee profiles.
- PAYE engine with SARS tax tables.
- UIF, SDL, medical aid tax credits.
- Payslips, leave, overtime, locum payroll.
- Multi-entity payroll.
- EMP201 and IRP5 / IT3(a).
- HR contracts, performance, disciplinary, registration, CPD.
- Revenue, productivity, pharmacy, executive, and custom analytics.

External dependency: apply for SARS eFiling software vendor status in Month 4.

### Phase 3: Patient Engagement

Includes:

- React Native / Expo patient app.
- Self-booking.
- Lab results.
- Prescription alerts.
- Repeat script requests.
- Invoices and payments.
- Appointment reminders.
- Chronic monitoring.
- Health record download.
- Push notifications.
- Telehealth video consults.
- Telemedicine billing.
- HL7 FHIR lab integrations.

WhatsApp is the default patient communication channel.

### Phase 4: Hospital, AI, and Enterprise

Includes:

- Bed occupancy.
- Theatre scheduling.
- Inpatient billing.
- Medical aid pre-authorisation.
- Inpatient medication administration.
- Clinical handover notes.
- ICU observations.
- Discharge summaries.
- AI ICD-10 suggestions.
- Differential diagnosis prompts.
- Drug interaction intelligence.
- Note summarisation.
- DHIS2, notifiable disease, and pharmacovigilance reporting.
- Public API, developer portal, white-label, SSO, POPIA dashboard, data portability.

## Out of Scope Until Later Phases

- Patient records before POPIA sign-off.
- Medical aid claims before integration approval, except CSV fallback.
- Payroll go-live before certified tax practitioner review.
- AI model training using identifiable personal information.
- Cross-border data storage or replication without explicit consent and legal review.
