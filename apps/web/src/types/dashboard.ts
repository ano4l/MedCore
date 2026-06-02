import type { LucideIcon } from "lucide-react";

export type ModuleKey =
  | "dashboard"
  | "roleDashboards"
  | "inventory"
  | "patients"
  | "emr"
  | "appointments"
  | "billing"
  | "pharmacy"
  | "payroll"
  | "hr"
  | "reports"
  | "staff"
  | "purchases"
  | "patientApp"
  | "telehealth"
  | "labs"
  | "hospital"
  | "ai"
  | "compliance"
  | "security"
  | "integrations"
  | "general";

export type StatusTone = "success" | "warning" | "danger" | "neutral";

export type NavItem = {
  key: ModuleKey;
  label: string;
  icon: LucideIcon;
  section: "menu" | "setting";
};

export type MetricCard = {
  label: string;
  value: string;
  helper: string;
  badge?: string;
  tone?: StatusTone;
  detail?: string;
};

export type ScheduleItem = {
  id: string;
  patient: string;
  clinician: string;
  time: string;
  status: "Pending" | "Confirmed" | "Canceled";
  avatar: string;
  note: string;
};

export type Insight = {
  title: string;
  copy: string;
  icon: string;
  tone: StatusTone;
};

export type StockItem = {
  id: string;
  name: string;
  category: string;
  onHand: number;
  reorder: number;
  site: string;
  status: "Healthy" | "Low" | "Expiring";
};

export type ModuleSummary = {
  title: string;
  subtitle: string;
  phase?: string[];
  stats: MetricCard[];
  tasks: string[];
  featureGroups?: Record<string, Array<{ title: string; copy: string }>>;
  records?: Array<{ title: string; copy: string; tone: StatusTone }>;
};

export type RoleDashboard = {
  key: string;
  title: string;
  description: string;
  metrics: MetricCard[];
};

export type PrdDashboardCard = {
  phase: string;
  title: string;
  copy: string;
  tone: StatusTone;
};
