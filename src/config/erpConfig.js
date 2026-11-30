// Centralized Configuration for Structura Construction ERP
// RULE: No price, package, or app list is hardcoded in components.
// All values must be maintained here.

export const PRODUCT_CONFIG = {
  name: "Structura",
  fullName: "Structura Construction ERP",
  tagline: "The Operating System for Modern Construction",
  subTagline: "Everything your construction business needs — from site progress and tenders to purchase, payroll, and GST billing — unified in one modular platform.",
  logoIcon: "Layers",
  phone: "+91 70169 53661",
  whatsapp: "+91 70169 53661",
  whatsappUrl: "https://wa.me/917016953661?text=Hello%20Structura%20Team,%20I%20would%20like%20to%20request%20a%20demo%20for%20our%20construction%20firm.",
  email: "sales@structura-erp.com",
  address: "402, Pinnacle Business Park, Prahlad Nagar, Ahmedabad, Gujarat 380015",
  copyrightYear: 2026,
  trialDays: 10,
  monthlyMultiplier: 1.25, // 25% extra when billed monthly vs yearly
};

export const TEAMS = [
  { id: "All", label: "All Applications" },
  { id: "Site", label: "Site Operations" },
  { id: "Purchase", label: "Purchase & Stores" },
  { id: "Accounts", label: "Accounts & Tax" },
  { id: "HR", label: "HR & Field Staff" },
  { id: "Management", label: "Management & Bidding" },
];

