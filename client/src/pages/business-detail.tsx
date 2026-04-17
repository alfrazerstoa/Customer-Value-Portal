import { useRoute, useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Building2,
  Layers,
  ClipboardCheck,
  UserCircle,
  Upload,
  Plus,
  Target,
  CheckCircle2,
  Clock,
} from "lucide-react";

const pages: Record<string, {
  title: string;
  subtitle: string;
  icon: typeof Building2;
  color: string;
  sections: Array<{
    heading: string;
    content: React.ReactNode;
  }>;
}> = {
  "company-context": {
    title: "Company Context",
    subtitle: "Industry overview, strategic priorities, and organisational structure",
    icon: Building2,
    color: "from-blue-500 to-cyan-500",
    sections: [
      {
        heading: "Company Profile",
        content: (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Industry</p>
                <p className="text-sm font-semibold text-gray-900">Manufacturing & Engineering</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Employees</p>
                <p className="text-sm font-semibold text-gray-900">4,200+</p>
              </div>
              <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Revenue</p>
                <p className="text-sm font-semibold text-gray-900">$850M Annual</p>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-2">Overview</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                A leading manufacturer with operations across Europe and North America, specialising in precision engineering and industrial automation.
                The company is undergoing a digital transformation programme to modernise operations, improve supply chain visibility, and drive cost efficiency across its 12 production facilities.
              </p>
            </div>
          </div>
        ),
      },
      {
        heading: "Strategic Priorities",
        content: (
          <div className="space-y-3">
            {[
              { priority: "Digital Transformation", status: "In Progress", detail: "Modernise core systems and enable data-driven decision making across all business units" },
              { priority: "Operational Excellence", status: "In Progress", detail: "Reduce operating costs by 15% through automation and process optimisation" },
              { priority: "Customer Experience", status: "Planned", detail: "Launch self-service portal and improve response times for service requests" },
              { priority: "Sustainability", status: "Planned", detail: "Achieve carbon neutrality targets and implement ESG reporting framework" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-gray-50 border border-gray-200">
                <Target className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-semibold text-gray-900">{item.priority}</p>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                      {item.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        ),
      },
      {
        heading: "Organisational Structure",
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { dept: "Operations", head: "James Carter", headcount: 1800, focus: "Manufacturing, logistics, quality" },
              { dept: "Technology", head: "Sarah Mitchell", headcount: 320, focus: "IT, digital, data & analytics" },
              { dept: "Finance", head: "David Chen", headcount: 280, focus: "FP&A, treasury, procurement" },
              { dept: "Commercial", head: "Emma Williams", headcount: 450, focus: "Sales, marketing, customer success" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <p className="text-sm font-semibold text-gray-900 mb-1">{item.dept}</p>
                <p className="text-xs text-gray-500">Led by {item.head} · {item.headcount} people</p>
                <p className="text-[10px] text-gray-500 mt-1">{item.focus}</p>
              </div>
            ))}
          </div>
        ),
      },
    ],
  },
  "solution-overview": {
    title: "Solution Overview",
    subtitle: "Current solution landscape, deployed modules, and integration map",
    icon: Layers,
    color: "from-purple-500 to-violet-500",
    sections: [
      {
        heading: "Deployed Modules",
        content: (
          <div className="space-y-3">
            {[
              { module: "Core ERP", version: "v10.2", status: "Live", users: 1240, deployed: "Jan 2024" },
              { module: "Field Service Management", version: "v6.1", status: "Live", users: 380, deployed: "Jun 2024" },
              { module: "Asset Management", version: "v8.0", status: "Live", users: 520, deployed: "Mar 2024" },
              { module: "Analytics Suite", version: "v3.4", status: "Rollout", users: 180, deployed: "Nov 2025" },
              { module: "Mobile Platform", version: "v2.1", status: "Pilot", users: 45, deployed: "Feb 2026" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-center gap-3">
                  <Layers className="w-4 h-4 text-purple-500 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.module} <span className="text-[10px] text-gray-500 font-normal">{item.version}</span></p>
                    <p className="text-[10px] text-gray-500">Deployed {item.deployed} · {item.users} users</p>
                  </div>
                </div>
                <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                  item.status === 'Live' ? 'bg-emerald-100 text-emerald-700' :
                  item.status === 'Rollout' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                }`}>{item.status}</span>
              </div>
            ))}
          </div>
        ),
      },
      {
        heading: "Integration Map",
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { system: "SAP (Legacy)", type: "ERP", direction: "Bi-directional", status: "Active" },
              { system: "Salesforce", type: "CRM", direction: "Inbound", status: "Active" },
              { system: "Power BI", type: "Reporting", direction: "Outbound", status: "Active" },
              { system: "IoT Gateway", type: "Sensors", direction: "Inbound", status: "In Setup" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-gray-900">{item.system}</p>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${item.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{item.status}</span>
                </div>
                <p className="text-[10px] text-gray-500">{item.type} · {item.direction}</p>
              </div>
            ))}
          </div>
        ),
      },
      {
        heading: "Environment Details",
        content: (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Hosting</p>
              <p className="text-sm font-semibold text-gray-900">Cloud (Azure)</p>
            </div>
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Environments</p>
              <p className="text-sm font-semibold text-gray-900">Prod · UAT · Dev</p>
            </div>
            <div className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Last Upgrade</p>
              <p className="text-sm font-semibold text-gray-900">Nov 2025</p>
            </div>
          </div>
        ),
      },
    ],
  },
  "recommendations-decisions": {
    title: "Recommendations & Decisions",
    subtitle: "Tracked recommendations, approval history, and pending actions",
    icon: ClipboardCheck,
    color: "from-emerald-500 to-green-500",
    sections: [
      {
        heading: "Active Recommendations",
        content: (
          <div className="space-y-3">
            {[
              { title: "Predictive Maintenance Rollout", status: "Approved", date: "12 Feb 2026", owner: "James Carter", impact: "30% downtime reduction" },
              { title: "Analytics Dashboard for Ops", status: "Pending", date: "28 Feb 2026", owner: "Sarah Mitchell", impact: "Real-time visibility" },
              { title: "Mobile Workforce Enablement", status: "Approved", date: "5 Jan 2026", owner: "Emma Williams", impact: "20% field efficiency gain" },
              { title: "Supply Chain Control Tower", status: "Under Review", date: "1 Mar 2026", owner: "David Chen", impact: "15% logistics cost saving" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className={`w-4 h-4 shrink-0 ${item.status === 'Approved' ? 'text-emerald-500' : item.status === 'Pending' ? 'text-amber-500' : 'text-blue-500'}`} />
                    <p className="text-sm font-semibold text-gray-900">{item.title}</p>
                  </div>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                    item.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                    item.status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'
                  }`}>{item.status}</span>
                </div>
                <div className="flex items-center gap-4 text-[10px] text-gray-500">
                  <span>Owner: {item.owner}</span>
                  <span>Date: {item.date}</span>
                  <span>Impact: {item.impact}</span>
                </div>
              </div>
            ))}
          </div>
        ),
      },
      {
        heading: "Decision Log",
        content: (
          <div className="space-y-3">
            {[
              { decision: "Approved cloud migration to Azure", date: "15 Nov 2025", decidedBy: "Board", rationale: "Cost efficiency and scalability requirements" },
              { decision: "Deferred customer portal redesign", date: "20 Dec 2025", decidedBy: "Steering Committee", rationale: "Prioritising internal operations first" },
              { decision: "Approved IFS Field Service deployment", date: "8 Jan 2026", decidedBy: "CTO", rationale: "Critical for field team productivity targets" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-gray-50 border border-gray-200">
                <Clock className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-gray-900 mb-1">{item.decision}</p>
                  <p className="text-[10px] text-gray-500">{item.date} · Decided by {item.decidedBy}</p>
                  <p className="text-[10px] text-gray-500 mt-1 italic">{item.rationale}</p>
                </div>
              </div>
            ))}
          </div>
        ),
      },
    ],
  },
  stakeholders: {
    title: "Engagement",
    subtitle: "Key contacts, decision-makers, and engagement history",
    icon: UserCircle,
    color: "from-amber-500 to-orange-500",
    sections: [
      {
        heading: "Key Contacts",
        content: (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "Richard Thompson", role: "CEO & Sponsor", department: "Executive", engagement: "Quarterly review", influence: "Decision Maker" },
              { name: "Sarah Mitchell", role: "CTO", department: "Technology", engagement: "Bi-weekly", influence: "Decision Maker" },
              { name: "James Carter", role: "COO", department: "Operations", engagement: "Monthly", influence: "Key Influencer" },
              { name: "David Chen", role: "CFO", department: "Finance", engagement: "Monthly", influence: "Decision Maker" },
              { name: "Emma Williams", role: "VP Commercial", department: "Sales", engagement: "Bi-weekly", influence: "Key Influencer" },
              { name: "Laura Bennett", role: "Programme Manager", department: "PMO", engagement: "Weekly", influence: "Day-to-day Lead" },
            ].map((person, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">{person.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">{person.name}</p>
                    <p className="text-xs text-gray-500">{person.role} · {person.department}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">{person.influence}</span>
                      <span className="text-[10px] text-gray-500">{person.engagement}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ),
      },
      {
        heading: "Engagement History",
        content: (
          <div className="space-y-3">
            {[
              { event: "Quarterly Business Review", date: "28 Feb 2026", attendees: "Richard Thompson, Sarah Mitchell, James Carter", outcome: "Approved Phase 2 funding" },
              { event: "Technical Design Workshop", date: "14 Feb 2026", attendees: "Sarah Mitchell, Laura Bennett, Dev Team", outcome: "Finalised integration architecture" },
              { event: "Steering Committee", date: "5 Feb 2026", attendees: "All stakeholders", outcome: "Confirmed go-live timeline for Q3" },
              { event: "Executive Briefing", date: "20 Jan 2026", attendees: "Richard Thompson, David Chen", outcome: "Budget reallocation approved" },
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-lg bg-gray-50 border border-gray-200">
                <div className="flex items-start justify-between mb-1">
                  <p className="text-sm font-semibold text-gray-900">{item.event}</p>
                  <span className="text-[10px] text-gray-500 shrink-0">{item.date}</span>
                </div>
                <p className="text-[10px] text-gray-500 mb-1">{item.attendees}</p>
                <p className="text-[10px] text-emerald-600 font-medium">Outcome: {item.outcome}</p>
              </div>
            ))}
          </div>
        ),
      },
      {
        heading: "Planned & Consumed vs Contracted",
        content: (() => {
          const annualData = [
            { year: "2024", planned: 850, consumed: 720, contracted: 900 },
            { year: "2025", planned: 1200, consumed: 980, contracted: 1100 },
            { year: "2026", planned: 1450, consumed: 640, contracted: 1350 },
          ];
          const maxVal = Math.max(...annualData.flatMap(d => [d.planned, d.consumed, d.contracted]));
          return (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4 mb-2">
                {annualData.map((d) => {
                  const consumedPct = Math.round((d.consumed / d.contracted) * 100);
                  return (
                    <div key={d.year} className="p-4 rounded-lg bg-gray-50 border border-gray-200 text-center">
                      <p className="text-lg font-bold text-gray-900 mb-1">{d.year}</p>
                      <p className={`text-2xl font-bold ${consumedPct >= 80 ? 'text-emerald-600' : consumedPct >= 50 ? 'text-amber-600' : 'text-blue-600'}`}>
                        {consumedPct}%
                      </p>
                      <p className="text-[10px] text-gray-500 mt-1">consumed vs contracted</p>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-5">
                {annualData.map((d) => (
                  <div key={d.year}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-900">{d.year}</span>
                      <span className="text-[10px] text-gray-500">{d.consumed.toLocaleString()} / {d.contracted.toLocaleString()} days</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-gray-500 w-20 text-right shrink-0">Planned</span>
                        <div className="flex-1 h-7 bg-gray-100 rounded-md overflow-hidden relative">
                          <div className="h-full bg-primary/70 rounded-md transition-all" style={{ width: `${(d.planned / maxVal) * 100}%` }} />
                          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">{d.planned.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-gray-500 w-20 text-right shrink-0">Consumed</span>
                        <div className="flex-1 h-7 bg-gray-100 rounded-md overflow-hidden relative">
                          <div className="h-full bg-emerald-500/70 rounded-md transition-all" style={{ width: `${(d.consumed / maxVal) * 100}%` }} />
                          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">{d.consumed.toLocaleString()}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] text-gray-500 w-20 text-right shrink-0">Contracted</span>
                        <div className="flex-1 h-7 bg-gray-100 rounded-md overflow-hidden relative">
                          <div className="h-full bg-amber-500/70 rounded-md transition-all" style={{ width: `${(d.contracted / maxVal) * 100}%` }} />
                          <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-gray-700">{d.contracted.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-center gap-6 pt-3 border-t border-gray-200">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-primary/70" />
                  <span className="text-[10px] text-gray-500">Planned</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-emerald-500/70" />
                  <span className="text-[10px] text-gray-500">Consumed</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-amber-500/70" />
                  <span className="text-[10px] text-gray-500">Contracted</span>
                </div>
              </div>
            </div>
          );
        })(),
      },
    ],
  },
};

export default function BusinessDetail() {
  const [, params] = useRoute("/business/:slug");
  const [, navigate] = useLocation();
  const slug = params?.slug || "";
  const page = pages[slug];

  if (!page) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Page not found</p>
          <Button onClick={() => navigate("/")} className="bg-pink-600 hover:bg-pink-700 text-white" data-testid="button-back-fallback">
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const IconComponent = page.icon;

  const navItems = [
    { slug: "company-context", label: "Company Context", icon: Building2, color: "from-blue-500 to-cyan-500" },
    { slug: "solution-overview", label: "Solution Overview", icon: Layers, color: "from-purple-500 to-violet-500" },
    { slug: "recommendations-decisions", label: "Recommendations", icon: ClipboardCheck, color: "from-emerald-500 to-green-500" },
    { slug: "stakeholders", label: "Engagement", icon: UserCircle, color: "from-amber-500 to-orange-500" },
  ];

  return (
    <div className="min-h-screen bg-gray-50" data-theme="light">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors mb-6 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
          data-testid="button-back-dashboard"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" aria-hidden="true" />
          <span className="text-sm font-medium">Back to Dashboard</span>
        </button>

        <nav className="flex items-center gap-2 mb-6 overflow-x-auto pb-1" aria-label="Business detail sections">
          {navItems.map((item) => {
            const NavIcon = item.icon;
            const isActive = item.slug === slug;
            return (
              <button
                key={item.slug}
                onClick={() => navigate(`/business/${item.slug}`)}
                aria-current={isActive ? "page" : undefined}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
                  isActive
                    ? 'bg-primary/10 border border-primary/30 text-primary'
                    : 'bg-white border border-gray-200 text-gray-500 hover:text-gray-900 hover:border-gray-300'
                }`}
                data-testid={`nav-business-${item.slug}`}
              >
                <NavIcon className="w-3.5 h-3.5" aria-hidden="true" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4 mb-8">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${page.color} flex items-center justify-center shadow-lg`} aria-hidden="true">
            <IconComponent className="w-7 h-7 text-white" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{page.title}</h1>
            <p className="text-sm text-gray-500">{page.subtitle}</p>
          </div>
        </div>

        <div className="space-y-6">
          {page.sections.map((section, idx) => (
            <Card key={idx} className="bg-card border border-gray-200 shadow-md">
              <div className="px-5 py-3 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 tracking-wide">{section.heading}</h3>
              </div>
              <CardContent className="p-6">
                {section.content}
              </CardContent>
            </Card>
          ))}

          <Card className="bg-card border border-gray-200 shadow-md">
            <div className="px-5 py-3 border-b border-gray-200 bg-gray-50">
              <h3 className="text-sm font-semibold text-gray-900 tracking-wide">Documents & Attachments</h3>
            </div>
            <CardContent className="p-6">
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-8 text-center hover:border-primary/30 transition-colors">
                <Upload className="w-8 h-8 text-gray-300 mx-auto mb-3" aria-hidden="true" />
                <p className="text-sm text-gray-500 mb-1">Drag and drop files here, or click to browse</p>
                <p className="text-[10px] text-gray-500">Supports PDF, DOCX, XLSX, PPTX up to 25MB</p>
                <Button className="mt-4 h-9 text-xs bg-pink-600 hover:bg-pink-700 text-white font-semibold shadow-md focus-visible:ring-2 focus-visible:ring-pink-400" data-testid="button-upload-document">
                  <Plus className="w-3.5 h-3.5 mr-1.5" aria-hidden="true" />
                  Upload Document
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border border-gray-200 shadow-md">
            <div className="px-5 py-3 border-b border-gray-200 bg-gray-50">
              <h3 className="text-sm font-semibold text-gray-900 tracking-wide">Notes</h3>
            </div>
            <CardContent className="p-6">
              <label htmlFor="bd-notes" className="sr-only">Notes and observations</label>
              <textarea
                id="bd-notes"
                placeholder="Add notes, context, or observations..."
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-900 placeholder-gray-500 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/70 transition-all resize-none"
                rows={4}
                data-testid="textarea-notes"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
