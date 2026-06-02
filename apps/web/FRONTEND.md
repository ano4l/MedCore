# MedCore Frontend Implementation

This frontend work contains two deliverables:

- `src/`: Next.js 14 App Router source aligned to the PRD stack.
- `static/index.html`: dependency-free clickable prototype for immediate review when package installation is unavailable.

## Current Status

The UI is frontend-only and uses local mock data. It covers the PRD navigation surface and dashboard workflows without calling a backend yet.

Implemented interactions:

- Sidebar navigation for Dashboard, Patients, Appointments, Billing, Reports, Staff List, Purchases, Security, Integrations, and General.
- Expanded production-style navigation for all PRD feature families: Role Dashboards, Inventory, Purchases, Patients, EMR/SOAP, Appointments, Billing & Claims, Pharmacy, Payroll, HR & CPD, Reports & Analytics, Patient App, Telehealth, Labs & Imaging, Hospital, AI Assist, Compliance, Integrations, Security, and General.
- Clinical and Inventory dashboard modes.
- Role-specific dashboard shortcuts for Group Owner, Site Manager, Doctor, Pharmacist, Nurse, Receptionist, and Patient.
- Metric cards aligned to PRD Phase 0 and Phase 1+ dashboard needs.
- PRD phase dashboard cards for Inventory MVP, Clinical Ops, Billing, Pharmacy, Payroll/HR, Patient App, Hospital/AI, and Compliance.
- Full-page bleed production dashboard shell with grouped sidebar navigation.
- Live operations rail for occupancy, queue wait, claims SLA and stock risk.
- Operational status banner for PWA cache, queued writes, WhatsApp, Healthbridge and audit stream.
- Calendar workbench with week grid, current-time line, appointment blocks, date strip, approval/filter/schedule actions and reschedule target.
- Operations queue with actionable risk rows and selected appointment detail timeline.
- Patient and stock tables.
- Module pages with PRD-aligned workflow cards, phase chips, feature groups, live work queues, quick actions, and audit actions.
- Command palette via `Ctrl+K`.
- Notifications panel.
- Detail drawer / toast actions.
- Responsive sidebar behavior.
- Reduced-motion CSS fallback.

## Clickable PRD Coverage

The prototype covers the PRD as a frontend surface map:

| Area | Frontend Coverage |
| --- | --- |
| Phase 0 Inventory | First-class Inventory and Purchases pages, stock table, GRN, PO, transfer state machine, stocktake, CSV import, low-stock/expiry/shrinkage and offline sync |
| Phase 1A Clinical | Patients and EMR/SOAP pages, POPIA consent, SA ID/passport identity, medical aid verification, SOAP/vitals/allergy/ICD-10/referral/lab order surfaces |
| Phase 1B Billing | Billing & Claims page, HPCSA tariffs, invoice generation, Healthbridge/CSV fallback, remittance, co-payment, AR and rejection management |
| Phase 1C Pharmacy | First-class Pharmacy page with eScripts, dispense queue, interaction checks, repeat scripts, Schedule 5/6 logs, SAPC report and label workflows |
| Phase 2 Payroll/HR | Payroll and HR & CPD pages, PAYE, UIF, SDL, EMP201, IRP5/IT3(a), payslips, contracts, CPD, leave and approvals |
| Phase 2 Analytics | Reports & Analytics page, executive KPIs, doctor productivity, revenue, stock, expiry, shrinkage, regulatory and custom report surfaces |
| Phase 3 Patient App | Patient App and Telehealth pages, self-booking, lab release, repeat scripts, app payments, health export, consent and telemedicine billing |
| Phase 4 Hospital/AI/Gov | Hospital and AI Assist pages plus DHIS2, notifiable disease, PACS/DICOM, public API, white-label and POPIA dashboard surfaces |
| Security/Compliance | Security module covers RBAC, site isolation, audit, append-only logs, encryption and data residency as visible workflows |

The frontend is intentionally clickable at workflow level rather than complete CRUD implementation level because the backend does not exist yet. Every card/action has a UI destination or detail drawer so product, design and engineering can review navigation and workflow coverage.

## Interaction Map