export const APPS = [
  {
    id: "projects",
    name: "Projects",
    internalRoute: "/project",
    team: "Site",
    color: "#216A85",
    iconName: "Building2",
    badge: "Core Site App",
    oneLine: "Project control with hierarchical BOQ, Gantt schedules, site material, and client RA billing.",
    whoBuysItAlone: "Any contractor running active construction sites",
    description: "Manage end-to-end site execution from BOQ rate analysis to progress milestones, interactive Gantt charts, daily site activity logs, material reconciliations, and automated client running account (RA) bills.",
    features: [
      {
        title: "Hierarchical BOQ & Work Breakdown",
        desc: "Structure BOQ line items by civil, structural, finishing, and MEP works with unit rate analysis, executed quantities, and deviation tracking.",
        badge: "Real-time"
      },
      {
        title: "Interactive Gantt & Milestone Tracking",
        desc: "Dynamic critical path planning with planned vs. actual schedule variance, baseline comparisons, and site milestone dependencies.",
        badge: "Scheduling"
      },
      {
        title: "Site Material Consumption & Reconciliations",
        desc: "Tie cement, steel, RMC, and aggregate consumption directly to work items to pinpoint theoretical vs. actual site wastage instantly.",
        badge: "Cost Control"
      },
      {
        title: "Client RA Billing & Certificates",
        desc: "Generate professional running account bills with automated retention money, advance mobilization deductions, TDS, and GST.",
        badge: "Finance"
      },
      {
        title: "Daily Site Activity & Hindrance Logs",
        desc: "Site supervisors log daily progress, equipment on site, weather stoppages, labor turnout, and client hindrance reports from their phone.",
        badge: "Mobile Ready"
      },
      {
        title: "Drawing Vault & Handover Checklists",
        desc: "Store architectural blueprints, structural drawings with revision numbers, quality approvals, and final client completion certificates.",
        badge: "Drawings"
      }
    ],
    connectedApps: ["Inventory", "Tasks", "Procurement", "Accounts and Billing"],
    packagesIncludedIn: ["Single App", "Site Lite", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Active Sites", value: "12" },
      { label: "BOQ Value", value: "₹48.2 Cr" },
      { label: "Executed to Date", value: "68.4%" },
      { label: "Client RA Bills", value: "₹32.9 Cr" }
    ]
  },
  {
    id: "tender",
    name: "Tender",
    internalRoute: "/tender",
    team: "Management",
    color: "#8b5cf6",
    iconName: "FileText",
    badge: "Bidding Engine",
    oneLine: "Government & private tender pipeline, EMD tracking, automated PDF BOQ extraction, and bid analysis.",
    whoBuysItAlone: "Firms bidding on government, infrastructure, and commercial tenders",
    description: "Take command of your bidding lifecycle: research upcoming government e-tenders, track EMD FDRs and Bank Guarantees with expiry alerts, import complex BOQs from PDF tender documents, calculate granular item-level costings, and analyze competitor L1/L2 quotes.",
    features: [
      {
        title: "Tender Opportunity Pipeline",
        desc: "Track bids from discovery, qualification review, pre-bid meeting, technical submission, to commercial evaluation and award.",
        badge: "Pipeline"
      },
      {
        title: "EMD & Bank Guarantee (BG) Tracker",
        desc: "Never risk deposit forfeitures. Real-time alerts for BG expirations, renewal deadlines, margin money, and post-bid refund tracking.",
        badge: "Compliance"
      },
      {
        title: "Automated PDF BOQ Import",
        desc: "Extract hundreds of tender line items, item descriptions, units, and quantities from messy government PDFs in seconds.",
        badge: "AI Powered"
      },
      {
        title: "Granular Item Rate Costing",
        desc: "Build comprehensive rate analyses combining materials, machinery hours, labor wages, overheads, and target profit margins.",
        badge: "Costing"
      },
      {
        title: "Competitor Bid & L1 Analytics",
        desc: "Record tender opening outcomes, compare your quote against L1/L2/L3 bids, and analyze competitor pricing strategies.",
        badge: "Intelligence"
      },
      {
        title: "Pre-Bid Queries & Letter Generation",
        desc: "Generate formal tender correspondence, authority clarification letters, and compliance checklists using standardized templates.",
        badge: "Documentation"
      }
    ],
    connectedApps: ["Projects", "Procurement", "Documents"],
    packagesIncludedIn: ["Single App", "Enterprise"],
    previewMetrics: [
      { label: "Bids in Pipeline", value: "19" },
      { label: "Total Bid Value", value: "₹142 Cr" },
      { label: "Active EMD / BG", value: "₹4.8 Cr" },
      { label: "Win Ratio (YTD)", value: "36.8%" }
    ]
  },
  {
    id: "procurement",
    name: "Procurement",
    internalRoute: "/procurement",
    team: "Purchase",
    color: "#0d9488",
    iconName: "ShoppingCart",
    badge: "Cost Saver",
    oneLine: "Field material requests, vendor RFQ dispatch, side-by-side quote comparison, and one-click POs.",
    whoBuysItAlone: "Purchase teams, procurement directors, and commercial departments",
    description: "Eliminate purchase chaos and unauthorized site orders. Site teams raise Material Requisitions (MR) locked against project budgets, purchase sends RFQs to verified vendors via WhatsApp/Email, quotes are compared side-by-side with AI rate alerts, and purchase orders are dispatched in one click.",
    features: [
      {
        title: "Site Material Requisitions (MR)",
        desc: "Site supervisors submit material requests linked directly to project BOQ limits, preventing over-purchasing and phantom orders.",
        badge: "Budget Lock"
      },
      {
        title: "Automated Multi-Vendor RFQ Dispatch",
        desc: "Send instant Request for Quotes to registered suppliers via email and WhatsApp with standardized specs and required delivery dates.",
        badge: "Automation"
      },
      {
        title: "Side-by-Side Quote Comparison Matrix",
        desc: "Compare supplier quotations on base rates, freight, credit days, GST terms, and delivery schedules with automatic lowest-cost highlighting.",
        badge: "AI Comparison"
      },
      {
        title: "One-Click Purchase & Work Orders",
        desc: "Convert accepted quotes into legally enforceable POs and Subcontract Work Orders with automated multi-tier approval workflows.",
        badge: "Workflow"
      },
      {
        title: "Unbilled Material & GRN Reconciliation",
        desc: "Track received site materials pending vendor tax invoices, eliminating duplicate billing and billing disputes before payment.",
        badge: "Auditing"
      },
      {
        title: "Supplier Performance & Rate History",
        desc: "Evaluate suppliers on on-time delivery rates, quality compliance, and review historical price trends for steel, cement, and sand.",
        badge: "Vendor Rating"
      }
    ],
    connectedApps: ["Inventory", "Projects", "Accounts and Billing"],
    packagesIncludedIn: ["Single App", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Pending Requisitions", value: "24" },
      { label: "Active RFQs", value: "18" },
      { label: "Monthly PO Spend", value: "₹1.4 Cr" },
      { label: "Avg Cost Savings", value: "8.4%" }
    ]
  },
  {
    id: "accounts",
    name: "Accounts and Billing",
    internalRoute: "/vyapar", // Note: mapped from Vyapar to own name
    team: "Accounts",
    color: "#d97706",
    iconName: "Wallet",
    badge: "GST & Cashflow",
    oneLine: "Full construction accounting: sales, purchases, GST e-invoices, payments, and site expenses.",
    whoBuysItAlone: "Any small or medium business, not only construction contractors",
    description: "Contractor-specific financial ledger and tax management. Generate GST-compliant invoices, track customer payment milestones, record subcontractor bills, reconcile site petty cash, import bank statements, and prepare instant GSTR-1 and GSTR-3B audit reports.",
    features: [
      {
        title: "GST Tax Invoices & Delivery Challans",
        desc: "Create professional GST invoices, debit/credit notes, and delivery challans with QR codes, HSN/SAC codes, and state reverse charges.",
        badge: "GST Ready"
      },
      {
        title: "Receivables & Aging Analysis",
        desc: "Know exactly which developer or government department owes you money with 30/60/90-day aging buckets and automated WhatsApp reminders.",
        badge: "Cash Flow"
      },
      {
        title: "Site Petty Cash & Digital Vouchers",
        desc: "Site supervisors upload photos of cash vouchers; central accounting team reviews, approves, and reimburses seamlessly.",
        badge: "Field Cash"
      },
      {
        title: "Bank Statement Auto-Reconciliation",
        desc: "Import Excel/CSV statements from ICICI, HDFC, SBI, Axis, etc., and auto-match supplier payments and client RTGS credits.",
        badge: "Banking"
      },
      {
        title: "Comprehensive Party Ledgers",
        desc: "Instant party account statements with running debit/credit balances, interest calculations, and TDS deduction certificates.",
        badge: "Ledgers"
      },
      {
        title: "Project-Wise Profit & Loss Reports",
        desc: "Evaluate the exact net profitability of every site by comparing client billings against materials, labor, machinery, and subcontracts.",
        badge: "Site P&L"
      }
    ],
    connectedApps: ["Procurement", "Projects", "Payroll and HR"],
    packagesIncludedIn: ["Single App", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Total Receivables", value: "₹4.1 Cr" },
      { label: "Overdue (>60d)", value: "₹38 Lakh" },
      { label: "Invoices This Month", value: "47" },
      { label: "GST Due", value: "₹12.6 Lakh" }
    ]
  },
  {
    id: "payroll",
    name: "Payroll and HR",
    internalRoute: "/payroll",
    team: "HR",
    color: "#db2777",
    iconName: "Users",
    badge: "Workforce",
    oneLine: "Field staff records, selfie + GPS geo-fenced attendance, one-click salary run, and mobile payslips.",
    whoBuysItAlone: "Any contractor or business with field engineers, supervisors, and labor",
    description: "Manage your site engineers, foremen, and office personnel without biometric hassle. Field teams check in with selfie and GPS verification inside authorized site boundaries. Run monthly payroll with automated PF, ESIC, PT, and advances in minutes.",
    features: [
      {
        title: "Selfie + GPS Geofenced Attendance",
        desc: "Prevent buddy punching. Staff mark attendance on their mobile phones only when physically inside the designated site boundary.",
        badge: "Anti-Proxy"
      },
      {
        title: "One-Click Automated Salary Run",
        desc: "Calculate monthly salaries, overtime hours, site allowances, PF, ESIC, Professional Tax, and advance deductions automatically.",
        badge: "Zero Errors"
      },
      {
        title: "WhatsApp & Mobile Payslips",
        desc: "Employees receive clean bilingual salary slips directly on WhatsApp and their staff portal with full deduction breakdowns.",
        badge: "Instant Delivery"
      },
      {
        title: "Site Shift & Overtime Management",
        desc: "Schedule day and night shifts, manage rotational site rosters, and enforce overtime caps to maintain budget discipline.",
        badge: "Shifts"
      },
      {
        title: "Staff Loans, Advances & Claims",
        desc: "Record site travel expenses, medical advances, and emergency loans with customizable monthly payroll deduction installments.",
        badge: "Advances"
      },
      {
        title: "Live Staff Location & Attendance Map",
        desc: "Head office can view a live map of attendance across all active sites, showing supervisor presence and field deployment.",
        badge: "Live Map"
      }
    ],
    connectedApps: ["Tasks", "Projects", "Accounts and Billing"],
    packagesIncludedIn: ["Single App", "Site Lite", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Active Employees", value: "148" },
      { label: "Today's Attendance", value: "96.4%" },
      { label: "Monthly Payroll", value: "₹41.8 Lakh" },
      { label: "Active Sites Mapped", value: "12 Sites" }
    ]
  },
  {
    id: "tasks",
    name: "Tasks",
    internalRoute: "/taskopad", // Note: mapped from Taskopad to own name
    team: "Management",
    color: "#4f46e5",
    iconName: "ClipboardList",
    badge: "Field Execution",
    oneLine: "Site task coordination, recurring safety checklists, multi-tier approvals, and private to-do boards.",
    whoBuysItAlone: "Any project team wanting task clarity, inspection checklists, and site accountability",
    description: "Bridge the gap between head office targets and ground realities. Assign site tasks with deadlines, run mandatory pre-concreting checklists, obtain digital engineer sign-offs, and maintain a private personal to-do board for every staff member.",
    features: [
      {
        title: "Kanban & Site Task Boards",
        desc: "Visual task columns organized by site, priority, and trade (civil, MEP, plaster, painting) with clear ownership and due dates.",
        badge: "Kanban"
      },
      {
        title: "Mandatory Quality & Safety Checklists",
        desc: "Digital inspection checklists for shuttering check, rebar binding, slump tests, and safety helmets before sign-offs.",
        badge: "Safety QA"
      },
      {
        title: "Automated Recurring Checklists",
        desc: "Schedule daily morning tool-box meetings, weekly generator maintenance checks, and monthly safety drills automatically.",
        badge: "Recurring"
      },
      {
        title: "Multi-Tier Sign-Off Approvals",
        desc: "Completed site tasks require photo proof and signature approvals from Site Engineer and Project Manager before closure.",
        badge: "Audit Proof"
      },
      {
        title: "Private Personal To-Do Space",
        desc: "Every manager and engineer has a secure personal workspace for confidential notes, daily reminders, and follow-up flags.",
        badge: "Personal"
      },
      {
        title: "SLA Overdue Escalations",
        desc: "Urgent site snags automatically trigger WhatsApp alerts to senior project directors if left unattended past target deadlines.",
        badge: "Alerts"
      }
    ],
    connectedApps: ["Projects", "Equipment and Assets", "Payroll and HR"],
    packagesIncludedIn: ["Single App", "Site Lite", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Active Tasks", value: "86" },
      { label: "Completed This Week", value: "142" },
      { label: "Inspection Pass Rate", value: "98.2%" },
      { label: "Avg Resolution Time", value: "4.2 hrs" }
    ]
  },
  {
    id: "inventory",
    name: "Inventory",
    internalRoute: "/warehouse",
    team: "Site",
    color: "#65a30d",
    iconName: "Package",
    badge: "Stores & Stock",
    oneLine: "Stock tracking by site & godown, material receipt notes (MRN), checkouts, and site-to-site transfers.",
    whoBuysItAlone: "Firms with godowns, central yards, and multiple project stores",
    description: "Gain complete transparency over physical materials on site. Record Material Receipt Notes (MRN) against supplier challans, manage stock checkouts to subcontractors, generate inter-site transfer gate passes, and prevent material hoarding and shrinkage.",
    features: [
      {
        title: "Multi-Location Godowns & Site Stores",
        desc: "Real-time stock ledger across central storage yards, regional warehouses, and individual on-site container stores.",
        badge: "Multi-Store"
      },
      {
        title: "Digital Material Receipt Notes (MRN)",
        desc: "Storekeepers log incoming goods with challan photo uploads, vehicle numbers, weighing bridge slips, and quality inspection notes.",
        badge: "Inwards"
      },
      {
        title: "Site-to-Site Transfer & Gate Passes",
        desc: "Transfer surplus steel, plywood, or scaffolding between projects with digital gate passes and two-step dispatch/receipt confirmations.",
        badge: "Gate Passes"
      },
      {
        title: "Subcontractor Material Issuance",
        desc: "Track materials issued to masonry, tiling, and fabrication contractors against theoretical consumption limits to stop pilferage.",
        badge: "Issues"
      },
      {
        title: "Minimum Stock & Re-Order Triggers",
        desc: "Automated low-inventory alerts before you run out of cement, sand, or diesel, preventing costly site work stoppages.",
        badge: "Stock Alerts"
      },
      {
        title: "Physical Stock Audits & Discrepancies",
        desc: "Conduct monthly stock audits with barcode/QR scanning and reconcile book balance against physical stock with write-off approvals.",
        badge: "Audit"
      }
    ],
    connectedApps: ["Procurement", "Projects", "Accounts and Billing"],
    packagesIncludedIn: ["Single App", "Site Lite", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Total SKUs", value: "840" },
      { label: "Stock Value Across Sites", value: "₹2.6 Cr" },
      { label: "Transfers in Transit", value: "5 Gate Passes" },
      { label: "Low Stock Alerts", value: "2 Items" }
    ]
  },
  {
    id: "equipment",
    name: "Equipment and Assets",
    internalRoute: "/equipment",
    team: "Site",
    color: "#ea580c",
    iconName: "Truck",
    badge: "Plant & Machinery",
    oneLine: "Machinery register, operator assignment, fuel logs, preventive service, and asset tracking.",
    whoBuysItAlone: "Contractors owning, leasing, or operating heavy machinery and fleet vehicles",
    description: "Keep your plant, machinery, and shuttering assets running at maximum efficiency. Log heavy machinery (cranes, excavators, batching plants) and power tools, assign certified operators, monitor diesel consumption against hour-meters, and schedule preventive maintenance.",
    features: [
      {
        title: "Central Machinery & Fleet Register",
        desc: "Store complete asset profiles: purchase invoice, serial number, insurance policy, RTO registration, and depreciation schedule.",
        badge: "Asset Registry"
      },
      {
        title: "Site Deployment & Operator Allocation",
        desc: "Track which machine is operating at which site, who the authorized driver/operator is, and transit status between projects.",
        badge: "Deployment"
      },
      {
        title: "Fuel & Hour-Meter Telematics Log",
        desc: "Record diesel filled vs. engine operating hours to calculate liters/hour efficiency and flag suspected fuel theft.",
        badge: "Fuel Control"
      },
      {
        title: "Preventive Maintenance Alerts",
        desc: "Automated service reminders based on operating hours (e.g. 250 hr engine oil change) or calendar dates to prevent catastrophic failures.",
        badge: "Maintenance"
      },
      {
        title: "Breakdown & Downtime Register",
        desc: "Log equipment breakdowns, record replacement parts installed, track repair mechanics, and analyze fleet downtime costs.",
        badge: "Uptime"
      },
      {
        title: "Insurance & Fitness Expiry Alerts",
        desc: "Never miss a vehicle insurance renewal, pollution check, or crane fitness certification with 30-day automated advance notifications.",
        badge: "Statutory"
      }
    ],
    connectedApps: ["Projects", "Tasks", "Accounts and Billing"],
    packagesIncludedIn: ["Single App", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Registered Machinery", value: "42 Units" },
      { label: "Fleet Utilization", value: "88.6%" },
      { label: "Avg Fuel Efficiency", value: "14.2 L/hr" },
      { label: "Service Overdue", value: "0 Units" }
    ]
  },
  {
    id: "documents",
    name: "Documents",
    internalRoute: "/templates",
    team: "Management",
    color: "#64748b",
    iconName: "Layers",
    badge: "Vault & Templates",
    oneLine: "Standard contract templates, architectural drawings vault, revision control, and ZIP bulk uploads.",
    whoBuysItAlone: "Included in Business and Enterprise packages; not sold as a standalone app",
    description: "Protect your firm from legal and execution disputes with institutional document management. Access pre-vetted construction contract templates, maintain version control over CAD drawings, and store all site documents in an encrypted vault.",
    features: [
      {
        title: "Standardized Legal & Contract Templates",
        desc: "Pre-drafted templates for subcontractor agreements, delay notice letters, work commencement orders, and client rate approvals.",
        badge: "Legal"
      },
      {
        title: "Architectural & CAD Revision Control",
        desc: "Maintain version histories (GFC R0, R1, R2) for structural and architectural drawings so site teams never build off outdated plans.",
        badge: "Version GFC"
      },
      {
        title: "Bulk Folder & ZIP Archive Upload",
        desc: "Upload entire project folders or compressed ZIP archives with instant folder tree extraction and automatic categorization.",
        badge: "Bulk Upload"
      },
      {
        title: "Granular Role & Site Permissions",
        desc: "Restrict sensitive tender agreements and director minutes to executive level while sharing site specifications with field teams.",
        badge: "Security"
      },
      {
        title: "Automated Watermarked PDF Exports",
        desc: "Export documents with client watermarks, security stamps, and download timestamps to ensure confidentiality.",
        badge: "Watermarking"
      },
      {
        title: "Full-Text Search Across Documents",
        desc: "Find specific contract clauses, payment milestones, or subcontractor names inside scanned PDFs and image files instantly.",
        badge: "Search"
      }
    ],
    connectedApps: ["Projects", "Tender", "Procurement"],
    packagesIncludedIn: ["Single App", "Business", "Enterprise"],
    previewMetrics: [
      { label: "Total Files Stored", value: "1,240" },
      { label: "Standard Templates", value: "34" },
      { label: "GFC Drawings", value: "182" },
      { label: "Storage Used", value: "18.4 GB" }
    ]
  }
];

