/**
 * Portal navigation + demo data.
 * Nav lives here so PortalShell stays generic across Brand / Creator / Admin.
 * The `demo*` exports stand in for API responses until Phase 2 backend wiring;
 * their shapes mirror the planned API Resources.
 */

export type PortalKind =
  | 'brand'
  | 'creator'
  | 'admin'
  | 'employee'
  | 'opsadmin'
  | 'superadmin';

export interface PortalNavItem {
  title: string;
  href: string;
  icon: string; // lucide-react icon name
}

export interface PortalConfig {
  kind: PortalKind;
  label: string;
  basePath: string;
  nav: PortalNavItem[];
}

export const portals: Record<PortalKind, PortalConfig> = {
  brand: {
    kind: 'brand',
    label: 'Brand Portal',
    basePath: '/portal/brand',
    nav: [
      { title: 'Dashboard', href: '/portal/brand', icon: 'LayoutDashboard' },
      { title: 'Campaigns', href: '/portal/brand/campaigns', icon: 'Megaphone' },
      { title: 'Proposals', href: '/portal/brand/proposals', icon: 'FileText' },
      { title: 'Documents', href: '/portal/brand/documents', icon: 'FolderClosed' },
      { title: 'Notifications', href: '/portal/brand/notifications', icon: 'Bell' },
      { title: 'Profile', href: '/portal/brand/profile', icon: 'Settings' },
    ],
  },
  creator: {
    kind: 'creator',
    label: 'Creator Portal',
    basePath: '/portal/creator',
    nav: [
      { title: 'Dashboard', href: '/portal/creator', icon: 'LayoutDashboard' },
      { title: 'Campaigns', href: '/portal/creator/campaigns', icon: 'Megaphone' },
      { title: 'Applications', href: '/portal/creator/applications', icon: 'Send' },
      { title: 'Deliverables', href: '/portal/creator/deliverables', icon: 'PackageCheck' },
      { title: 'Portfolio', href: '/portal/creator/portfolio', icon: 'Images' },
      { title: 'Profile', href: '/portal/creator/profile', icon: 'Settings' },
    ],
  },
  admin: {
    kind: 'admin',
    label: 'Control Center',
    basePath: '/control-center',
    nav: [
      { title: 'Overview', href: '/control-center', icon: 'LayoutDashboard' },
      { title: 'Users', href: '/control-center/users', icon: 'Users' },
      { title: 'Brands', href: '/control-center/brands', icon: 'Building2' },
      { title: 'Creators', href: '/control-center/creators', icon: 'Sparkles' },
      { title: 'Campaigns', href: '/control-center/campaigns', icon: 'Megaphone' },
      { title: 'Announcements', href: '/control-center/announcements', icon: 'Megaphone' },
      { title: 'Hiring', href: '/control-center/hiring', icon: 'Briefcase' },
      { title: 'Activity Logs', href: '/control-center/activity', icon: 'ScrollText' },
    ],
  },

  // ── SAP-style role flows ──────────────────────────────────────
  employee: {
    kind: 'employee',
    label: 'Employee Portal',
    basePath: '/portal/employee',
    nav: [
      { title: 'Dashboard', href: '/portal/employee', icon: 'LayoutDashboard' },
      { title: 'Timesheet', href: '/portal/employee/timesheet', icon: 'Clock' },
      { title: 'Requisitions', href: '/portal/employee/requisitions', icon: 'ShoppingCart' },
      { title: 'Knowledge Base', href: '/portal/employee/knowledge-base', icon: 'BookOpen' },
      { title: 'Approvals', href: '/portal/employee/approvals', icon: 'ClipboardCheck' },
      { title: 'Notifications', href: '/portal/employee/notifications', icon: 'Bell' },
      { title: 'Profile', href: '/portal/employee/profile', icon: 'Settings' },
    ],
  },
  opsadmin: {
    kind: 'opsadmin',
    label: 'CEO Portal',
    basePath: '/portal/admin',
    nav: [
      { title: 'Overview', href: '/portal/admin', icon: 'LayoutDashboard' },
      { title: 'Sales & Loss', href: '/portal/admin/sales', icon: 'TrendingUp' },
      { title: 'Customers', href: '/portal/admin/customers', icon: 'Contact' },
      { title: 'Partnerships', href: '/portal/admin/partnerships', icon: 'Handshake' },
      { title: 'Contracts', href: '/portal/admin/contracts', icon: 'FileSignature' },
      { title: 'Employees', href: '/portal/admin/employees', icon: 'Briefcase' },
      { title: 'Payroll', href: '/portal/admin/payroll', icon: 'Wallet' },
      { title: 'General Journal', href: '/portal/admin/journal', icon: 'BookOpen' },
      { title: 'User Management', href: '/portal/admin/users', icon: 'Users' },
      { title: 'Profile', href: '/portal/admin/profile', icon: 'Settings' },
    ],
  },
  superadmin: {
    kind: 'superadmin',
    label: 'Super Admin',
    basePath: '/portal/super-admin',
    nav: [
      { title: 'Overview', href: '/portal/super-admin', icon: 'LayoutDashboard' },
      { title: 'Administrators', href: '/portal/super-admin/administrators', icon: 'ShieldCheck' },
      { title: 'System Config', href: '/portal/super-admin/configuration', icon: 'Server' },
      { title: 'Deployments', href: '/portal/super-admin/deployments', icon: 'Rocket' },
      { title: 'Reporting', href: '/portal/super-admin/reporting', icon: 'BarChart3' },
      { title: 'Security', href: '/portal/super-admin/security', icon: 'Lock' },
      { title: 'Settings', href: '/portal/super-admin/settings', icon: 'Settings' },
    ],
  },
};

