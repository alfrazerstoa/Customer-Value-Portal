export const productUseCases: Record<string, { useCases: string[]; contact: { name: string; email: string } }> = {
  "Field Service Management": {
    useCases: ["Scheduling & Dispatch Optimisation", "Mobile Workforce Enablement", "SLA Management & Compliance", "Parts & Inventory Management", "Customer Self-Service Portal"],
    contact: { name: "Laura Bennett", email: "l.bennett@ifs.com" },
  },
  "Agentic Worker": {
    useCases: ["Autonomous Task Execution", "Intelligent Decision Support", "Process Orchestration", "Exception Handling Automation", "Adaptive Workflow Management"],
    contact: { name: "Tom Richards", email: "t.richards@ifs.com" },
  },
  "Connected Worker": {
    useCases: ["Real-Time Field Collaboration", "IoT Device Integration", "Safety & Compliance Monitoring", "Remote Expert Assistance", "Digital Work Instructions"],
    contact: { name: "Rachel Simmons", email: "r.simmons@ifs.com" },
  },
  "Nexus Black": {
    useCases: ["Predictive Business Intelligence", "Strategic Scenario Planning", "Cross-Functional Analytics", "Executive Dashboard & Insights", "Anomaly Detection & Alerting"],
    contact: { name: "David Chen", email: "d.chen@ifs.com" },
  },
  "Copperleaf": {
    useCases: ["Asset Investment Planning", "Risk-Based Decision Analytics", "Capital Portfolio Optimisation", "Regulatory Compliance Planning", "Long-Term Asset Strategy"],
    contact: { name: "Maria Lopez", email: "m.lopez@ifs.com" },
  },
  "Embedded AI": {
    useCases: ["Predictive Maintenance Triggers", "Demand Forecasting", "Intelligent Document Processing", "Natural Language Querying", "Automated Quality Inspection"],
    contact: { name: "Alex Turner", email: "a.turner@ifs.com" },
  },
  "Softeon": {
    useCases: ["Warehouse Management Optimisation", "Order Fulfilment Automation", "Inventory Visibility & Control", "Labour Planning & Management", "Returns & Reverse Logistics"],
    contact: { name: "Priya Sharma", email: "p.sharma@ifs.com" },
  },
};

export const kpiHistoricalData: Record<string, { month: string; value: number; target: number }[]> = {
  "Total Cost Savings": [
    { month: "Jul '25", value: 820, target: 1000 },
    { month: "Aug '25", value: 950, target: 1100 },
    { month: "Sep '25", value: 1100, target: 1200 },
    { month: "Oct '25", value: 1340, target: 1400 },
    { month: "Nov '25", value: 1560, target: 1600 },
    { month: "Dec '25", value: 1780, target: 1800 },
    { month: "Jan '26", value: 1950, target: 2000 },
    { month: "Feb '26", value: 2180, target: 2200 },
    { month: "Mar '26", value: 2400, target: 2400 },
  ],
  "Process Efficiency": [
    { month: "Jul '25", value: 68, target: 80 },
    { month: "Aug '25", value: 71, target: 80 },
    { month: "Sep '25", value: 74, target: 82 },
    { month: "Oct '25", value: 76, target: 83 },
    { month: "Nov '25", value: 79, target: 84 },
    { month: "Dec '25", value: 81, target: 85 },
    { month: "Jan '26", value: 83, target: 86 },
    { month: "Feb '26", value: 85, target: 87 },
    { month: "Mar '26", value: 87, target: 88 },
  ],
  "Implementation Timeline": [
    { month: "Jul '25", value: 95, target: 100 },
    { month: "Aug '25", value: 92, target: 100 },
    { month: "Sep '25", value: 88, target: 100 },
    { month: "Oct '25", value: 85, target: 100 },
    { month: "Nov '25", value: 90, target: 100 },
    { month: "Dec '25", value: 93, target: 100 },
    { month: "Jan '26", value: 91, target: 100 },
    { month: "Feb '26", value: 94, target: 100 },
    { month: "Mar '26", value: 95, target: 100 },
  ],
  "ROI Achievement": [
    { month: "Jul '25", value: 85, target: 100 },
    { month: "Aug '25", value: 92, target: 100 },
    { month: "Sep '25", value: 98, target: 105 },
    { month: "Oct '25", value: 108, target: 110 },
    { month: "Nov '25", value: 118, target: 115 },
    { month: "Dec '25", value: 128, target: 120 },
    { month: "Jan '26", value: 138, target: 130 },
    { month: "Feb '26", value: 148, target: 140 },
    { month: "Mar '26", value: 156, target: 150 },
  ],
};

