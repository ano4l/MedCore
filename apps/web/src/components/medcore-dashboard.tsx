"use client";

import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Command,
  Download,
  Ellipsis,
  Filter,
  Inbox,
  LayoutPanelLeft,
  Menu,
  PackageCheck,
  Phone,
  Plus,
  Search,
  SearchX,
  Stethoscope,
  TestTube2,
  Truck,
  WifiOff,
  Wrench,
  X
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  dashboardMetrics,
  insights,
  inventoryMetrics,
  moduleSummaries,
  navItems,
  prdDashboardCards,
  roleDashboards,
  schedule,
  stockItems
} from "@/lib/mock-data";
import { cn, greetingFor } from "@/lib/utils";
import type { MetricCard, ModuleKey, RoleDashboard, ScheduleItem, StatusTone, StockItem } from "@/types/dashboard";

const days = ["01", "02", "03", "04", "05", "06", "07"];

const toneClass: Record<StatusTone, string> = {
  success: "bg-success-bg text-success-text",
  warning: "bg-warning-bg text-warning-text",
  danger: "bg-danger-bg text-danger-text",
  neutral: "bg-zinc-100 text-zinc-700"
};

const statusTone: Record<ScheduleItem["status"], StatusTone> = {
  Pending: "warning",
  Confirmed: "success",
  Canceled: "danger"
};

type WorkspaceRow = {
  id: string;
  cells: string[];
  status: string;
  tone: StatusTone;
};

type WorkspaceContent = {
  eyebrow: string;
  primaryAction: string;
  secondaryAction: string;
  searchPlaceholder: string;
  filters: string[];
  tableTitle: string;
  tableDescription: string;
  columns: string[];
  rows: WorkspaceRow[];
  queueTitle: string;
  controlsTitle: string;
  controls: string[];
};

