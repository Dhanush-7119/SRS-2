export type PageRoute =
  | 'platform'
  | 'lead-to-cash'
  | 'modules'
  | 'governance-rules'
  | 'business-value'
  | 'pricing';

export type ModalType = 'sign-in' | 'schedule-demo' | 'get-started' | null;

export interface BantPillar {
  id: string;
  label: string;
  detail: string;
  points: number;
}

export interface ModuleSpec {
  id: string;
  name: string;
  shortDesc: string;
  iconName:
    | 'UserSearch'
    | 'TrendingUp'
    | 'FileSpreadsheet'
    | 'PackageCheck'
    | 'ReceiptText'
    | 'Wallet'
    | 'CalendarClock'
    | 'ShieldCheck';
  gateLink: string;
  primaryOwner: string;
  slaTarget: string;
  capabilities: string[];
  entities: string[];
  guardrailRule: string;
}

export interface GateSpec {
  gateNumber: string;
  title: string;
  shortDesc: string;
  statusLabel: string;
  isFinal?: boolean;
  ownerRole: string;
  slaWindow: string;
  preconditions: string[];
  automatedChecks: string[];
  outputArtifact: string;
}

export interface RbacTier {
  tier: number;
  role: string;
  scope: string;
  highlight?: 'electric' | 'amber';
  permissions: {
    leads: string;
    opportunities: string;
    cpq: string;
    orders: string;
    invoicing: string;
    revenueLedger: string;
    auditLogs: string;
  };
}

export const BANT_PILLARS: BantPillar[] = [
  { id: 'budget', label: 'Budget', detail: '$450K Approved', points: 25 },
  { id: 'authority', label: 'Authority', detail: 'VP Engineering & CFO', points: 22 },
  { id: 'need', label: 'Need', detail: 'CPQ + RevRec Sync', points: 20 },
  { id: 'timeline', label: 'Timeline', detail: 'Q3 Go-Live (< 45d)', points: 17 },
];

export const KPI_METRICS = [
  {
    value: '100%',
    badge: 'ZERO GAPS',
    badgeTone: 'blue' as const,
    title: 'Audit & State Traceability',
    description: 'Immutable event logs across every lead, quote, order, and invoice.',
  },
  {
    value: '< 48h',
    badge: 'VELOCITY',
    badgeTone: 'amber' as const,
    title: 'Quote-to-Order Turnaround',
    description: 'Automated CPQ guardrails and one-click sales order conversion.',
  },
  {
    value: '10x',
    badge: 'PIPELINE',
    badgeTone: 'blue' as const,
    title: 'Qualified Pipeline Velocity',
    description: 'Explainable 0–100 BANT scoring routes high-intent deals instantly.',
  },
  {
    value: '100%',
    badge: 'FINANCE',
    badgeTone: 'amber' as const,
    title: 'Reconciled Earned Revenue',
    description: 'Deterministic ASC 606 ledger sync from fulfilment to cash.',
  },
];

export const ENTERPRISE_PARTNERS = [
  { name: 'COLAKIN', icon: 'Hub' as const },
  { name: 'APEX DYNAMICS', icon: 'Box' as const },
  { name: 'VERIDIAN', icon: 'Shield' as const },
  { name: 'NEXUS FIN', icon: 'Landmark' as const },
  { name: 'QUANTUM', icon: 'Truck' as const },
  { name: 'MERIDIAN', icon: 'Activity' as const },
];

