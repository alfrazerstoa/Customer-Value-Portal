import { useState, useEffect, useMemo, useRef } from "react";
import { useLocation } from "wouter";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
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
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { 
  CheckCircle2,
  Trash2,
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
  Loader2,
  HelpCircle,
  Info,
  ChevronDown,
  Brain,
  Send,
  Bot,
  Sparkles,
  Search,
  FileText,
  Shield,
  Users,
  Lightbulb,
  Workflow,
  Database,
  Building2,
  Layers,
  ClipboardCheck,
  UserCircle,
  Lock,
  Settings,
  Plus,
  Handshake
} from "lucide-react";
import { apiRequest, queryClient, getQueryFn } from "@/lib/queryClient";
import type { KpiMetric, Recommendation, Initiative, Product, QuarterlyMetric } from "@shared/schema";
import { productUseCases, kpiHistoricalData, featureAnalysisData, implementationStages, ongoingActivities, implementationEstimate, solutionInstances, instanceFeatureData, instanceHeatmapData, instanceProgressData, recommendationDetails, seededImplementations, implementationStageOrder, instanceRecommendationMap, crimsServices, kpiLibrary } from "@/lib/constants";
import type { ImplementationItem, CrimsService, KpiLibraryItem } from "@/lib/constants";
import { getChallengeAnalysis } from "@/lib/challengeAnalysis";

const sections = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "kpis", label: "Value Tracking", icon: TrendingUp },
  { id: "solutions", label: "Your Solution", icon: Zap },
  { id: "health", label: "Solution Health", icon: Target },
  { id: "intelligence", label: "Intelligence", icon: Brain },
];

function SkeletonCard() {
  return (
    <Card className="bg-card border border-gray-200 shadow-sm overflow-hidden" role="status" aria-label="Loading content">
      <CardContent className="p-4">
        <div className="h-3 w-24 bg-gray-100 rounded animate-pulse mb-3" aria-hidden="true" />
        <div className="h-8 w-20 bg-gray-100 rounded animate-pulse mb-3" aria-hidden="true" />
        <div className="h-1.5 bg-gray-100 rounded-full animate-pulse" aria-hidden="true" />
      </CardContent>
    </Card>
  );
}

function SkeletonList({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" role="status" aria-label="Loading content">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="p-3 rounded-lg bg-gray-50 border border-gray-200 animate-pulse" aria-hidden="true">
          <div className="h-3 w-3/4 bg-gray-100 rounded mb-2" />
          <div className="h-2 w-1/2 bg-gray-100 rounded" />
        </div>
      ))}
    </div>
  );
}

import type { RecommendationDetail } from "@/lib/constants";

