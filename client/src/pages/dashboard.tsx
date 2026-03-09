import { useState } from "react";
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
  X
} from "lucide-react";

// Mock Data
const kpiMetrics = [
  { label: "Health Score", value: "87%", change: "+5%", trend: "up" },
  { label: "Adoption Rate", value: "72%", change: "+12%", trend: "up" },
  { label: "Active Users", value: "2,847", change: "-3%", trend: "down" },
  { label: "Revenue Impact", value: "$456K", change: "+28%", trend: "up" },
];

const sections = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "kpis", label: "Value Tracking", icon: TrendingUp },
  { id: "solutions", label: "Your Solution", icon: Zap },
  { id: "health", label: "Solution Health", icon: Target },
];

const recommendations = [
  { id: 1, title: 'Recommendation Title', status: 'success', action: 'Implement' },
  { id: 2, title: 'Recommendation Title', status: 'success', action: 'Implement' },
  { id: 3, title: 'Recommendation Title', status: 'warning', action: 'Follow Up' },
  { id: 4, title: 'Recommendation Title', status: 'warning', action: 'Follow Up' },
  { id: 5, title: 'Recommendation Title', status: 'error', action: 'Rework' },
];

const plannedServices = [
  { id: 1, title: 'Business Process Best Practice', date: 'Scheduled - Date' },
  { id: 2, title: 'Title', date: 'Planned - Date' },
  { id: 3, title: 'Title', date: 'Confirmed' },
];