const workspaceContent: Partial<Record<ModuleKey, WorkspaceContent>> = {
  roleDashboards: {
    eyebrow: "Access control",
    primaryAction: "Assign role",
    secondaryAction: "Export access matrix",
    searchPlaceholder: "Search roles, sites, permissions...",
    filters: ["All roles", "Clinical", "Operations", "Patient access"],
    tableTitle: "Role access matrix",
    tableDescription: "Operational entry points and data boundaries for every signed-in profile.",
    columns: ["Role", "Default workspace", "Scope", "Restricted data"],
    rows: [
      { id: "ROLE_OWNER", cells: ["Group Owner", "Executive operations", "All sites", "Clinical note editing"], status: "Active", tone: "success" },
      { id: "ROLE_DOCTOR", cells: ["Doctor / GP", "Clinical diary", "Assigned patients", "Payroll"], status: "Active", tone: "success" },
      { id: "ROLE_RECEPTIONIST", cells: ["Receptionist", "Front desk", "Assigned sites", "Clinical notes"], status: "Active", tone: "success" }
    ],
    queueTitle: "Access reviews",
    controlsTitle: "Role controls",
    controls: ["Keycloak groups synced", "Hidden actions by role", "Backend 403 enforced", "Quarterly access review"]
  },
  inventory: {
    eyebrow: "Stock control",
    primaryAction: "Create stock item",
    secondaryAction: "Export stock CSV",
    searchPlaceholder: "Search SKU, medicine, batch, site...",
    filters: ["All sites", "Low stock", "Expiring", "Transfer risk"],
    tableTitle: "Stock register",
    tableDescription: "Live site balances with reorder thresholds, expiry flags and transfer exposure.",
    columns: ["Item", "Category", "On hand", "Site"],
    rows: stockItems.map((item) => ({
      id: item.id,
      cells: [item.name, item.category, `${item.onHand} units`, item.site],
      status: item.status,
      tone: item.status === "Healthy" ? "success" : item.status === "Low" ? "danger" : "warning"
    })),
    queueTitle: "Inventory exceptions",
    controlsTitle: "Stock controls",
    controls: ["Offline writes queued", "Two-step transfers", "Expiry batch tracking", "Manager adjustments only"]
  },
  purchases: {
    eyebrow: "Procurement",
    primaryAction: "Create purchase order",
    secondaryAction: "Supplier statement",
    searchPlaceholder: "Search PO, supplier, GRN...",
    filters: ["Open POs", "Partial GRNs", "Supplier delays", "Ready to receive"],
    tableTitle: "Purchase order register",
    tableDescription: "Supplier orders, GRNs and intake controls connected to inventory levels.",
    columns: ["Document", "Supplier", "Value", "Owner"],
    rows: [
      { id: "PO-2026-174", cells: ["PO-2026-174", "Dis-Chem Wholesale", "R18,420", "Sandton"], status: "Partial GRN", tone: "warning" },
      { id: "GRN-2026-883", cells: ["GRN-2026-883", "Adcock Ingram", "R7,860", "Rosebank"], status: "Received", tone: "success" },
      { id: "PO-2026-181", cells: ["PO-2026-181", "MedSupply SA", "R11,240", "Midrand"], status: "Approval", tone: "neutral" }
    ],
    queueTitle: "Procurement queue",
    controlsTitle: "Intake controls",
    controls: ["PO state tracked", "GRN updates stock", "Supplier lead times", "Variance review required"]
  },
  patients: {
    eyebrow: "Patient administration",
    primaryAction: "Register patient",
    secondaryAction: "Export patient list",
    searchPlaceholder: "Search patient, SA ID, medical aid...",
    filters: ["All patients", "Consent pending", "Aid failed", "Duplicate risk"],
    tableTitle: "Patient master index",
    tableDescription: "Identity, consent and eligibility view before clinical file access.",
    columns: ["Patient", "Identifier", "Medical aid", "Last activity"],
    rows: [
      { id: "PAT-1000", cells: ["Lila Maris", "820614****088", "Discovery verified", "BP follow-up"], status: "Consent signed", tone: "success" },
      { id: "PAT-1001", cells: ["Ridan Syahputra", "Passport captured", "Private", "New registration"], status: "Duplicate check", tone: "warning" },
      { id: "PAT-1002", cells: ["Lara Amira", "910228****082", "Bonitas verified", "Lab release"], status: "Doctor review", tone: "neutral" }
    ],
    queueTitle: "Patient admin queue",
    controlsTitle: "Patient controls",
    controls: ["Consent before records", "SA ID duplicate scan", "Own-record export", "Audit every access"]
  },
  emr: {
    eyebrow: "Clinical record",
    primaryAction: "Open consult",
    secondaryAction: "Print referral",
    searchPlaceholder: "Search SOAP, ICD-10, referral...",
    filters: ["Draft notes", "Abnormal vitals", "Lab orders", "Referrals"],
    tableTitle: "Clinical worklist",
    tableDescription: "Doctor-facing consult notes, coding, orders and finalisation status.",
    columns: ["Record", "Patient", "Clinical item", "Clinician"],
    rows: [
      { id: "SOAP-1182", cells: ["SOAP-1182", "Lila Maris", "Hypertension review", "Dr Sarah"], status: "Draft", tone: "warning" },
      { id: "ICD-J20", cells: ["ICD-10 J20", "Ridan Syahputra", "Acute bronchitis", "Dr Budok"], status: "Linked", tone: "success" },
      { id: "REF-440", cells: ["REF-440", "Lara Amira", "Cardiology referral", "Dr Budi"], status: "Ready", tone: "neutral" }
    ],
    queueTitle: "Clinical queue",
    controlsTitle: "Clinical safeguards",
    controls: ["Autosave active", "Final/amended states", "Allergy banner", "ICD-10 required for billing"]
  },
  appointments: {
    eyebrow: "Front desk",
    primaryAction: "Create booking",
    secondaryAction: "Send reminders",
    searchPlaceholder: "Search patient, doctor, room...",
    filters: ["Today", "Pending", "Arrived", "No-show risk"],
    tableTitle: "Appointment list",
    tableDescription: "Clinic diary, arrival status and queue flow across practitioners.",
    columns: ["Patient", "Clinician", "Time", "Reason"],
    rows: schedule.map((item) => ({
      id: item.id,
      cells: [item.patient, item.clinician, item.time, item.note],
      status: item.status,
      tone: statusTone[item.status]
    })),
    queueTitle: "Queue actions",
    controlsTitle: "Scheduling controls",
    controls: ["No double-booking", "WhatsApp reminders", "Triage priority", "Self-booking windows"]
  },
  billing: {
    eyebrow: "Revenue cycle",
    primaryAction: "Create invoice",
    secondaryAction: "Export remittance",
    searchPlaceholder: "Search claim, invoice, patient, scheme...",
    filters: ["Rejected", "Ready to submit", "Paid", "AR aging"],
    tableTitle: "Claims register",
    tableDescription: "Medical aid claims, private invoices, co-payments and remittance follow-up.",
    columns: ["Claim", "Scheme", "Amount", "Reason"],
    rows: [
      { id: "CLM-2026-0921", cells: ["CLM-2026-0921", "Discovery", "R1,240", "Paid and reconciled"], status: "Paid", tone: "success" },
      { id: "CLM-2026-0928", cells: ["CLM-2026-0928", "Momentum", "R860", "ICD-10 mismatch"], status: "Rejected", tone: "danger" },
      { id: "INV-2026-1180", cells: ["INV-2026-1180", "Private", "R420", "Patient co-payment"], status: "Outstanding", tone: "warning" }
    ],
    queueTitle: "Revenue exceptions",
    controlsTitle: "Billing controls",
    controls: ["HPCSA tariff lookup", "ICD-10 validation", "CSV fallback ready", "Remittance matching"]
  },
  pharmacy: {
    eyebrow: "Dispensing",
    primaryAction: "Open dispense queue",
    secondaryAction: "SAPC export",
    searchPlaceholder: "Search script, patient, medicine...",
    filters: ["Awaiting dispense", "Interactions", "S5/6", "Repeats"],
    tableTitle: "Prescription queue",
    tableDescription: "eScripts, interaction checks, dispensing state and controlled medicine logs.",
    columns: ["Script", "Patient", "Medicine", "Prescriber"],
    rows: [
      { id: "RX-2026-552", cells: ["RX-2026-552", "Lila Maris", "Warfarin + NSAID", "Dr Sarah"], status: "Interaction", tone: "danger" },
      { id: "RX-2026-560", cells: ["RX-2026-560", "Ole Romeny", "Amoxicillin 500mg", "Dr Tom"], status: "Ready", tone: "warning" },
      { id: "S6-LOG-91", cells: ["S6-LOG-91", "Controlled register", "Schedule 6", "Pharmacist"], status: "Logged", tone: "success" }
    ],
    queueTitle: "Pharmacy queue",
    controlsTitle: "Pharmacy controls",
    controls: ["Interaction override reason", "Stock deducted on dispense", "Label printing", "Schedule register"]
  },
  payroll: {
    eyebrow: "Payroll operations",
    primaryAction: "Run payroll preview",
    secondaryAction: "Export EFT",
    searchPlaceholder: "Search employee, batch, payslip...",
    filters: ["Current batch", "Exceptions", "Approved", "SARS deadlines"],
    tableTitle: "Payroll batch",
    tableDescription: "Staff pay, statutory deductions, approvals and payroll outputs.",
    columns: ["Employee", "Role", "Gross pay", "Exception"],
    rows: [
      { id: "EMP-044", cells: ["Nomsa Mokoena", "Nurse", "R28,400", "Leave adjustment"], status: "Review", tone: "warning" },
      { id: "EMP-012", cells: ["Dr Sarah Saraswati", "Doctor", "R86,000", "Locum hours"], status: "Approved", tone: "success" },
      { id: "EMP201", cells: ["June EMP201", "SARS", "R96,280", "Due 7th"], status: "Deadline", tone: "danger" }
    ],
    queueTitle: "Payroll approvals",
    controlsTitle: "Payroll controls",
    controls: ["PAYE versioned tables", "UIF and SDL calculated", "Owner approval", "Tax practitioner sign-off"]
  },
  hr: {
    eyebrow: "People operations",
    primaryAction: "Add staff member",
    secondaryAction: "Export CPD",
    searchPlaceholder: "Search staff, CPD, contract...",
    filters: ["Renewals", "Leave", "CPD", "Contracts"],
    tableTitle: "Staff compliance register",
    tableDescription: "Practitioner credentials, leave, contracts, training and CPD status.",
    columns: ["Staff", "Role", "Site", "Next action"],
    rows: [
      { id: "HPCSA-224", cells: ["Dr Sarah Saraswati", "Doctor", "Sandton", "HPCSA renewal"], status: "Due", tone: "warning" },
      { id: "LV-908", cells: ["Nomsa Mokoena", "Nurse", "Rosebank", "Annual leave"], status: "Manager review", tone: "neutral" },
      { id: "CON-311", cells: ["Ridan Khan", "Reception", "Midrand", "Contract renewal"], status: "30 days", tone: "danger" }
    ],
    queueTitle: "People queue",
    controlsTitle: "HR controls",
    controls: ["BCEA contract fields", "Leave balances", "CPD evidence", "Disciplinary audit trail"]
  },
  reports: {
    eyebrow: "Analytics",
    primaryAction: "Build report",
    secondaryAction: "Schedule export",
    searchPlaceholder: "Search report, site, metric...",
    filters: ["Scheduled", "Ready", "Compliance", "Executive"],
    tableTitle: "Report catalogue",
    tableDescription: "Operational, revenue, compliance and executive reports ready for action.",
    columns: ["Report", "Audience", "Cadence", "Format"],
    rows: [
      { id: "RPT-STOCK", cells: ["Stock movement", "Site managers", "Daily", "CSV/PDF"], status: "Ready", tone: "success" },
      { id: "RPT-SAPC", cells: ["Schedule 6 audit", "Pharmacist", "Monthly", "PDF"], status: "Ready", tone: "success" },
      { id: "RPT-POPIA", cells: ["Access log", "Compliance", "On request", "CSV"], status: "Review", tone: "warning" }
    ],
    queueTitle: "Report queue",
    controlsTitle: "Analytics controls",
    controls: ["Site filters", "Immutable exports", "Scheduled delivery", "Custom report builder"]
  },
  staff: {
    eyebrow: "Staff directory",
    primaryAction: "Invite staff",
    secondaryAction: "Export roster",
    searchPlaceholder: "Search staff, role, site...",
    filters: ["Active", "Clinical", "Admin", "Credential alerts"],
    tableTitle: "Staff list",
    tableDescription: "Current workforce, assigned sites, roles and credential readiness.",
    columns: ["Staff", "Role", "Site", "Credential"],
    rows: [
      { id: "STF-001", cells: ["Dr Sarah Saraswati", "Doctor", "Sandton", "HPCSA verified"], status: "Active", tone: "success" },
      { id: "STF-018", cells: ["Nomsa Mokoena", "Nurse", "Rosebank", "CPD due"], status: "Review", tone: "warning" },
      { id: "STF-031", cells: ["Amina Jacobs", "Receptionist", "Midrand", "Access current"], status: "Active", tone: "success" }
    ],
    queueTitle: "Staff actions",
    controlsTitle: "Directory controls",
    controls: ["Site allocation", "Role membership", "Credential expiry", "Payroll readiness"]
  },
  patientApp: {
    eyebrow: "Patient engagement",
    primaryAction: "Release result",
    secondaryAction: "Push message",
    searchPlaceholder: "Search patient app event...",
    filters: ["Results", "Repeats", "Payments", "Bookings"],
    tableTitle: "Patient app activity",
    tableDescription: "Self-service activity that still requires clinical or admin oversight.",
    columns: ["Item", "Patient", "Channel", "Owner"],
    rows: [
      { id: "APP-441", cells: ["Repeat script", "Lila Maris", "Mobile app", "Doctor"], status: "Approval", tone: "warning" },
      { id: "APP-445", cells: ["Lab result", "Lara Amira", "App + WhatsApp", "Doctor"], status: "Released", tone: "success" },
      { id: "PAY-118", cells: ["Co-payment", "Patient account", "PayFast", "Reception"], status: "Outstanding", tone: "danger" }
    ],
    queueTitle: "Patient requests",
    controlsTitle: "Patient app controls",
    controls: ["Own-record isolation", "Doctor release gate", "WhatsApp fallback", "POPIA download"]
  },
  telehealth: {
    eyebrow: "Virtual care",
    primaryAction: "Start consult",
    secondaryAction: "Review recordings",
    searchPlaceholder: "Search video room, consent, claim...",
    filters: ["Waiting", "Consent pending", "In call", "Ready to bill"],
    tableTitle: "Telehealth sessions",
    tableDescription: "Virtual waiting rooms, consent, clinical continuity and billing readiness.",
    columns: ["Session", "Patient", "Clinician", "Billing"],
    rows: [
      { id: "VC-204", cells: ["Room 4", "Ole Romeny", "Dr Tom", "Telemedicine code"], status: "Waiting", tone: "warning" },
      { id: "VC-205", cells: ["Room 5", "Lila Maris", "Dr Sarah", "Consent missing"], status: "Blocked", tone: "danger" },
      { id: "VC-198", cells: ["Completed", "Lara Amira", "Dr Budi", "Claim ready"], status: "Ready", tone: "success" }
    ],
    queueTitle: "Virtual queue",
    controlsTitle: "Telehealth controls",
    controls: ["Pre-call consent", "Clinical record side panel", "eScript in call", "Billing code attached"]
  },
  labs: {
    eyebrow: "Diagnostics",
    primaryAction: "Create lab order",
    secondaryAction: "Release results",
    searchPlaceholder: "Search lab, imaging, result...",
    filters: ["Critical", "Abnormal", "Ready release", "PACS"],
    tableTitle: "Results inbox",
    tableDescription: "FHIR lab results and imaging reports awaiting doctor action.",
    columns: ["Result", "Patient", "Provider", "Finding"],
    rows: [
      { id: "LAB-2026-901", cells: ["Potassium", "Lara Amira", "Ampath", "Critical high"], status: "Critical", tone: "danger" },
      { id: "LAB-2026-894", cells: ["FBC", "Lila Maris", "Lancet", "Abnormal"], status: "Review", tone: "warning" },
      { id: "IMG-2026-221", cells: ["Chest X-ray", "Ridan Syahputra", "Radiology", "PACS linked"], status: "Filed", tone: "success" }
    ],
    queueTitle: "Diagnostic queue",
    controlsTitle: "Lab controls",
    controls: ["Critical value page", "Doctor release gate", "FHIR R4 mapping", "PACS link stored"]
  },
  hospital: {
    eyebrow: "Hospital operations",
    primaryAction: "Assign bed",
    secondaryAction: "Theatre schedule",
    searchPlaceholder: "Search ward, bed, theatre, pre-auth...",
    filters: ["Beds", "Theatre", "Pre-auth", "Discharge"],
    tableTitle: "Ward and theatre board",
    tableDescription: "Inpatient operational state across beds, theatre and authorisations.",
    columns: ["Area", "Patient", "Resource", "Owner"],
    rows: [
      { id: "BED-A12", cells: ["Ward A", "M. Dlamini", "Bed A12", "Nurse station"], status: "Occupied", tone: "warning" },
      { id: "TH-2", cells: ["Theatre 2", "Elective list", "Anaesthetist pending", "Theatre manager"], status: "Planning", tone: "neutral" },
      { id: "AUTH-44", cells: ["Pre-auth", "Procedure claim", "Medical aid", "Billing"], status: "Pending", tone: "danger" }
    ],
    queueTitle: "Hospital queue",
    controlsTitle: "Hospital controls",
    controls: ["Bed map", "Medication admin record", "Pre-auth tracking", "Discharge summary"]
  },
  ai: {
    eyebrow: "Decision support",
    primaryAction: "Review suggestions",
    secondaryAction: "Model audit log",
    searchPlaceholder: "Search ICD-10, summary, risk...",
    filters: ["ICD-10", "Risk", "Summaries", "Billing anomalies"],
    tableTitle: "AI review queue",
    tableDescription: "Advisory suggestions that require clinician or billing-team confirmation.",
    columns: ["Signal", "Context", "Confidence", "Owner"],
    rows: [
      { id: "AI-ICD-1182", cells: ["ICD-10 suggestion", "SOAP-1182", "85%", "Doctor"], status: "Review", tone: "warning" },
      { id: "AI-RISK-44", cells: ["Chronic risk", "12-patient cohort", "High", "Care team"], status: "Recall", tone: "danger" },
      { id: "AI-BILL-09", cells: ["Billing anomaly", "2 claims", "Medium", "Revenue"], status: "Audit", tone: "neutral" }
    ],
    queueTitle: "AI queue",
    controlsTitle: "AI controls",
    controls: ["Advisory only", "Clinician confirmation", "No identifiable training", "Suggestion audit trail"]
  },
  compliance: {
    eyebrow: "Governance",
    primaryAction: "Open incident",
    secondaryAction: "Export audit log",
    searchPlaceholder: "Search POPIA, SAPC, SARS, audit...",
    filters: ["POPIA", "SAPC", "SARS", "Breach"],
    tableTitle: "Compliance register",
    tableDescription: "Regulatory obligations, deadlines and evidence packs across the platform.",
    columns: ["Obligation", "Regulator", "Due", "Owner"],
    rows: [
      { id: "POPIA-01", cells: ["Legal sign-off", "Information regulator", "Before patient go-live", "Compliance"], status: "Gate", tone: "danger" },
      { id: "SAPC-06", cells: ["Schedule 6 report", "SAPC", "Month end", "Pharmacist"], status: "Ready", tone: "success" },
      { id: "SARS-201", cells: ["EMP201", "SARS", "7th monthly", "Payroll"], status: "Watching", tone: "warning" }
    ],
    queueTitle: "Compliance work",
    controlsTitle: "Governance controls",
    controls: ["Object-lock audit logs", "Data residency", "Breach workflow", "PAIA export"]
  },
  security: {
    eyebrow: "Security operations",
    primaryAction: "Review access",
    secondaryAction: "Export sessions",
    searchPlaceholder: "Search user, session, permission...",
    filters: ["Privileged", "Failed login", "MFA", "Stale access"],
    tableTitle: "Security events",
    tableDescription: "Identity, sessions, access reviews and high-risk permission changes.",
    columns: ["Event", "User", "Source", "Control"],
    rows: [
      { id: "SEC-901", cells: ["MFA challenge", "owner@medcore", "Sandton", "Passed"], status: "Verified", tone: "success" },
      { id: "SEC-902", cells: ["Failed login", "unknown", "External", "Rate limited"], status: "Blocked", tone: "danger" },
      { id: "SEC-903", cells: ["Role change", "Amina Jacobs", "Reception", "Manager approval"], status: "Review", tone: "warning" }
    ],
    queueTitle: "Security queue",
    controlsTitle: "Security controls",
    controls: ["Keycloak sync", "MFA required", "Least privilege", "Session audit"]
  },
  integrations: {
    eyebrow: "Connected systems",
    primaryAction: "Retry failed jobs",
    secondaryAction: "Export job log",
    searchPlaceholder: "Search integration, job, endpoint...",
    filters: ["Failed", "Queued", "Healthy", "Certification"],
    tableTitle: "Integration jobs",
    tableDescription: "Operational status for clinical, billing, messaging and reporting connectors.",
    columns: ["Connector", "Payload", "Last run", "Owner"],
    rows: [
      { id: "INT-WA", cells: ["WhatsApp Business", "Reminder receipts", "28s ago", "Comms"], status: "Healthy", tone: "success" },
      { id: "INT-HB", cells: ["Healthbridge", "Claim batch", "Certification gate", "Billing"], status: "Pending", tone: "warning" },
      { id: "INT-FHIR", cells: ["FHIR labs", "2 result retries", "5m ago", "Diagnostics"], status: "Retry", tone: "danger" }
    ],
    queueTitle: "Integration queue",
    controlsTitle: "Connector controls",
    controls: ["Retry policy", "Dead-letter queue", "SMS fallback", "Certification gates"]
  },
  general: {
    eyebrow: "Practice settings",
    primaryAction: "Save settings",
    secondaryAction: "Export configuration",
    searchPlaceholder: "Search site, module, notification...",
    filters: ["Sites", "Modules", "Notifications", "Offline"],
    tableTitle: "Configuration register",
    tableDescription: "Site defaults, module enablement and go-live controls for the group.",
    columns: ["Setting", "Scope", "Current value", "Owner"],
    rows: [
      { id: "CFG-SITE", cells: ["Default site", "Group", "Sandton", "Owner"], status: "Active", tone: "success" },
      { id: "CFG-REORDER", cells: ["Reorder policy", "Inventory", "Site thresholds", "Manager"], status: "Active", tone: "success" },
      { id: "CFG-GATE", cells: ["Patient data gate", "Clinical", "Legal sign-off required", "Compliance"], status: "Locked", tone: "warning" }
    ],
    queueTitle: "Configuration queue",
    controlsTitle: "Settings controls",
    controls: ["Module gates", "Notification rules", "Offline cache", "Backup checks"]
  }
};

