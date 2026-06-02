import {
  CalendarDays,
  ChartNoAxesCombined,
  Contact,
  CreditCard,
  Globe,
  Home,
  ReceiptText,
  Settings,
  Shield,
  Users
} from "lucide-react";
import type { Insight, MetricCard, ModuleSummary, NavItem, PrdDashboardCard, RoleDashboard, ScheduleItem, StockItem } from "@/types/dashboard";

export const navItems: NavItem[] = [
  { key: "dashboard", label: "Dashboard", icon: Home, section: "menu" },
  { key: "roleDashboards", label: "Role Dashboards", icon: Users, section: "menu" },
  { key: "inventory", label: "Inventory", icon: ChartNoAxesCombined, section: "menu" },
  { key: "purchases", label: "Purchases", icon: CreditCard, section: "menu" },
  { key: "patients", label: "Patients", icon: Contact, section: "menu" },
  { key: "emr", label: "EMR / SOAP", icon: Contact, section: "menu" },
  { key: "appointments", label: "Appointments", icon: CalendarDays, section: "menu" },
  { key: "billing", label: "Billing & Claims", icon: ReceiptText, section: "menu" },
  { key: "pharmacy", label: "Pharmacy", icon: CreditCard, section: "menu" },
  { key: "payroll", label: "Payroll", icon: ReceiptText, section: "menu" },
  { key: "hr", label: "HR & CPD", icon: Users, section: "menu" },
  { key: "reports", label: "Reports & Analytics", icon: ChartNoAxesCombined, section: "menu" },
  { key: "staff", label: "Staff List", icon: Users, section: "menu" },
  { key: "patientApp", label: "Patient App", icon: Contact, section: "menu" },
  { key: "telehealth", label: "Telehealth", icon: CalendarDays, section: "menu" },
  { key: "labs", label: "Labs & Imaging", icon: ChartNoAxesCombined, section: "menu" },
  { key: "hospital", label: "Hospital", icon: Home, section: "menu" },
  { key: "ai", label: "AI Assist", icon: Settings, section: "menu" },
  { key: "compliance", label: "Compliance", icon: Shield, section: "setting" },
  { key: "integrations", label: "Integrations", icon: Globe, section: "setting" },
  { key: "security", label: "Security", icon: Shield, section: "setting" },
  { key: "general", label: "General", icon: Settings, section: "setting" }
];

export const dashboardMetrics: MetricCard[] = [
  {
    label: "Total Patients",
    value: "128",
    helper: "Last Week",
    badge: "+12%",
    tone: "success",
    detail: "Patients"
  },
  {
    label: "Appointments Today",
    value: "24",
    helper: "5 pending | 2 cancelled",
    tone: "warning",
    detail: "Appointments"
  },
  {
    label: "Revenue This Month",
    value: "R45,018",
    helper: "Target Achieved",
    badge: "90%",
    tone: "success"
  },
  {
    label: "Pending Transfers",
    value: "7",
    helper: "R7,200 in transit",
    tone: "neutral",
    detail: "Requests"
  }
];

export const inventoryMetrics: MetricCard[] = [
  {
    label: "Total Stock Value",
    value: "R128,450",
    helper: "Across 5 sites",
    badge: "+12%",
    tone: "success"
  },
  {
    label: "Low Stock Alerts",
    value: "24",
    helper: "5 urgent | 2 expiring",
    tone: "warning",
    detail: "Alerts"
  },
  {
    label: "Spend This Month",
    value: "R45,018",
    helper: "Target Achieved",
    badge: "90%",
    tone: "success"
  },
  {
    label: "Pending Transfers",
    value: "7",
    helper: "R7,200 in transit",
    tone: "neutral",
    detail: "Transfers"
  }
];

export const schedule: ScheduleItem[] = [
  {
    id: "apt-1",
    patient: "Lila Maris",
    clinician: "Dr.Sarah Saraswati",
    time: "10:00 AM",
    status: "Pending",
    avatar: "LM",
    note: "Follow-up for blood pressure and repeat script"
  },
  {
    id: "apt-2",
    patient: "Ridan Syahputra",
    clinician: "Dr.Budok Baiq",
    time: "11:00 AM",
    status: "Confirmed",
    avatar: "RS",
    note: "New patient registration and eligibility check"
  },
  {
    id: "apt-3",
    patient: "Lara Amira",
    clinician: "Dr Budi Santoso",
    time: "01:30 AM",
    status: "Confirmed",
    avatar: "LA",
    note: "Lab result review before patient release"
  },
  {
    id: "apt-4",
    patient: "Ole Romeny",
    clinician: "Dr Tom Haye",
    time: "01:00 PM",
    status: "Canceled",
    avatar: "OR",
    note: "WhatsApp cancellation received"
  }
];

export const insights: Insight[] = [
  {
    title: "Follow-up reminders",
    copy: "3 patients pending follow-up visit confirmations",
    icon: "LR",
    tone: "warning"
  },
  {
    title: "Busiest Day",
    copy: "Tuesday is the busiest day scheduled today",
    icon: "BD",
    tone: "danger"
  },
  {
    title: "Revenue insight",
    copy: "+18% revenue increase vs site baseline",
    icon: "RI",
    tone: "success"
  },
  {
    title: "Stock risk",
    copy: "5 inventory items are near reorder threshold",
    icon: "SR",
    tone: "warning"
  }
];

