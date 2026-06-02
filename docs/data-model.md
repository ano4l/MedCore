# Data Model

## Database Rules

- PostgreSQL 16 is the source of truth.
- All IDs are UUIDs.
- All regulated timestamps use `timestamptz`.
- Monetary values use `numeric`, never floating point.
- Soft delete where financial, clinical, or audit history must be retained.
- Append-only tables must be protected with database triggers.
- Patient records require row-level security once Phase 1 begins.

## Phase 0 Core Tables

### `stock_items`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `group_id` | `uuid` | FK to `groups.id` |
| `sku` | `varchar(50)` | Unique per group, indexed |
| `name` | `varchar(200)` | Display name |
| `category` | `varchar(100)` | PPE, antibiotics, IV fluids, etc. |
| `unit` | `varchar(30)` | units, boxes, ml, kg |
| `unit_cost` | `numeric(10,2)` | Standard valuation cost |
| `is_active` | `boolean` | Soft delete flag |
| `created_at` | `timestamptz` | Auto-set |
| `updated_at` | `timestamptz` | Auto-updated |

### `site_stock_levels`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `site_id` | `uuid` | FK to `sites.id`, indexed |
| `stock_item_id` | `uuid` | FK to `stock_items.id`, indexed |
| `qty_on_hand` | `integer` | Never negative |
| `reorder_level` | `integer` | Configurable per site and item |
| `updated_at` | `timestamptz` | Updated on every movement |

### `stock_movements`

Append-only financial audit record.

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `site_id` | `uuid` | FK to `sites.id` |
| `stock_item_id` | `uuid` | FK to `stock_items.id` |
| `movement_type` | `varchar(30)` | `INTAKE`, `DISPENSE`, `TRANSFER_OUT`, `TRANSFER_IN`, `ADJUSTMENT`, `STOCKTAKE` |
| `quantity` | `integer` | Positive for in, negative for out |
| `unit_cost` | `numeric(10,2)` | Cost at movement time |
| `total_value` | `numeric(12,2)` | `quantity * unit_cost` |
| `reference_id` | `uuid` | FK-like reference to GRN, transfer, or stocktake |
| `actor_id` | `uuid` | FK to `users.id` |
| `occurred_at` | `timestamptz` | Physical movement time |
| `notes` | `text` | Optional |

Trigger requirement: block all `UPDATE` and `DELETE` operations.

### `stock_transfers`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `transfer_ref` | `varchar(30)` | Example `TRF-2026-00847` |
| `from_site_id` | `uuid` | Source site |
| `to_site_id` | `uuid` | Destination site |
| `status` | `varchar(20)` | `DRAFT`, `DISPATCHED`, `RECEIVED`, `CLOSED` |
| `reason` | `varchar(200)` | Low stock, overstock, expiry risk, emergency |
| `priority` | `varchar(10)` | `URGENT`, `STANDARD` |
| `initiated_by` | `uuid` | User who created transfer |
| `confirmed_by` | `uuid` | Receiving manager |
| `dispatched_at` | `timestamptz` | Set at dispatch |
| `confirmed_at` | `timestamptz` | Set at receipt |
| `total_value` | `numeric(12,2)` | Sum of transfer lines |

## Phase 1 Core Tables

### `patients`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `group_id` | `uuid` | Tenant group |
| `sa_id_number` | `varchar(13)` | Validated with Luhn, unique where present |
| `passport_number` | `varchar(30)` | Alternative ID |
| `first_name` | `varchar(100)` |  |
| `last_name` | `varchar(100)` |  |
| `date_of_birth` | `date` | Derived from SA ID where possible |
| `gender` | `varchar(10)` | `MALE`, `FEMALE`, `OTHER` |
| `preferred_language` | `varchar(30)` | English, Afrikaans, Zulu, Xhosa, etc. |
| `medical_aid_scheme` | `varchar(100)` | Discovery, Medscheme, Gems, Bonitas, etc. |
| `medical_aid_number` | `varchar(50)` |  |
| `main_member_id` | `uuid` | FK to `patients.id` for dependants |
| `consent_status` | `varchar(20)` | `PENDING`, `SIGNED`, `REVOKED` |
| `consent_signed_at` | `timestamptz` |  |
| `created_at` | `timestamptz` |  |

### `consult_notes`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `patient_id` | `uuid` | FK to `patients.id` |
| `doctor_id` | `uuid` | FK to `users.id` |
| `site_id` | `uuid` | FK to `sites.id` |
| `appointment_id` | `uuid` | FK to `appointments.id` |
| `subjective` | `text` | SOAP S |
| `objective` | `text` | SOAP O |
| `assessment` | `text` | SOAP A |
| `plan` | `text` | SOAP P |
| `icd10_codes` | `text[]` | ICD-10 codes |
| `consult_date` | `date` |  |
| `status` | `varchar(20)` | `DRAFT`, `FINAL`, `AMENDED` |
| `finalized_at` | `timestamptz` | Set when final |
| `created_at` | `timestamptz` |  |

### `prescriptions`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `consult_note_id` | `uuid` | FK to `consult_notes.id` |
| `patient_id` | `uuid` | FK to `patients.id` |
| `prescriber_id` | `uuid` | Doctor |
| `pharmacy_id` | `uuid` | Target pharmacy site |
| `status` | `varchar(20)` | `ISSUED`, `SENT`, `DISPENSING`, `DISPENSED`, `CANCELLED` |
| `repeats_authorised` | `integer` | Zero means once-off |
| `repeats_dispensed` | `integer` | Incremented per dispense |
| `expiry_date` | `date` | Default six months |
| `is_scheduled` | `boolean` | True when any line is Schedule 5 or 6 |
| `created_at` | `timestamptz` |  |

## Payroll Tables

### `paye_tax_tables`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key |
| `tax_year` | `integer` | Example `2026` for 2025/26 |
| `bracket_from` | `numeric(15,2)` | Lower bound |
| `bracket_to` | `numeric(15,2)` | Null for highest bracket |
| `base_amount` | `numeric(15,2)` | Tax on lower bound |
| `marginal_rate` | `numeric(5,4)` | Example `0.2600` |
| `primary_rebate` | `numeric(10,2)` | Annual primary rebate |
| `effective_from` | `date` | Usually 1 March |

## Audit Tables

### `audit_events`

Capture every regulated read and write.

Required fields:

- `id`
- `actor_id`
- `role`
- `site_id`
- `group_id`
- `resource_type`
- `resource_id`
- `action`
- `ip_address`
- `user_agent`
- `occurred_at`
- `metadata`

Minimum retention is 5 years.
