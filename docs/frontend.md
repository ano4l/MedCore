# Frontend UI Specification

This file defines the dashboard UI contract for MedCore. The product must follow the supplied reference image as closely as possible while using MedCore branding, modules, and PRD-aligned healthcare workflows.

## Production Dashboard Revision

The implemented dashboard now uses the reference image as a stylistic and interaction reference, but the actual MedCore product must read as an already-adopted clinic operations console rather than a demo website.

This section supersedes any older floating-shell language below:

- Use a full-page bleed app shell. No centered decorative outer card on desktop.
- Keep a fixed 280px-290px sidebar on desktop, with grouped navigation: Operations, Clinical Revenue, People, Digital Enterprise, and Admin.
- Preserve the black glossy active navigation pill and compact rounded cards from the reference.
- Keep the top bar crisp and utilitarian: page title, command search, keyboard hint, notifications.
- Put site/date/status controls inside the dashboard header, not the global top bar.
- Show data freshness and operational health: last sync, online/offline state, queued writes, integration status, audit stream.
- Include a compact live operations rail for high-signal operational indicators such as occupancy, queue wait, claims SLA, and stock risk.
- Use a compact role dashboard switcher for Group Owner, Site Manager, Doctor / GP, Pharmacist, Nurse / Sister, Receptionist, and Patient.
- Keep the KPI strip role-aware. Selecting a role changes KPI emphasis without changing the whole dashboard skeleton.
- Replace decorative "insight" areas with actionable operational surfaces: calendar, queues, detail panels, audit and status actions.
- Use a production calendar workbench: week grid, day/date selector, current-time line, appointment blocks, request approval, filters, schedule settings, and reschedule drop target.
- Use an Operations Queue side panel for reminders, busiest day, revenue, stock or compliance risks, plus selected appointment detail.
- Keep PRD module/phase status visible as a compact strip, not as a hero section.
- On mobile, the sidebar becomes a drawer and dense chip rows/calendar regions scroll inside their own containers.

Research-backed dashboard rules applied:

- Operational dashboards should answer the immediate workflow question and surface actions inside the normal work context.
- Consistent navigation labels reduce cognitive load.
- Data freshness matters for operational dashboards.
- Progressive detail works best: summary KPIs first, then queue/calendar, then detail.
- Color is for status and prioritization, not decoration.
- Healthcare dashboards must prioritize intuitive navigation, reliable data, historical context, accessibility, and compliance.

Research references:

- TechTarget dashboard design best practices: https://www.techtarget.com/searchbusinessanalytics/tip/Good-dashboard-design-8-tips-and-best-practices-for-BI-teams
- AHRQ primary care dashboard data visualization best practices: https://www.ahrq.gov/evidencenow/tools/dashboard-best-practice.html
- Toptal dashboard design best practices: https://www.toptal.com/designers/data-visualization/dashboard-design-best-practices/
- Healthcare dashboard UX best practices: https://www.aufaitux.com/blog/healthcare-dashboard-ui-ux-design-best-practices/

## Visual Target

The dashboard should look and feel like the reference image:

- A large rounded application shell sitting on a soft pale-blue background.
- A fixed left sidebar with a translucent frosted-white surface.
- A crisp white main content area.
- Thin light-gray dividers.
- Rounded cards with subtle shadows.
- Black active navigation pill with a glossy vertical gradient.
- Minimal line icons.
- Soft, clinical, high-trust spacing and typography.
- High density without feeling crowded.

The reference brand name `Medoria` becomes `MedCore`. The logo may use the same compact black rounded-square treatment, but with a MedCore-appropriate medical mark.

## Design Tokens

### Colors

```text
Page background:        #DCEAF7 or a very close pale sky blue
App surface:            #FFFFFF
Sidebar surface:        rgba(255, 255, 255, 0.78)
Sidebar divider:        #D8DDE3
Primary text:           #101114
Secondary text:         #7E828A
Muted text:             #A0A3AA
Card border:            #E8E9ED
Card background:        #FFFFFF
Card inner panel:       #F7F7F8
Active nav top:         #383838
Active nav bottom:      #050505
Success text:           #00A876
Success bg:             #E5FFF4
Warning text:           #D98A00
Warning bg:             #FFF3DC
Danger text:            #D71920
Danger bg:              #FFE9EA
```