export const stockItems: StockItem[] = [
  { id: "STK-1002", name: "Nitrile Gloves", category: "PPE", onHand: 128, reorder: 80, site: "Sandton", status: "Healthy" },
  { id: "STK-1044", name: "Amoxicillin 500mg", category: "Antibiotics", onHand: 18, reorder: 40, site: "Rosebank", status: "Low" },
  { id: "STK-1098", name: "IV Saline 1L", category: "IV Fluids", onHand: 64, reorder: 30, site: "Midrand", status: "Healthy" },
  { id: "STK-1120", name: "Schedule 6 Logbook", category: "Controlled", onHand: 7, reorder: 12, site: "Pharmacy", status: "Low" },
  { id: "STK-1187", name: "Rapid Glucose Strips", category: "Diagnostics", onHand: 26, reorder: 20, site: "Bryanston", status: "Expiring" }
];

export const roleDashboards: RoleDashboard[] = [
  {
    key: "owner",
    title: "Group Owner",
    description: "All sites, stock value, revenue, payroll approval and executive risk.",
    metrics: [
      { label: "Group Stock Value", value: "R128k", helper: "5 sites", badge: "+12%", tone: "success" },
      { label: "MRR Potential", value: "R240k", helper: "Active modules", tone: "neutral" },
      { label: "Payroll Approval", value: "1", helper: "Batch waiting", tone: "warning" },
      { label: "Risk Alerts", value: "7", helper: "Compliance and stock", tone: "danger" }
    ]
  },
  {
    key: "manager",
    title: "Site Manager",
    description: "Site stock, queue, staff, transfers, purchasing and payroll input.",
    metrics: [
      { label: "Site Stock Value", value: "R42k", helper: "Sandton", badge: "+8%", tone: "success" },
      { label: "Transfers", value: "4", helper: "2 urgent", tone: "warning" },
      { label: "Queue", value: "18", helper: "Patients today", tone: "neutral" },
      { label: "Staff Input", value: "3", helper: "Payroll items", tone: "danger" }
    ]
  },
  {
    key: "doctor",
    title: "Doctor / GP",
    description: "Diary, waiting patients, SOAP notes, ICD-10, scripts and lab results.",
    metrics: [
      { label: "Patients Waiting", value: "6", helper: "Next at 10:00", tone: "warning" },
      { label: "SOAP Drafts", value: "3", helper: "Autosave active", tone: "neutral" },
      { label: "Lab Reviews", value: "5", helper: "2 abnormal", tone: "danger" },
      { label: "Scripts Issued", value: "12", helper: "Today", tone: "success" }
    ]
  },
  {
    key: "pharmacist",
    title: "Pharmacist",
    description: "eScripts, dispense queue, pharmacy stock, interactions and Schedule 5/6 log.",
    metrics: [
      { label: "eScripts", value: "14", helper: "Awaiting dispense", tone: "warning" },
      { label: "Interactions", value: "2", helper: "Override needed", tone: "danger" },
      { label: "S5/6 Logs", value: "9", helper: "Today", tone: "success" },
      { label: "Low Stock", value: "5", helper: "Pharmacy items", tone: "warning" }
    ]
  },
  {
    key: "nurse",
    title: "Nurse / Sister",
    description: "Triage queue, vitals, observations, procedures and nursing notes.",
    metrics: [
      { label: "Triage Queue", value: "8", helper: "2 urgent", tone: "danger" },
      { label: "Vitals Captured", value: "21", helper: "Today", tone: "success" },
      { label: "Procedures", value: "5", helper: "Scheduled", tone: "neutral" },
      { label: "Abnormal Flags", value: "3", helper: "Doctor review", tone: "warning" }
    ]
  },
  {
    key: "receptionist",
    title: "Receptionist",
    description: "Bookings, check-in, medical aid verification and co-payment collection.",
    metrics: [
      { label: "Check-ins", value: "19", helper: "Today", tone: "success" },
      { label: "Aid Checks", value: "12", helper: "3 failed", tone: "warning" },
      { label: "Co-payments", value: "R3.8k", helper: "Collected", tone: "success" },
      { label: "No-show Risk", value: "6", helper: "Call list", tone: "danger" }
    ]
  },
  {
    key: "patient",
    title: "Patient",
    description: "Self-booking, results, scripts, invoices, repeat requests and record download.",
    metrics: [
      { label: "Appointments", value: "2", helper: "Upcoming", tone: "neutral" },
      { label: "Results Ready", value: "1", helper: "Doctor released", tone: "success" },
      { label: "Scripts", value: "3", helper: "1 repeat left", tone: "warning" },
      { label: "Balance", value: "R420", helper: "Co-payment", tone: "danger" }
    ]
  }
];

export const prdDashboardCards: PrdDashboardCard[] = [
  { phase: "Phase 0", title: "Inventory Ops", copy: "Stock value, low stock, expiry, transfers, GRNs, stocktake and offline sync.", tone: "success" },
  { phase: "Phase 1A", title: "Clinical Ops", copy: "Patients, consent, SOAP notes, vitals, ICD-10, scheduling and queues.", tone: "neutral" },
  { phase: "Phase 1B", title: "Billing Engine", copy: "HPCSA tariffs, invoices, claims, remittance, co-payments and AR.", tone: "warning" },
  { phase: "Phase 1C", title: "Pharmacy", copy: "eScripts, dispense, interactions, Schedule 5/6 and stock deduction.", tone: "success" },
  { phase: "Phase 2", title: "Payroll & HR", copy: "PAYE, UIF, SDL, EMP201, payslips, leave, CPD and contracts.", tone: "neutral" },
  { phase: "Phase 3", title: "Patient App", copy: "Self-booking, lab results, script alerts, payments and telehealth.", tone: "success" },
  { phase: "Phase 4", title: "Hospital & AI", copy: "Wards, theatre, inpatient billing, ICD-10 AI, DHIS2 and NDoH.", tone: "warning" },
  { phase: "All Phases", title: "Compliance", copy: "POPIA, SAPC, SARS, Healthbridge, audit logs and data residency.", tone: "danger" }
];