- `Dashboard -> Clinical/Inventory`: swaps KPI and table content.
- `Dashboard -> Role buttons`: swaps role-specific KPI cards for each PRD role.
- `Dashboard -> PRD phase cards`: opens detail drawer for each phase/module dashboard point.
- `Dashboard -> Date strip`: selected day state changes.
- `Dashboard -> Metric/calendar/queue/table pills`: opens workflow detail drawer.
- `Sidebar -> Module`: opens a module-specific PRD surface with phase chips and feature groups.
- `Module -> Feature group tab`: swaps feature requirement cards.
- `Module -> Workflow card`: opens detail drawer.
- `Module -> Queue action`: simulates audit-safe command queueing.
- `Bell`: opens operational notification panel.
- `Ctrl+K`: opens command palette and allows module navigation.
- `Escape`: closes overlays.
- Mobile hamburger: opens the sidebar drawer.

## UI Alignment

The visual design follows `docs/frontend.md`:

- Full-page bleed production app shell.
- Light clinical-gray content canvas.
- Grouped fixed sidebar.
- Black glossy active nav pill.
- Rounded white cards with light borders and subtle shadows.
- Dense operational dashboard layout.
- Compact live operations rail, role switcher, KPI strip, PRD module strip, calendar workbench and operations queue.
- Minimal icon treatment with labels for operational speed.
- Clinical trust tone without dark, purple, or decorative-gradient styling.

This pass follows current dashboard UX guidance: keep operational dashboards workflow-centered, show data freshness, use consistent navigation, reveal detail progressively, and reserve color for status. Healthcare-specific guidance reinforces intuitive navigation, reliable data presentation, accessibility and compliance.

## Architecture Direction

Use Next.js App Router as the real app target. Per the official Next.js guidance, layouts and pages should stay Server Components by default, while browser interactivity such as `onClick`, local state, keyboard shortcuts, command search, and drawers should live inside Client Components.

Frontend packages planned from the PRD:

- React 18.
- Next.js 14.
- TypeScript.
- Tailwind CSS.
- shadcn/ui-style primitives.
- Lucide icons.
- TanStack Query once APIs exist.
- Zustand only for lightweight global UI state.

## Interaction and Motion Rules

Motion should be practical and restrained:

- Use short `150ms-220ms` transitions for hover lift, drawers, command palette, and card state.
- Use opacity and small translate transitions, not parallax or large physical motion.
- Respect `prefers-reduced-motion`.
- Keep operational actions fast; no animation should delay clinical or inventory workflows.
- Provide visible focus states for all clickable controls.

The current static prototype implements these rules in CSS. The Next source currently uses CSS/Tailwind transitions rather than a motion package because the package registry returned broken/unavailable transitive versions during installation.

## Accessibility Rules

- Use semantic buttons for clickable rows and actions.
- Icon-only controls require `aria-label`.
- Active navigation uses `aria-current="page"`.
- Dashboard mode buttons use `aria-pressed`.
- Dialog-like overlays use `role="dialog"` and accessible labels.
- Status pills include readable text; color is not the only signal.
- `Ctrl+K` opens command search and `Escape` closes overlays.

## Backend Integration Plan

Replace mock data with API adapters when the Spring Boot backend exists:

- `GET /api/v1/dashboard/group`
- `GET /api/v1/dashboard/site/{siteId}`
- `GET /api/v1/stock-items`
- `GET /api/v1/sites/{siteId}/stock-levels`
- `GET /api/v1/sites/{siteId}/movements`
- `GET /api/v1/transfers`
- Future endpoints for patients, appointments, billing, pharmacy, payroll, reports, and integrations.

Client-side authorization should only affect visibility. The backend must still return `403` for unauthorized requests.

## Research Sources

- [TechTarget dashboard design best practices](https://www.techtarget.com/searchbusinessanalytics/tip/Good-dashboard-design-8-tips-and-best-practices-for-BI-teams)
- [AHRQ primary care dashboard data visualization best practices](https://www.ahrq.gov/evidencenow/tools/dashboard-best-practice.html)
- [Toptal dashboard design best practices](https://www.toptal.com/designers/data-visualization/dashboard-design-best-practices/)
- [Healthcare dashboard UX best practices](https://www.aufaitux.com/blog/healthcare-dashboard-ui-ux-design-best-practices/)
- [Next.js Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Tailwind transition and reduced motion utilities](https://tailwindcss.com/docs/transition-property)
- [Motion accessibility and reduced motion guidance](https://motion.dev/docs/react-accessibility)
- [Motion `useReducedMotion`](https://motion.dev/docs/react-use-reduced-motion)
- [shadcn/ui components](https://ui.shadcn.com/docs/components)

## Running

Static prototype:

```powershell
start .\static\index.html
```

Next app, once dependencies install cleanly:

```powershell
npm install
npm run dev
```

The current environment had intermittent npm registry failures and unresolved transitive package versions. The static prototype is therefore the reliable review artifact for this checkpoint.