export function MedCoreDashboard() {
  const [activeModule, setActiveModule] = useState<ModuleKey>("dashboard");
  const [selectedDay, setSelectedDay] = useState("03");
  const [mode, setMode] = useState<"clinical" | "inventory">("clinical");
  const [selectedRole, setSelectedRole] = useState<RoleDashboard | undefined>(roleDashboards[0]);
  const [commandOpen, setCommandOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [detail, setDetail] = useState<string | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isCommand = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isCommand) {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }

      if (event.key === "Escape") {
        setCommandOpen(false);
        setNotificationsOpen(false);
        setDetail(null);
        setMobileNavOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => window.clearTimeout(timer);
  }, [activeModule]);

  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    return () => {
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);

  const metrics = selectedRole?.metrics ?? (mode === "clinical" ? dashboardMetrics : inventoryMetrics);
  const title = activeModule === "dashboard" ? "Dashboard" : navItems.find((item) => item.key === activeModule)?.label ?? "Dashboard";

  return (
    <div className="flex h-dvh min-h-screen w-full overflow-hidden bg-canvas text-ink">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>

      <Sidebar
        activeModule={activeModule}
        onNavigate={(key) => {
          setActiveModule(key);
          setMobileNavOpen(false);
          setLoading(true);
        }}
        mobileOpen={mobileNavOpen}
      />

      <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-canvas" id="main-content">
        <TopBar
          title={title}
          onCommand={() => setCommandOpen(true)}
          onNotify={() => setNotificationsOpen((open) => !open)}
          onMenu={() => setMobileNavOpen(true)}
        />

        {!online ? <OfflineBanner /> : null}

        <div className="scroll-area min-h-0 min-w-0 max-w-full flex-1 overflow-y-auto overflow-x-hidden px-4 py-4 sm:px-6 lg:px-4">
          {loading ? (
            <LoadingState />
          ) : activeModule === "dashboard" ? (
            <section className="min-w-0 max-w-full animate-fade-up space-y-5 overflow-x-hidden">
              <DashboardHeader
                mode={mode}
                setMode={(nextMode) => {
                  setMode(nextMode);
                  setSelectedRole(undefined);
                }}
              />
              <LiveOpsRail onDetail={setDetail} />
              <RoleSwitcher selectedKey={selectedRole?.key} onSelect={setSelectedRole} />
              <RolePanel role={selectedRole} mode={mode} />
              <MetricGrid metrics={metrics} />
              <PrdDashboardGrid onDetail={setDetail} />
              <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
                <CalendarPanel selectedDay={selectedDay} setSelectedDay={setSelectedDay} onDetail={setDetail} />
                <InsightsPanel onDetail={setDetail} />
              </div>
              <StockTable mode={mode} onDetail={setDetail} />
            </section>
          ) : (
            <ModulePage key={activeModule} activeModule={activeModule} onDetail={setDetail} onBackToDashboard={() => setActiveModule("dashboard")} />
          )}
        </div>
      </main>

      {commandOpen ? <CommandPalette onClose={() => setCommandOpen(false)} onNavigate={setActiveModule} /> : null}
      {notificationsOpen ? <NotificationsPanel onClose={() => setNotificationsOpen(false)} /> : null}
      {detail ? <DetailDrawer detail={detail} onClose={() => setDetail(null)} /> : null}
      {mobileNavOpen ? <MobileBackdrop onClose={() => setMobileNavOpen(false)} /> : null}
    </div>
  );
}