export const PLATFORM_FEATURES = [
  {
    iconName: "LayoutDashboard",
    title: "Executive Business Dashboard",
    desc: "Bird's-eye view of your company: active sites, revenue vs expenses, cash balance, and critical pending approvals in real time."
  },
  {
    iconName: "Inbox",
    title: "Unified Approvals Inbox",
    desc: "Single destination for all site approvals: purchase requisitions, salary runs, subcontractor bills, and leave requests."
  },
  {
    iconName: "ShieldCheck",
    title: "Roles & Per-Feature Permissions",
    desc: "Fine-grained access control: site supervisors see only their site, accounts sees ledger, directors see full financial summaries."
  },
  {
    iconName: "Building",
    title: "Multi-Company Switch",
    desc: "Run multiple contracting entities, partnership firms, or sister development ventures from one central login."
  },
  {
    iconName: "History",
    title: "Tamper-Proof Audit Trail",
    desc: "Every edit, deletion, or bill approval is permanently logged with user ID, timestamp, and IP address for forensic compliance."
  },
  {
    iconName: "BarChart3",
    title: "Cross-Module Intelligence & Reports",
    desc: "Export customizable analytical reports to Excel, CSV, and PDF across procurement, inventory, labor, and finance."
  },
  {
    iconName: "Search",
    title: "Universal Global Search",
    desc: "Instant search across all modules: find any vendor, challan number, drawing, project, or employee in under 200 milliseconds."
  },
  {
    iconName: "Sparkles",
    title: "Scan with AI on Forms",
    desc: "Point your phone camera at vendor bills, weight slips, and delivery challans — AI automatically fills the form fields."
  },
  {
    iconName: "BellRing",
    title: "Real-Time WhatsApp & Email Alerts",
    desc: "Critical alerts delivered straight to where your team works: WhatsApp notifications for approvals, site snags, and payments."
  }
];