// ── Demo data (API-shaped) ──────────────────────────────────────

export type CampaignStatus = 'draft' | 'in_review' | 'active' | 'completed';

export interface DemoCampaign {
  id: string;
  name: string;
  status: CampaignStatus;
  budget: string;
  creators: number;
  updatedAt: string;
}

export const demoBrandCampaigns: DemoCampaign[] = [
  { id: 'c_01', name: 'Summer Launch — Cleah Shop', status: 'active', budget: '₱450,000', creators: 12, updatedAt: '2h ago' },
  { id: 'c_02', name: 'Q3 Awareness Push', status: 'in_review', budget: '₱280,000', creators: 6, updatedAt: '1d ago' },
  { id: 'c_03', name: 'Holiday Teaser', status: 'draft', budget: '₱120,000', creators: 0, updatedAt: '3d ago' },
  { id: 'c_04', name: 'Brand Refresh Series', status: 'completed', budget: '₱610,000', creators: 18, updatedAt: '2w ago' },
];

export const demoBrandStats = [
  { label: 'Active campaigns', value: '3', delta: '+1 this month' },
  { label: 'Creators engaged', value: '36', delta: '+8 this month' },
  { label: 'Proposals pending', value: '2', delta: 'Awaiting review' },
  { label: 'Total reach', value: '4.2M', delta: '+320K this month' },
];

export interface DemoApplication {
  id: string;
  campaign: string;
  brand: string;
  status: 'submitted' | 'shortlisted' | 'accepted' | 'declined';
  appliedAt: string;
}

export const demoCreatorApplications: DemoApplication[] = [
  { id: 'a_01', campaign: 'Summer Launch', brand: 'Cleah Shop', status: 'shortlisted', appliedAt: '5h ago' },
  { id: 'a_02', campaign: 'Fitness Reels Series', brand: 'Vertex', status: 'accepted', appliedAt: '2d ago' },
  { id: 'a_03', campaign: 'Travel Vlog Collab', brand: 'KC Travel', status: 'submitted', appliedAt: '4d ago' },
];