Avoid purple gradients, beige themes, decorative blobs, and dark dashboard themes.

### Typography

- Use a rounded geometric sans font close to the reference, such as `Plus Jakarta Sans`, `Manrope`, or `Inter`.
- Base size: `14px`.
- Main section headings: `22px`, weight `600`.
- Card values: `32px-36px`, weight `700`.
- Sidebar brand: `28px-30px`, weight `600`.
- Navigation labels: `16px`, weight `500`.
- Letter spacing: `0`.

### Radius and Shadow

```text
App shell radius:       28px
Sidebar edge radius:    28px left side only
Card radius:            14px
Input radius:           14px
Button radius:          10px-14px
Status pill radius:     999px
Card shadow:            0 2px 10px rgba(16, 17, 20, 0.06)
App shadow:             0 20px 60px rgba(16, 17, 20, 0.08)
```

Although general product cards should usually stay near `8px`, this dashboard intentionally matches the reference image, which uses softer `12px-16px` rounding inside a large rounded shell.

## Layout

### Desktop Shell

```text
Viewport
  App shell: centered, max width near 1440px, min height near 900px
    Sidebar: 300px-320px fixed width
    Main: fills remaining width
```

The app shell should begin around `70px` from the top on very large screens, matching the floating reference composition. In the actual app, allow full-height layout for smaller laptops.

### Sidebar

The sidebar contains:

1. Brand row:
   - Black rounded-square logo, about `38px`.
   - `MedCore` wordmark.
   - Compact collapse/layout icon on the right.
2. Menu label.
3. Primary navigation.
4. Settings label.
5. Settings navigation.

Primary navigation for the full platform:

- Dashboard
- Role Dashboards
- Inventory
- Purchases
- Patients
- EMR / SOAP
- Appointments
- Billing & Claims
- Pharmacy
- Payroll
- HR & CPD
- Reports & Analytics
- Staff List
- Patient App
- Telehealth
- Labs & Imaging
- Hospital
- AI Assist

Settings navigation:

- Compliance
- Integrations
- Security
- General

Phase 0 inventory deployments may rename or adapt entries while preserving the exact visual structure:

- Dashboard
- Stock Items
- Stock Intake
- Transfers
- Stocktake
- Reports
- Purchases

The active item must be a black gradient pill with white text and white icon. Inactive items use black line icons and dark gray labels.

### Top Bar

The top bar contains:

- Page title on the left, for example `Dashboard`.
- Centered command search input: `Search or type command`.
- Keyboard hint segmented as `Ctrl` and `K`.
- Notification bell button on the right.

The search control must be a rounded bordered rectangle with icon, placeholder, and keyboard chip exactly like the reference.

### Dashboard Greeting

Below the top bar:

```text
Good Morning, <FirstName>!
```

Use dynamic day-part greeting. Keep the name bold.

For owner dashboards, the greeting can be followed by site context controls where needed, but do not crowd the first row.

## Dashboard Content

The reference image shows four top metric cards. MedCore should preserve this exact card rhythm and adapt data by role and phase.

### Phase 0 Owner Dashboard Cards

1. Total Stock Value
   - Example: `R128,450`
   - Subtext: `Across 5 sites`
   - Badge: `+12%`
2. Low Stock Alerts
   - Example: `24`
   - Subtext: `5 urgent | 2 expiring`
   - Warning and danger accents.
3. Spend This Month
   - Example: `R45,018`
   - Subtext: `Target Achieved`
   - Badge: `90%`
4. Pending Transfers
   - Example: `7`
   - Subtext: `R7,200 in transit`

### Phase 1+ Clinical Dashboard Cards

When clinical modules are enabled, the same card layout may show:

1. Total Patients
2. Appointments Today
3. Revenue This Month
4. Pending Claims or Pending Transfers

This preserves the supplied UI exactly while aligning the content with the current licensed phase.

## Main Dashboard Panels

### Calendar Appointment Panel

Match the reference panel:

- Header: `Calendar Appointment`.
- Month selector on the right, for example `October 2025` with chevron.
- Horizontal date selector with seven day buttons.
- Selected day is a black gradient pill.
- Left and right chevrons flank the date strip.
- Appointment list rows with:
  - Patient avatar.
  - Patient name.
  - Clinician name.
  - Time.
  - Status pill.
  - Three-dot actions menu.

Status pill styles:

- `Pending`: warning text on pale warning background.
- `Confirmed`: success text on pale success background.
- `Canceled`: danger text on pale danger background.

Phase 0 inventory equivalent:

- The same panel layout may become `Transfer Schedule` or `Stock Activity`.
- Rows show site avatar/icon, transfer reference, source/destination, expected delivery time, status, and actions.
- Preserve row shape, spacing, and status pill styles.

### Insights Box

Right column panel titled `Insights Box`.

Use stacked insight cards:

- Icon chip on left.
- Bold title.
- One short explanatory line.
- Thin border and rounded rectangle.

Clinical examples:

- `Follow-up reminders`
- `Busiest Day`
- `Revenue insight`

Phase 0 inventory examples:

- `Low stock follow-up`
- `Busiest stock day`
- `Spend insight`
- `Expiry risk`

### Patient List / Table Panel

Below the appointment panel, include a table section matching the reference:

- Header: `Patient List`.
- Subtitle: `Check our patients informations and update`.
- Table with compact uppercase headers.

For Phase 0, use:

- Header: `Stock Item List`.
- Subtitle: `Check stock information and update`.
- Columns: `ITEM ID`, `ITEM NAME`, `CATEGORY`, `ON HAND`, `REORDER`, `SITE`, `STATUS`.

For Phase 1+, use patient table columns:

- `PATIENT ID`
- `PATIENT NAME`
- `DATE OF BIRTH`
- `AGE`
- `CONTACT`
- `STATUS`

Keep the same typography, spacing, and column header style.

## Component Requirements

Use shadcn/ui primitives where practical:

- `Button`
- `Input`
- `Card`
- `DropdownMenu`
- `Table`
- `Avatar`
- `Badge`
- `Command`
- `Popover`

Use Lucide icons for:

- Dashboard: `Home`
- Patients: `Contact`
- Appointments: `CalendarDays`
- Billing: `ReceiptText`
- Reports: `ChartNoAxesCombined`
- Staff: `Users`
- Purchases: `CreditCard`
- Security: `Shield`
- Integrations: `Globe`
- General: `Settings`
- Search: `Search`
- Notifications: `Bell`
- More: `Ellipsis`

## Responsiveness

Desktop is the primary design target because staff dashboards are operational tools. Still support:

- Sidebar collapses to icons below `1180px`.
- Top search reduces width below `1024px`.
- Metric cards become a two-column grid below `1100px`.
- Right insights panel stacks below the calendar below `980px`.
- Mobile uses a bottom nav or drawer, but preserves the same visual language.

## Accessibility

- All icon-only controls require accessible labels and tooltips.
- Active nav item uses both visual style and `aria-current="page"`.
- Status pills must expose text labels, not color alone.
- Keyboard shortcut `Meta+K` or `Ctrl+K` opens command search.
- All cards and rows must have visible focus states.

## Implementation Notes

- Build the shell first: sidebar, topbar, dashboard grid.
- Keep dashboard data role-aware via permission utilities, not hardcoded role checks in components.
- Fetch dashboard data with TanStack Query.
- Use server-provided permissions to determine visible routes.
- Do not show disabled actions for unauthorized users. Hide unavailable routes entirely and rely on backend 403 as final enforcement.
- Use generated avatars or real staff/patient avatars only where consent and storage rules allow.

## Current Frontend Artifact

The active frontend work lives in `apps/web`.

- `apps/web/src` contains the intended Next.js 14 implementation source.
- `apps/web/static/index.html` is a dependency-free clickable prototype that mirrors the same dashboard and module interactions for immediate UI review.
- `apps/web/FRONTEND.md` documents implementation choices, researched best practices, accessibility rules, interaction behavior, and backend integration points.
- The current clickable prototype includes phase chips, feature requirement groups, module work queues, quick actions, audit actions, command search, notification panel, and responsive mobile sidebar behavior.