export const DEX_MODULES: ModuleSpec[] = [
  {
    id: 'lead-hub',
    name: 'Lead Hub',
    shortDesc: 'Omnichannel capture with real-time duplicate protection and domain enrichment.',
    iconName: 'UserSearch',
    gateLink: 'GATE 01',
    primaryOwner: 'Sales Development (SDR)',
    slaTarget: '< 15m initial triage',
    capabilities: [
      'Fuzzy domain, email, and legal entity deduplication on ingest',
      'Automated firmographic enrichment and territory matching',
      'Explainable 0–100 intent and BANT scoring with zero black-box weights',
    ],
    entities: ['LeadRecord', 'DomainFingerprint', 'RoutingRule', 'CaptureEvent'],
    guardrailRule: 'Blocks duplicate account creation when domain similarity ≥ 92% or active opportunity exists.',
  },
  {
    id: 'opportunity-engine',
    name: 'Opportunity Engine',
    shortDesc: 'Explainable BANT qualification, stage-gate enforcement, and deal velocity tracking.',
    iconName: 'TrendingUp',
    gateLink: 'GATE 02',
    primaryOwner: 'Account Executive',
    slaTarget: '100% BANT verification before Gate 03',
    capabilities: [
      'Deterministic 4-pillar BANT weighting (Budget, Authority, Need, Timeline)',
      'Mandatory stakeholder mapping for deals exceeding $100K ACV',
      'Real-time velocity telemetry and stale-stage SLA escalation',
    ],
    entities: ['Opportunity', 'BantAssessment', 'StakeholderRole', 'StageTransition'],
    guardrailRule: 'Prevents progression to Commercial Quoting until composite BANT score meets threshold (≥ 60).',
  },
  {
    id: 'commercial-quoting',
    name: 'Commercial Quoting (CPQ)',
    shortDesc: 'Dynamic pricing tiers, margin guardrails, and automated multi-level approvals.',
    iconName: 'FileSpreadsheet',
    gateLink: 'GATE 03',
    primaryOwner: 'Sales Director',
    slaTarget: '< 48h quote approval cycle',
    capabilities: [
      'Multi-year ramp pricing, volume tiering, and bundle dependency validation',
      'Automated margin floor checks routing exceptions to Sales Director',
      'SHA-256 cryptographic lock upon customer signature',
    ],
    entities: ['QuoteHeader', 'QuoteLineItem', 'MarginPolicy', 'ApprovalChain'],
    guardrailRule: 'Discounts above 15% automatically require Level-4 Sales Director & Level-3 Finance sign-off.',
  },
  {
    id: 'orders-fulfilment',
    name: 'Orders & Fulfilment',
    shortDesc: 'One-click quote-to-order conversion with deterministic provisioning milestones.',
    iconName: 'PackageCheck',
    gateLink: 'GATE 04',
    primaryOwner: 'Revenue Operations',
    slaTarget: 'Zero-touch order generation (< 2s)',
    capabilities: [
      'Immutable one-click conversion from countersigned quote to Sales Order',
      'Milestone-based provisioning hooks for enterprise onboarding teams',
      'Change-order versioning with full parent-child lineage',
    ],
    entities: ['SalesOrder', 'FulfilmentMilestone', 'EntitlementGrant', 'ProvisioningLog'],
    guardrailRule: 'Rejects manual SKU edits on signed orders; all scope updates require formal amendment workflow.',
  },
  {
    id: 'billing-invoices',
    name: 'Billing & Invoices',
    shortDesc: 'Gapless sequential numbering, tax compliance, and automated dunning schedules.',
    iconName: 'ReceiptText',
    gateLink: 'GATE 05',
    primaryOwner: 'Finance Controller',
    slaTarget: '100% gapless sequence compliance',
    capabilities: [
      'Atomic gapless sequential invoice numbering per legal entity & fiscal year',
      'Multi-jurisdiction VAT/GST/Sales Tax calculation and PDF/A archival',
      'Deterministic payment terms, credit memo linkage, and SLA dunning alerts',
    ],
    entities: ['InvoiceDocument', 'SequenceCounter', 'TaxLine', 'CreditNote'],
    guardrailRule: 'Issued invoices are cryptographically immutable; corrections strictly emit linked credit memos.',
  },
  {
    id: 'earned-revenue',
    name: 'Earned Revenue Ledger',
    shortDesc: 'Real-time revenue recognition schedules reconciled directly with cash settlement.',
    iconName: 'Wallet',
    gateLink: 'GATE 06',
    primaryOwner: 'Finance Controller',
    slaTarget: 'T+0 sub-ledger reconciliation',
    capabilities: [
      'Automated ASC 606 / IFRS 15 performance obligation allocation',
      'Daily earned vs. deferred revenue waterfall synchronized with cash receipts',
      'Audit-ready journal export with direct traceability back to source Lead ID',
    ],
    entities: ['RevenueSchedule', 'PerformanceObligation', 'JournalEntry', 'CashSettlement'],
    guardrailRule: 'Prevents period close if unallocated contract obligations or unmatched cash variances exist.',
  },
  {
    id: 'calendar-timeline',
    name: 'Calendar & Timeline',
    shortDesc: 'Clash-free executive scheduling, SLA timers, and renewal milestone alerts.',
    iconName: 'CalendarClock',
    gateLink: 'CROSS-GATE',
    primaryOwner: 'Account Executive',
    slaTarget: '0 double-booked executive reviews',
    capabilities: [
      'Atomic calendar slot locking across deal rooms and executive sponsors',
      'Automated SLA countdown timers on Hot leads (≥ 60) and expiring quotes',
      '90/60/30-day renewal and expansion timeline orchestration',
    ],
    entities: ['ScheduledReview', 'SlaTimer', 'AvailabilityLock', 'RenewalTrigger'],
    guardrailRule: 'Enforces resource lock check prior to confirming executive sign-off or handoff sessions.',
  },
  {
    id: 'governance-roles',
    name: 'Governance & Roles',
    shortDesc: '7-tier RBAC matrix, cryptographic audit trails, and strict document integrity.',
    iconName: 'ShieldCheck',
    gateLink: 'CONTROL PLANE',
    primaryOwner: 'Super Admin',
    slaTarget: '100% immutable audit coverage',
    capabilities: [
      'Strict separation of duties between commercial sales and financial settlement',
      'Field-level masking and permission guards across all 7 enterprise tiers',
      'Append-only cryptographic audit stream exportable by External Auditors',
    ],
    entities: ['RbacPolicy', 'RoleAssignment', 'AuditEvent', 'IntegrityHash'],
    guardrailRule: 'No single actor can both approve commercial margin overrides and settle revenue invoices.',
  },
];