function Sidebar({
  activeModule,
  onNavigate,
  mobileOpen
}: {
  activeModule: ModuleKey;
  onNavigate: (key: ModuleKey) => void;
  mobileOpen: boolean;
}) {
  const groups: Array<{ label: string; keys: ModuleKey[] }> = [
    { label: "Operations", keys: ["dashboard", "roleDashboards", "appointments", "inventory", "purchases"] },
    { label: "Clinical Revenue", keys: ["patients", "emr", "billing", "pharmacy", "reports"] },
    { label: "People", keys: ["payroll", "hr", "staff"] },
    { label: "Digital Enterprise", keys: ["patientApp", "telehealth", "labs", "hospital", "ai"] },
    { label: "Admin", keys: ["compliance", "integrations", "security", "general"] }
  ];
  const itemByKey = new Map(navItems.map((item) => [item.key, item]));

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 flex h-full w-[286px] flex-col overflow-hidden border-r border-[#D6DCE6] bg-white/95 shadow-shell transition-transform duration-200 lg:static lg:z-auto lg:block lg:w-[286px] lg:translate-x-0 lg:shadow-[12px_0_30px_rgba(16,17,20,0.035)]",
        mobileOpen ? "translate-x-0" : "-translate-x-[110%]"
      )}
      aria-label="MedCore navigation"
    >
      <div className="flex h-full min-h-0 flex-col px-4 pt-5">
        <div className="mb-5 flex shrink-0 items-center gap-3">
          <div className="grid size-10 place-items-center rounded-[10px] bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.22),transparent_35%),linear-gradient(#343434,#050505)] text-white shadow-[0_10px_22px_rgba(16,17,20,0.22)]">
            <Stethoscope aria-hidden="true" size={19} />
          </div>
          <span className="text-[25px] font-extrabold leading-none tracking-[-0.02em]">MedCore</span>
          <button className="focus-ring ml-auto rounded-lg p-2 text-muted transition hover:bg-zinc-100" aria-label="Collapse sidebar">
            <LayoutPanelLeft aria-hidden="true" size={20} />
          </button>
        </div>

        <div className="scroll-area -mr-2 min-h-0 flex-1 overflow-y-auto pb-6 pr-2">
          {groups.map((group) => (
            <div key={group.label} className="mt-6 first:mt-0">
              <NavGroup label={group.label} items={group.keys.map((key) => itemByKey.get(key)).filter(Boolean) as typeof navItems} activeModule={activeModule} onNavigate={onNavigate} />
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}

function NavGroup({
  label,
  items,
  activeModule,
  onNavigate
}: {
  label: string;
  items: typeof navItems;
  activeModule: ModuleKey;
  onNavigate: (key: ModuleKey) => void;
}) {
  return (
    <div>
      <p className="mb-2 px-1 text-[10px] font-black uppercase tracking-[0.08em] text-muted">{label}</p>
      <div className="space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeModule === item.key;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "focus-ring flex h-[39px] w-full items-center gap-3 rounded-[9px] px-3 text-left text-[13px] font-extrabold transition-all duration-200",
                active
                  ? "bg-[radial-gradient(circle_at_50%_0%,#4b4b4b,#111_58%,#020202_100%)] text-white shadow-[0_10px_22px_rgba(16,17,20,0.2)]"
                  : "text-[#303540] hover:-translate-y-px hover:bg-white hover:text-ink hover:shadow-[0_8px_18px_rgba(16,17,20,0.06)]"
              )}
            >
              <span className={cn("grid size-7 place-items-center rounded-[7px]", active ? "bg-white/10" : "bg-black/[0.04]")}>
                <Icon aria-hidden="true" size={16} strokeWidth={2} />
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function TopBar({
  title,
  onCommand,
  onNotify,
  onMenu
}: {
  title: string;
  onCommand: () => void;
  onNotify: () => void;
  onMenu: () => void;
}) {
  return (
    <header className="flex h-[74px] shrink-0 items-center gap-4 border-b border-line bg-white/90 px-4 backdrop-blur md:px-5">
      <button className="focus-ring rounded-xl border border-line p-3 lg:hidden" onClick={onMenu} aria-label="Open navigation">
        <Menu aria-hidden="true" size={20} />
      </button>
      <h1 className="min-w-[150px] text-[22px] font-black tracking-[-0.02em]">{title}</h1>
      <button
        type="button"
        onClick={onCommand}
        className="focus-ring mx-auto hidden h-[44px] w-full max-w-[382px] items-center rounded-[16px] border border-[#D6DCE6] bg-gradient-to-b from-white to-[#FBFCFE] px-4 text-left text-muted shadow-[0_2px_8px_rgba(16,17,20,0.04)] transition hover:-translate-y-0.5 hover:shadow-card md:flex"
        aria-label="Open command search"
      >
        <Search aria-hidden="true" className="mr-3 text-ink" size={20} strokeWidth={1.8} />
        <span className="flex-1">Search or type command</span>
        <span className="mr-2 rounded-[10px] border border-[#D6DCE6] px-3 py-1.5 text-sm text-ink">Ctrl</span>
        <span className="rounded-[10px] border border-[#D6DCE6] px-3 py-1.5 text-sm text-ink">K</span>
      </button>
      <button className="focus-ring rounded-[14px] border border-[#D6DCE6] bg-gradient-to-b from-white to-[#FBFCFE] p-3 transition hover:-translate-y-0.5 hover:shadow-card" onClick={onNotify} aria-label="Open notifications">
        <Bell aria-hidden="true" size={19} />
      </button>
    </header>
  );
}

function RoleSwitcher({
  selectedKey,
  onSelect
}: {
  selectedKey?: string;
  onSelect: (role: RoleDashboard) => void;
}) {
  return (
    <div className="scroll-area flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-1" aria-label="Role dashboard shortcuts">
      {roleDashboards.map((role) => {
        const active = role.key === selectedKey;
        return (
          <button
            key={role.key}
            type="button"
            onClick={() => onSelect(role)}
            className={cn(
              "focus-ring shrink-0 rounded-full border border-[#D6DCE6] px-4 py-2 text-left text-sm font-extrabold shadow-[0_5px_12px_rgba(16,17,20,0.035)] transition hover:-translate-y-px",
              active
                ? "bg-[radial-gradient(circle_at_50%_0%,#4b4b4b,#111_58%,#020202_100%)] text-white shadow-[0_10px_22px_rgba(16,17,20,0.18)]"
                : "bg-white/85 text-ink"
            )}
          >
            <span>{role.title}</span>
          </button>
        );
      })}
    </div>
  );
}

function RolePanel({ role, mode }: { role?: RoleDashboard; mode: "clinical" | "inventory" }) {
  return (
    <section className="grid min-w-0 gap-3 overflow-hidden rounded-[12px] border border-line bg-gradient-to-b from-white to-[#FBFCFE] p-4 shadow-card md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
      <div className="min-w-0">
        <h3 className="text-[17px] font-black">{role ? `${role.title} Dashboard` : `${mode === "clinical" ? "Clinical Operations" : "Inventory Operations"} Dashboard`}</h3>
        <p className="mt-1 break-words text-sm leading-6 text-zinc-600">
          {role
            ? `${role.description} Role scope, default queues and KPI emphasis are tuned to the signed-in user's access.`
            : "Operational dashboard view with live metrics, work queues and module shortcuts."}
        </p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button className="focus-ring rounded-[12px] border border-line bg-white px-4 py-3 text-sm font-black" type="button">All roles</button>
        <button className="focus-ring rounded-[12px] bg-[radial-gradient(circle_at_50%_0%,#4b4b4b,#111_58%,#020202_100%)] px-4 py-3 text-sm font-black text-white" type="button">Open workspace</button>
      </div>
    </section>
  );
}

function PrdDashboardGrid({ onDetail }: { onDetail: (detail: string) => void }) {
  return (
    <div className="scroll-area flex w-full min-w-0 max-w-full gap-3 overflow-x-auto pb-1" aria-label="Operational coverage">
      {prdDashboardCards.map((item, index) => (
        <button
          key={item.title}
          type="button"
          onClick={() => onDetail(`${item.title}: ${item.copy}`)}
          className="focus-ring min-w-[138px] rounded-[12px] border border-line bg-gradient-to-b from-white to-[#F9FBFD] p-3 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-pop"
        >
          <span className={cn("mb-2 inline-flex rounded-full px-3 py-1 text-xs font-black", toneClass[item.tone])}>{index < 5 ? "Live" : "Connected"}</span>
          <span className="block text-sm font-black">{item.title}</span>
        </button>
      ))}
    </div>
  );
}

function DashboardHeader({
  mode,
  setMode
}: {
  mode: "clinical" | "inventory";
  setMode: (mode: "clinical" | "inventory") => void;
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="mr-2 text-[22px] font-medium tracking-[-0.02em]">
            {greetingFor()}, <span className="font-black">Dymasalfin</span>
          </h2>
          <span className={cn("rounded-full px-3 py-1 text-xs font-black", toneClass.success)}>Live clinic operations</span>
          <span className={cn("rounded-full px-3 py-1 text-xs font-black", toneClass.neutral)}>Last sync 28s ago</span>
        </div>
        <p className="mt-2 text-sm text-zinc-600">Sandton practice command view for appointments, triage, pharmacy, billing, stock and compliance.</p>
      </div>
      <div className="flex flex-wrap gap-2 lg:justify-end">
        <button className="focus-ring rounded-full border border-[#D6DCE6] bg-white px-3 py-2 text-xs font-black shadow-card" type="button">Site: Sandton</button>
        <button className="focus-ring rounded-full border border-[#D6DCE6] bg-white px-3 py-2 text-xs font-black shadow-card" type="button">Today, 01 Jun 2026</button>
        <button className="focus-ring rounded-full bg-[radial-gradient(circle_at_50%_0%,#4b4b4b,#111_58%,#020202_100%)] px-4 py-2 text-xs font-black text-white shadow-[0_10px_22px_rgba(16,17,20,0.16)]" type="button">+ New action</button>
      </div>
      <div className="lg:col-span-2 flex w-fit rounded-[16px] border border-[#D6DCE6] bg-white/85 p-1 shadow-card" aria-label="Dashboard mode">
        {(["clinical", "inventory"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            aria-pressed={mode === item}
            className={cn(
              "focus-ring rounded-[10px] px-4 py-2 text-sm font-extrabold capitalize transition",
              mode === item ? "bg-[radial-gradient(circle_at_50%_0%,#4b4b4b,#111_58%,#020202_100%)] text-white" : "text-muted hover:bg-zinc-50"
            )}
          >
            {item} ops
          </button>
        ))}
      </div>
    </div>
  );
}

function LiveOpsRail({ onDetail }: { onDetail: (detail: string) => void }) {
  const signals = [
    { label: "Occupancy", value: "82% active rooms", meta: "+6%", tone: "success" as StatusTone, detail: "Clinical occupancy: 82% across doctors and nurse stations" },
    { label: "Queue wait", value: "14m avg wait", meta: "2 urgent", tone: "warning" as StatusTone, detail: "Queue wait: 14 minutes average, two urgent triage patients" },
    { label: "Claims SLA", value: "18 rejections", meta: "Today", tone: "danger" as StatusTone, detail: "Claims SLA: 18 rejected claims need resubmission before close" },
    { label: "Stock risk", value: "5 critical lines", meta: "Reorder", tone: "warning" as StatusTone, detail: "Stock risk: 5 critical lines require reorder at Sandton" }
  ];

  return (
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4" aria-label="Live operational signals">
      {signals.map((signal) => (
        <button
          key={signal.label}
          type="button"
          onClick={() => onDetail(signal.detail)}
          className="focus-ring grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[12px] border border-line bg-white/85 px-3 py-2.5 text-left shadow-card"
        >
          <span
            className={cn(
              "size-2.5 rounded-full",
              signal.tone === "success" && "bg-success-text shadow-[0_0_0_4px_rgba(0,158,115,0.12)]",
              signal.tone === "warning" && "bg-warning-text shadow-[0_0_0_4px_rgba(201,131,0,0.14)]",
              signal.tone === "danger" && "bg-danger-text shadow-[0_0_0_4px_rgba(215,25,32,0.12)]"
            )}
          />
          <span>
            <span className="block text-[11px] font-black uppercase text-zinc-500">{signal.label}</span>
            <span className="mt-0.5 block text-sm font-black">{signal.value}</span>
          </span>
          <span className="text-xs font-black text-zinc-500">{signal.meta}</span>
        </button>
      ))}
    </div>
  );
}

function MetricGrid({ metrics }: { metrics: MetricCard[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric, index) => (
        <button
          key={metric.label}
          type="button"
          style={{ animationDelay: `${index * 40}ms` }}
          className="focus-ring group relative animate-fade-up overflow-hidden rounded-[12px] border border-line bg-gradient-to-b from-white to-[#FBFCFE] text-left shadow-card transition hover:-translate-y-1 hover:shadow-pop"
        >
          <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#101114] to-[#9098A4]" />
          <div className="px-5 py-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[13px] font-bold text-muted">{metric.label}</p>
              <Ellipsis aria-hidden="true" size={20} />
            </div>
            <div className="flex items-end gap-3">
              <span className="text-[30px] font-black leading-none tracking-[-0.04em]">{metric.value}</span>
              {metric.detail ? <span className="pb-1 text-base text-zinc-800">{metric.detail}</span> : null}
            </div>
            <div className="mt-4 flex items-center gap-3 text-xs text-muted">
              <span>{metric.helper}</span>
              {metric.badge ? <span className={cn("rounded-full px-3 py-1 text-xs font-black", toneClass[metric.tone ?? "neutral"])}>{metric.badge}</span> : null}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function CalendarPanel({
  selectedDay,
  setSelectedDay,
  onDetail
}: {
  selectedDay: string;
  setSelectedDay: (day: string) => void;
  onDetail: (detail: string) => void;
}) {
  return (
    <section className="rounded-[14px] border border-line bg-white p-5 shadow-card">
      <div className="mb-7 flex items-center justify-between">
        <h3 className="text-[21px] font-bold">Calendar Appointment</h3>
        <button className="focus-ring flex items-center gap-4 rounded-[10px] border border-line px-5 py-3 transition hover:bg-zinc-50" type="button">
          October 2025
          <ChevronDown aria-hidden="true" size={20} />
        </button>
      </div>
      <div className="mb-5 flex items-center gap-4">
        <button className="focus-ring rounded-full p-2 transition hover:bg-zinc-50" type="button" aria-label="Previous dates">
          <ChevronLeft aria-hidden="true" />
        </button>
        <div className="grid flex-1 grid-cols-7 overflow-hidden rounded-[12px] border border-line">
          {days.map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              aria-pressed={selectedDay === day}
              className={cn(
                "focus-ring h-[54px] text-lg transition",
                selectedDay === day ? "bg-brand text-white" : "hover:bg-zinc-50"
              )}
            >
              {day}
            </button>
          ))}
        </div>
        <button className="focus-ring rounded-full p-2 transition hover:bg-zinc-50" type="button" aria-label="Next dates">
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div className="space-y-2.5">
        {schedule.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onDetail(`${item.patient}: ${item.note}`)}
            className="focus-ring grid w-full grid-cols-[1fr_auto_auto] items-center gap-4 rounded-[12px] border border-line px-4 py-3 text-left transition hover:-translate-y-0.5 hover:shadow-card"
          >
            <span className="flex items-center gap-4">
              <span className="grid size-[48px] place-items-center rounded-full bg-brand-soft text-sm font-bold text-brand-text">
                {item.avatar}
              </span>
              <span className="font-semibold">{item.patient}</span>
            </span>
            <span className="hidden min-w-[210px] text-sm text-zinc-700 sm:block">
              <span className="mb-2 flex items-center gap-2">
                <Stethoscope aria-hidden="true" size={16} />
                {item.clinician}
              </span>
              <span className="flex items-center gap-2">
                <Clock3 aria-hidden="true" size={16} />
                {item.time}
              </span>
            </span>
            <span className="flex items-center gap-5">
              <span className={cn("rounded-full px-3 py-1.5 text-sm font-semibold", toneClass[statusTone[item.status]])}>{item.status}</span>
              <Ellipsis aria-hidden="true" size={20} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function InsightsPanel({ onDetail }: { onDetail: (detail: string) => void }) {
  return (
    <aside className="rounded-[14px] border border-line bg-white p-5 shadow-card">
      <h3 className="mb-6 text-[21px] font-bold">Insights Box</h3>
      <div className="space-y-3">
        {insights.map((insight) => (
          <button
            key={insight.title}
            type="button"
            onClick={() => onDetail(`${insight.title}: ${insight.copy}`)}
            className="focus-ring flex w-full gap-3 rounded-[12px] border border-line p-3 text-left transition hover:-translate-y-0.5 hover:shadow-card"
          >
            <span className={cn("grid size-9 shrink-0 place-items-center rounded-[10px] text-xs font-bold", toneClass[insight.tone])}>{insight.icon}</span>
            <span>
              <span className="mb-2 block font-bold">{insight.title}</span>
              <span className="text-sm leading-5 text-zinc-700">{insight.copy}</span>
            </span>
          </button>
        ))}
      </div>
    </aside>
  );
}

function StockTable({ mode, onDetail }: { mode: "clinical" | "inventory"; onDetail: (detail: string) => void }) {
  const [query, setQuery] = useState("");
  const headers = mode === "clinical" ? ["Patient ID", "Patient Name", "Date of Birth", "Age", "Contact", "Status"] : ["Item ID", "Item Name", "Category", "On Hand", "Reorder", "Site", "Status"];

  useEffect(() => {
    setQuery("");
  }, [mode]);

  const term = query.trim().toLowerCase();

  const filteredPatients = useMemo(
    () => schedule.filter((item) => !term || item.patient.toLowerCase().includes(term) || item.status.toLowerCase().includes(term)),
    [term]
  );
  const filteredStock = useMemo(
    () =>
      stockItems.filter(
        (item) =>
          !term ||
          item.name.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          item.site.toLowerCase().includes(term) ||
          item.status.toLowerCase().includes(term)
      ),
    [term]
  );

  const hasResults = mode === "clinical" ? filteredPatients.length > 0 : filteredStock.length > 0;

  return (
    <section className="rounded-[14px] border border-line bg-white p-5 shadow-card">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="text-[21px] font-bold">{mode === "clinical" ? "Patient List" : "Stock Item List"}</h3>
          <p className="mt-2 text-sm text-zinc-700">{mode === "clinical" ? "Check our patients informations and update" : "Check stock information and update"}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="focus-within:ring-brand/30 flex items-center gap-2 rounded-[12px] border border-line bg-white px-3 py-2.5 transition focus-within:ring-2">
            <Search aria-hidden="true" size={18} className="text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={mode === "clinical" ? "Search patients..." : "Search stock..."}
              aria-label={mode === "clinical" ? "Search patients" : "Search stock items"}
              className="w-full min-w-[140px] bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </div>
          <button className="focus-ring flex w-fit shrink-0 items-center gap-2 rounded-[12px] bg-brand px-4 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5" type="button">
            <Plus aria-hidden="true" size={17} />
            {mode === "clinical" ? "New Patient" : "New Stock Item"}
          </button>
        </div>
      </div>

      {hasResults ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr>
                {headers.map((header) => (
                  <th key={header} className="px-4 py-2 text-xs font-semibold uppercase text-muted">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {mode === "clinical"
                ? filteredPatients.map((item, index) => (
                    <tr key={item.id} className="rounded-[12px] bg-[#F7F7F8]">
                      <td className="rounded-l-[12px] px-4 py-4 font-semibold">PAT-{1000 + index}</td>
                      <td className="px-4 py-4">{item.patient}</td>
                      <td className="px-4 py-4">199{index}-08-1{index}</td>
                      <td className="px-4 py-4">{28 + index}</td>
                      <td className="px-4 py-4">+27 82 000 12{index}</td>
                      <td className="rounded-r-[12px] px-4 py-4">
                        <button onClick={() => onDetail(item.note)} className={cn("focus-ring rounded-full px-3 py-1.5 text-sm font-semibold", toneClass[statusTone[item.status]])}>
                          {item.status}
                        </button>
                      </td>
                    </tr>
                  ))
                : filteredStock.map((item) => <StockRow key={item.id} item={item} onDetail={onDetail} />)}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          compact
          title="No matches found"
          description={`No ${mode === "clinical" ? "patients" : "stock items"} match "${query.trim()}". Try a different spelling or clear the search.`}
          actionLabel="Clear search"
          onAction={() => setQuery("")}
        />
      )}
    </section>
  );
}

function StockRow({ item, onDetail }: { item: StockItem; onDetail: (detail: string) => void }) {
  const tone: StatusTone = item.status === "Healthy" ? "success" : item.status === "Low" ? "danger" : "warning";

  return (
    <tr className="rounded-[12px] bg-[#F7F7F8]">
      <td className="rounded-l-[12px] px-4 py-4 font-semibold">{item.id}</td>
      <td className="px-4 py-4">{item.name}</td>
      <td className="px-4 py-4">{item.category}</td>
      <td className="px-4 py-4">{item.onHand}</td>
      <td className="px-4 py-4">{item.reorder}</td>
      <td className="px-4 py-4">{item.site}</td>
      <td className="rounded-r-[12px] px-4 py-4">
        <button onClick={() => onDetail(`${item.name}: ${item.status}`)} className={cn("focus-ring rounded-full px-3 py-1.5 text-sm font-semibold", toneClass[tone])}>
          {item.status}
        </button>
      </td>
    </tr>
  );
}

function ModulePage({
  activeModule,
  onDetail,
  onBackToDashboard
}: {
  activeModule: ModuleKey;
  onDetail: (detail: string) => void;
  onBackToDashboard: () => void;
}) {
  const summary = moduleSummaries[activeModule];
  const label = navItems.find((item) => item.key === activeModule)?.label ?? "This module";
  const workspace = workspaceContent[activeModule];
  const [workspaceQuery, setWorkspaceQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    setWorkspaceQuery("");
    setActiveFilter("All");
  }, [activeModule]);

  const filteredRows = useMemo(() => {
    if (!workspace) return [];
    const term = workspaceQuery.trim().toLowerCase();
    return workspace.rows.filter((row) => {
      const haystack = [row.id, row.status, ...row.cells].join(" ").toLowerCase();
      const filterTokens = activeFilter
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .filter((token) => token.length > 2);
      const matchesSearch = !term || haystack.includes(term);
      const matchesFilter =
        activeFilter === "All" ||
        filterTokens.some((token) => haystack.includes(token));
      return matchesSearch && matchesFilter;
    });
  }, [activeFilter, workspace, workspaceQuery]);

  if (!summary || !workspace) {
    return (
      <EmptyState
        icon={Wrench}
        title={`${label} workspace unavailable`}
        description={`The ${label} workspace could not load its operating data. Return to the dashboard or retry once the service has recovered.`}
        actionLabel="Back to Dashboard"
        onAction={onBackToDashboard}
      />
    );
  }

  return (
    <section className="min-w-0 animate-fade-up space-y-5 overflow-x-hidden">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-muted">{workspace.eyebrow}</p>
          <h2 className="text-[30px] font-bold">{summary.title}</h2>
          <p className="mt-3 max-w-3xl leading-7 text-zinc-700">{summary.subtitle}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button className="focus-ring flex w-fit items-center gap-2 rounded-[12px] border border-line bg-white px-4 py-3 text-sm font-black transition hover:-translate-y-0.5" type="button">
            <Download aria-hidden="true" size={17} />
            {workspace.secondaryAction}
          </button>
          <button className="focus-ring flex w-fit items-center gap-2 rounded-[12px] bg-brand px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5" type="button">
            <Plus aria-hidden="true" size={17} />
            {workspace.primaryAction}
          </button>
        </div>
      </div>

      <MetricGrid metrics={summary.stats} />

      <section className="rounded-[14px] border border-line bg-white p-4 shadow-card">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="focus-within:ring-brand/30 flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[12px] border border-line bg-white px-3 py-2.5 transition focus-within:ring-2">
            <Search aria-hidden="true" size={18} className="text-muted" />
            <input
              type="search"
              value={workspaceQuery}
              onChange={(event) => setWorkspaceQuery(event.target.value)}
              placeholder={workspace.searchPlaceholder}
              aria-label={`Search ${summary.title}`}
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </div>
          <div className="scroll-area flex min-w-0 gap-2 overflow-x-auto pb-1 xl:pb-0">
            {["All", ...workspace.filters].map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={cn(
                  "focus-ring flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-black transition",
                  activeFilter === filter ? "border-brand bg-brand text-white" : "border-line bg-[#F7F8FA] text-zinc-700"
                )}
              >
                <Filter aria-hidden="true" size={14} />
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <WorkspaceTable workspace={workspace} rows={filteredRows} query={workspaceQuery} onClear={() => setWorkspaceQuery("")} onDetail={onDetail} />
        <section className="rounded-[14px] border border-line bg-white p-5 shadow-card">
          <h3 className="mb-5 text-[21px] font-bold">{workspace.queueTitle}</h3>
          <div className="grid gap-3">
            {(summary.records?.map((record) => ({
              title: record.title,
              copy: record.copy,
              tone: record.tone
            })) ??
              workspace.rows.map((record) => ({
                title: record.id,
                copy: `${record.cells.join(" - ")} - ${record.status}`,
                tone: record.tone
              }))).map((record) => {
              return (
                <button
                  key={record.title}
                  type="button"
                  onClick={() => onDetail(`${record.title}: ${record.copy}`)}
                  className="focus-ring flex items-center justify-between gap-4 rounded-[12px] border border-line p-4 text-left transition hover:-translate-y-0.5 hover:shadow-card"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-bold">{record.title}</span>
                    <span className="mt-1 block text-sm leading-5 text-zinc-700">{record.copy}</span>
                  </span>
                  <span className={cn("shrink-0 rounded-full px-3 py-1.5 text-xs font-bold capitalize", toneClass[record.tone])}>{record.tone}</span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-[14px] border border-line bg-white p-5 shadow-card">
          <h3 className="mb-5 text-[21px] font-bold">Workspace Capabilities</h3>
          {summary.featureGroups ? (
            <div className="grid gap-3 md:grid-cols-2">
              {Object.entries(summary.featureGroups).flatMap(([group, features]) =>
                features.map((feature) => (
                  <button
                    key={`${group}-${feature.title}`}
                    type="button"
                    onClick={() => onDetail(`${feature.title}: ${feature.copy}`)}
                    className="focus-ring min-h-[104px] rounded-[12px] border border-line p-4 text-left transition hover:-translate-y-0.5 hover:shadow-card"
                  >
                    <span className="mb-2 block text-xs font-bold uppercase text-muted">{group}</span>
                    <span className="block font-bold">{feature.title}</span>
                    <span className="mt-2 block text-sm leading-6 text-zinc-700">{feature.copy}</span>
                  </button>
                ))
              )}
            </div>
          ) : null}
        </section>
        <section className="rounded-[14px] border border-line bg-white p-5 shadow-card">
          <h3 className="mb-5 text-[21px] font-bold">Priority Actions</h3>
          <div className="grid gap-3">
            {summary.tasks.map((task, index) => (
              <button
                key={task}
                type="button"
                onClick={() => onDetail(task)}
                className="focus-ring flex min-h-[92px] items-center gap-4 rounded-[12px] border border-line p-4 text-left transition hover:-translate-y-0.5 hover:shadow-card"
              >
                <span className="grid size-10 place-items-center rounded-[10px] bg-[#F7F7F8] font-bold">{index + 1}</span>
                <span className="font-semibold">{task}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-[14px] border border-line bg-white p-5 shadow-card">
        <h3 className="mb-5 text-[21px] font-bold">{workspace.controlsTitle}</h3>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {workspace.controls.map((control) => (
            <button
              key={control}
              type="button"
              onClick={() => onDetail(control)}
              className="focus-ring rounded-[12px] border border-line bg-[#F8FAFC] p-4 text-left text-sm font-black transition hover:-translate-y-0.5 hover:shadow-card"
            >
              {control}
            </button>
          ))}
        </div>
      </section>
    </section>
  );
}

function WorkspaceTable({
  workspace,
  rows,
  query,
  onClear,
  onDetail
}: {
  workspace: WorkspaceContent;
  rows: WorkspaceRow[];
  query: string;
  onClear: () => void;
  onDetail: (detail: string) => void;
}) {
  return (
    <section className="min-w-0 rounded-[14px] border border-line bg-white p-5 shadow-card">
      <div className="mb-4">
        <h3 className="text-[21px] font-bold">{workspace.tableTitle}</h3>
        <p className="mt-2 text-sm leading-6 text-zinc-700">{workspace.tableDescription}</p>
      </div>
      {rows.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr>
                <th className="px-4 py-2 text-xs font-semibold uppercase text-muted">ID</th>
                {workspace.columns.map((column) => (
                  <th key={column} className="px-4 py-2 text-xs font-semibold uppercase text-muted">
                    {column}
                  </th>
                ))}
                <th className="px-4 py-2 text-xs font-semibold uppercase text-muted">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="rounded-[12px] bg-[#F7F7F8]">
                  <td className="rounded-l-[12px] px-4 py-4 font-black">{row.id}</td>
                  {row.cells.map((cell, index) => (
                    <td key={`${row.id}-${index}`} className="max-w-[220px] truncate px-4 py-4 text-sm text-zinc-700">
                      {cell}
                    </td>
                  ))}
                  <td className="rounded-r-[12px] px-4 py-4">
                    <button
                      type="button"
                      onClick={() => onDetail(`${row.id}: ${row.cells.join(" - ")} - ${row.status}`)}
                      className={cn("focus-ring rounded-full px-3 py-1.5 text-sm font-semibold", toneClass[row.tone])}
                    >
                      {row.status}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          compact
          title="No records match"
          description={query.trim() ? `No rows match "${query.trim()}". Clear the search or choose a different filter.` : "No rows match the selected filter. Choose All to return to the full register."}
          actionLabel="Clear search"
          onAction={onClear}
        />
      )}
    </section>
  );
}

function CommandPalette({ onClose, onNavigate }: { onClose: () => void; onNavigate: (key: ModuleKey) => void }) {
  const [query, setQuery] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const term = query.trim().toLowerCase();
  const results = term ? navItems.filter((item) => item.label.toLowerCase().includes(term)) : navItems;

  useEffect(() => {
    const original = document.body.style.overflow;
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    return () => {
      document.body.style.overflow = original;
      previouslyFocused?.focus();
    };
  }, []);

  const onDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = Array.from(
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      ) ?? []
    ).filter((element) => !element.hasAttribute("disabled") && element.offsetParent !== null);

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 grid animate-soft-pop place-items-start justify-center bg-black/20 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="command-title"
        className="w-full max-w-xl rounded-[18px] border border-line bg-white p-3 shadow-shell"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={onDialogKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-3 py-3">
          <Command aria-hidden="true" size={20} />
          <span id="command-title" className="sr-only">Command search</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="flex-1 outline-none"
            placeholder="Search patients, stock, claims, reports..."
            aria-label="Search commands"
          />
          <button className="focus-ring rounded-lg p-1" onClick={onClose} aria-label="Close command search">
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <div className="max-h-[360px] overflow-y-auto py-2">
          {results.length > 0 ? (
            results.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  className="focus-ring flex w-full items-center gap-3 rounded-[12px] px-3 py-3 text-left transition hover:bg-[#F7F7F8]"
                  onClick={() => {
                    onNavigate(item.key);
                    onClose();
                  }}
                >
                  <Icon aria-hidden="true" size={18} />
                  <span className="font-semibold">{item.label}</span>
                </button>
              );
            })
          ) : (
            <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
              <SearchX aria-hidden="true" size={28} className="text-muted" />
              <p className="font-semibold">No commands found</p>
              <p className="text-sm text-muted">Nothing matches &ldquo;{query.trim()}&rdquo;. Try another search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const notifications = [
    { icon: PackageCheck, title: "Low stock threshold breached", copy: "Amoxicillin 500mg at Rosebank needs reorder." },
    { icon: Phone, title: "WhatsApp reminder queued", copy: "Three appointment reminders awaiting delivery receipt." },
    { icon: TestTube2, title: "Critical lab result", copy: "Doctor review required before patient release." },
    { icon: Truck, title: "Transfer variance", copy: "TRF-2026-00847 has a quantity mismatch." }
  ];

  return (
    <aside
      className="fixed right-4 top-4 z-50 w-[min(380px,calc(100vw-32px))] animate-soft-pop rounded-[18px] border border-line bg-white p-4 shadow-shell"
      role="dialog"
      aria-label="Notifications"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold">Notifications</h2>
        <button className="focus-ring rounded-lg p-1" onClick={onClose} aria-label="Close notifications">
          <X aria-hidden="true" size={18} />
        </button>
      </div>
      <div className="space-y-3">
        {notifications.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.title} className="focus-ring flex w-full gap-3 rounded-[12px] border border-line p-3 text-left transition hover:bg-[#F7F7F8]">
              <span className="grid size-10 place-items-center rounded-[10px] bg-[#F7F7F8]">
                <Icon aria-hidden="true" size={18} />
              </span>
              <span>
                <span className="block font-bold">{item.title}</span>
                <span className="text-sm leading-5 text-zinc-700">{item.copy}</span>
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}

function DetailDrawer({ detail, onClose }: { detail: string; onClose: () => void }) {
  return (
    <aside
      className="fixed bottom-4 right-4 z-50 w-[min(430px,calc(100vw-32px))] animate-soft-pop rounded-[18px] border border-line bg-white p-5 shadow-shell"
      role="dialog"
      aria-label="Workflow detail"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-bold">Workflow Detail</h2>
        <button className="focus-ring rounded-lg p-1" onClick={onClose} aria-label="Close detail">
          <X aria-hidden="true" size={18} />
        </button>
      </div>
      <p className="leading-7 text-zinc-700">{detail}</p>
      <div className="mt-5 flex gap-3">
        <button className="focus-ring rounded-[12px] bg-brand px-4 py-3 text-sm font-semibold text-white">Open record</button>
        <button className="focus-ring rounded-[12px] border border-line px-4 py-3 text-sm font-semibold">Audit trail</button>
      </div>
    </aside>
  );
}

function MobileBackdrop({ onClose }: { onClose: () => void }) {
  return <button aria-label="Close navigation overlay" className="fixed inset-0 z-30 animate-soft-pop bg-black/20 lg:hidden" onClick={onClose} />;
}

type IconType = typeof Inbox;

function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  onAction,
  compact = false
}: {
  icon?: IconType;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex animate-fade-up flex-col items-center justify-center rounded-[14px] border border-dashed border-line bg-white text-center",
        compact ? "px-6 py-12" : "px-6 py-20"
      )}
      role="status"
    >
      <span className="mb-4 grid size-14 place-items-center rounded-full bg-brand-soft text-brand-text">
        <Icon aria-hidden="true" size={26} />
      </span>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600">{description}</p>
      {actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="focus-ring mt-5 rounded-[12px] bg-brand px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

function ErrorState({
  title = "Something needs attention",
  description,
  actionLabel = "Try again",
  onAction
}: {
  title?: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="flex animate-fade-up flex-col items-center justify-center rounded-[14px] border border-danger-bg bg-white px-6 py-16 text-center shadow-card" role="alert">
      <span className={cn("mb-4 grid size-14 place-items-center rounded-full", toneClass.danger)}>
        <Wrench aria-hidden="true" size={26} />
      </span>
      <h3 className="text-lg font-black">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-zinc-600">{description}</p>
      {onAction ? (
        <button type="button" onClick={onAction} className="focus-ring mt-5 rounded-[12px] bg-brand px-5 py-2.5 text-sm font-black text-white transition hover:-translate-y-0.5">
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}

function OfflineBanner() {
  return (
    <div
      className="flex items-center gap-3 border-b border-warning-bg bg-warning-bg px-4 py-3 text-sm text-warning-text sm:px-7 lg:px-8"
      role="status"
      aria-live="polite"
    >
      <WifiOff aria-hidden="true" size={18} />
      <span className="font-semibold">You&rsquo;re offline.</span>
      <span className="text-warning-text/80">Changes are queued locally and will sync automatically once the connection returns.</span>
    </div>
  );
}

function SkeletonBlock({ className }: { className?: string }) {
  return <div className={cn("shimmer rounded-[10px] bg-zinc-100", className)} />;
}

function LoadingState() {
  return <DashboardSkeleton />;
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5" aria-hidden="true">
      <div className="flex items-center justify-between">
        <SkeletonBlock className="h-8 w-64" />
        <SkeletonBlock className="h-10 w-40 rounded-[14px]" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-7">
        {Array.from({ length: 7 }).map((_, index) => (
          <SkeletonBlock key={index} className="h-[44px] rounded-full" />
        ))}
      </div>
      <SkeletonBlock className="h-24 rounded-[14px]" />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <SkeletonBlock key={index} className="h-[112px] rounded-[14px]" />
        ))}
      </div>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <SkeletonBlock className="h-[360px] rounded-[14px]" />
        <SkeletonBlock className="h-[360px] rounded-[14px]" />
      </div>
      <SkeletonBlock className="h-[320px] rounded-[14px]" />
    </div>
  );
}
