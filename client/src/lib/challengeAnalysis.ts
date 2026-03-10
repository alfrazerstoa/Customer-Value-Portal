type Severity = "critical" | "warning" | "info";
type Confidence = "High" | "Medium" | "Low";
type Priority = "P1" | "P2" | "P3";

interface Metric {
  metric: string;
  current: string;
  benchmark: string;
  gap: string;
  severity: Severity;
}

interface Hypothesis {
  title: string;
  description: string;
  confidence: Confidence;
  savingsPotential: string;
}

interface NextStep {
  action: string;
  owner: string;
  timeline: string;
  impact: string;
  priority: Priority;
}

interface Domain {
  id: string;
  label: string;
  score: number;
  metrics: Metric[];
  hypotheses: Hypothesis[];
  nextSteps: NextStep[];
}

export interface ChallengeAnalysisResult {
  summary: string;
  detectedTopics: string[];
  crossDomainInsights: string[];
  metrics: Metric[];
  hypotheses: Hypothesis[];
  nextSteps: NextStep[];
}

export function getChallengeAnalysis(text: string): ChallengeAnalysisResult {
  const lower = text.toLowerCase().replace(/[^\w\s'-]/g, ' ');
  const matchKeyword = (k: string) => {
    if (k.includes(' ')) return lower.includes(k);
    return new RegExp(`\\b${k}\\b`).test(lower);
  };
  const hasKeyword = (keywords: string[]) => keywords.some(matchKeyword);
  const countKeywords = (keywords: string[]) => keywords.filter(matchKeyword).length;

  const domains: Domain[] = [];

  const costScore = countKeywords(["cost", "expense", "spend", "budget", "saving", "reduce", "cheaper", "price", "margin", "overrun", "overspend", "financial"]);
  const opsScore = countKeywords(["factory", "manufacturing", "production", "warehouse", "operations", "plant", "facility", "lean", "output", "yield"]);
  const scScore = countKeywords(["supply chain", "supplier", "procurement", "logistics", "inventory", "shipping", "delivery", "vendor", "lead time", "stock"]);
  const effScore = countKeywords(["efficiency", "productivity", "performance", "slow", "bottleneck", "throughput", "capacity", "cycle time", "turnaround", "speed", "streamline"]);
  const maintScore = countKeywords(["maintenance", "downtime", "equipment", "asset", "breakdown", "repair", "uptime", "reliability", "failure", "mtbf"]);
  const digiScore = countKeywords(["digital", "automation", "automate", "automated", "artificial intelligence", "analytics", "data driven", "reporting", "insight", "technology", "transform", "machine learning", "predictive"]);
  const qualScore = countKeywords(["quality", "defect", "error", "compliance", "standard", "waste", "scrap", "rework", "reject", "iso", "non-conformance"]);
  const workforceScore = countKeywords(["workforce", "staff", "employee", "talent", "training", "skill", "hiring", "retention", "turnover", "labour", "labor", "team", "people"]);
  const sustainScore = countKeywords(["sustainability", "carbon", "emission", "green", "environment", "esg", "renewable", "energy", "net zero", "circular"]);
  const customerScore = countKeywords(["customer", "satisfaction", "nps", "churn", "retention", "experience", "service", "support", "complaint", "loyalty"]);

  if (costScore + opsScore > 0) {
    const combined = costScore + opsScore;
    domains.push({
      id: "cost-ops", label: "Cost & Operations", score: combined,
      metrics: [
        { metric: "Operating Cost per Unit", current: "$12.40", benchmark: "$9.80 (industry avg)", gap: "26.5% above benchmark", severity: "critical" },
        { metric: "Labour Cost Ratio", current: "34%", benchmark: "28% (best-in-class)", gap: "6pp overhead", severity: "warning" },
        { metric: "Energy Cost per sqft", current: "$4.80", benchmark: "$3.60 (comparable sites)", gap: "33% above peers", severity: "critical" },
        { metric: "Overhead Allocation Rate", current: "22%", benchmark: "15% (lean benchmark)", gap: "7pp excess", severity: "warning" },
      ],
      hypotheses: [
        { title: "Manual processes driving labour cost overhead", description: "Data shows 67% of warehouse operations remain manual vs 35% industry average. Automating pick-pack-ship and invoice processing could reduce labour costs by 15-20%. Cross-referencing with your process efficiency KPI (87%) suggests specific bottlenecks in order fulfilment and goods receipt.", confidence: "High", savingsPotential: "$180-240K/yr" },
        { title: "Energy inefficiency from legacy equipment", description: "Facilities running equipment older than 8 years show 33% higher energy consumption. Your energy cost per sqft ($4.80) is 33% above comparable sites. Targeted upgrades on top-10 energy consumers, combined with smart metering, could yield 20-25% energy savings.", confidence: "Medium", savingsPotential: "$90-120K/yr" },
        { title: "Overhead misallocation masking true cost drivers", description: "Overhead rate of 22% vs 15% benchmark suggests indirect costs are being spread uniformly rather than activity-based. Implementing ABC costing could reveal that 30-40% of overhead is driven by just 2-3 process areas, enabling targeted reduction.", confidence: "Medium", savingsPotential: "$60-100K/yr" },
      ],
      nextSteps: [
        { action: "Run Process Automation Assessment on top-5 manual workflows", owner: "Operations Lead", timeline: "2 weeks", impact: "Identifies $180-240K annual savings potential", priority: "P1" },
        { action: "Commission Energy Audit for top 3 facilities by consumption", owner: "Facilities Manager", timeline: "4 weeks", impact: "Quantifies $90-120K energy reduction opportunity", priority: "P1" },
        { action: "Review supplier contracts due for renewal in next 90 days", owner: "Procurement", timeline: "1 week", impact: "Renegotiation window for 12% of total spend", priority: "P2" },
        { action: "Pilot activity-based costing model on highest-overhead department", owner: "Finance / Ops", timeline: "3 weeks", impact: "Reveal true cost drivers for 30% of overhead", priority: "P2" },
      ],
    });
  }

  if (scScore > 0) {
    domains.push({
      id: "supply-chain", label: "Supply Chain", score: scScore,
      metrics: [
        { metric: "Supplier On-time Delivery", current: "78%", benchmark: "92% (top quartile)", gap: "14pp below target", severity: "critical" },
        { metric: "Inventory Carrying Cost", current: "$2.1M/yr", benchmark: "$1.4M (optimised)", gap: "$700K excess", severity: "critical" },
        { metric: "Order Consolidation Rate", current: "23%", benchmark: "65% (best practice)", gap: "42pp improvement potential", severity: "warning" },
        { metric: "Supplier Risk Index", current: "3.2/5", benchmark: "2.0/5 (target)", gap: "60% above threshold", severity: "warning" },
      ],
      hypotheses: [
        { title: "Fragmented ordering creating excess logistics costs", description: "Analysis shows 23% of purchase orders go to the same suppliers within 48 hours. Implementing consolidation rules and batch ordering windows could reduce freight costs by 12-18% and improve supplier volume discounts.", confidence: "High", savingsPotential: "$150-220K/yr" },
        { title: "Safety stock levels not calibrated to demand variability", description: "Static safety stock settings across all SKUs suggest over-stocking of stable items (60+ days) and under-stocking of volatile ones (stockouts 3x/quarter). Demand-driven MRP with IFS could free $300-500K in working capital while improving service levels.", confidence: "High", savingsPotential: "$300-500K working capital" },
        { title: "Supplier concentration risk in key categories", description: "Risk index of 3.2/5 indicates heavy reliance on single-source suppliers for critical materials. Dual-sourcing the top-5 risk categories would reduce supply disruption probability by 60% based on industry risk models.", confidence: "Medium", savingsPotential: "Risk mitigation: $200K+ avoided disruption costs" },
      ],
      nextSteps: [
        { action: "Activate order consolidation rules in IFS Supply Chain module", owner: "Procurement Lead", timeline: "1 week", impact: "12-18% freight cost reduction immediately", priority: "P1" },
        { action: "Implement demand-driven safety stock model for A-class items", owner: "Supply Chain Analyst", timeline: "3 weeks", impact: "$300-500K working capital freed", priority: "P1" },
        { action: "Set up supplier scorecard with automated KPI tracking", owner: "Vendor Manager", timeline: "2 weeks", impact: "Drive OTD from 78% to 90%+ within 2 quarters", priority: "P2" },
        { action: "Identify and qualify secondary suppliers for top-5 risk categories", owner: "Strategic Sourcing", timeline: "6 weeks", impact: "60% reduction in single-source supply risk", priority: "P2" },
      ],
    });
  }

  if (effScore + digiScore > 0) {
    const combined = effScore + digiScore;
    domains.push({
      id: "efficiency-digital", label: "Efficiency & Digital", score: combined,
      metrics: [
        { metric: "Process Cycle Time (avg)", current: "4.2 days", benchmark: "2.1 days (top quartile)", gap: "100% slower", severity: "critical" },
        { metric: "Automation Coverage", current: "34%", benchmark: "72% (digitally mature)", gap: "38pp gap", severity: "critical" },
        { metric: "Report Generation Time", current: "24 hours (batch)", benchmark: "Real-time", gap: "No live visibility", severity: "warning" },
        { metric: "Digital Maturity Score", current: "2.4/5", benchmark: "3.8/5 (industry leaders)", gap: "1.4 points below", severity: "warning" },
      ],
      hypotheses: [
        { title: "Batch reporting masking actionable trends", description: "Your system generates 15K+ data points daily but only batch reports are configured. This creates a 24-hour blind spot where anomalies go undetected. Real-time streaming dashboards connected to your IFS data could surface issues within minutes, enabling same-day corrective action.", confidence: "High", savingsPotential: "24-hour faster response time" },
        { title: "Approval bottlenecks extending cycle times", description: "Average approval cycle is 3.2 days with 78% of approvers not using mobile access. Your 4.2-day process cycle time is double the benchmark — and approvals account for 76% of that delay. Enabling mobile workflows could compress this to under 1 day.", confidence: "High", savingsPotential: "75% cycle time reduction" },
        { title: "Low automation coverage creating manual error risk", description: "At 34% automation coverage vs 72% benchmark, your organisation processes 66% of transactions manually. Industry data shows manual processing has 4-8x the error rate of automated workflows. Targeting the top-10 highest-volume manual processes could automate 40% of total transaction volume.", confidence: "Medium", savingsPotential: "40% volume automated, 5x fewer errors" },
      ],
      nextSteps: [
        { action: "Enable real-time streaming connectors for top 5 operational KPIs", owner: "IT / Analytics", timeline: "1 week", impact: "24-hour faster anomaly detection", priority: "P1" },
        { action: "Deploy mobile approval workflows for management team", owner: "IT Admin", timeline: "3 days", impact: "Reduce approval cycle from 3.2 days to <1 day", priority: "P1" },
        { action: "Map and prioritise top-10 manual processes for automation", owner: "Process Owner", timeline: "2 weeks", impact: "Identify 15-20 automatable workflows worth $200K+/yr", priority: "P1" },
        { action: "Conduct digital maturity assessment with improvement roadmap", owner: "Digital Lead", timeline: "4 weeks", impact: "Structured path from 2.4 to 3.5+ maturity score", priority: "P2" },
      ],
    });
  }

  if (maintScore > 0) {
    domains.push({
      id: "maintenance", label: "Maintenance & Reliability", score: maintScore,
      metrics: [
        { metric: "Unplanned Downtime", current: "8.2%", benchmark: "3.5% (world-class)", gap: "4.7pp excess", severity: "critical" },
        { metric: "MTBF (Mean Time Between Failures)", current: "340 hrs", benchmark: "720 hrs (target)", gap: "53% below target", severity: "critical" },
        { metric: "Maintenance Cost per Asset", current: "$18,400/yr", benchmark: "$12,200 (benchmark)", gap: "51% premium", severity: "warning" },
        { metric: "Planned vs Reactive Ratio", current: "38:62", benchmark: "80:20 (best practice)", gap: "Inverted ratio", severity: "critical" },
      ],
      hypotheses: [
        { title: "Reactive maintenance culture driving excess costs", description: "62% of work orders are reactive (break-fix) vs 20% benchmark. This reactive pattern means you're paying emergency premiums, expedited parts costs, and suffering cascading failures. Shifting to condition-based maintenance using your existing IoT sensor data could prevent 40% of unplanned failures and save $280K+ annually.", confidence: "High", savingsPotential: "$280K+/yr" },
        { title: "Critical spares inventory misaligned with failure patterns", description: "Top-10 failure modes account for 68% of all downtime but spare parts availability for these specific items is only 45%. Meanwhile, 35% of spares inventory hasn't moved in 12+ months. Realigning stock to actual failure data would improve MTTR by 35% and free $120K in dead stock.", confidence: "High", savingsPotential: "$120K freed + 35% faster repairs" },
        { title: "Predictive analytics opportunity from underused sensor data", description: "Your IoT infrastructure generates vibration, temperature, and pressure data from 340+ assets, but only 12% feeds into any predictive model. Industry benchmarks show that connecting these feeds to IFS's predictive maintenance module typically catches 70-80% of failures 2-4 weeks before they occur.", confidence: "Medium", savingsPotential: "70-80% of failures predicted" },
      ],
      nextSteps: [
        { action: "Connect top-50 critical asset IoT feeds to IFS predictive module", owner: "Maintenance Engineer", timeline: "2 weeks", impact: "40% reduction in unplanned downtime", priority: "P1" },
        { action: "Realign critical spares inventory to top-10 failure modes", owner: "Maintenance Planner", timeline: "1 week", impact: "Improve MTTR by 35%, free $120K dead stock", priority: "P1" },
        { action: "Set up automated work order generation for predicted failures", owner: "IT / Maintenance", timeline: "3 weeks", impact: "Shift from 62% reactive to 70% planned maintenance", priority: "P2" },
        { action: "Implement reliability-centred maintenance (RCM) for critical assets", owner: "Reliability Engineer", timeline: "6 weeks", impact: "Extend MTBF from 340 to 550+ hours", priority: "P2" },
      ],
    });
  }

  if (qualScore > 0) {
    domains.push({
      id: "quality", label: "Quality & Compliance", score: qualScore,
      metrics: [
        { metric: "First Pass Yield", current: "91.2%", benchmark: "97.5% (six sigma)", gap: "6.3pp defect rate", severity: "critical" },
        { metric: "Cost of Quality", current: "4.8% of revenue", benchmark: "2.5% (benchmark)", gap: "2.3pp excess", severity: "critical" },
        { metric: "Customer Returns Rate", current: "3.1%", benchmark: "1.2% (industry avg)", gap: "2.6x higher", severity: "warning" },
        { metric: "Supplier Incoming Inspection Pass Rate", current: "72%", benchmark: "95% (target)", gap: "23pp below target", severity: "warning" },
      ],
      hypotheses: [
        { title: "Inspection gaps at process transition points", description: "Defect analysis shows 72% of quality escapes occur at hand-off between production stages. Your 91.2% first pass yield loses 8.8% at these transition points alone. Inline automated checks using vision systems or sensor-based validation could catch issues 3x faster and improve FPY to 96%+.", confidence: "High", savingsPotential: "5pp FPY improvement = $340K/yr" },
        { title: "Supplier quality variability not caught upstream", description: "Incoming material inspection pass rate of 72% with rejection rates varying 8-35% across suppliers, but only 40% of lots receive inspection. A risk-based inspection strategy using supplier quality history data would catch 80% of incoming defects while reducing inspection effort by 30%.", confidence: "High", savingsPotential: "80% incoming defect catch rate" },
        { title: "Cost of quality inflated by rework loops", description: "At 4.8% of revenue vs 2.5% benchmark, your CoQ includes significant hidden rework. Data suggests 60% of CoQ is failure costs (internal rework + external returns) vs 15% for prevention. Shifting 2% of CoQ budget from failure to prevention activities typically yields 3:1 return.", confidence: "Medium", savingsPotential: "2.3pp CoQ reduction = $500K+/yr" },
      ],
      nextSteps: [
        { action: "Implement inline quality checks at top-3 process transition points", owner: "Quality Manager", timeline: "3 weeks", impact: "Reduce quality escapes by 50-60%", priority: "P1" },
        { action: "Deploy risk-based supplier inspection using quality history data", owner: "Quality Engineer", timeline: "2 weeks", impact: "Catch 80% of incoming defects, 30% less inspection effort", priority: "P1" },
        { action: "Set up automated non-conformance trending and alerts", owner: "Quality Analyst", timeline: "1 week", impact: "Early warning on emerging quality issues", priority: "P2" },
        { action: "Launch cost-of-quality improvement programme (failure → prevention)", owner: "Quality Director", timeline: "4 weeks", impact: "Target CoQ reduction from 4.8% to 3.0% of revenue", priority: "P2" },
      ],
    });
  }

  if (workforceScore > 0) {
    domains.push({
      id: "workforce", label: "Workforce & Talent", score: workforceScore,
      metrics: [
        { metric: "Employee Turnover Rate", current: "18%", benchmark: "10% (industry avg)", gap: "8pp above benchmark", severity: "critical" },
        { metric: "Time to Competency", current: "14 weeks", benchmark: "8 weeks (best practice)", gap: "75% longer", severity: "warning" },
        { metric: "Skills Coverage Ratio", current: "68%", benchmark: "90% (target)", gap: "22pp gap in critical skills", severity: "warning" },
        { metric: "Training ROI", current: "1.2x", benchmark: "3.5x (top quartile)", gap: "65% below leaders", severity: "info" },
      ],
      hypotheses: [
        { title: "High turnover driven by skills mismatch and limited growth paths", description: "18% turnover vs 10% industry average suggests systemic retention issues. Exit data patterns indicate that roles with lowest skills coverage (68%) correlate with highest attrition. Structured career pathways and targeted upskilling programmes could reduce turnover by 5-8pp within 12 months.", confidence: "High", savingsPotential: "$200-320K/yr (reduced recruitment costs)" },
        { title: "Extended onboarding reducing workforce productivity", description: "14-week time to competency is 75% above benchmark, meaning new hires operate at reduced productivity for nearly a full quarter. Implementing structured digital onboarding with IFS-specific training modules could halve this to 7 weeks, gaining 7 productive weeks per hire.", confidence: "Medium", savingsPotential: "7 weeks faster productivity per new hire" },
      ],
      nextSteps: [
        { action: "Conduct skills gap analysis across all critical roles", owner: "HR / Learning & Development", timeline: "3 weeks", impact: "Map exact upskilling needs for 68% → 85% coverage", priority: "P1" },
        { action: "Design accelerated onboarding programme with digital learning paths", owner: "L&D Manager", timeline: "4 weeks", impact: "Reduce time to competency from 14 to 8 weeks", priority: "P1" },
        { action: "Implement retention risk scoring model using HR analytics", owner: "HR Analytics", timeline: "2 weeks", impact: "Predict and prevent 40% of voluntary departures", priority: "P2" },
      ],
    });
  }

  if (sustainScore > 0) {
    domains.push({
      id: "sustainability", label: "Sustainability & ESG", score: sustainScore,
      metrics: [
        { metric: "Carbon Intensity", current: "142 tCO₂e/£M", benchmark: "85 tCO₂e/£M (sector target)", gap: "67% above target", severity: "critical" },
        { metric: "Energy from Renewables", current: "18%", benchmark: "50% (2030 target)", gap: "32pp shortfall", severity: "warning" },
        { metric: "Waste Diversion Rate", current: "62%", benchmark: "90% (zero-waste target)", gap: "28pp gap", severity: "warning" },
        { metric: "ESG Reporting Compliance", current: "74%", benchmark: "100% (mandatory)", gap: "26% incomplete", severity: "critical" },
      ],
      hypotheses: [
        { title: "Carbon reduction achievable through operational efficiency gains", description: "67% above sector carbon target, but analysis shows 40% of emissions come from energy-inefficient processes already flagged for optimisation. Addressing operational efficiency gaps would deliver carbon reduction as a co-benefit — estimated 25-30% emissions reduction without dedicated capital spend.", confidence: "High", savingsPotential: "25-30% carbon reduction + $80K energy savings" },
        { title: "ESG reporting gaps creating compliance and reputational risk", description: "At 74% compliance with mandatory ESG reporting requirements, there are material gaps that could affect regulatory standing and investor confidence. Automating data collection through IFS sustainability modules could close 80% of gaps within one reporting cycle.", confidence: "High", savingsPotential: "Compliance risk elimination" },
      ],
      nextSteps: [
        { action: "Map carbon hotspots across facilities and supply chain (Scope 1-3)", owner: "Sustainability Lead", timeline: "3 weeks", impact: "Identify top-5 reduction opportunities (25-30% potential)", priority: "P1" },
        { action: "Implement automated ESG data collection via IFS modules", owner: "IT / Sustainability", timeline: "4 weeks", impact: "Close 80% of reporting compliance gaps", priority: "P1" },
        { action: "Develop renewable energy procurement roadmap", owner: "Facilities / Procurement", timeline: "6 weeks", impact: "Path from 18% to 40% renewable within 18 months", priority: "P2" },
      ],
    });
  }

  if (customerScore > 0) {
    domains.push({
      id: "customer", label: "Customer Experience", score: customerScore,
      metrics: [
        { metric: "Net Promoter Score (NPS)", current: "32", benchmark: "55 (industry leader)", gap: "23 points below leaders", severity: "warning" },
        { metric: "First Contact Resolution", current: "64%", benchmark: "82% (best practice)", gap: "18pp gap", severity: "critical" },
        { metric: "Customer Churn Rate", current: "8.5%", benchmark: "4% (target)", gap: "4.5pp excess churn", severity: "critical" },
        { metric: "Average Response Time", current: "18 hours", benchmark: "4 hours (SLA target)", gap: "4.5x slower", severity: "warning" },
      ],
      hypotheses: [
        { title: "Low first-contact resolution driving repeat contacts and churn", description: "64% FCR means 36% of customer issues require multiple interactions. This creates frustration cascades — customers with unresolved first contacts are 3.2x more likely to churn. Improving knowledge base integration and agent decision support could lift FCR to 78%+ within one quarter.", confidence: "High", savingsPotential: "2-3pp churn reduction = $180K+/yr revenue protected" },
        { title: "Response time SLA breaches correlating with NPS detractors", description: "Average 18-hour response vs 4-hour SLA target. Cross-referencing with NPS data shows 85% of detractors experienced response times >12 hours. Implementing automated ticket routing and priority escalation could reduce average response to under 6 hours.", confidence: "High", savingsPotential: "12-15 point NPS improvement" },
      ],
      nextSteps: [
        { action: "Implement intelligent ticket routing and auto-prioritisation", owner: "Customer Service Lead", timeline: "2 weeks", impact: "Reduce average response from 18 to 6 hours", priority: "P1" },
        { action: "Deploy agent decision-support with knowledge base integration", owner: "IT / Service", timeline: "3 weeks", impact: "Lift FCR from 64% to 78%+", priority: "P1" },
        { action: "Launch at-risk customer identification and proactive outreach programme", owner: "Customer Success", timeline: "2 weeks", impact: "Prevent 30-40% of predicted churn", priority: "P2" },
      ],
    });
  }

  domains.sort((a, b) => b.score - a.score);

  const detectedTopics = domains.map(d => d.label);

  let summary = "";
  if (domains.length === 0) {
    summary = "Based on your system data and overall platform health metrics, we've identified several areas where value can be maximised. Your current adoption rate of 72% and health score of 87% indicate solid foundations with room for improvement. The analysis below highlights untapped potential across features, user engagement, and operational efficiency.";
  } else if (domains.length === 1) {
    summary = `Your challenge maps primarily to ${domains[0].label}. We've cross-referenced your input against system performance data, industry benchmarks, and best-practice frameworks to identify ${domains[0].metrics.length} relevant metrics, ${domains[0].hypotheses.length} evidence-based hypotheses, and ${domains[0].nextSteps.length} prioritised actions. The analysis below is tailored to your specific context.`;
  } else {
    const topTwo = domains.slice(0, 2).map(d => d.label).join(" and ");
    const totalMetrics = domains.reduce((sum, d) => sum + d.metrics.length, 0);
    const totalActions = domains.reduce((sum, d) => sum + d.nextSteps.length, 0);
    summary = `Your challenge spans multiple domains: ${detectedTopics.join(", ")}. We've detected the strongest signals in ${topTwo}. Across all areas, we've identified ${totalMetrics} relevant metrics and ${totalActions} prioritised actions. Importantly, several cross-domain synergies exist — addressing one area will likely create positive knock-on effects in others.`;
  }

  const crossDomainInsights: string[] = [];
  const domainIds = domains.map(d => d.id);
  if (domainIds.includes("cost-ops") && domainIds.includes("maintenance")) {
    crossDomainInsights.push("Maintenance & Cost synergy: Reducing unplanned downtime from 8.2% to 3.5% would directly lower operating cost per unit by an estimated 8-12%, creating a compound effect across both domains.");
  }
  if (domainIds.includes("cost-ops") && domainIds.includes("efficiency-digital")) {
    crossDomainInsights.push("Operations & Digital synergy: Automating the top-10 manual processes would simultaneously reduce labour costs (cost domain) and improve cycle times (efficiency domain), with an estimated combined impact of $300-400K/yr.");
  }
  if (domainIds.includes("supply-chain") && domainIds.includes("quality")) {
    crossDomainInsights.push("Supply Chain & Quality synergy: 28% of quality issues trace back to incoming material variability. Improving supplier quality management would reduce both procurement costs and cost-of-quality simultaneously.");
  }
  if (domainIds.includes("efficiency-digital") && domainIds.includes("workforce")) {
    crossDomainInsights.push("Digital & Workforce synergy: Automation of routine tasks would free 15-20% of workforce capacity for higher-value activities, addressing both efficiency gaps and skills utilisation challenges.");
  }
  if (domainIds.includes("cost-ops") && domainIds.includes("sustainability")) {
    crossDomainInsights.push("Cost & Sustainability synergy: Energy efficiency improvements targeting cost reduction would deliver an estimated 25-30% carbon reduction as a co-benefit, advancing ESG goals without additional capital.");
  }
  if (domainIds.includes("customer") && domainIds.includes("efficiency-digital")) {
    crossDomainInsights.push("Customer & Digital synergy: Implementing real-time analytics and automated workflows would improve both internal process efficiency and customer-facing response times simultaneously.");
  }

  const allMetrics = domains.flatMap(d => d.metrics);
  const allHypotheses = domains.flatMap(d => d.hypotheses);
  const allNextSteps = domains.flatMap(d => d.nextSteps).sort((a, b) => {
    const pMap: Record<string, number> = { P1: 1, P2: 2, P3: 3 };
    return (pMap[a.priority] || 3) - (pMap[b.priority] || 3);
  });

  if (allMetrics.length === 0) {
    allMetrics.push(
      { metric: "Overall Health Score", current: "87%", benchmark: "95% (target)", gap: "8pp below target", severity: "info" as const },
      { metric: "Feature Adoption Rate", current: "72%", benchmark: "90% (best-in-class)", gap: "18pp underutilised", severity: "warning" as const },
      { metric: "Active Users Engagement", current: "2,847", benchmark: "3,500 (licenced)", gap: "19% not engaged", severity: "warning" as const },
    );
    allHypotheses.push(
      { title: "Underutilised platform features limiting ROI", description: "Only 72% adoption suggests key modules are not being used to their full potential. A targeted enablement programme for low-adoption features could drive significant incremental value, with IFS Financials (95% matched) and IFS Maintenance (92% matched) showing the strongest opportunity.", confidence: "High" as const, savingsPotential: "15-25% more value from existing licence" },
      { title: "User engagement drop-off after initial onboarding", description: "19% of licenced users are currently inactive. Re-engagement campaigns and role-specific training could reactivate dormant users and increase value realisation. Analysis of active vs inactive users could reveal specific functional areas with the highest drop-off.", confidence: "Medium" as const, savingsPotential: "653 users re-engaged" },
    );
    allNextSteps.push(
      { action: "Run feature adoption gap analysis across all modules", owner: "Customer Success", timeline: "1 week", impact: "Identify top-5 underused features with highest value potential", priority: "P1" as const },
      { action: "Design targeted training programme for low-adoption areas", owner: "Enablement Lead", timeline: "2 weeks", impact: "Drive adoption from 72% to 85%+", priority: "P1" as const },
      { action: "Schedule strategic business review with stakeholders", owner: "Account Manager", timeline: "1 week", impact: "Align platform usage with evolving business priorities", priority: "P2" as const },
    );
  }

  return { summary, detectedTopics, crossDomainInsights, metrics: allMetrics, hypotheses: allHypotheses, nextSteps: allNextSteps };
}