export const moduleSummaries: Record<string, ModuleSummary> = {
  patients: {
    title: "Patients",
    phase: ["Phase 1A", "POPIA gated", "Clinical foundation"],
    subtitle: "Universal patient identity, POPIA consent, demographics, medical aid status and clinical access controls.",
    stats: [
      { label: "Registered Patients", value: "12,482", helper: "Across all sites", badge: "+8%", tone: "success" },
      { label: "Consent Pending", value: "42", helper: "POPIA vault", tone: "warning" },
      { label: "Duplicate Flags", value: "9", helper: "SA ID matching", tone: "danger" }
    ],
    tasks: ["Register SA ID / passport patient", "Verify medical aid eligibility", "Capture POPIA consent", "Open SOAP clinical file", "Record vitals and allergies", "Download patient data export"],
    featureGroups: {
      Identity: [
        { title: "SA ID / passport master record", copy: "Luhn validation, duplicate detection and dependant linkage." },
        { title: "Demographics", copy: "Contact, next of kin, language, GP linkage and medical aid profile." },
        { title: "Consent vault", copy: "Signed data-use consent before clinical record creation." }
      ],
      Clinical: [
        { title: "SOAP notes", copy: "Autosave consult templates with final/amended state." },
        { title: "Vitals and observations", copy: "Out-of-range values are flagged before doctor review." },
        { title: "Allergy and medication history", copy: "Visible to doctor and pharmacist for safer prescribing." }
      ]
    },
    records: [
      { title: "Lila Maris", copy: "Consent signed and medical aid verified", tone: "success" },
      { title: "Ridan Syahputra", copy: "Duplicate check pending", tone: "warning" },
      { title: "Lara Amira", copy: "Lab release awaiting doctor", tone: "neutral" }
    ]
  },
  appointments: {
    title: "Appointments",
    phase: ["Phase 1A", "Phase 3 app", "WhatsApp-first"],
    subtitle: "Multi-site appointment scheduling, queues, triage urgency, doctor diaries and WhatsApp reminders.",
    stats: [
      { label: "Appointments Today", value: "24", helper: "5 pending", tone: "warning" },
      { label: "Average Wait", value: "14m", helper: "Front desk queue", tone: "success" },
      { label: "No-show Risk", value: "6", helper: "Reminder follow-up", tone: "danger" }
    ],
    tasks: ["Create appointment", "Move patient to triage", "Block doctor diary", "Send WhatsApp reminder", "Open virtual waiting room", "Cancel or reschedule by link"],
    featureGroups: {
      Scheduling: [
        { title: "Real-time slots", copy: "Prevent double-booking across practices and hospitals." },
        { title: "Doctor diary", copy: "Block scheduling, leave periods and locum substitution." },
        { title: "Self-booking", copy: "Patient sees live availability and receives confirmation." }
      ],
      Queue: [
        { title: "Check-in flow", copy: "Reception moves patient into waiting room queue." },
        { title: "Triage urgency", copy: "Nurse flags urgency and estimated wait time." },
        { title: "Waiting room display", copy: "Operational view for front desk and clinical staff." }
      ]
    },
    records: [
      { title: "10:00 Lila Maris", copy: "Pending follow-up visit", tone: "warning" },
      { title: "11:00 Ridan Syahputra", copy: "Confirmed new patient", tone: "success" },
      { title: "13:00 Ole Romeny", copy: "Cancelled via WhatsApp", tone: "danger" }
    ]
  },
  billing: {
    title: "Billing",
    phase: ["Phase 1B", "Healthbridge gated", "HPCSA tariff engine"],
    subtitle: "HPCSA tariffs, invoices, Healthbridge claims, remittances, co-payments and private billing.",
    stats: [
      { label: "Claims Submitted", value: "342", helper: "Month to date", tone: "success" },
      { label: "Rejected Claims", value: "18", helper: "Needs resubmission", tone: "danger" },
      { label: "Outstanding AR", value: "R82k", helper: "30/60/90 aging", tone: "warning" }
    ],
    tasks: ["Generate invoice", "Submit claim", "Parse remittance", "Collect co-payment", "Resubmit rejected claim", "Send monthly statement"],
    featureGroups: {
      Tariffs: [
        { title: "HPCSA tariff search", copy: "NHN/RPL codes linked to ICD-10." },
        { title: "Invoice auto-generation", copy: "Consult codes produce patient invoice PDF." },
        { title: "Telemedicine codes", copy: "Separate billing category for video consults." }
      ],
      Claims: [
        { title: "Healthbridge adapter", copy: "HL7 v2.x SDK integration with CSV fallback." },
        { title: "Remittance processing", copy: "Match payments and flag underpayments." },
        { title: "Rejection dashboard", copy: "Reason codes and one-click resubmission." }
      ]
    },
    records: [
      { title: "CLM-2026-0921", copy: "Discovery paid and reconciled", tone: "success" },
      { title: "CLM-2026-0928", copy: "Rejected due to ICD-10 mismatch", tone: "danger" },
      { title: "INV-2026-1180", copy: "Patient co-payment outstanding", tone: "warning" }
    ]
  },
  reports: {
    title: "Reports",
    phase: ["Phase 0-4", "Exports", "Executive analytics"],
    subtitle: "Stock movement, expiry, shrinkage, revenue, payroll, productivity and regulatory reporting.",
    stats: [
      { label: "Scheduled Reports", value: "16", helper: "This week", tone: "success" },
      { label: "Exports Ready", value: "8", helper: "PDF / CSV", tone: "neutral" },
      { label: "Compliance Alerts", value: "3", helper: "Review needed", tone: "warning" }
    ],
    tasks: ["Export stock movement", "Export expiry report", "Generate revenue dashboard", "Prepare SAPC audit", "View doctor productivity", "Build custom report"],
    featureGroups: {
      Inventory: [
        { title: "Stock movement", copy: "Filter by site, item, type and date." },
        { title: "Expiry and waste", copy: "30-day expiry warnings and waste report." },
        { title: "Shrinkage", copy: "Transfer variance and adjustment reasons." }
      ],
      Regulatory: [
        { title: "SAPC audit", copy: "Schedule 5/6 controlled substance report." },
        { title: "POPIA dashboard", copy: "Consent, access log, erasure and breach tracker." },
        { title: "DHIS2 reporting", copy: "Aggregate monthly government submissions." }
      ]
    },
    records: [
      { title: "Expiry report", copy: "5 items inside 30 days", tone: "warning" },
      { title: "SAPC Schedule 6", copy: "Ready for PDF export", tone: "success" },
      { title: "POPIA access log", copy: "18k events retained", tone: "neutral" }
    ]
  },
  staff: {
    title: "Staff List",
    phase: ["Phase 2A-2B", "Payroll", "HR"],
    subtitle: "Staff profiles, roles, site allocation, HPCSA registration, CPD, leave and payroll readiness.",
    stats: [
      { label: "Active Staff", value: "86", helper: "All sites", tone: "success" },
      { label: "CPD Alerts", value: "12", helper: "Renewal due", tone: "warning" },
      { label: "Leave Requests", value: "7", helper: "Manager approval", tone: "neutral" }
    ],
    tasks: ["Add employee", "Update site allocation", "Review CPD hours", "Approve leave request", "Run payroll preview", "Generate payslip"],
    featureGroups: {
      Payroll: [
        { title: "PAYE engine", copy: "SARS tax tables, rebates and medical aid credits." },
        { title: "UIF and SDL", copy: "Monthly statutory contributions." },
        { title: "EMP201 / IRP5", copy: "PDF fallback and API submission after approval." }
      ],
      HR: [
        { title: "Digital contracts", copy: "BCEA-compliant mandatory fields and renewal alerts." },
        { title: "Performance reviews", copy: "Ratings and comments linked to salary review." },
        { title: "Disciplinary records", copy: "CCMA-defensible audit trail." }
      ]
    },
    records: [
      { title: "Dr Sarah Saraswati", copy: "HPCSA renewal due in 22 days", tone: "warning" },
      { title: "Nomsa Mokoena", copy: "Leave request awaiting manager", tone: "neutral" },
      { title: "Payroll batch", copy: "Owner approval required", tone: "danger" }
    ]
  },
  purchases: {
    title: "Purchases",
    phase: ["Phase 0", "Inventory launch", "Trust builder"],
    subtitle: "Supplier directory, purchase orders, GRNs, daily spend and inventory intake controls.",
    stats: [
      { label: "Open POs", value: "21", helper: "5 partial", tone: "warning" },
      { label: "GRNs Today", value: "13", helper: "Stock received", tone: "success" },
      { label: "Supplier Lead", value: "3.4d", helper: "Average", tone: "neutral" }
    ],
    tasks: ["Create purchase order", "Capture GRN", "Dispatch stock transfer", "Receive transfer", "Run stocktake", "Import stock CSV"],
    featureGroups: {
      "Stock Intake": [
        { title: "GRN capture", copy: "Supplier, PO, batch, expiry, quantity and unit cost." },
        { title: "Purchase orders", copy: "Draft, sent, partial, delivered and cancelled states." },
        { title: "Supplier directory", copy: "Lead times tied to spend analytics." }
      ],
      Transfers: [
        { title: "State machine", copy: "DRAFT to DISPATCHED to RECEIVED to CLOSED." },
        { title: "Two-phase stock effect", copy: "Source deducted at dispatch, destination added at receipt." },
        { title: "Variance audit", copy: "Append-only transfer audit with owner alert." }
      ]
    },
    records: [
      { title: "PO-2026-044", copy: "Partial supplier lead 3 days", tone: "warning" },
      { title: "TRF-2026-00847", copy: "Variance detected and owner alerted", tone: "danger" },
      { title: "GRN-2026-1190", copy: "13 lines received into Sandton", tone: "success" }
    ]
  },
  security: {
    title: "Security",
    phase: ["All phases", "Keycloak", "POPIA"],
    subtitle: "Keycloak roles, site access, audit logs, row-level controls and incident readiness.",
    stats: [
      { label: "Roles Active", value: "7", helper: "RBAC matrix", tone: "success" },
      { label: "Audit Events", value: "18k", helper: "Last 24h", tone: "neutral" },
      { label: "Access Reviews", value: "4", helper: "Due this month", tone: "warning" }
    ],
    tasks: ["Review role access", "Inspect audit trail", "Revoke site access", "Export POPIA log", "Open breach incident", "Verify RLS policy"],
    featureGroups: {
      Auth: [
        { title: "PKCE login", copy: "Keycloak realm with short JWT and refresh token." },
        { title: "Role controls", copy: "Owner, manager, doctor, pharmacist, nurse, receptionist, patient." },
        { title: "Site access", copy: "Server-side site scope for every request." }
      ],
      Audit: [
        { title: "PHI access log", copy: "Every read/write with actor, IP and user-agent." },
        { title: "Append-only tables", copy: "Stock and transfer logs protected by DB triggers." },
        { title: "WORM archive", copy: "Long-term audit retention minimum 5 years." }
      ]
    },
    records: [
      { title: "ROLE_PHARMACIST", copy: "Cannot read SOAP notes", tone: "success" },
      { title: "Patient export request", copy: "Due inside POPIA window", tone: "warning" },
      { title: "Audit archive", copy: "Object lock active", tone: "success" }
    ]
  },
  integrations: {
    title: "Integrations",
    phase: ["Phase 0-4", "Adapters", "External approvals"],
    subtitle: "Healthbridge, SARS, WhatsApp, SMS, payments, lab FHIR and DHIS2 connection readiness.",
    stats: [
      { label: "Connected", value: "6", helper: "Adapters live", tone: "success" },
      { label: "Pending Approval", value: "3", helper: "External vendors", tone: "warning" },
      { label: "Failed Jobs", value: "2", helper: "Retry queue", tone: "danger" }
    ],
    tasks: ["Check WhatsApp templates", "Review Healthbridge status", "Test SMS fallback", "Rotate API keys", "Poll lab results", "Submit EMP201 PDF"],
    featureGroups: {
      "Patient Ops": [
        { title: "WhatsApp 360dialog", copy: "Primary alerts, reminders and script-ready messages." },
        { title: "SMSPortal fallback", copy: "Rural delivery after WhatsApp failure." },
        { title: "PayFast / Peach", copy: "Co-payments, EFT and card webhooks." }
      ],
      Clinical: [
        { title: "Healthbridge / Mediswitch", copy: "HL7 v2.x claims with certification gate." },
        { title: "Lancet / Ampath / PathCare", copy: "HL7 FHIR R4 lab result ingestion." },
        { title: "DHA verification", copy: "SA ID check during registration." }
      ]
    },
    records: [
      { title: "WhatsApp Business", copy: "Template review passed", tone: "success" },
      { title: "Healthbridge", copy: "Approval pending and CSV fallback ready", tone: "warning" },
      { title: "Lab FHIR queue", copy: "2 failed retries", tone: "danger" }
    ]
  },
  general: {
    title: "General",
    phase: ["Platform", "Phase control", "Multi-site"],
    subtitle: "Group configuration, site settings, modules, notification defaults and operational preferences.",
    stats: [
      { label: "Sites", value: "5", helper: "Configured", tone: "success" },
      { label: "Modules Enabled", value: "4", helper: "Phase 0-1", tone: "neutral" },
      { label: "Pending Setup", value: "6", helper: "Before go-live", tone: "warning" }
    ],
    tasks: ["Update site details", "Set reorder defaults", "Configure notification rules", "Manage modules", "Set phase gates", "Review go-live checklist"],
    featureGroups: {
      Sites: [
        { title: "Group and site setup", copy: "Owner roll-up with manager scoped site views." },
        { title: "Module toggles", copy: "Phase-aware enablement and hidden unauthorized actions." },
        { title: "Notification defaults", copy: "WhatsApp first, SMS fallback, email reports." }
      ],
      Operations: [
        { title: "Offline mode", copy: "Site cache and queued sync for load-shedding." },
        { title: "Go-live checklist", copy: "PM, CTO, compliance and client sign-off." },
        { title: "Backup status", copy: "Restore test and monitoring dashboard." }
      ]
    },
    records: [
      { title: "Sandton site", copy: "Offline cache configured", tone: "success" },
      { title: "Phase 1 gate", copy: "POPIA legal sign-off pending", tone: "warning" },
      { title: "ArgoCD deploy", copy: "Manual prod deploy disabled", tone: "success" }
    ]
  }
};