export const EXECUTION_GATES: GateSpec[] = [
  {
    gateNumber: 'GATE 01',
    title: 'Capture & Duplicate Check',
    shortDesc: 'Instant domain & entity deduplication on ingest.',
    statusLabel: 'VERIFIED',
    ownerRole: 'Sales Development (SDR)',
    slaWindow: 'Instant (< 200ms)',
    preconditions: ['Valid corporate domain or CRM ingest payload', 'Source attribution tag assigned'],
    automatedChecks: [
      'Fuzzy domain & legal entity matching against active accounts',
      'Sanctions & restricted territory screening',
      'Initial firmographic enrichment & territory assignment',
    ],
    outputArtifact: 'Verified Lead Record (LD-ID) with zero ownership conflicts',
  },
  {
    gateNumber: 'GATE 02',
    title: 'Opportunity Scoring & BANT',
    shortDesc: '0–100 explainable scoring across 4 pillars.',
    statusLabel: 'QUALIFIED',
    ownerRole: 'Account Executive',
    slaWindow: '< 24h qualification SLA',
    preconditions: ['Lead passes Gate 01 duplicate protection', 'Primary buyer persona identified'],
    automatedChecks: [
      'Budget, Authority, Need, and Timeline weighted evaluation (0–100)',
      'HOT (≥ 60) routes to dedicated AE with instant SLA timer',
      'WARM (30–59) enters SDR enrichment queue',
    ],
    outputArtifact: 'Qualified Opportunity (OPP-ID) with transparent BANT scorecard',
  },
  {
    gateNumber: 'GATE 03',
    title: 'Commercial Quoting',
    shortDesc: 'CPQ pricing rules & margin lock.',
    statusLabel: 'APPROVED',
    ownerRole: 'Sales Director',
    slaWindow: '< 48h approval turnaround',
    preconditions: ['Opportunity score ≥ 60 or Director override logged', 'SKU catalog & term length selected'],
    automatedChecks: [
      'Automated tier volume discounting and SKU compatibility check',
      'Margin floor validation with multi-tier approval routing',
      'SHA-256 document hash generated on quote lock',
    ],
    outputArtifact: 'Countersigned Commercial Quote (QT-ID)',
  },
  {
    gateNumber: 'GATE 04',
    title: 'One-Click Sales Order',
    shortDesc: 'Signed quote converts to immutable order.',
    statusLabel: 'FULFILLED',
    ownerRole: 'Revenue Operations',
    slaWindow: 'Immediate on e-signature',
    preconditions: ['Quote state = SIGNED with valid integrity hash', 'Billing contact & PO number verified'],
    automatedChecks: [
      'One-click conversion transferring exact SKUs, terms, and pricing',
      'Provisioning milestone schedule creation',
      'Entitlement & onboarding calendar lock',
    ],
    outputArtifact: 'Immutable Sales Order (SO-ID)',
  },
  {
    gateNumber: 'GATE 05',
    title: 'Gapless Invoicing',
    shortDesc: 'Sequential tax-compliant invoice generation.',
    statusLabel: 'ISSUED',
    ownerRole: 'Finance Controller',
    slaWindow: 'Same-day billing trigger',
    preconditions: ['Fulfilment milestone marked COMPLETE', 'Tax jurisdiction profile validated'],
    automatedChecks: [
      'Atomic gapless sequential invoice number assignment',
      'Jurisdictional tax calculation & legal entity header binding',
      'Automated delivery & payment term tracking',
    ],
    outputArtifact: 'Tax-Compliant Sequential Invoice (INV-ID)',
  },
  {
    gateNumber: 'GATE 06',
    title: 'Earned Revenue Settlement',
    shortDesc: 'Automated ledger reconciliation & cash match.',
    statusLabel: 'SETTLED',
    isFinal: true,
    ownerRole: 'Finance Controller',
    slaWindow: 'T+0 Ledger Sync',
    preconditions: ['Invoice issued & cash settlement matched', 'Performance obligations active'],
    automatedChecks: [
      'ASC 606 / IFRS 15 daily earned vs. deferred allocation',
      'Bank cash receipt reconciliation against invoice balance',
      'Immutable audit packet sealed for External Auditor review',
    ],
    outputArtifact: 'Reconciled Earned Revenue Journal (REV-ID)',
  },
];