/** Editorial deliverable cards for the creator dashboard / deliverables page. */
export const demoCreatorDeliverables: {
  id: string; title: string; stage: string; fee: string; accent: string;
}[] = [
  { id: 'dl1', title: 'Acme Spatial Audio — 60s Hero Film', stage: 'Deliverable Uploaded', fee: '₱312,500', accent: 'from-rose-500 to-orange-400' },
  { id: 'dl2', title: 'Nordic Minimalist Desk Setup Reel', stage: 'In Review (Brand)', fee: '₱148,750', accent: 'from-amber-500 to-rose-500' },
  { id: 'dl3', title: '2026 Design Systems Breakdown', stage: 'Application Shortlisted', fee: '₱225,000', accent: 'from-fuchsia-600 to-indigo-600' },
];

export const demoCreatorStats = [
  { label: 'Open applications', value: '3', delta: '1 shortlisted' },
  { label: 'Active deliverables', value: '2', delta: 'Due this week' },
  { label: 'Profile views', value: '1,240', delta: '+15% this month' },
  { label: 'Match score', value: '92', delta: 'Top 10% of network' },
];

export const demoNotifications = [
  { id: 'n_01', title: 'Proposal approved', body: 'Your Q3 Awareness proposal was approved.', time: '1h ago', unread: true },
  { id: 'n_02', title: 'New creator match', body: '4 creators matched your Summer Launch brief.', time: '3h ago', unread: true },
  { id: 'n_03', title: 'Deliverable submitted', body: 'A creator submitted a deliverable for review.', time: '1d ago', unread: false },
];

// ── SAP role-flow demo data (employee / admin / super admin) ─────

export const demoEmployeeStats = [
  { label: 'Hours this week', value: '32.5', delta: '7.5 remaining' },
  { label: 'Open requisitions', value: '2', delta: '1 awaiting approval' },
  { label: 'Pending approvals', value: '3', delta: 'Action needed' },
  { label: 'Unread notifications', value: '5', delta: '2 new today' },
];

export type FlowStatus = 'draft' | 'submitted' | 'in_review' | 'approved' | 'rejected';

export const demoTimesheet: {
  id: string; date: string; project: string; hours: number; status: FlowStatus;
}[] = [
  { id: 't1', date: 'Mon, Oct 6', project: 'Summer Launch — Cleah', hours: 8, status: 'approved' },
  { id: 't2', date: 'Tue, Oct 7', project: 'Q3 Awareness Push', hours: 7.5, status: 'approved' },
  { id: 't3', date: 'Wed, Oct 8', project: 'Brand Refresh', hours: 8, status: 'submitted' },
  { id: 't4', date: 'Thu, Oct 9', project: 'Internal — Training', hours: 9, status: 'draft' },
];

/** SAP CATS time-recording matrix rows (WBS elements), interactive on the
 *  employee timesheet page. */
export const demoSapTimesheet: {
  wbs: string; project: string; mon: number; tue: number; wed: number; thu: number; fri: number;
  status: 'Approved' | 'Submitted' | 'Draft';
}[] = [
  { wbs: 'WBS-1042-CORE', project: 'Multi-Tenant Auth & RBAC v3', mon: 8, tue: 7.5, wed: 8, thu: 8, fri: 6.5, status: 'Approved' },
  { wbs: 'WBS-2088-FIN', project: 'General Ledger Double-Entry Sync', mon: 0, tue: 0.5, wed: 0, thu: 0, fri: 1.5, status: 'Submitted' },
  { wbs: 'WBS-9001-OPS', project: 'Internal Sprint & Architecture Review', mon: 0, tue: 0, wed: 0, thu: 0, fri: 0, status: 'Draft' },
];

export const demoRequisitions: {
  id: string; title: string; vendor: string; amount: string; status: FlowStatus;
}[] = [
  { id: 'r1', title: 'Studio lighting kit', vendor: 'Vertex Supply', amount: '₱48,000', status: 'in_review' },
  { id: 'r2', title: 'Stock footage license', vendor: 'Lumen Media', amount: '₱12,500', status: 'approved' },
  { id: 'r3', title: 'Ad creative outsourcing', vendor: 'Monarch Co.', amount: '₱75,000', status: 'draft' },
];