Object.assign(moduleSummaries, {
  roleDashboards: {
    title: "Role Dashboards",
    phase: ["All phases", "RBAC", "Access switching"],
    subtitle: "Dedicated dashboard entry points for owner, manager, doctor, pharmacist, nurse, receptionist, and patient roles.",
    stats: [
      { label: "Roles", value: "7", helper: "Owner to patient", tone: "success" },
      { label: "Site Scoped", value: "100%", helper: "Where applicable", tone: "success" },
      { label: "Hidden Actions", value: "On", helper: "No greyed controls", tone: "neutral" }
    ],
    tasks: ["Open Group Owner dashboard", "Open Site Manager dashboard", "Open Doctor dashboard", "Open Pharmacist dashboard", "Open Nurse dashboard", "Open Receptionist dashboard", "Open Patient dashboard"],
    featureGroups: {
      Staff: [
        { title: "Group Owner", copy: "All-site executive, stock, revenue and payroll approval view." },
        { title: "Site Manager", copy: "Single-site operations dashboard for stock, staff and queue." },
        { title: "Doctor / GP", copy: "Clinical diary, patient file, SOAP and prescription workspace." }
      ],
      Clinical: [
        { title: "Pharmacist", copy: "eScript dispense, stock and Schedule 5/6 controlled log." },
        { title: "Nurse / Sister", copy: "Triage, vitals, observations and nursing procedures." },
        { title: "Receptionist", copy: "Bookings, check-in, aid checks and co-payments." }
      ],
      Patient: [
        { title: "Patient portal", copy: "Own results, scripts, invoices, bookings and data export." },
        { title: "Strict isolation", copy: "Own records only, enforced by backend and DB policy." },
        { title: "Mobile-ready", copy: "Phase 3 React Native app shares this information architecture." }
      ]
    },
    records: [
      { title: "Owner", copy: "All-sites dashboard active", tone: "success" },
      { title: "Doctor", copy: "Clinical dashboard active", tone: "success" },
      { title: "Patient", copy: "Own-records dashboard active", tone: "success" }
    ]
  },
  inventory: {
    title: "Inventory",
    phase: ["Phase 0", "Stock operations", "No patient data"],
    subtitle: "Stock catalogue, levels, movements, alerts, expiry, transfers, stocktakes, reports and offline sync.",
    stats: [
      { label: "Stock Value", value: "R128k", helper: "Across 5 sites", badge: "+12%", tone: "success" },
      { label: "Low Stock", value: "24", helper: "5 urgent", tone: "warning" },
      { label: "Expiring", value: "7", helper: "Inside 30 days", tone: "danger" }
    ],
    tasks: ["Create stock item", "Record GRN intake", "Record dispense / usage", "Start inter-site transfer", "Run stocktake reconciliation", "Export stock report"],
    featureGroups: {
      Catalogue: [
        { title: "Stock item master", copy: "SKU, category, unit, unit cost and active state." },
        { title: "Site stock levels", copy: "On-hand quantity and reorder threshold per site." },
        { title: "CSV import", copy: "Bulk import existing stock data for client onboarding." }
      ],
      Movements: [
        { title: "GRN intake", copy: "Creates movement and updates level." },
        { title: "Dispense / usage", copy: "Auto-deducts stock and records movement type." },
        { title: "Adjustment", copy: "Manager-only reason-coded correction." }
      ],
      Alerts: [
        { title: "Low stock", copy: "WhatsApp and email within 60 seconds." },
        { title: "Expiry tracking", copy: "Batch expiry with 30-day warning." },
        { title: "Offline sync", copy: "Queue active-site writes through load-shedding." }
      ]
    },
    records: [
      { title: "STK-1044", copy: "Amoxicillin below reorder threshold", tone: "danger" },
      { title: "TRF-2026-00847", copy: "Transfer variance awaiting owner review", tone: "warning" },
      { title: "STK-1187", copy: "Rapid Glucose Strips near expiry", tone: "warning" }
    ]
  },
  emr: {
    title: "EMR / SOAP",
    phase: ["Phase 1A", "Clinical", "POPIA gated"],
    subtitle: "SOAP consult notes, ICD-10 coding, vitals, allergies, medication history, referrals and lab orders.",
    stats: [
      { label: "SOAP Drafts", value: "18", helper: "Autosave active", tone: "neutral" },
      { label: "ICD-10 Codes", value: "46", helper: "Used today", tone: "success" },
      { label: "Abnormal Vitals", value: "3", helper: "Doctor review", tone: "warning" }
    ],
    tasks: ["Open consult note", "Autosave SOAP draft", "Search ICD-10", "Create lab order", "Generate referral letter", "Finalize note"],
    featureGroups: {
      Consult: [
        { title: "SOAP templates", copy: "Specialty-specific subjective, objective, assessment and plan." },
        { title: "Autosave", copy: "Draft notes save every 30 seconds." },
        { title: "Final/amended state", copy: "Clinical note lifecycle visible in UI." }
      ],
      Safety: [
        { title: "Vitals flags", copy: "Out-of-range values highlighted." },
        { title: "Allergies", copy: "Visible during prescribing and dispensing." },
        { title: "Medication history", copy: "Active medicines and adverse reactions." }
      ]
    },
    records: [
      { title: "SOAP-1182", copy: "Draft awaiting finalization", tone: "warning" },
      { title: "ICD-10 J20", copy: "Linked to current consult", tone: "success" },
      { title: "Referral", copy: "Generated for cardiology review", tone: "neutral" }
    ]
  },
  pharmacy: {
    title: "Pharmacy",
    phase: ["Phase 1C", "SAPC", "Inventory-linked"],
    subtitle: "eScripts, dispense workflow, interaction checks, repeat scripts, Schedule 5/6 logs and labels.",
    stats: [
      { label: "eScripts", value: "14", helper: "Awaiting dispense", tone: "warning" },
      { label: "Interactions", value: "2", helper: "Override needed", tone: "danger" },
      { label: "S5/6 Logs", value: "9", helper: "Today", tone: "success" }
    ],
    tasks: ["Open eScript queue", "Check drug interaction", "Dispense prescription", "Log Schedule 5/6 item", "Print prescription label", "Record counselling note"],
    featureGroups: {
      eScript: [
        { title: "Doctor-issued script", copy: "Sent instantly to preferred pharmacy." },
        { title: "Dispense against script", copy: "Pharmacist confirms quantities and deducts stock." },
        { title: "Repeat scripts", copy: "Track repeats authorised and dispensed." }
      ],
      Compliance: [
        { title: "Schedule 5/6 log", copy: "Dispenser, patient, prescriber, quantity and date." },
        { title: "SAPC report", copy: "One-click controlled substance audit report." },
        { title: "Override reason", copy: "Interaction override requires recorded reason." }
      ]
    },
    records: [
      { title: "RX-2026-552", copy: "Interaction acknowledgement required", tone: "danger" },
      { title: "RX-2026-560", copy: "Ready to dispense", tone: "warning" },
      { title: "SAPC report", copy: "Schedule 6 export ready", tone: "success" }
    ]
  },
  payroll: {
    title: "Payroll",
    phase: ["Phase 2A", "SARS", "Tax sign-off"],
    subtitle: "PAYE, UIF, SDL, medical aid credits, payslips, EMP201, IRP5/IT3(a), approvals and bank exports.",
    stats: [
      { label: "Payroll Batch", value: "1", helper: "Owner approval", tone: "warning" },
      { label: "PAYE Tests", value: "7/7", helper: "Tax brackets", tone: "success" },
      { label: "EMP201", value: "Due 7th", helper: "Deadline watch", tone: "danger" }
    ],
    tasks: ["Run payroll preview", "Approve payroll", "Generate payslips", "Generate EMP201", "Export EFT batch", "Generate IRP5 / IT3(a)"],
    featureGroups: {
      Calculation: [
        { title: "PAYE engine", copy: "Versioned SARS tables and primary rebate." },
        { title: "UIF / SDL", copy: "Monthly contributions and statutory totals." },
        { title: "Medical aid credits", copy: "Monthly MTC deduction from PAYE." }
      ],
      Outputs: [
        { title: "Payslip PDF", copy: "YTD totals and email/WhatsApp delivery." },
        { title: "EMP201", copy: "PDF fallback and SARS API later." },
        { title: "Bank EFT file", copy: "SA bank payroll disbursement file." }
      ]
    },
    records: [
      { title: "June payroll", copy: "Owner approval required", tone: "warning" },
      { title: "Tax practitioner", copy: "Sign-off required before go-live", tone: "danger" },
      { title: "Payslips", copy: "Preview generated for 86 staff", tone: "success" }
    ]
  },
  hr: {
    title: "HR & CPD",
    phase: ["Phase 2B", "BCEA", "HPCSA"],
    subtitle: "Contracts, leave, performance reviews, disciplinary records, practitioner renewals, training and CPD.",
    stats: [
      { label: "Contracts", value: "14", helper: "Renewal alerts", tone: "warning" },
      { label: "CPD Alerts", value: "12", helper: "HPCSA renewals", tone: "warning" },
      { label: "Leave Requests", value: "7", helper: "Pending", tone: "neutral" }
    ],
    tasks: ["Upload staff contract", "Approve leave", "Record performance review", "Log disciplinary record", "Track HPCSA renewal", "Add CPD hours"],
    featureGroups: {
      Contracts: [
        { title: "Digital contracts", copy: "BCEA fields and renewal reminders." },
        { title: "Leave balances", copy: "Annual, sick and family responsibility leave." },
        { title: "Overtime rules", copy: "45-hour threshold and approval workflow." }
      ],
      Practitioners: [
        { title: "HPCSA register", copy: "Registration numbers and renewal dates." },
        { title: "CPD log", copy: "Hours tracked against requirements." },
        { title: "Training", copy: "Courses and compliance evidence." }
      ]
    },
    records: [
      { title: "HPCSA renewals", copy: "12 practitioners need review", tone: "warning" },
      { title: "Leave queue", copy: "7 requests awaiting manager", tone: "neutral" },
      { title: "Contracts", copy: "3 expiring in 30 days", tone: "danger" }
    ]
  },
  patientApp: {
    title: "Patient App",
    phase: ["Phase 3A", "React Native", "Patient-owned"],
    subtitle: "Self-booking, lab results, prescription alerts, repeat requests, invoices, co-payments and health export.",
    stats: [
      { label: "Self-bookings", value: "31%", helper: "Of appointments", tone: "success" },
      { label: "Results Released", value: "18", helper: "This week", tone: "success" },
      { label: "Repeat Requests", value: "9", helper: "Doctor approval", tone: "warning" }
    ],
    tasks: ["Preview patient home", "Self-book appointment", "Release lab result", "Request repeat script", "Pay co-payment", "Download health summary"],
    featureGroups: {
      Access: [
        { title: "Own results", copy: "Doctor-released results appear in app." },
        { title: "Invoices", copy: "Outstanding balances and statements." },
        { title: "Health export", copy: "POPIA right-to-access summary." }
      ],
      Engagement: [
        { title: "Self-booking", copy: "Live availability and WhatsApp confirmation." },
        { title: "Repeat requests", copy: "Doctor approves or declines digitally." },
        { title: "Chronic monitoring", copy: "BP, glucose and weight submitted from home." }
      ]
    },
    records: [
      { title: "Repeat request", copy: "Lila Maris awaiting approval", tone: "warning" },
      { title: "Lab result", copy: "Released to patient app", tone: "success" },
      { title: "Co-payment", copy: "R420 pending", tone: "danger" }
    ]
  },
  telehealth: {
    title: "Telehealth",
    phase: ["Phase 3B", "Video", "HPCSA billing"],
    subtitle: "Video consultations, pre-call consent, virtual waiting room, telemedicine billing and eScripts during calls.",
    stats: [
      { label: "Video Consults", value: "12", helper: "Today", tone: "success" },
      { label: "Consent Pending", value: "2", helper: "Before call", tone: "warning" },
      { label: "Telehealth Revenue", value: "R9.4k", helper: "Month", tone: "success" }
    ],
    tasks: ["Open virtual waiting room", "Start video consult", "Capture pre-call consent", "Issue eScript during call", "Bill telemedicine code", "Review telehealth analytics"],
    featureGroups: {
      Visit: [
        { title: "Video consult", copy: "Doctor sees patient record during call." },
        { title: "Virtual waiting room", copy: "Patient waits until doctor is ready." },
        { title: "Consent recording", copy: "Must be accepted before call starts." }
      ],
      Billing: [
        { title: "Telemedicine tariff", copy: "Separate HPCSA telemedicine codes." },
        { title: "Consent evidence", copy: "Stored in consent vault." },
        { title: "Analytics", copy: "Volume, duration and billing per consult." }
      ]
    },
    records: [
      { title: "Room 4", copy: "Patient waiting for Dr Tom Haye", tone: "warning" },
      { title: "Consent", copy: "2 sessions need acceptance", tone: "danger" },
      { title: "Claim", copy: "Telemedicine code ready", tone: "success" }
    ]
  },
  labs: {
    title: "Labs & Imaging",
    phase: ["Phase 3C", "FHIR R4", "Results release"],
    subtitle: "Lancet, Ampath, PathCare, abnormal flags, doctor release workflow, lab order tracking and PACS links.",
    stats: [
      { label: "Results Inbox", value: "22", helper: "5 abnormal", tone: "warning" },
      { label: "Critical Values", value: "1", helper: "Page doctor", tone: "danger" },
      { label: "Released", value: "18", helper: "To patient app", tone: "success" }
    ],
    tasks: ["Create lab order", "Review result", "Release to patient", "Flag abnormal result", "Open PACS link", "Track specimen status"],
    featureGroups: {
      Results: [
        { title: "FHIR R4 ingest", copy: "Lancet, Ampath and PathCare result feeds." },
        { title: "Abnormal flags", copy: "OBX critical values surfaced to doctor." },
        { title: "Release workflow", copy: "Doctor reviews before patient sees result." }
      ],
      Imaging: [
        { title: "Radiology report", copy: "Auto-file report to patient record." },
        { title: "DICOM reference", copy: "Store image link for viewer integration." },
        { title: "PACS optional", copy: "Hospital-specific vendor integration." }
      ]
    },
    records: [
      { title: "LAB-2026-901", copy: "Critical potassium result", tone: "danger" },
      { title: "LAB-2026-894", copy: "Ready for patient release", tone: "warning" },
      { title: "PACS ref", copy: "Chest X-ray linked", tone: "success" }
    ]
  },
  hospital: {
    title: "Hospital",
    phase: ["Phase 4A", "Wards", "Theatre"],
    subtitle: "Bed occupancy, theatre scheduling, inpatient billing, pre-authorisation, medication administration and discharge.",
    stats: [
      { label: "Bed Occupancy", value: "82%", helper: "Live ward map", tone: "warning" },
      { label: "Theatre Slots", value: "6", helper: "Today", tone: "neutral" },
      { label: "Pre-auth Pending", value: "4", helper: "Medical aid", tone: "danger" }
    ],
    tasks: ["Open bed map", "Assign patient to bed", "Book theatre", "Request pre-authorisation", "Record bedside medication", "Generate discharge summary"],
    featureGroups: {
      Wards: [
        { title: "Bed occupancy", copy: "Real-time bed map and patient-to-bed assignment." },
        { title: "Clinical handover", copy: "Shift notes and overnight summary." },
        { title: "ICU observations", copy: "Fluid balance and critical care logs." }
      ],
      Theatre: [
        { title: "Theatre scheduling", copy: "No double-booking at API layer." },
        { title: "Equipment allocation", copy: "Surgeon, anaesthetist and resources." },
        { title: "Pre-authorisation", copy: "Track elective procedure approval." }
      ]
    },
    records: [
      { title: "Ward A", copy: "2 beds available", tone: "warning" },
      { title: "Theatre 2", copy: "Double-book prevented", tone: "success" },
      { title: "Pre-auth", copy: "4 approvals pending", tone: "danger" }
    ]
  },
  ai: {
    title: "AI Assist",
    phase: ["Phase 4B", "Advisory", "Anonymised data"],
    subtitle: "ICD-10 suggestions, differential diagnosis prompts, note summaries, interaction intelligence and risk scoring.",
    stats: [
      { label: "ICD-10 Accuracy", value: "85%", helper: "Target test set", tone: "success" },
      { label: "Risk Flags", value: "12", helper: "Chronic recall", tone: "warning" },
      { label: "Fraud Alerts", value: "2", helper: "Billing outliers", tone: "danger" }
    ],
    tasks: ["Suggest ICD-10", "Generate note summary", "Show differential prompts", "Review drug interaction insight", "Run chronic risk score", "Inspect billing anomaly"],
    featureGroups: {
      Clinical: [
        { title: "ICD-10 auto-suggest", copy: "Doctor confirms suggested codes." },
        { title: "Differential prompts", copy: "Top possibilities from vitals and complaint." },
        { title: "Consult summaries", copy: "Long history summarized pre-consult." }
      ],
      Safety: [
        { title: "Drug interaction engine", copy: "SA-specific unusual combinations." },
        { title: "Chronic risk score", copy: "Proactive recall for deterioration risk." },
        { title: "Clinician authority", copy: "AI suggestions are advisory only." }
      ]
    },
    records: [
      { title: "SOAP-1182", copy: "ICD-10 suggestion ready", tone: "success" },
      { title: "Risk cohort", copy: "12 chronic patients flagged", tone: "warning" },
      { title: "Billing anomaly", copy: "2 claims need review", tone: "danger" }
    ]
  },
  compliance: {
    title: "Compliance",
    phase: ["All phases", "Non-negotiable", "SA regulated"],
    subtitle: "POPIA, HPCSA, Healthbridge, SAPC, Medicines Act, BCEA, SARS, UIF, NDoH, PAIA and audit retention.",
    stats: [
      { label: "POPIA Requests", value: "3", helper: "Within 30 days", tone: "warning" },
      { label: "Audit Retention", value: "5 yrs", helper: "Object lock", tone: "success" },
      { label: "Regulatory Gates", value: "4", helper: "Before go-live", tone: "danger" }
    ],
    tasks: ["Open POPIA dashboard", "Review consent register", "Export PAIA request", "Generate SAPC report", "Check SARS deadlines", "Create breach incident"],
    featureGroups: {
      Privacy: [
        { title: "POPIA dashboard", copy: "Consent, access/correct/delete and breach log." },
        { title: "PAIA manual", copy: "Public access and request workflow." },
        { title: "Data residency", copy: "SA-only hosting and no uncontrolled replication." }
      ],
      Regulated: [
        { title: "HPCSA tariffs", copy: "Annual tariff update and ICD-10 linkage." },
        { title: "SAPC controlled log", copy: "Schedule 5/6 audit report on demand." },
        { title: "NDoH reporting", copy: "Notifiable disease notification within 24h." }
      ]
    },
    records: [
      { title: "POPIA legal", copy: "Phase 1 gate pending", tone: "danger" },
      { title: "SAPC report", copy: "Schedule 6 export ready", tone: "success" },
      { title: "EMP201", copy: "Deadline watch active", tone: "warning" }
    ]
  }
});