export const PACKAGES = [
  {
    id: "single-app",
    name: "Per App",
    appCountBadge: "1 APP",
    priceYearly: 299,
    priceMonthly: 375,
    tagline: "Pick any 1 standalone application.",
    popular: false,
    ctaText: "Start 10-Day Free Trial",
    appIds: ["projects"],
    appsIncluded: [
      { name: "Any 1 App of your choice", iconName: "Box", note: "Projects, Accounts, Payroll, Tasks, etc." },
      { name: "Full Platform Layer", iconName: "LayoutDashboard", note: "Dashboard, approvals & roles" }
    ]
  },
  {
    id: "starter-2-3",
    name: "2–3 Apps",
    appCountBadge: "2–3 APPS",
    priceYearly: 499,
    priceMonthly: 625,
    tagline: "Combine any 2 to 3 core workflows.",
    popular: false,
    ctaText: "Start 10-Day Free Trial",
    appIds: ["projects", "inventory", "tasks"],
    appsIncluded: [
      { name: "Projects", iconName: "Building2", note: "BOQ, Gantt & RA billing" },
      { name: "Inventory", iconName: "Package", note: "Multi-site stock & gate pass" },
      { name: "Tasks", iconName: "CheckSquare", note: "Kanban & site checklists" }
    ]
  },
  {
    id: "growth-4-5",
    name: "4–5 Apps",
    appCountBadge: "4–5 APPS",
    priceYearly: 699,
    priceMonthly: 875,
    tagline: "Complete site operations + finance or HR.",
    popular: true,
    badgeText: "MOST POPULAR",
    ctaText: "Start 10-Day Free Trial",
    appIds: ["projects", "inventory", "payroll", "tasks", "procurement"],
    appsIncluded: [
      { name: "Projects", iconName: "Building2", note: "BOQ, Gantt & RA billing" },
      { name: "Inventory", iconName: "Package", note: "Multi-site stock & gate pass" },
      { name: "Payroll & HR", iconName: "Users", note: "GPS attendance & salary" },
      { name: "Tasks", iconName: "CheckSquare", note: "Kanban & approvals" },
      { name: "Procurement (Optional 5th)", iconName: "ShoppingCart", note: "RFQs, POs & vendor quotes" }
    ]
  },
  {
    id: "all-apps",
    name: "All Apps",
    appCountBadge: "ALL 9 APPS",
    priceYearly: 999,
    priceMonthly: 1249,
    tagline: "Every module unlocked across your entire firm.",
    popular: false,
    badgeText: "COMPLETE SUITE",
    ctaText: "Start 10-Day Free Trial",
    appIds: [
      "projects",
      "tender",
      "procurement",
      "accounts",
      "payroll",
      "tasks",
      "inventory",
      "equipment",
      "documents"
    ],
    appsIncluded: [
      { name: "Projects & Tender", iconName: "Building2", note: "BOQ, Gantt, bidding & EMD" },
      { name: "Procurement & Inventory", iconName: "ShoppingCart", note: "RFQs, POs & site stores" },
      { name: "Accounts & Billing", iconName: "Receipt", note: "GST invoices & ledgers" },
      { name: "Payroll & Tasks", iconName: "Users", note: "GPS attendance & Kanban" },
      { name: "Equipment & Documents", iconName: "Truck", note: "Machinery logs & drawing vault" }
    ]
  }
];