export const demoKnowledgeBase = [
  { id: 'k1', title: 'How to submit a timesheet', category: 'Timesheets', reads: '1.2k' },
  { id: 'k2', title: 'Requisition approval policy', category: 'Procurement', reads: '860' },
  { id: 'k3', title: 'Brand asset guidelines', category: 'Creative', reads: '2.4k' },
  { id: 'k4', title: 'Expense reimbursement FAQ', category: 'Finance', reads: '540' },
];

export const demoEmployeeApprovals: {
  id: string; item: string; type: string; step: string; status: FlowStatus;
}[] = [
  { id: 'a1', item: 'Requisition #r1 — Studio lighting kit', type: 'Requisition', step: 'Manager review', status: 'in_review' },
  { id: 'a2', item: 'Timesheet — Wed, Oct 8', type: 'Timesheet', step: 'Manager review', status: 'submitted' },
  { id: 'a3', item: 'Requisition #r3 — Ad creative', type: 'Requisition', step: 'Finance review', status: 'draft' },
];

export const demoAdminStats = [
  { label: 'Active users', value: '1,284', delta: '+42 this week' },
  { label: 'Open incidents', value: '3', delta: '1 critical' },
  { label: 'Workflows live', value: '18', delta: '2 in testing' },
  { label: 'System uptime', value: '99.9%', delta: 'Last 30 days' },
];

export const demoAdminUsers: {
  id: string; name: string; email: string; role: string; status: 'active' | 'pending' | 'suspended';
}[] = [
  { id: 'u1', name: 'Alex Rivera', email: 'alex@kc.example', role: 'employee', status: 'active' },
  { id: 'u2', name: 'Jordan Cruz', email: 'jordan@kc.example', role: 'employee', status: 'pending' },
  { id: 'u3', name: 'Maria Santos', email: 'maria@kc.example', role: 'admin', status: 'active' },
  { id: 'u4', name: 'Niel Martinez', email: 'niel@kc.example', role: 'employee', status: 'suspended' },
];

export const demoWorkflows: {
  id: string; name: string; stage: 'configure' | 'test' | 'deploy' | 'review' | 'live';
}[] = [
  { id: 'w1', name: 'Requisition approval (2-step)', stage: 'live' },
  { id: 'w2', name: 'Onboarding — new employee', stage: 'deploy' },
  { id: 'w3', name: 'Expense reimbursement', stage: 'test' },
  { id: 'w4', name: 'Vendor onboarding', stage: 'configure' },
];

export const demoSuperStats = [
  { label: 'Administrators', value: '7', delta: '2 super admins' },
  { label: 'Environments', value: '3', delta: 'Dev · Staging · Prod' },
  { label: 'Pending deployments', value: '1', delta: 'Awaiting review' },
  { label: 'Security alerts', value: '0', delta: 'All clear' },
];

export const demoAdministrators: {
  id: string; name: string; email: string; level: 'Admin' | 'Super Admin'; lastActive: string;
}[] = [
  { id: 'ad1', name: 'Maria Santos', email: 'maria@kc.example', level: 'Super Admin', lastActive: '2m ago' },
  { id: 'ad2', name: 'Rey Mark Tinaja', email: 'rey@kc.example', level: 'Super Admin', lastActive: '1h ago' },
  { id: 'ad3', name: 'Angela Caido', email: 'angela@kc.example', level: 'Admin', lastActive: '3h ago' },
  { id: 'ad4', name: 'John Eric Agudo', email: 'john@kc.example', level: 'Admin', lastActive: '1d ago' },
];

export const demoDeployments: {
  id: string; change: string; env: string; stage: 'configure' | 'test' | 'deploy' | 'review' | 'complete';
}[] = [
  { id: 'd1', change: 'New requisition workflow', env: 'Production', stage: 'review' },
  { id: 'd2', change: 'S/4HANA console upgrade', env: 'Staging', stage: 'test' },
  { id: 'd3', change: 'Role & permission matrix v2', env: 'Production', stage: 'complete' },
];

