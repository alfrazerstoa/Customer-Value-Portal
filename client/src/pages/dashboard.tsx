import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle2, 
  HelpCircle, 
  XCircle, 
  ArrowDownRight, 
  ArrowUp, 
  ArrowDown,
  Target
} from "lucide-react";

// Mock Data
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
  return (
    <div className="min-h-screen p-4 md:p-8 selection:bg-primary/30 max-w-[1600px] mx-auto">
      {/* Header */}
      <header className="mb-6 border-b border-white/10 pb-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-1">Customer Value Portal</h1>
        <h2 className="text-xl text-sky-400 font-medium tracking-wide">Wireframe</h2>
      </header>

      {/* Top Banner */}
      <div className="bg-card/40 backdrop-blur-md rounded border border-white/10 p-3 mb-6 text-center shadow-lg">
        <h3 className="text-lg font-medium text-white/90">What would you like to do?</h3>
      </div>

      {/* Main Grid - 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* ================= LEFT COLUMN ================= */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          {/* KPI's and Measures */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded">
            <div className="bg-primary px-4 py-1.5 border-b border-primary-foreground/10 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 relative">
              <h2 className="text-sm font-semibold text-white tracking-wide">KPI's and Measures</h2>
            </div>
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                
                {/* Quadrant Chart Mockup */}
                <div className="flex-1 aspect-square sm:aspect-auto sm:h-[220px] bg-background/80 rounded border border-white/10 relative overflow-hidden flex flex-col">
                  {/* Axis lines */}
                  <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/20 z-0"></div>
                  <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-white/20 z-0"></div>
                  
                  {/* Labels */}
                  <span className="absolute top-3 left-3 text-xs text-white/60 font-mono z-10">KPI One...</span>
                  <span className="absolute top-3 right-3 text-xs text-white/60 font-mono z-10">KPI Two....</span>
                  <span className="absolute bottom-3 left-3 text-xs text-white/60 font-mono z-10">KPI Three....</span>
                  <span className="absolute bottom-3 right-3 text-xs text-white/60 font-mono z-10">KPI Four....</span>
                  
                  {/* Quadrants */}
                  <div className="flex-1 grid grid-cols-2 grid-rows-2 z-10">
                    <div className="flex items-center justify-center">
                       <ArrowDown className="w-10 h-10 text-red-500 drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" strokeWidth={3} />
                    </div>
                    <div className="flex items-center justify-center">
                       <ArrowUp className="w-10 h-10 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" strokeWidth={3} />
                    </div>
                    <div className="flex items-center justify-center">
                       <ArrowUp className="w-10 h-10 text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" strokeWidth={3} />
                    </div>
                    <div className="flex items-center justify-center">
                       <ArrowDownRight className="w-10 h-10 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" strokeWidth={3} />
                    </div>
                  </div>
                </div>

                {/* KPI Buttons */}
                <div className="flex flex-col justify-between gap-3 w-full sm:w-[140px]">
                  <Button variant="secondary" className="w-full flex-1 min-h-12 text-xs bg-zinc-300 hover:bg-zinc-200 text-zinc-900 shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold transition-all">
                    Trends
                  </Button>
                  <Button variant="secondary" className="w-full flex-1 min-h-12 text-xs bg-zinc-300 hover:bg-zinc-200 text-zinc-900 shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold transition-all">
                    Roadmap & Initiatives
                  </Button>
                  <Button variant="secondary" className="w-full flex-1 min-h-12 text-xs bg-zinc-300 hover:bg-zinc-200 text-zinc-900 shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold transition-all whitespace-normal h-auto py-2">
                    Industry Benchmarks
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Your Recommendations */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded flex-1">
            <div className="bg-primary px-4 py-1.5 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 relative">
              <h2 className="text-sm font-semibold text-white tracking-wide">Your Recommendations</h2>
            </div>
            <CardContent className="p-4 space-y-2.5">
              {recommendations.map((rec) => (
                <div key={rec.id} className="flex items-center gap-2">
                  <div className="w-5 text-center text-xs text-white/50 bg-black/40 rounded py-1">#</div>
                  <div className="flex-1 bg-zinc-300 rounded-sm flex items-center justify-between px-3 py-1.5 shadow-[inset_0_-2px_0_rgba(0,0,0,0.1)]">
                    <span className="text-xs font-semibold text-zinc-800 truncate">{rec.title}</span>
                    <Button size="sm" variant="outline" className="h-6 text-[10px] bg-zinc-100 hover:bg-white text-zinc-800 border-zinc-400 px-2 py-0">Review</Button>
                  </div>
                  
                  {/* Status Box */}
                  <div className="w-10 h-8 flex justify-center items-center rounded-sm shrink-0" 
                    style={{
                      backgroundColor: rec.status === 'success' ? '#10b981' : rec.status === 'warning' ? '#6b7280' : '#ef4444'
                    }}>
                    {rec.status === 'success' && <CheckCircle2 className="w-5 h-5 text-white drop-shadow-md" />}
                    {rec.status === 'warning' && <span className="text-white font-bold text-lg drop-shadow-md">?</span>}
                    {rec.status === 'error' && <XCircle className="w-5 h-5 text-white drop-shadow-md" />}
                  </div>

                  <Button size="sm" className="w-[100px] h-8 text-xs bg-zinc-300 hover:bg-zinc-200 text-zinc-900 shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold shrink-0">
                    {rec.action}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* ================= MIDDLE COLUMN ================= */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          
          {/* Your solution */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded">
            <div className="bg-primary px-4 py-1.5 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 relative">
              <h2 className="text-sm font-semibold text-white tracking-wide">Your solution</h2>
            </div>
            <CardContent className="p-4">
              <div className="grid grid-cols-2 gap-3 mb-4">
                
                {/* Current Mode */}
                <div className="bg-zinc-300 p-3 rounded-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.1)] flex flex-col">
                  <div className="text-center mb-3">
                     <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider block mb-1">Current Mode</span>
                     <span className="text-sm font-bold text-zinc-900">Implementation</span>
                  </div>
                  
                  <div className="relative mb-4">
                    {/* Fake progress bar styling matching the image */}
                    <div className="flex overflow-hidden bg-zinc-400 h-6 rounded-r-full relative">
                       <div className="w-[40%] bg-primary shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] z-10 relative">
                          {/* Arrow tip shape */}
                          <div className="absolute right-[-10px] top-0 bottom-0 w-5 bg-primary transform rotate-45 origin-top-left z-20"></div>
                       </div>
                    </div>
                  </div>

                  <div className="text-center mt-auto">
                    <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider block mb-1">Discovery</span>
                    <div className="bg-primary text-white text-[10px] font-bold py-1.5 px-2 rounded-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)] mb-1">
                      Define Prototype
                    </div>
                    <div className="bg-white/80 h-5 rounded-sm mb-1"></div>
                    <div className="bg-white/80 h-5 rounded-sm"></div>
                  </div>
                </div>
                
                {/* Scenario Planner */}
                <div className="bg-zinc-300 p-3 rounded-sm shadow-[inset_0_-2px_0_rgba(0,0,0,0.1)] flex flex-col gap-2">
                  <div className="text-center mb-1">
                     <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider">Scenario Planner</span>
                  </div>
                  <Button className="w-full flex-1 h-auto py-2 text-[10px] sm:text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold whitespace-normal">
                    Business Process Best Practice
                  </Button>
                  <Button className="w-full flex-1 h-auto py-2 text-[10px] sm:text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold whitespace-normal">
                    Solution Architecture Review
                  </Button>
                  <Button className="w-full flex-1 h-auto py-2 text-[10px] sm:text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)] rounded-sm font-semibold whitespace-normal">
                    Data Migration Strategy
                  </Button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="flex-1 min-h-[70px] h-auto py-3 text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-4px_0_rgba(0,0,0,0.2),0_0_15px_rgba(139,92,246,0.4)] rounded-xl font-bold whitespace-normal">
                  Deploy Activator & Agent
                </Button>
                <Button className="flex-1 min-h-[70px] h-auto py-3 text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-4px_0_rgba(0,0,0,0.2),0_0_15px_rgba(139,92,246,0.4)] rounded-xl font-bold whitespace-normal">
                  Explore Best Practices
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Planned & Used Services */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded flex-1">
            <div className="bg-primary px-4 py-1.5 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 relative">
              <h2 className="text-sm font-semibold text-white tracking-wide">Planned & Used Services</h2>
            </div>
            <CardContent className="p-4 flex flex-col gap-2.5">
              {plannedServices.map((service, idx) => (
                <div key={idx} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <div className="w-5 text-center text-xs text-white/50 bg-black/40 rounded py-1 shrink-0">#</div>
                  <div className="flex-1 min-w-[150px] bg-primary rounded-sm flex items-center justify-between px-3 py-1.5 shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)]">
                    <span className="text-xs font-semibold text-white truncate mr-2">{service.title}</span>
                    <Button size="sm" variant="secondary" className="h-6 text-[10px] bg-zinc-200 hover:bg-white text-zinc-900 px-2 py-0 shrink-0 shadow-sm">Update</Button>
                  </div>
                  <div className="w-full sm:w-[140px] bg-primary rounded-sm py-1.5 px-2 text-center shadow-[inset_0_-2px_0_rgba(0,0,0,0.2)] shrink-0">
                    <span className="text-xs font-semibold text-white truncate block">{service.date}</span>
                  </div>
                </div>
              ))}
              
              <div className="flex flex-wrap sm:flex-nowrap gap-2 mt-2 pt-2 border-t border-white/5">
                <Button className="flex-1 min-h-16 h-auto py-2 text-[10px] sm:text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] rounded-xl font-bold whitespace-normal">
                  Request Implementation Support
                </Button>
                <Button className="flex-1 min-h-16 h-auto py-2 text-[10px] sm:text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] rounded-xl font-bold whitespace-normal">
                  Review Service Usage
                </Button>
                <Button className="w-full sm:w-16 min-h-16 h-auto py-2 text-xs bg-primary hover:bg-primary/90 text-white shadow-[inset_0_-3px_0_rgba(0,0,0,0.2)] rounded-xl font-bold flex items-center justify-center">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ================= RIGHT COLUMN ================= */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          
          {/* Solution Health */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded">
            <div className="bg-primary px-4 py-1.5 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 relative">
              <h2 className="text-sm font-semibold text-white tracking-wide">Solution Health</h2>
            </div>
            <CardContent className="p-4">
              <h4 className="text-xs font-semibold mb-2 text-white/80 tracking-wide">Adoption Heatmap</h4>
              <div className="bg-white rounded-sm p-1 shadow-inner">
                {/* Heatmap Layout matching wireframe */}
                <div className="grid grid-cols-4 gap-[2px] aspect-[4/3]">
                  {/* Top row */}
                  <div className="col-span-2 row-span-1 bg-amber-500"></div>
                  <div className="col-span-1 row-span-1 bg-orange-400"></div>
                  <div className="col-span-1 row-span-2 bg-amber-500"></div>
                  
                  {/* Second row */}
                  <div className="col-span-1 row-span-2 bg-amber-600 flex items-end p-1">
                    <div className="w-5 h-5 rounded-full bg-black/60 flex items-center justify-center">
                       <Target className="w-3 h-3 text-white" />
                    </div>
                  </div>
                  <div className="col-span-2 row-span-1 bg-amber-400"></div>
                  
                  {/* Third row */}
                  <div className="col-span-1 row-span-1 bg-orange-400"></div>
                  <div className="col-span-1 row-span-1 bg-amber-300"></div>
                  <div className="col-span-1 row-span-1 bg-green-500 relative">
                     {/* Mini grid inside the green one */}
                     <div className="absolute inset-[2px] grid grid-cols-3 grid-rows-2 gap-[1px]">
                        <div className="bg-green-400"></div><div className="bg-green-400"></div><div className="bg-green-400"></div>
                        <div className="bg-green-400"></div><div className="bg-green-400"></div><div className="bg-green-400"></div>
                     </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Enablement */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded bg-transparent">
            <div className="mb-2">
              <h2 className="text-sm font-semibold text-white tracking-wide">Enablement</h2>
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 min-h-[90px] h-auto py-4 bg-primary hover:bg-primary/90 text-sm font-bold shadow-[inset_0_-4px_0_rgba(0,0,0,0.2),0_0_15px_rgba(139,92,246,0.3)] rounded-xl">
                Onboarding
              </Button>
              <Button className="flex-1 min-h-[90px] h-auto py-4 bg-primary hover:bg-primary/90 text-sm font-bold shadow-[inset_0_-4px_0_rgba(0,0,0,0.2),0_0_15px_rgba(139,92,246,0.3)] rounded-xl whitespace-normal text-center">
                Training and IFS Academy
              </Button>
            </div>
          </Card>

          {/* Insights Studio */}
          <Card className="bg-card/60 backdrop-blur-sm border-none shadow-2xl overflow-hidden rounded flex-1">
            <div className="bg-primary px-4 py-1.5 shadow-[0_0_15px_rgba(139,92,246,0.5)] z-10 relative">
              <h2 className="text-sm font-semibold text-white tracking-wide">Insights Studio</h2>
            </div>
            <CardContent className="p-4 h-full">
              <div className="bg-white rounded-sm h-[140px] p-2 flex flex-col shadow-inner">
                {/* Mockup of a chart interface */}
                <div className="h-4 border-b border-black/10 flex justify-between px-1 mb-2">
                   <div className="w-8 h-1.5 bg-black/10 rounded-full"></div>
                   <div className="w-12 h-1.5 bg-black/10 rounded-full"></div>
                </div>
                <div className="flex-1 flex gap-4 items-center px-4">
                  {/* Mock Donut */}
                  <div className="w-16 h-16 rounded-full border-[6px] border-primary border-t-amber-400 border-r-blue-400 relative">
                     <div className="absolute inset-2 bg-white rounded-full"></div>
                  </div>
                  {/* Mock Bars */}
                  <div className="flex-1 flex gap-2 items-end h-16 border-b border-black/10 pb-1">
                     <div className="w-full bg-blue-400/80 rounded-t-sm h-[60%]"></div>
                     <div className="w-full bg-primary/80 rounded-t-sm h-[90%]"></div>
                     <div className="w-full bg-amber-400/80 rounded-t-sm h-[40%]"></div>
                  </div>
                </div>
                <div className="mt-2 h-4 flex gap-1 items-end">
                   {/* Mini line chart mock */}
                   <svg viewBox="0 0 100 20" className="w-full h-full preserve-aspect-ratio-none">
                     <path d="M0,15 L20,10 L40,18 L60,5 L80,12 L100,2" fill="none" stroke="rgba(139,92,246,0.5)" strokeWidth="2" />
                   </svg>
                </div>
              </div>
            </CardContent>
          </Card>
          
        </div>

      </div>
    </div>
  );
}