export const ADDONS = [
{
  id: "mobile-app",
    title: "Mobile Field Companion",
      price: "₹149",
        period: "per site user / month",
          desc: "Native Android & iOS offline-first app for site supervisors and storekeepers. Works smoothly with zero internet on remote sites.",
            iconName: "Smartphone"
},
{
  id: "white-label",
    title: "White-Label Branding",
      price: "₹4,999",
        period: "per year",
          desc: "Host on your own custom domain (e.g. erp.yourcompany.com). Custom brand colors, logo on login, invoices, WhatsApp notifications, and PDFs.",
            iconName: "Palette"
},
{
  id: "data-migration",
    title: "Assisted Data Migration",
      price: "₹14,999",
        period: "one-time setup",
          desc: "Our engineering team cleans and imports your historical data from Excel sheets, Tally Prime, Vyapar, or legacy ERP into Structura.",
            iconName: "Database"
},
{
  id: "onsite-training",
    title: "On-Site Team Training",
      price: "₹19,999",
        period: "one-time (2 days)",
          desc: "Certified implementation consultant visits your head office and project sites for 2 full days of hands-on training for engineers and accountants.",
            iconName: "GraduationCap"
}
];

export const COMPARISON_MATRIX = {
  columns: [
    { key: "single", label: "Per App (1 App)", sub: "₹299 / user / mo" },
    { key: "siteLite", label: "2–3 Apps", sub: "₹499 / user / mo" },
    { key: "business", label: "4–5 Apps", sub: "₹699 / user / mo" },
    { key: "enterprise", label: "All 9 Apps", sub: "₹999 / user / mo" },
  ],
  categories: [
    {
      name: "Applications Included",
      rows: [
        { feature: "Projects (BOQ, Gantt, Billing)", single: "Optional (Pick 1)", siteLite: true, business: true, enterprise: true },
        { feature: "Inventory (Multi-site, Stores, Gate Pass)", single: "Optional (Pick 1)", siteLite: true, business: true, enterprise: true },
        { feature: "Payroll and HR (GPS Attendance, Salary)", single: "Optional (Pick 1)", siteLite: true, business: true, enterprise: true },
        { feature: "Tasks (Kanban, Safety Checklists)", single: "Optional (Pick 1)", siteLite: true, business: true, enterprise: true },
        { feature: "Procurement (Material Requests, RFQ, PO)", single: "Optional (Pick 1)", siteLite: false, business: true, enterprise: true },
        { feature: "Accounts & Billing (GST Invoices, Ledgers)", single: "Optional (Pick 1)", siteLite: false, business: true, enterprise: true },
        { feature: "Equipment & Assets (Machinery, Fuel)", single: "Optional (Pick 1)", siteLite: false, business: true, enterprise: true },
        { feature: "Documents (Vault, Drawing Revisions)", single: "Optional (Pick 1)", siteLite: false, business: true, enterprise: true },
        { feature: "Tender (Bidding, EMD, BOQ Extractor)", single: "Optional (Pick 1)", siteLite: false, business: false, enterprise: true },
      ]
    },
    {
      name: "Platform Capabilities",
      rows: [
        { feature: "Platform Dashboard & Analytics", single: true, siteLite: true, business: true, enterprise: true },
        { feature: "Unified Approvals Inbox", single: true, siteLite: true, business: true, enterprise: true },
        { feature: "Per-Feature Granular Permissions", single: true, siteLite: true, business: true, enterprise: true },
{ feature: "Audit Log", single: true, siteLite: true, business: true, enterprise: true },
        { feature: "Universal Global Search", single: true, siteLite: true, business: true, enterprise: true },
{ feature: "Multi-Company Support", single: false, siteLite: false, business: "To be confirmed", enterprise: "Included" },
      ]
    }
  ]
};