// ── CEO cockpit demo data (admin / CEO portal) ───────────────────
// Branding + website-build agency. Currency: Philippine peso. These shapes
// mirror the planned Finance / HR / CRM API Resources (Phase 2 wiring).

/** Top-line financial KPIs for the CEO overview (KC ecosystem figures). */
export const demoCeoStats = [
  { label: 'KC Ecosystem Revenue', value: '₱14,820,000', delta: '1,000+ Brands Served' },
  { label: 'Creator & Media Payouts', value: '₱6,410,000', delta: '500+ Vetted Creators' },
  { label: 'Multi-Company EBITDA', value: '₱5,180,000', delta: 'KC Digital + Travel + Shop' },
  { label: 'Core HQ Team', value: '6 Specialists', delta: 'Surallah, South Cotabato' },
];

/** Cash in / out snapshot for the current month. */
export const demoCashflow = [
  { label: 'Cash in (MTD)', value: '₱1.86M', delta: '14 invoices paid' },
  { label: 'Cash out (MTD)', value: '₱1.23M', delta: 'Payroll + vendors' },
  { label: 'Outstanding AR', value: '₱640,000', delta: '6 invoices due' },
  { label: 'Cash runway', value: '14 mo', delta: 'At current burn' },
];

export type DealStatus = 'won' | 'lost' | 'pending' | 'negotiation';

export const demoSales: {
  id: string; client: string; service: string; amount: string; status: DealStatus; closedAt: string;
}[] = [
  { id: 's1', client: 'Cleah Shop', service: 'Brand identity + Shopify build', amount: '₱620,000', status: 'won', closedAt: 'Oct 3' },
  { id: 's2', client: 'Vertex Fitness', service: 'Website redesign', amount: '₱340,000', status: 'won', closedAt: 'Sep 28' },
  { id: 's3', client: 'Monarch Co.', service: 'Full rebranding package', amount: '₱510,000', status: 'negotiation', closedAt: '—' },
  { id: 's4', client: 'Lumen Media', service: 'Landing page + ad creatives', amount: '₱180,000', status: 'lost', closedAt: 'Sep 20' },
  { id: 's5', client: 'KC Travel', service: 'Booking platform build', amount: '₱1,250,000', status: 'pending', closedAt: '—' },
  { id: 's6', client: 'Harbor Cafe', service: 'Logo + menu + site', amount: '₱95,000', status: 'won', closedAt: 'Oct 8' },
];

export const demoLosses: {
  id: string; source: string; reason: string; amount: string; date: string;
}[] = [
  { id: 'ls1', source: 'Lumen Media', reason: 'Lost pitch — client chose cheaper bid', amount: '₱180,000', date: 'Sep 20' },
  { id: 'ls2', source: 'Orbit Co. (refund)', reason: 'Project cancelled mid-discovery', amount: '₱140,000', date: 'Sep 12' },
  { id: 'ls3', source: 'Write-off', reason: 'Unpaid invoice over 90 days', amount: '₱86,000', date: 'Aug 30' },
  { id: 'ls4', source: 'Rework', reason: 'Scope miss — no extra billing', amount: '₱54,000', date: 'Aug 18' },
];

export const demoCustomers: {
  id: string; name: string; contact: string; projects: number; lifetime: string; status: 'active' | 'pending' | 'suspended';
}[] = [
  { id: 'cu1', name: 'Cleah Shop', contact: 'team@cleah.example', projects: 5, lifetime: '₱1.9M', status: 'active' },
  { id: 'cu2', name: 'Vertex Fitness', contact: 'ops@vertex.example', projects: 3, lifetime: '₱820,000', status: 'active' },
  { id: 'cu3', name: 'KC Travel', contact: 'hello@kctravel.example', projects: 2, lifetime: '₱1.4M', status: 'active' },
  { id: 'cu4', name: 'Harbor Cafe', contact: 'owner@harbor.example', projects: 1, lifetime: '₱95,000', status: 'pending' },
  { id: 'cu5', name: 'Monarch Co.', contact: 'brand@monarch.example', projects: 0, lifetime: '₱0', status: 'pending' },
  { id: 'cu6', name: 'Orbit Co.', contact: 'team@orbit.example', projects: 1, lifetime: '₱210,000', status: 'suspended' },
];