export const RBAC_TIERS: RbacTier[] = [
  {
    tier: 1,
    role: 'Super Admin',
    scope: 'Full System & Audit Keys',
    highlight: 'electric',
    permissions: {
      leads: 'Full Admin',
      opportunities: 'Full Admin',
      cpq: 'Config & Policy',
      orders: 'Full Admin',
      invoicing: 'Config Only',
      revenueLedger: 'Read + Key Audit',
      auditLogs: 'Export + Verify',
    },
  },
  {
    tier: 2,
    role: 'Revenue Operations',
    scope: 'Rulebooks & Territory Config',
    permissions: {
      leads: 'Read / Reassign',
      opportunities: 'Read / Stage Config',
      cpq: 'Pricebook & Rules',
      orders: 'Convert & Provision',
      invoicing: 'Read Only',
      revenueLedger: 'Read Only',
      auditLogs: 'Operational View',
    },
  },
  {
    tier: 3,
    role: 'Finance Controller',
    scope: 'Invoicing & Earned Revenue',
    permissions: {
      leads: 'Read Only',
      opportunities: 'Read Only',
      cpq: 'Margin Sign-Off',
      orders: 'Billing Hold / Release',
      invoicing: 'Issue & Credit Memo',
      revenueLedger: 'Post & Reconcile',
      auditLogs: 'Financial Export',
    },
  },
  {
    tier: 4,
    role: 'Sales Director',
    scope: 'Discount & Margin Overrides',
    permissions: {
      leads: 'Team Territory',
      opportunities: 'Team Override',
      cpq: 'Approve Discounts',
      orders: 'Read Team Orders',
      invoicing: 'Read Status',
      revenueLedger: 'Summary View',
      auditLogs: 'Team Activity',
    },
  },
  {
    tier: 5,
    role: 'Account Executive',
    scope: 'Opportunity & CPQ Execution',
    permissions: {
      leads: 'Accept / Qualify',
      opportunities: 'Create & Advance',
      cpq: 'Generate Quotes',
      orders: 'Submit Conversion',
      invoicing: 'View Paid Status',
      revenueLedger: 'None',
      auditLogs: 'Own Deals',
    },
  },
  {
    tier: 6,
    role: 'Sales Development (SDR)',
    scope: 'Lead Capture & BANT Triage',
    permissions: {
      leads: 'Create & Enrich',
      opportunities: 'Handoff Draft',
      cpq: 'None',
      orders: 'None',
      invoicing: 'None',
      revenueLedger: 'None',
      auditLogs: 'Own Captures',
    },
  },
  {
    tier: 7,
    role: 'External Auditor',
    scope: 'Read-Only Immutable Logs',
    highlight: 'amber',
    permissions: {
      leads: 'Read Only',
      opportunities: 'Read Only',
      cpq: 'Read Hash & History',
      orders: 'Read Only',
      invoicing: 'Read Sequence',
      revenueLedger: 'Read & Trace',
      auditLogs: 'Full Immutable Read',
    },
  },
];