function RecommendationDetailView({ rec, detail, decision, onBack, onDecision, onNextSteps }: {
  rec: Recommendation;
  detail: RecommendationDetail | undefined;
  decision: "Accepted" | "Revised" | "Rejected" | undefined;
  onBack: () => void;
  onDecision: (d: "Accepted" | "Revised" | "Rejected") => void;
  onNextSteps: () => void;
}) {
  return (
    <div>
      <button onClick={onBack} className="mb-4 text-primary hover:text-primary/80 font-semibold text-sm transition-colors" data-testid="button-back-recommendations">← Back to List</button>
      <div className="space-y-4">
        <div>
          <h4 className="text-lg font-semibold text-gray-900 mb-2">{rec.title}</h4>
          <div className="flex items-center gap-2 mb-4">
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${rec.status === 'Accepted' ? 'bg-emerald-500/20 text-emerald-700' : rec.status === 'In review' ? 'bg-amber-500/20 text-amber-700' : rec.status === 'Requested' ? 'bg-blue-500/20 text-blue-700' : 'bg-red-500/20 text-red-700'}`}>{rec.status}</div>
            {detail && (
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${detail.size === 'Small' ? 'bg-blue-500/20 text-blue-700' : detail.size === 'Medium' ? 'bg-amber-500/20 text-amber-700' : 'bg-red-500/20 text-red-700'}`}>{detail.size}</div>
            )}
          </div>
        </div>

        <div className="space-y-3 pt-4 border-t border-gray-200">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Description</p>
            <p className="text-sm text-gray-700">{rec.description}</p>
          </div>
          <div className={`grid grid-cols-2 ${rec.completedDate ? 'sm:grid-cols-5' : 'sm:grid-cols-4'} gap-3`}>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Impact</p>
              <p className="text-sm text-emerald-600 font-semibold">{rec.impact}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Timeline</p>
              <p className="text-sm text-gray-700">{rec.timeline}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Target Date</p>
              <p className="text-sm text-gray-700">{rec.targetDate || "—"}</p>
            </div>
            {rec.completedDate && (
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Completed</p>
                <p className="text-sm text-emerald-600 font-semibold">{rec.completedDate}</p>
              </div>
            )}
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Owner</p>
              <p className="text-sm text-gray-700">{rec.owner}</p>
            </div>
          </div>
        </div>

        {detail && (
          <>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Implementation Options</p>
              <div className="space-y-3">
                {detail.options.map((opt, idx) => (
                  <div key={idx} className={`p-4 rounded-lg border transition-all ${opt.recommended ? 'bg-primary/10 border-primary/40 ring-1 ring-primary/20' : 'bg-gray-50 border-gray-200'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <p className="text-sm font-semibold text-gray-900">{opt.label}</p>
                      {opt.recommended && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/20 text-primary shrink-0 ml-2">Expert Recommended</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-600 mb-3">{opt.description}</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[10px] font-semibold text-emerald-600/80 uppercase mb-1">Pros</p>
                        <ul className="space-y-1">
                          {opt.pros.map((p, i) => (
                            <li key={i} className="text-[10px] text-gray-500 flex items-start gap-1.5"><span className="text-emerald-600 mt-0.5">+</span> {p}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold text-red-500/80 uppercase mb-1">Cons</p>
                        <ul className="space-y-1">
                          {opt.cons.map((c, i) => (
                            <li key={i} className="text-[10px] text-gray-500 flex items-start gap-1.5"><span className="text-red-500 mt-0.5">-</span> {c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
              <p className="text-xs font-semibold text-primary mb-2">Expert Assessment</p>
              <p className="text-xs text-gray-600 leading-relaxed">{detail.expertNote}</p>
            </div>

            <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/20 flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5 text-red-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-900 truncate">{detail.reportAttachment.name}</p>
                <p className="text-[10px] text-gray-500">{detail.reportAttachment.type} · {detail.reportAttachment.size}</p>
              </div>
              <button className="px-3 py-1.5 text-[10px] font-semibold text-primary hover:text-primary/80 border border-primary/30 rounded-md hover:bg-primary/10 transition-colors" data-testid="button-download-report">Download</button>
            </div>
          </>
        )}

        {rec.stage === "Completed" || rec.stage === "Complete" ? (
          <>
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Your Decision</p>
              <div className="grid grid-cols-3 gap-2">
                <button onClick={() => onDecision("Accepted")} className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${decision === "Accepted" ? 'bg-emerald-500 text-white shadow-lg' : 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 hover:bg-emerald-500/20'}`} data-testid="button-accept-recommendation">Accept</button>
                <button onClick={() => onDecision("Revised")} className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${decision === "Revised" ? 'bg-amber-500 text-white shadow-lg' : 'bg-amber-500/10 text-amber-600 border border-amber-500/30 hover:bg-amber-500/20'}`} data-testid="button-revise-recommendation">Revise</button>
                <button onClick={() => onDecision("Rejected")} className={`px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${decision === "Rejected" ? 'bg-red-500 text-white shadow-lg' : 'bg-red-500/10 text-red-500 border border-red-500/30 hover:bg-red-500/20'}`} data-testid="button-reject-recommendation">Reject</button>
              </div>
            </div>
            <button onClick={onNextSteps} className="w-full mt-2 px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-semibold rounded-lg transition-colors shadow-lg" data-testid="button-next-steps">Next Steps</button>
          </>
        ) : (
          <div className="pt-4 border-t border-gray-200">
            <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <p className="text-xs text-gray-500">Accept, Revise, Reject and Next Steps will be available once this recommendation is <span className="text-primary font-semibold">Complete</span>.</p>
              <p className="text-[10px] text-gray-500 mt-1">Current stage: {rec.stage}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const sectionDescriptions: Record<string, string> = {
  overview: "Monitor your key performance indicators and business metrics",
  kpis: "Track KPI trends, roadmaps, and industry benchmarks",
  solutions: "Review current implementation status and planned services",
  health: "Monitor solution adoption and health metrics",
  intelligence: "AI-powered agents and tools to accelerate your outcomes",
};

const upcomingReleases = [
  {
    version: "IFS Cloud 24R2", due: "Q2 2026", tag: "Field Service", tagColor: "bg-blue-500/10 text-blue-600",
    title: "AI-Powered Scheduling Optimiser",
    description: "Dynamic real-time dispatch using ML models trained on your historical service data — reduces travel time by up to 22%.",
    relevance: "High relevance: matches your Field Service adoption gap",
    details: {
      summary: "The AI-Powered Scheduling Optimiser introduces a next-generation dispatch engine built directly into IFS Field Service Management. Using machine learning models trained on work-order history, technician skill profiles, and live traffic data, it continuously optimises scheduling decisions in real time — reassigning jobs, grouping nearby calls, and predicting arrival windows with high accuracy.",
      capabilities: [
        "Real-time dynamic dispatch with continuous re-optimisation",
        "ML-based travel-time prediction (up to 22% reduction in drive time)",
        "Technician skill and certification matching per work order",
        "SLA risk scoring with automated escalation triggers",
        "Customer ETA notifications via configurable channels",
        "Full audit trail and override controls for dispatchers",
      ],
      availability: "Generally available Q2 2026 — included in IFS Cloud 24R2 at no additional licence cost for FSM customers.",
    },
    expertSession: {
      agenda: [
        "Overview of the AI Scheduling Optimiser architecture and ML model approach",
        "Live demonstration against your current FSM configuration and work-order data",
        "Review of your current scheduling pain points and quantified improvement potential",
        "Configuration options, constraint rules, and dispatcher override settings",
        "Integration touchpoints with IoT device data and mobile app",
        "Go-live planning and change management recommendations",
      ],
      tokens: 300,
      duration: "90 min",
    },
  },
  {
    version: "IFS Cloud 24R2", due: "Q2 2026", tag: "Finance", tagColor: "bg-emerald-500/10 text-emerald-600",
    title: "Automated Three-Way Invoice Matching",
    description: "Native AI exception handling for invoice discrepancies with configurable approval thresholds and audit trail.",
    relevance: "High relevance: aligns with Invoice Automation initiative",
    details: {
      summary: "Automated Three-Way Invoice Matching extends IFS Financials with a native engine that compares purchase orders, goods receipts, and supplier invoices automatically. AI-driven exception handling surfaces only genuine discrepancies for human review — eliminating routine manual matching and dramatically reducing processing time and error rates.",
      capabilities: [
        "Automated PO / GR / invoice three-way comparison at line level",
        "AI exception classification: duplicate, price variance, quantity mismatch",
        "Configurable tolerance thresholds by supplier, category, or amount",
        "Straight-through processing for matched invoices (zero human touch)",
        "Structured approval workflows for exceptions with delegation rules",
        "Full audit trail compliant with SOX, GDPR, and local GAAP requirements",
      ],
      availability: "Generally available Q2 2026 with IFS Cloud 24R2. Requires IFS Financials module.",
    },
    expertSession: {
      agenda: [
        "Current state review: volume, error rate, and processing time baseline",
        "Live walkthrough of the matching engine and exception handling UI",
        "Threshold and rule configuration workshop for your supplier base",
        "Integration with your existing PO and GR workflows",
        "Approval workflow design and delegation matrix",
        "ROI modelling based on your invoice volumes",
      ],
      tokens: 250,
      duration: "75 min",
    },
  },
  {
    version: "IFS Cloud 24R3", due: "Q3 2026", tag: "Analytics", tagColor: "bg-violet-500/10 text-violet-600",
    title: "Embedded Sustainability Dashboards",
    description: "Pre-built CSRD and IFRS S2 dashboards with automated data collection from operational modules.",
    relevance: "Medium relevance: supports Sustainability Reporting objective",
    details: {
      summary: "Embedded Sustainability Dashboards bring pre-configured ESG reporting directly into IFS Cloud, automatically aggregating operational data — energy consumption, fleet emissions, supply chain scope 3 — to populate CSRD and IFRS S2 frameworks without manual data wrangling. Disclosure-ready outputs can be exported directly to reporting tools.",
      capabilities: [
        "Pre-built CSRD (ESRS E1–E5) and IFRS S2 dashboard templates",
        "Automated data ingestion from IFS ERP, FSM, and Asset Management modules",
        "Scope 1, 2, and 3 emissions calculation with configurable emission factors",
        "Data quality scoring and gap identification per disclosure requirement",
        "Audit-ready evidence packs with source traceability",
        "Export to Excel, PDF, and direct API feed to specialist ESG platforms",
      ],
      availability: "Generally available Q3 2026 with IFS Cloud 24R3. Preview access for design partners from Q2 2026.",
    },
    expertSession: {
      agenda: [
        "Your current ESG reporting obligations and gaps (CSRD / IFRS S2 scope)",
        "Data readiness assessment: what IFS already captures vs what needs augmenting",
        "Live preview of the pre-built dashboard templates",
        "Emission factor configuration and Scope 3 data source planning",
        "Disclosure export workflow and integration with your reporting calendar",
        "Design partner programme overview if early access is of interest",
      ],
      tokens: 200,
      duration: "60 min",
    },
  },
  {
    version: "IFS Cloud 24R3", due: "Q3 2026", tag: "Platform", tagColor: "bg-amber-500/10 text-amber-600",
    title: "Agentic Workflow Engine",
    description: "Configure autonomous AI agents to handle routine approvals, exception escalations, and cross-module workflows without custom code.",
    relevance: "Medium relevance: extends Process Automation capabilities",
    details: {
      summary: "The Agentic Workflow Engine is a low-code platform for configuring autonomous AI agents that operate across IFS modules. Agents can monitor data, make rule-based or AI-assisted decisions, trigger actions, and escalate exceptions — all without requiring custom development. This extends your process automation footprint rapidly with minimal IT overhead.",
      capabilities: [
        "Visual agent builder: trigger → condition → action flow designer",
        "Pre-built agent templates for approvals, alerts, and cross-module handoffs",
        "AI-assisted decision nodes with explainability output",
        "Cross-module orchestration: FSM, Finance, SCM, HR in a single agent",
        "Human-in-the-loop escalation with context-rich notification payloads",
        "Full observability: agent run history, decision logs, and performance metrics",
      ],
      availability: "Generally available Q3 2026. Beta programme open to selected customers from Q2 2026.",
    },
    expertSession: {
      agenda: [
        "Introduction to the Agentic Workflow Engine architecture and capabilities",
        "Identification of highest-value automation candidates in your current processes",
        "Live demonstration: building a multi-step agent in the visual designer",
        "Integration points with your existing IFS module configuration",
        "Governance and oversight controls for autonomous agent actions",
        "Beta programme eligibility and enrolment discussion",
      ],
      tokens: 250,
      duration: "90 min",
    },
  },
];

export default function Dashboard() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState("overview");
  const [sectionVisible, setSectionVisible] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [execSummaryOpen, setExecSummaryOpen] = useState(false);
  const [summaryStep, setSummaryStep] = useState<"form" | "preview">("form");
  const [shareEmail, setShareEmail] = useState("");
  const [shareSuccess, setShareSuccess] = useState(false);
  const [initFormTouched, setInitFormTouched] = useState(false);
  const [sowConfirmStep, setSowConfirmStep] = useState(false);
  const [timeframe, setTimeframe] = useState("last-quarter");
  const [focusAreas, setFocusAreas] = useState(["adoption", "performance"]);
  const [outputType, setOutputType] = useState("memo");
  const [challengeAnalysisOpen, setChallengeAnalysisOpen] = useState(false);
  const [challengeThinking, setChallengeThinking] = useState(false);
  const [agentLearnMoreId, setAgentLearnMoreId] = useState<string | null>(null);
  const [ifsCloudOpen, setIfsCloudOpen] = useState(false);
  const [initiativePanelId, setInitiativePanelId] = useState<string | null>(null);
  const [exploreOpportunitiesOpen, setExploreOpportunitiesOpen] = useState(false);
  const [challengeText, setChallengeText] = useState("");
  const [selectedKpi, setSelectedKpi] = useState<string | null>(null);
  const [sixBoxOpen, setSixBoxOpen] = useState(false);
  const [newInitiativeOpen, setNewInitiativeOpen] = useState(false);
  const [newInit, setNewInit] = useState({ name: "", description: "", status: "Planned", size: "M", startQ: 0, duration: 1 });
  const [implementOpen, setImplementOpen] = useState(false);
  const [implementRec, setImplementRec] = useState<string | null>(null);
  const [nextStepsPath, setNextStepsPath] = useState<"choose" | "os" | "consulting" | "partner">("choose");
  const [recDecision, setRecDecision] = useState<Record<string, "Accepted" | "Revised" | "Rejected">>({});
  const [implementationItems, setImplementationItems] = useState<ImplementationItem[]>(seededImplementations);
  const [supportDialogOpen, setSupportDialogOpen] = useState(false);
  const [supportDialogType, setSupportDialogType] = useState<"implementation" | "expert" | "discovery">("implementation");
  const [productInquiryOpen, setProductInquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedUseCases, setSelectedUseCases] = useState<string[]>([]);
  const [inquiryType, setInquiryType] = useState<"info" | "call">("info");
  const [inquiryMessage, setInquiryMessage] = useState("");

  const [trackedKpis, setTrackedKpis] = useState<Array<{ kpiId: string; industryName: string; subIndustryName: string; kpi: KpiLibraryItem; value: string; target: string; initiativeId?: string; initiativeName?: string }>>([]);
  const [exploreKpiOpen, setExploreKpiOpen] = useState(false);
  const [kpiWizardStep, setKpiWizardStep] = useState<"industry" | "subIndustry" | "kpis">("industry");
  const [wizardIndustry, setWizardIndustry] = useState("");
  const [wizardSubIndustry, setWizardSubIndustry] = useState("");
  const [wizardSelectedKpis, setWizardSelectedKpis] = useState<string[]>([]);
  const [wizardInitiativeId, setWizardInitiativeId] = useState("");

  const [currentMode, setCurrentMode] = useState("Implementation");
  const [activeStage, setActiveStage] = useState("Confirm Prototype");
  const [selectedActivity, setSelectedActivity] = useState<string | null>(null);
  const [intelligenceQuery, setIntelligenceQuery] = useState("");
  const [intelligenceMessages, setIntelligenceMessages] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [intelligenceLoading, setIntelligenceLoading] = useState(false);
  const [supportTicketOpen, setSupportTicketOpen] = useState(false);
  const [supportTicketType, setSupportTicketType] = useState<"incident" | "problem" | "change" | "question">("incident");
  const [supportTicketTitle, setSupportTicketTitle] = useState("");
  const [supportTicketDesc, setSupportTicketDesc] = useState("");
  const [supportTicketPriority, setSupportTicketPriority] = useState<"low" | "medium" | "high" | "critical">("medium");
  const [operationalRequestOpen, setOperationalRequestOpen] = useState(false);
  const [operationalRequestType, setOperationalRequestType] = useState("");
  const [operationalRequestDetail, setOperationalRequestDetail] = useState("");
  const [servicesExplorerOpen, setServicesExplorerOpen] = useState(false);
  const [servicesSearch, setServicesSearch] = useState("");
  const [servicesCategoryFilter, setServicesCategoryFilter] = useState<"all" | "competency" | "operational">("all");
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<typeof featureAnalysisData[0] | null>(null);
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const [selectedReleaseDetail, setSelectedReleaseDetail] = useState<null | typeof upcomingReleases[0]>(null);
  const [selectedReleaseExpert, setSelectedReleaseExpert] = useState<null | typeof upcomingReleases[0]>(null);
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  const [recommendationSearch, setRecommendationSearch] = useState("");
  const [supportSearch, setSupportSearch] = useState("");
  const [selectedInstance, setSelectedInstance] = useState("ifs-cloud-erp");
  const [agentDialogOpen, setAgentDialogOpen] = useState(false);
  const [expertDialogOpen, setExpertDialogOpen] = useState(false);
  const [opportunitiesReportOpen, setOpportunitiesReportOpen] = useState(false);
  const [opportunitiesReportShareEmail, setOpportunitiesReportShareEmail] = useState("");
  const [opportunitiesReportShareSuccess, setOpportunitiesReportShareSuccess] = useState(false);
  const [selectedCrimsService, setSelectedCrimsService] = useState<CrimsService | null>(null);
  const [expertInitiativeMode, setExpertInitiativeMode] = useState<"choose" | "existing" | "new">("choose");
  const [expertNewInitName, setExpertNewInitName] = useState("");
  const [expertSelectedInitiative, setExpertSelectedInitiative] = useState<string>("");
  const [expertConfirmed, setExpertConfirmed] = useState(false);
  const [expertTokenEstimate, setExpertTokenEstimate] = useState(200);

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
      setInitFormTouched(false);
      toast({ title: "Initiative added", description: "Your new initiative has been added to the roadmap." });
    },
    onError: () => {
      toast({ title: "Failed to add initiative", description: "Something went wrong. Please try again.", variant: "destructive" });
    },
  });

  const updateRecommendationMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Recommendation> }) =>
      apiRequest("PATCH", `/api/recommendations/${id}`, data),
    onSuccess: (_res, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
      const action = variables.data.status === "Accepted" ? "approved" : "updated";
      toast({ title: `Recommendation ${action}`, description: `The recommendation has been ${action} successfully.` });
    },
    onError: () => {
      toast({ title: "Update failed", description: "Could not update the recommendation. Please try again.", variant: "destructive" });
    },
  });

  const [deleteRecId, setDeleteRecId] = useState<string | null>(null);
  const [deleteImplIdx, setDeleteImplIdx] = useState<number | null>(null);

  const deleteRecommendationMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/recommendations/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
      setDeleteRecId(null);
      toast({ title: "Recommendation removed", description: "The recommendation has been removed from the tracker." });
    },
    onError: () => {
      toast({ title: "Delete failed", description: "Could not remove the recommendation. Please try again.", variant: "destructive" });
    },
  });

  const handleSectionChange = (section: string) => {
    if (section === activeSection) return;
    setSectionVisible(false);
    setTimeout(() => {
      setActiveSection(section);
      setSidebarOpen(false);
      setSectionVisible(true);
      mainRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    }, 150);
  };

  const allDataLoaded = !kpiLoading && !recsLoading && !initsLoading && !productsLoading && !qmLoading;
  const needsSeed = allDataLoaded && (
    kpiMetrics.length === 0 || recommendations.length === 0 || initiatives.length === 0 || products.length === 0 || quarterlyMetrics.length === 0
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
    return () => { document.documentElement.removeAttribute('data-theme'); };
  }, []);

  useEffect(() => {
    const WARN_BEFORE_MS = 10 * 60 * 1000;
    const SESSION_MS = 24 * 60 * 60 * 1000;
    const timer = setTimeout(() => {
      toast({
        title: "Your session is about to expire",
        description: "You will be signed out in 10 minutes. Click Stay signed in to continue.",
        duration: 60000,
        action: (
          <ToastAction
            altText="Stay signed in"
            onClick={async () => {
              const token = localStorage.getItem("portal_auth");
              if (token) {
                await fetch("/api/auth/extend", { method: "POST", headers: { Authorization: `Bearer ${token}` } });
              }
            }}
            className="px-3 py-1.5 bg-pink-600 hover:bg-pink-700 border-0 text-white text-xs font-semibold rounded-md transition-colors"
          >
            Stay signed in
          </ToastAction>
        ),
      });
    }, SESSION_MS - WARN_BEFORE_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (needsSeed && !seedMutation.isPending) {
      seedMutation.mutate();
    }
  }, [needsSeed]);

  const instanceRecTitles = instanceRecommendationMap[selectedInstance] || [];
  const filteredRecommendations = [...recommendations]
    .reverse()
    .filter((rec) => {
      const matchesSearch = rec.title.toLowerCase().includes(recommendationSearch.toLowerCase());
      if (activeSection === "solutions") {
        return matchesSearch && (instanceRecTitles.includes(rec.title) || rec.status === "Requested");
      }
      return matchesSearch;
    });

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
          <p className="text-gray-500 text-sm">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30 flex">
      <a href="#main-content" className="skip-nav">Skip to main content</a>

      {/* ========== MOBILE MENU BUTTON ========== */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label={sidebarOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={sidebarOpen}
        aria-controls="sidebar-nav"
        className="fixed top-4 left-4 z-50 md:hidden p-2 hover:bg-card rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        data-testid="button-toggle-sidebar"
      >
        {sidebarOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
      </button>

      {/* ========== SIDEBAR NAVIGATION ========== */}
      <aside
        id="sidebar-nav"
        aria-label="Main navigation"
        className={`
          fixed md:relative inset-0 md:inset-auto
          w-[248px] md:w-[248px] flex flex-row pt-16 md:pt-0 z-40
          transition-transform duration-300 ease-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >

        {/* ── Icon strip (dark, narrow) ── */}
        <div className="w-12 flex-shrink-0 bg-[#0F0D1A] flex flex-col border-r border-white/5">
          <div className="h-[57px] flex items-center justify-center border-b border-white/5">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <span className="text-[10px] font-bold text-white leading-none">IFS</span>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center py-3 gap-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={`icon-${section.id}`}
                  onClick={() => handleSectionChange(section.id)}
                  aria-label={section.label}
                  aria-current={isActive ? "page" : undefined}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${isActive ? 'bg-primary/20 text-white' : 'text-white/30 hover:text-white/70 hover:bg-white/10'}`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </button>
              );
            })}
          </div>
          <div className="pb-4 flex flex-col items-center gap-1">
            <button
              onClick={() => { const token = localStorage.getItem("portal_auth"); if (token) fetch("/api/auth/logout", { method: "POST", headers: { Authorization: `Bearer ${token}` } }); localStorage.removeItem("portal_auth"); window.location.reload(); }}
              aria-label="Sign out"
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white/30 hover:text-white/70 hover:bg-white/10 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* ── White text panel ── */}
        <div className="flex-1 bg-sidebar border-r border-sidebar-border flex flex-col">
          <div className="px-4 py-4 border-b border-sidebar-border h-[57px] flex items-center">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary tracking-tight leading-none">IFS</span>
              <div className="w-px h-4 bg-sidebar-border" />
              <span className="text-[11px] font-semibold text-sidebar-foreground/50 leading-tight">Customer Value Portal</span>
            </div>
          </div>

          <div className="px-2 py-3 flex-shrink-0">
            <p className="text-[10px] font-bold text-primary uppercase tracking-widest px-2 mb-1">Navigation</p>
          </div>

          <nav className="flex-1 px-2 space-y-0.5" aria-label="Portal sections">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  onClick={() => handleSectionChange(section.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                    w-full px-3 py-2.5 rounded-md transition-all duration-200
                    flex items-center gap-3 text-sm font-medium
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1
                    ${isActive
                      ? 'bg-primary text-white shadow-md'
                      : 'text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-primary/5'
                    }
                  `}
                  data-testid={`nav-${section.id}`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="flex-1 text-left">{section.label}</span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />}
                </button>
              );
            })}
          </nav>

          <div className="px-4 py-4 border-t border-sidebar-border">
            <div className="text-xs text-sidebar-foreground/40 mb-2">
              <p className="mb-0.5 text-[10px]">Last updated</p>
              <p className="font-mono text-[10px] text-sidebar-foreground/50">Mar 9, 2026</p>
            </div>
          </div>
        </div>
      </aside>

      {/* ========== MAIN CONTENT ========== */}
      <main ref={mainRef} id="main-content" className="flex-1 overflow-auto bg-[hsl(220,20%,97%)] scroll-pl-64" tabIndex={-1}>
        <div className="p-4 md:p-8 max-w-[1600px]">
          
          {/* ========== BREADCRUMB / SECTION HEADER ========== */}
          {activeSection !== 'overview' && (
            <div className="mb-8 -mx-4 md:-mx-8 -mt-4 md:-mt-8 px-6 py-4 bg-gradient-to-r from-violet-950 to-purple-900 border-b border-purple-800/60 shadow-lg">
              <div className="flex items-center gap-2 mb-1 text-xs text-purple-300/70">
                <span>Dashboard</span>
                <ChevronRight className="w-3 h-3" />
                <span className="text-purple-200 font-medium">{sections.find(s => s.id === activeSection)?.label}</span>
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-white">
                {sections.find(s => s.id === activeSection)?.label}
              </h2>
              <p className="text-xs text-purple-200/60 mt-0.5">
                {sectionDescriptions[activeSection]}
              </p>
            </div>
          )}

          <div className={`transition-all duration-200 ${sectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}`}>

          {/* ========== OVERVIEW SECTION ========== */}
          {activeSection === 'overview' && (
            <div className="space-y-6">

              {/* ===== OVERVIEW HERO BANNER ===== */}
              <div className="relative -mx-4 md:-mx-8 -mt-4 md:-mt-8 mb-2 overflow-hidden">
                <div className="bg-gradient-to-br from-violet-950 via-purple-900 to-indigo-950 px-8 py-10 md:py-14">
                  <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "radial-gradient(circle, #ffffff 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
                  <div className="relative z-10 max-w-2xl">
                    <p className="text-purple-300/80 text-sm font-medium mb-2 tracking-wide uppercase">Dashboard</p>
                    <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight mb-2">
                      Welcome to your<br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-fuchsia-400">Customer Value Portal</span>
                    </h2>
                  </div>
                </div>
              </div>

              <Card className="bg-gradient-to-r from-primary/30 to-violet-800/30 backdrop-blur-sm border border-primary/30 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="px-6 py-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shadow-lg">
                        <Sparkles className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Ask Intelligence</p>
                        <p className="text-[10px] text-gray-500">Ask anything about your solution, data, or business challenges</p>
                      </div>
                    </div>
                    <div className="relative">
                      <textarea
                        placeholder="e.g., What are the top risks in my implementation? How can I improve adoption rates?"
                        value={intelligenceQuery}
                        onChange={(e) => setIntelligenceQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey && intelligenceQuery.trim()) {
                            e.preventDefault();
                            const query = intelligenceQuery.trim();
                            setIntelligenceMessages(prev => [...prev, { role: 'user', content: query }]);
                            setIntelligenceQuery("");
                            setIntelligenceLoading(true);
                            handleSectionChange('intelligence');
                            setTimeout(() => {
                              setIntelligenceMessages(prev => [...prev, {
                                role: 'assistant',
                                content: `Based on your data and current solution configuration, here's what I found regarding "${query}":\n\nYour implementation is progressing well with a Health Score of ${kpiMetrics.find(k => k.label === 'Health Score')?.value || '87%'} and ${kpiMetrics.find(k => k.label === 'Adoption Rate')?.value || '72%'} adoption. I'd recommend focusing on the underutilised modules in Feature Analysis to drive further value. Would you like me to drill into a specific area?`
                              }]);
                              setIntelligenceLoading(false);
                            }, 1500);
                          }
                        }}
                        aria-label="Ask IFS Intelligence a question"
                        className="w-full px-4 py-3 pr-12 bg-gray-100 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all resize-none"
                        rows={2}
                        data-testid="textarea-overview-intelligence"
                      />
                      <button
                        onClick={() => {
                          if (intelligenceQuery.trim()) {
                            const query = intelligenceQuery.trim();
                            setIntelligenceMessages(prev => [...prev, { role: 'user', content: query }]);
                            setIntelligenceQuery("");
                            setIntelligenceLoading(true);
                            handleSectionChange('intelligence');
                            setTimeout(() => {
                              setIntelligenceMessages(prev => [...prev, {
                                role: 'assistant',
                                content: `Based on your data and current solution configuration, here's what I found regarding "${query}":\n\nYour implementation is progressing well with a Health Score of ${kpiMetrics.find(k => k.label === 'Health Score')?.value || '87%'} and ${kpiMetrics.find(k => k.label === 'Adoption Rate')?.value || '72%'} adoption. I'd recommend focusing on the underutilised modules in Feature Analysis to drive further value. Would you like me to drill into a specific area?`
                              }]);
                              setIntelligenceLoading(false);
                            }, 1500);
                          }
                        }}
                        disabled={!intelligenceQuery.trim() || intelligenceLoading}
                        aria-label="Send question to IFS Intelligence"
                        className="absolute right-3 bottom-3 p-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                        data-testid="button-send-overview-intelligence"
                      >
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {[
                        "What are my top risks right now?",
                        "How can I improve adoption?",
                        "Summarise implementation progress",
                        "Which modules are underutilised?",
                      ].map((suggestion, idx) => (
                        <button
                          key={idx}
                          onClick={() => setIntelligenceQuery(suggestion)}
                          className="px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/40 hover:bg-primary/10 text-xs text-gray-500 hover:text-gray-900 transition-all"
                          data-testid={`overview-intelligence-suggestion-${idx}`}
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                    <Button 
                      onClick={() => setExecSummaryOpen(true)}
                      className="mt-3 text-xs bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg px-4 h-9"
                      data-testid="button-exec-summary"
                    >
                      Generate Summary
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpiLoading ? (
                  <>{Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}</>
                ) : kpiMetrics.length === 0 ? (
                  <div className="col-span-4 p-8 text-center">
                    <BarChart3 className="w-8 h-8 text-gray-200 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">No KPI data available yet</p>
                  </div>
                ) : (
                  kpiMetrics.map((metric, idx) => (
                    <Tooltip key={metric.id}>
                      <TooltipTrigger asChild>
                        <Card className="bg-card border border-gray-200 shadow-md overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-shadow cursor-default">
                          <CardContent className="p-4">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">{metric.label}</p>
                            <div className="flex items-baseline justify-between gap-2 mb-2">
                              <div className="text-3xl font-bold text-gray-900">{metric.value}</div>
                              <span className={`text-xs font-semibold flex items-center gap-1 ${metric.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
                                {metric.trend === 'up' ? <ArrowUp className="w-3 h-3" aria-hidden="true" /> : <ArrowDown className="w-3 h-3" aria-hidden="true" />}
                                <span className="sr-only">{metric.trend === 'up' ? 'Increase' : 'Decrease'}:</span>
                                {metric.change}
                              </span>
                            </div>
                            <div className="h-1.5 bg-background rounded-full overflow-hidden">
                              <div className="h-full w-3/4 bg-gradient-to-r from-primary to-blue-500 rounded-full"></div>
                            </div>
                          </CardContent>
                        </Card>
                      </TooltipTrigger>
                      <TooltipContent side="bottom" className="max-w-[200px] text-center">
                        <p>{metric.label}: {metric.value} ({metric.change} change)</p>
                      </TooltipContent>
                    </Tooltip>
                  ))
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                <Card className="bg-card border border-gray-200 shadow-md lg:col-span-1">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Recent Recommendations</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    {recsLoading ? <SkeletonList rows={3} /> : recommendations.length === 0 ? (
                      <div className="p-4 text-center">
                        <CheckCircle2 className="w-6 h-6 text-gray-200 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">No recommendations yet</p>
                      </div>
                    ) : recommendations.slice(0, 3).map((rec) => (
                      <div key={rec.id} className="p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100 hover:border-primary/30">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="w-6 h-6 rounded flex justify-center items-center shrink-0 mt-0.5" style={{ backgroundColor: getStatusColor(rec.status) }}>
                            {getStatusIcon(rec.status)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium text-gray-900 truncate">{rec.title}</p>
                            <p className="text-[10px] text-gray-500 mt-1 capitalize">{rec.stage}</p>
                          </div>
                          <Button 
                            size="sm"
                            className="text-[10px] bg-pink-600 hover:bg-pink-700 text-white h-6 font-semibold rounded px-2 py-0 shrink-0 whitespace-nowrap"
                            data-testid={`button-view-report-${rec.id}`}
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button 
                      onClick={() => handleSectionChange('solutions')}
                      className="w-full mt-2 text-xs bg-pink-600 hover:bg-pink-700 text-white h-8 font-semibold rounded-md shadow-lg"
                      data-testid="button-view-all-recommendations"
                    >
                      View All Recommendations
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-card border border-gray-200 shadow-md lg:col-span-1">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Roadmap & Initiatives</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    {initsLoading ? <SkeletonList rows={3} /> : initiatives.length === 0 ? (
                      <div className="p-4 text-center">
                        <Target className="w-6 h-6 text-gray-200 mx-auto mb-1" />
                        <p className="text-xs text-gray-500">No initiatives yet</p>
                      </div>
                    ) : initiatives.slice(0, 3).map((init, idx) => {
                      const colors = [
                        { bg: 'bg-blue-500/10', border: 'border-blue-500/30', hover: 'hover:border-blue-500/50' },
                        { bg: 'bg-green-500/10', border: 'border-green-500/30', hover: 'hover:border-green-500/50' },
                        { bg: 'bg-amber-500/10', border: 'border-amber-500/30', hover: 'hover:border-amber-500/50' },
                      ];
                      const color = colors[idx % 3];
                      return (
                        <div key={init.id} className={`p-3 rounded-lg ${color.bg} border ${color.border} ${color.hover} transition-colors`}>
                          <p className="text-xs font-semibold text-amber-700 mb-1">{init.status}</p>
                          <p className="text-[10px] text-gray-500">{init.name}</p>
                        </div>
                      );
                    })}
                    <Button 
                      onClick={() => handleSectionChange('kpis')}
                      className="w-full mt-2 text-xs bg-pink-600 hover:bg-pink-700 text-white h-8 font-semibold rounded-md shadow-lg"
                      data-testid="button-view-roadmap"
                    >
                      Detailed Roadmap
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-card border border-gray-200 shadow-md lg:col-span-1">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Get Support</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div className="grid grid-cols-3 gap-2">
                      <Button 
                        onClick={() => { setSupportDialogType("implementation"); setSupportDialogOpen(true); }}
                        className="text-xs bg-pink-600 hover:bg-pink-700 text-white shadow-lg font-semibold rounded-md h-14 whitespace-normal leading-tight transition-all"
                        data-testid="button-request-implementation"
                      >
                        Request Implementation Support
                      </Button>
                      <Button 
                        onClick={() => {
                          setSelectedCrimsService({
                            id: "expert-review",
                            name: "Expert Review",
                            description: "Connect with a subject matter expert for specialised guidance on your IFS solution.",
                            agentSummary: "",
                            agentTokens: 0,
                            expertSummary: "An expert will conduct an in-depth review of your IFS environment, evaluate current usage patterns, and provide tailored recommendations to optimise your solution for your specific business needs.",
                          });
                          setExpertConfirmed(false);
                          setExpertInitiativeMode("choose");
                          setExpertSelectedInitiative("");
                          setExpertNewInitName("");
                          setExpertDialogOpen(true);
                        }}
                        className="text-xs bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg font-semibold rounded-md h-14 whitespace-normal leading-tight transition-all"
                        data-testid="button-request-expert"
                      >
                        Request Expert
                      </Button>
                      <Button 
                        onClick={() => {
                          setSelectedCrimsService({
                            id: "discovery-call",
                            name: "Discovery Call",
                            description: "Book a discovery session to explore new capabilities and opportunities.",
                            agentSummary: "",
                            agentTokens: 0,
                            expertSummary: "A structured discovery session with your account team to explore new IFS capabilities, modules, and technology opportunities aligned to your business goals and next-phase roadmap.",
                          });
                          setExpertConfirmed(false);
                          setExpertInitiativeMode("choose");
                          setExpertSelectedInitiative("");
                          setExpertNewInitName("");
                          setExpertDialogOpen(true);
                        }}
                        className="text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg font-semibold rounded-md h-14 whitespace-normal leading-tight transition-all"
                        data-testid="button-schedule-discovery"
                      >
                        Schedule a Discovery Call
                      </Button>
                    </div>
                    <div className="mt-3 space-y-2">
                      {[
                        { role: "Customer Success Manager", name: "Sarah Mitchell", email: "s.mitchell@company.com", initials: "SM" },
                        { role: "Service Delivery Manager", name: "James Carter", email: "j.carter@company.com", initials: "JC" },
                      ].map((person, idx) => (
                        <div key={idx} className="p-3 bg-gray-50 rounded-lg border border-gray-200 flex items-center gap-3" data-testid={`team-profile-${idx}`}>
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {person.initials}
                          </div>
                          <div className="min-w-0">
                            <p className="text-[10px] text-gray-500 uppercase tracking-wider">{person.role}</p>
                            <p className="text-xs font-semibold text-gray-900 truncate">{person.name}</p>
                            <a href={`mailto:${person.email}`} className="text-[10px] text-blue-600 hover:text-blue-300 transition-colors truncate block" data-testid={`email-${idx}`}>{person.email}</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Solution</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  <Card className="bg-card border border-gray-200 shadow-md">
                    <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Current Mode</h3>
                    </div>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700">Implementation</span>
                            <span className="text-xs font-semibold text-primary">40% Complete</span>
                          </div>
                          <div className="relative h-8 bg-background rounded-full overflow-hidden">
                            <div className="h-full w-[40%] bg-gradient-to-r from-primary to-blue-500 rounded-r-full shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]"></div>
                          </div>
                        </div>
                        <div className="pt-4 border-t border-gray-200">
                          <p className="text-xs font-semibold text-gray-700 uppercase mb-3">Current Phase</p>
                          <div className="space-y-2">
                            <div className="p-3 bg-primary/20 border border-primary/30 rounded">
                              <p className="text-sm font-medium text-primary">{activeStage}</p>
                            </div>
                            <div className="p-3 bg-gray-50 rounded text-gray-500 text-xs">
                              {implementationStages.indexOf(activeStage) < implementationStages.length - 1
                                ? `Next: ${implementationStages[implementationStages.indexOf(activeStage) + 1]}`
                                : "Final stage"}
                            </div>
                            <Button onClick={() => handleSectionChange('solutions')} className="w-full text-xs bg-pink-600 hover:bg-pink-700 text-white h-8 font-semibold rounded-md shadow-lg" data-testid="button-explore-best-practices">
                              Explore Best Practices
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border border-gray-200 shadow-md">
                    <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Feature Analysis</h3>
                    </div>
                    <CardContent className="p-4 space-y-2">
                      {featureAnalysisData.map((item, idx) => (
                        <Tooltip key={idx}>
                          <TooltipTrigger asChild>
                            <div className="flex items-center gap-2 cursor-default" data-testid={`overview-feature-${idx}`} role="img" aria-label={`${item.module}: ${item.usage}% adoption — ${item.status} usage`}>
                              <span className="text-[10px] text-gray-600 w-[100px] truncate shrink-0">{item.module}</span>
                              <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden" aria-hidden="true">
                                <div
                                  className={`h-full rounded-full ${
                                    item.status === "High" ? "bg-emerald-500" :
                                    item.status === "Medium" ? "bg-amber-500" : "bg-red-500"
                                  }`}
                                  style={{ width: `${item.usage}%` }}
                                />
                              </div>
                              <span className={`text-[9px] font-bold w-8 text-right ${
                                item.status === "High" ? "text-emerald-600" :
                                item.status === "Medium" ? "text-amber-600" : "text-red-500"
                              }`}>{item.usage}%</span>
                            </div>
                          </TooltipTrigger>
                          <TooltipContent side="left" className="max-w-[250px]">
                            <p className="font-semibold">{item.module}</p>
                            <p className="text-xs opacity-80">{item.detail}</p>
                          </TooltipContent>
                        </Tooltip>
                      ))}
                      <p className="text-[10px] text-gray-500 pt-1">3 high · 3 medium · 3 underutilised</p>
                      <Button
                        onClick={() => handleSectionChange('health')}
                        className="w-full mt-2 text-xs bg-pink-600 hover:bg-pink-700 text-white h-8 font-semibold rounded-md shadow-lg"
                        data-testid="button-view-feature-analysis"
                      >
                        View Full Analysis
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border border-gray-200 shadow-md">
                    <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Enablement & Training</h3>
                    </div>
                    <CardContent className="p-4 space-y-3">
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary/50 transition-colors">
                        <h4 className="font-semibold text-gray-900 text-xs mb-1">Onboarding</h4>
                        <p className="text-[10px] text-gray-500 mb-2">Initial training and setup</p>
                        <Button size="sm" className="w-full text-xs bg-pink-600 hover:bg-pink-700 h-8 px-3">Learn More</Button>
                      </div>
                      <div className="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary/50 transition-colors">
                        <h4 className="font-semibold text-gray-900 text-xs mb-1">Training Academy</h4>
                        <p className="text-[10px] text-gray-500 mb-2">Advanced courses available</p>
                        <Button size="sm" className="w-full text-xs bg-pink-600 hover:bg-pink-700 h-8 px-3">Learn More</Button>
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
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Critical KPI's</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Cost Savings", value: "$2.4M", trend: "+18%", trendUp: true },
                    { label: "Process Efficiency", value: "87%", trend: "+12%", trendUp: true },
                    { label: "Implementation Timeline", value: "On Track", trend: "-5%", trendUp: false },
                    { label: "ROI Achievement", value: "156%", trend: "+24%", trendUp: true },
                  ].map((kpi, idx) => (
                    <Card 
                      key={idx} 
                      className="bg-card border border-gray-200 shadow-md overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all cursor-pointer hover:border-blue-500/30 group"
                      onClick={() => setSelectedKpi(kpi.label)}
                      data-testid={`kpi-card-${idx}`}
                    >
                      <CardContent className="p-4">
                        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2 group-hover:text-blue-600 transition-colors">{kpi.label}</p>
                        <div className="flex items-baseline justify-between gap-2 mb-3">
                          <div className="text-2xl font-bold text-gray-900">{kpi.value}</div>
                          <span className={`text-xs font-semibold flex items-center gap-1 ${kpi.trendUp ? 'text-emerald-600' : 'text-amber-600'}`}>
                            {kpi.trendUp ? <ArrowUp className="w-3 h-3" aria-hidden="true" /> : <ArrowDown className="w-3 h-3" aria-hidden="true" />}
                            <span className="sr-only">{kpi.trendUp ? 'Increase' : 'Decrease'}:</span>
                            {kpi.trend}
                          </span>
                        </div>
                        <div className="h-1.5 bg-background rounded-full overflow-hidden">
                          <div className={`h-full w-3/4 rounded-full ${kpi.trendUp ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 'bg-gradient-to-r from-amber-500 to-amber-400'}`}></div>
                        </div>
                        <p className="text-[9px] text-gray-500 mt-2 group-hover:text-blue-600/60 transition-colors text-right">Click for trend →</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* ===== TRACKING SECTION ===== */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Tracking</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Business process KPIs specific to your industry and operations</p>
                  </div>
                  <Button
                    onClick={() => { setKpiWizardStep("industry"); setWizardIndustry(""); setWizardSubIndustry(""); setWizardSelectedKpis([]); setWizardInitiativeId(""); setExploreKpiOpen(true); }}
                    className="bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold h-9 px-4 shadow-md"
                    data-testid="button-explore-kpis"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1.5" />
                    Explore KPI's
                  </Button>
                </div>

                {trackedKpis.length === 0 ? (
                  <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 text-center bg-gray-50/50">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                      <TrendingUp className="w-6 h-6 text-primary" />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">No KPIs tracked yet</p>
                    <p className="text-xs text-gray-500 mb-4">Explore industry-specific KPIs to track against your business objectives</p>
                    <Button
                      onClick={() => { setKpiWizardStep("industry"); setWizardIndustry(""); setWizardSubIndustry(""); setWizardSelectedKpis([]); setWizardInitiativeId(""); setExploreKpiOpen(true); }}
                      className="bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold h-8 px-4"
                      data-testid="button-explore-kpis-empty"
                    >
                      Explore KPI's
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {trackedKpis.map((tk) => (
                      <Card key={tk.kpiId} className="bg-card border border-gray-200 shadow-sm hover:shadow-md transition-all group" data-testid={`tracked-kpi-${tk.kpiId}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-0.5 truncate">{tk.industryName}</p>
                              <p className="text-[10px] text-gray-500 truncate">{tk.subIndustryName}</p>
                            </div>
                            <button
                              onClick={() => setTrackedKpis(prev => prev.filter(t => t.kpiId !== tk.kpiId))}
                              aria-label={`Remove ${tk.kpi.name} KPI`}
                              className="w-7 h-7 rounded-md flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all opacity-0 group-hover:opacity-100 shrink-0 ml-2 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                              data-testid={`button-remove-kpi-${tk.kpiId}`}
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <p className="text-sm font-semibold text-gray-900 leading-snug mb-3">{tk.kpi.name}</p>
                          <div className="grid grid-cols-2 gap-2 mb-3">
                            <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                              <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">Current</p>
                              <input
                                type="text"
                                value={tk.value}
                                onChange={(e) => setTrackedKpis(prev => prev.map(t => t.kpiId === tk.kpiId ? { ...t, value: e.target.value } : t))}
                                placeholder="—"
                                className="w-full text-sm font-bold text-gray-900 bg-transparent border-none outline-none placeholder-gray-300"
                                data-testid={`input-kpi-value-${tk.kpiId}`}
                              />
                            </div>
                            <div className="bg-primary/5 rounded-lg p-2 border border-primary/15">
                              <p className="text-[10px] text-primary/70 uppercase tracking-wide mb-1">Target</p>
                              <input
                                type="text"
                                value={tk.target}
                                onChange={(e) => setTrackedKpis(prev => prev.map(t => t.kpiId === tk.kpiId ? { ...t, target: e.target.value } : t))}
                                placeholder="—"
                                className="w-full text-sm font-bold text-primary bg-transparent border-none outline-none placeholder-primary/20"
                                data-testid={`input-kpi-target-${tk.kpiId}`}
                              />
                            </div>
                          </div>
                          {tk.kpi.unit && (
                            <p className="text-[10px] text-gray-500">Unit: <span className="text-gray-600 font-medium">{tk.kpi.unit}</span></p>
                          )}
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1.5 flex items-center gap-1">
                              <Layers className="w-3 h-3" /> Initiative
                            </p>
                            <select
                              value={tk.initiativeId ?? ""}
                              onChange={(e) => {
                                const init = initiatives.find(i => String(i.id) === e.target.value);
                                setTrackedKpis(prev => prev.map(t => t.kpiId === tk.kpiId
                                  ? { ...t, initiativeId: e.target.value || undefined, initiativeName: init?.name || undefined }
                                  : t));
                              }}
                              className="w-full text-xs text-gray-700 bg-gray-50 border border-gray-200 rounded-md px-2 py-1.5 focus:outline-none focus:border-primary/50 transition-all"
                              data-testid={`select-kpi-initiative-${tk.kpiId}`}
                            >
                              <option value="">— Not linked —</option>
                              {initiatives.map((init) => (
                                <option key={init.id} value={String(init.id)}>{init.name}</option>
                              ))}
                            </select>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Roadmap & Initiatives</h3>
                <Card className="bg-card border border-gray-200 shadow-sm overflow-hidden">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)] flex items-center justify-between">
                    <h4 className="text-sm font-semibold text-white tracking-wide">Timeline View</h4>
                    <Button
                      onClick={() => setNewInitiativeOpen(true)}
                      className="h-7 text-xs bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-semibold px-4 shadow-lg"
                      data-testid="button-new-initiative"
                    >
                      New Initiative
                    </Button>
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
                              <p className="text-xs font-bold text-gray-700 text-center">{quarter.label}</p>
                              <p className="text-[10px] text-gray-500 text-center">{quarter.dates}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="relative">
                        <div className="absolute inset-0 flex pointer-events-none">
                          <div className="w-48 shrink-0"></div>
                          <div className="flex-1 flex gap-1">
                            {[...Array(4)].map((_, idx) => (
                              <div key={idx} className="flex-1 border-r border-gray-100 last:border-r-0"></div>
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
                                  <p className="text-sm font-semibold text-gray-900 truncate">{initiative.name}</p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                                      initiative.status === 'Completed' ? 'bg-emerald-500/30 text-emerald-300' :
                                      initiative.status === 'In Progress' ? 'bg-primary/30 text-primary' :
                                      'bg-amber-500/30 text-amber-300'
                                    }`}>
                                      {initiative.status}
                                    </span>
                                    <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
                                      {initiative.size}
                                    </span>
                                  </div>
                                </div>

                                <div className="flex-1 relative h-10 bg-background/30 rounded-lg border border-gray-200 overflow-hidden">
                                  <div 
                                    onClick={() => setInitiativePanelId(initiative.id)}
                                    className={`absolute top-1 bottom-1 ${statusColor} rounded-md border border-gray-300 shadow-lg hover:shadow-xl hover:brightness-110 transition-all cursor-pointer group`}
                                    style={{
                                      width: `calc(${barWidth}% - 8px)`,
                                      left: `calc(${barLeft}% + 4px)`,
                                      minWidth: '40px'
                                    }}
                                  >
                                    <div className="h-full flex items-center justify-center text-[10px] font-bold text-white truncate px-1 gap-1">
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

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <Card className="bg-card border border-gray-200 shadow-md">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Your Business</h3>
                  </div>
                  <CardContent className="p-4">
                    <p className="text-xs text-gray-500 mb-4">Access customer-specific information and key decision context.</p>
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { label: "Company Context", description: "Industry overview, strategic priorities, and organisational structure", icon: Building2, color: "from-blue-500 to-cyan-500" },
                        { label: "Solution Overview", description: "Current solution landscape, deployed modules, and integration map", icon: Layers, color: "from-purple-500 to-violet-500" },
                        { label: "Recommendations & Decisions", description: "Tracked recommendations, approval history, and pending actions", icon: ClipboardCheck, color: "from-emerald-500 to-green-500" },
                        { label: "Engagement", description: "Key contacts, decision-makers, and engagement history", icon: UserCircle, color: "from-amber-500 to-orange-500" },
                      ].map((item, idx) => {
                        const slugMap: Record<string, string> = {
                          "Company Context": "company-context",
                          "Solution Overview": "solution-overview",
                          "Recommendations & Decisions": "recommendations-decisions",
                          "Engagement": "stakeholders",
                        };
                        return (
                        <button
                          key={idx}
                          onClick={() => navigate(`/business/${slugMap[item.label]}`)}
                          className="flex items-center gap-4 p-4 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/40 hover:bg-primary/5 transition-all text-left group"
                          data-testid={`button-business-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                        >
                          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg shrink-0`}>
                            <item.icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.label}</p>
                            <p className="text-[10px] text-gray-500 leading-relaxed mt-0.5">{item.description}</p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-gray-200 group-hover:text-primary/60 transition-colors shrink-0" />
                        </button>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-r from-primary/20 to-violet-800/20 backdrop-blur-sm border border-primary/30 shadow-lg">
                  <CardContent className="p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">What business challenge are you facing?</p>
                    <textarea
                      placeholder="e.g., I need to reduce the cost of my factory operations in Eastern Europe. Identify opportunities for me to look at..."
                      value={challengeText}
                      onChange={(e) => setChallengeText(e.target.value)}
                      className="w-full px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all resize-none"
                      rows={3}
                      data-testid="textarea-value-question"
                    />
                    <div className="flex gap-3 mt-3 items-center">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            onClick={() => { setChallengeThinking(true); setChallengeAnalysisOpen(true); setTimeout(() => setChallengeThinking(false), 5000); }}
                            className="h-9 text-sm bg-pink-600 hover:bg-pink-700 text-white font-semibold px-6 shadow-lg"
                            data-testid="button-analyze-challenge"
                          >
                            Analyze
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="max-w-[250px]">
                          <p className="text-xs">Run a multi-domain analysis of your business challenge across operations, finance, technology, and more.</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Opportunities Identified</p>
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-emerald-500/20 text-center">
                          <p className="text-lg font-bold text-emerald-600">3</p>
                          <p className="text-[10px] text-gray-500">Cost Savings</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-amber-500/20 text-center">
                          <p className="text-lg font-bold text-amber-600">2</p>
                          <p className="text-[10px] text-gray-500">Efficiency Gaps</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-blue-500/20 text-center">
                          <p className="text-lg font-bold text-blue-600">{kpiMetrics.find(k => k.label === 'Adoption Rate')?.value || '72%'}</p>
                          <p className="text-[10px] text-gray-500">Adoption</p>
                        </div>
                      </div>
                      <Button
                        onClick={() => setExploreOpportunitiesOpen(true)}
                        className="w-full h-9 text-xs bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold shadow-lg"
                        data-testid="button-explore-opportunities"
                      >
                        Explore Opportunities
                      </Button>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            onClick={() => setSixBoxOpen(true)}
                            className="w-full h-9 text-xs bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white font-semibold shadow-lg mt-2"
                            data-testid="button-run-six-box"
                          >
                            Run Six Box
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent side="bottom" className="max-w-[250px]">
                          <p className="text-xs">Assess your solution across six strategic dimensions: Business Initiatives, As-Is Landscape, Target Landscape, Business Case, Obstacles, and Enablers.</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* ========== YOUR SOLUTION SECTION ========== */}
          {activeSection === 'solutions' && (
            <div className="space-y-6">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-card shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 shrink-0">
                <Layers className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Instance</span>
              </div>
              <div className="relative flex-1">
                <select
                  value={selectedInstance}
                  onChange={(e) => setSelectedInstance(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm font-semibold text-gray-900 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all cursor-pointer"
                  data-testid="select-solution-instance"
                >
                  {solutionInstances.map((inst) => (
                    <option key={inst.id} value={inst.id} className="bg-white text-gray-900">
                      {inst.name} ({inst.version}) — {inst.env}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border border-gray-200 shadow-md h-full">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Recommendations Tracker</h3>
                </div>
                <CardContent className="p-4 space-y-4">
                  <input
                    type="text"
                    placeholder="Search recommendations..."
                    value={recommendationSearch}
                    onChange={(e) => setRecommendationSearch(e.target.value)}
                    className="w-full px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all"
                    data-testid="input-recommendation-search"
                  />
                  <div>
                    {selectedRecommendation ? (
                      <RecommendationDetailView
                        rec={selectedRecommendation}
                        detail={recommendationDetails[selectedRecommendation.title]}
                        decision={recDecision[selectedRecommendation.title]}
                        onBack={() => setSelectedRecommendation(null)}
                        onDecision={(d: "Accepted" | "Revised" | "Rejected") => {
                          setRecDecision({ ...recDecision, [selectedRecommendation.title]: d });
                          const statusMap = { Accepted: "Accepted", Revised: "In review", Rejected: "Rejected" } as const;
                          updateRecommendationMutation.mutate({ id: selectedRecommendation.id, data: { status: statusMap[d] } });
                          setSelectedRecommendation({ ...selectedRecommendation, status: statusMap[d] });
                          if (d === "Revised") toast({ title: "Revision requested", description: "Your CSM will be notified to discuss revisions to this recommendation." });
                        }}
                        onNextSteps={() => { setImplementRec(selectedRecommendation.title); setNextStepsPath("choose"); setImplementOpen(true); }}
                      />
                  ) : (
                    <div className="space-y-3 max-h-[600px] overflow-y-auto">
                      {filteredRecommendations.map((rec) => (
                        <div
                          key={rec.id}
                          className="p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/50 transition-all flex items-center justify-between gap-3"
                          data-testid={`card-recommendation-tracker-${rec.id}`}
                        >
                          <button
                            onClick={() => setSelectedRecommendation(rec)}
                            className="flex-1 text-left"
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <p className="text-sm font-semibold text-gray-900">{rec.title}</p>
                                <div className="flex items-center gap-3 mt-1 flex-wrap">
                                  <p className="text-xs text-gray-500">{rec.stage}</p>
                                  {rec.targetDate && <p className="text-xs text-gray-500">Target: <span className="text-gray-500">{rec.targetDate}</span></p>}
                                  {rec.completedDate && <p className="text-xs text-gray-500">Completed: <span className="text-emerald-600">{rec.completedDate}</span></p>}
                                </div>
                              </div>
                              <div className={`px-2 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap ml-2 ${
                                rec.status === 'Accepted' ? 'bg-emerald-500/20 text-emerald-700' :
                                rec.status === 'In review' ? 'bg-amber-500/20 text-amber-700' :
                                rec.status === 'Requested' ? 'bg-blue-500/20 text-blue-700' :
                                'bg-red-500/20 text-red-700'
                              }`}>
                                {rec.status}
                              </div>
                            </div>
                            <p className="text-[10px] text-primary hover:text-primary/80 transition-colors">View Details →</p>
                          </button>
                          <div className="flex items-center gap-2 shrink-0">
                            {(rec.stage === "Completed" || rec.stage === "Complete") && (
                              <button
                                onClick={(e) => { e.stopPropagation(); setImplementRec(rec.title); setNextStepsPath("choose"); setImplementOpen(true); }}
                                className="px-3 py-2 bg-pink-600 hover:bg-pink-700 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap shadow-lg"
                                data-testid={`button-next-steps-${rec.id}`}
                              >
                                Next Steps
                              </button>
                            )}
                            <button
                              onClick={(e) => { e.stopPropagation(); setDeleteRecId(rec.id); }}
                              className="p-2 rounded-lg text-gray-500 hover:text-red-500 hover:bg-red-500/10 transition-all"
                              data-testid={`button-delete-rec-${rec.id}`}
                              title="Remove recommendation"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border border-gray-200 shadow-md h-full">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Implementation Progress</h3>
                </div>
                <CardContent className="p-4">
                  {implementationItems.length === 0 ? (
                    <div className="text-center py-10">
                      <Settings className="w-8 h-8 text-gray-200 mx-auto mb-3" />
                      <p className="text-sm text-gray-500">No implementations in progress</p>
                      <p className="text-xs text-gray-500 mt-1">Submit a recommendation through Next Steps to begin tracking</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[600px] overflow-y-auto">
                      {implementationItems.map((item, idx) => {
                        const stageIdx = implementationStageOrder.indexOf(item.stage);
                        const stageProgress = item.stage === "Requested" ? 1 : Math.round(((stageIdx + 1) / implementationStageOrder.length) * 100);
                        return (
                          <div key={idx} className="p-3 rounded-lg bg-gray-50 border border-gray-200" data-testid={`card-implementation-${idx}`}>
                            <div className="flex items-start justify-between mb-2 gap-2">
                              <p className="text-sm font-semibold text-gray-900 flex-1 leading-tight">{item.recTitle}</p>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap ${
                                  item.route === "Success" ? "bg-blue-500/20 text-blue-700" : "bg-violet-500/20 text-violet-400"
                                }`}>{item.route}</span>
                                <button
                                  onClick={() => setDeleteImplIdx(idx)}
                                  className="p-1.5 rounded-lg text-gray-500 hover:text-red-500 hover:bg-red-500/10 transition-all"
                                  data-testid={`button-delete-impl-${idx}`}
                                  title="Remove from progress"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-2 text-xs">
                              <div>
                                <span className="text-gray-500">Business Owner</span>
                                <p className="text-gray-700 font-medium">{item.businessOwner}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">IFS Owner</span>
                                <p className="text-gray-700 font-medium">{item.ifsOwner}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Stage</span>
                                <p className={`font-semibold ${
                                  item.stage === "Complete" ? "text-emerald-600" :
                                  item.stage === "Go-Live" ? "text-blue-600" :
                                  item.stage === "Requested" ? "text-gray-500" :
                                  "text-amber-600"
                                }`}>{item.stage}</p>
                              </div>
                              <div>
                                <span className="text-gray-500">Est. Completion</span>
                                <p className="text-gray-700 font-medium">{item.estimatedCompletion}</p>
                              </div>
                            </div>
                            <div className="mt-2.5">
                              <div className="flex justify-between items-center mb-1">
                                <span className="text-[10px] text-gray-500">Progress</span>
                                <span className="text-[10px] text-primary font-semibold">{stageProgress}%</span>
                              </div>
                              <div className="h-1.5 bg-background rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full transition-all" style={{ width: `${stageProgress}%` }} />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border border-gray-200 shadow-md">
              <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <h3 className="text-sm font-semibold text-white tracking-wide">Current Mode</h3>
              </div>
              <CardContent className="p-6">
                <div className="space-y-3 mb-6">
                  <div className="flex gap-3">
                    {["Implementation", "Upgrade", "Optimisation", "Evergreen"].map((mode) => (
                      <button
                        key={mode}
                        onClick={() => { setCurrentMode(mode); if (mode !== "Implementation") setIfsCloudOpen(false); }}
                        className={`flex-1 px-4 py-2.5 rounded-lg font-semibold text-sm transition-all ${
                          currentMode === mode
                            ? 'bg-primary text-white shadow-lg'
                            : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-gray-300'
                        }`}
                        data-testid={`button-mode-${mode.toLowerCase()}`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => { if (currentMode === "Implementation") setIfsCloudOpen(o => !o); }}
                      className={`px-3 py-2 rounded-lg font-semibold text-xs border transition-all flex items-center gap-1.5 ${
                        ifsCloudOpen && currentMode === "Implementation"
                          ? "bg-primary/20 border-primary/50 text-white"
                          : "bg-gray-50 text-gray-600 border-gray-200 hover:border-primary/40 hover:bg-primary/10 hover:text-gray-900"
                      } ${currentMode === "Implementation" ? "cursor-pointer" : ""}`}
                      data-testid="button-addon-ifscloud"
                    >
                      IFS Cloud
                      {currentMode === "Implementation" && (
                        <ChevronRight className={`w-3 h-3 transition-transform ${ifsCloudOpen ? "rotate-90" : ""}`} />
                      )}
                    </button>
                    {["Digital Worker", "IFS.ai", "Copperleaf", "Ultimo", "Assyst"].map((addon) => (
                      <button
                        key={addon}
                        className="px-3 py-2 rounded-lg font-semibold text-xs bg-gray-50 text-gray-600 border border-gray-200 hover:border-primary/40 hover:bg-primary/10 hover:text-gray-900 transition-all"
                        data-testid={`button-addon-${addon.toLowerCase().replace(/\./g, '')}`}
                      >
                        {addon}
                      </button>
                    ))}
                  </div>
                  {ifsCloudOpen && currentMode === "Implementation" && (
                    <div className="rounded-xl border border-primary/20 bg-gray-100 overflow-hidden">
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider px-4 pt-3 pb-2">IFS Cloud Products</p>
                      <div className="divide-y divide-white/5">
                        {solutionInstances.map((inst) => (
                          <button
                            key={inst.id}
                            onClick={() => setSelectedInstance(inst.id)}
                            className={`w-full flex items-center justify-between px-4 py-2.5 text-left transition-all hover:bg-primary/10 group ${selectedInstance === inst.id ? "bg-primary/15" : ""}`}
                            data-testid={`button-ifscloud-${inst.id}`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${selectedInstance === inst.id ? "bg-primary" : "bg-white/20 group-hover:bg-primary/60"}`} />
                              <div>
                                <p className={`text-xs font-semibold transition-colors ${selectedInstance === inst.id ? "text-white" : "text-gray-600 group-hover:text-gray-900"}`}>{inst.name}</p>
                                <p className="text-[10px] text-gray-500">{inst.version}</p>
                              </div>
                            </div>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              inst.env === "Production" ? "bg-emerald-500/20 text-emerald-700" :
                              inst.env === "Rollout" ? "bg-amber-500/20 text-amber-700" :
                              "bg-blue-500/20 text-blue-700"
                            }`}>{inst.env}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700">Progress</span>
                      <span className="text-xs font-semibold text-primary">{instanceProgressData[selectedInstance]?.progress || 40}% Complete</span>
                    </div>
                    <div className="relative h-8 bg-background rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-r-full shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]" style={{ width: `${instanceProgressData[selectedInstance]?.progress || 40}%` }}></div>
                    </div>
                  </div>

                  {currentMode === "Implementation" && (
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-xs font-semibold text-gray-700 uppercase mb-3">Stage</p>
                      <div className="relative">
                        <select
                          value={activeStage}
                          onChange={(e) => { setActiveStage(e.target.value); setSelectedActivity(null); }}
                          className="w-full appearance-none px-4 py-3 bg-gray-100 border border-gray-300 rounded-lg text-sm font-medium text-gray-900 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all cursor-pointer"
                          data-testid="select-implementation-stage"
                        >
                          {implementationStages.map((stage) => (
                            <option key={stage} value={stage} className="bg-white text-gray-900">{stage}</option>
                          ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                      </div>
                    </div>
                  )}

                  {currentMode === "Implementation" && activeStage === "Confirm Prototype" && (
                    <div className="pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-semibold text-gray-700 uppercase">Ongoing Activities</p>
                        <button className="px-3 py-1.5 bg-primary/20 hover:bg-primary/30 text-primary font-semibold text-[10px] rounded-lg border border-primary/30 transition-colors whitespace-nowrap" data-testid="button-explore-best-practices">
                          Explore Best Practices
                        </button>
                      </div>
                      <div className="space-y-2">
                        {ongoingActivities.map((activity) => (
                          <button
                            key={activity}
                            onClick={() => setSelectedActivity(selectedActivity === activity ? null : activity)}
                            className={`w-full text-left p-3 rounded-lg transition-all ${
                              selectedActivity === activity
                                ? 'bg-primary/30 border border-primary/60'
                                : 'bg-gray-50 border border-gray-200 hover:border-primary/30'
                            }`}
                            data-testid={`button-activity-${activity.toLowerCase().replace(' ', '-')}`}
                          >
                            <p className="text-sm font-medium text-gray-900">{activity}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {selectedActivity === "Specify Interfaces & Modifications (Identify CRIMs)" && (
              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Activators & Agents</h3>
                </div>
                <CardContent className="p-4 space-y-3">
                  {crimsServices.map((service) => (
                    <div key={service.id} className="p-4 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/30 transition-colors">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 mb-1">{service.name}</p>
                          <p className="text-xs text-gray-500">{service.description}</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button
                            onClick={() => { setSelectedCrimsService(service); setAgentDialogOpen(true); }}
                            className="px-3 py-1.5 bg-pink-600 hover:bg-pink-700 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap"
                            data-testid={`button-launch-agent-${service.id}`}
                          >
                            Launch Agent
                          </button>
                          <button
                            onClick={() => { setSelectedCrimsService(service); setExpertInitiativeMode("choose"); setExpertConfirmed(false); setExpertNewInitName(""); setExpertSelectedInitiative(""); setExpertDialogOpen(true); }}
                            className="px-3 py-1.5 bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-xs rounded-lg border border-gray-200 transition-colors whitespace-nowrap"
                            data-testid={`button-request-expert-${service.id}`}
                          >
                            Request Expert
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {selectedActivity && selectedActivity !== "Specify Interfaces & Modifications (Identify CRIMs)" && (
              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Activators & Agents</h3>
                </div>
                <CardContent className="p-4">
                  <div className="text-center py-6">
                    <Settings className="w-8 h-8 text-gray-200 mx-auto mb-3" />
                    <p className="text-sm text-gray-500">Services for this activity coming soon</p>
                  </div>
                </CardContent>
              </Card>
            )}

            </div>
          )}

          {/* ========== SOLUTION HEALTH SECTION ========== */}
          {activeSection === 'health' && (
            <div className="space-y-6">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-card shadow-sm border border-gray-200">
              <div className="flex items-center gap-2 shrink-0">
                <Layers className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Instance</span>
              </div>
              <div className="relative flex-1">
                <select
                  value={selectedInstance}
                  onChange={(e) => setSelectedInstance(e.target.value)}
                  className="w-full appearance-none px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm font-semibold text-gray-900 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all cursor-pointer"
                  data-testid="select-health-instance"
                >
                  {solutionInstances.map((inst) => (
                    <option key={inst.id} value={inst.id} className="bg-white text-gray-900">
                      {inst.name} ({inst.version}) — {inst.env}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Adoption Heatmap</h3>
                </div>
                  <CardContent className="p-6">
                    <p className="text-xs text-gray-500 mb-4">Adoption rates by business unit and location — darker cells indicate higher adoption.</p>
                    {(() => {
                      const heatData = instanceHeatmapData[selectedInstance] || instanceHeatmapData["ifs-cloud-erp"];
                      const locations = heatData.locations;
                      const units = heatData.units;
                      const getColor = (v: number) => {
                        if (v >= 90) return "bg-emerald-500";
                        if (v >= 80) return "bg-emerald-500/70";
                        if (v >= 70) return "bg-amber-500/80";
                        if (v >= 60) return "bg-amber-500/50";
                        if (v >= 50) return "bg-orange-500/60";
                        return "bg-red-500/60";
                      };
                      const getTextColor = (v: number) => {
                        if (v >= 80) return "text-white";
                        if (v >= 60) return "text-white/90";
                        return "text-gray-700";
                      };
                      return (
                        <div className="overflow-x-auto">
                          <div className="min-w-[500px]">
                            <div className="grid gap-[3px]" style={{ gridTemplateColumns: `140px repeat(${locations.length}, 1fr)` }}>
                              <div />
                              {locations.map((loc) => (
                                <div key={loc} className="text-center py-2 px-1">
                                  <p className="text-[10px] font-bold text-gray-600 uppercase tracking-wider">{loc}</p>
                                </div>
                              ))}

                              {units.map((unit) => (
                                <div key={unit.name} className="contents">
                                  <div className="flex items-center pr-2">
                                    <p className="text-xs font-semibold text-gray-700 truncate">{unit.name}</p>
                                  </div>
                                  {unit.data.map((val, ci) => (
                                    <Tooltip key={ci}>
                                      <TooltipTrigger asChild>
                                        <div
                                          role="cell"
                                          aria-label={`${unit.name}, ${locations[ci]}: ${val}% adoption — ${val >= 80 ? 'On track' : val >= 60 ? 'Needs attention' : 'Requires intervention'}`}
                                          className={`${getColor(val)} rounded-md flex items-center justify-center py-3 cursor-pointer hover:ring-2 hover:ring-white/40 transition-all relative group`}
                                          data-testid={`heatmap-${unit.name.toLowerCase().replace(/\s+/g, '-')}-${locations[ci].toLowerCase().replace(/\s+/g, '-')}`}
                                        >
                                          <span className={`text-sm font-bold ${getTextColor(val)}`} aria-hidden="true">{val}%</span>
                                        </div>
                                      </TooltipTrigger>
                                      <TooltipContent side="top" className="bg-gray-900 border-gray-700 text-white px-3 py-2">
                                        <p className="text-xs font-semibold">{unit.name} — {locations[ci]}</p>
                                        <p className="text-[10px] text-gray-500 mt-0.5">{val}% adoption · {Math.round(val * unit.data.reduce((a, b) => a + b, 0) / 500)} active users</p>
                                        <p className="text-[10px] text-gray-500 mt-0.5">{val >= 80 ? "On track" : val >= 60 ? "Needs attention" : "Requires intervention"}</p>
                                      </TooltipContent>
                                    </Tooltip>
                                  ))}
                                </div>
                              ))}
                            </div>

                            <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-200">
                              <div className="flex items-center gap-1">
                                <span className="text-[10px] text-gray-500 mr-1">Low</span>
                                <div className="w-6 h-3 rounded-sm bg-red-500/60" />
                                <div className="w-6 h-3 rounded-sm bg-orange-500/60" />
                                <div className="w-6 h-3 rounded-sm bg-amber-500/50" />
                                <div className="w-6 h-3 rounded-sm bg-amber-500/80" />
                                <div className="w-6 h-3 rounded-sm bg-emerald-500/70" />
                                <div className="w-6 h-3 rounded-sm bg-emerald-500" />
                                <span className="text-[10px] text-gray-500 ml-1">High</span>
                              </div>
                              <div className="flex items-center gap-3 text-[10px] text-gray-500">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> 80%+</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> 60–79%</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500/60 inline-block" /> &lt;60%</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>

              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Feature Analysis</h3>
                </div>
                <CardContent className="p-6">
                  {(() => {
                    const sorted = [...(instanceFeatureData[selectedInstance] || featureAnalysisData)].sort((a, b) => a.usage - b.usage);
                    const visible = showAllFeatures ? sorted : sorted.slice(0, 5);
                    const hidden = sorted.length - 5;
                    return (
                      <>
                        <p className="text-xs text-gray-500 mb-4">
                          {showAllFeatures ? "All modules — least to most adopted." : "Bottom 5 least-adopted modules. Click a module for details."}
                        </p>
                        <div className="space-y-2">
                          {visible.map((item, idx) => (
                            <button
                              key={idx}
                              onClick={() => setSelectedFeature(item)}
                              aria-label={`${item.module}: ${item.usage}% adoption, ${item.users} users — ${item.status} usage. Click for details.`}
                              className="w-full text-left p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1"
                              data-testid={`feature-module-${idx}`}
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <h4 className="text-xs font-semibold text-gray-900 group-hover:text-primary transition-colors">{item.module}</h4>
                                <div className="flex items-center gap-2">
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                    item.status === "High" ? "bg-emerald-500/20 text-emerald-700" :
                                    item.status === "Medium" ? "bg-amber-500/20 text-amber-700" :
                                    "bg-red-500/20 text-red-700"
                                  }`}>{item.status}</span>
                                  <ChevronRight className="w-3.5 h-3.5 text-gray-200 group-hover:text-primary/60 transition-colors" />
                                </div>
                              </div>
                              <div className="mb-1.5">
                                <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                                  <span>{item.usage}%</span>
                                  <span>{item.users} users</span>
                                </div>
                                <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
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
                              <p className="text-[10px] text-gray-500 leading-relaxed">{item.detail}</p>
                            </button>
                          ))}
                        </div>
                        {hidden > 0 && (
                          <button
                            onClick={() => setShowAllFeatures(v => !v)}
                            className="mt-3 w-full flex items-center justify-center gap-1.5 py-2 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 transition-colors text-xs text-gray-500 hover:text-gray-700"
                            data-testid="button-toggle-all-features"
                          >
                            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showAllFeatures ? "rotate-180" : ""}`} />
                            {showAllFeatures ? "Show fewer" : `Show ${hidden} more module${hidden !== 1 ? "s" : ""}`}
                          </button>
                        )}
                      </>
                    );
                  })()}
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Explore Our Products</h3>
                </div>
                <CardContent className="p-4">
                  <p className="text-xs text-gray-500 mb-3">The full IFS product portfolio — products with a match score are recommended for your profile.</p>
                  <div className="overflow-y-auto max-h-[520px] pr-1 space-y-2">
                    {([
                      { name: "IFS Cloud", category: "Core ERP", icon: Database, iconBg: "bg-violet-600", description: "Unified enterprise platform covering finance, project management, supply chain, HR, and operations.", match: null },
                      { name: "Field Service Management", category: "Service", icon: Settings, iconBg: "bg-blue-600", description: "End-to-end field operations with AI scheduling, dispatch, and mobile workforce enablement.", match: "96%" },
                      { name: "Enterprise Asset Management", category: "Assets", icon: Shield, iconBg: "bg-teal-600", description: "Full lifecycle asset management with work orders, maintenance planning, and predictive analytics.", match: null },
                      { name: "Manufacturing", category: "Operations", icon: Workflow, iconBg: "bg-orange-600", description: "Discrete, process, and mixed-mode manufacturing with MES, quality management, and production planning.", match: null },
                      { name: "Human Capital Management", category: "HR", icon: Users, iconBg: "bg-pink-600", description: "Workforce planning, payroll, talent acquisition, and skills-based resource management.", match: null },
                      { name: "Supply Chain Management", category: "SCM", icon: Building2, iconBg: "bg-indigo-600", description: "Demand planning, procurement optimisation, supplier collaboration, and logistics management.", match: null },
                      { name: "Customer Engagement", category: "CX", icon: Bot, iconBg: "bg-cyan-600", description: "AI-assisted customer service, case management, warranty, and contract lifecycle management.", match: null },
                      { name: "Planning & Scheduling", category: "PSO", icon: Target, iconBg: "bg-red-600", description: "Constraint-based finite capacity scheduling for complex manufacturing and service operations.", match: null },
                      { name: "Nexus Black", category: "Analytics", icon: Sparkles, iconBg: "bg-gray-900", description: "Enterprise intelligence platform with predictive insights, embedded analytics, and strategic planning.", match: "93%" },
                      { name: "Copperleaf", category: "Investment Planning", icon: TrendingUp, iconBg: "bg-amber-600", description: "Asset investment planning and decision analytics for capital-intensive regulated industries.", match: "87%" },
                      { name: "Agentic Worker", category: "AI", icon: Brain, iconBg: "bg-violet-700", description: "Autonomous AI agents that handle complex workflows and decision-making across IFS modules.", match: "91%" },
                      { name: "Connected Worker", category: "Workforce", icon: Layers, iconBg: "bg-emerald-600", description: "Real-time collaboration and IoT connectivity for frontline and field teams.", match: "89%" },
                      { name: "Embedded AI", category: "AI", icon: Lightbulb, iconBg: "bg-yellow-600", description: "Native AI capabilities embedded directly into IFS Cloud workflows and user interfaces.", match: "94%" },
                      { name: "Softeon", category: "WMS", icon: ClipboardCheck, iconBg: "bg-blue-800", description: "Warehouse management and fulfilment optimisation with advanced 3PL and logistics capabilities.", match: "85%" },
                    ] as { name: string; category: string; icon: React.ElementType; iconBg: string; description: string; match: string | null }[]).map((product, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setSelectedProduct(product.name); setSelectedUseCases([]); setInquiryType("info"); setInquiryMessage(""); setProductInquiryOpen(true); }}
                        className="w-full flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all text-left cursor-pointer group"
                        data-testid={`product-card-all-${idx}`}
                      >
                        <div className={`w-9 h-9 rounded-lg ${product.iconBg} flex items-center justify-center shrink-0`}>
                          <product.icon className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <p className="text-xs font-semibold text-gray-900 group-hover:text-primary transition-colors truncate">{product.name}</p>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">{product.category}</span>
                              {product.match && <span className="text-[10px] font-bold text-blue-600">{product.match}</span>}
                            </div>
                          </div>
                          <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">{product.description}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Upcoming Releases</h3>
                </div>
                <CardContent className="p-4">
                  <p className="text-xs text-gray-500 mb-4">Next-quarter IFS releases most relevant to your solution and business profile.</p>
                  <div className="space-y-3">
                    {upcomingReleases.map((release, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                        <div className="flex items-center gap-2 flex-wrap mb-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${release.tagColor}`}>{release.tag}</span>
                          <span className="text-[10px] text-gray-500">{release.version} · {release.due}</span>
                        </div>
                        <p className="text-xs font-semibold text-gray-900 mb-1">{release.title}</p>
                        <p className="text-[10px] text-gray-500 leading-relaxed mb-2">{release.description}</p>
                        <div className="flex items-center gap-1.5 mb-2.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          <p className="text-[10px] text-primary font-medium">{release.relevance}</p>
                        </div>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedReleaseDetail(release)}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-[10px] font-semibold border border-gray-200 transition-colors"
                            data-testid={`button-release-learn-${idx}`}
                          >
                            Find out more
                          </button>
                          <button
                            onClick={() => setSelectedReleaseExpert(release)}
                            className="flex-1 px-2.5 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white text-[10px] font-semibold transition-colors"
                            data-testid={`button-release-expert-${idx}`}
                          >
                            Schedule expert session
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            </div>
          )}

          {/* ========== INTELLIGENCE SECTION ========== */}
          {activeSection === 'intelligence' && (
            <div className="space-y-6">

              {/* ── Three top panels ── */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

                {/* 1. Ask Intelligence */}
                <Card className="bg-card border border-gray-200 shadow-md flex flex-col">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 rounded-t-lg flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <Sparkles className="w-4 h-4 text-white" />
                    <h3 className="text-sm font-semibold text-white tracking-wide">Ask Intelligence</h3>
                  </div>
                  <CardContent className="p-4 flex flex-col flex-1">
                    <p className="text-xs text-gray-500 mb-3">Powered by AI — ask anything about your solution, data, or business challenges.</p>

                    {intelligenceMessages.length > 0 && (
                      <div className="mb-3 max-h-[220px] overflow-y-auto space-y-2.5 pr-1" aria-live="polite" aria-relevant="additions" aria-label="Conversation thread" aria-busy={intelligenceLoading}>
                        {intelligenceMessages.map((msg, idx) => (
                          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] px-3 py-2.5 rounded-xl text-xs leading-relaxed ${
                              msg.role === 'user'
                                ? 'bg-primary/10 border border-primary/30 text-primary rounded-br-sm'
                                : 'bg-gray-100 border border-gray-200 text-gray-700 rounded-bl-sm'
                            }`}>
                              {msg.role === 'assistant' && (
                                <div className="flex items-center gap-1 mb-1">
                                  <Bot className="w-3 h-3 text-blue-600" />
                                  <span className="text-[9px] font-semibold text-blue-600 uppercase tracking-wider">Intelligence</span>
                                </div>
                              )}
                              <p>{msg.content}</p>
                            </div>
                          </div>
                        ))}
                        {intelligenceLoading && (
                          <div className="flex justify-start">
                            <div className="px-3 py-2.5 rounded-xl rounded-bl-sm bg-gray-100 border border-gray-200 flex items-center gap-2">
                              <Loader2 className="w-3 h-3 text-blue-600 animate-spin" />
                              <span className="text-xs text-gray-500">Thinking…</span>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {intelligenceMessages.length === 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {["Top risks right now?", "How to improve adoption?", "Summarise implementation", "Underutilised modules?"].map((s, i) => (
                          <button key={i} onClick={() => setIntelligenceQuery(s)}
                            className="px-2.5 py-1 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/40 hover:bg-primary/10 text-[10px] text-gray-500 hover:text-gray-900 transition-all"
                            data-testid={`button-intelligence-suggestion-${i}`}>{s}</button>
                        ))}
                      </div>
                    )}

                    <div className="relative mt-auto">
                      <label htmlFor="intelligence-query-input" className="sr-only">Ask IFS Intelligence a question</label>
                      <textarea
                        id="intelligence-query-input"
                        placeholder="Ask anything about your IFS environment…"
                        value={intelligenceQuery}
                        onChange={(e) => setIntelligenceQuery(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey && intelligenceQuery.trim()) {
                            e.preventDefault();
                            const query = intelligenceQuery.trim();
                            setIntelligenceMessages(prev => [...prev, { role: 'user', content: query }]);
                            setIntelligenceQuery("");
                            setIntelligenceLoading(true);
                            setTimeout(() => {
                              setIntelligenceMessages(prev => [...prev, { role: 'assistant', content: `Based on your data and current solution configuration, here's what I found regarding "${query}":\n\nYour implementation is progressing well with a Health Score of ${kpiMetrics.find(k => k.label === 'Health Score')?.value || '87%'} and ${kpiMetrics.find(k => k.label === 'Adoption Rate')?.value || '72%'} adoption. I'd recommend focusing on the underutilised modules in Feature Analysis to drive further value. Would you like me to drill into a specific area?` }]);
                              setIntelligenceLoading(false);
                            }, 1500);
                          }
                        }}
                        className="w-full px-3 py-2.5 pr-10 bg-gray-100 border border-gray-300 rounded-xl text-gray-900 placeholder-gray-500 text-xs focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all resize-none"
                        rows={2}
                        data-testid="textarea-intelligence-query"
                      />
                      <button
                        onClick={() => {
                          if (intelligenceQuery.trim()) {
                            const query = intelligenceQuery.trim();
                            setIntelligenceMessages(prev => [...prev, { role: 'user', content: query }]);
                            setIntelligenceQuery("");
                            setIntelligenceLoading(true);
                            setTimeout(() => {
                              setIntelligenceMessages(prev => [...prev, { role: 'assistant', content: `Based on your data and current solution configuration, here's what I found regarding "${query}":\n\nYour implementation is progressing well with a Health Score of ${kpiMetrics.find(k => k.label === 'Health Score')?.value || '87%'} and ${kpiMetrics.find(k => k.label === 'Adoption Rate')?.value || '72%'} adoption. I'd recommend focusing on the underutilised modules in Feature Analysis to drive further value. Would you like me to drill into a specific area?` }]);
                              setIntelligenceLoading(false);
                            }, 1500);
                          }
                        }}
                        disabled={!intelligenceQuery.trim() || intelligenceLoading}
                        aria-label="Send question to IFS Intelligence"
                        className="absolute right-2 bottom-2 p-1.5 rounded-lg bg-pink-600 hover:bg-pink-700 text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                        data-testid="button-send-intelligence"
                      >
                        <Send className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </CardContent>
                </Card>

                {/* 2. Access Support */}
                <Card className="bg-card border border-gray-200 shadow-md flex flex-col">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 rounded-t-lg flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <HelpCircle className="w-4 h-4 text-white" />
                    <h3 className="text-sm font-semibold text-white tracking-wide">Access Support</h3>
                  </div>
                  <CardContent className="p-4 flex flex-col flex-1">
                    <p className="text-xs text-gray-500 mb-3">Raise, track and escalate support tickets with your IFS support team.</p>

                    <div className="space-y-2 mb-3 flex-1">
                      {[
                        { id: "INC-2847", title: "Mobile app sync failure for field engineers", priority: "high", status: "open", age: "2d ago" },
                        { id: "INC-2831", title: "Scheduled report not delivering to SharePoint", priority: "medium", status: "in-progress", age: "4d ago" },
                        { id: "INC-2819", title: "User access request — 3 new engineers", priority: "low", status: "resolved", age: "1w ago" },
                      ].map((ticket) => (
                        <div key={ticket.id} className="flex items-start gap-2.5 p-2.5 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/20 transition-colors cursor-pointer group">
                          <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${ticket.priority === 'high' ? 'bg-red-500' : ticket.priority === 'medium' ? 'bg-amber-500' : 'bg-gray-400'}`} aria-hidden="true" />
                          <span className="sr-only">Priority: {ticket.priority}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1 mb-0.5">
                              <span className="text-[10px] font-mono text-gray-500">{ticket.id}</span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${ticket.status === 'open' ? 'bg-blue-100 text-blue-700' : ticket.status === 'in-progress' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                                {ticket.status === 'in-progress' ? 'In Progress' : ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                              </span>
                            </div>
                            <p className="text-[10px] text-gray-700 line-clamp-1 leading-snug">{ticket.title}</p>
                            <p className="text-[9px] text-gray-500 mt-0.5">{ticket.age}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2 mt-auto">
                      <button className="flex-1 text-[10px] text-primary border border-primary/30 rounded-lg py-1.5 hover:bg-primary/5 transition-colors" data-testid="button-view-all-tickets">
                        View all tickets
                      </button>
                      <Button onClick={() => setSupportTicketOpen(true)}
                        className="flex-1 bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold py-1.5 h-auto shadow-md"
                        data-testid="button-raise-ticket">
                        Raise ticket
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* 3. Operational Success */}
                <Card className="bg-card border border-gray-200 shadow-md flex flex-col">
                  <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 rounded-t-lg flex items-center gap-2 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                    <ClipboardCheck className="w-4 h-4 text-white" />
                    <h3 className="text-sm font-semibold text-white tracking-wide">Operational Success</h3>
                  </div>
                  <CardContent className="p-4 flex flex-col flex-1">
                    <p className="text-xs text-gray-500 mb-3">Request small changes managed by your IFS Operational Success team.</p>

                    <div className="space-y-2 mb-3 flex-1">
                      {[
                        { id: "report", label: "Report Configuration", icon: FileText, desc: "Modify, schedule or create reports", recent: "2 open", filter: "operational" as const },
                        { id: "sysadmin", label: "System Administration", icon: Settings, desc: "Config changes, integrations, environment", recent: null, filter: "operational" as const },
                        { id: "access", label: "Access Administration", icon: Users, desc: "User access, roles and permissions", recent: "1 open", filter: "operational" as const },
                      ].map((type) => (
                        <button
                          key={type.id}
                          onClick={() => { setServicesCategoryFilter(type.filter); setServicesExplorerOpen(true); }}
                          className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/30 hover:bg-primary/5 transition-all text-left group"
                          data-testid={`button-op-type-${type.id}`}
                        >
                          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                            <type.icon className="w-3.5 h-3.5 text-primary" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <p className="text-xs font-semibold text-gray-900 group-hover:text-primary transition-colors">{type.label}</p>
                              {type.recent && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-amber-100 text-amber-700">{type.recent}</span>}
                            </div>
                            <p className="text-[10px] text-gray-500 mt-0.5 truncate">{type.desc}</p>
                          </div>
                          <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-primary shrink-0 transition-colors" />
                        </button>
                      ))}
                    </div>

                    <Button
                      onClick={() => { setServicesSearch(""); setServicesCategoryFilter("all"); setServicesExplorerOpen(true); }}
                      className="w-full bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold py-1.5 h-auto shadow-md mt-auto"
                      data-testid="button-raise-op-request">
                      Raise a Request
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">AI Agents & Tools</h3>
                <p className="text-xs text-gray-500 mb-5">Select an agent or tool to get started — each is specialised for a different part of your business.</p>
              </div>

              {(() => {
                const agentBuckets: Array<{
                  id: string;
                  label: string;
                  description: string;
                  icon: React.ElementType;
                  agents: Array<{ id: string; name: string; description: string; icon: React.ElementType; color: string; tag: string; premium?: boolean }>;
                }> = [
                  {
                    id: "discovery",
                    label: "Discovery",
                    description: "Uncover opportunities, analyse challenges, and explore your solution landscape",
                    icon: Search,
                    agents: [
                      { id: "challenge-analyst", name: "Challenge Analyst", description: "Analyse business challenges across operations, finance, technology, and more. Get evidence-based hypotheses and prioritised recommendations.", icon: Lightbulb, color: "from-amber-500 to-orange-500", tag: "Analysis" },
                      { id: "solution-scout", name: "Solution Scout", description: "Explore new products, modules, and capabilities matched to your business needs and current solution gaps.", icon: Search, color: "from-pink-500 to-rose-500", tag: "Discovery" },
                      { id: "data-insights", name: "Data Insights Engine", description: "Run advanced analytics on your operational data. Uncover patterns, anomalies, and predictive insights.", icon: Database, color: "from-indigo-500 to-blue-500", tag: "Analytics", premium: true },
                    ],
                  },
                  {
                    id: "evergreen",
                    label: "Keeping Evergreen",
                    description: "Continuously monitor value, manage risk, and keep your solution aligned with business goals",
                    icon: Shield,
                    agents: [
                      { id: "value-tracker", name: "Value Tracker", description: "Monitor KPI trends, ROI achievement, and cost savings in real-time. Identify deviations before they become problems.", icon: TrendingUp, color: "from-emerald-500 to-green-500", tag: "Monitoring" },
                      { id: "risk-sentinel", name: "Risk Sentinel", description: "Continuously scan your implementation for risks across timeline, budget, scope, and quality. Get proactive alerts.", icon: Shield, color: "from-red-500 to-rose-500", tag: "Risk" },
                      { id: "report-builder", name: "Report Builder", description: "Generate executive summaries, board reports, and stakeholder updates from your live data — ready to share.", icon: FileText, color: "from-teal-500 to-emerald-500", tag: "Reporting", premium: true },
                    ],
                  },
                  {
                    id: "adoption",
                    label: "Adoption & Optimisation",
                    description: "Drive user adoption, surface optimisation opportunities, and accelerate time-to-value",
                    icon: Users,
                    agents: [
                      { id: "adoption-coach", name: "Adoption Coach", description: "Improve user adoption by identifying underutilised features, recommending training, and tracking engagement patterns.", icon: Users, color: "from-blue-500 to-cyan-500", tag: "Enablement" },
                      { id: "process-optimizer", name: "Process Optimiser", description: "Discover automation opportunities, workflow bottlenecks, and efficiency gains across your solution landscape.", icon: Workflow, color: "from-purple-500 to-violet-500", tag: "Optimisation" },
                      { id: "implementation-agent", name: "Implementation Agent", description: "Get hands-on guidance for configuration, integration setup, data migration, and go-live readiness checks.", icon: Bot, color: "from-sky-500 to-blue-500", tag: "Implementation", premium: true },
                    ],
                  },
                ];

                return (
                  <div className="grid grid-cols-3 gap-5">
                    {agentBuckets.map((bucket) => (
                      <div key={bucket.id} className="flex flex-col gap-3">
                        {/* Bucket header */}
                        <div className="flex items-center gap-2.5 pb-3 border-b border-gray-200">
                          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <bucket.icon className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-gray-900">{bucket.label}</h4>
                            <p className="text-[10px] text-gray-500 leading-tight">{bucket.description}</p>
                          </div>
                        </div>

                        {/* Agent cards stacked vertically */}
                        {bucket.agents.map((agent) => (
                          <Card
                            key={agent.id}
                            className={`border transition-all duration-200 overflow-hidden ${
                              agent.premium
                                ? "bg-gray-50 border-gray-200 cursor-not-allowed opacity-70"
                                : `bg-card border-gray-200 cursor-pointer hover:shadow-md ${selectedAgent === agent.id ? 'ring-2 ring-primary border-primary/50 shadow-md' : 'hover:border-primary/30'}`
                            }`}
                            onClick={() => !agent.premium && setSelectedAgent(selectedAgent === agent.id ? null : agent.id)}
                            data-testid={`card-agent-${agent.id}`}
                          >
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3 mb-2">
                                <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center shadow-md shrink-0 ${agent.premium ? "grayscale" : ""}`}>
                                  <agent.icon className="w-4 h-4 text-white" />
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
                                    <h4 className={`text-xs font-semibold ${agent.premium ? "text-gray-500" : "text-gray-900"}`}>{agent.name}</h4>
                                    {agent.premium ? (
                                      <span className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-violet-100 text-violet-600 border border-violet-200 shrink-0">
                                        <Lock className="w-2 h-2" />Premium
                                      </span>
                                    ) : (
                                      <span className="text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-gray-100 text-gray-500 shrink-0">{agent.tag}</span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-gray-500 leading-relaxed">{agent.description}</p>
                                </div>
                              </div>

                              {agent.premium ? (
                                <p className="text-[10px] text-violet-500 font-medium mt-2 pt-2 border-t border-gray-100">Available in Premium — contact your Account Exec to upgrade.</p>
                              ) : selectedAgent === agent.id && (
                                <div className="mt-2 pt-3 border-t border-gray-100 space-y-2">
                                  <div className="flex items-center gap-1.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span className="text-[11px] text-emerald-600 font-medium">Available</span>
                                  </div>
                                  <div className="flex gap-2">
                                    <Button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setIntelligenceQuery(`Run ${agent.name}: `);
                                        window.scrollTo({ top: 0, behavior: 'smooth' });
                                        toast({ title: `${agent.name} selected`, description: "Type your query in the box above to get started." });
                                      }}
                                      className="flex-1 h-8 text-[11px] bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow"
                                      data-testid={`button-launch-${agent.id}`}
                                    >
                                      Launch
                                    </Button>
                                    <Button
                                      onClick={(e) => { e.stopPropagation(); setAgentLearnMoreId(agent.id); }}
                                      className="flex-1 h-8 text-[11px] bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 font-semibold"
                                      data-testid={`button-info-${agent.id}`}
                                    >
                                      Learn More
                                    </Button>
                                  </div>
                                </div>
                              )}
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    ))}
                  </div>
                );
              })()}

              <Card className="bg-card border border-gray-200 shadow-md">
                <div className="bg-gradient-to-r from-violet-900 to-purple-800 px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Enablement Programs</h3>
                </div>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary/50 transition-colors">
                      <h4 className="font-semibold text-gray-900 mb-2">Onboarding</h4>
                      <p className="text-sm text-gray-500 mb-3">Complete user onboarding and initial training</p>
                      <Button className="w-full h-9 text-xs bg-pink-600 hover:bg-pink-700 font-semibold">Learn More</Button>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary/50 transition-colors">
                      <h4 className="font-semibold text-gray-900 mb-2">Training & Academy</h4>
                      <p className="text-sm text-gray-500 mb-3">Access advanced training materials and courses</p>
                      <div className="flex gap-2">
                        <Button className="flex-1 h-9 text-xs bg-pink-600 hover:bg-pink-700 font-semibold" data-testid="button-access-academy">Access Academy</Button>
                        <Button className="flex-1 h-9 text-xs bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 font-semibold" data-testid="button-bespoke-training">Bespoke Training</Button>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-primary/50 transition-colors">
                      <h4 className="font-semibold text-gray-900 mb-2">Insights Studio</h4>
                      <p className="text-sm text-gray-500 mb-3">Analyze performance metrics and insights</p>
                      <Button className="w-full h-9 text-xs bg-pink-600 hover:bg-pink-700 font-semibold">View Dashboard</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          </div>
        </div>
      </main>

      {/* ========== MOBILE OVERLAY ========== */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden transition-opacity duration-300 ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* ========== AGENT LEARN MORE DIALOG ========== */}
      {(() => {
        const agentDetails: Record<string, {
          name: string; tag: string; description: string;
          included: string[]; premium: string[]; premiumLabel: string;
        }> = {
          "challenge-analyst": {
            name: "Challenge Analyst", tag: "Analysis",
            description: "Analyse business challenges across operations, finance, technology, and more. Get evidence-based hypotheses and prioritised recommendations.",
            included: ["AI-powered challenge analysis across 6 domains", "Evidence-based root cause hypotheses", "Prioritised recommendations mapped to IFS capabilities", "Keyword-aware context & topic detection", "Challenge history tracking"],
            premium: ["Custom analysis frameworks for your industry vertical", "24-month historical trend analysis", "Integration with external data sources & benchmarks", "White-label executive analysis reports", "Dedicated quarterly analyst review sessions with IFS experts"],
            premiumLabel: "Intelligence Pro",
          },
          "value-tracker": {
            name: "Value Tracker", tag: "Monitoring",
            description: "Monitor KPI trends, ROI achievement, and cost savings in real-time. Identify deviations before they become problems.",
            included: ["Real-time KPI monitoring across your solution", "ROI and cost savings tracking", "Target vs actual comparison dashboards", "Automated deviation detection", "Quarterly value review reporting"],
            premium: ["Custom KPI definitions & personalised targets", "Predictive deviation alerts before they occur", "Cross-platform benchmark comparisons vs industry peers", "Board-ready automated ROI dashboards", "Automated monthly value reports sent to stakeholders"],
            premiumLabel: "Value Intelligence",
          },
          "adoption-coach": {
            name: "Adoption Coach", tag: "Enablement",
            description: "Improve user adoption by identifying underutilised features, recommending training, and tracking engagement patterns.",
            included: ["User adoption rate tracking per module", "Underutilised feature identification", "Training resource recommendations", "Engagement pattern monitoring", "Module-level adoption scoring"],
            premium: ["Personalised training recommendations per user role", "Gamified adoption campaigns with reward mechanics", "Role-based learning pathways with progress tracking", "Manager adoption scorecards and team insights", "Automated re-engagement workflows for inactive users"],
            premiumLabel: "Adoption Pro",
          },
          "risk-sentinel": {
            name: "Risk Sentinel", tag: "Risk",
            description: "Continuously scan your implementation for risks across timeline, budget, scope, and quality. Get proactive alerts.",
            included: ["Continuous risk scanning across 4 dimensions", "Risk severity classification (critical / warning / info)", "Proactive risk alerts", "Risk trend tracking over time", "Standard risk dashboard"],
            premium: ["Real-time risk scoring engine with dynamic weighting", "Automated escalation workflows to your team", "Regulatory compliance monitoring for your industry", "Integrated risk register with mitigation tracking", "Executive risk reporting with board-ready summaries"],
            premiumLabel: "Risk Intelligence",
          },
          "process-optimizer": {
            name: "Process Optimiser", tag: "Optimisation",
            description: "Discover automation opportunities, workflow bottlenecks, and efficiency gains across your solution landscape.",
            included: ["Workflow bottleneck identification", "Automation opportunity discovery", "Process efficiency scoring", "Optimisation recommendation summaries", "Module-level process health indicators"],
            premium: ["AI-driven automation discovery with ROI estimation", "Process mining integration for deep-dive analysis", "Cross-module bottleneck analysis at transaction level", "Optimisation ROI modelling and business case generation", "Continuous improvement tracking against baseline"],
            premiumLabel: "Process Intelligence",
          },
          "data-insights": {
            name: "Data Insights Engine", tag: "Analytics",
            description: "Run advanced analytics on your operational data. Uncover patterns, anomalies, and predictive insights.",
            included: ["Operational data analytics across core modules", "Pattern and anomaly detection", "Standard predictive insights", "Data quality scoring", "Pre-built insight templates"],
            premium: ["Unlimited custom analytics model creation", "Cross-system data fusion from multiple platforms", "Predictive & prescriptive analytics with scenario modelling", "Real-time anomaly detection with instant alerting", "Enterprise data lake integration & governed data access"],
            premiumLabel: "Analytics Pro",
          },
          "report-builder": {
            name: "Report Builder", tag: "Reporting",
            description: "Generate executive summaries, board reports, and stakeholder updates from your live data — ready to share.",
            included: ["AI-generated executive summaries from live data", "Standard report templates for key stakeholders", "PDF and email export", "On-demand report generation", "Key metric callouts and highlights"],
            premium: ["Custom branded report templates with your logo & style", "Automated scheduling & distribution to distribution lists", "Multi-language report generation for global teams", "PowerPoint & Excel export with formatted tables", "Board pack automation with one-click quarterly packs"],
            premiumLabel: "Report Pro",
          },
          "solution-scout": {
            name: "Solution Scout", tag: "Discovery",
            description: "Explore new products, modules, and capabilities matched to your business needs and current solution gaps.",
            included: ["Product and module discovery matched to your profile", "Solution gap analysis against your current setup", "Feature capability comparisons", "Standard product overviews", "Fit scoring for recommended modules"],
            premium: ["Personalised product matching engine tuned to your industry", "ROI modelling for new modules before purchase", "Industry peer benchmarking to validate investment cases", "Guided demo facilitation with IFS product specialists", "Custom solution briefing documents for internal sign-off"],
            premiumLabel: "Scout Pro",
          },
          "implementation-agent": {
            name: "Implementation Agent", tag: "Implementation",
            description: "Get hands-on guidance for configuration, integration setup, data migration, and go-live readiness checks.",
            included: ["Configuration guidance for core modules", "Integration setup walkthroughs", "Data migration checklists", "Go-live readiness scoring", "Standard implementation milestone tracking"],
            premium: ["Custom configuration playbooks for your solution design", "Automated go-live readiness checks with pass/fail scoring", "Integration health monitoring with real-time diagnostics", "Dedicated implementation specialist assigned to your account", "Post-go-live hypercare programme with SLA-backed support"],
            premiumLabel: "Implementation Pro",
          },
        };
        const detail = agentLearnMoreId ? agentDetails[agentLearnMoreId] : null;
        return (
          <Dialog open={!!agentLearnMoreId} onOpenChange={(open) => { if (!open) setAgentLearnMoreId(null); }}>
            <DialogContent className="bg-card border-gray-200 max-w-2xl max-h-[85vh] overflow-y-auto">
              {detail && (
                <>
                  <DialogHeader>
                    <div className="flex items-center gap-3">
                      <DialogTitle className="text-gray-900 text-lg">{detail.name}</DialogTitle>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">{detail.tag}</span>
                    </div>
                    <DialogDescription className="text-gray-500 text-sm leading-relaxed">
                      {detail.description}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-3">
                      <p className="text-xs font-bold text-gray-900 uppercase tracking-wider">What's Included</p>
                      <p className="text-[10px] text-gray-500">Available to you as part of your current plan</p>
                      <ul className="space-y-2">
                        {detail.included.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="text-xs text-gray-600 leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-violet-800/10 border border-primary/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-white uppercase tracking-wider">Premium Offering</p>
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-pink-600 text-white uppercase tracking-wider shadow-lg">{detail.premiumLabel}</span>
                      </div>
                      <p className="text-[10px] text-gray-500">Upgrade to unlock advanced capabilities</p>
                      <ul className="space-y-2">
                        {detail.premium.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                            <span className="text-xs text-gray-700 leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="pt-3 border-t border-primary/20 space-y-2">
                        {[
                          "Expert best practice support",
                          "Customer Success Manager",
                          "Structured engagement programme",
                          "Product analytics & insights",
                        ].map((item, i) => (
                          <div key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                            <span className="text-xs text-indigo-200/80 leading-relaxed">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 p-4 rounded-xl bg-gray-50 border border-gray-200">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Interested in the premium offering?</p>
                    <p className="text-xs text-gray-500 mb-4">Speak with your Account Executive to discuss pricing, use cases, and a tailored demo of the {detail.premiumLabel} tier.</p>
                    <div className="flex gap-3">
                      <Button
                        onClick={() => {
                          setAgentLearnMoreId(null);
                          setSelectedProduct(detail.name);
                          setSelectedUseCases([]);
                          setInquiryType("call");
                          setInquiryMessage("");
                          setProductInquiryOpen(true);
                        }}
                        className="flex-1 h-10 text-sm bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                        data-testid={`button-request-call-${agentLearnMoreId}`}
                      >
                        Request Call
                      </Button>
                      <Button
                        onClick={() => setAgentLearnMoreId(null)}
                        className="flex-1 h-10 text-sm bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-700 font-semibold"
                        data-testid="button-close-agent-learn-more"
                      >
                        Close
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </DialogContent>
          </Dialog>
        );
      })()}

      {/* ========== CHALLENGE ANALYSIS DIALOG ========== */}
      <Dialog open={challengeAnalysisOpen} onOpenChange={(open) => { setChallengeAnalysisOpen(open); if (!open) setChallengeThinking(false); }}>
        <DialogContent className="bg-card border-gray-200 max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Challenge Analysis</DialogTitle>
            <DialogDescription className="text-gray-500">
              {challengeThinking ? "Processing your challenge across multiple domains..." : challengeText ? (
                <span>Analysing: <em className="text-blue-600">"{challengeText.length > 120 ? challengeText.slice(0, 120) + '...' : challengeText}"</em></span>
              ) : (
                "Based on your system data and industry best practices"
              )}
            </DialogDescription>
          </DialogHeader>

          {challengeThinking ? (
            <div className="flex flex-col items-center justify-center py-16 space-y-6">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-2 border-primary/20 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full border-2 border-primary/40 flex items-center justify-center animate-pulse">
                    <div className="w-8 h-8 rounded-full bg-pink-600 animate-ping opacity-75"></div>
                  </div>
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-spin" style={{ borderTopColor: 'transparent', borderRightColor: 'transparent' }}></div>
              </div>
              <div className="text-center space-y-2">
                <p className="text-lg font-semibold text-gray-900">Thinking...</p>
                <p className="text-sm text-gray-500">Analysing your challenge across operations, finance, technology and risk domains</p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                {[
                  "Scanning platform usage data",
                  "Cross-referencing industry benchmarks",
                  "Identifying opportunity patterns",
                  "Generating recommendations",
                ].map((step, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" style={{ animationDelay: `${idx * 0.3}s` }}></div>
                    <p className="text-xs text-gray-500">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (() => {
            const analysis = getChallengeAnalysis(challengeText);
            return (
              <div className="space-y-6 mt-4">
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-primary/10 border border-blue-500/20">
                  <p className="text-xs text-gray-700 leading-relaxed">{analysis.summary}</p>
                  {analysis.detectedTopics.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {analysis.detectedTopics.map((topic, idx) => (
                        <span key={idx} className="text-[10px] font-bold px-2 py-1 rounded-full bg-blue-500/20 text-blue-700 border border-blue-500/30">
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {analysis.crossDomainInsights.length > 0 && (
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      Cross-Domain Synergies Detected
                    </h4>
                    <div className="space-y-2">
                      {analysis.crossDomainInsights.map((insight, idx) => (
                        <div key={idx} className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                          <p className="text-xs text-gray-600 leading-relaxed">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    Relevant Metrics From Your System
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {analysis.metrics.map((m, idx) => (
                      <div key={idx} className={`p-3 rounded-lg border ${
                        m.severity === 'critical' ? 'bg-red-500/5 border-red-500/20' : m.severity === 'warning' ? 'bg-amber-500/5 border-amber-500/20' : 'bg-blue-500/5 border-blue-500/20'
                      }`}>
                        <div className="flex items-start justify-between mb-1">
                          <p className="text-[10px] font-bold text-gray-500 uppercase">{m.metric}</p>
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase ${
                            m.severity === 'critical' ? 'bg-red-500/20 text-red-700' : m.severity === 'warning' ? 'bg-amber-500/20 text-amber-700' : 'bg-blue-500/20 text-blue-700'
                          }`}>
                            {m.severity}
                          </span>
                        </div>
                        <p className="text-lg font-bold text-gray-900 mb-2">{m.current}</p>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-white/30"></div>
                            <p className="text-[10px] text-gray-500">Benchmark: {m.benchmark}</p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <div className={`w-1.5 h-1.5 rounded-full ${m.severity === 'critical' ? 'bg-red-500' : 'bg-amber-500'}`} aria-hidden="true"></div>
                            <p className={`text-[10px] font-semibold ${m.severity === 'critical' ? 'text-red-500' : 'text-amber-600'}`}><span className="sr-only">Severity: {m.severity} — </span>{m.gap}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                    Hypotheses Based on Industry Best Practice
                  </h4>
                  <div className="space-y-3">
                    {analysis.hypotheses.map((h, idx) => (
                      <div key={idx} className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20 hover:border-emerald-500/40 transition-colors">
                        <div className="flex items-start justify-between mb-2">
                          <p className="text-sm font-semibold text-gray-900 flex-1">{h.title}</p>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ml-2 whitespace-nowrap ${
                            h.confidence === 'High' ? 'bg-emerald-500/20 text-emerald-700' : h.confidence === 'Medium' ? 'bg-amber-500/20 text-amber-700' : 'bg-gray-100 text-gray-500'
                          }`}>
                            {h.confidence} confidence
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed mb-2">{h.description}</p>
                        <div className="flex items-center gap-1.5 pt-2 border-t border-emerald-500/10">
                          <span className="text-[10px] text-gray-500 font-bold">SAVINGS POTENTIAL:</span>
                          <span className="text-[10px] text-emerald-600 font-bold">{h.savingsPotential}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                    Prioritised Recommendations
                  </h4>
                  <div className="space-y-2">
                    {analysis.nextSteps.map((step, idx) => (
                      <div key={idx} className={`p-3 rounded-lg bg-gray-50 border transition-colors ${
                        step.priority === 'P1' ? 'border-blue-500/30 hover:border-blue-500/50' : 'border-gray-200 hover:border-gray-300'
                      }`}>
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            step.priority === 'P1' ? 'bg-pink-600' : 'bg-gray-100'
                          }`}>
                            <span className={`text-[10px] font-bold ${step.priority === 'P1' ? 'text-white' : 'text-gray-600'}`}>{idx + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-1">
                              <p className="text-sm font-semibold text-gray-900 flex-1">{step.action}</p>
                              <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ml-2 whitespace-nowrap ${
                                step.priority === 'P1' ? 'bg-blue-500/20 text-blue-700' : step.priority === 'P2' ? 'bg-gray-100 text-gray-500' : 'bg-gray-50 text-gray-500'
                              }`}>
                                {step.priority}
                              </span>
                            </div>
                            <div className="flex flex-wrap gap-x-4 gap-y-1">
                              <div>
                                <span className="text-[10px] text-gray-500 font-bold">OWNER: </span>
                                <span className="text-[10px] text-gray-600">{step.owner}</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 font-bold">TIMELINE: </span>
                                <span className="text-[10px] text-gray-600">{step.timeline}</span>
                              </div>
                              <div>
                                <span className="text-[10px] text-gray-500 font-bold">IMPACT: </span>
                                <span className="text-[10px] text-emerald-600 font-semibold">{step.impact}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => setChallengeAnalysisOpen(false)}
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-100 text-gray-700 font-semibold transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setChallengeAnalysisOpen(false);
                      setSelectedCrimsService({
                        id: "specialist-review",
                        name: "Specialist Review" + (challengeText ? `: "${challengeText.slice(0, 60)}${challengeText.length > 60 ? '...' : ''}"` : ""),
                        description: challengeText || "Business challenge specialist review",
                        agentSummary: challengeText,
                        agentTokens: 0,
                        expertSummary: `A specialist will conduct a focused review of your business challenge and deliver a structured response plan, including identified root causes, recommended IFS capabilities to address the issue, and a prioritised action list.`,
                      });
                      setExpertConfirmed(false);
                      setExpertInitiativeMode("choose");
                      setExpertSelectedInitiative("");
                      setExpertNewInitName("");
                      setExpertDialogOpen(true);
                    }}
                    className="flex-1 px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold transition-colors shadow-lg"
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
        <DialogContent className="bg-card border-gray-200 max-w-2xl max-h-[85vh] overflow-y-auto">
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
                  <DialogTitle className="text-gray-900 flex items-center gap-3">
                    {selectedKpi}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${info.trendUp ? 'bg-emerald-500/20 text-emerald-700' : 'bg-amber-500/20 text-amber-700'}`}>
                      {info.trend}
                    </span>
                  </DialogTitle>
                  <DialogDescription className="text-gray-500">
                    {info.description}
                  </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-3 gap-3 mt-4">
                  <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Current</p>
                    <p className="text-lg font-bold text-gray-900 mt-1">{info.value}</p>
                  </div>
                  <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                    <p className="text-[10px] font-bold text-gray-500 uppercase">Month Change</p>
                    <p className={`text-lg font-bold mt-1 ${monthChange >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {monthChange >= 0 ? '+' : ''}{monthChange}{info.unit === '$K' ? 'K' : info.unit === '%' ? 'pp' : ''}
                    </p>
                  </div>
                  <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                    <p className="text-[10px] font-bold text-gray-500 uppercase">vs Target</p>
                    <p className={`text-lg font-bold mt-1 ${gapToTarget >= 0 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {gapToTarget >= 0 ? '+' : ''}{gapToTarget}{info.unit === '$K' ? 'K' : info.unit === '%' || info.unit === '% on-time' ? 'pp' : ''}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-semibold text-gray-500 mb-3 uppercase tracking-wider">9-Month Historical Trend</p>
                  <div className="bg-background/30 rounded-lg p-4 border border-gray-200" role="img" aria-label="9-month historical trend chart for selected KPI">
                    <ResponsiveContainer width="100%" height={260}>
                      <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="kpiGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.02} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.07)" />
                        <XAxis dataKey="month" tick={{ fill: 'rgba(80,80,80,0.8)', fontSize: 11 }} axisLine={{ stroke: 'rgba(0,0,0,0.1)' }} tickLine={false} />
                        <YAxis tick={{ fill: 'rgba(80,80,80,0.8)', fontSize: 11 }} axisLine={{ stroke: 'rgba(0,0,0,0.1)' }} tickLine={false} width={45} />
                        <RechartsTooltip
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
                      <span className="text-[10px] text-gray-500">Actual</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-0.5 bg-gray-500 rounded" style={{ borderTop: '1.5px dashed #6b7280' }}></div>
                      <span className="text-[10px] text-gray-500">Target</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-gray-200 mt-2">
                  <button
                    onClick={() => setSelectedKpi(null)}
                    className="flex-1 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-100 text-gray-700 font-semibold transition-colors"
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
        <DialogContent className="bg-card border-gray-200 max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Six Box Assessment</DialogTitle>
            <DialogDescription className="text-gray-500">
              Structured analysis across six strategic dimensions to evaluate your current position, target state, and path forward
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  title: "1. Business Initiatives",
                  icon: Lightbulb,
                  description: "Strategic initiatives driving transformation and value creation",
                  items: [
                    "Digital transformation of field service operations",
                    "Enterprise-wide cost optimisation programme",
                    "Predictive maintenance rollout across 3 plants",
                    "Customer experience improvement initiative",
                  ],
                  status: "4 Active",
                  color: "blue"
                },
                {
                  title: "2. As-Is Landscape",
                  icon: Layers,
                  description: "Current state of systems, processes, and capabilities",
                  items: [
                    "Legacy ERP with manual workarounds in procurement",
                    "Siloed data across finance, ops, and supply chain",
                    "72% feature adoption — 28% capability untapped",
                    "Batch reporting with 24-hour lag on key metrics",
                  ],
                  status: "Gaps Identified",
                  color: "amber"
                },
                {
                  title: "3. Target Landscape",
                  icon: Target,
                  description: "Desired future state and strategic objectives",
                  items: [
                    "Unified real-time data platform across all functions",
                    "90%+ feature adoption with role-based training",
                    "Automated end-to-end workflows for core processes",
                    "Predictive analytics driving proactive decisions",
                  ],
                  status: "Defined",
                  color: "emerald"
                },
                {
                  title: "4. Business Case",
                  icon: TrendingUp,
                  description: "Expected value, ROI, and financial justification",
                  items: [
                    "Projected ROI of 180% over 3 years",
                    "$2.4M annual cost savings from automation",
                    "30% reduction in operational downtime",
                    "15% improvement in on-time delivery",
                  ],
                  status: "Strong",
                  color: "emerald"
                },
                {
                  title: "5. Obstacles",
                  icon: Shield,
                  description: "Risks, barriers, and challenges to address",
                  items: [
                    "Change resistance in legacy-dependent teams",
                    "Data migration complexity across 3 source systems",
                    "Skills gap in analytics and advanced planning",
                    "Budget constraints on concurrent initiatives",
                  ],
                  status: "4 Risks",
                  color: "red"
                },
                {
                  title: "6. Enablers",
                  icon: Sparkles,
                  description: "Capabilities, resources, and factors that support success",
                  items: [
                    "Executive sponsorship and board-level commitment",
                    "Experienced implementation partner engaged",
                    "IFS best-practice frameworks and accelerators",
                    "Dedicated change management workstream",
                  ],
                  status: "Well Positioned",
                  color: "blue"
                },
              ].map((box, idx) => {
                const colorMap: Record<string, { bg: string; border: string; text: string; iconBg: string }> = {
                  blue: { bg: "bg-blue-500/5", border: "border-blue-500/20", text: "text-blue-600", iconBg: "from-blue-500 to-cyan-500" },
                  amber: { bg: "bg-amber-500/5", border: "border-amber-500/20", text: "text-amber-600", iconBg: "from-amber-500 to-orange-500" },
                  red: { bg: "bg-red-500/5", border: "border-red-500/20", text: "text-red-500", iconBg: "from-red-500 to-rose-500" },
                  emerald: { bg: "bg-emerald-500/5", border: "border-emerald-500/20", text: "text-emerald-600", iconBg: "from-emerald-500 to-green-500" },
                };
                const c = colorMap[box.color] || colorMap.blue;
                const IconComponent = box.icon;
                return (
                  <div key={idx} className={`p-4 rounded-lg ${c.bg} border ${c.border} hover:border-opacity-60 transition-colors`} data-testid={`six-box-${idx}`}>
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${c.iconBg} flex items-center justify-center shadow-lg shrink-0`}>
                        <IconComponent className="w-4.5 h-4.5 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-gray-900">{box.title}</p>
                          <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded-full ${c.bg} ${c.text} border ${c.border} shrink-0`}>
                            {box.status}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-500 mt-0.5">{box.description}</p>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      {box.items.map((item, fi) => (
                        <div key={fi} className="flex items-start gap-2 p-2 rounded bg-background/30">
                          <span className={`text-[10px] mt-0.5 ${c.text}`}>•</span>
                          <p className="text-[10px] text-gray-600 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-4 rounded-lg bg-gradient-to-r from-blue-500/10 to-primary/10 border border-blue-500/20">
              <p className="text-xs font-bold text-gray-900 mb-2">Assessment Summary</p>
              <p className="text-xs text-gray-600 leading-relaxed">
                Your organisation has strong executive sponsorship and a clear business case with projected 180% ROI. 
                The primary gap is in the As-Is Landscape — siloed data and low feature adoption are constraining progress. 
                Key obstacles include change resistance and data migration complexity, but these are offset by engaged implementation partners and dedicated change management. 
                Prioritise closing the gap between As-Is and Target landscapes by focusing on data unification and adoption coaching.
              </p>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setSixBoxOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-100 text-gray-700 font-semibold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setSixBoxOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold transition-colors shadow-lg"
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
        <DialogContent className="bg-card border-gray-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Add New Initiative</DialogTitle>
            <DialogDescription className="text-gray-500">
              Define a new initiative to add to your roadmap timeline
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            <div>
              <label htmlFor="init-name" className="block text-xs font-semibold text-gray-600 mb-1.5">Initiative Name <span className="text-red-500" aria-hidden="true">*</span><span className="sr-only">(required)</span></label>
              <input
                id="init-name"
                type="text"
                value={newInit.name}
                onChange={(e) => { setNewInit({ ...newInit, name: e.target.value }); setInitFormTouched(true); }}
                placeholder="e.g., Predictive Maintenance Rollout"
                aria-required="true"
                aria-describedby={initFormTouched && !newInit.name.trim() ? "init-name-error" : undefined}
                className={`w-full px-3 py-2 bg-gray-100 border rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/70 transition-all ${initFormTouched && !newInit.name.trim() ? 'border-red-500/50' : 'border-gray-300'}`}
                data-testid="input-init-name"
              />
              {initFormTouched && !newInit.name.trim() && (
                <p id="init-name-error" role="alert" className="text-[10px] text-red-500 mt-1">Initiative name is required</p>
              )}
            </div>

            <div>
              <label htmlFor="init-description" className="block text-xs font-semibold text-gray-600 mb-1.5">Description</label>
              <textarea
                id="init-description"
                value={newInit.description}
                onChange={(e) => setNewInit({ ...newInit, description: e.target.value })}
                placeholder="Describe the initiative's goals, scope, and expected outcomes..."
                rows={3}
                className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/70 transition-all resize-none"
                data-testid="input-init-description"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="init-status" className="block text-xs font-semibold text-gray-600 mb-1.5">Status</label>
                <select
                  id="init-status"
                  value={newInit.status}
                  onChange={(e) => setNewInit({ ...newInit, status: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/70 transition-all"
                  data-testid="select-init-status"
                >
                  <option value="Planned">Planned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
              <div>
                <label htmlFor="init-size" className="block text-xs font-semibold text-gray-600 mb-1.5">Size</label>
                <select
                  id="init-size"
                  value={newInit.size}
                  onChange={(e) => setNewInit({ ...newInit, size: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/70 transition-all"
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
                <label htmlFor="init-start" className="block text-xs font-semibold text-gray-600 mb-1.5">Start Quarter</label>
                <select
                  id="init-start"
                  value={newInit.startQ}
                  onChange={(e) => setNewInit({ ...newInit, startQ: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/70 transition-all"
                  data-testid="select-init-start"
                >
                  <option value={0}>Q1 2026</option>
                  <option value={1}>Q2 2026</option>
                  <option value={2}>Q3 2026</option>
                  <option value={3}>Q4 2026</option>
                </select>
              </div>
              <div>
                <label htmlFor="init-duration" className="block text-xs font-semibold text-gray-600 mb-1.5">Duration (Quarters)</label>
                <select
                  id="init-duration"
                  value={newInit.duration}
                  onChange={(e) => setNewInit({ ...newInit, duration: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 text-sm focus:outline-none focus:border-blue-500/50 focus:ring-2 focus:ring-blue-500/70 transition-all"
                  data-testid="select-init-duration"
                >
                  <option value={1}>1 Quarter</option>
                  <option value={2}>2 Quarters</option>
                  <option value={3}>3 Quarters</option>
                  <option value={4}>4 Quarters</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
              <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">Preview</p>
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  newInit.status === 'Completed' ? 'bg-emerald-500' : newInit.status === 'In Progress' ? 'bg-blue-500' : 'bg-white/30'
                }`}></div>
                <div>
                  <p className="text-xs font-semibold text-gray-900">{newInit.name || "Untitled Initiative"}</p>
                  <p className="text-[10px] text-gray-500">
                    {newInit.status} · Size {newInit.size} · Starts Q{newInit.startQ + 1} 2026 · {newInit.duration} quarter{newInit.duration > 1 ? 's' : ''}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => { setNewInitiativeOpen(false); setNewInit({ name: "", description: "", status: "Planned", size: "M", startQ: 0, duration: 1 }); setInitFormTouched(false); }}
                className="flex-1 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-100 text-gray-700 font-semibold transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => { setInitFormTouched(true); if (newInit.name.trim()) createInitiativeMutation.mutate(newInit); }}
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
        <DialogContent className="bg-card border-gray-200 max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Opportunities Identified From Your Data</DialogTitle>
            <DialogDescription className="text-gray-500">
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
                  <h4 className="text-sm font-semibold text-gray-900">{group.category}</h4>
                </div>
                <div className="space-y-3">
                  {group.items.map((item, iIdx) => (
                    <div key={iIdx} className={`p-4 rounded-lg border transition-colors ${
                      group.categoryColor === 'emerald' ? 'bg-emerald-500/5 border-emerald-500/20 hover:border-emerald-500/40' :
                      group.categoryColor === 'blue' ? 'bg-blue-500/5 border-blue-500/20 hover:border-blue-500/40' :
                      'bg-amber-500/5 border-amber-500/20 hover:border-amber-500/40'
                    }`}>
                      <p className="text-sm font-semibold text-gray-900 mb-2">{item.title}</p>
                      <div className="mb-3 p-2.5 rounded bg-gray-50 border border-gray-100">
                        <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Data Insight</p>
                        <p className="text-xs text-gray-600">{item.source}</p>
                      </div>
                      <div className="mb-3">
                        <p className="text-[10px] font-bold text-gray-500 uppercase mb-1">Expected Benefit</p>
                        <p className={`text-xs font-semibold ${
                          group.categoryColor === 'emerald' ? 'text-emerald-600' :
                          group.categoryColor === 'blue' ? 'text-blue-600' : 'text-amber-600'
                        }`}>{item.benefit}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-gray-500 uppercase mb-2">Next Steps to Realise</p>
                        <div className="space-y-1.5">
                          {item.nextSteps.map((step, sIdx) => (
                            <div key={sIdx} className="flex items-start gap-2">
                              <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-[10px] font-bold text-white ${
                                group.categoryColor === 'emerald' ? 'bg-emerald-500/30' :
                                group.categoryColor === 'blue' ? 'bg-blue-500/30' : 'bg-amber-500/30'
                              }`}>{sIdx + 1}</div>
                              <p className="text-xs text-gray-700">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4 pt-3 border-t border-gray-200">
                        <button
                          onClick={() => {
                            setSelectedCrimsService({
                              id: `opportunity-${gIdx}-${iIdx}`,
                              name: item.title,
                              description: item.benefit,
                              agentSummary: item.source,
                              agentTokens: 0,
                              expertSummary: `An IFS expert will conduct a focused review and implementation plan for: ${item.benefit}. This includes assessing your current configuration, identifying quick wins, and producing a recommended roadmap to fully realise this opportunity.`,
                            });
                            setExpertConfirmed(false);
                            setExpertInitiativeMode("choose");
                            setExpertSelectedInitiative("");
                            setExpertNewInitName("");
                            setExploreOpportunitiesOpen(false);
                            setExpertDialogOpen(true);
                          }}
                          className={`flex-1 px-3 py-2 rounded-lg text-xs font-semibold text-white transition-colors shadow-lg ${
                            group.categoryColor === 'emerald' ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700' :
                            group.categoryColor === 'blue' ? 'bg-pink-600 hover:bg-pink-700' :
                            'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700'
                          }`}
                          data-testid={`button-start-opportunity-${gIdx}-${iIdx}`}
                        >
                          Schedule Expert Review
                        </button>
                        <button className="flex-1 px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-700 font-semibold text-xs border border-gray-200 transition-colors" data-testid={`button-schedule-review-${gIdx}-${iIdx}`}>
                          Not Applicable
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => setExploreOpportunitiesOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-100 text-gray-700 font-semibold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => { setExploreOpportunitiesOpen(false); setOpportunitiesReportShareEmail(""); setOpportunitiesReportShareSuccess(false); setOpportunitiesReportOpen(true); }}
                className="flex-1 px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700 text-white font-semibold transition-colors shadow-lg"
                data-testid="button-export-opportunities"
              >
                Export Opportunities Report
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== OPPORTUNITIES REPORT PREVIEW DIALOG ========== */}
      <Dialog open={opportunitiesReportOpen} onOpenChange={(open) => { setOpportunitiesReportOpen(open); if (!open) { setOpportunitiesReportShareEmail(""); setOpportunitiesReportShareSuccess(false); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Opportunities Report</DialogTitle>
            <DialogDescription className="text-gray-500">
              Meridian Technologies · {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
            </DialogDescription>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto space-y-4 pr-1">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-5 text-sm">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Opportunities Report</p>
                <p className="text-base font-bold text-gray-900">Value Realisation Opportunities — IFS Solution Review</p>
                <p className="text-[11px] text-gray-500 mt-0.5">Prepared for: Meridian Technologies · Confidential</p>
              </div>
              <hr className="border-gray-200" />

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                  <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">Quick Wins</p>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Increase Adoption in Financial Reporting Module", benefit: "Increase licence ROI by improving active usage from 43% to 80%+, recovering approximately £38,000 in unused licence value" },
                    { title: "Activate Real-Time Analytics Dashboard", benefit: "Real-time visibility for decision-making, reducing reporting lag from 24 hours to instant" },
                    { title: "Deploy Mobile Approval Workflows", benefit: "Reduce approval cycle to under 1 day with mobile push notifications" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                      <p className="text-xs font-semibold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-[11px] text-emerald-600 leading-relaxed">{item.benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <p className="text-xs font-bold text-blue-600 uppercase tracking-wide">Strategic Opportunities</p>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Integrate AI-Assisted Demand Forecasting", benefit: "Reduce inventory holding costs by 15–20% through predictive demand signals aligned to your production schedule" },
                    { title: "Consolidate Multi-Site Reporting", benefit: "Eliminate 12+ hours per week of manual data consolidation across your 4 operating sites" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                      <p className="text-xs font-semibold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-[11px] text-blue-600 leading-relaxed">{item.benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                  <p className="text-xs font-bold text-amber-600 uppercase tracking-wide">Cost Efficiency</p>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Automate Supplier Invoice Reconciliation", benefit: "Reduce accounts payable processing time by 60%, eliminating manual matching across 1,200+ monthly invoices" },
                    { title: "Consolidate Duplicate Configuration Sets", benefit: "Reduce maintenance overhead by 35% and eliminate configuration drift across production and test environments" },
                  ].map((item, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
                      <p className="text-xs font-semibold text-gray-900 mb-1">{item.title}</p>
                      <p className="text-[11px] text-amber-600 leading-relaxed">{item.benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <p className="text-[11px] text-gray-500 leading-relaxed">This report was generated from live platform usage data and configuration analysis. Benefit estimates are indicative and subject to detailed scoping. Contact your Customer Success Manager to discuss next steps.</p>
              </div>
            </div>

            <div className="rounded-xl border border-gray-200 bg-background/30 p-4 space-y-3">
              <p className="text-xs font-semibold text-gray-900">Share this report</p>
              {opportunitiesReportShareSuccess ? (
                <div className="flex items-center gap-2 text-emerald-600 text-sm">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Report shared successfully</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={opportunitiesReportShareEmail}
                    onChange={(e) => setOpportunitiesReportShareEmail(e.target.value)}
                    className="flex-1 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-primary/50 transition-colors"
                    data-testid="input-opportunities-report-share-email"
                  />
                  <Button
                    onClick={() => { if (opportunitiesReportShareEmail.includes("@")) setOpportunitiesReportShareSuccess(true); }}
                    disabled={!opportunitiesReportShareEmail.includes("@")}
                    className="bg-pink-600 hover:bg-pink-700 text-white text-sm px-4 disabled:opacity-40"
                    data-testid="button-share-opportunities-report"
                  >
                    Share
                  </Button>
                </div>
              )}
              <p className="text-[10px] text-gray-500">The recipient will receive a read-only link to this report.</p>
            </div>
          </div>

          <div className="flex gap-3 pt-3 border-t border-gray-200 mt-2">
            <Button
              onClick={() => setOpportunitiesReportOpen(false)}
              className="flex-1 bg-pink-600 hover:bg-pink-700 text-white shadow-lg"
            >
              Done
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== PRODUCT INQUIRY DIALOG ========== */}
      <Dialog open={productInquiryOpen} onOpenChange={setProductInquiryOpen}>
        <DialogContent className="bg-card border-gray-200 max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-gray-900">{selectedProduct}</DialogTitle>
            <DialogDescription className="text-gray-500">
              Select the use cases most relevant to you and request more information or a call.
            </DialogDescription>
          </DialogHeader>

          {selectedProduct && productUseCases[selectedProduct] && (
            <div className="space-y-5 mt-4">
              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">
                  Select Relevant Use Cases
                  {selectedUseCases.length > 0 && (
                    <span className="ml-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-primary text-[10px] font-bold text-white">
                      {selectedUseCases.length}
                    </span>
                  )}
                </p>
                <div className="space-y-2">
                  {productUseCases[selectedProduct].useCases.map((uc, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedUseCases(prev => prev.includes(uc) ? prev.filter(u => u !== uc) : [...prev, uc])}
                      className={`w-full text-left p-3 rounded-lg transition-all flex items-center gap-3 ${
                        selectedUseCases.includes(uc)
                          ? "bg-primary/20 border border-primary/50"
                          : "bg-gray-50 border border-gray-200 hover:border-gray-300"
                      }`}
                      data-testid={`usecase-${idx}`}
                    >
                      <div className={`w-4 h-4 rounded border-2 shrink-0 flex items-center justify-center ${
                        selectedUseCases.includes(uc) ? "border-primary bg-primary" : "border-gray-300"
                      }`}>
                        {selectedUseCases.includes(uc) && <span className="text-white text-[10px]">✓</span>}
                      </div>
                      <span className="text-sm text-gray-700">{uc}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">What would you like?</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setInquiryType("info")}
                    className={`flex-1 p-3 rounded-lg text-sm font-semibold transition-all ${
                      inquiryType === "info" ? "bg-primary/15 border border-primary/50 text-primary" : "bg-gray-50 border border-gray-200 text-gray-500 hover:border-gray-300"
                    }`}
                    data-testid="inquiry-type-info"
                  >
                    More Information
                  </button>
                  <button
                    onClick={() => setInquiryType("call")}
                    className={`flex-1 p-3 rounded-lg text-sm font-semibold transition-all ${
                      inquiryType === "call" ? "bg-primary/15 border border-primary/50 text-primary" : "bg-gray-50 border border-gray-200 text-gray-500 hover:border-gray-300"
                    }`}
                    data-testid="inquiry-type-call"
                  >
                    Schedule a Call
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Additional Message (Optional)</p>
                <textarea
                  value={inquiryMessage}
                  onChange={(e) => setInquiryMessage(e.target.value)}
                  placeholder="Add any specific questions or context..."
                  rows={3}
                  className="w-full px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all resize-none"
                  data-testid="inquiry-message"
                />
              </div>

              <div className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">This request will be sent to</p>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-blue-500/30 flex items-center justify-center text-[8px] text-blue-600 font-bold">AE</div>
                    <span className="text-xs text-gray-600">Account Executive — Mark Davidson</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-purple-500/30 flex items-center justify-center text-[8px] text-purple-400 font-bold">CS</div>
                    <span className="text-xs text-gray-600">Customer Success Manager — Sarah Mitchell</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/30 flex items-center justify-center text-[8px] text-emerald-600 font-bold">PR</div>
                    <span className="text-xs text-gray-600">Product Contact — {productUseCases[selectedProduct].contact.name}</span>
                  </div>
                </div>
              </div>

              <Button
                onClick={() => {
                  setProductInquiryOpen(false);
                  toast({ title: inquiryType === "call" ? "Call request sent" : "Information request sent", description: `Your inquiry about ${selectedProduct} has been sent to the team.` });
                }}
                disabled={selectedUseCases.length === 0}
                className="w-full text-sm bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                data-testid="button-send-product-inquiry"
              >
                {inquiryType === "call" ? "Request a Call" : "Request More Information"}
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========== NEXT STEPS DIALOG ========== */}
      <Dialog open={implementOpen} onOpenChange={(open) => { setImplementOpen(open); if (!open) { setSowConfirmStep(false); setNextStepsPath("choose"); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-gray-900">
              {nextStepsPath === "choose" ? "Next Steps" : nextStepsPath === "os" ? "Success Request" : nextStepsPath === "partner" ? "Partner Engagement" : "Consulting Engagement"}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {implementRec || "Select how you'd like to proceed with this recommendation."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {nextStepsPath === "choose" && (() => {
              const detail = implementRec ? recommendationDetails[implementRec] : null;
              const isSmall = detail?.size === "Small";
              const consultingRecommended = !isSmall && !!detail;
              return (
                <>
                  <p className="text-xs text-gray-500">Choose your implementation path:</p>
                  <div className="grid grid-cols-3 gap-3">
                    <button
                      onClick={() => !consultingRecommended && setNextStepsPath("os")}
                      disabled={consultingRecommended}
                      className={`p-4 rounded-xl border text-left transition-all ${consultingRecommended ? 'opacity-40 cursor-not-allowed border-gray-100 bg-background/30' : `hover:scale-[1.02] ${isSmall ? 'border-primary/40 bg-primary/10 hover:bg-primary/15' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'}`}`}
                      data-testid="button-choose-os"
                    >
                      <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center mb-3">
                        <Zap className="w-4 h-4 text-primary" />
                      </div>
                      <p className="text-xs font-semibold text-gray-900 mb-1">Success</p>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Token-based delivery for smaller scope items</p>
                      {isSmall && <p className="text-[10px] text-primary font-semibold mt-2">Recommended</p>}
                      {consultingRecommended && <p className="text-[10px] text-gray-500 mt-2">Not available</p>}
                    </button>
                    <button
                      onClick={() => setNextStepsPath("consulting")}
                      className={`p-4 rounded-xl border text-left transition-all hover:scale-[1.02] ${consultingRecommended ? 'border-primary/40 bg-primary/10 hover:bg-primary/15' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'}`}
                      data-testid="button-choose-consulting"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-500/20 flex items-center justify-center mb-3">
                        <Users className="w-4 h-4 text-blue-600" />
                      </div>
                      <p className="text-xs font-semibold text-gray-900 mb-1">Consulting</p>
                      <p className="text-[10px] text-gray-500 leading-relaxed">IFS-led managed Statement of Work delivery</p>
                      {consultingRecommended && <p className="text-[10px] text-primary font-semibold mt-2">Recommended</p>}
                    </button>
                    <button
                      onClick={() => consultingRecommended && setNextStepsPath("partner")}
                      disabled={!consultingRecommended}
                      className={`p-4 rounded-xl border text-left transition-all ${!consultingRecommended ? 'opacity-40 cursor-not-allowed border-gray-100 bg-background/30' : 'border-amber-200 bg-amber-50 hover:bg-amber-100 hover:border-amber-300 hover:scale-[1.02]'}`}
                      data-testid="button-choose-partner"
                    >
                      <div className="w-9 h-9 rounded-lg bg-amber-500/20 flex items-center justify-center mb-3">
                        <Handshake className="w-4 h-4 text-amber-600" />
                      </div>
                      <p className="text-xs font-semibold text-gray-900 mb-1">Partner</p>
                      <p className="text-[10px] text-gray-500 leading-relaxed">Engage a certified IFS partner for delivery</p>
                      {!consultingRecommended && <p className="text-[10px] text-gray-500 mt-2">Available for larger scope</p>}
                      {consultingRecommended && <p className="text-[10px] text-amber-600 font-semibold mt-2">Available</p>}
                    </button>
                  </div>
                </>
              );
            })()}

            {nextStepsPath === "os" && (() => {
              const detail = implementRec ? recommendationDetails[implementRec] : null;
              const tokens = detail?.osTokenEstimate || 500;
              return !sowConfirmStep ? (
                <>
                  <div className="p-5 rounded-xl bg-primary/5 border border-primary/20">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                        <Zap className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Success Delivery</p>
                        <p className="text-[10px] text-gray-500">Token-based implementation via your Success balance</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">Estimated Tokens</p>
                        <p className="text-2xl font-bold text-primary">{tokens.toLocaleString()}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">Delivery Time</p>
                        <p className="text-2xl font-bold text-blue-600">2–4 wks</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-900 mb-2">What's Included</p>
                    <div className="space-y-2">
                      {["Configuration & setup by IFS delivery team", "Testing & validation", "Knowledge transfer & documentation", "2-week post-delivery support"].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <p className="text-xs text-gray-600">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={() => setNextStepsPath("choose")} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Back</Button>
                    <Button
                      onClick={() => setSowConfirmStep(true)}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-confirm-os"
                    >
                      Confirm & Send Request
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Confirm OS Request</p>
                    <p className="text-xs text-gray-600 leading-relaxed mb-3">
                      You are requesting <span className="text-primary font-semibold">{tokens.toLocaleString()} tokens</span> for: <span className="text-blue-600 font-semibold">{implementRec}</span>
                    </p>
                    <p className="text-[10px] text-gray-500">This will be deducted from your Success token balance upon completion.</p>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={() => setSowConfirmStep(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Back</Button>
                    <Button
                      onClick={() => {
                        if (implementRec && !implementationItems.find(i => i.recTitle === implementRec)) {
                          const rec = recommendations?.find(r => r.title === implementRec);
                          setImplementationItems(prev => [...prev, { recTitle: implementRec, route: "Success", businessOwner: rec?.owner || "TBC", ifsOwner: "Sarah Mitchell", stage: "Requested", estimatedCompletion: "TBC" }]);
                        }
                        setImplementOpen(false); setSowConfirmStep(false); setNextStepsPath("choose"); toast({ title: "Success request submitted", description: `Your Success request for ${tokens.toLocaleString()} tokens has been sent to your delivery team.` });
                      }}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-submit-os"
                    >
                      Submit Request
                    </Button>
                  </div>
                </div>
              );
            })()}

            {nextStepsPath === "partner" && (() => {
              const detail = implementRec ? recommendationDetails[implementRec] : null;
              const rawEstimate = detail?.consultingEstimate;
              const timelineLabel = rawEstimate ? rawEstimate.timeline : "10–16 weeks";
              const sizeLabel = detail?.size || "Medium";
              const sizeToEffort: Record<string, string> = { Small: "2–4 weeks / 1–2 consultants", Medium: "6–12 weeks / 2–4 consultants", Large: "12–24 weeks / 4–8 consultants" };
              const effortLabel = sizeToEffort[sizeLabel] || sizeToEffort["Medium"];
              const phases = rawEstimate ? rawEstimate.phases : implementationEstimate.phases;
              const requirementItems = [
                `Scope: ${implementRec}`,
                `Estimated size: ${sizeLabel}`,
                `Indicative timeline: ${timelineLabel}`,
                ...(phases.slice(0, 3).map(p => `${p.phase}: ${p.detail}`)),
              ];
              return !sowConfirmStep ? (
                <>
                  <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-300/40">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                        <Handshake className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Partner Engagement</p>
                        <p className="text-[10px] text-gray-500">Certified IFS partner-led delivery</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">Indicative Size</p>
                        <p className="text-xl font-bold text-amber-600">{sizeLabel}</p>
                        <p className="text-[10px] text-gray-500 mt-0.5">{effortLabel}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">Indicative Timeline</p>
                        <p className="text-xl font-bold text-blue-600">{timelineLabel}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                      <Info className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-amber-700 leading-relaxed">Estimate only — subject to detailed estimate from Partner</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-900 mb-2">Requirements Summary</p>
                    <div className="space-y-2">
                      {requirementItems.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                          <p className="text-[11px] text-gray-600 leading-relaxed">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={() => setNextStepsPath("choose")} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Back</Button>
                    <Button
                      onClick={() => setSowConfirmStep(true)}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-request-partner"
                    >
                      Engage Partner
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-300/40">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Confirm Partner Engagement</p>
                    <p className="text-xs text-gray-600 leading-relaxed mb-3">
                      A notification will be sent to your assigned <span className="text-amber-600 font-semibold">IFS Partner</span> and the <span className="text-primary font-semibold">IFS account team</span> with the requirements summary for:
                    </p>
                    <p className="text-sm font-semibold text-blue-600 mb-3">{implementRec}</p>
                    <div className="text-xs text-gray-500 space-y-1">
                      <p>Indicative size: <span className="font-medium text-gray-700">{sizeLabel}</span></p>
                      <p>Indicative timeline: <span className="font-medium text-gray-700">{timelineLabel}</span></p>
                    </div>
                    <div className="flex items-start gap-2 p-2.5 rounded-lg bg-amber-50 border border-amber-200 mt-3">
                      <Info className="w-3 h-3 text-amber-500 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-amber-700">Estimate only — subject to detailed estimate from Partner</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={() => setSowConfirmStep(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Back</Button>
                    <Button
                      onClick={() => {
                        if (implementRec && !implementationItems.find(i => i.recTitle === implementRec)) {
                          const rec = recommendations?.find(r => r.title === implementRec);
                          setImplementationItems(prev => [...prev, { recTitle: implementRec, route: "Partner", businessOwner: rec?.owner || "TBC", ifsOwner: "Partner + IFS Team", stage: "Requested", estimatedCompletion: "TBC" }]);
                        }
                        setImplementOpen(false); setSowConfirmStep(false); setNextStepsPath("choose");
                        toast({ title: "Partner notified", description: `Notification sent to your IFS Partner and account team for: ${implementRec}. They will be in touch to confirm a detailed estimate.` });
                      }}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-confirm-partner"
                    >
                      Confirm & Notify
                    </Button>
                  </div>
                </div>
              );
            })()}

            {nextStepsPath === "consulting" && (() => {
              const detail = implementRec ? recommendationDetails[implementRec] : null;
              const rawEstimate = detail?.consultingEstimate;
              const costLabel = rawEstimate ? rawEstimate.cost : implementationEstimate.cost.label;
              const timelineLabel = rawEstimate ? rawEstimate.timeline : implementationEstimate.timeline.label;
              const phases = rawEstimate ? rawEstimate.phases : implementationEstimate.phases;
              return !sowConfirmStep ? (
                <>
                  <div className="p-5 rounded-xl bg-blue-500/5 border border-blue-500/20">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">Consulting Engagement</p>
                        <p className="text-[10px] text-gray-500">Managed delivery via Statement of Work</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">Estimated Cost</p>
                        <p className="text-xl font-bold text-emerald-600">{costLabel}</p>
                      </div>
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 text-center">
                        <p className="text-[10px] text-gray-500 uppercase mb-1">Timeline</p>
                        <p className="text-xl font-bold text-blue-600">{timelineLabel}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-900 mb-2">Delivery Phases</p>
                    <div className="space-y-2">
                      {phases.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <p className="text-xs font-medium text-gray-700">{item.phase}</p>
                              <span className="text-[10px] text-gray-500">{item.duration}</span>
                            </div>
                            <p className="text-[10px] text-gray-500">{item.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={() => setNextStepsPath("choose")} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Back</Button>
                    <Button
                      onClick={() => setSowConfirmStep(true)}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-request-sow"
                    >
                      Request Consulting SoW
                    </Button>
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <p className="text-sm font-semibold text-gray-900 mb-2">Confirm SoW Request</p>
                    <p className="text-xs text-gray-600 leading-relaxed mb-3">
                      You are about to request a Statement of Work for: <span className="text-blue-600 font-semibold">{implementRec}</span>
                    </p>
                    <div className="text-xs text-gray-500 space-y-1">
                      <p>Estimated cost: {costLabel}</p>
                      <p>Timeline: {timelineLabel}</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={() => setSowConfirmStep(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Back</Button>
                    <Button
                      onClick={() => {
                        if (implementRec && !implementationItems.find(i => i.recTitle === implementRec)) {
                          const rec = recommendations?.find(r => r.title === implementRec);
                          setImplementationItems(prev => [...prev, { recTitle: implementRec, route: "Consulting", businessOwner: rec?.owner || "TBC", ifsOwner: "James Carter", stage: "Requested", estimatedCompletion: "TBC" }]);
                        }
                        setImplementOpen(false); setSowConfirmStep(false); setNextStepsPath("choose"); toast({ title: "SoW request submitted", description: "Your request for a Consulting Statement of Work has been sent to your account team." });
                      }}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-confirm-sow"
                    >
                      Confirm Request
                    </Button>
                  </div>
                </div>
              );
            })()}
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== GET SUPPORT DIALOG ========== */}
      <Dialog open={supportDialogOpen} onOpenChange={setSupportDialogOpen}>
        <DialogContent className="bg-card border-gray-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-gray-900">
              {supportDialogType === "implementation" ? "Request Implementation Support" : supportDialogType === "expert" ? "Request Expert Review" : "Schedule a Discovery Call"}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {supportDialogType === "implementation" ? "Get hands-on support from our delivery team to accelerate your implementation." : supportDialogType === "expert" ? "Connect with a subject matter expert for specialised guidance." : "Book a discovery session to explore new capabilities and opportunities."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {supportDialogType === "implementation" && (
              <>
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <p className="text-xs font-semibold text-gray-900 mb-3">How would you like to proceed?</p>
                  <div className="space-y-2">
                    <button onClick={() => { setSupportDialogOpen(false); handleSectionChange('solutions'); }} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/40 transition-all text-left group" data-testid="button-support-recommendations">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">Review Recommendations</p>
                      <p className="text-[10px] text-gray-500">Browse your current recommendations and select Next Steps to request Success or Consulting delivery.</p>
                    </button>
                    <button onClick={() => { setSupportDialogOpen(false); setImplementRec(null); setNextStepsPath("choose"); setImplementOpen(true); }} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/40 transition-all text-left group" data-testid="button-support-new-request">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">New Implementation Request</p>
                      <p className="text-[10px] text-gray-500">Start a new request — choose between Success tokens or a Consulting Statement of Work.</p>
                    </button>
                    <button onClick={() => { setSupportDialogOpen(false); toast({ title: "Message sent", description: "Your CSM Sarah Mitchell has been notified. She'll reach out within 1 business day." }); }} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-primary/40 transition-all text-left group" data-testid="button-support-contact-csm">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">Contact Your CSM</p>
                      <p className="text-[10px] text-gray-500">Send a message to Sarah Mitchell (Customer Success Manager) to discuss your support needs.</p>
                    </button>
                  </div>
                </div>
              </>
            )}
            {supportDialogType === "expert" && (
              <>
                <div className="p-4 rounded-lg bg-emerald-500/5 border border-emerald-500/20">
                  <p className="text-xs font-semibold text-gray-900 mb-3">Select the type of expert you need:</p>
                  <div className="space-y-2">
                    {[
                      { title: "Technical Architect", desc: "Deep-dive into solution design, integrations, and technical architecture", icon: "🏗️", summary: "A Technical Architect will conduct a comprehensive review of your IFS solution design, integration patterns, and technical architecture, providing a detailed improvement and modernisation plan." },
                      { title: "Functional Consultant", desc: "Business process optimisation and module configuration guidance", icon: "⚙️", summary: "A Functional Consultant will analyse your current business processes against IFS best practices and identify configuration improvements to maximise platform value." },
                      { title: "Data & Analytics Specialist", desc: "Reporting, dashboards, data migration, and analytics strategy", icon: "📊", summary: "A Data & Analytics Specialist will review your current reporting and data strategy, identify gaps, and deliver an analytics improvement roadmap tailored to your business objectives." },
                      { title: "Change Management Advisor", desc: "User adoption, training strategy, and organisational change support", icon: "🎯", summary: "A Change Management Advisor will assess your user adoption metrics, identify barriers to effective system use, and create a structured training and engagement programme." },
                    ].map((expert) => (
                      <button key={expert.title} onClick={() => {
                        setSupportDialogOpen(false);
                        setSelectedCrimsService({
                          id: `expert-${expert.title.toLowerCase().replace(/\s+/g, '-')}`,
                          name: expert.title,
                          description: expert.desc,
                          agentSummary: "",
                          agentTokens: 0,
                          expertSummary: expert.summary,
                        });
                        setExpertConfirmed(false);
                        setExpertInitiativeMode("choose");
                        setExpertSelectedInitiative("");
                        setExpertNewInitName("");
                        setExpertDialogOpen(true);
                      }} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-emerald-500/40 transition-all text-left flex items-start gap-3 group" data-testid={`button-expert-${expert.title.toLowerCase().replace(/\s+/g, '-')}`}>
                        <span className="text-lg mt-0.5">{expert.icon}</span>
                        <div>
                          <p className="text-sm font-semibold text-gray-900 group-hover:text-emerald-600 transition-colors">{expert.title}</p>
                          <p className="text-[10px] text-gray-500">{expert.desc}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
            {supportDialogType === "discovery" && (
              <>
                <div className="p-4 rounded-lg bg-purple-500/5 border border-purple-500/20">
                  <p className="text-xs font-semibold text-gray-900 mb-3">What would you like to explore?</p>
                  <div className="space-y-2">
                    {[
                      { title: "New Module Discovery", desc: "Explore additional IFS modules and capabilities relevant to your business", action: "Schedule Module Walkthrough", summary: "A structured walkthrough of IFS modules relevant to your industry and business stage, helping you identify untapped capabilities that can deliver immediate operational value." },
                      { title: "Innovation Workshop", desc: "Explore AI, automation, and emerging technology opportunities with your IFS solution", action: "Schedule Innovation Session", summary: "A facilitated innovation session exploring AI, automation, and emerging technology opportunities within your IFS environment, mapped to your strategic objectives." },
                      { title: "Value Assessment", desc: "Review your current ROI and identify new value drivers for the next phase", action: "Schedule Value Review", summary: "A comprehensive value assessment reviewing your current IFS ROI, benchmarking against industry peers, and identifying new value drivers for the next phase of your digital journey." },
                      { title: "Roadmap Planning", desc: "Collaborative session to align your technology roadmap with business objectives", action: "Schedule Planning Session", summary: "A collaborative roadmap planning session with your account team to align your IFS technology roadmap with key business objectives and prioritise your next phase of investment." },
                    ].map((session) => (
                      <button key={session.title} onClick={() => {
                        setSupportDialogOpen(false);
                        setSelectedCrimsService({
                          id: `discovery-${session.title.toLowerCase().replace(/\s+/g, '-')}`,
                          name: session.title,
                          description: session.desc,
                          agentSummary: "",
                          agentTokens: 0,
                          expertSummary: session.summary,
                        });
                        setExpertConfirmed(false);
                        setExpertInitiativeMode("choose");
                        setExpertSelectedInitiative("");
                        setExpertNewInitName("");
                        setExpertDialogOpen(true);
                      }} className="w-full p-3 rounded-lg bg-gray-50 border border-gray-200 hover:border-purple-500/40 transition-all text-left group" data-testid={`button-discovery-${session.title.toLowerCase().replace(/\s+/g, '-')}`}>
                        <p className="text-sm font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">{session.title}</p>
                        <p className="text-[10px] text-gray-500 mb-2">{session.desc}</p>
                        <span className="text-[10px] font-semibold text-purple-600">{session.action} →</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== LAUNCH AGENT DIALOG ========== */}
      <Dialog open={agentDialogOpen} onOpenChange={setAgentDialogOpen}>
        <DialogContent className="bg-card border-gray-200 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 flex items-center gap-2">
              <Bot className="w-5 h-5 text-primary" />
              Launch Agent
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {selectedCrimsService?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedCrimsService && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Agent Summary</p>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedCrimsService.agentSummary}</p>
              </div>
              <div className="p-4 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Token Consumption</p>
                  <p className="text-2xl font-bold text-primary">{selectedCrimsService.agentTokens} <span className="text-sm font-normal text-gray-500">tokens</span></p>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setAgentDialogOpen(false)}
                  className="flex-1 px-4 py-2.5 bg-gray-50 text-gray-600 font-semibold text-sm rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                  data-testid="button-agent-cancel"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setAgentDialogOpen(false);
                    toast({ title: "Agent launched", description: `${selectedCrimsService.name} agent is now running. You'll be notified when the analysis is complete.` });
                  }}
                  className="flex-1 px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-lg"
                  data-testid="button-agent-confirm"
                >
                  Confirm & Launch
                </button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========== DELETE CONFIRMATION DIALOG ========== */}
      <Dialog open={!!deleteRecId || deleteImplIdx !== null} onOpenChange={(open) => { if (!open) { setDeleteRecId(null); setDeleteImplIdx(null); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-sm" data-testid="dialog-delete-confirm">
          <DialogHeader>
            <DialogTitle className="text-gray-900 flex items-center gap-2">
              <Trash2 className="w-4 h-4 text-red-500" />
              {deleteRecId ? "Remove Recommendation" : "Remove Implementation"}
            </DialogTitle>
          </DialogHeader>
          <div className="py-2">
            <p className="text-sm text-gray-600 leading-relaxed">
              {deleteRecId
                ? `Are you sure you want to remove "${recommendations.find(r => r.id === deleteRecId)?.title ?? "this recommendation"}" from the tracker? This action cannot be undone.`
                : deleteImplIdx !== null
                ? `Are you sure you want to remove "${implementationItems[deleteImplIdx]?.recTitle ?? "this item"}" from the implementation progress tracker?`
                : ""}
            </p>
          </div>
          <div className="flex gap-3 justify-end pt-1">
            <Button
              variant="ghost"
              onClick={() => { setDeleteRecId(null); setDeleteImplIdx(null); }}
              className="text-gray-500 hover:text-gray-900"
              data-testid="button-delete-cancel"
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (deleteRecId) {
                  deleteRecommendationMutation.mutate(deleteRecId);
                } else if (deleteImplIdx !== null) {
                  setImplementationItems(prev => prev.filter((_, i) => i !== deleteImplIdx));
                  setDeleteImplIdx(null);
                  toast({ title: "Item removed", description: "The implementation item has been removed from tracking." });
                }
              }}
              disabled={deleteRecommendationMutation.isPending}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold shadow-lg"
              data-testid="button-delete-confirm"
            >
              {deleteRecommendationMutation.isPending ? "Removing…" : "Remove"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== INITIATIVE DETAIL PANEL ========== */}
      {(() => {
        const init = initiatives.find(i => i.id === initiativePanelId);
        if (!init) return null;

        type AgentEntry = { name: string; icon: React.ComponentType<{ className?: string }>; color: string; tag: string };
        const agentMap: Record<string, AgentEntry[]> = {
          "ERP Core Module": [
            { name: "Process Optimiser", icon: Workflow, color: "from-emerald-500 to-green-500", tag: "Efficiency" },
            { name: "Embedded AI", icon: Brain, color: "from-violet-500 to-purple-500", tag: "AI Native" },
            { name: "Risk Sentinel", icon: Shield, color: "from-red-500 to-rose-500", tag: "Risk" },
          ],
          "Analytics Suite": [
            { name: "Data Insights Engine", icon: BarChart3, color: "from-cyan-500 to-blue-500", tag: "Analytics" },
            { name: "Report Builder", icon: FileText, color: "from-indigo-500 to-blue-500", tag: "Reporting" },
            { name: "Nexus Black", icon: Sparkles, color: "from-slate-600 to-gray-700", tag: "Intelligence" },
          ],
          "Mobile Platform": [
            { name: "Digital Worker", icon: Bot, color: "from-violet-500 to-indigo-500", tag: "Automation" },
            { name: "Connected Worker", icon: Users, color: "from-cyan-500 to-teal-500", tag: "Collaboration" },
          ],
          "API Gateway": [
            { name: "Risk Sentinel", icon: Shield, color: "from-red-500 to-rose-500", tag: "Risk" },
            { name: "Process Optimiser", icon: Workflow, color: "from-emerald-500 to-green-500", tag: "Efficiency" },
          ],
          "Data Warehouse": [
            { name: "Data Insights Engine", icon: BarChart3, color: "from-cyan-500 to-blue-500", tag: "Analytics" },
            { name: "Value Tracker", icon: TrendingUp, color: "from-amber-500 to-yellow-500", tag: "Value" },
          ],
          "Cost  Optimisation": [
            { name: "Value Tracker", icon: TrendingUp, color: "from-amber-500 to-yellow-500", tag: "Value" },
            { name: "Challenge Analyst", icon: Lightbulb, color: "from-orange-500 to-amber-500", tag: "Analysis" },
            { name: "Process Optimiser", icon: Workflow, color: "from-emerald-500 to-green-500", tag: "Efficiency" },
          ],
        };

        const ownerMap: Record<string, string> = {
          "Completed": "Sarah Mitchell",
          "In Progress": "James Carter",
          "Planned": "Mark Davidson",
        };
        const tokenMap: Record<string, number> = { XL: 850, L: 650, M: 400, S: 200 };
        const tokens = tokenMap[init.size] ?? 300;
        const agents: AgentEntry[] = agentMap[init.name] ?? [
          { name: "Process Optimiser", icon: Workflow, color: "from-emerald-500 to-green-500", tag: "Efficiency" },
          { name: "Value Tracker", icon: TrendingUp, color: "from-amber-500 to-yellow-500", tag: "Value" },
        ];
        const owner = ownerMap[init.status] ?? "Sarah Mitchell";

        const keywords = init.name.toLowerCase().split(/\s+/).filter((w: string) => w.length > 3);
        const linkedRecs = recommendations.filter((r: Recommendation) =>
          keywords.some((kw: string) => r.title.toLowerCase().includes(kw) || r.description.toLowerCase().includes(kw))
        ).slice(0, 3);

        const quarterLabel = (q: number) => `Q${q + 1} 2026`;
        const startLabel = quarterLabel(init.startQ);
        const endLabel = init.duration > 1 ? quarterLabel(init.startQ + init.duration - 1) : startLabel;
        const timelineLabel = init.duration > 1 ? `${startLabel} – ${endLabel}` : startLabel;

        const progressMap: Record<string, number> = { Completed: 100, "In Progress": 60, Planned: 10 };
        const progress = progressMap[init.status] ?? 10;

        const statusBadgeClass = init.status === "Completed"
          ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
          : init.status === "In Progress"
          ? "bg-primary/20 text-primary border-primary/30"
          : "bg-amber-500/20 text-amber-300 border-amber-500/30";

        const barFill = init.status === "Completed" ? "bg-emerald-500"
          : init.status === "In Progress" ? "bg-primary" : "bg-amber-500";

        const sizeLabel: Record<string, string> = { XL: "Extra Large", L: "Large", M: "Medium", S: "Small" };

        return (
          <Dialog open={!!initiativePanelId} onOpenChange={(open) => { if (!open) setInitiativePanelId(null); }}>
            <DialogContent className="bg-card border-gray-200 max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="dialog-initiative-detail">
              <DialogHeader>
                <DialogTitle className="text-gray-900 flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-lg leading-tight">{init.name}</span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${statusBadgeClass}`}>{init.status}</span>
                  <span className="text-[11px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded border border-gray-200">{init.size}</span>
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-5 pt-1">
                {/* Overview */}
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-4 space-y-4">
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Overview</h4>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">Timeline</p>
                      <p className="text-sm font-semibold text-gray-900">{timelineLabel}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">Duration</p>
                      <p className="text-sm font-semibold text-gray-900">{init.duration} Quarter{init.duration > 1 ? "s" : ""}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">Owner</p>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shrink-0">
                          <span className="text-[9px] font-bold text-white">{owner.split(" ").map((n: string) => n[0]).join("")}</span>
                        </div>
                        <p className="text-sm font-semibold text-gray-900">{owner}</p>
                      </div>
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">Size</p>
                      <p className="text-sm font-semibold text-gray-900">{sizeLabel[init.size] ?? init.size}</p>
                    </div>
                  </div>
                  {init.description && (
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1">Description</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{init.description}</p>
                    </div>
                  )}
                  <div>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-1.5">
                      <span>Progress</span>
                      <span className="font-semibold text-gray-500">{progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className={`h-full ${barFill} rounded-full transition-all`} style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                </div>

                {/* Agents & Activators */}
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">Agents & Activators</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {agents.map((agent, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200" data-testid={`initiative-agent-${idx}`}>
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${agent.color} flex items-center justify-center shrink-0 shadow-lg`}>
                          <agent.icon className="w-4 h-4 text-white" />
                        </div>
                        <p className="text-sm font-semibold text-gray-900 flex-1 min-w-0">{agent.name}</p>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-primary/15 text-primary border border-primary/25 shrink-0">{agent.tag}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Linked Recommendations */}
                <div>
                  <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-3">Linked Recommendations</h4>
                  {linkedRecs.length > 0 ? (
                    <div className="space-y-2">
                      {linkedRecs.map((rec: Recommendation) => (
                        <div key={rec.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200" data-testid={`initiative-rec-${rec.id}`}>
                          <CheckCircle2 className={`w-4 h-4 mt-0.5 shrink-0 ${rec.status === "Accepted" ? "text-emerald-600" : rec.status === "Rejected" ? "text-red-500" : "text-amber-600"}`} />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 leading-tight">{rec.title}</p>
                            <p className="text-[10px] text-gray-500 mt-0.5">{rec.impact} · {rec.timeline}</p>
                          </div>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded shrink-0 ${
                            rec.status === "Accepted" ? "bg-emerald-500/20 text-emerald-300" :
                            rec.status === "Rejected" ? "bg-red-500/20 text-red-300" :
                            "bg-amber-500/20 text-amber-300"
                          }`}>{rec.status}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic px-1">No linked recommendations for this initiative yet.</p>
                  )}
                </div>

                {/* Tokens Consumed */}
                <div className="bg-gradient-to-r from-primary/15 to-violet-800/15 rounded-xl border border-primary/25 p-4 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center shrink-0 shadow-lg">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-0.5">Tokens Consumed</p>
                    <p className="text-2xl font-bold text-gray-900">{tokens.toLocaleString()}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[10px] text-gray-500 mb-0.5">Allocation</p>
                    <p className="text-sm font-bold text-primary">{Math.round(tokens * 1.2).toLocaleString()} total</p>
                    <p className="text-[10px] text-emerald-600 mt-0.5">{Math.round((tokens / (tokens * 1.2)) * 100)}% utilised</p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        );
      })()}

      {/* ========== REQUEST EXPERT DIALOG ========== */}
      <Dialog open={expertDialogOpen} onOpenChange={(open) => { setExpertDialogOpen(open); if (!open) { setExpertConfirmed(false); setExpertInitiativeMode("choose"); setExpertTokenEstimate(200); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-md">
          <DialogHeader>
            <DialogTitle className="text-gray-900 flex items-center gap-2">
              <UserCircle className="w-5 h-5 text-primary" />
              Request Expert
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {selectedCrimsService?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedCrimsService && !expertConfirmed && (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Request Summary</p>
                <p className="text-sm text-gray-700 leading-relaxed">{selectedCrimsService.expertSummary}</p>
              </div>

              <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-gray-500 uppercase">Token Estimate</p>
                  <div className="flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-primary" />
                    <span className="text-lg font-bold text-gray-900">{expertTokenEstimate}</span>
                    <span className="text-xs text-gray-500">tokens</span>
                  </div>
                </div>
                <input
                  type="range"
                  min={200}
                  max={1000}
                  step={50}
                  value={expertTokenEstimate}
                  onChange={(e) => setExpertTokenEstimate(Number(e.target.value))}
                  className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-violet-500 bg-gray-100"
                  data-testid="slider-expert-tokens"
                />
                <div className="flex justify-between text-[10px] text-gray-500">
                  <span>200</span>
                  <span>500</span>
                  <span>1,000</span>
                </div>
                <p className="text-[10px] text-gray-500 leading-relaxed">Estimated tokens required for this expert engagement. Your CSM will confirm the final allocation before work begins.</p>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Link to Initiative</p>
                {expertInitiativeMode === "choose" && (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setExpertInitiativeMode("existing")}
                      className="px-3 py-2.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200 hover:border-primary/40 hover:bg-primary/10 transition-all"
                      data-testid="button-expert-existing-initiative"
                    >
                      Add to Existing Initiative
                    </button>
                    <button
                      onClick={() => setExpertInitiativeMode("new")}
                      className="px-3 py-2.5 rounded-lg text-xs font-semibold bg-gray-50 text-gray-600 border border-gray-200 hover:border-primary/40 hover:bg-primary/10 transition-all"
                      data-testid="button-expert-new-initiative"
                    >
                      Create New Initiative
                    </button>
                  </div>
                )}
                {expertInitiativeMode === "existing" && (
                  <div className="space-y-2">
                    <select
                      value={expertSelectedInitiative}
                      onChange={(e) => setExpertSelectedInitiative(e.target.value)}
                      className="w-full appearance-none px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm text-gray-900 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all cursor-pointer"
                      data-testid="select-expert-initiative"
                    >
                      <option value="" className="bg-white text-gray-900">Select an initiative...</option>
                      {initiatives.map((init) => (
                        <option key={init.id} value={init.name} className="bg-white text-gray-900">{init.name}</option>
                      ))}
                    </select>
                    <button onClick={() => setExpertInitiativeMode("choose")} className="text-xs text-primary hover:text-primary/80 transition-colors">← Back</button>
                  </div>
                )}
                {expertInitiativeMode === "new" && (
                  <div className="space-y-2">
                    <input
                      type="text"
                      placeholder="New initiative name..."
                      value={expertNewInitName}
                      onChange={(e) => setExpertNewInitName(e.target.value)}
                      className="w-full px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-lg text-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all"
                      data-testid="input-expert-new-initiative"
                    />
                    <button onClick={() => setExpertInitiativeMode("choose")} className="text-xs text-primary hover:text-primary/80 transition-colors">← Back</button>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setExpertDialogOpen(false)}
                  className="flex-1 px-4 py-2.5 bg-gray-50 text-gray-600 font-semibold text-sm rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
                  data-testid="button-expert-cancel"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    const initiativeName = expertInitiativeMode === "existing" ? expertSelectedInitiative : expertInitiativeMode === "new" ? expertNewInitName : "";
                    if (expertInitiativeMode !== "choose" && !initiativeName) {
                      toast({ title: "Please select or name an initiative", variant: "destructive" });
                      return;
                    }
                    setExpertConfirmed(true);
                    const recTitle = selectedCrimsService.name;
                    const existing = recommendations.find(r => r.title === recTitle);
                    if (!existing) {
                      apiRequest("POST", "/api/recommendations", {
                        title: recTitle,
                        status: "Requested",
                        stage: "Planned",
                        description: selectedCrimsService.description,
                        impact: "Assessment pending",
                        timeline: "TBC",
                        owner: "TBC",
                        targetDate: "TBC",
                      }).then(() => {
                        queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
                      });
                    }
                    if (expertInitiativeMode === "new" && expertNewInitName) {
                      apiRequest("POST", "/api/initiatives", {
                        name: expertNewInitName,
                        status: "Planned",
                        size: "M",
                        startQ: 2,
                        duration: 1,
                      }).then(() => {
                        queryClient.invalidateQueries({ queryKey: ["/api/initiatives"] });
                      });
                    }
                  }}
                  className="flex-1 px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-lg"
                  data-testid="button-expert-confirm"
                >
                  Confirm Request
                </button>
              </div>
            </div>
          )}
          {selectedCrimsService && expertConfirmed && (
            <div className="space-y-4">
              <div className="text-center py-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Request Submitted</h4>
                <p className="text-sm text-gray-500">Your expert request for <span className="text-gray-900 font-semibold">{selectedCrimsService.name}</span> has been submitted.</p>
                {(expertInitiativeMode === "existing" && expertSelectedInitiative) && (
                  <p className="text-xs text-gray-500 mt-2">Linked to initiative: <span className="text-primary">{expertSelectedInitiative}</span></p>
                )}
                {(expertInitiativeMode === "new" && expertNewInitName) && (
                  <p className="text-xs text-gray-500 mt-2">New initiative created: <span className="text-primary">{expertNewInitName}</span></p>
                )}
                <p className="text-xs text-gray-500 mt-2">This has been added to your Recommendations Tracker as "Requested".</p>
              </div>
              <button
                onClick={() => { setExpertDialogOpen(false); setExpertConfirmed(false); setExpertInitiativeMode("choose"); }}
                className="w-full px-4 py-2.5 bg-pink-600 hover:bg-pink-700 text-white font-semibold text-sm rounded-lg transition-colors shadow-lg"
                data-testid="button-expert-done"
              >
                Done
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========== EXEC SUMMARY DIALOG ========== */}
      <Dialog open={execSummaryOpen} onOpenChange={(open) => { setExecSummaryOpen(open); if (!open) { setSummaryStep("form"); setShareEmail(""); setShareSuccess(false); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-lg max-h-[90vh] flex flex-col overflow-hidden">
          <DialogHeader>
            <DialogTitle className="text-gray-900">
              {summaryStep === "form" ? "Executive Summary Generator" : "Summary Preview"}
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {summaryStep === "form"
                ? "Create a comprehensive summary of your key metrics and insights"
                : `${outputType === "memo" ? "Memo" : "QBR Deck"} · ${timeframe === "last-month" ? "Last Month" : timeframe === "last-quarter" ? "Last Quarter" : timeframe === "last-year" ? "Last Year" : "Custom Range"}`}
            </DialogDescription>
          </DialogHeader>

          {summaryStep === "form" ? (
            <div className="space-y-6 overflow-y-auto flex-1 pr-1">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">Timeframe</label>
                <div className="space-y-2">
                  {[
                    { value: "last-month", label: "Last Month" },
                    { value: "last-quarter", label: "Last Quarter" },
                    { value: "last-year", label: "Last Year" },
                    { value: "custom", label: "Custom Range" },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer transition-colors">
                      <input type="radio" name="timeframe" value={opt.value} checked={timeframe === opt.value} onChange={(e) => setTimeframe(e.target.value)} className="w-4 h-4" />
                      <span className="text-sm text-gray-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">Focus Areas</label>
                <div className="space-y-2">
                  {[
                    { id: "adoption", label: "Adoption Metrics" },
                    { id: "performance", label: "Performance Trends" },
                    { id: "recommendations", label: "Recommendations" },
                    { id: "risk", label: "Risk Assessment" },
                    { id: "value-impact", label: "Value Impact" },
                  ].map((area) => (
                    <label key={area.id} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer transition-colors">
                      <input
                        type="checkbox"
                        checked={focusAreas.includes(area.id)}
                        onChange={(e) => {
                          if (e.target.checked) setFocusAreas([...focusAreas, area.id]);
                          else setFocusAreas(focusAreas.filter(f => f !== area.id));
                        }}
                        className="w-4 h-4"
                        data-testid={`checkbox-focus-${area.id}`}
                      />
                      <span className="text-sm text-gray-700">{area.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">Output Type</label>
                <div className="space-y-2">
                  {[
                    { value: "memo", label: "Memo" },
                    { value: "qbr", label: "QBR Deck" },
                  ].map((opt) => (
                    <label key={opt.value} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer transition-colors">
                      <input type="radio" name="outputType" value={opt.value} checked={outputType === opt.value} onChange={(e) => setOutputType(e.target.value)} className="w-4 h-4" />
                      <span className="text-sm text-gray-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <Button onClick={() => setExecSummaryOpen(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">
                  Cancel
                </Button>
                <Button
                  onClick={() => setSummaryStep("preview")}
                  disabled={focusAreas.length === 0}
                  className="flex-1 bg-pink-600 hover:bg-pink-700 text-white shadow-lg disabled:opacity-40"
                  data-testid="button-generate-summary"
                >
                  Generate Summary
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4 overflow-y-auto flex-1 pr-1">
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 space-y-4 text-sm">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 mb-1">Executive Summary</p>
                  <p className="text-base font-bold text-gray-900">Customer Value Portal — {timeframe === "last-month" ? "Last Month" : timeframe === "last-quarter" ? "Last Quarter" : timeframe === "last-year" ? "Last Year" : "Custom Range"} Review</p>
                  <p className="text-[11px] text-gray-500 mt-0.5">Prepared for: Meridian Technologies · {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
                </div>
                <hr className="border-gray-200" />

                {focusAreas.includes("adoption") && (
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1.5">Adoption Metrics</p>
                    <p className="text-gray-600 leading-relaxed text-xs">Platform adoption reached 78% across 420 licensed users this period, up from 71% last quarter. Daily active usage averaged 327 sessions, with Core Reporting and Workflow Automation accounting for 65% of all activity. Three modules remain under 40% adoption — targeted enablement is recommended.</p>
                  </div>
                )}

                {focusAreas.includes("performance") && (
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1.5">Performance Trends</p>
                    <p className="text-gray-600 leading-relaxed text-xs">System performance improved markedly, with average page load times dropping to 1.2s (from 1.8s). API reliability held at 99.94% uptime. Workflow automation throughput rose 18% quarter-on-quarter, processing 14,320 tasks with an error rate of just 0.8%.</p>
                  </div>
                )}

                {focusAreas.includes("recommendations") && (
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1.5">Recommendations</p>
                    <p className="text-gray-600 leading-relaxed text-xs">Of the 10 active recommendations, 5 have been completed this period. 3 are currently accepted and in delivery, and 2 remain open for review. High-priority items include Mobile Field Service App deployment and the AI-assisted approval workflow initiative, both flagged for Q2 delivery.</p>
                  </div>
                )}

                {focusAreas.includes("risk") && (
                  <div>
                    <p className="text-xs font-semibold text-primary mb-1.5">Risk Assessment</p>
                    <p className="text-gray-600 leading-relaxed text-xs">Compliance score stands at 96.2%, with 7 active risk flags (down from 10). Three workflow configurations carry elevated error rates and require review. Licence utilisation at 78% remains healthy; no over-capacity risk is anticipated in the next 90 days.</p>
                  </div>
                )}

                {focusAreas.includes("value-impact") && (
                  <div>
                    <p className="text-xs font-semibold text-emerald-600 mb-1.5">Value Impact</p>
                    <p className="text-gray-600 leading-relaxed text-xs">Estimated productivity gain this period: <span className="text-emerald-600 font-semibold">£142,000</span> through workflow automation and reduced manual processing. Time-to-resolution improved by 25%, equating to approximately <span className="text-emerald-600 font-semibold">1,200 person-hours</span> reclaimed. Completed recommendations have contributed a combined ROI uplift of <span className="text-emerald-600 font-semibold">3.4×</span> against implementation cost. Projected annual value at current trajectory: <span className="text-emerald-600 font-semibold">£568,000</span>.</p>
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-gray-200 bg-background/30 p-4 space-y-3">
                <p className="text-xs font-semibold text-gray-900">Share this summary</p>
                {shareSuccess ? (
                  <div className="flex items-center gap-2 text-emerald-600 text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Summary shared successfully</span>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="email"
                      placeholder="Enter email address"
                      value={shareEmail}
                      onChange={(e) => setShareEmail(e.target.value)}
                      className="flex-1 bg-gray-100 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 placeholder:text-gray-500 outline-none focus:border-primary/50 transition-colors"
                      data-testid="input-share-email"
                    />
                    <Button
                      onClick={() => { if (shareEmail.includes("@")) { setShareSuccess(true); } }}
                      disabled={!shareEmail.includes("@")}
                      className="bg-pink-600 hover:bg-pink-700 text-white text-sm px-4 disabled:opacity-40"
                      data-testid="button-share-summary"
                    >
                      Share
                    </Button>
                  </div>
                )}
                <p className="text-[10px] text-gray-500">The recipient will receive a read-only link to this summary.</p>
              </div>

              <div className="flex gap-3 pt-1 border-t border-gray-200">
                <Button onClick={() => { setSummaryStep("form"); setShareEmail(""); setShareSuccess(false); }} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">
                  Back
                </Button>
                <Button onClick={() => { setExecSummaryOpen(false); setSummaryStep("form"); setShareEmail(""); setShareSuccess(false); }} className="flex-1 bg-pink-600 hover:bg-pink-700 text-white shadow-lg">
                  Done
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedFeature} onOpenChange={(open) => { if (!open) setSelectedFeature(null); }}>
        <DialogContent className="bg-card border-gray-200 max-w-2xl max-h-[85vh] overflow-y-auto">
          {selectedFeature && (() => {
            const featureDeepDive: Record<string, { metrics: Array<{ label: string; value: string; trend: string }>; insights: string[]; recommendations: string[] }> = {
              "Core Reporting": {
                metrics: [
                  { label: "Daily Active Users", value: "132", trend: "+8% this month" },
                  { label: "Reports Generated", value: "2,847", trend: "+12% vs last quarter" },
                  { label: "Avg Load Time", value: "1.2s", trend: "-15% improvement" },
                  { label: "Scheduled Reports", value: "94", trend: "Stable" },
                ],
                insights: [
                  "Dashboards are the most-used feature with 89% of active users accessing them daily",
                  "Data export usage has increased 22% since the Q4 training sessions",
                  "Custom report builder is used by only 18 users — potential for wider adoption",
                ],
                recommendations: [
                  "Promote custom report builder through targeted training for power users",
                  "Consider enabling self-service analytics for department heads",
                  "Review scheduled report relevancy — 12 reports have zero opens in 30 days",
                ],
              },
              "Workflow Automation": {
                metrics: [
                  { label: "Active Workflows", value: "67", trend: "+5 this month" },
                  { label: "Tasks Automated", value: "14,320", trend: "+18% vs last quarter" },
                  { label: "Avg Resolution Time", value: "2.4hrs", trend: "-25% improvement" },
                  { label: "Error Rate", value: "0.8%", trend: "-0.3% improvement" },
                ],
                insights: [
                  "Approval chains account for 45% of all automated workflows",
                  "Task routing efficiency has improved by 25% since the last configuration update",
                  "3 workflows have been flagged for high error rates in the past 14 days",
                ],
                recommendations: [
                  "Audit the 3 high-error workflows and apply corrective configuration",
                  "Expand automated alerts to cover supply chain exception scenarios",
                  "Implement workflow versioning to track and rollback changes safely",
                ],
              },
              "Compliance & Audit": {
                metrics: [
                  { label: "Audit Checks Run", value: "1,890", trend: "+9% this month" },
                  { label: "Compliance Score", value: "96.2%", trend: "+1.4% improvement" },
                  { label: "Risk Flags", value: "7", trend: "-3 vs last month" },
                  { label: "Policy Updates", value: "12", trend: "3 pending review" },
                ],
                insights: [
                  "Automated risk flagging caught 3 critical issues before they escalated",
                  "Audit trail completeness has reached 98.7% across all modules",
                  "Two departments have not completed their quarterly compliance review",
                ],
                recommendations: [
                  "Follow up with Operations and Finance on overdue compliance reviews",
                  "Enable real-time compliance alerts for high-risk transaction categories",
                  "Schedule a compliance framework review for Q2 planning",
                ],
              },
              "Document Mgmt": {
                metrics: [
                  { label: "Documents Stored", value: "8,420", trend: "+340 this month" },
                  { label: "Active Collaborators", value: "68", trend: "+12 vs last month" },
                  { label: "Template Usage", value: "23%", trend: "Low adoption" },
                  { label: "Version Conflicts", value: "4", trend: "-2 vs last month" },
                ],
                insights: [
                  "Version control is well-adopted but template library usage remains at 23%",
                  "Collaboration features are growing but limited to 3 departments",
                  "14 document types lack standardised templates, leading to inconsistency",
                ],
                recommendations: [
                  "Create department-specific template packs to drive adoption",
                  "Run a training session on collaborative editing features",
                  "Implement mandatory template usage for SOW and contract documents",
                ],
              },
              "Predictive Analytics": {
                metrics: [
                  { label: "Models Active", value: "8", trend: "Stable" },
                  { label: "Predictions Generated", value: "1,240", trend: "+15% this quarter" },
                  { label: "Accuracy Rate", value: "87.3%", trend: "+2.1% improvement" },
                  { label: "Scenario Plans", value: "2", trend: "Underutilised" },
                ],
                insights: [
                  "Demand forecasting models show 87.3% accuracy — above industry benchmark",
                  "Only 2 scenario plans have been created vs the 12 available templates",
                  "Advanced what-if modelling has not been activated by any user",
                ],
                recommendations: [
                  "Host a workshop on scenario planning for Operations and Finance teams",
                  "Activate what-if modelling and pair with a dedicated analyst",
                  "Integrate predictive outputs into executive dashboard for visibility",
                ],
              },
              "API Integrations": {
                metrics: [
                  { label: "Active Connectors", value: "4", trend: "Stable" },
                  { label: "API Calls / Day", value: "12,800", trend: "+6% this month" },
                  { label: "Failed Calls", value: "0.3%", trend: "Stable" },
                  { label: "Pending Integrations", value: "3", trend: "IoT, Logistics, HR" },
                ],
                insights: [
                  "ERP and CRM connectors are processing reliably with 99.7% success rate",
                  "IoT sensor feed integration is scoped but not yet configured",
                  "Third-party logistics API could reduce manual data entry by 60%",
                ],
                recommendations: [
                  "Prioritise IoT gateway integration to support predictive maintenance",
                  "Scope logistics API connector to automate shipment tracking",
                  "Plan HR system integration for unified workforce analytics",
                ],
              },
              "Mobile Access": {
                metrics: [
                  { label: "Mobile Users", value: "22", trend: "-3 vs last month" },
                  { label: "Sessions / Week", value: "87", trend: "Low engagement" },
                  { label: "Push Notifications", value: "Disabled", trend: "Not configured" },
                  { label: "Offline Sync", value: "Inactive", trend: "Not enabled" },
                ],
                insights: [
                  "Field teams have limited adoption — only 22 of 380 eligible users are active",
                  "Push notifications and offline mode are available but remain unconfigured",
                  "Mobile session duration averages just 2.1 minutes vs 12 minutes on desktop",
                ],
                recommendations: [
                  "Enable push notifications for critical alerts and task assignments",
                  "Activate offline sync for field teams with intermittent connectivity",
                  "Run a pilot programme with 50 field engineers to drive adoption",
                ],
              },
              "Customer Portal": {
                metrics: [
                  { label: "Portal Users", value: "14", trend: "Low" },
                  { label: "Self-Service Rate", value: "8%", trend: "Below target" },
                  { label: "Ticket Deflection", value: "12%", trend: "+3% this quarter" },
                  { label: "CSAT Score", value: "3.8/5", trend: "Needs improvement" },
                ],
                insights: [
                  "Self-service portal is configured but has not been promoted to customers",
                  "Only 8% of support queries are resolved through self-service",
                  "Knowledge base has 45 articles but 60% are outdated",
                ],
                recommendations: [
                  "Launch customer portal awareness campaign with key accounts",
                  "Update knowledge base articles and add video guides",
                  "Implement chatbot to handle common queries and improve deflection",
                ],
              },
              "Adv. Scheduling": {
                metrics: [
                  { label: "Active Users", value: "9", trend: "Very low" },
                  { label: "Schedules Created", value: "34", trend: "Minimal usage" },
                  { label: "Resource Utilisation", value: "Not tracked", trend: "Not configured" },
                  { label: "Capacity Models", value: "0", trend: "Not started" },
                ],
                insights: [
                  "Resource planner and capacity modelling are available but not yet rolled out",
                  "Only 9 users have accessed the module, primarily for basic schedule views",
                  "No capacity models have been created despite being available since deployment",
                ],
                recommendations: [
                  "Engage Operations leadership to define scheduling requirements",
                  "Build initial capacity models for the top 3 production facilities",
                  "Assign a scheduling champion in each facility to drive adoption",
                ],
              },
            };
            const data = featureDeepDive[selectedFeature.module] || featureDeepDive["Core Reporting"];
            return (
              <>
                <DialogHeader>
                  <DialogTitle className="text-gray-900 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg ${
                      selectedFeature.status === "High" ? "bg-emerald-500/20" :
                      selectedFeature.status === "Medium" ? "bg-amber-500/20" : "bg-red-500/20"
                    }`}>
                      <BarChart3 className={`w-5 h-5 ${
                        selectedFeature.status === "High" ? "text-emerald-600" :
                        selectedFeature.status === "Medium" ? "text-amber-600" : "text-red-500"
                      }`} />
                    </div>
                    <div>
                      <span className="text-lg">{selectedFeature.module}</span>
                      <p className="text-xs text-gray-500 font-normal mt-0.5">{selectedFeature.detail}</p>
                    </div>
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-6 mt-4">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Usage Overview</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        selectedFeature.status === "High" ? "bg-emerald-500/20 text-emerald-700" :
                        selectedFeature.status === "Medium" ? "bg-amber-500/20 text-amber-700" :
                        "bg-red-500/20 text-red-700"
                      }`}>{selectedFeature.status} Usage — {selectedFeature.usage}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-4">
                      <div
                        className={`h-full rounded-full transition-all ${
                          selectedFeature.status === "High" ? "bg-emerald-500" :
                          selectedFeature.status === "Medium" ? "bg-amber-500" : "bg-red-500"
                        }`}
                        style={{ width: `${selectedFeature.usage}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Key Metrics</h4>
                    <div className="grid grid-cols-2 gap-3">
                      {data.metrics.map((m, i) => (
                        <div key={i} className="p-3 rounded-lg bg-gray-50 border border-gray-200">
                          <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">{m.label}</p>
                          <p className="text-sm font-semibold text-gray-900">{m.value}</p>
                          <p className="text-[10px] text-gray-500 mt-0.5">{m.trend}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Insights</h4>
                    <div className="space-y-2">
                      {data.insights.map((insight, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200">
                          <Zap className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-600 leading-relaxed">{insight}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Recommendations</h4>
                    <div className="space-y-2">
                      {data.recommendations.map((rec, i) => (
                        <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50 border border-gray-200">
                          <Target className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <p className="text-sm text-gray-600 leading-relaxed">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <Button
                      onClick={() => {
                        toast({ title: "Review Requested", description: `A review of ${selectedFeature.module} has been sent to your CSM.` });
                        setSelectedFeature(null);
                      }}
                      className="flex-1 h-10 text-xs bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                      data-testid="button-review-csm"
                    >
                      Review with CSM
                    </Button>
                    <Button
                      onClick={() => {
                        const featureName = selectedFeature?.module || "Feature";
                        setSelectedFeature(null);
                        setSelectedCrimsService({
                          id: `feature-expert-${featureName.toLowerCase().replace(/\s+/g, '-')}`,
                          name: `Expert Review: ${featureName}`,
                          description: `In-depth expert review of the ${featureName} module usage, health, and optimisation opportunities.`,
                          agentSummary: "",
                          agentTokens: 0,
                          expertSummary: `An IFS expert will conduct a focused review of your ${featureName} module, analysing current usage patterns, configuration gaps, and adoption barriers — delivering a prioritised set of recommendations to maximise value.`,
                        });
                        setExpertConfirmed(false);
                        setExpertInitiativeMode("choose");
                        setExpertSelectedInitiative("");
                        setExpertNewInitName("");
                        setExpertDialogOpen(true);
                      }}
                      className="flex-1 h-10 text-xs bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold shadow-lg"
                      data-testid="button-request-expert-review"
                    >
                      Request Expert Review
                    </Button>
                  </div>
                </div>
              </>
            );
          })()}
        </DialogContent>
      </Dialog>

      {/* ========== EXPLORE KPI's DIALOG ========== */}
      <Dialog open={exploreKpiOpen} onOpenChange={(open) => { if (!open) { setExploreKpiOpen(false); setWizardSelectedKpis([]); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-lg max-h-[85vh] flex flex-col" data-testid="dialog-explore-kpis">
          <DialogHeader>
            <DialogTitle className="text-gray-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Explore KPI's
            </DialogTitle>
            <DialogDescription className="text-gray-500">
              {kpiWizardStep === "industry" && "Step 1 of 3 — Select your industry"}
              {kpiWizardStep === "subIndustry" && "Step 2 of 3 — Select your sub-industry"}
              {kpiWizardStep === "kpis" && "Step 3 of 3 — Select the KPIs you want to track"}
            </DialogDescription>
          </DialogHeader>

          {/* Step indicators */}
          <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
            {(["industry", "subIndustry", "kpis"] as const).map((step, idx) => (
              <div key={step} className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold ${
                  kpiWizardStep === step ? "bg-primary text-white" :
                  (idx < ["industry", "subIndustry", "kpis"].indexOf(kpiWizardStep)) ? "bg-emerald-500 text-white" :
                  "bg-gray-100 text-gray-500"
                }`}>{idx < ["industry", "subIndustry", "kpis"].indexOf(kpiWizardStep) ? "✓" : idx + 1}</div>
                <span className={`text-xs ${kpiWizardStep === step ? "text-gray-900 font-semibold" : "text-gray-500"}`}>
                  {step === "industry" ? "Industry" : step === "subIndustry" ? "Sub-Industry" : "KPIs"}
                </span>
                {idx < 2 && <div className="w-6 h-px bg-gray-200" />}
              </div>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 py-1">
            {/* Step 1: Industry */}
            {kpiWizardStep === "industry" && kpiLibrary.map((ind) => (
              <button
                key={ind.id}
                onClick={() => { setWizardIndustry(ind.id); setKpiWizardStep("subIndustry"); }}
                className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 hover:border-primary/40 hover:bg-primary/5 transition-all text-left group"
                data-testid={`kpi-industry-${ind.id}`}
              >
                <span className="text-2xl">{ind.icon}</span>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{ind.name}</p>
                  <p className="text-[10px] text-gray-500">{ind.subIndustries.length} sub-industries · {ind.subIndustries.reduce((a, s) => a + s.kpis.length, 0)} KPIs available</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
              </button>
            ))}

            {/* Step 2: Sub-industry */}
            {kpiWizardStep === "subIndustry" && (() => {
              const industry = kpiLibrary.find(i => i.id === wizardIndustry);
              if (!industry) return null;
              return industry.subIndustries.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => { setWizardSubIndustry(sub.id); setKpiWizardStep("kpis"); }}
                  className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 bg-gray-50 hover:border-primary/40 hover:bg-primary/5 transition-all text-left group"
                  data-testid={`kpi-subindustry-${sub.id}`}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <BarChart3 className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors">{sub.name}</p>
                    <p className="text-[10px] text-gray-500">{sub.kpis.length} KPIs available</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                </button>
              ));
            })()}

            {/* Step 3: KPI selection */}
            {kpiWizardStep === "kpis" && (() => {
              const industry = kpiLibrary.find(i => i.id === wizardIndustry);
              const sub = industry?.subIndustries.find(s => s.id === wizardSubIndustry);
              if (!sub) return null;
              const alreadyTracked = new Set(trackedKpis.map(t => t.kpiId));
              return (
                <>
                  {sub.kpis.map((kpi) => {
                    const isTracked = alreadyTracked.has(kpi.id);
                    const isSelected = wizardSelectedKpis.includes(kpi.id);
                    return (
                      <button
                        key={kpi.id}
                        onClick={() => {
                          if (isTracked) return;
                          setWizardSelectedKpis(prev => isSelected ? prev.filter(id => id !== kpi.id) : [...prev, kpi.id]);
                        }}
                        disabled={isTracked}
                        className={`w-full flex items-start gap-3 p-3 rounded-lg border transition-all text-left ${
                          isTracked ? "border-emerald-200 bg-emerald-50 opacity-60 cursor-not-allowed" :
                          isSelected ? "border-primary bg-primary/5 shadow-sm" :
                          "border-gray-200 bg-gray-50 hover:border-primary/40 hover:bg-primary/5"
                        }`}
                        data-testid={`kpi-select-${kpi.id}`}
                      >
                        <div className={`w-5 h-5 rounded border-2 shrink-0 flex items-center justify-center mt-0.5 ${
                          isTracked ? "border-emerald-500 bg-emerald-500" :
                          isSelected ? "border-primary bg-primary" : "border-gray-300"
                        }`}>
                          {(isTracked || isSelected) && <span className="text-white text-[10px]">✓</span>}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 leading-snug">{kpi.name}</p>
                          <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{kpi.description}</p>
                          {kpi.unit && <span className="inline-block mt-1 text-[10px] font-semibold text-primary bg-primary/10 px-1.5 py-0.5 rounded">{kpi.unit}</span>}
                          {isTracked && <span className="inline-block mt-1 ml-1 text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">Already tracking</span>}
                        </div>
                      </button>
                    );
                  })}

                  {wizardSelectedKpis.length > 0 && (
                    <div className="mt-1 p-3 rounded-lg border border-violet-200 bg-violet-50">
                      <p className="text-xs font-semibold text-gray-700 mb-2 flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-primary" />
                        Link to Initiative <span className="font-normal text-gray-500">(optional)</span>
                      </p>
                      <select
                        value={wizardInitiativeId}
                        onChange={(e) => setWizardInitiativeId(e.target.value)}
                        className="w-full text-sm text-gray-900 bg-white border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all"
                        data-testid="select-wizard-initiative"
                      >
                        <option value="">— No initiative —</option>
                        {initiatives.map((init) => (
                          <option key={init.id} value={String(init.id)}>{init.name}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </>
              );
            })()}
          </div>

          <div className="flex gap-3 pt-3 border-t border-gray-100">
            {kpiWizardStep === "industry" ? (
              <Button onClick={() => setExploreKpiOpen(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Cancel</Button>
            ) : (
              <Button
                onClick={() => setKpiWizardStep(kpiWizardStep === "subIndustry" ? "industry" : "subIndustry")}
                className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300"
              >
                Back
              </Button>
            )}
            {kpiWizardStep === "kpis" && (
              <Button
                disabled={wizardSelectedKpis.length === 0}
                onClick={() => {
                  const industry = kpiLibrary.find(i => i.id === wizardIndustry);
                  const sub = industry?.subIndustries.find(s => s.id === wizardSubIndustry);
                  if (!industry || !sub) return;
                  const linkedInitiative = initiatives.find(i => String(i.id) === wizardInitiativeId);
                  const newKpis = wizardSelectedKpis
                    .map(id => sub.kpis.find(k => k.id === id))
                    .filter(Boolean)
                    .map(kpi => ({
                      kpiId: kpi!.id,
                      industryName: industry.name,
                      subIndustryName: sub.name,
                      kpi: kpi!,
                      value: "",
                      target: "",
                      initiativeId: wizardInitiativeId || undefined,
                      initiativeName: linkedInitiative?.name || undefined,
                    }));
                  setTrackedKpis(prev => [...prev, ...newKpis]);
                  setExploreKpiOpen(false);
                  setWizardSelectedKpis([]);
                  setWizardInitiativeId("");
                }}
                className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-md disabled:opacity-40"
                data-testid="button-add-kpis"
              >
                Add {wizardSelectedKpis.length > 0 ? `${wizardSelectedKpis.length} ` : ""}KPI{wizardSelectedKpis.length !== 1 ? "s" : ""}
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== SERVICES EXPLORER DIALOG ========== */}
      {(() => {
        const allServices = [
          { category: "competency" as const, categoryLabel: "IFS Competency Centre", name: "Triage & Ticket Management", tokens: 10, description: "Triage, manage and control open tickets; provide statistics to customer; dispatch cases to IFS Support or Operational Services; unified case management.", subcategory: "Ticket Management" },
          { category: "competency" as const, categoryLabel: "IFS Competency Centre", name: "Standard Report Delivery", tokens: 15, description: "Access to standard reports provided as part of the service agreement.", subcategory: "Reporting" },
          { category: "competency" as const, categoryLabel: "IFS Competency Centre", name: "Basic Functional Advisory", tokens: 20, description: "Resolution identification via documented processes or knowledge base articles. Read-only — cannot make direct changes to a customer's production environment.", subcategory: "Advisory" },
          { category: "competency" as const, categoryLabel: "IFS Competency Centre", name: "Release Advice & Guidance", tokens: 15, description: "Information on IFS release or update plans for your products and solutions to support requirement planning.", subcategory: "Advisory" },
          { category: "competency" as const, categoryLabel: "IFS Competency Centre", name: "Basic Task Execution", tokens: 25, description: "Simple task execution at IFS Competency Centre level where technically viable, subject to defined conditions.", subcategory: "Task Execution" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Issue Investigation", tokens: 20, description: "Investigation of issues across your IFS environment, providing a clear diagnosis and recommending the next appropriate action.", subcategory: "Investigation" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Delivery Installation Support", tokens: 25, description: "Support with delivery and installation activities, advice on system administrative tools and tasks.", subcategory: "System Administration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "User Administration", tokens: 20, description: "Create, modify or remove system users; manage roles and access permissions within the IFS environment.", subcategory: "System Administration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Database Copy & Restore", tokens: 45, description: "Database copying, restoring and backup operations across IFS environments.", subcategory: "System Administration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Configuration Synchronization", tokens: 35, description: "Configuration synchronization activity to align settings across environments.", subcategory: "System Administration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "System Parameter Updates", tokens: 25, description: "Update global or system parameters within your IFS Cloud environment.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Security Configuration", tokens: 30, description: "Update security configurations and access control settings across your IFS solution.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Profile Configuration", tokens: 25, description: "Update user profile configurations, preferences and workspace settings.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Lobby Configuration", tokens: 20, description: "Configure lobby layouts and workspace dashboards for your IFS environment.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Custom Object Configuration", tokens: 35, description: "Configuration of custom objects and related settings within IFS Cloud.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Report & Analysis Configuration", tokens: 25, description: "Configure reports and analysis outputs within your IFS solution.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "BI Report Configuration", tokens: 40, description: "Business intelligence configurations for BI reports and analytics dashboards.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Business Reporting Configuration", tokens: 35, description: "Configure business reporting outputs, templates and scheduled distribution.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Interface Configuration", tokens: 40, description: "Configure system interfaces and integration points between IFS and third-party systems.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Background Processing Configuration", tokens: 30, description: "Configure background processing jobs, batch runs and scheduled task settings.", subcategory: "System Configuration" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Data Repair Assistance", tokens: 45, description: "Assistance with identifying and correcting data quality issues within the IFS environment.", subcategory: "Data Management" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Data Migration Configuration", tokens: 50, description: "Configuration of data migration processes for external file imports into IFS.", subcategory: "Data Management" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Data Migration Assistance", tokens: 50, description: "Hands-on assistance with data migration activities and cutover planning.", subcategory: "Data Management" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Data Maintenance", tokens: 35, description: "Ongoing data maintenance tasks including archiving, cleansing and quality management.", subcategory: "Data Management" },
          { category: "operational" as const, categoryLabel: "Operational Services", name: "Data Sync & Replication Config", tokens: 40, description: "Adjust existing data synchronization or replication configurations across IFS environments.", subcategory: "Data Management" },
        ];
        const q = servicesSearch.toLowerCase();
        const filtered = allServices.filter(s =>
          (servicesCategoryFilter === "all" || s.category === servicesCategoryFilter) &&
          (q === "" || s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q) || s.subcategory.toLowerCase().includes(q))
        );
        const subcategoryColors: Record<string, string> = {
          "Ticket Management": "bg-blue-100 text-blue-700",
          "Reporting": "bg-indigo-100 text-indigo-700",
          "Advisory": "bg-violet-100 text-violet-700",
          "Task Execution": "bg-purple-100 text-purple-700",
          "Investigation": "bg-orange-100 text-orange-700",
          "System Administration": "bg-teal-100 text-teal-700",
          "System Configuration": "bg-cyan-100 text-cyan-700",
          "Data Management": "bg-emerald-100 text-emerald-700",
        };
        const tokenColor = (t: number) => t <= 20 ? "text-emerald-600 bg-emerald-50 border-emerald-200" : t <= 35 ? "text-amber-600 bg-amber-50 border-amber-200" : "text-red-600 bg-red-50 border-red-200";
        return (
          <Dialog open={servicesExplorerOpen} onOpenChange={(open) => { if (!open) { setServicesExplorerOpen(false); setServicesSearch(""); setServicesCategoryFilter("all"); } }}>
            <DialogContent className="bg-card border-gray-200 max-w-2xl max-h-[85vh] flex flex-col">
              <DialogHeader className="shrink-0">
                <DialogTitle className="text-gray-900">Raise a Request</DialogTitle>
                <DialogDescription className="text-gray-500">Browse and select a service from your IFS Competency Centre or Operational Services agreement, then submit your request. Token costs are deducted from your Success balance.</DialogDescription>
              </DialogHeader>

              <div className="shrink-0 space-y-3 mt-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-500" />
                  <label htmlFor="services-search" className="sr-only">Search services</label>
                  <input
                    id="services-search"
                    value={servicesSearch}
                    onChange={(e) => setServicesSearch(e.target.value)}
                    placeholder="Search services…"
                    className="w-full pl-9 pr-4 py-2 text-xs bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70"
                    data-testid="input-services-search"
                  />
                </div>
                <div className="flex gap-2">
                  {([
                    { v: "all", label: `All (${allServices.length})` },
                    { v: "competency", label: `Competency Centre (${allServices.filter(s => s.category === "competency").length})` },
                    { v: "operational", label: `Operational Services (${allServices.filter(s => s.category === "operational").length})` },
                  ] as const).map(({ v, label }) => (
                    <button key={v} onClick={() => setServicesCategoryFilter(v)}
                      className={`px-3 py-1.5 rounded-full text-[10px] font-semibold border transition-all ${servicesCategoryFilter === v ? 'bg-primary text-white border-primary' : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-primary/30'}`}
                      data-testid={`button-services-filter-${v}`}>{label}</button>
                  ))}
                </div>
              </div>

              <div className="flex-1 overflow-y-auto mt-3 space-y-2 pr-1 min-h-0">
                {filtered.length === 0 && (
                  <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                    <Search className="w-8 h-8 mb-2 opacity-30" />
                    <p className="text-sm">No services match your search</p>
                  </div>
                )}
                {filtered.map((service, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-200 hover:border-primary/20 hover:bg-primary/5 transition-all group">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <p className="text-xs font-semibold text-gray-900 group-hover:text-primary transition-colors">{service.name}</p>
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${subcategoryColors[service.subcategory] ?? "bg-gray-100 text-gray-600"}`}>{service.subcategory}</span>
                        <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${service.category === "competency" ? "bg-violet-50 text-violet-700 border-violet-200" : "bg-blue-50 text-blue-700 border-blue-200"}`}>
                          {service.category === "competency" ? "Competency Centre" : "Operational"}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-500 leading-relaxed">{service.description}</p>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-2">
                      <div className={`flex items-center gap-1 px-2 py-1 rounded-lg border text-xs font-bold ${tokenColor(service.tokens)}`}>
                        <Zap className="w-3 h-3" />
                        {service.tokens}
                      </div>
                      <button
                        onClick={() => {
                          setOperationalRequestType(service.subcategory === "Ticket Management" || service.subcategory === "Advisory" ? "System Administration" : service.subcategory === "Reporting" || service.subcategory === "BI Report Configuration" || service.subcategory === "Business Reporting Configuration" ? "Report Configuration" : service.subcategory === "Task Execution" || service.subcategory === "Investigation" || service.subcategory === "System Administration" || service.subcategory === "System Configuration" ? "System Administration" : "Report Configuration");
                          setOperationalRequestDetail(`Service requested: ${service.name}\n\n`);
                          setServicesExplorerOpen(false);
                          setOperationalRequestOpen(true);
                        }}
                        className="text-[9px] font-semibold bg-pink-600 hover:bg-pink-700 text-white rounded-lg px-2.5 py-1 transition-colors whitespace-nowrap shadow-sm"
                        data-testid={`button-request-service-${idx}`}
                      >
                        Request
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="shrink-0 mt-3 pt-3 border-t border-gray-200 flex items-center justify-between">
                <p className="text-[10px] text-gray-500">Token costs deducted from your Success balance on confirmation. Showing {filtered.length} of {allServices.length} services.</p>
                <button onClick={() => { setServicesExplorerOpen(false); setServicesSearch(""); setServicesCategoryFilter("all"); }}
                  className="text-xs text-gray-500 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-100 transition-colors">Close</button>
              </div>
            </DialogContent>
          </Dialog>
        );
      })()}

      {/* ========== RAISE SUPPORT TICKET DIALOG ========== */}
      <Dialog open={supportTicketOpen} onOpenChange={(open) => { if (!open) { setSupportTicketOpen(false); setSupportTicketTitle(""); setSupportTicketDesc(""); setSupportTicketType("incident"); setSupportTicketPriority("medium"); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Raise a Support Ticket</DialogTitle>
            <DialogDescription className="text-gray-500">Submit a ticket to your IFS support team. You'll receive updates by email.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <p id="ticket-type-label" className="text-xs font-semibold text-gray-700 mb-1.5">Ticket Type</p>
              <div className="grid grid-cols-4 gap-2" role="group" aria-labelledby="ticket-type-label">
                {(["incident", "problem", "change", "question"] as const).map((t) => (
                  <button key={t} onClick={() => setSupportTicketType(t)}
                    aria-pressed={supportTicketType === t}
                    className={`py-2 rounded-lg border text-xs font-medium capitalize transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${supportTicketType === t ? 'bg-primary/10 border-primary/50 text-primary' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'}`}
                    data-testid={`button-ticket-type-${t}`}>{t}</button>
                ))}
              </div>
            </div>
            <div>
              <p id="ticket-priority-label" className="text-xs font-semibold text-gray-700 mb-1.5">Priority</p>
              <div className="grid grid-cols-4 gap-2" role="group" aria-labelledby="ticket-priority-label">
                {([
                  { v: "low", label: "Low", color: "text-gray-500 border-gray-200 bg-gray-50" },
                  { v: "medium", label: "Medium", color: "text-amber-600 border-amber-200 bg-amber-50" },
                  { v: "high", label: "High", color: "text-red-600 border-red-200 bg-red-50" },
                  { v: "critical", label: "Critical", color: "text-red-800 border-red-300 bg-red-100" },
                ] as const).map(({ v, label, color }) => (
                  <button key={v} onClick={() => setSupportTicketPriority(v)}
                    aria-pressed={supportTicketPriority === v}
                    className={`py-2 rounded-lg border text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${supportTicketPriority === v ? `${color} ring-2 ring-offset-1 ring-primary/40` : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-gray-300'}`}
                    data-testid={`button-ticket-priority-${v}`}>{label}</button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="ticket-title" className="block text-xs font-semibold text-gray-700 mb-1.5">Title</label>
              <input id="ticket-title" value={supportTicketTitle} onChange={(e) => setSupportTicketTitle(e.target.value)}
                placeholder="Brief description of the issue"
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70"
                data-testid="input-ticket-title" />
            </div>
            <div>
              <label htmlFor="ticket-desc" className="block text-xs font-semibold text-gray-700 mb-1.5">Description</label>
              <textarea id="ticket-desc" value={supportTicketDesc} onChange={(e) => setSupportTicketDesc(e.target.value)}
                placeholder="Provide as much detail as possible — steps to reproduce, affected users, business impact…"
                rows={4}
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 resize-none"
                data-testid="textarea-ticket-desc" />
            </div>
            {(supportTicketPriority === "critical" || supportTicketPriority === "high") && (
              <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
                <Info className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-[10px] text-red-700 leading-relaxed">
                  {supportTicketPriority === "critical"
                    ? "Critical tickets trigger an immediate page to your on-call IFS support engineer. Reserve for P1 production outages only."
                    : "High priority tickets are reviewed within 2 business hours. Your account team will be notified."}
                </p>
              </div>
            )}
            <div className="flex gap-3">
              <Button onClick={() => setSupportTicketOpen(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Cancel</Button>
              <Button
                disabled={!supportTicketTitle.trim()}
                onClick={() => {
                  setSupportTicketOpen(false);
                  setSupportTicketTitle(""); setSupportTicketDesc(""); setSupportTicketType("incident"); setSupportTicketPriority("medium");
                  toast({ title: "Ticket raised", description: "Your support ticket has been submitted. You'll receive a confirmation email with your ticket reference shortly." });
                }}
                className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg disabled:opacity-40"
                data-testid="button-submit-ticket">
                Submit ticket
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== OPERATIONAL REQUEST DIALOG ========== */}
      <Dialog open={operationalRequestOpen} onOpenChange={(open) => { if (!open) { setOperationalRequestOpen(false); setOperationalRequestType(""); setOperationalRequestDetail(""); } }}>
        <DialogContent className="bg-card border-gray-200 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-gray-900">Raise an Operational Request</DialogTitle>
            <DialogDescription className="text-gray-500">Small changes handled by your IFS Operational Success team — typically completed within 5 business days.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-2">
            <div>
              <p id="op-request-type-label" className="text-xs font-semibold text-gray-700 mb-1.5">Request Type</p>
              <div className="space-y-2" role="group" aria-labelledby="op-request-type-label">
                {[
                  { id: "Report Configuration", icon: FileText, desc: "Create, modify or schedule reports and dashboards" },
                  { id: "System Administration", icon: Settings, desc: "Configuration changes, integrations, and environment management" },
                  { id: "Access Administration", icon: Users, desc: "User access, role assignments, and permission changes" },
                ].map((type) => (
                  <button key={type.id} onClick={() => setOperationalRequestType(type.id)}
                    aria-pressed={operationalRequestType === type.id}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${operationalRequestType === type.id ? 'bg-primary/10 border-primary/50' : 'bg-gray-50 border-gray-200 hover:border-primary/30 hover:bg-primary/5'}`}
                    data-testid={`button-op-request-type-${type.id.toLowerCase().replace(/ /g, '-')}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${operationalRequestType === type.id ? 'bg-primary/20 border border-primary/30' : 'bg-white border border-gray-200'}`}>
                      <type.icon className={`w-3.5 h-3.5 ${operationalRequestType === type.id ? 'text-primary' : 'text-gray-500'}`} />
                    </div>
                    <div>
                      <p className={`text-xs font-semibold ${operationalRequestType === type.id ? 'text-primary' : 'text-gray-900'}`}>{type.id}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">{type.desc}</p>
                    </div>
                    {operationalRequestType === type.id && <CheckCircle2 className="w-4 h-4 text-primary ml-auto shrink-0" />}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="op-request-detail" className="block text-xs font-semibold text-gray-700 mb-1.5">Request Detail</label>
              <textarea id="op-request-detail" value={operationalRequestDetail} onChange={(e) => setOperationalRequestDetail(e.target.value)}
                placeholder="Describe the change you need — include any relevant module, report name, user names, or configuration detail…"
                rows={4}
                className="w-full px-3 py-2 text-xs bg-gray-50 border border-gray-300 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 resize-none"
                data-testid="textarea-op-request-detail" />
            </div>
            <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
              <Info className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <p className="text-[10px] text-gray-600 leading-relaxed">Operational requests are scoped to low-complexity changes. For larger changes, your account team will advise on a consulting engagement.</p>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setOperationalRequestOpen(false)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Cancel</Button>
              <Button
                disabled={!operationalRequestType || !operationalRequestDetail.trim()}
                onClick={() => {
                  const type = operationalRequestType;
                  setOperationalRequestOpen(false);
                  setOperationalRequestType(""); setOperationalRequestDetail("");
                  toast({ title: "Request submitted", description: `Your ${type} request has been sent to your Operational Success team and will be reviewed within 1 business day.` });
                }}
                className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg disabled:opacity-40"
                data-testid="button-submit-op-request">
                Submit request
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* ========== RELEASE DETAIL DIALOG ========== */}
      <Dialog open={!!selectedReleaseDetail} onOpenChange={(open) => { if (!open) setSelectedReleaseDetail(null); }}>
        <DialogContent className="bg-card border-gray-200 max-w-xl">
          {selectedReleaseDetail && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${selectedReleaseDetail.tagColor}`}>{selectedReleaseDetail.tag}</span>
                  <span className="text-[10px] text-gray-500">{selectedReleaseDetail.version} · {selectedReleaseDetail.due}</span>
                </div>
                <DialogTitle className="text-gray-900">{selectedReleaseDetail.title}</DialogTitle>
                <DialogDescription className="text-gray-500">{selectedReleaseDetail.relevance}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-xs text-gray-700 leading-relaxed">{selectedReleaseDetail.details.summary}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-900 mb-2">Key Capabilities</p>
                  <div className="space-y-1.5">
                    {selectedReleaseDetail.details.capabilities.map((cap, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <p className="text-xs text-gray-600">{cap}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <Info className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                  <p className="text-xs text-gray-600">{selectedReleaseDetail.details.availability}</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => setSelectedReleaseDetail(null)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Close</Button>
                  <Button
                    onClick={() => { setSelectedReleaseExpert(selectedReleaseDetail); setSelectedReleaseDetail(null); }}
                    className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                    data-testid="button-release-detail-to-expert"
                  >
                    Schedule expert session
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ========== RELEASE EXPERT SESSION DIALOG ========== */}
      <Dialog open={!!selectedReleaseExpert} onOpenChange={(open) => { if (!open) setSelectedReleaseExpert(null); }}>
        <DialogContent className="bg-card border-gray-200 max-w-xl">
          {selectedReleaseExpert && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${selectedReleaseExpert.tagColor}`}>{selectedReleaseExpert.tag}</span>
                  <span className="text-[10px] text-gray-500">{selectedReleaseExpert.version} · {selectedReleaseExpert.due}</span>
                </div>
                <DialogTitle className="text-gray-900">Expert Session: {selectedReleaseExpert.title}</DialogTitle>
                <DialogDescription className="text-gray-500">A focused session with your IFS account team to explore this release in the context of your environment.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 mt-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-center">
                    <p className="text-[10px] text-gray-500 uppercase mb-1">Estimated Tokens</p>
                    <p className="text-2xl font-bold text-primary">{selectedReleaseExpert.expertSession.tokens}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">from your Success balance</p>
                  </div>
                  <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-200 text-center">
                    <p className="text-[10px] text-gray-500 uppercase mb-1">Session Duration</p>
                    <p className="text-2xl font-bold text-blue-600">{selectedReleaseExpert.expertSession.duration}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">with a product specialist</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200">
                  <p className="text-xs font-semibold text-gray-900 mb-3">Proposed Agenda</p>
                  <div className="space-y-2">
                    {selectedReleaseExpert.expertSession.agenda.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                          <span className="text-[9px] font-bold text-primary">{i + 1}</span>
                        </div>
                        <p className="text-xs text-gray-600 leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <Info className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-amber-700 leading-relaxed">Token estimate covers session preparation and delivery. Tokens are deducted from your Success balance upon confirmation.</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => setSelectedReleaseExpert(null)} className="flex-1 bg-gray-100 hover:bg-gray-100 text-gray-700 border border-gray-300">Cancel</Button>
                  <Button
                    onClick={() => {
                      const title = selectedReleaseExpert.title;
                      setSelectedReleaseExpert(null);
                      toast({ title: "Expert session requested", description: `Your session request for "${title}" has been sent. Your account team will be in touch to confirm a time.` });
                    }}
                    className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-lg"
                    data-testid="button-confirm-release-expert"
                  >
                    Confirm & Request Session
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
}