export const demoPartnerships: {
  id: string; partner: string; type: string; since: string; value: string; status: 'active' | 'pending' | 'completed';
}[] = [
  { id: 'p1', partner: 'Vertex Supply', type: 'Equipment + studio vendor', since: '2023', value: '₱480,000/yr', status: 'active' },
  { id: 'p2', partner: 'Lumen Media', type: 'Media buying agency', since: '2024', value: 'Revenue share', status: 'active' },
  { id: 'p3', partner: 'PayGate PH', type: 'Payments integration', since: '2024', value: '2.1% per txn', status: 'active' },
  { id: 'p4', partner: 'Northwind Hosting', type: 'Cloud + hosting reseller', since: '2025', value: '₱15,000/mo', status: 'pending' },
  { id: 'p5', partner: 'Studio Ko', type: 'Photography collab', since: '2022', value: 'Project-based', status: 'completed' },
];

export type ContractStatus = 'active' | 'pending' | 'expired' | 'completed';

export const demoContracts: {
  id: string; title: string; party: string; value: string; start: string; end: string; status: ContractStatus;
}[] = [
  { id: 'ct1', title: 'Retainer — Cleah Shop', party: 'Cleah Shop', value: '₱120,000/mo', start: 'Jan 2025', end: 'Dec 2025', status: 'active' },
  { id: 'ct2', title: 'Website build — KC Travel', party: 'KC Travel', value: '₱1,250,000', start: 'Sep 2025', end: 'Feb 2026', status: 'active' },
  { id: 'ct3', title: 'Rebranding — Monarch Co.', party: 'Monarch Co.', value: '₱510,000', start: '—', end: '—', status: 'pending' },
  { id: 'ct4', title: 'SEO retainer — Vertex', party: 'Vertex Fitness', value: '₱45,000/mo', start: 'Mar 2024', end: 'Mar 2025', status: 'expired' },
  { id: 'ct5', title: 'Logo + site — Harbor Cafe', party: 'Harbor Cafe', value: '₱95,000', start: 'Aug 2025', end: 'Oct 2025', status: 'completed' },
];

export const demoEmployees: {
  id: string; name: string; role: string; department: string; salary: string; status: 'active' | 'pending' | 'suspended';
}[] = [
  { id: 'e1', name: 'Maria Santos', role: 'Operations Lead', department: 'Operations', salary: '₱85,000/mo', status: 'active' },
  { id: 'e2', name: 'Alex Rivera', role: 'Senior Designer', department: 'Creative', salary: '₱62,000/mo', status: 'active' },
  { id: 'e3', name: 'Jordan Cruz', role: 'Web Developer', department: 'Engineering', salary: '₱70,000/mo', status: 'active' },
  { id: 'e4', name: 'Angela Caido', role: 'Account Manager', department: 'Sales', salary: '₱55,000/mo', status: 'active' },
  { id: 'e5', name: 'John Eric Agudo', role: 'Copywriter', department: 'Creative', salary: '₱48,000/mo', status: 'pending' },
  { id: 'e6', name: 'Niel Martinez', role: 'Junior Developer', department: 'Engineering', salary: '₱38,000/mo', status: 'suspended' },
];

/** Payroll in (funding allocated) vs out (disbursed) for the current cycle. */
export const demoPayrollSummary = [
  { label: 'Payroll in (funded)', value: '₱1.00M', delta: 'Cycle budget allocated' },
  { label: 'Payroll out (gross)', value: '₱980,000', delta: 'Oct 1–15 · 18 staff' },
  { label: 'Taxes & deductions', value: '₱176,400', delta: 'SSS · PhilHealth · tax' },
  { label: 'Net disbursed', value: '₱803,600', delta: 'Paid to employees' },
];

