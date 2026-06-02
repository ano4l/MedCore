# Security and Compliance

## Non-Negotiable Rules

- Never rely on the frontend for authorization.
- Every controller method must use `@PreAuthorize`.
- Every site-scoped request must validate site access server-side.
- Patient data must stay in South Africa.
- PHI must not be stored in Redis.
- Secrets must not be stored in source code or plain environment files.
- Audit logs must be retained for at least 5 years.
- Append-only logs must be enforced at database level.

## Authentication Flow

1. User logs in through the React app.
2. The app uses Keycloak PKCE OAuth2 flow.
3. Keycloak returns a 15-minute JWT access token and 8-hour refresh token.
4. The frontend sends `Authorization: Bearer <token>` on every request.
5. Spring Security validates JWT signature against Keycloak JWKS.
6. Controller annotations validate role.
7. `AuthService.assertSiteAccess` validates site scope.
8. PostgreSQL row-level security adds a second protection layer for patient records.

## Authorization Pattern

```java
@PreAuthorize("hasAnyRole('ROLE_OWNER', 'ROLE_MANAGER')")
@GetMapping("/api/v1/sites/{siteId}/stock-levels")
public ResponseEntity<StockLevelResponse> getStockLevels(
    @PathVariable UUID siteId,
    @AuthenticationPrincipal MedcoreUserDetails user
) {
    authService.assertSiteAccess(user, siteId);
    return ResponseEntity.ok(stockService.getLevels(siteId));
}
```

## Data Security

- Use AES-256 encryption at rest.
- Use TLS 1.3 for all external traffic.
- Use mTLS between internal Kubernetes services.
- Store secrets in AWS Secrets Manager or Vault.
- Encrypt MinIO object storage at rest.
- Use signed URLs for time-limited document access.
- Force SSL for database connections.
- Validate HikariCP connections on borrow.

## POPIA Obligations

Developer obligations:

- South African data residency.
- Consent vault.
- Data processing register.
- PAIA manual link.
- Right to access, correct, delete, and export APIs.
- Row-level security for patient records.
- Complete audit trail for PHI access.
- Breach incident logging.

Phase 1 patient data go-live is blocked until POPIA legal sign-off is complete.

## HPCSA Billing

- Tariff codes must match approved NHN / RPL schedules.
- ICD-10 v5 linkage is mandatory.
- Tariff schedule updates happen annually in April.
- Telemedicine billing must use appropriate HPCSA telemedicine codes.

## Healthbridge / Mediswitch

- Claims use HL7 v2.x via approved SDK.
- Vendor certification is required before live medical aid billing.
- Build CSV fallback for manual upload while waiting for approval.
- Integration tests against sandbox must run weekly.

## SAPC and Medicines Act

- Schedule 5 and 6 dispensing requires a per-dispense log.
- Required log fields include dispenser, patient, prescriber, quantity, date, and drug.
- Pharmacist confirmation is required before dispense.
- SAPC audit report must be available as one-click PDF export.
- Adverse drug reactions must support pharmacovigilance reporting in later phases.

## SARS, UIF, BCEA

- EMP201 is due by the 7th of the following month.
- IRP5 / IT3(a) is due by end of February.
- SARS tax tables update each March.
- UIF is 1% employee plus 1% employer.
- Leave accrual must follow BCEA.
- Payroll go-live requires certified South African tax practitioner sign-off.

## NDoH and DHIS2

Phase 4 must support:

- Monthly aggregate DHIS2 reporting.
- Notifiable disease notification within 24 hours.
- Pharmacovigilance reporting.

## Audit Requirements

Audit these events:

- Every patient record read and write.
- Stock movements.
- Transfer status changes.
- Payroll approval and payroll run.
- Claims submission and remittance reconciliation.
- Prescription issue and dispense.
- Login and failed login.
- Permission and role changes.

Audit records must include actor, role, timestamp, IP, user agent, action, resource, and metadata.