export default function Dashboard() {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [execSummaryOpen, setExecSummaryOpen] = useState(false);
  const [timeframe, setTimeframe] = useState("last-quarter");
  const [focusAreas, setFocusAreas] = useState(["adoption", "performance"]);
  const [outputType, setOutputType] = useState("memo");
  const [challengeAnalysisOpen, setChallengeAnalysisOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState("Implementation");
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);
  const [recommendationSearch, setRecommendationSearch] = useState("");
  const [supportSearch, setSupportSearch] = useState("");

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'success': return '#10b981';
      case 'warning': return '#6b7280';
      case 'error': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'success': return <CheckCircle2 className="w-5 h-5 text-white drop-shadow-md" />;
      case 'warning': return <span className="text-white font-bold text-lg drop-shadow-md">?</span>;
      case 'error': return <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>;
      default: return null;
    }
  };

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
        {/* Logo/Title */}
        <div className="px-4 py-4 border-b border-white/10">
          <h1 className="text-xl font-bold tracking-tight text-white mb-1">Customer Value Portal</h1>
          <p className="text-xs text-primary font-medium tracking-wide">Dashboard</p>
        </div>

        {/* Navigation Menu */}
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

        {/* Footer Info */}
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
              {/* What would you like to do? Widget */}
              <Card className="bg-gradient-to-r from-primary/30 to-blue-500/30 backdrop-blur-sm border border-primary/30 shadow-lg overflow-hidden">
                <CardContent className="p-0">
                  <div className="px-6 py-4">
                    <label className="block text-sm font-semibold text-white mb-3">What would you like to do?</label>
                    
                    {/* Search Input */}
                    <input 
                      type="text" 
                      placeholder="Search or ask a question..." 
                      className="w-full px-4 py-2.5 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all mb-3"
                      data-testid="input-search-query"
                    />
                    
                    {/* Exec Summary Button */}
                    <Button 
                      onClick={() => setExecSummaryOpen(true)}
                      className="w-full text-sm bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg"
                      data-testid="button-exec-summary"
                    >
                      Exec Summary
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* KPI Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {kpiMetrics.map((metric, idx) => (
                  <Card key={idx} className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-shadow">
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

              {/* Three Column Grid: Recent Recommendations, Roadmap, Request Services */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Recent Recommendations */}
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg lg:col-span-1">
                  <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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
                            <p className="text-[10px] text-white/50 mt-1 capitalize">{rec.action}</p>
                          </div>
                          <Button 
                            size="sm"
                            className="text-[10px] bg-primary hover:bg-primary/90 text-white h-6 font-semibold rounded px-2 py-0 shrink-0 whitespace-nowrap"
                            data-testid={`button-view-report-${rec.id}`}
                          >
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button 
                      onClick={() => setActiveSection('solutions')}
                      className="w-full mt-2 text-xs bg-primary hover:bg-primary/90 text-white h-8 font-semibold rounded-md"
                      data-testid="button-view-all-recommendations"
                    >
                      View All Recommendations
                    </Button>
                  </CardContent>
                </Card>

                {/* Roadmap & Initiatives */}
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg lg:col-span-1">
                  <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <h3 className="text-sm font-semibold text-white tracking-wide">Roadmap & Initiatives</h3>
                  </div>
                  <CardContent className="p-4 space-y-3">
                    <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 hover:border-blue-500/50 transition-colors">
                      <p className="text-xs font-semibold text-white mb-1">Q2 2026 Rollout</p>
                      <p className="text-[10px] text-white/60">Advanced Analytics & Reporting</p>
                    </div>
                    <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/30 hover:border-green-500/50 transition-colors">
                      <p className="text-xs font-semibold text-white mb-1">Q3 2026 Launch</p>
                      <p className="text-[10px] text-white/60">Mobile App & Offline Mode</p>
                    </div>
                    <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 hover:border-amber-500/50 transition-colors">
                      <p className="text-xs font-semibold text-white mb-1">In Progress</p>
                      <p className="text-[10px] text-white/60">AI-Powered Insights</p>
                    </div>
                    <Button 
                      onClick={() => setActiveSection('kpis')}
                      className="w-full mt-2 text-xs bg-primary hover:bg-primary/90 text-white h-8 font-semibold rounded-md"
                      data-testid="button-view-roadmap"
                    >
                      Detailed Roadmap
                    </Button>
                  </CardContent>
                </Card>

                {/* Request Services */}
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg lg:col-span-1">
                  <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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
                    <div className="mt-3 p-3 bg-background/50 rounded text-xs text-white/60 border border-white/10">
                      <p className="font-medium text-white/80 mb-1">Available 24/7</p>
                      <p>Expert team ready to support your implementation</p>
                    </div>
                  </CardContent>
                </Card>

              </div>

              {/* Your Solution */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Your Solution</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Current Mode */}
                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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
                              <p className="text-sm font-medium text-white">Discovery & Definition</p>
                            </div>
                            <div className="p-3 bg-background/50 rounded text-white/60 text-xs">Next: Stakeholder approval</div>
                            <Button className="w-full text-xs bg-primary hover:bg-primary/90 text-white h-7 font-semibold rounded-md" data-testid="button-explore-best-practices">
                              Explore Best Practices
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Adoption Heatmap */}
                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Adoption Heatmap</h3>
                    </div>
                    <CardContent className="p-4">
                      <div className="bg-white rounded-lg p-3 shadow-inner">
                        <div className="grid grid-cols-4 gap-[2px] aspect-square mb-3">
                          <div className="col-span-2 bg-amber-500 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                          <div className="bg-orange-400 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                          <div className="row-span-2 bg-amber-500 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                          
                          <div className="row-span-2 bg-amber-600 rounded-sm flex items-end justify-center p-1 hover:ring-2 ring-white/50 transition-all cursor-pointer">
                            <div className="w-4 h-4 rounded-full bg-black/40 flex items-center justify-center">
                               <Target className="w-2.5 h-2.5 text-white" />
                            </div>
                          </div>
                          <div className="col-span-2 bg-amber-400 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                          
                          <div className="bg-orange-400 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                          <div className="bg-amber-300 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                          <div className="bg-green-500 rounded-sm hover:ring-2 ring-white/50 transition-all cursor-pointer"></div>
                        </div>
                        <div className="grid grid-cols-4 gap-1 text-center text-[9px] font-medium text-black/60">
                          <div>Low</div>
                          <div>Med</div>
                          <div>High</div>
                          <div>Opt</div>
                        </div>
                      </div>
                      <p className="text-xs text-white/60 mt-3">72% of users actively engaged</p>
                    </CardContent>
                  </Card>

                  {/* Enablement & Training */}
                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                      <h3 className="text-sm font-semibold text-white tracking-wide">Enablement & Training</h3>
                    </div>
                    <CardContent className="p-4 space-y-3">
                      <div className="p-3 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                        <h4 className="font-semibold text-white text-xs mb-1">Onboarding</h4>
                        <p className="text-[10px] text-white/60 mb-2">Initial training and setup</p>
                        <Button size="sm" className="w-full text-[10px] bg-primary hover:bg-primary/90 h-6 px-2 py-0">Learn More</Button>
                      </div>
                      <div className="p-3 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                        <h4 className="font-semibold text-white text-xs mb-1">Training Academy</h4>
                        <p className="text-[10px] text-white/60 mb-2">Advanced courses available</p>
                        <Button size="sm" className="w-full text-[10px] bg-primary hover:bg-primary/90 h-6 px-2 py-0">Learn More</Button>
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
              {/* Question/Insight Request */}
              <Card className="bg-gradient-to-r from-primary/20 to-blue-500/20 backdrop-blur-sm border border-primary/30 shadow-lg">
                <CardContent className="p-4">
                  <label className="block text-sm font-semibold text-white mb-2">What business challenge are you facing?</label>
                  <textarea 
                    placeholder="e.g., I need to reduce the cost of my factory operations in Eastern Europe. Identify opportunities for me to look at..."
                    className="w-full px-4 py-3 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                    rows={3}
                    data-testid="textarea-value-question"
                  />
                  <Button 
                    onClick={() => setChallengeAnalysisOpen(true)}
                    className="mt-3 text-sm bg-primary hover:bg-primary/90 text-white font-semibold px-6" 
                    data-testid="button-analyze-challenge"
                  >
                    Analyze Challenge
                  </Button>
                </CardContent>
              </Card>

              {/* Critical KPI's Row */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Critical KPI's</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Total Cost Savings", value: "$2.4M", trend: "+18%", trendUp: true },
                    { label: "Process Efficiency", value: "87%", trend: "+12%", trendUp: true },
                    { label: "Implementation Timeline", value: "On Track", trend: "-5%", trendUp: false },
                    { label: "ROI Achievement", value: "156%", trend: "+24%", trendUp: true },
                  ].map((kpi, idx) => (
                    <Card key={idx} className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-shadow">
                      <CardContent className="p-4">
                        <p className="text-xs font-medium text-white/60 uppercase tracking-wider mb-2">{kpi.label}</p>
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
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Roadmap & Initiatives Timeline */}
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Roadmap & Initiatives</h3>
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg overflow-hidden">
                  <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                    <h4 className="text-sm font-semibold text-white tracking-wide">Timeline View</h4>
                  </div>
                  <CardContent className="p-6 overflow-x-auto">
                    {/* Gantt Chart */}
                    <div className="min-w-full">
                      {/* Quarter Headers */}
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

                      {/* Grid Background & Initiatives */}
                      <div className="relative">
                        {/* Grid dividers */}
                        <div className="absolute inset-0 flex pointer-events-none">
                          <div className="w-48 shrink-0"></div>
                          <div className="flex-1 flex gap-1">
                            {[...Array(4)].map((_, idx) => (
                              <div key={idx} className="flex-1 border-r border-white/5 last:border-r-0"></div>
                            ))}
                          </div>
                        </div>

                        {/* Initiatives */}
                        <div className="relative space-y-2">
                          {[
                            { name: "Data Integration", status: "Completed", size: "S", startQ: 0, duration: 1 },
                            { name: "Advanced Analytics Implementation", status: "In Progress", size: "XL", startQ: 0, duration: 2 },
                            { name: "Process Automation Phase 1", status: "In Progress", size: "M", startQ: 1, duration: 1 },
                            { name: "Cost Optimization Program", status: "Planned", size: "L", startQ: 1, duration: 2 },
                            { name: "Supply Chain Visibility", status: "Planned", size: "M", startQ: 2, duration: 2 },
                          ].map((initiative, idx) => {
                            const statusColor = initiative.status === 'Completed' ? 'bg-emerald-500/70' : 
                                                initiative.status === 'In Progress' ? 'bg-primary/70' : 
                                                'bg-amber-500/60';
                            const barWidth = (initiative.duration * 100) / 4;
                            const barLeft = (initiative.startQ * 100) / 4;
                            
                            return (
                              <div key={idx} className="flex gap-2">
                                {/* Initiative Info */}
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

                                {/* Gantt Bar */}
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
            {/* Support Search Bar */}
            <input
              type="text"
              placeholder="How would you like support?"
              value={supportSearch}
              onChange={(e) => setSupportSearch(e.target.value)}
              className="w-full px-4 py-2.5 bg-background/60 border border-white/20 rounded-lg text-white placeholder-white/50 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all"
              data-testid="input-support-search"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* LEFT COLUMN - Current Mode & Activities */}
              <div className="space-y-6">
                {/* Current Mode Toggle */}
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                  <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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
                          <p className="text-sm font-medium text-white">Discovery & Analysis</p>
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
                          {["Define Prototype", "Define Migration Approach", "Business Specifications"].map((activity) => (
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

                {/* Recommended Services - Shows when activity is selected */}
                {selectedActivity && (
                  <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                    <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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
                            <button className="px-3 py-1.5 bg-primary hover:bg-primary/90 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap" data-testid={`button-launch-agent-${idx}`}>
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

              {/* RIGHT COLUMN - Recommendations Tracker */}
              <div>
                <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg h-full">
                  <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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
                            <button className="w-full px-4 py-2.5 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg transition-colors" data-testid="button-approve-recommendation">
                              Approve Recommendation
                            </button>
                            <button className="w-full px-4 py-2.5 bg-background/50 hover:bg-background/60 text-white font-semibold rounded-lg border border-white/10 transition-colors" data-testid="button-request-changes">
                              Request Changes
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 max-h-[600px] overflow-y-auto">
                        {[
                          { id: 1, title: "Process Automation Initiative", status: "In review", stage: "Planned", description: "Automate warehouse operations", impact: "20% efficiency gain", timeline: "Q2 2026", owner: "Jane Smith" },
                          { id: 2, title: "Cloud Infrastructure Migration", status: "Accepted", stage: "In Progress", description: "Move to cloud-native architecture", impact: "30% cost reduction", timeline: "Q1-Q3 2026", owner: "David Lee" },
                          { id: 3, title: "Real-time Analytics Platform", status: "In review", stage: "Planned", description: "Implement advanced analytics", impact: "Better insights", timeline: "Q3 2026", owner: "Sarah Johnson" },
                          { id: 4, title: "Supply Chain Optimization", status: "Accepted", stage: "In Progress", description: "Optimize supplier network", impact: "15% cost reduction", timeline: "Q2-Q4 2026", owner: "Michael Brown" },
                          { id: 5, title: "Customer Portal Redesign", status: "Rejected", stage: "Planned", description: "Modern UI/UX overhaul", impact: "Better UX", timeline: "Postponed", owner: "Emily Davis" },
                        ].map((rec) => (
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
                              onClick={(e) => { e.stopPropagation(); }}
                              className="px-3 py-2 bg-primary hover:bg-primary/90 text-white font-semibold text-xs rounded-lg transition-colors whitespace-nowrap"
                              data-testid={`button-implementation-request-${rec.id}`}
                            >
                              Implementation Request
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                    </div>

                    {/* Services vs Contracted Chart */}
                    <div className="mt-6 pt-6 border-t border-white/10">
                      <p className="text-sm font-semibold text-white mb-4">Planned & Delivered vs Contracted (Quarterly)</p>
                      <div className="space-y-3">
                        {[
                          { quarter: "Q1 2026", planned: 60, delivered: 40, contracted: 80 },
                          { quarter: "Q2 2026", planned: 75, delivered: 65, contracted: 85 },
                          { quarter: "Q3 2026", planned: 85, delivered: 70, contracted: 90 },
                          { quarter: "Q4 2026", planned: 70, delivered: 45, contracted: 80 },
                        ].map((data, idx) => (
                          <div key={idx}>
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
              {/* Adoption Heatmap */}
              <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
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

              {/* Enablement Programs */}
              <Card className="bg-card/60 backdrop-blur-sm border-white/10 shadow-lg">
                <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                  <h3 className="text-sm font-semibold text-white tracking-wide">Enablement Programs</h3>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="p-4 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-white mb-2">Onboarding</h4>
                    <p className="text-sm text-white/60 mb-3">Complete user onboarding and initial training</p>
                    <Button className="w-full text-xs bg-primary hover:bg-primary/90">Learn More</Button>
                  </div>
                  <div className="p-4 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-white mb-2">Training & Academy</h4>
                    <p className="text-sm text-white/60 mb-3">Access advanced training materials and courses</p>
                    <div className="flex gap-2">
                      <Button className="flex-1 text-xs bg-primary hover:bg-primary/90" data-testid="button-access-academy">Access Academy</Button>
                      <Button className="flex-1 text-xs bg-background/50 hover:bg-background/70 border border-white/10 text-white" data-testid="button-bespoke-training">Bespoke Training</Button>
                    </div>
                  </div>
                  <div className="p-4 bg-background/50 rounded-lg border border-white/10 hover:border-primary/50 transition-colors">
                    <h4 className="font-semibold text-white mb-2">Insights Studio</h4>
                    <p className="text-sm text-white/60 mb-3">Analyze performance metrics and insights</p>
                    <Button className="w-full text-xs bg-primary hover:bg-primary/90">View Dashboard</Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Explore Our Products - Full Width */}
            <Card className="bg-gradient-to-r from-blue-500/20 to-primary/20 backdrop-blur-sm border border-primary/30 shadow-lg">
              <div className="bg-primary px-4 py-3 shadow-[0_0_15px_rgba(139,92,246,0.5)]">
                <h3 className="text-sm font-semibold text-white tracking-wide">Explore Our Products</h3>
              </div>
              <CardContent className="p-4">
                <p className="text-xs text-white/60 mb-4">Based on your business needs and current system data, we recommend:</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { name: "IFS Financials", description: "Advanced financial management & planning", matched: "95%" },
                    { name: "IFS Supply Chain", description: "Optimize procurement & inventory", matched: "88%" },
                    { name: "IFS Maintenance", description: "Predictive maintenance & asset mgmt", matched: "92%" },
                    { name: "IFS Planning", description: "Production & resource planning", matched: "85%" },
                  ].map((product, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-background/40 border border-white/10 hover:border-blue-400/50 transition-colors">
                      <div className="flex items-start justify-between mb-2">
                        <p className="text-sm font-semibold text-white">{product.name}</p>
                        <span className="text-[10px] font-bold text-blue-400">{product.matched}</span>
                      </div>
                      <p className="text-xs text-white/60">{product.description}</p>
                    </div>
                  ))}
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
        <DialogContent className="bg-card border-white/10 max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">Challenge Analysis & Recommendations</DialogTitle>
            <DialogDescription className="text-white/60">
              Based on your data and industry best practices, here are the recommended solutions and actions
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Data-Driven Insights Section */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                Your System Data Insights
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { title: "Cost Variance in Eastern Region", insight: "23% higher operating costs vs. baseline", action: "Investigate supply chain" },
                  { title: "Workforce Productivity Gap", insight: "15% below industry benchmark", action: "Process optimization" },
                  { title: "Equipment Downtime", insight: "8.2% utilization loss annually", action: "Maintenance planning" },
                  { title: "Energy Consumption", insight: "12% above comparable facilities", action: "Efficiency audit" },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-primary/10 border border-primary/30">
                    <p className="text-xs font-semibold text-white mb-1">{item.title}</p>
                    <p className="text-[10px] text-primary mb-2">{item.insight}</p>
                    <p className="text-[10px] text-white/60">→ {item.action}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry Best Practice Solutions */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                Industry Best Practice Solutions
              </h4>
              <div className="space-y-2">
                {[
                  { 
                    title: "Lean Manufacturing & Process Optimization", 
                    description: "Reduce waste by 25-35% through systematic process review and automation",
                    impact: "Est. 18-25% cost reduction",
                    timeline: "3-6 months"
                  },
                  { 
                    title: "Predictive Maintenance Program", 
                    description: "Deploy IoT sensors and AI-driven maintenance scheduling to reduce downtime",
                    impact: "Est. 10-15% availability improvement",
                    timeline: "4-8 weeks implementation"
                  },
                  { 
                    title: "Supply Chain Network Optimization", 
                    description: "Restructure supplier relationships and logistics routes for regional facilities",
                    impact: "Est. 12-18% logistics cost savings",
                    timeline: "6-12 months"
                  },
                  { 
                    title: "Energy Efficiency & Sustainability", 
                    description: "LED upgrades, HVAC optimization, and renewable energy integration",
                    impact: "Est. 15-20% energy cost reduction",
                    timeline: "3-9 months"
                  },
                ].map((solution, idx) => (
                  <div key={idx} className="p-4 rounded-lg bg-background/40 border border-white/10 hover:border-emerald-500/30 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="text-sm font-semibold text-white">{solution.title}</p>
                        <p className="text-xs text-white/60 mt-1">{solution.description}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-white/10">
                      <div>
                        <p className="text-[10px] text-white/50 uppercase font-bold">Impact</p>
                        <p className="text-xs text-emerald-400 font-semibold">{solution.impact}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-white/50 uppercase font-bold">Timeline</p>
                        <p className="text-xs text-white/80 font-semibold">{solution.timeline}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div>
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                Next Steps
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <button className="p-3 rounded-lg bg-blue-500/20 border border-blue-500/40 hover:border-blue-500/60 transition-colors text-left" data-testid="action-schedule-workshop">
                  <p className="text-sm font-semibold text-white mb-1">Schedule Workshop</p>
                  <p className="text-[10px] text-white/60">Deep-dive session with our specialists</p>
                </button>
                <button className="p-3 rounded-lg bg-primary/20 border border-primary/40 hover:border-primary/60 transition-colors text-left" data-testid="action-create-roadmap">
                  <p className="text-sm font-semibold text-white mb-1">Create Custom Roadmap</p>
                  <p className="text-[10px] text-white/60">Tailored implementation plan for your challenges</p>
                </button>
                <button className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/40 hover:border-emerald-500/60 transition-colors text-left" data-testid="action-detailed-analysis">
                  <p className="text-sm font-semibold text-white mb-1">Detailed Analysis Report</p>
                  <p className="text-[10px] text-white/60">Full financial and operational impact analysis</p>
                </button>
                <button className="p-3 rounded-lg bg-amber-500/20 border border-amber-500/40 hover:border-amber-500/60 transition-colors text-left" data-testid="action-request-specialist">
                  <p className="text-sm font-semibold text-white mb-1">Request Specialist Review</p>
                  <p className="text-[10px] text-white/60">Connect with industry experts in your domain</p>
                </button>
              </div>
            </div>

            {/* Close Button */}
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <button
                onClick={() => setChallengeAnalysisOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-background/60 hover:bg-background/80 text-white font-semibold transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => setChallengeAnalysisOpen(false)}
                className="flex-1 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white font-semibold transition-colors"
                data-testid="button-contact-support"
              >
                Contact Support
              </button>
            </div>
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
            {/* Timeframe Selection */}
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

            {/* Focus Areas Selection */}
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

            {/* Output Type Selection */}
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

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <Button
                onClick={() => setExecSummaryOpen(false)}
                className="flex-1 bg-background/60 hover:bg-background/80 text-white border border-white/20"
              >
                Cancel
              </Button>
              <Button
                onClick={() => setExecSummaryOpen(false)}
                className="flex-1 bg-primary hover:bg-primary/90 text-white"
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