export const demoPayrollRuns: {
  id: string; period: string; employees: number; gross: string; net: string; status: FlowStatus;
}[] = [
  { id: 'pr1', period: 'Oct 1–15, 2025', employees: 18, gross: '₱980,000', net: '₱803,600', status: 'in_review' },
  { id: 'pr2', period: 'Sep 16–30, 2025', employees: 18, gross: '₱975,000', net: '₱799,500', status: 'approved' },
  { id: 'pr3', period: 'Sep 1–15, 2025', employees: 17, gross: '₱910,000', net: '₱746,200', status: 'approved' },
  { id: 'pr4', period: 'Aug 16–31, 2025', employees: 17, gross: '₱908,000', net: '₱744,560', status: 'approved' },
];

// ── General Journal (double-entry bookkeeping) ───────────────────
// Every transaction is recorded as a journal entry whose total debits
// must equal its total credits. Amounts are plain numbers (pesos).

/** Format a peso amount with thousands separators, e.g. 980000 → "₱980,000". */
export function peso(amount: number): string {
  return '₱' + amount.toLocaleString('en-US');
}

export type JournalCategory = 'Payroll' | 'Revenue' | 'Expense' | 'Loss' | 'Other';

export interface JournalLine {
  account: string;
  /** Chart-of-accounts code (e.g. 1100) shown in the executive ledger. */
  code?: string;
  debit?: number;
  credit?: number;
}

export interface JournalEntry {
  id: string;
  date: string;
  ref: string;
  memo: string;
  category: JournalCategory;
  lines: JournalLine[];
}

export const demoJournal: JournalEntry[] = [
  {
    id: 'je014',
    date: 'Oct 15, 2025',
    ref: 'JE-2025-014',
    memo: 'To record payroll for the Oct 1–15 cycle (18 employees).',
    category: 'Payroll',
    lines: [
      { account: 'Salaries & Wages Expense', code: '6100', debit: 980000 },
      { account: 'Cash in Bank', code: '1010', credit: 803600 },
      { account: 'Withholding Tax Payable', code: '2110', credit: 96400 },
      { account: 'SSS / PhilHealth / Pag-IBIG Payable', code: '2120', credit: 80000 },
    ],
  },
  {
    id: 'je013',
    date: 'Oct 3, 2025',
    ref: 'JE-2025-013',
    memo: 'Collection of payment — Cleah Shop (brand identity + Shopify build).',
    category: 'Revenue',
    lines: [
      { account: 'Cash in Bank', code: '1010', debit: 620000 },
      { account: 'Service Revenue', code: '4010', credit: 620000 },
    ],
  },
  {
    id: 'je012',
    date: 'Sep 29, 2025',
    ref: 'JE-2025-012',
    memo: 'Billed KC Travel for booking platform build (on account).',
    category: 'Revenue',
    lines: [
      { account: 'Accounts Receivable', code: '1100', debit: 1250000 },
      { account: 'Service Revenue', code: '4010', credit: 1250000 },
    ],
  },
  {
    id: 'je011',
    date: 'Sep 15, 2025',
    ref: 'JE-2025-011',
    memo: 'Purchased studio lighting equipment from Vertex Supply (cash).',
    category: 'Expense',
    lines: [
      { account: 'Office & Studio Equipment', code: '1500', debit: 120000 },
      { account: 'Cash in Bank', code: '1010', credit: 120000 },
    ],
  },
  {
    id: 'je010',
    date: 'Aug 30, 2025',
    ref: 'JE-2025-010',
    memo: 'Write-off of Orbit Co. receivable unpaid over 90 days.',
    category: 'Loss',
    lines: [
      { account: 'Bad Debts Expense', code: '6400', debit: 86000 },
      { account: 'Accounts Receivable', code: '1100', credit: 86000 },
    ],
  },
];