export const featureAnalysisData = [
  { module: "Core Reporting", usage: 92, status: "High" as const, users: 148, detail: "Dashboards, scheduled reports, and data exports used daily across all teams" },
  { module: "Workflow Automation", usage: 85, status: "High" as const, users: 112, detail: "Approval chains, task routing, and automated alerts actively configured" },
  { module: "Compliance & Audit", usage: 88, status: "High" as const, users: 95, detail: "Audit trails and compliance checks running; automated risk flagging active" },
  { module: "Document Mgmt", usage: 64, status: "Medium" as const, users: 68, detail: "Version control and collaboration tools used; template library underutilised" },
  { module: "Predictive Analytics", usage: 58, status: "Medium" as const, users: 43, detail: "Forecasting models in use but advanced scenario planning remains untapped" },
  { module: "API Integrations", usage: 51, status: "Medium" as const, users: 37, detail: "ERP and CRM connectors active; IoT and third-party feeds not yet configured" },
  { module: "Mobile Access", usage: 28, status: "Low" as const, users: 22, detail: "Field teams have limited adoption — push notifications and offline mode unused" },
  { module: "Customer Portal", usage: 22, status: "Low" as const, users: 14, detail: "Self-service portal configured but not promoted to end customers" },
  { module: "Adv. Scheduling", usage: 15, status: "Low" as const, users: 9, detail: "Resource planner and capacity modelling available but not yet rolled out" },
];

export const sixBoxDimensions = [
  {
    dimension: "Strategic Alignment",
    score: 78,
    findings: ["Business objectives well-defined but not fully mapped to system capabilities", "ROI tracking in place but limited to financial metrics"],
    recommendation: "Expand value tracking beyond financial KPIs to include operational and strategic outcomes",
  },
  {
    dimension: "Process Maturity",
    score: 65,
    findings: ["Core processes documented but inconsistently followed", "Manual workarounds exist in 3 critical workflows"],
    recommendation: "Standardise and automate the top-3 manual workaround processes",
  },
  {
    dimension: "Data & Analytics",
    score: 72,
    findings: ["Data quality is strong for financial modules", "Predictive analytics underutilised — only 2 of 8 available models active"],
    recommendation: "Activate predictive maintenance and demand forecasting models",
  },
  {
    dimension: "People & Capability",
    score: 58,
    findings: ["Power users identified but knowledge concentrated in small group", "Training completion rate at 64% across all modules"],
    recommendation: "Launch train-the-trainer programme and increase training completion to 85%+",
  },
  {
    dimension: "Operational Excellence",
    score: 82,
    findings: ["Service levels consistently met for core processes", "Continuous improvement framework established but review cadence inconsistent"],
    recommendation: "Implement monthly review cadence with automated performance dashboards",
  },
  {
    dimension: "Value Realisation",
    score: 70,
    findings: ["56% of planned benefits have been realised", "Benefits tracking framework exists but updates are quarterly, not real-time"],
    recommendation: "Move to real-time benefits tracking linked to operational KPIs",
  },
];

export const suggestedTopics = [
  "Show cost savings this quarter",
  "What are my top risks?",
  "Adoption rate trends",
  "Upcoming milestones",
  "Compare KPIs vs targets",
  "Recommend next actions",
];

export const implementationStages = [
  "Initiate Project",
  "Confirm Prototype",
  "Establish Solution",
  "Implement Solution",
  "Go Live Phase",
];

export const ongoingActivities = [
  "Train in Standard IFS Software",
  "Define Business Rules and Processes",
  "Confirm Solution Scope / Design",
  "Specify Interfaces & Modifications (Identify CRIMs)",
  "Define Data Scope & Migration Approach",
];

export const implementationEstimate = {
  complexity: { label: "Medium", detail: "Cross-functional coordination required" },
  cost: { label: "£45–65K", detail: "Based on scope and resource needs" },
  timeline: { label: "8–12 Wks", detail: "Discovery through to go-live" },
  phases: [
    { phase: "Discovery & Planning", duration: "2 weeks", detail: "Requirements gathering, stakeholder alignment, solution design" },
    { phase: "Configuration & Build", duration: "3–5 weeks", detail: "System configuration, integration setup, custom development" },
    { phase: "Testing & Validation", duration: "2–3 weeks", detail: "UAT, performance testing, data validation" },
    { phase: "Go-Live & Handover", duration: "1–2 weeks", detail: "Deployment, training, documentation, hypercare support" },
  ],
};
