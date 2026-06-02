# API Specification

## API Conventions

- Base path: `/api/v1`.
- Authentication: JWT bearer token issued by Keycloak.
- Authorization: Spring Security `@PreAuthorize` on every controller method.
- Site access: validate with `AuthService.assertSiteAccess(user, siteId)`.
- Content type: `application/json`.
- IDs: UUID.
- Dates: ISO 8601.
- Money: decimal strings or fixed precision JSON numbers backed by `BigDecimal`.
- Pagination: `page`, `size`, `sort`.
- Filtering: explicit query params, never ad hoc SQL fragments.
- Exports: use `Accept: text/csv` or `Accept: application/pdf` where supported.
- Offline writes: support `Idempotency-Key` for sync-safe commands.

## Error Shape

```json
{
  "code": "STOCK_LEVEL_NEGATIVE",
  "message": "Stock quantity cannot become negative.",
  "details": {
    "siteId": "uuid",
    "stockItemId": "uuid"
  },
  "timestamp": "2026-06-01T12:00:00Z",
  "traceId": "abc123"
}
```

## Required HTTP Statuses

| Status | Meaning |
| --- | --- |
| `200` | Successful read or command with response |
| `201` | Resource created |
| `204` | Successful command with no body |
| `400` | Invalid request |
| `401` | Missing or invalid token |
| `403` | Authenticated but unauthorized |
| `404` | Resource not found or not visible to user |
| `409` | Conflict, duplicate, or idempotency mismatch |
| `422` | Business rule or illegal state transition |
| `500` | Unexpected server error |

## Phase 0 Inventory Endpoints

### Stock Items

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| `GET` | `/api/v1/stock-items` | List group catalogue | OWNER, MANAGER |
| `POST` | `/api/v1/stock-items` | Create stock item | MANAGER |
| `GET` | `/api/v1/stock-items/{id}` | Get item and all site stock levels | OWNER, MANAGER |
| `PUT` | `/api/v1/stock-items/{id}` | Update item details | MANAGER |
| `PATCH` | `/api/v1/stock-items/{id}/reorder` | Update reorder threshold for a site | MANAGER |

### Stock Levels and Movements

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| `GET` | `/api/v1/sites/{siteId}/stock-levels` | Current on-hand levels for a site | OWNER, MANAGER |
| `GET` | `/api/v1/sites/{siteId}/stock-levels/low` | Items below reorder threshold | OWNER, MANAGER |
| `GET` | `/api/v1/sites/{siteId}/stock-levels/expiring` | Items expiring within N days | OWNER, MANAGER |
| `POST` | `/api/v1/sites/{siteId}/movements/intake` | Record GRN intake | MANAGER, PHARMACIST |
| `POST` | `/api/v1/sites/{siteId}/movements/dispense` | Record dispense or usage | MANAGER, PHARMACIST, NURSE |
| `POST` | `/api/v1/sites/{siteId}/movements/adjustment` | Manual stock adjustment with reason | MANAGER |
| `GET` | `/api/v1/sites/{siteId}/movements` | Filterable movement history | OWNER, MANAGER |

### Transfers

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| `POST` | `/api/v1/transfers` | Initiate transfer as DRAFT | MANAGER |
| `GET` | `/api/v1/transfers/{id}` | Transfer detail, line items, audit | OWNER, MANAGER |
| `POST` | `/api/v1/transfers/{id}/dispatch` | Deduct source stock and move to DISPATCHED | Source MANAGER |
| `POST` | `/api/v1/transfers/{id}/receive` | Add destination stock and compute variance | Destination MANAGER |
| `GET` | `/api/v1/transfers/{id}/audit` | Immutable transfer audit log | OWNER, MANAGER |
| `GET` | `/api/v1/transfers` | List transfers scoped by role | OWNER, MANAGER |

### Dashboard and Analytics

| Method | Endpoint | Description | Roles |
| --- | --- | --- | --- |
| `GET` | `/api/v1/dashboard/group` | All-site stock value, alerts, spend, transfers | OWNER |
| `GET` | `/api/v1/dashboard/site/{siteId}` | Single-site dashboard | OWNER, MANAGER |
| `GET` | `/api/v1/analytics/spend` | Spend by site, category, date range | OWNER, MANAGER |
| `GET` | `/api/v1/analytics/shrinkage` | Transfer variances and adjustment reasons | OWNER, MANAGER |
| `GET` | `/api/v1/reports/stock-movement` | Stock movement report | OWNER, MANAGER |
| `GET` | `/api/v1/reports/expiry` | Expiry report | OWNER, MANAGER |

## Transfer State Machine

| Transition | Stock Effect | Actor |
| --- | --- | --- |
| `DRAFT -> DISPATCHED` | Deduct source stock immediately | Source site MANAGER |
| `DISPATCHED -> RECEIVED` | Add received stock to destination and compute variance | Destination site MANAGER |
| `Variance detected` | Write variance to line item, notify owner, update shrinkage | System |
| `RECEIVED -> CLOSED` | Lock transfer and write audit event | System |

Illegal transitions return `422` with code `TRANSFER_STATE_INVALID`.

## Future API Areas

Create separate controller groups for:

- Patients and consent.
- Appointments and queues.
- SOAP notes and vitals.
- ICD-10 and tariff search.
- Billing, claims, remittance, and payments.
- eScripts and dispense.
- Payroll and EMP201.
- HR and staff records.
- Patient app.
- Hospital wards and theatre.
- AI suggestions.
- Compliance exports.