export const PRICING_FAQS = [
  {
    q: "What applications are included?",
    a: "The platform offers nine modular applications: Projects, Tender, Procurement, Accounts and Billing, Payroll and HR, Tasks, Inventory, Equipment and Assets, and Documents. Available applications depend on your selected package."
  },
  {
    q: "Can we purchase only one application?",
    a: "Yes. The Single App package is designed for businesses that want to start with one application. You can choose the application that best suits your requirements."
  },
  {
    q: "What is included in Site Lite?",
    a: "Site Lite includes Projects, Inventory, Payroll and HR, and Tasks, along with the shared platform capabilities."
  },
  {
    q: "What is included in the Business package?",
    a: "Business includes all Site Lite applications, plus Procurement, Accounts and Billing, Equipment and Assets, and Documents."
  },
  {
    q: "Does Enterprise include all applications?",
    a: "Yes. The proposed Enterprise package includes all nine applications, along with multi-company and white-label requirements."
  },
  {
    q: "Can we request a product demonstration?",
    a: "Yes. Submit the demo request form to share your business requirements and applications of interest."
  },
  {
    q: "Can the platform be customized?",
    a: "Customization and integration requirements can be discussed with the company team. Availability and scope will need confirmation."
  }
];

export const REFERENCE_COMPETITOR_BENCHMARKS = [
  { competitor: "Onsite Teams", plan: "Business", annualPricePerUser: "₹12,000", monthlyEquivalent: "₹1,000" },
  { competitor: "Onsite Teams", plan: "Business+", annualPricePerUser: "₹15,000", monthlyEquivalent: "₹1,250" },
  { competitor: "RDash", plan: "Lite", annualPricePerUser: "₹24,000", monthlyEquivalent: "₹2,000" },
  { competitor: "Structura (Our ERP)", plan: "Business (8 Apps)", annualPricePerUser: "₹11,988", monthlyEquivalent: "₹999", note: "Lowest entry price in class with 8 full apps vs single-purpose tools!" }
];