export const READINESS_FEATURES = [
  {
    iconName: 'Layers' as const,
    title: '7 Distinct RBAC Tiers',
    description:
      'Granular field-level permissions separating sales execution from financial settlement.',
  },
  {
    iconName: 'CopyCheck' as const,
    title: 'Live Duplicate Protection',
    description:
      'Real-time fuzzy matching prevents conflicting account ownership and split commissions.',
  },
  {
    iconName: 'CalendarCheck' as const,
    title: 'Calendar Clash Prevention',
    description:
      'Deterministic scheduling locks prevent double-booked executive reviews and handoffs.',
  },
  {
    iconName: 'BadgeCheck' as const,
    title: 'Strict Document Integrity',
    description:
      'Cryptographic hashing ensures signed quotes and issued invoices cannot be silently altered.',
  },
  {
    iconName: 'ShieldCheck' as const,
    title: 'WCAG 2.1 AA & Encryption',
    description:
      'Accessible enterprise UI backed by AES-256 encryption at rest and TLS 1.3 in transit.',
  },
  {
    iconName: 'FileUp' as const,
    title: 'Rapid CSV/Excel Migration',
    description:
      'Schema-validated bulk ingestion migrates legacy CRM pipelines in under an hour.',
  },
];

export const CUSTOMER_OUTCOMES = [
  {
    company: 'Apex Dynamics',
    sector: 'Global Industrial Automation',
    headline: 'Reduced Quote-to-Order cycle from 9 days to 19 hours',
    metric: '19h Turnaround',
    detail:
      'Replaced disconnected spreadsheets and manual CPQ approvals with Gate 03 automated margin guardrails across 140 enterprise AEs.',
    author: 'Elena Rostova',
    role: 'VP of Revenue Operations, Apex Dynamics',
  },
  {
    company: 'Veridian Systems',
    sector: 'Enterprise Cloud Infrastructure',
    headline: 'Eliminated 100% of invoice sequence gaps prior to IPO audit',
    metric: '0 Audit Exceptions',
    detail:
      'Unified Gate 05 gapless invoicing with Gate 06 ASC 606 earned revenue schedules, saving 320 controller hours per quarterly close.',
    author: 'Marcus Vance',
    role: 'Chief Financial Officer, Veridian Systems',
  },
  {
    company: 'Nexus FinTech',
    sector: 'Institutional Treasury Software',
    headline: 'Increased qualified enterprise pipeline velocity by 3.4x in two quarters',
    metric: '+240% Qualified ACV',
    detail:
      'Deployed explainable 0–100 BANT scoring and instant duplicate protection to route high-intent inbound accounts in under 12 minutes.',
    author: 'Priya Subramanian',
    role: 'SVP Global Sales, Nexus FinTech',
  },
];

export const PRICING_TIERS = [
  {
    id: 'growth',
    name: 'Growth Core',
    subtitle: 'For scaling B2B revenue teams formalizing deterministic Lead-to-Cash.',
    monthlyPrice: 2400,
    annualPrice: 1950,
    seatSummary: 'Up to 25 active seats across Tiers 2–6',
    highlighted: false,
    ctaLabel: 'Get Started',
    features: [
      'Lead Hub with live duplicate & domain protection',
      'Opportunity Engine with 0–100 BANT scoring',
      'Commercial Quoting (CPQ) with 2-level margin rules',
      'One-click Sales Order conversion',
      'Standard CSV/Excel migration toolkit',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Autonomous',
    subtitle: 'Full 6-Gate Lead-to-Cash engine with gapless billing and RevRec ledger.',
    monthlyPrice: 6800,
    annualPrice: 5500,
    seatSummary: 'Up to 150 seats across all 7 RBAC Tiers',
    highlighted: true,
    ctaLabel: 'Schedule Executive Demo',
    features: [
      'All 8 DeX Sales Modules including Earned Revenue Ledger',
      'Gapless sequential invoicing & multi-entity tax rules',
      '7-Tier RBAC matrix with External Auditor read-only portal',
      'Cryptographic SHA-256 quote & invoice integrity',
      'Clash-free executive calendar scheduling & SLA timers',
      'Dedicated RevOps onboarding architect (< 14 days)',
    ],
  },
  {
    id: 'sovereign',
    name: 'Global Sovereign',
    subtitle: 'Custom multi-region deployment for regulated global enterprises.',
    monthlyPrice: null,
    annualPrice: null,
    seatSummary: 'Unlimited global seats & multi-subsidiary ledgers',
    highlighted: false,
    ctaLabel: 'Request Pilot',
    features: [
      'Single-tenant VPC or sovereign cloud isolation',
      'Custom ERP / NetSuite / SAP general ledger connectors',
      'Dedicated HSM cryptographic audit key management',
      '99.99% contractual SLA & 24/7 enterprise engineering',
      'Bespoke ASC 606 / IFRS 15 revenue recognition rules',
    ],
  },
];
