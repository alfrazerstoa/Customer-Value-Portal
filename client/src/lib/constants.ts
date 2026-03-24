export const productUseCases: Record<string, { useCases: string[]; contact: { name: string; email: string } }> = {
  "IFS Cloud": {
    useCases: ["Finance & Accounting Automation", "Project & Programme Management", "Multi-Entity Reporting & Consolidation", "Procurement & Sourcing", "HR & Payroll Management"],
    contact: { name: "Sarah Whitfield", email: "s.whitfield@ifs.com" },
  },
  "Field Service Management": {
    useCases: ["Scheduling & Dispatch Optimisation", "Mobile Workforce Enablement", "SLA Management & Compliance", "Parts & Inventory Management", "Customer Self-Service Portal"],
    contact: { name: "Laura Bennett", email: "l.bennett@ifs.com" },
  },
  "Enterprise Asset Management": {
    useCases: ["Preventive & Predictive Maintenance", "Asset Lifecycle Tracking", "Work Order Management", "Regulatory Compliance & Audit Trails", "Spare Parts Optimisation"],
    contact: { name: "James Holden", email: "j.holden@ifs.com" },
  },
  "Manufacturing": {
    useCases: ["Production Order Management", "Quality Control & Inspection", "Shop Floor Scheduling", "Bill of Materials Management", "Manufacturing Execution System (MES)"],
    contact: { name: "Claire Donovan", email: "c.donovan@ifs.com" },
  },
  "Human Capital Management": {
    useCases: ["Workforce Planning & Headcount Forecasting", "Payroll & Benefits Administration", "Talent Acquisition & Onboarding", "Skills-Based Resource Matching", "Learning & Development Tracking"],
    contact: { name: "Niamh O'Brien", email: "n.obrien@ifs.com" },
  },
  "Supply Chain Management": {
    useCases: ["Demand Forecasting & Planning", "Supplier Collaboration & Performance", "Procurement Automation", "Inventory Optimisation", "Inbound & Outbound Logistics Management"],
    contact: { name: "Ben Kalowski", email: "b.kalowski@ifs.com" },
  },
  "Customer Engagement": {
    useCases: ["Case & Complaint Management", "Warranty Lifecycle Management", "Contract & Entitlement Management", "AI-Assisted Customer Communication", "Self-Service Customer Portal"],
    contact: { name: "Tanya Mitchell", email: "t.mitchell@ifs.com" },
  },
  "Planning & Scheduling": {
    useCases: ["Finite Capacity Scheduling", "Multi-Resource Constraint Optimisation", "What-If Scenario Planning", "Real-Time Schedule Adjustments", "Integration with ERP Work Orders"],
    contact: { name: "Raj Patel", email: "r.patel@ifs.com" },
  },
  "Agentic Worker": {
    useCases: ["Autonomous Task Execution", "Intelligent Decision Support", "Process Orchestration", "Exception Handling Automation", "Adaptive Workflow Management"],
    contact: { name: "Tom Richards", email: "t.richards@ifs.com" },
  },
  "Digital Worker": {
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
  "Challenge Analyst": {
    useCases: ["Custom Analysis Frameworks", "24-Month Historical Analysis", "External Data Source Integration", "White-Label Executive Reports", "Dedicated Analyst Review Sessions"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Value Tracker": {
    useCases: ["Custom KPI Definitions & Targets", "Predictive Deviation Alerts", "Cross-Platform Benchmark Comparisons", "Board-Ready ROI Dashboards", "Automated Monthly Value Reports"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Adoption Coach": {
    useCases: ["Personalised Training Recommendations", "Gamified Adoption Campaigns", "Role-Based Learning Pathways", "Manager Adoption Scorecards", "Automated Re-Engagement Workflows"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Risk Sentinel": {
    useCases: ["Real-Time Risk Scoring Engine", "Automated Escalation Workflows", "Regulatory Compliance Monitoring", "Integrated Risk Register", "Executive Risk Reporting"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Process Optimiser": {
    useCases: ["AI-Driven Automation Discovery", "Process Mining Integration", "Cross-Module Bottleneck Analysis", "Optimisation ROI Modelling", "Continuous Improvement Tracking"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Data Insights Engine": {
    useCases: ["Unlimited Custom Analytics Models", "Cross-System Data Fusion", "Predictive & Prescriptive Analytics", "Real-Time Anomaly Detection", "Enterprise Data Lake Integration"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Report Builder": {
    useCases: ["Custom Branded Report Templates", "Automated Scheduling & Distribution", "Multi-Language Report Generation", "PowerPoint & Excel Export", "Board Pack Automation"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Solution Scout": {
    useCases: ["Personalised Product Matching Engine", "ROI Modelling for New Modules", "Industry Peer Benchmarking", "Guided Demo Facilitation", "Custom Solution Briefing Documents"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
  },
  "Implementation Agent": {
    useCases: ["Custom Configuration Playbooks", "Automated Go-Live Readiness Checks", "Integration Health Monitoring", "Dedicated Implementation Specialist", "Post-Go-Live Hypercare Programme"],
    contact: { name: "Mark Davidson", email: "m.davidson@ifs.com" },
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

export const solutionInstances = [
  { id: "ifs-cloud-erp", name: "IFS Cloud ERP", version: "v10.2", env: "Production" },
  { id: "ifs-field-service", name: "IFS Field Service Management", version: "v6.1", env: "Production" },
  { id: "ifs-asset-mgmt", name: "IFS Asset Management", version: "v8.0", env: "Production" },
  { id: "ifs-analytics", name: "IFS Analytics Suite", version: "v3.4", env: "Rollout" },
  { id: "ifs-mobile", name: "IFS Mobile Platform", version: "v2.1", env: "Pilot" },
];

export const instanceFeatureData: Record<string, typeof featureAnalysisData> = {
  "ifs-cloud-erp": featureAnalysisData,
  "ifs-field-service": [
    { module: "Work Order Mgmt", usage: 94, status: "High" as const, users: 310, detail: "Core work order lifecycle fully adopted across all field regions" },
    { module: "Scheduling & Dispatch", usage: 87, status: "High" as const, users: 245, detail: "AI-assisted scheduling active; manual overrides decreasing month-on-month" },
    { module: "Mobile Workforce", usage: 72, status: "Medium" as const, users: 198, detail: "Field app adoption growing but offline sync underused in remote sites" },
    { module: "Parts Management", usage: 65, status: "Medium" as const, users: 142, detail: "Inventory tracking active; predictive reorder not yet configured" },
    { module: "SLA Tracking", usage: 81, status: "High" as const, users: 180, detail: "Real-time SLA dashboards used by operations leads and service managers" },
    { module: "Customer Portal", usage: 34, status: "Low" as const, users: 28, detail: "Self-service booking available but not promoted to key accounts" },
    { module: "IoT Integration", usage: 18, status: "Low" as const, users: 12, detail: "Sensor feeds configured for 2 sites; remaining 10 sites pending setup" },
  ],
  "ifs-asset-mgmt": [
    { module: "Asset Registry", usage: 96, status: "High" as const, users: 420, detail: "Complete asset catalogue maintained with real-time status tracking" },
    { module: "Preventive Maintenance", usage: 88, status: "High" as const, users: 285, detail: "Scheduled maintenance plans active across all production facilities" },
    { module: "Condition Monitoring", usage: 62, status: "Medium" as const, users: 95, detail: "Sensor-based monitoring live at 4 of 12 sites; expansion planned" },
    { module: "Lifecycle Costing", usage: 55, status: "Medium" as const, users: 48, detail: "TCO models built for critical assets; broader rollout needed" },
    { module: "Warranty Management", usage: 71, status: "Medium" as const, users: 65, detail: "Warranty claims tracked; supplier recovery process partially automated" },
    { module: "Predictive Maintenance", usage: 29, status: "Low" as const, users: 18, detail: "ML models in pilot for 3 asset classes; accuracy at 82% and improving" },
  ],
  "ifs-analytics": [
    { module: "Executive Dashboards", usage: 91, status: "High" as const, users: 45, detail: "C-suite and senior leadership using daily for strategic oversight" },
    { module: "Operational Reports", usage: 78, status: "Medium" as const, users: 120, detail: "Standard reports well-adopted; custom report builder underused" },
    { module: "Predictive Models", usage: 52, status: "Medium" as const, users: 22, detail: "Demand forecasting active; advanced scenario planning not yet explored" },
    { module: "Data Integration", usage: 68, status: "Medium" as const, users: 35, detail: "ERP and CRM feeds connected; IoT and HR data sources pending" },
    { module: "Self-Service BI", usage: 24, status: "Low" as const, users: 15, detail: "Available but training gap preventing wider adoption" },
  ],
  "ifs-mobile": [
    { module: "Task Management", usage: 78, status: "Medium" as const, users: 38, detail: "Field task assignment and completion tracking actively used in pilot group" },
    { module: "Offline Mode", usage: 42, status: "Low" as const, users: 15, detail: "Configured but rarely used; connectivity generally available" },
    { module: "Push Notifications", usage: 35, status: "Low" as const, users: 20, detail: "Alert rules defined but not fully activated for all user groups" },
    { module: "Photo Capture", usage: 65, status: "Medium" as const, users: 30, detail: "Used for inspection documentation; integration with asset registry in progress" },
  ],
};

export const instanceHeatmapData: Record<string, { locations: string[]; units: Array<{ name: string; data: number[] }> }> = {
  "ifs-cloud-erp": {
    locations: ["UK", "Germany", "Poland", "US East", "US West"],
    units: [
      { name: "Field Engineers", data: [92, 78, 65, 84, 71] },
      { name: "Operations", data: [88, 82, 74, 69, 58] },
      { name: "Finance", data: [76, 72, 68, 81, 77] },
      { name: "Supply Chain", data: [45, 62, 71, 54, 38] },
      { name: "Customer Service", data: [83, 58, 42, 67, 52] },
      { name: "Management", data: [94, 89, 86, 91, 88] },
      { name: "IT & Digital", data: [97, 93, 88, 95, 90] },
    ],
  },
  "ifs-field-service": {
    locations: ["UK", "Germany", "Poland", "US East", "US West"],
    units: [
      { name: "Field Engineers", data: [95, 82, 68, 88, 74] },
      { name: "Service Managers", data: [91, 86, 78, 84, 80] },
      { name: "Dispatch Team", data: [88, 74, 62, 76, 58] },
      { name: "Parts Warehouse", data: [72, 65, 55, 68, 48] },
      { name: "Customer Liaison", data: [64, 52, 38, 58, 42] },
    ],
  },
  "ifs-asset-mgmt": {
    locations: ["UK", "Germany", "Poland", "US East", "US West"],
    units: [
      { name: "Maintenance Eng.", data: [94, 88, 76, 82, 72] },
      { name: "Reliability Team", data: [89, 82, 71, 78, 68] },
      { name: "Operations", data: [86, 78, 68, 74, 62] },
      { name: "Procurement", data: [72, 65, 58, 68, 55] },
      { name: "HSE Team", data: [68, 58, 45, 62, 48] },
    ],
  },
  "ifs-analytics": {
    locations: ["UK", "Germany", "US East"],
    units: [
      { name: "Executive Team", data: [96, 92, 94] },
      { name: "Ops Analysts", data: [82, 74, 78] },
      { name: "Finance Team", data: [78, 72, 75] },
      { name: "Data Engineers", data: [95, 88, 91] },
    ],
  },
  "ifs-mobile": {
    locations: ["UK", "Germany"],
    units: [
      { name: "Field Engineers", data: [78, 62] },
      { name: "Inspectors", data: [72, 55] },
      { name: "Supervisors", data: [85, 74] },
    ],
  },
};

export const instanceProgressData: Record<string, { progress: number; mode: string }> = {
  "ifs-cloud-erp": { progress: 40, mode: "Implementation" },
  "ifs-field-service": { progress: 72, mode: "Optimisation" },
  "ifs-asset-mgmt": { progress: 65, mode: "Implementation" },
  "ifs-analytics": { progress: 30, mode: "Implementation" },
  "ifs-mobile": { progress: 15, mode: "Implementation" },
};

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

export type RecommendationOption = {
  label: string;
  description: string;
  pros: string[];
  cons: string[];
  recommended: boolean;
};

export type RecommendationDetail = {
  size: "Small" | "Medium" | "Large";
  options: RecommendationOption[];
  expertNote: string;
  reportAttachment: { name: string; size: string; type: string };
  osTokenEstimate?: number;
  consultingEstimate?: { timeline: string; cost: string; phases: { phase: string; duration: string; detail: string }[] };
};

export const recommendationDetails: Record<string, RecommendationDetail> = {
  "Process Automation Initiative": {
    size: "Medium",
    options: [
      { label: "Option A: Full Automation", description: "End-to-end automation of warehouse operations using IFS workflow engine with IoT sensor integration", pros: ["Maximum efficiency gain (~25%)", "Eliminates manual errors", "Real-time inventory tracking"], cons: ["Higher implementation effort", "Requires IoT hardware investment"], recommended: true },
      { label: "Option B: Phased Automation", description: "Automate high-volume processes first, manual oversight for exceptions", pros: ["Lower upfront cost", "Gradual change management"], cons: ["Partial efficiency gain (~15%)", "Longer time to full ROI"], recommended: false },
      { label: "Option C: RPA Overlay", description: "Use robotic process automation on top of existing workflows", pros: ["Fastest to deploy", "No core system changes"], cons: ["Brittle long-term", "Limited to UI-level automation"], recommended: false },
    ],
    expertNote: "Full Automation (Option A) is recommended given your current IFS Cloud ERP maturity and the volume of warehouse transactions. The ROI payback period is estimated at 8 months.",
    reportAttachment: { name: "Process_Automation_Assessment_v2.1.pdf", size: "2.4 MB", type: "PDF" },
    consultingEstimate: { timeline: "8–12 weeks", cost: "£45–65K", phases: [
      { phase: "Discovery & Planning", duration: "2 weeks", detail: "Requirements gathering, stakeholder alignment, solution design" },
      { phase: "Configuration & Build", duration: "3–5 weeks", detail: "Workflow engine configuration, IoT integration setup" },
      { phase: "Testing & Validation", duration: "2–3 weeks", detail: "UAT, performance testing, data validation" },
      { phase: "Go-Live & Handover", duration: "1–2 weeks", detail: "Deployment, training, hypercare support" },
    ]},
  },
  "Cloud Infrastructure Migration": {
    size: "Large",
    options: [
      { label: "Option A: Lift & Shift + Optimise", description: "Migrate existing infrastructure to cloud with post-migration optimisation phase", pros: ["Fastest migration path", "Lower risk", "Can optimise in parallel"], cons: ["Initial cloud costs may be higher", "Technical debt carried forward"], recommended: false },
      { label: "Option B: Cloud-Native Refactor", description: "Re-architect core services for cloud-native patterns including containerisation and serverless", pros: ["30%+ cost reduction long-term", "Better scalability", "Modern architecture"], cons: ["Longer timeline", "Requires specialist skills"], recommended: true },
      { label: "Option C: Hybrid Model", description: "Keep sensitive workloads on-premise, migrate commodity services to cloud", pros: ["Data sovereignty compliance", "Gradual transition"], cons: ["Complexity of hybrid management", "Limited cost savings (~15%)"], recommended: false },
    ],
    expertNote: "Cloud-Native Refactor (Option B) aligns with your 3-year technology strategy and delivers the strongest cost reduction. Your current IFS Cloud ERP deployment already supports containerised workloads.",
    reportAttachment: { name: "Cloud_Migration_Strategy_Report.pdf", size: "4.1 MB", type: "PDF" },
    consultingEstimate: { timeline: "16–24 weeks", cost: "£120–180K", phases: [
      { phase: "Architecture Assessment", duration: "3 weeks", detail: "Current state analysis, target architecture design, migration roadmap" },
      { phase: "Foundation & Platform", duration: "4–6 weeks", detail: "Cloud platform setup, networking, security, CI/CD pipelines" },
      { phase: "Application Migration", duration: "6–10 weeks", detail: "Service refactoring, data migration, integration reconfiguration" },
      { phase: "Validation & Cutover", duration: "3–5 weeks", detail: "Performance testing, failover testing, phased cutover, hypercare" },
    ]},
  },
  "Real-time Analytics Platform": {
    size: "Small",
    options: [
      { label: "Option A: IFS Built-in Analytics", description: "Leverage IFS native reporting and dashboard capabilities with custom KPI configurations", pros: ["No additional licensing", "Seamless data access", "Fast to deploy"], cons: ["Limited advanced visualisation", "Dependent on IFS release cycle"], recommended: true },
      { label: "Option B: Third-Party BI Integration", description: "Integrate Power BI or Tableau with IFS data warehouse for advanced analytics", pros: ["Rich visualisation", "Cross-system reporting"], cons: ["Additional licensing cost", "Data latency from ETL"], recommended: false },
    ],
    expertNote: "IFS Built-in Analytics (Option A) is recommended as a quick win. Your current licence includes the analytics module — this can be configured and deployed within your existing Operational Success token balance.",
    reportAttachment: { name: "Analytics_Platform_Options_Brief.pdf", size: "1.2 MB", type: "PDF" },
    osTokenEstimate: 850,
  },
  "Supply Chain Optimization": {
    size: "Medium",
    options: [
      { label: "Option A: IFS Supply Chain Planning", description: "Deploy IFS Planning & Scheduling module with demand forecasting and supplier collaboration portal", pros: ["Integrated with existing ERP", "AI-driven demand sensing", "Supplier self-service"], cons: ["Requires data cleansing", "Change management for suppliers"], recommended: true },
      { label: "Option B: Best-of-Breed SCM", description: "Implement a specialist supply chain platform integrated via APIs", pros: ["Deep SCM capabilities", "Industry benchmarks"], cons: ["Integration complexity", "Additional vendor management", "Higher total cost"], recommended: false },
      { label: "Option C: Incremental Improvements", description: "Optimise current procurement workflows and add basic supplier scorecards", pros: ["Low cost", "Quick wins", "Minimal disruption"], cons: ["Limited impact (~5%)", "Doesn't address root causes"], recommended: false },
    ],
    expertNote: "IFS Supply Chain Planning (Option A) leverages your existing investment and delivers 15% cost reduction through better demand forecasting. The supplier portal alone could save 200+ hours per quarter.",
    reportAttachment: { name: "Supply_Chain_Optimisation_Report.pdf", size: "3.0 MB", type: "PDF" },
    consultingEstimate: { timeline: "10–14 weeks", cost: "£55–80K", phases: [
      { phase: "Data Assessment & Cleansing", duration: "2–3 weeks", detail: "Supplier data audit, master data cleanup, demand history analysis" },
      { phase: "Module Configuration", duration: "4–5 weeks", detail: "Planning module setup, forecasting models, supplier portal configuration" },
      { phase: "Integration & Testing", duration: "2–3 weeks", detail: "Supplier onboarding, UAT, forecast accuracy validation" },
      { phase: "Go-Live & Optimisation", duration: "2–3 weeks", detail: "Phased rollout, user training, performance tuning" },
    ]},
  },
  "Customer Portal Redesign": {
    size: "Small",
    options: [
      { label: "Option A: IFS Customer Lifecycle Management", description: "Use the IFS CLM portal framework with custom branding and self-service workflows", pros: ["Integrated with IFS data", "No separate hosting", "Quick to configure"], cons: ["Template-based design constraints"], recommended: true },
      { label: "Option B: Custom React Portal", description: "Build a fully custom portal using React with IFS API backend", pros: ["Complete design freedom", "Modern UX patterns"], cons: ["Higher development cost", "Ongoing maintenance burden"], recommended: false },
    ],
    expertNote: "IFS CLM Portal (Option A) is recommended — it can be configured using Operational Success tokens and provides 80% of the UX improvements at a fraction of the custom build cost.",
    reportAttachment: { name: "Customer_Portal_UX_Assessment.pdf", size: "1.8 MB", type: "PDF" },
    osTokenEstimate: 1200,
  },
  "Predictive Maintenance Engine": {
    size: "Large",
    options: [
      { label: "Option A: IFS IoT & Predictive Analytics", description: "Deploy IFS IoT Business Connector with built-in ML models for vibration, temperature, and cycle-based failure prediction", pros: ["Native IFS integration", "Pre-built ML models", "Real-time alerting"], cons: ["Requires IoT sensor deployment", "Higher upfront hardware cost"], recommended: true },
      { label: "Option B: Third-Party APM Platform", description: "Integrate a specialist asset performance management platform via APIs", pros: ["Deep analytics capabilities", "Industry benchmarks"], cons: ["Integration complexity", "Ongoing licence cost", "Data duplication"], recommended: false },
    ],
    expertNote: "IFS IoT & Predictive Analytics (Option A) is recommended given your existing IFS Cloud deployment. The pre-built models cover 85% of common failure modes and can be extended with custom models as your data matures.",
    reportAttachment: { name: "Predictive_Maintenance_Feasibility.pdf", size: "3.6 MB", type: "PDF" },
    consultingEstimate: { timeline: "12–18 weeks", cost: "£90–130K", phases: [
      { phase: "IoT Assessment & Sensor Planning", duration: "3 weeks", detail: "Asset criticality analysis, sensor specification, connectivity design" },
      { phase: "Platform Configuration", duration: "4–6 weeks", detail: "IoT connector setup, ML model training, alert threshold configuration" },
      { phase: "Pilot & Validation", duration: "3–5 weeks", detail: "Pilot on critical assets, accuracy validation, feedback loop" },
      { phase: "Rollout & Handover", duration: "2–4 weeks", detail: "Full deployment, operator training, runbook creation" },
    ]},
  },
  "Workforce Planning Module": {
    size: "Medium",
    options: [
      { label: "Option A: IFS Planning & Scheduling", description: "Leverage IFS workforce planning with skills matching, shift optimisation, and capacity forecasting", pros: ["Integrated with HR and project data", "AI-driven skills matching", "Compliance-aware scheduling"], cons: ["Requires clean skills taxonomy", "Change management for managers"], recommended: true },
      { label: "Option B: Standalone WFM Tool", description: "Deploy a specialist workforce management platform integrated via APIs", pros: ["Rich scheduling UI", "Mobile-first design"], cons: ["Integration overhead", "Duplicate employee data"], recommended: false },
    ],
    expertNote: "IFS Planning & Scheduling (Option A) is recommended — your existing skills data in IFS provides a strong foundation. Expected payback within 6 months through reduced agency spend and overtime.",
    reportAttachment: { name: "Workforce_Planning_Business_Case.pdf", size: "2.2 MB", type: "PDF" },
    consultingEstimate: { timeline: "8–12 weeks", cost: "£40–60K", phases: [
      { phase: "Skills Taxonomy & Data Prep", duration: "2 weeks", detail: "Skills audit, data cleansing, competency framework alignment" },
      { phase: "Module Configuration", duration: "3–4 weeks", detail: "Shift patterns, capacity rules, forecasting model setup" },
      { phase: "Testing & Pilot", duration: "2–3 weeks", detail: "UAT with pilot teams, forecast accuracy validation" },
      { phase: "Go-Live & Training", duration: "1–3 weeks", detail: "Rollout, manager training, adoption monitoring" },
    ]},
  },
  "Sustainability Reporting Dashboard": {
    size: "Small",
    options: [
      { label: "Option A: IFS Sustainability Hub", description: "Configure IFS built-in sustainability tracking with carbon calculation, waste metrics, and CSRD-aligned reporting templates", pros: ["No additional licensing", "Pre-built CSRD templates", "Integrated with operations data"], cons: ["Limited third-party data ingestion"], recommended: true },
      { label: "Option B: Dedicated ESG Platform", description: "Implement a specialist ESG reporting platform with broader scope and audit trails", pros: ["Comprehensive ESG coverage", "Audit-grade trails", "Investor reporting"], cons: ["Significant implementation cost", "Data integration effort"], recommended: false },
    ],
    expertNote: "IFS Sustainability Hub (Option A) is recommended as a fast path to CSRD compliance. Your operational data already covers 70% of required metrics — the gap is primarily Scope 3 supplier data.",
    reportAttachment: { name: "Sustainability_Reporting_Assessment.pdf", size: "1.5 MB", type: "PDF" },
    osTokenEstimate: 950,
  },
  "Mobile Field Service App": {
    size: "Medium",
    options: [
      { label: "Option A: IFS Mobile Workorder", description: "Deploy the IFS native mobile app with offline sync, barcode scanning, and IoT device pairing for field technicians", pros: ["Native IFS integration", "Offline-first architecture", "Built-in parts lookup"], cons: ["Limited UI customisation", "Requires MDM deployment"], recommended: true },
      { label: "Option B: Custom Mobile App", description: "Build a bespoke React Native field service app with IFS API backend", pros: ["Full UI control", "Custom workflows", "Brand alignment"], cons: ["6-month+ build time", "Ongoing maintenance", "Higher total cost"], recommended: false },
    ],
    expertNote: "IFS Mobile Workorder (Option A) is recommended — it ships with your current licence and supports offline sync out of the box. Field trials show 40% faster job completion vs paper-based processes.",
    reportAttachment: { name: "Mobile_Field_Service_Evaluation.pdf", size: "2.8 MB", type: "PDF" },
    consultingEstimate: { timeline: "6–10 weeks", cost: "£35–50K", phases: [
      { phase: "Requirements & MDM Setup", duration: "2 weeks", detail: "Device strategy, MDM configuration, security policies" },
      { phase: "App Configuration", duration: "2–4 weeks", detail: "Workorder flows, offline rules, parts catalogue, IoT pairing" },
      { phase: "Field Pilot", duration: "1–2 weeks", detail: "Pilot with selected technicians, feedback collection" },
      { phase: "Rollout", duration: "1–2 weeks", detail: "Full deployment, training, support handover" },
    ]},
  },
  "Invoice Automation & Matching": {
    size: "Medium",
    options: [
      { label: "Option A: IFS Invoice Automation", description: "Enable IFS three-way matching with AI-driven OCR, exception routing, and automated approval workflows", pros: ["Native ERP integration", "Pre-built matching rules", "Audit trail"], cons: ["Requires supplier onboarding", "OCR accuracy depends on invoice quality"], recommended: true },
      { label: "Option B: Standalone AP Automation", description: "Deploy a dedicated accounts payable automation platform integrated via APIs", pros: ["Best-in-class OCR", "Supplier portal"], cons: ["Integration complexity", "Duplicate master data", "Additional licensing"], recommended: false },
    ],
    expertNote: "IFS Invoice Automation (Option A) is recommended — the built-in matching engine handles 90%+ of standard invoices. AI-driven OCR accuracy improves with volume, reaching 95%+ within 3 months.",
    reportAttachment: { name: "Invoice_Automation_Business_Case.pdf", size: "2.0 MB", type: "PDF" },
    consultingEstimate: { timeline: "8–12 weeks", cost: "£40–55K", phases: [
      { phase: "Process Mapping & Data Prep", duration: "2 weeks", detail: "Current state AP analysis, matching rules definition, supplier data audit" },
      { phase: "Configuration & OCR Training", duration: "3–5 weeks", detail: "Matching engine setup, OCR model training, approval workflow design" },
      { phase: "Testing & Validation", duration: "2–3 weeks", detail: "Invoice sample testing, exception handling validation, UAT" },
      { phase: "Go-Live & Supplier Onboarding", duration: "1–2 weeks", detail: "Phased rollout, supplier communication, hypercare" },
    ]},
  },
};

export type ImplementationItem = {
  recTitle: string;
  route: "Success" | "Consulting" | "Partner";
  businessOwner: string;
  ifsOwner: string;
  stage: "Requested" | "Discovery" | "Planning" | "Configuration" | "Testing" | "Go-Live" | "Complete";
  estimatedCompletion: string;
};

export const seededImplementations: ImplementationItem[] = [];

export const implementationStageOrder: ImplementationItem["stage"][] = [
  "Requested", "Discovery", "Planning", "Configuration", "Testing", "Go-Live", "Complete",
];

export const instanceRecommendationMap: Record<string, string[]> = {
  "ifs-cloud-erp": ["Process Automation Initiative", "Cloud Infrastructure Migration", "Real-time Analytics Platform", "Supply Chain Optimization", "Customer Portal Redesign", "Predictive Maintenance Engine", "Workforce Planning Module", "Sustainability Reporting Dashboard", "Invoice Automation & Matching"],
  "ifs-field-service": ["Mobile Field Service App", "Predictive Maintenance Engine", "Process Automation Initiative", "Customer Portal Redesign"],
  "ifs-asset-mgmt": ["Predictive Maintenance Engine", "Sustainability Reporting Dashboard", "Process Automation Initiative"],
  "ifs-analytics": ["Real-time Analytics Platform", "Sustainability Reporting Dashboard", "Workforce Planning Module"],
  "ifs-mobile": ["Mobile Field Service App", "Customer Portal Redesign"],
};

export type CrimsService = {
  id: string;
  name: string;
  description: string;
  agentSummary: string;
  agentTokens: number;
  expertSummary: string;
};

export const crimsServices: CrimsService[] = [
  {
    id: "brs",
    name: "Business Requirements Specification",
    description: "Structured capture and validation of business requirements against IFS solution capabilities",
    agentSummary: "This agent analyses your existing business process documentation and IFS configuration to auto-generate a draft Business Requirements Specification. It cross-references your active modules, data model, and integration points to identify gaps and suggest requirement categories.",
    agentTokens: 38,
    expertSummary: "A senior IFS business analyst will conduct a series of structured workshops with your key stakeholders to capture, validate, and prioritise business requirements. Deliverables include a formal BRS document, traceability matrix, and sign-off pack.",
  },
  {
    id: "iar",
    name: "Integration Architecture Review",
    description: "Assessment of current and planned integration patterns, middleware, and data flows",
    agentSummary: "This agent scans your IFS integration landscape — APIs, middleware connections, and data exchange patterns — to produce an architecture health report. It flags deprecated connectors, identifies single points of failure, and recommends optimisation paths.",
    agentTokens: 42,
    expertSummary: "An integration architect will review your current integration topology, middleware stack, and API usage patterns. Deliverables include an integration architecture diagram, risk assessment, and a recommended target-state design aligned with IFS best practices.",
  },
  {
    id: "crims",
    name: "CRIMS Assessment",
    description: "Change Request, Interface, and Modification assessment to identify customisation risk and technical debt",
    agentSummary: "This agent audits your IFS environment for custom modifications, interface configurations, and outstanding change requests. It produces a risk-scored inventory of all CRIMs items with upgrade impact analysis and remediation recommendations.",
    agentTokens: 45,
    expertSummary: "A CRIMS specialist will perform a comprehensive audit of your customisations, interfaces, and modifications. Deliverables include a CRIMS register, risk heatmap, upgrade impact assessment, and a prioritised remediation roadmap.",
  },
];

export interface KpiLibraryItem {
  id: string;
  name: string;
  unit?: string;
  description: string;
}

export interface KpiSubIndustry {
  id: string;
  name: string;
  kpis: KpiLibraryItem[];
}

export interface KpiIndustry {
  id: string;
  name: string;
  icon: string;
  subIndustries: KpiSubIndustry[];
}

export const kpiLibrary: KpiIndustry[] = [
  {
    id: "aerospace",
    name: "Aerospace & Defense",
    icon: "✈️",
    subIndustries: [
      {
        id: "aerospace-mro",
        name: "MRO & Maintenance",
        kpis: [
          { id: "a1", name: "Improve Machining Accuracy", unit: "%", description: "Percentage of machined parts meeting specification tolerances" },
          { id: "a2", name: "Improve Asset Availability", unit: "%", description: "Percentage of time critical assets are available and operational" },
          { id: "a3", name: "Reduce Total Part Turn-Around Time (TAT)", unit: "days", description: "Average days from part induction to return to service" },
          { id: "a4", name: "Reduce Cost of Poor Quality (COPQ)", unit: "$", description: "Total cost attributed to quality failures, rework and scrap" },
          { id: "a5", name: "Improve Standard Task Times", unit: "%", description: "Adherence to standard time estimates across maintenance tasks" },
          { id: "a6", name: "Reduce Backlog of Unprocessed Work Orders", unit: "count", description: "Number of work orders awaiting processing or assignment" },
        ],
      },
      {
        id: "aerospace-supply",
        name: "Supply Chain & Production",
        kpis: [
          { id: "a7", name: "Reduce Scrap Rate", unit: "%", description: "Percentage of produced parts rejected as non-conforming" },
          { id: "a8", name: "Reduce Task Cycle Time", unit: "hours", description: "Average time to complete a defined production or maintenance task" },
          { id: "a9", name: "Improve On-Time Delivery", unit: "%", description: "Percentage of orders or deliveries completed on or before scheduled date" },
          { id: "a10", name: "Reduce Cost of Part Inventory", unit: "$", description: "Total cost of holding and managing spare parts inventory" },
        ],
      },
      {
        id: "aerospace-compliance",
        name: "Compliance & Quality",
        kpis: [
          { id: "a11", name: "Reduce Audit Non-Conformances", unit: "count", description: "Number of non-conformances identified during quality audits" },
          { id: "a12", name: "Improve First Time Fix Rate", unit: "%", description: "Percentage of tasks completed correctly without rework" },
          { id: "a13", name: "Reduce Regulatory Compliance Incidents", unit: "count", description: "Number of regulatory or airworthiness compliance incidents per period" },
        ],
      },
    ],
  },
  {
    id: "construction",
    name: "Construction & Engineering",
    icon: "🏗️",
    subIndustries: [
      {
        id: "construction-project",
        name: "Project Management",
        kpis: [
          { id: "c1", name: "Eliminate/Reduce Project Control Effort", unit: "hours", description: "Staff hours spent on project control administration per period" },
          { id: "c2", name: "Improve Project Baseline Management", unit: "%", description: "Percentage of projects with an approved, up-to-date baseline plan" },
          { id: "c3", name: "Reduce Project Support & Approval Time", unit: "days", description: "Average days from request to management approval on project changes" },
          { id: "c4", name: "Improve Reporting to Client Timeliness", unit: "%", description: "Percentage of client reports delivered on time and without revision" },
          { id: "c5", name: "Construction of Project Production Management", unit: "%", description: "Percentage of production milestones met against project plan" },
        ],
      },
      {
        id: "construction-site",
        name: "Site Operations",
        kpis: [
          { id: "c6", name: "Improve Site Data Office Productivity", unit: "%", description: "Reduction in administrative effort required for site data management" },
          { id: "c7", name: "Reduce Backlog of Unprocessed Orders", unit: "count", description: "Number of purchase or work orders awaiting processing on site" },
          { id: "c8", name: "Reduce Customer-Related Maintenance Cost", unit: "$", description: "Total cost of maintenance activities attributable to customer scope changes" },
          { id: "c9", name: "Improve Equipment Utilisation Rate", unit: "%", description: "Percentage of scheduled time that site equipment is productively used" },
        ],
      },
      {
        id: "construction-safety",
        name: "Safety & Compliance",
        kpis: [
          { id: "c10", name: "Reduce Safety Incidents on Site", unit: "count", description: "Total recordable safety incidents per 100,000 hours worked" },
          { id: "c11", name: "Improve Environmental Compliance Rate", unit: "%", description: "Percentage of environmental checks passed without corrective action" },
          { id: "c12", name: "Reduce Rework Cost", unit: "$", description: "Total cost attributed to construction rework and defect rectification" },
        ],
      },
    ],
  },
  {
    id: "energy",
    name: "Energy, Utilities & Resources",
    icon: "⚡",
    subIndustries: [
      {
        id: "energy-utilities",
        name: "Utilities & Grid",
        kpis: [
          { id: "e1", name: "Decrease Time to Connect Customer (CX)", unit: "days", description: "Average days from customer application to live connection" },
          { id: "e2", name: "Decrease Work Order to Production Cycle", unit: "days", description: "Average days from work order creation to work completion" },
          { id: "e3", name: "Improve Environmental Compliance Rate", unit: "%", description: "Percentage of environmental reporting periods with zero violations" },
          { id: "e4", name: "Improve Emergency Response Effectiveness", unit: "minutes", description: "Average response time to emergency incidents on the network" },
          { id: "e5", name: "Decrease Unplanned Downtime", unit: "hours", description: "Total unplanned outage hours per asset per period" },
        ],
      },
      {
        id: "energy-oil-gas",
        name: "Oil & Gas",
        kpis: [
          { id: "e6", name: "Decrease EG Production Cost", unit: "$/unit", description: "Cost per unit of energy or gas produced" },
          { id: "e7", name: "Improve Pipeline Gas Inventory Management", unit: "%", description: "Accuracy of gas inventory reconciliation versus metered volumes" },
          { id: "e8", name: "Improve Timely Completion of Projects", unit: "%", description: "Percentage of capital projects completed on or before planned date" },
          { id: "e9", name: "Reduce Inventory Value (Physical Tracking)", unit: "$", description: "Reduction in inventory holding value through improved tracking" },
          { id: "e10", name: "Optimization of Plant Risk Management", unit: "score", description: "Risk score improvement across plant operations assessment" },
        ],
      },
      {
        id: "energy-mining",
        name: "Mining & Resources",
        kpis: [
          { id: "e11", name: "Reduce Safety Incidents on Job Site", unit: "count", description: "Total recordable safety incidents per 200,000 hours worked" },
          { id: "e12", name: "Optimize Use of Maintenance Activities", unit: "%", description: "Percentage of maintenance activities completed as planned (preventive vs reactive)" },
          { id: "e13", name: "Increase Use of Safety Notes in System", unit: "%", description: "Percentage of work orders with safety notes attached" },
          { id: "e14", name: "Reduce Unscheduled Equipment Downtime", unit: "hours", description: "Unscheduled downtime hours per asset class per month" },
        ],
      },
    ],
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    icon: "🏭",
    subIndustries: [
      {
        id: "mfg-discrete",
        name: "Discrete Manufacturing",
        kpis: [
          { id: "m1", name: "Reduction in Scrap", unit: "%", description: "Percentage reduction in scrapped or non-conforming parts per production run" },
          { id: "m2", name: "Reduce Inventory Value via Physical Tracking", unit: "$", description: "Reduction in excess inventory value through improved tracking accuracy" },
          { id: "m3", name: "Optimize Use of Maintenance Activities", unit: "%", description: "Ratio of planned to unplanned maintenance activities" },
          { id: "m4", name: "Reduce Unscheduled Downtime", unit: "hours", description: "Hours of unplanned production downtime per period" },
          { id: "m5", name: "Improve On-Time Delivery Rate", unit: "%", description: "Percentage of customer orders shipped on or before committed date" },
        ],
      },
      {
        id: "mfg-process",
        name: "Process Manufacturing",
        kpis: [
          { id: "m6", name: "Optimization of Plant Risk Management Process", unit: "score", description: "Composite risk score across safety, quality, and environmental dimensions" },
          { id: "m7", name: "Reduce Safety Incidents on Job Site", unit: "count", description: "Total recordable safety incidents per 100,000 hours worked" },
          { id: "m8", name: "Increase Efficiency Implementing Changes", unit: "days", description: "Average lead time to implement approved process changes" },
          { id: "m9", name: "Reduce Batch Cycle Time", unit: "hours", description: "Average time to complete one production batch" },
        ],
      },
      {
        id: "mfg-food",
        name: "Food & Beverage",
        kpis: [
          { id: "m10", name: "Improve Food Safety Compliance Rate", unit: "%", description: "Percentage of production batches passing all food safety checks" },
          { id: "m11", name: "Reduce Waste & Yield Loss", unit: "%", description: "Percentage of raw material input converted to sellable product" },
          { id: "m12", name: "Improve Traceability Response Time", unit: "hours", description: "Average time to complete a full batch traceability report" },
        ],
      },
    ],
  },
  {
    id: "services",
    name: "Services & Telco",
    icon: "📡",
    subIndustries: [
      {
        id: "services-field",
        name: "Field Service",
        kpis: [
          { id: "s1", name: "Improve Travel Time Efficiency", unit: "%", description: "Reduction in average technician travel time per job" },
          { id: "s2", name: "Reduce Average Cycle Time per Work Order", unit: "hours", description: "Average time from work order creation to closure" },
          { id: "s3", name: "Improve Resource Utilisation Rate", unit: "%", description: "Percentage of scheduled working hours spent on billable or productive work" },
          { id: "s4", name: "Improve First Time Fix Rate", unit: "%", description: "Percentage of service calls resolved without a return visit" },
          { id: "s5", name: "Optimize Maintenance Configuration", unit: "%", description: "Percentage of assets on an optimised preventive maintenance schedule" },
        ],
      },
      {
        id: "services-telco",
        name: "Telecommunications",
        kpis: [
          { id: "s6", name: "Sync Main Optimizations (Message Services)", unit: "%", description: "Percentage of messaging service configurations correctly optimised" },
          { id: "s7", name: "Explore Potential Time (Decrease Scheduled Downtime)", unit: "hours", description: "Reduction in planned maintenance window duration per period" },
          { id: "s8", name: "Improve Mean Time to Restore (MTTR)", unit: "hours", description: "Average time to restore service following a fault or outage" },
          { id: "s9", name: "Reduce Cost per Fault Resolution", unit: "$", description: "Average total cost to diagnose and resolve a network fault" },
        ],
      },
      {
        id: "services-professional",
        name: "Professional Services",
        kpis: [
          { id: "s10", name: "Improve Project Margin", unit: "%", description: "Average gross margin achieved across delivered projects" },
          { id: "s11", name: "Improve Consultant Utilisation Rate", unit: "%", description: "Percentage of consultant hours billed to client engagements" },
          { id: "s12", name: "Reduce Time to Invoice", unit: "days", description: "Average days from project milestone completion to invoice raised" },
        ],
      },
    ],
  },
];
