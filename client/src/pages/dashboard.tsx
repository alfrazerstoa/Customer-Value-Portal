import { useState, useEffect, useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  CheckCircle2, 
  BarChart3,
  Zap,
  TrendingUp,
  Target,
  ArrowDown,
  ArrowUp,
  ArrowDownRight,
  ChevronRight,
  Menu,
  X,
  Loader2
} from "lucide-react";
import { apiRequest, queryClient, getQueryFn } from "@/lib/queryClient";
import type { KpiMetric, Recommendation, Initiative, Product, QuarterlyMetric } from "@shared/schema";

const sections = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "kpis", label: "Value Tracking", icon: TrendingUp },
  { id: "solutions", label: "Your Solution", icon: Zap },
  { id: "health", label: "Solution Health", icon: Target },
];

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [execSummaryOpen, setExecSummaryOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("last-quarter");
  const [focusAreas, setFocusAreas] = useState(["adoption", "performance"]);
  const [outputType, setOutputType] = useState("memo");
  const [challengeAnalysisOpen, setChallengeAnalysisOpen] = useState(false);
  const [exploreOpportunitiesOpen, setExploreOpportunitiesOpen] = useState(false);
  const [challengeText, setChallengeText] = useState("");
  const [selectedKpi, setSelectedKpi] = useState<string | null>(null);
  const [sixBoxOpen, setSixBoxOpen] = useState(false);
  const [newInitiativeOpen, setNewInitiativeOpen] = useState(false);
  const [newInit, setNewInit] = useState({ name: "", description: "", status: "Planned", size: "M", startQ: 0, duration: 1 });
  const [implementOpen, setImplementOpen] = useState(false);
  const [implementRec, setImplementRec] = useState<string | null>(null);
  const [productInquiryOpen, setProductInquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedUseCases, setSelectedUseCases] = useState<string[]>([]);
  const [inquiryType, setInquiryType] = useState<"info" | "call">("info");
  const [inquiryMessage, setInquiryMessage] = useState("");

  const productUseCases: Record<string, { useCases: string[]; contact: { name: string; email: string } }> = {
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

  const kpiHistoricalData: Record<string, { month: string; value: number; target: number }[]> = useMemo(() => ({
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
  }), []);
  const [currentMode, setCurrentMode] = useState("Implementation");
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  const [recommendationSearch, setRecommendationSearch] = useState("");
  const [supportSearch, setSupportSearch] = useState("");

  const { data: kpiMetrics = [], isLoading: kpiLoading } = useQuery<KpiMetric[]>({
    queryKey: ["/api/kpi-metrics"],
  });

  const { data: recommendations = [], isLoading: recsLoading } = useQuery<Recommendation[]>({
    queryKey: ["/api/recommendations"],
  });

  const { data: initiatives = [], isLoading: initsLoading } = useQuery<Initiative[]>({
    queryKey: ["/api/initiatives"],
  });

  const { data: products = [], isLoading: productsLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: quarterlyMetrics = [], isLoading: qmLoading } = useQuery<QuarterlyMetric[]>({
    queryKey: ["/api/quarterly-metrics"],
  });

  const seedMutation = useMutation({
    mutationFn: () => apiRequest("POST", "/api/seed"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/kpi-metrics"] });
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      queryClient.invalidateQueries({ queryKey: ["/api/quarterly-metrics"] });
    },
  });

  const createInitiativeMutation = useMutation({
    mutationFn: (data: { name: string; status: string; size: string; startQ: number; duration: number }) =>
      apiRequest("POST", "/api/initiatives", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
      setNewInitiativeOpen(false);
      setNewInit({ name: "", description: "", status: "Planned", size: "M", startQ: 0, duration: 1 });
    },
  });

  const updateRecommendationMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Recommendation> }) =>
      apiRequest("PATCH", `/api/recommendations/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
    },
  });

  const allDataLoaded = !kpiLoading && !recsLoading && !initsLoading && !productsLoading && !qmLoading;
  const needsSeed = allDataLoaded && (
    kpiMetrics.length === 0 || recommendations.length === 0 || initiatives.length === 0 || products.length === 0 || quarterlyMetrics.length === 0
  );

  useEffect(() => {
    if (needsSeed && !seedMutation.isPending) {
      seedMutation.mutate();
    }
  }, [needsSeed]);

  const filteredRecommendations = recommendations.filter((rec) =>
    rec.title.toLowerCase().includes(recommendationSearch.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Accepted': case 'success': return '#10b981';
      case 'In review': case 'warning': return '#6b7280';
      case 'Rejected': case 'error': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Accepted': case 'success': return <CheckCircle2 className="w-5 h-5 text-white drop-shadow-md" />;
      case 'In review': case 'warning': return <span className="text-white font-bold text-lg drop-shadow-md">?</span>;
      case 'Rejected': case 'error': return <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>;
      default: return null;
    }
  };

  const getChallengeAnalysis = (text: string) => {
    const lower = text.toLowerCase().replace(/[^\w\s'-]/g, ' ');
    const matchKeyword = (k: string) => {
      if (k.includes(' ')) return lower.includes(k);
      return new RegExp(`\\b${k}\\b`).test(lower);
    };
    const hasKeyword = (keywords: string[]) => keywords.some(matchKeyword);
    const countKeywords = (keywords: string[]) => keywords.filter(matchKeyword).length;

    type Domain = {
      id: string;
      label: string;
      score: number;
      metrics: { metric: string; current: string; benchmark: string; gap: string; severity: "critical" | "warning" | "info" }[];
      hypotheses: { title: string; description: string; confidence: "High" | "Medium" | "Low"; savingsPotential: string }[];
      nextSteps: { action: string; owner: string; timeline: string; impact: string; priority: "P1" | "P2" | "P3" }[];
    };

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
  };

  const recStatusToLegacy = (status: string) => {
    if (status === 'Accepted') return 'success';
    if (status === 'In review') return 'warning';
    if (status === 'Rejected') return 'error';
    return 'warning';
  };

  const isLoading = kpiLoading || recsLoading || initsLoading || productsLoading || qmLoading;

  if (isLoading && kpiMetrics.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto" />
          <p className="text-white/60 text-sm">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 flex">
      
      {/* ========== MOBILE MENU BUTTON ========== */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 hover:bg-card rounded transition-colors"
        data-testid="button-toggle-sidebar"
      >
        {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* ========== SIDEBAR NAVIGATION ========== */}
      <aside className={`
        fixed md:relative inset-0 md:inset-auto
        w-64 md:w-56 bg-card/80 backdrop-blur-sm border-r border-white/10 
        flex flex-col pt-16 md:pt-0 z-40
        transition-transform duration-300 ease-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="px-4 py-4 border-b border-white/10">
          <h1 className="text-xl font-bold tracking-tight text-white mb-1">Customer Value Portal</h1>
          <p className="text-xs text-blue-400 font-medium tracking-wide">Dashboard</p>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id);
                  setSidebarOpen(false);
                }}
                className={`
                  w-full px-3 py-2.5 rounded-md transition-all duration-200
                  flex items-center gap-3 text-sm font-medium
                  ${isActive 
                    ? 'bg-primary/20 border border-primary/50 text-white shadow-[inset_0_0_10px_rgba(139,92,246,0.2)]' 
                    : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent'
                  }
                `}
                data-testid={`nav-${section.id}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 text-left">{section.label}</span>
                {isActive && <ChevronRight className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-white/10 text-xs text-white/50">
          <p className="mb-2">Last updated</p>
          <p className="font-mono text-[10px]">Mar 9, 2026</p>
        </div>
      </aside>

      {/* ========== MAIN CONTENT ========== */}
      <main className="flex-1 overflow-auto">
        <div className="p-4 md:p-8 max-w-[1600px]">
          
          {/* ========== BREADCRUMB / SECTION HEADER ========== */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2 text-sm text-white/60">
              <span>Dashboard</span>
              <ChevronRight className="w-4 h-4" />
              <span className="text-primary font-medium capitalize">{activeSection}</span>
            </div>
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
                {sections.find(s => s.id === activeSection)?.label}
              </h2>
              <p className="text-sm text-white/60">
                {activeSection === 'overview' && 'Monitor your key performance indicators and business metrics'}
                {activeSection === 'kpis' && 'Track KPI trends, roadmaps, and industry benchmarks'}
                {activeSection === 'solutions' && 'Review current implementation status and planned services'}
                {activeSection === 'health' && 'Monitor solution adoption and health metrics'}
              </p>
            </div>
          </div>

          {/* ========== OVERVIEW SECTION ========== */}
          {activeSection === 'overview' && (
            <div className="space-y-6">
              <Card className="bg-gradient-to-r from-primary/30 to-blue-500/30 backdrop-blur-sm border border-primary/30 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="px-6 py-4">
                    <label className="block text-sm font-semibold text-white mb-3">What would you like to do?</label>
                    <div className="flex gap-2 items-center">
                      <input 
                        type="text" 
                        placeholder="Search or ask a question..." 
                        className="flex-1 px-4 py-2 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                        data-testid="input-search-query"
                      />
                      <Button 
                        className="text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg px-4 h-9 shrink-0"
                        data-testid="button-search"
                      >
                        Search
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {[
                        "Show cost savings this quarter",
                        "What are my top risks?",
                        "Adoption rate trends",
                        "Upcoming milestones",
                        "Compare KPIs vs targets",
                        "Recommend next actions",
                      ].map((topic, idx) => (
                        <button
                          key={idx}
                          onClick={() => {
                            const input = document.querySelector('[data-testid="input-search-query"]') as HTMLInputElement;
                            if (input) { input.value = topic; input.focus(); }
                          }}
                          className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-white/70 hover:bg-primary/20 hover:border-primary/30 hover:text-white transition-all"
                          data-testid={`suggested-topic-${idx}`}
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                    <Button 
                      onClick={() => setExecSummaryOpen(true)}
                      className="mt-3 text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg px-4 h-9"
                      data-testid="button-exec-summary"
                    >
                      Generate Summary
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpiMetrics.map((metric, idx) => (
                  <Card key={metric.id} className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-shadow">
                    <CardContent className="p-4">
                      <p className="text-xs font-medium text-white/60 uppercase tracking-wider mb-2">{metric.label}</p>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <div className="text-3xl font-bold text-white">{metric.value}</div>
                        <span className={`text-xs font-semibold flex items-center gap-1 ${metric.trend === 'up' ? 'text-emerald-400' : 'text-red-400'}`}>
                          {metric.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                          {metric.change}
                        </span>
                      </div>
                      <div className="h-1.5 bg-background rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-primary to-blue-500 rounded-full"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg lg:col-span-1">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Recent Recommendations</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    {recommendations.slice(0, 3).map((rec) => (
                      <div key={rec.id} className="p-3 rounded-lg bg-background/50 hover:bg-background/70 transition-colors border border-white/5 hover:border-primary/30">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="w-6 h-6 rounded flex justify-center items-center shrink-0 mt-0.5" style={{ backgroundColor: getStatusColor(rec.status) }}>
                            {getStatusIcon(rec.status)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-white truncate">{rec.title}</p>
                            <p className="text-[10px] text-white/50 mt-1 capitalize">{rec.stage}</p>
                          </div>
                          <Button 
                            size="sm"
                            className="text-[10px] bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white h-6 font-semibold rounded px-2 py-0 shrink-0 whitespace-nowrap"
                            data-testid={`button-view-report-${rec.id}`}
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button 
                      onClick={() => setActiveSection('solutions')}
                      className="w-full mt-2 text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white h-8 font-semibold rounded-md shadow-lg"
                      data-testid="button-view-all-recommendations"
                    >
                      View All Recommendations
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg lg:col-span-1">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Roadmap & Initiatives</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    {initiatives.slice(0, 3).map((init, idx) => {
                      const colors = [
                        { bg: 'bg-blue-500/10', border: 'border-blue-500/30', hover: 'hover:border-blue-500/50' },
                        { bg: 'bg-green-500/10', border: 'border-green-500/30', hover: 'hover:border-green-500/50' },
                        { bg: 'bg-amber-500/10', border: 'border-amber-500/30', hover: 'hover:border-amber-500/50' },
                      ];
                      const color = colors[idx % 3];
                      return (
                        <div key={init.id} className={`p-3 rounded-lg ${color.bg} border ${color.border} ${color.hover} transition-colors`}>
                          <p className="text-xs font-semibold text-white mb-1">{init.status}</p>
                          <p className="text-[10px] text-white/60">{init.name}</p>
                        </div>
                      );
                    })}
                    <Button 
                      onClick={() => setActiveSection('kpis')}
                      className="w-full mt-2 text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white h-8 font-semibold rounded-md shadow-lg"
                      data-testid="button-view-roadmap"
                    >
                      Detailed Roadmap
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg lg:col-span-1">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Get Support</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <Button 
                      className="w-full text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg font-semibold rounded-md h-9 transition-all"
                      data-testid="button-request-agent"
                    >
                      Request Implementation Agent
                    </Button>
                    <Button 
                      className="w-full text-xs bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg font-semibold rounded-md h-9 transition-all"
                      data-testid="button-request-service"
                    >
                      Request Service Support
                    </Button>
                    <Button 
                      className="w-full text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg font-semibold rounded-md h-9 transition-all"
                      data-testid="button-schedule-consultation"
                    >
                      Schedule Consultation
                    </Button>
                    <div className="mt-3 space-y-2">
                      {[
                        { role: "Customer Success Manager", name: "Sarah Mitchell", email: "s.mitchell@company.com", initials: "SM" },
                        { role: "Service Delivery Manager", name: "James Carter", email: "j.carter@company.com", initials: "JC" },
                      ].map((person, idx) => (
                        <div key={idx} className="p-3 bg-background/50 rounded-lg border border-white/10 flex items-center gap-3" data-testid={`team-profile-${idx}`}>
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {person.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] text-white/50 uppercase tracking-wider">{person.role}</p>
                            <p className="text-xs font-semibold text-white truncate">{person.name}</p>
                            <a href={`mailto:${person.email}`} className="text-[10px] text-blue-400 hover:text-blue-300 transition-colors truncate block" data-testid={`email-${idx}`}>{person.email}</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Your Solution</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Current Mode</h3>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-white">Implementation</span>
                            <span className="text-xs font-semibold text-primary">40% Complete</span>
                          </div>
                          <div className="relative h-8 bg-background rounded-full overflow-hidden">
                            <div className="h-full w-[40%] bg-gradient-to-r from-primary to-blue-500 rounded-r-full shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]"></div>
                          </div>
                        </div>
                        <div className="pt-4 border-t border-white/10">
                          <p className="text-xs font-semibold text-white/80 uppercase mb-3">Current Phase</p>
                          <div className="space-y-2">
                            <div className="p-3 bg-primary/20 border border-primary/30 rounded">
                              <p className="text-sm font-medium text-white">Confirm Prototype</p>
                            </div>
                            <div className="p-3 bg-background/50 rounded text-white/60 text-xs">Next: Stakeholder approval</div>
                            <Button className="w-full text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white h-7 font-semibold rounded-md shadow-lg" data-testid="button-explore-best-practices">
                              Explore Best Practices
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Feature Analysis</h3>
                    </div>
                    <CardContent className="p-4 space-y-2">
                      {[
                        { module: "Core Reporting", usage: 92, status: "High" },
                        { module: "Workflow Automation", usage: 85, status: "High" },
                        { module: "Compliance & Audit", usage: 88, status: "High" },
                        { module: "Document Mgmt", usage: 64, status: "Medium" },
                        { module: "Predictive Analytics", usage: 58, status: "Medium" },
                        { module: "API Integrations", usage: 51, status: "Medium" },
                        { module: "Mobile Access", usage: 28, status: "Low" },
                        { module: "Customer Portal", usage: 22, status: "Low" },
                        { module: "Adv. Scheduling", usage: 15, status: "Low" },
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2" data-testid={`overview-feature-${idx}`}>
                          <span className="text-[10px] text-white/70 w-[100px] truncate shrink-0">{item.module}</span>
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                item.status === "High" ? "bg-emerald-500" :
                                item.status === "Medium" ? "bg-amber-500" : "bg-red-500"
                              }`}
                              style={{ width: `${item.usage}%` }}
                            />
                          </div>
                          <span className={`text-[9px] font-bold w-8 text-right ${
                            item.status === "High" ? "text-emerald-400" :
                            item.status === "Medium" ? "text-amber-400" : "text-red-400"
                          }`}>{item.usage}%</span>
                        </div>
                      ))}
                      <p className="text-[10px] text-white/40 pt-1">3 high · 3 medium · 3 underutilised</p>
                    </CardContent>
                  </Card>

                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Enablement & Training</h3>
                    </div>
                    <CardContent className="p-4 space-y-3">
                      <div className="p-3 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                        <h4 className="font-semibold text-white text-xs mb-1">Onboarding</h4>
                        <p className="text-[10px] text-white/60 mb-2">Initial training and setup</p>
                        <Button size="sm" className="w-full text-[10px] bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 h-6 px-2 py-0">Learn More</Button>
                      </div>
                      <div className="p-3 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                        <h4 className="font-semibold text-white text-xs mb-1">Training Academy</h4>
                        <p className="text-[10px] text-white/60 mb-2">Advanced courses available</p>
                        <Button size="sm" className="w-full text-[10px] bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 h-6 px-2 py-0">Learn More</Button>
                      </div>
                    </CardContent>
                  </Card>

                </div>
              </div>
            </div>
          )}

          {/* ========== VALUE TRACKING SECTION ========== */}
          {activeSection === 'kpis' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="bg-gradient-to-r from-primary/20 to-blue-500/20 backdrop-blur-sm border border-primary/30 shadow-lg">
                  <CardContent className="p-4">
                    <p className="text-sm font-semibold text-white mb-2">What business challenge are you facing?</p>
                    <textarea 
                      placeholder="e.g., I need to reduce the cost of my factory operations in Eastern Europe. Identify opportunities for me to look at..."
                      value={challengeText}
                      onChange={(e) => setChallengeText(e.target.value)}
                      className="w-full px-4 py-3 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                      rows={3}
                      data-testid="textarea-value-question"
                    />
                    <div className="flex gap-3 mt-3">
                      <Button 
                        onClick={() => setChallengeAnalysisOpen(true)}
                        className="text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold px-6 shadow-lg" 
                        data-testid="button-analyze-challenge"
                      >
                        Analyze
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 backdrop-blur-sm border border-emerald-500/20 shadow-lg">
                  <CardContent className="p-4">
                    <p className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      Explore Your Data
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { label: "Cost Optimisation", detail: "3 areas with savings potential identified", keywords: "cost reduction, procurement efficiency, energy usage" },
                        { label: "Efficiency Gaps", detail: "Process cycle times 2x above benchmark", keywords: "automation coverage, approval bottlenecks, batch reporting" },
                        { label: "Feature Adoption", detail: `${kpiMetrics.find(k => k.label === 'Adoption Rate')?.value || '72%'} adoption — untapped modules available`, keywords: "underutilised features, training opportunities, user engagement" },
                      ].map((item, idx) => (
                        <button
                          key={idx}
                          onClick={() => setExploreOpportunitiesOpen(true)}
                          className="p-3 rounded-lg bg-background/30 border border-emerald-500/15 hover:border-emerald-500/40 hover:bg-emerald-500/5 focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:outline-none transition-all text-left group"
                          data-testid={`explore-tile-${idx}`}
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="text-xs font-semibold text-white group-hover:text-emerald-400 transition-colors">{item.label}</p>
                              <p className="text-[10px] text-white/50 mt-0.5">{item.detail}</p>
                            </div>
                            <span className="text-white/30 group-hover:text-emerald-400 transition-colors text-xs mt-0.5">→</span>
                          </div>
                          <p className="text-[9px] text-emerald-500/60 mt-1.5 leading-relaxed">{item.keywords}</p>
                        </button>
                      ))}
                    </div>
                    <Button 
                      onClick={() => setExploreOpportunitiesOpen(true)}
                      className="w-full mt-3 text-sm bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-lg" 
                      data-testid="button-explore-opportunities"
                    >
                      Explore All Opportunities
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => setSixBoxOpen(true)}
                  className="text-sm bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold px-6 shadow-lg" 
                  data-testid="button-run-six-box"
                >
                  Run Six Box
                </Button>
                <Button 
                  onClick={() => setNewInitiativeOpen(true)}
                  className="text-sm bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-6 shadow-lg" 
                  data-testid="button-new-initiative"
                >
                  New Initiative
                </Button>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Critical KPI's</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Cost Savings", value: "$2.4M", trend: "+18%", trendUp: true },
                    { label: "Process Efficiency", value: "87%", trend: "+12%", trendUp: true },
                    { label: "Implementation Timeline", value: "On Track", trend: "-5%", trendUp: false },
                    { label: "ROI Achievement", value: "156%", trend: "+24%", trendUp: true },
                  ].map((kpi, idx) => (
                    <Card 
                      key={idx} 
                      className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all cursor-pointer hover:border-blue-500/30 group"
                      onClick={() => setSelectedKpi(kpi.label)}
                      data-testid={`kpi-card-${idx}`}
                    >
                      <CardContent className="p-4">
                        <p className="text-xs font-medium text-white/60 uppercase tracking-wider mb-2 group-hover:text-blue-400 transition-colors">{kpi.label}</p>
                        <div className="flex items-baseline justify-between gap-2 mb-3">
                          <div className="text-2xl font-bold text-white">{kpi.value}</div>
                          <span className={`text-xs font-semibold flex items-center gap-1 ${kpi.trendUp ? 'text-emerald-400' : 'text-amber-400'}`}>
                            {kpi.trendUp ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                            {kpi.trend}
                          </span>
                        </div>
                        <div className="h-1.5 bg-background rounded-full overflow-hidden">
                          <div className={`h-full w-3/4 rounded-full ${kpi.trendUp ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 'bg-gradient-to-r from-amber-500 to-amber-400'}`}></div>
                        </div>
                        <p className="text-[9px] text-white/30 mt-2 group-hover:text-blue-400/60 transition-colors text-right">Click for trend →</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Roadmap & Initiatives</h3>
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg overflow-hidden">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h4 className="text-sm font-semibold text-white tracking-wide">Timeline View</h4>
                  </div>
                  <CardContent className="p-6 overflow-x-auto">
                    <div className="min-w-full">
                      <div className="flex mb-4">
                        <div className="w-48 shrink-0"></div>
                        <div className="flex flex-1 gap-1">
                          {[
                            { label: "Q1 2026", dates: "Jan-Mar" },
                            { label: "Q2 2026", dates: "Apr-Jun" },
                            { label: "Q3 2026", dates: "Jul-Sep" },
                            { label: "Q4 2026", dates: "Oct-Dec" },
                          ].map((quarter, idx) => (
                            <div key={idx} className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-white/80 text-center">{quarter.label}</p>
                              <p className="text-[10px] text-white/50 text-center">{quarter.dates}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 flex pointer-events-none">
                          <div className="w-48 shrink-0"></div>
                          <div className="flex-1 flex gap-1">
                            {[...Array(4)].map((_, idx) => (
                              <div key={idx} className="flex-1 border-r border-white/5 last:border-r-0"></div>
                            ))}
                          </div>
                        </div>

                        <div className="relative space-y-2">
                          {initiatives.map((initiative, idx) => {
                            const statusColor = initiative.status === 'Completed' ? 'bg-emerald-500/70' : 
                                                initiative.status === 'In Progress' ? 'bg-primary/70' : 
                                                'bg-amber-500/60';
                            const barWidth = (initiative.duration * 100) / 4;
                            const barLeft = (initiative.startQ * 100) / 4;
                            
                            return (
                              <div key={initiative.id} className="flex gap-2">
                                <div className="w-48 shrink-0 pr-2">
                                  <p className="text-sm font-semibold text-white truncate">{initiative.name}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                                      initiative.status === 'Completed' ? 'bg-emerald-500/30 text-emerald-300' :
                                      initiative.status === 'In Progress' ? 'bg-primary/30 text-primary' :
                                      'bg-amber-500/30 text-amber-300'
                                    }`}>
                                      {initiative.status}
                                    </span>
                                    <span className="text-[10px] font-bold text-white/60 bg-background/60 px-1.5 py-0.5 rounded">
                                      {initiative.size}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex-1 relative h-10 bg-background/30 rounded-lg border border-white/10 overflow-hidden">
                                  <div 
                                    className={`absolute top-1 bottom-1 left-1 ${statusColor} rounded-md border border-white/20 shadow-lg hover:shadow-xl transition-all cursor-pointer`}
                                    style={{
                                      width: `calc(${barWidth}% - 8px)`,
                                      left: `calc(${barLeft}% + 4px)`,
                                      minWidth: '40px'
                                    }}
                                  >
                                    <div className="h-full flex items-center justify-center text-[10px] font-bold text-white truncate px-1">
                                      {initiative.duration === 1 ? `Q${initiative.startQ + 1}` : `Q${initiative.startQ + 1}-Q${initiative.startQ + initiative.duration}`}
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* ========== YOUR SOLUTION SECTION ========== */}
          {activeSection === 'solutions' && (
            <div className="space-y-6">
            <input
              type="text"
              placeholder="How would you like support?"
              value={supportSearch}
              onChange={(e) => setSupportSearch(e.target.value)}
              className="w-full px-4 py-2.5 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
              data-testid="input-support-search"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Current Mode</h3>
                  </div>
                  <CardContent className="p-6">
                    <div className="flex gap-3 mb-6">
                      {["Implementation", "Upgrade", "Optimisation"].map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setCurrentMode(mode)}
                          className={`flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                            currentMode === mode
                              ? 'bg-primary text-white shadow-lg'
                              : 'bg-background/50 text-white/70 border border-white/10 hover:border-white/20'
                          }`}
                          data-testid={`button-mode-${mode.toLowerCase()}`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-white">Progress</span>
                          <span className="text-xs font-semibold text-primary">40% Complete</span>
                        </div>
                        <div className="relative h-8 bg-background rounded-full overflow-hidden">
                          <div className="h-full w-[40%] bg-gradient-to-r from-primary to-blue-500 rounded-r-full shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]"></div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <p className="text-xs font-semibold text-white/80 uppercase mb-3">Stage</p>
                        <div className="p-3 bg-primary/20 border border-primary/30 rounded">
                          <p className="text-sm font-medium text-white">Confirm Prototype</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-white/10">
                        <div className="flex items-center justify-between mb-3">
                          <p className="text-xs font-semibold text-white/80 uppercase">Ongoing Activities</p>
                          <button className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary font-semibold text-[10px] rounded-lg border border-primary/30 transition-colors whitespace-nowrap" data-testid="button-explore-best-practices">
                            Explore Best Practices
                          </button>
                        </div>
                        <div className="space-y-2">
                          {["Train in Standard IFS Software", "Define Business Rules and Processes", "Confirm Solution Scope / Design", "Specify Interfaces & Modifications (Identify CRIMs)", "Define Data Scope & Migration Approach"].map((activity) => (
                            <button
                              key={activity}
                              onClick={() => setSelectedActivity(selectedActivity === activity ? null : activity)}
                              className={`w-full text-left p-3 rounded-lg transition-all ${
                                selectedActivity === activity
                                  ? 'bg-primary/30 border border-primary/60'
                                  : 'bg-background/50 border border-white/10 hover:border-primary/30'
                              }`}
                              data-testid={`button-activity-${activity.toLowerCase().replace(' ', '-')}`}
                            >
                              <p className="text-sm font-medium text-white">{activity}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {selectedActivity && (
                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Recommended Services & Agents</h3>
                    </div>
                    <CardContent className="p-4 space-y-3">
                      {[
                        { name: "Define and Review Business Specifications" },
                        { name: "Code Quality Check" },
                        { name: "Business Process Modelling Support" },
                      ].map((service, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-background/40 border border-white/10 hover:border-primary/30 transition-colors flex items-center justify-between">
                          <p className="text-sm font-semibold text-white">{service.name}</p>
                          <div className="flex gap-2">
                            <button className="px-3 py-1.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap" data-testid={`button-launch-agent-${idx}`}>
                              Launch Agent
                            </button>
                            <button className="px-3 py-1.5 bg-background/50 hover:bg-background/70 text-white font-semibold text-xs rounded-lg border border-white/10 transition-colors whitespace-nowrap" data-testid={`button-request-support-${idx}`}>
                              Request Support
                            </button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

              </div>

              <div>
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg h-full">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Recommendations Tracker</h3>
                  </div>
                  <CardContent className="p-4 space-y-4">
                    <input
                      type="text"
                      placeholder="Search recommendations..."
                      value={recommendationSearch}
                      onChange={(e) => setRecommendationSearch(e.target.value)}
                      className="w-full px-4 py-2.5 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
                      data-testid="input-recommendation-search"
                    />
                    <div>
                      {selectedRecommendation ? (
                        <div>
                          <button
                            onClick={() => setSelectedRecommendation(null)}
                            className="mb-4 text-primary hover:text-primary/80 font-semibold text-sm transition-colors"
                            data-testid="button-back-recommendations"
                          >
                            ← Back to List
                          </button>
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-lg font-semibold text-white mb-2">{selectedRecommendation.title}</h4>
                            <div className="flex items-center gap-2 mb-4">
                              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                selectedRecommendation.status === 'Accepted' ? 'bg-emerald-500/20 text-emerald-400' :
                                selectedRecommendation.status === 'In review' ? 'bg-amber-500/20 text-amber-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {selectedRecommendation.status}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-white/10">
                            <div>
                              <p className="text-xs font-semibold text-white/60 uppercase mb-2">Description</p>
                              <p className="text-sm text-white/80">{selectedRecommendation.description}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white/60 uppercase mb-2">Impact</p>
                              <p className="text-sm text-emerald-400 font-semibold">{selectedRecommendation.impact}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white/60 uppercase mb-2">Timeline</p>
                              <p className="text-sm text-white/80">{selectedRecommendation.timeline}</p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-white/60 uppercase mb-2">Owner</p>
                              <p className="text-sm text-white/80">{selectedRecommendation.owner}</p>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-white/10 space-y-2">
                            <button
                              onClick={() => {
                                updateRecommendationMutation.mutate({
                                  id: selectedRecommendation.id,
                                  data: { status: "Accepted" },
                                });
                                setSelectedRecommendation({ ...selectedRecommendation, status: "Accepted" });
                              }}
                              className="w-full px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold rounded-lg transition-colors shadow-lg"
                              data-testid="button-approve-recommendation"
                            >
                              Approve Recommendation
                            </button>
                            <button
                              onClick={() => {
                                updateRecommendationMutation.mutate({
                                  id: selectedRecommendation.id,
                                  data: { status: "Rejected" },
                                });
                                setSelectedRecommendation({ ...selectedRecommendation, status: "Rejected" });
                              }}
                              className="w-full px-4 py-2.5 bg-background/50 hover:bg-background/60 text-white font-semibold rounded-lg border border-white/10 transition-colors"
                              data-testid="button-request-changes"
                            >
                              Request Changes
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[600px] overflow-y-auto">
                        {filteredRecommendations.map((rec) => (
                          <div
                            key={rec.id}
                            className="p-3 rounded-lg bg-background/50 border border-white/10 hover:border-primary/50 transition-all flex items-center justify-between gap-3"
                            data-testid={`card-recommendation-tracker-${rec.id}`}
                          >
                            <button
                              onClick={() => setSelectedRecommendation(rec)}
                              className="flex-1 text-left"
                            >
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex-1">
                                  <p className="text-sm font-semibold text-white">{rec.title}</p>
                                  <p className="text-xs text-white/60 mt-1">{rec.stage}</p>
                                </div>
                                <div className={`px-2 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap ml-2 ${
                                  rec.status === 'Accepted' ? 'bg-emerald-500/20 text-emerald-400' :
                                  rec.status === 'In review' ? 'bg-amber-500/20 text-amber-400' :
                                  'bg-red-500/20 text-red-400'
                                }`}>
                                  {rec.status}
                                </div>
                              </div>
                              <p className="text-[10px] text-primary hover:text-primary/80 transition-colors">View Details →</p>
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setImplementRec(rec.title); setImplementOpen(true); }}
                              className="px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap shadow-lg"
                              data-testid={`button-implement-${rec.id}`}
                            >
                              Implement
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    </div>

                    <div className="mt-6 pt-6 border-t border-white/10">
                      <p className="text-sm font-semibold text-white mb-4">Planned & Delivered vs Contracted (Quarterly)</p>
                      <div className="space-y-3">
                        {quarterlyMetrics.map((data, idx) => (
                          <div key={data.id}>
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-semibold text-white/60">{data.quarter}</span>
                              <span className="text-[10px] text-white/50">{data.delivered} / {data.planned} delivered</span>
                            </div>
                            <div className="flex gap-1 h-6">
                              <div className="flex-1 bg-primary/30 rounded relative overflow-hidden group">
                                <div className="absolute inset-0 bg-primary" style={{ width: `${data.planned}%` }}></div>
                                <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white/60 opacity-0 group-hover:opacity-100 transition-opacity">Planned</div>
                              </div>
                              <div className="flex-1 bg-emerald-500/30 rounded relative overflow-hidden group">
                                <div className="absolute inset-0 bg-emerald-500" style={{ width: `${data.delivered}%` }}></div>
                                <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white/60 opacity-0 group-hover:opacity-100 transition-opacity">Delivered</div>
                              </div>
                              <div className="flex-1 bg-amber-500/30 rounded relative overflow-hidden group">
                                <div className="absolute inset-0 bg-amber-500" style={{ width: `${data.contracted}%` }}></div>
                                <div className="absolute inset-0 flex items-center justify-center text-[8px] font-bold text-white/60 opacity-0 group-hover:opacity-100 transition-opacity">Contracted</div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-4 mt-4 text-xs">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-primary"></div>
                          <span className="text-white/60">Planned</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-emerald-500"></div>
                          <span className="text-white/60">Delivered</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded bg-amber-500"></div>
                          <span className="text-white/60">Contracted</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            </div>
          )}

          {/* ========== SOLUTION HEALTH SECTION ========== */}
          {activeSection === 'health' && (
            <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Adoption Heatmap</h3>
                  </div>
                  <CardContent className="p-6">
                    <div className="bg-white rounded-lg p-4 shadow-inner">
                      <div className="grid grid-cols-4 gap-[4px] aspect-[4/3] mb-4">
                        <div className="col-span-2 bg-amber-500 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        <div className="bg-orange-400 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        <div className="row-span-2 bg-amber-500 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        
                        <div className="row-span-2 bg-amber-600 rounded-sm flex items-end justify-center p-2 hover:ring-2 ring-white/50 transition-all cursor-pointer">
                          <div className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center">
                             <Target className="w-3.5 h-3.5 text-white" />
                          </div>
                        </div>
                        <div className="col-span-2 bg-amber-400 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        
                        <div className="bg-orange-400 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        <div className="bg-amber-300 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        <div className="bg-green-500 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer relative">
                          <div className="absolute inset-[2px] grid grid-cols-3 grid-rows-2 gap-[1px]">
                            {[...Array(6)].map((_, i) => <div key={i} className="bg-green-400 rounded-sm"></div>)}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-center text-xs font-medium text-black/60">
                        <div>Low</div>
                        <div>Medium</div>
                        <div>High</div>
                        <div>Optimal</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-blue-500/20 to-primary/20 backdrop-blur-sm border border-primary/30 shadow-lg">
                  <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Explore Our Products</h3>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-xs text-white/60 mb-4">Based on your business needs and current system data, we recommend:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {products.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => { setSelectedProduct(product.name); setSelectedUseCases([]); setInquiryType("info"); setInquiryMessage(""); setProductInquiryOpen(true); }}
                          className="p-3 rounded-lg bg-background/40 border border-white/10 hover:border-blue-400/50 transition-colors text-left cursor-pointer"
                          data-testid={`product-card-${product.id}`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <p className="text-sm font-semibold text-white">{product.name}</p>
                            <span className="text-[10px] font-bold text-blue-400">{product.matched}</span>
                          </div>
                          <p className="text-xs text-white/60">{product.description}</p>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Feature Analysis</h3>
                </div>
                <CardContent className="p-6">
                  <p className="text-xs text-white/50 mb-4">Usage summary across solution modules — highlighting active components and underutilised areas.</p>
                  <div className="space-y-2">
                    {[
                      { module: "Core Reporting", status: "High", usage: 92, users: 148, detail: "Dashboards, scheduled reports, and data exports used daily across all teams" },
                      { module: "Workflow Automation", status: "High", usage: 85, users: 112, detail: "Approval chains, task routing, and automated alerts actively configured" },
                      { module: "Predictive Analytics", status: "Medium", usage: 58, users: 43, detail: "Forecasting models in use but advanced scenario planning remains untapped" },
                      { module: "API Integrations", status: "Medium", usage: 51, users: 37, detail: "ERP and CRM connectors active; IoT and third-party feeds not yet configured" },
                      { module: "Mobile Access", status: "Low", usage: 28, users: 22, detail: "Field teams have limited adoption — push notifications and offline mode unused" },
                      { module: "Advanced Scheduling", status: "Low", usage: 15, users: 9, detail: "Resource planner and capacity modelling available but not yet rolled out" },
                      { module: "Document Management", status: "Medium", usage: 64, users: 68, detail: "Version control and collaboration tools used; template library underutilised" },
                      { module: "Customer Portal", status: "Low", usage: 22, users: 14, detail: "Self-service portal configured but not promoted to end customers" },
                      { module: "Compliance & Audit", status: "High", usage: 88, users: 95, detail: "Audit trails and compliance checks running; automated risk flagging active" },
                    ].map((item, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-background/50 border border-white/10 hover:border-primary/30 transition-colors" data-testid={`feature-module-${idx}`}>
                        <div className="flex items-center justify-between mb-1.5">
                          <h4 className="text-xs font-semibold text-white">{item.module}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            item.status === "High" ? "bg-emerald-500/20 text-emerald-400" :
                            item.status === "Medium" ? "bg-amber-500/20 text-amber-400" :
                            "bg-red-500/20 text-red-400"
                          }`}>{item.status}</span>
                        </div>
                        <div className="mb-1.5">
                          <div className="flex justify-between text-[10px] text-white/50 mb-1">
                            <span>{item.usage}%</span>
                            <span>{item.users} users</span>
                          </div>
                          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full transition-all ${
                                item.status === "High" ? "bg-emerald-500" :
                                item.status === "Medium" ? "bg-amber-500" :
                                "bg-red-500"
                              }`}
                              style={{ width: `${item.usage}%` }}
                            />
                          </div>
                        </div>
                        <p className="text-[10px] text-white/40 leading-relaxed">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
              <div className="bg-gradient-to-r from-primary/60 to-blue-500/40 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <h3 className="text-sm font-semibold text-white tracking-wide">Enablement Programs</h3>
              </div>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-white mb-2">Onboarding</h4>
                    <p className="text-sm text-white/60 mb-3">Complete user onboarding and initial training</p>
                    <Button className="w-full text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">Learn More</Button>
                  </div>
                  <div className="p-4 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-white mb-2">Training & Academy</h4>
                    <p className="text-sm text-white/60 mb-3">Access advanced training materials and courses</p>
                    <div className="flex gap-2">
                      <Button className="flex-1 text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700" data-testid="button-access-academy">Access Academy</Button>
                      <Button className="flex-1 text-xs bg-background/50 hover:bg-background/70 border border-white/10 text-white" data-testid="button-bespoke-training">Bespoke Training</Button>
                    </div>
                  </div>
                  <div className="p-4 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-white mb-2">Insights Studio</h4>
                    <p className="text-sm text-white/60 mb-3">Analyze performance metrics and insights</p>
                    <Button className="w-full text-xs bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">View Dashboard</Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            </div>
          )}

        </div>
      </main>

      {/* ========== MOBILE OVERLAY ========== */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ========== CHALLENGE ANALYSIS DIALOG ========== */}
      <Dialog open={challengeAnalysisOpen} onOpenChange={setChallengeAnalysisOpen}>
        <DialogContent className="bg-card border-white/10 max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">Challenge Analysis</DialogTitle>
            <DialogDescription className="text-white/60">
              {challengeText ? (
                <span>Analysing: <em className="text-blue-400">"{challengeText.length > 120 ? challengeText.slice(0, 120) + '...' : challengeText}"</em></span>
              ) : (
                "Based on your system data and industry best practices"
              )}
            </DialogDescription>
          </DialogHeader>

          {(() => {
            const analysis = getChallengeAnalysis(challengeText);
            return (
              <div className="space-y-6 mt-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-primary/10 border border-blue-500/20">
                  <p className="text-xs text-white/80 leading-relaxed">{analysis.summary}</p>
                  {analysis.detectedTopics.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {analysis.detectedTopics.map((topic, idx) => (
                        <span key={idx} className="text-[10px] font-bold px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30">
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {analysis.crossDomainInsights.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      Cross-Domain Synergies Detected
                    </h4>
                    <div className="space-y-2">
                      {analysis.crossDomainInsights.map((insight, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                          <p className="text-xs text-white/70 leading-relaxed">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    Relevant Metrics From Your System
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analysis.metrics.map((m, idx) => (
                      <div key={idx} className={`p-3 rounded-lg border ${
                        m.severity === 'critical' ? 'bg-red-500/5 border-red-500/20' : m.severity === 'warning' ? 'bg-amber-500/5 border-amber-500/20' : 'bg-blue-500/5 border-blue-500/20'
                      }`}>
                        <div className="flex items-start justify-between mb-1">
                          <p className="text-[10px] font-bold text-white/50 uppercase">{m.metric}</p>
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase ${
                            m.severity === 'critical' ? 'bg-red-500/20 text-red-400' : m.severity === 'warning' ? 'bg-amber-500/20 text-amber-400' : 'bg-blue-500/20 text-blue-400'
                          }`}>
                            {m.severity}
                          </span>
                        </div>
                        <p className="text-lg font-bold text-white mb-2">{m.current}</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-white/30"></div>
                            <p className="text-[10px] text-white/50">Benchmark: {m.benchmark}</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${m.severity === 'critical' ? 'bg-red-500' : 'bg-amber-500'}`}></div>
                            <p className={`text-[10px] font-semibold ${m.severity === 'critical' ? 'text-red-400' : 'text-amber-400'}`}>{m.gap}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    Hypotheses Based on Industry Best Practice
                  </h4>
                  <div className="space-y-3">
                    {analysis.hypotheses.map((h, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm font-semibold text-white flex-1">{h.title}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ml-2 whitespace-nowrap ${
                            h.confidence === 'High' ? 'bg-emerald-500/20 text-emerald-400' : h.confidence === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white/50'
                          }`}>
                            {h.confidence} confidence
                          </span>
                        </div>
                        <p className="text-xs text-white/70 leading-relaxed mb-2">{h.description}</p>
                        <div className="flex items-center gap-1.5 pt-2 border-t border-emerald-500/10">
                          <span className="text-[10px] text-white/40 font-bold">SAVINGS POTENTIAL:</span>
                          <span className="text-[10px] text-emerald-400 font-bold">{h.savingsPotential}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    Prioritised Recommendations
                  </h4>
                  <div className="space-y-2">
                    {analysis.nextSteps.map((step, idx) => (
                      <div key={idx} className={`p-3 rounded-lg bg-background/40 border transition-colors ${
                        step.priority === 'P1' ? 'border-blue-500/30 hover:border-blue-500/50' : 'border-white/10 hover:border-white/20'
                      }`}>
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            step.priority === 'P1' ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-white/10'
                          }`}>
                            <span className="text-[10px] font-bold text-white">{idx + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-1">
                              <p className="text-sm font-semibold text-white flex-1">{step.action}</p>
                              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ml-2 whitespace-nowrap ${
                                step.priority === 'P1' ? 'bg-blue-500/20 text-blue-400' : step.priority === 'P2' ? 'bg-white/10 text-white/50' : 'bg-white/5 text-white/30'
                              }`}>
                                {step.priority}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-x-4 gap-y-1">
                              <div>
                                <span className="text-[10px] text-white/40 font-bold">OWNER: </span>
                                <span className="text-[10px] text-white/70">{step.owner}</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-white/40 font-bold">TIMELINE: </span>
                                <span className="text-[10px] text-white/70">{step.timeline}</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-white/40 font-bold">IMPACT: </span>
                                <span className="text-[10px] text-emerald-400 font-semibold">{step.impact}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-white/10">
                  <button
                    onClick={() => setChallengeAnalysisOpen(false)}
                    className="flex-1 px-4 py-2 rounded-lg bg-background/60 hover:bg-background/80 text-white font-semibold transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => setChallengeAnalysisOpen(false)}
                    className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-colors shadow-lg"
                    data-testid="button-request-specialist-review"
                  >
                    Request Specialist Review
                  </button>
                </div>
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* ========== KPI TREND DIALOG ========== */}
      <Dialog open={!!selectedKpi} onOpenChange={(open) => !open && setSelectedKpi(null)}>
        <DialogContent className="bg-card border-white/10 max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedKpi && (() => {
            const data = kpiHistoricalData[selectedKpi] || [];
            const kpiInfo: Record<string, { value: string; trend: string; trendUp: boolean; unit: string; description: string }> = {
              "Total Cost Savings": { value: "$2.4M", trend: "+18%", trendUp: true, unit: "$K", description: "Cumulative cost savings achieved through process improvements, automation, and operational efficiency gains." },
              "Process Efficiency": { value: "87%", trend: "+12%", trendUp: true, unit: "%", description: "Overall process efficiency score measuring throughput, cycle time reduction, and resource utilisation." },
              "Implementation Timeline": { value: "On Track", trend: "-5%", trendUp: false, unit: "% on-time", description: "Percentage of implementation milestones delivered on or ahead of schedule." },
              "ROI Achievement": { value: "156%", trend: "+24%", trendUp: true, unit: "%", description: "Return on investment compared to business case projections and contracted targets." },
            };
            const info = kpiInfo[selectedKpi] || { value: "", trend: "", trendUp: true, unit: "", description: "" };
            const latestValue = data[data.length - 1]?.value || 0;
            const previousValue = data[data.length - 2]?.value || 0;
            const monthChange = latestValue - previousValue;
            const latestTarget = data[data.length - 1]?.target || 0;
            const gapToTarget = latestValue - latestTarget;

            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-white flex items-center gap-3">
                    {selectedKpi}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${info.trendUp ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                      {info.trend}
                    </span>
                  </DialogTitle>
                  <DialogDescription className="text-white/60">
                    {info.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <p className="text-[10px] font-bold text-white/50 uppercase">Current</p>
                    <p className="text-lg font-bold text-white mt-1">{info.value}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-background/40 border border-white/10">
                    <p className="text-[10px] font-bold text-white/50 uppercase">Month Change</p>
                    <p className={`text-lg font-bold mt-1 ${monthChange >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {monthChange >= 0 ? '+' : ''}{monthChange}{info.unit === '$K' ? 'K' : info.unit === '%' ? 'pp' : ''}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-background/40 border border-white/10">
                    <p className="text-[10px] font-bold text-white/50 uppercase">vs Target</p>
                    <p className={`text-lg font-bold mt-1 ${gapToTarget >= 0 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {gapToTarget >= 0 ? '+' : ''}{gapToTarget}{info.unit === '$K' ? 'K' : info.unit === '%' || info.unit === '% on-time' ? 'pp' : ''}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-white/60 mb-3 uppercase tracking-wider">9-Month Historical Trend</p>
                  <div className="bg-background/30 rounded-lg p-4 border border-white/10">
                    <ResponsiveContainer width="100%" height={260}>
                      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="kpiGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                        <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} tickLine={false} />
                        <YAxis tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11 }} axisLine={{ stroke: 'rgba(255,255,255,0.1)' }} tickLine={false} width={45} />
                        <Tooltip
                          contentStyle={{ backgroundColor: 'hsl(270 30% 12%)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                          labelStyle={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}
                          formatter={(value: number, name: string) => [
                            `${info.unit === '$K' ? '$' + value + 'K' : value + (info.unit === '%' || info.unit === '% on-time' ? '%' : '')}`,
                            name === 'value' ? 'Actual' : 'Target'
                          ]}
                        />
                        <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2.5} fill="url(#kpiGradient)" dot={{ fill: '#3b82f6', strokeWidth: 0, r: 3 }} activeDot={{ r: 5, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }} />
                        <Line type="monotone" dataKey="target" stroke="#6b7280" strokeWidth={1.5} strokeDasharray="6 3" dot={false} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex items-center gap-6 mt-3 justify-center">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-blue-500 rounded"></div>
                      <span className="text-[10px] text-white/50">Actual</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-gray-500 rounded" style={{ borderTop: '1.5px dashed #6b7280' }}></div>
                      <span className="text-[10px] text-white/50">Target</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-white/10 mt-2">
                  <button
                    onClick={() => setSelectedKpi(null)}
                    className="flex-1 px-4 py-2 rounded-lg bg-background/60 hover:bg-background/80 text-white font-semibold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* ========== SIX BOX ASSESSMENT DIALOG ========== */}
      <Dialog open={sixBoxOpen} onOpenChange={setSixBoxOpen}>
        <DialogContent className="bg-card border-white/10 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">Business Value Assessment — Six Box Model</DialogTitle>
            <DialogDescription className="text-white/60">
              Evaluate your organisation across six strategic dimensions to identify value gaps and prioritise improvements
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "1. Strategic Alignment",
                  question: "How well does your technology investment align with business strategy?",
                  score: 72,
                  status: "Moderate",
                  findings: ["Technology roadmap partially aligned with 3-year business plan", "2 of 5 strategic priorities lack dedicated system support", "No formal alignment review cadence established"],
                  recommendation: "Establish quarterly strategic alignment reviews between IT and business leadership",
                  color: "blue"
                },
                {
                  title: "2. Process Maturity",
                  question: "How optimised and standardised are your core business processes?",
                  score: 58,
                  status: "Needs Improvement",
                  findings: ["34% automation coverage vs 72% benchmark", "Process documentation exists for only 45% of workflows", "No continuous improvement programme in place"],
                  recommendation: "Launch process mapping initiative for top-10 revenue-impacting workflows",
                  color: "amber"
                },
                {
                  title: "3. Data & Analytics",
                  question: "How effectively do you leverage data for decision-making?",
                  score: 45,
                  status: "At Risk",
                  findings: ["Batch reporting with 24-hour lag on key metrics", "Data silos between finance, operations, and supply chain", "No predictive or prescriptive analytics capability"],
                  recommendation: "Deploy real-time dashboards and establish a cross-functional data governance team",
                  color: "red"
                },
                {
                  title: "4. People & Capability",
                  question: "Does your workforce have the skills and tools to maximise value?",
                  score: 65,
                  status: "Moderate",
                  findings: ["72% feature adoption — 28% of capability untapped", "14-week average time to competency for new users", "Skills gap in analytics and advanced planning modules"],
                  recommendation: "Implement role-based training paths and reduce time-to-competency to 8 weeks",
                  color: "amber"
                },
                {
                  title: "5. Operational Excellence",
                  question: "How well do your operations perform against industry benchmarks?",
                  score: 71,
                  status: "Moderate",
                  findings: ["Operating cost 26.5% above industry benchmark", "Equipment downtime at 8.2% vs 3.5% world-class target", "Supply chain OTD at 78% vs 92% top quartile"],
                  recommendation: "Focus on maintenance optimisation and supply chain consolidation for quick wins",
                  color: "blue"
                },
                {
                  title: "6. Value Realisation",
                  question: "Are you achieving the expected ROI from your technology investments?",
                  score: 82,
                  status: "Good",
                  findings: ["ROI at 156% of business case projections", "Cost savings of $2.4M achieved year-to-date", "3 of 5 value drivers on track or ahead of plan"],
                  recommendation: "Expand value tracking to cover unrealised opportunities in process and people dimensions",
                  color: "emerald"
                },
              ].map((box, idx) => {
                const colorMap: Record<string, { bg: string; border: string; bar: string; text: string }> = {
                  blue: { bg: "bg-blue-500/5", border: "border-blue-500/20", bar: "bg-blue-500", text: "text-blue-400" },
                  amber: { bg: "bg-amber-500/5", border: "border-amber-500/20", bar: "bg-amber-500", text: "text-amber-400" },
                  red: { bg: "bg-red-500/5", border: "border-red-500/20", bar: "bg-red-500", text: "text-red-400" },
                  emerald: { bg: "bg-emerald-500/5", border: "border-emerald-500/20", bar: "bg-emerald-500", text: "text-emerald-400" },
                };
                const c = colorMap[box.color] || colorMap.blue;
                return (
                  <div key={idx} className={`p-4 rounded-lg ${c.bg} border ${c.border} hover:border-opacity-60 transition-colors`} data-testid={`six-box-${idx}`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-xs font-bold text-white">{box.title}</p>
                      <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${c.bg} ${c.text} border ${c.border}`}>
                        {box.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-white/50 italic mb-3">{box.question}</p>

                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex-1 h-2 bg-background/60 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${c.bar}`} style={{ width: `${box.score}%` }}></div>
                      </div>
                      <span className={`text-xs font-bold ${c.text}`}>{box.score}%</span>
                    </div>

                    <div className="space-y-1 mb-3">
                      {box.findings.map((f, fi) => (
                        <div key={fi} className="flex items-start gap-1.5">
                          <span className="text-white/30 text-[10px] mt-0.5">•</span>
                          <p className="text-[10px] text-white/60 leading-relaxed">{f}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-white/5">
                      <p className="text-[10px] text-white/40 font-bold uppercase mb-1">Recommendation</p>
                      <p className={`text-[10px] ${c.text} font-semibold leading-relaxed`}>{box.recommendation}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-primary/10 border border-blue-500/20">
              <p className="text-xs font-bold text-white mb-2">Overall Assessment Summary</p>
              <p className="text-xs text-white/70 leading-relaxed mb-3">
                Your organisation scores an average of 66% across the six dimensions. Strongest performance is in Value Realisation (82%) and Strategic Alignment (72%). 
                The most critical gap is in Data & Analytics (45%), which acts as a constraint on improvements in all other areas. 
                Addressing the Data & Analytics dimension first will unlock compound improvements across Process Maturity, Operational Excellence, and People & Capability.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  <span className="text-[10px] text-white/50">Good (75%+)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-[10px] text-white/50">Moderate (60-74%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                  <span className="text-[10px] text-white/50">Needs Improvement (45-59%)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <span className="text-[10px] text-white/50">At Risk (&lt;45%)</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setSixBoxOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-background/60 hover:bg-background/80 text-white font-semibold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setSixBoxOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-colors shadow-lg"
                data-testid="button-export-six-box"
              >
                Export Assessment
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== NEW INITIATIVE DIALOG ========== */}
      <Dialog open={newInitiativeOpen} onOpenChange={setNewInitiativeOpen}>
        <DialogContent className="bg-card border-white/10 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">Add New Initiative</DialogTitle>
            <DialogDescription className="text-white/60">
              Define a new initiative to add to your roadmap timeline
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5">Initiative Name</label>
              <input
                type="text"
                value={newInit.name}
                onChange={(e) => setNewInit({ ...newInit, name: e.target.value })}
                placeholder="e.g., Predictive Maintenance Rollout"
                className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                data-testid="input-init-name"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/70 mb-1.5">Description</label>
              <textarea
                value={newInit.description}
                onChange={(e) => setNewInit({ ...newInit, description: e.target.value })}
                placeholder="Describe the initiative's goals, scope, and expected outcomes..."
                rows={3}
                className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none"
                data-testid="input-init-description"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1.5">Status</label>
                <select
                  value={newInit.status}
                  onChange={(e) => setNewInit({ ...newInit, status: e.target.value })}
                  className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  data-testid="select-init-status"
                >
                  <option value="Planned">Planned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1.5">Size</label>
                <select
                  value={newInit.size}
                  onChange={(e) => setNewInit({ ...newInit, size: e.target.value })}
                  className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  data-testid="select-init-size"
                >
                  <option value="S">Small (S)</option>
                  <option value="M">Medium (M)</option>
                  <option value="L">Large (L)</option>
                  <option value="XL">Extra Large (XL)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1.5">Start Quarter</label>
                <select
                  value={newInit.startQ}
                  onChange={(e) => setNewInit({ ...newInit, startQ: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  data-testid="select-init-start"
                >
                  <option value={0}>Q1 2026</option>
                  <option value={1}>Q2 2026</option>
                  <option value={2}>Q3 2026</option>
                  <option value={3}>Q4 2026</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-white/70 mb-1.5">Duration (Quarters)</label>
                <select
                  value={newInit.duration}
                  onChange={(e) => setNewInit({ ...newInit, duration: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
                  data-testid="select-init-duration"
                >
                  <option value={1}>1 Quarter</option>
                  <option value={2}>2 Quarters</option>
                  <option value={3}>3 Quarters</option>
                  <option value={4}>4 Quarters</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-background/40 border border-white/10">
              <p className="text-[10px] font-bold text-white/50 uppercase mb-2">Preview</p>
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  newInit.status === 'Completed' ? 'bg-emerald-500' : newInit.status === 'In Progress' ? 'bg-blue-500' : 'bg-white/30'
                }`}></div>
                <div>
                  <p className="text-xs font-semibold text-white">{newInit.name || "Untitled Initiative"}</p>
                  <p className="text-[10px] text-white/50">
                    {newInit.status} · Size {newInit.size} · Starts Q{newInit.startQ + 1} 2026 · {newInit.duration} quarter{newInit.duration > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => { setNewInitiativeOpen(false); setNewInit({ name: "", status: "Planned", size: "M", startQ: 0, duration: 1 }); }}
                className="flex-1 px-4 py-2 rounded-lg bg-background/60 hover:bg-background/80 text-white font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => { if (newInit.name.trim()) createInitiativeMutation.mutate(newInit); }}
                disabled={!newInit.name.trim() || createInitiativeMutation.isPending}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold transition-colors shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-confirm-initiative"
              >
                {createInitiativeMutation.isPending ? "Adding..." : "Add to Roadmap"}
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== EXPLORE OPPORTUNITIES DIALOG ========== */}
      <Dialog open={exploreOpportunitiesOpen} onOpenChange={setExploreOpportunitiesOpen}>
        <DialogContent className="bg-card border-white/10 max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">Opportunities Identified From Your Data</DialogTitle>
            <DialogDescription className="text-white/60">
              Based on your current system performance, usage patterns, and available features, we've identified these specific opportunities to drive value
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {[
              {
                category: "Cost Reduction",
                categoryColor: "emerald",
                items: [
                  {
                    title: "Automate Invoice Reconciliation",
                    source: "Your accounts payable processes show 2,847 active users but only 34% using automated matching",
                    benefit: "Estimated $180K annual savings through reduced manual processing",
                    nextSteps: [
                      "Enable auto-match rules in IFS Financials settings",
                      "Schedule 2-hour training session for AP team",
                      "Set up exception-only workflow for unmatched items"
                    ]
                  },
                  {
                    title: "Consolidate Supplier Orders via Planning Module",
                    source: "Analysis shows 23% of purchase orders are placed to the same suppliers within 48 hours",
                    benefit: "Estimated 12-15% reduction in procurement costs through order consolidation",
                    nextSteps: [
                      "Activate order consolidation rules in IFS Supply Chain",
                      "Define consolidation windows per supplier category",
                      "Review and approve suggested consolidation groups"
                    ]
                  }
                ]
              },
              {
                category: "Efficiency Gains",
                categoryColor: "blue",
                items: [
                  {
                    title: "Enable Predictive Maintenance Scheduling",
                    source: "Equipment downtime data shows 8.2% utilization loss — 62% of failures had early warning indicators",
                    benefit: "Projected 40% reduction in unplanned downtime, improving OEE by 5-7%",
                    nextSteps: [
                      "Connect IoT sensor data feeds to IFS Maintenance module",
                      "Configure failure prediction thresholds for critical assets",
                      "Set up automated work order generation for predicted failures"
                    ]
                  },
                  {
                    title: "Streamline Warehouse Pick Paths",
                    source: "Current pick-to-ship time averages 4.2 hours — top-quartile benchmark is 2.1 hours",
                    benefit: "Estimated 35% improvement in warehouse throughput",
                    nextSteps: [
                      "Enable zone-based picking optimization in warehouse module",
                      "Reconfigure bin locations based on ABC velocity analysis",
                      "Deploy mobile picking app for real-time route guidance"
                    ]
                  }
                ]
              },
              {
                category: "New Feature Adoption",
                categoryColor: "amber",
                items: [
                  {
                    title: "Activate Real-Time Analytics Dashboard",
                    source: "Your system generates 15K+ data points daily but only batch reporting is configured — 72% adoption rate could reach 90%+",
                    benefit: "Real-time visibility for decision-making, reducing reporting lag from 24 hours to instant",
                    nextSteps: [
                      "Enable streaming data connectors for your top 5 KPIs",
                      "Configure role-based dashboard views for executives and managers",
                      "Schedule demo session with analytics team for advanced features"
                    ]
                  },
                  {
                    title: "Deploy Mobile Approval Workflows",
                    source: "Average approval cycle time is 3.2 days — 78% of approvers do not use mobile access",
                    benefit: "Reduce approval cycle to under 1 day with mobile push notifications",
                    nextSteps: [
                      "Enable mobile approval module (included in current licence)",
                      "Configure push notification rules for pending approvals",
                      "Roll out to management team with guided onboarding"
                    ]
                  }
                ]
              }
            ].map((group, gIdx) => (
              <div key={gIdx}>
                <div className="flex items-center gap-2 mb-3">
                  <div className={`w-2 h-2 rounded-full ${
                    group.categoryColor === 'emerald' ? 'bg-emerald-500' :
                    group.categoryColor === 'blue' ? 'bg-blue-500' : 'bg-amber-500'
                  }`}></div>
                  <h4 className="text-sm font-semibold text-white">{group.category}</h4>
                </div>
                <div className="space-y-3">
                  {group.items.map((item, iIdx) => (
                    <div key={iIdx} className={`p-4 rounded-lg border transition-colors ${
                      group.categoryColor === 'emerald' ? 'bg-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/40' :
                      group.categoryColor === 'blue' ? 'bg-blue-500/5 border-blue-500/20 hover:border-blue-500/40' :
                      'bg-amber-500/5 border-amber-500/20 hover:border-amber-500/40'
                    }`}>
                      <p className="text-sm font-semibold text-white mb-2">{item.title}</p>
                      <div className="mb-3 p-2.5 rounded bg-background/40 border border-white/5">
                        <p className="text-[10px] font-bold text-white/50 uppercase mb-1">Data Insight</p>
                        <p className="text-xs text-white/70">{item.source}</p>
                      </div>
                      <div className="mb-3">
                        <p className="text-[10px] font-bold text-white/50 uppercase mb-1">Expected Benefit</p>
                        <p className={`text-xs font-semibold ${
                          group.categoryColor === 'emerald' ? 'text-emerald-400' :
                          group.categoryColor === 'blue' ? 'text-blue-400' : 'text-amber-400'
                        }`}>{item.benefit}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-white/50 uppercase mb-2">Next Steps to Realise</p>
                        <div className="space-y-1.5">
                          {item.nextSteps.map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold text-white ${
                                group.categoryColor === 'emerald' ? 'bg-emerald-500/30' :
                                group.categoryColor === 'blue' ? 'bg-blue-500/30' : 'bg-amber-500/30'
                              }`}>{sIdx + 1}</div>
                              <p className="text-xs text-white/80">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4 pt-3 border-t border-white/10">
                        <button className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold text-white transition-colors shadow-lg ${
                          group.categoryColor === 'emerald' ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700' :
                          group.categoryColor === 'blue' ? 'bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700' :
                          'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700'
                        }`} data-testid={`button-start-opportunity-${gIdx}-${iIdx}`}>
                          Start Implementation
                        </button>
                        <button className="flex-1 px-3 py-2 rounded-lg bg-background/50 hover:bg-background/70 text-white font-semibold text-xs border border-white/10 transition-colors" data-testid={`button-schedule-review-${gIdx}-${iIdx}`}>
                          Schedule Review
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setExploreOpportunitiesOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-background/60 hover:bg-background/80 text-white font-semibold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setExploreOpportunitiesOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold transition-colors shadow-lg"
                data-testid="button-export-opportunities"
              >
                Export Opportunities Report
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== PRODUCT INQUIRY DIALOG ========== */}
      <Dialog open={productInquiryOpen} onOpenChange={setProductInquiryOpen}>
        <DialogContent className="bg-card border-white/10 text-white max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">{selectedProduct}</DialogTitle>
            <DialogDescription className="text-white/60">
              Select the use cases most relevant to you and request more information or a call.
            </DialogDescription>
          </DialogHeader>

          {selectedProduct && productUseCases[selectedProduct] && (
            <div className="space-y-5 mt-4">
              <div>
                <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">Select Relevant Use Cases</p>
                <div className="space-y-2">
                  {productUseCases[selectedProduct].useCases.map((uc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedUseCases(prev => prev.includes(uc) ? prev.filter(u => u !== uc) : [...prev, uc])}
                      className={`w-full text-left p-3 rounded-lg transition-all flex items-center gap-3 ${
                        selectedUseCases.includes(uc)
                          ? "bg-primary/20 border border-primary/50"
                          : "bg-background/50 border border-white/10 hover:border-white/20"
                      }`}
                      data-testid={`usecase-${idx}`}
                    >
                      <div className={`w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center ${
                        selectedUseCases.includes(uc) ? "border-primary bg-primary" : "border-white/30"
                      }`}>
                        {selectedUseCases.includes(uc) && <span className="text-white text-[10px]">✓</span>}
                      </div>
                      <span className="text-sm text-white">{uc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">What would you like?</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setInquiryType("info")}
                    className={`flex-1 p-3 rounded-lg text-sm font-semibold transition-all ${
                      inquiryType === "info" ? "bg-primary/20 border border-primary/50 text-white" : "bg-background/50 border border-white/10 text-white/60 hover:border-white/20"
                    }`}
                    data-testid="inquiry-type-info"
                  >
                    More Information
                  </button>
                  <button
                    onClick={() => setInquiryType("call")}
                    className={`flex-1 p-3 rounded-lg text-sm font-semibold transition-all ${
                      inquiryType === "call" ? "bg-primary/20 border border-primary/50 text-white" : "bg-background/50 border border-white/10 text-white/60 hover:border-white/20"
                    }`}
                    data-testid="inquiry-type-call"
                  >
                    Schedule a Call
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-2">Additional Message (Optional)</p>
                <textarea
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Add any specific questions or context..."
                  rows={3}
                  className="w-full px-3 py-2 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/30 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                  data-testid="inquiry-message"
                />
              </div>

              <div className="p-3 rounded-lg bg-background/50 border border-white/10">
                <p className="text-[10px] text-white/50 uppercase tracking-wider mb-2">This request will be sent to</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-blue-500/30 flex items-center justify-center text-[8px] text-blue-400 font-bold">AE</div>
                    <span className="text-xs text-white/70">Account Executive — Mark Davidson</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center text-[8px] text-purple-400 font-bold">CS</div>
                    <span className="text-xs text-white/70">Customer Success Manager — Sarah Mitchell</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/30 flex items-center justify-center text-[8px] text-emerald-400 font-bold">PR</div>
                    <span className="text-xs text-white/70">Product Contact — {productUseCases[selectedProduct].contact.name}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => setProductInquiryOpen(false)}
                disabled={selectedUseCases.length === 0}
                className="w-full text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-send-product-inquiry"
              >
                {inquiryType === "call" ? "Request a Call" : "Request More Information"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========== IMPLEMENT DIALOG ========== */}
      <Dialog open={implementOpen} onOpenChange={setImplementOpen}>
        <DialogContent className="bg-card border-white/10 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">Implementation Estimate</DialogTitle>
            <DialogDescription className="text-white/60">
              {implementRec ? `Estimated scope for: ${implementRec}` : "Review the estimated effort to implement this recommendation."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-lg bg-background/50 border border-white/10 text-center">
                <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Complexity</p>
                <p className="text-lg font-bold text-amber-400">Medium</p>
                <p className="text-[10px] text-white/40 mt-1">Cross-functional coordination required</p>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-white/10 text-center">
                <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Estimated Cost</p>
                <p className="text-lg font-bold text-emerald-400">£45–65K</p>
                <p className="text-[10px] text-white/40 mt-1">Based on scope and resource needs</p>
              </div>
              <div className="p-4 rounded-lg bg-background/50 border border-white/10 text-center">
                <p className="text-[10px] text-white/50 uppercase tracking-wider mb-1">Timeline</p>
                <p className="text-lg font-bold text-blue-400">8–12 Wks</p>
                <p className="text-[10px] text-white/40 mt-1">Discovery through to go-live</p>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-background/50 border border-white/10">
              <p className="text-xs font-semibold text-white mb-2">Scope Breakdown</p>
              <div className="space-y-2">
                {[
                  { phase: "Discovery & Planning", duration: "2 weeks", detail: "Requirements gathering, stakeholder alignment, solution design" },
                  { phase: "Configuration & Build", duration: "3–5 weeks", detail: "System configuration, integration setup, custom development" },
                  { phase: "Testing & Validation", duration: "2–3 weeks", detail: "UAT, performance testing, data validation" },
                  { phase: "Go-Live & Handover", duration: "1–2 weeks", detail: "Deployment, training, documentation, hypercare support" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0"></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="text-xs font-medium text-white">{item.phase}</p>
                        <span className="text-[10px] text-white/50">{item.duration}</span>
                      </div>
                      <p className="text-[10px] text-white/40">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button
              onClick={() => setImplementOpen(false)}
              className="w-full text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg"
              data-testid="button-request-sow"
            >
              Request Consulting SoW
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== EXEC SUMMARY DIALOG ========== */}
      <Dialog open={execSummaryOpen} onOpenChange={setExecSummaryOpen}>
        <DialogContent className="bg-card border-white/10 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-white">Executive Summary Generator</DialogTitle>
            <DialogDescription className="text-white/60">
              Create a comprehensive summary of your key metrics and insights
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-white mb-3">Timeframe</label>
              <div className="space-y-2">
                {[
                  { value: "last-month", label: "Last Month" },
                  { value: "last-quarter", label: "Last Quarter" },
                  { value: "last-year", label: "Last Year" },
                  { value: "custom", label: "Custom Range" },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center gap-3 p-2 rounded hover:bg-background/40 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="timeframe"
                      value={opt.value}
                      checked={timeframe === opt.value}
                      onChange={(e) => setTimeframe(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-white">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-3">Focus Areas</label>
              <div className="space-y-2">
                {[
                  { id: "adoption", label: "Adoption Metrics" },
                  { id: "performance", label: "Performance Trends" },
                  { id: "recommendations", label: "Recommendations" },
                  { id: "risk", label: "Risk Assessment" },
                ].map((area) => (
                  <label key={area.id} className="flex items-center gap-3 p-2 rounded hover:bg-background/40 cursor-pointer transition-colors">
                    <input
                      type="checkbox"
                      checked={focusAreas.includes(area.id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFocusAreas([...focusAreas, area.id]);
                        } else {
                          setFocusAreas(focusAreas.filter(f => f !== area.id));
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-white">{area.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-3">Output Type</label>
              <div className="space-y-2">
                {[
                  { value: "memo", label: "Memo" },
                  { value: "qbr", label: "QBR Deck" },
                ].map((opt) => (
                  <label key={opt.value} className="flex items-center gap-3 p-2 rounded hover:bg-background/40 cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="outputType"
                      value={opt.value}
                      checked={outputType === opt.value}
                      onChange={(e) => setOutputType(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-white">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-white/10">
              <Button
                onClick={() => setExecSummaryOpen(false)}
                className="flex-1 bg-background/60 hover:bg-background/80 text-white border border-white/20"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setExecSummaryOpen(false)}
                className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg"
              >
                Generate
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
