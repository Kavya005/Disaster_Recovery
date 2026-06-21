import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PriorityBadge } from "@/components/dashboard/priority-badge";
import { generateSituationSummary } from "@/ai/flows/generate-situation-summary";
import { MOCK_REQUESTS, MOCK_USERS } from "@/app/lib/mock-data";
import { Activity, AlertTriangle, Users, CheckCircle, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function AdminDashboard() {
  // Call AI for dynamic situation summary
  const summaryData = await generateSituationSummary({
    activeRequestsCount: MOCK_REQUESTS.length,
    criticalRequestsCount: MOCK_REQUESTS.filter(r => r.priority === 'Critical').length,
    hotspotsAndNeeds: ["Zone A requires medical teams", "Zone B food shortage"],
    availableVolunteers: MOCK_USERS.filter(u => u.role === 'volunteer').length,
    resourceShortages: ["Blankets in Shelter C", "High-grade antibiotics"],
  });

  const stats = [
    { label: "Total Requests", value: MOCK_REQUESTS.length, icon: Activity, color: "text-blue-500" },
    { label: "Critical Cases", value: MOCK_REQUESTS.filter(r => r.priority === 'Critical').length, icon: AlertTriangle, color: "text-red-500" },
    { label: "Active Volunteers", value: MOCK_USERS.filter(u => u.role === 'volunteer').length, icon: Users, color: "text-emerald-500" },
    { label: "Completed", value: 142, icon: CheckCircle, color: "text-primary" },
  ];

  return (
    <DashboardLayout role="admin" userName="Commander Sarah">
      <div className="space-y-8">
        {/* Executive Summary Section */}
        <section>
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-headline font-bold text-white mb-1">Incident Command</h2>
              <p className="text-zinc-400">Real-time disaster intelligence and resource management</p>
            </div>
            <div className="flex gap-2">
              <Button className="bg-primary text-white">Export Report</Button>
              <Button variant="outline" className="border-white/10 text-white">System Settings</Button>
            </div>
          </div>

          <Card className="bg-primary/5 border-primary/20 overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <Activity className="w-24 h-24 text-primary" />
            </div>
            <CardContent className="pt-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-primary mb-3">AI SITUATION SUMMARY</h3>
              <p className="text-xl font-medium text-white leading-relaxed max-w-4xl">
                {summaryData.summary}
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="bg-zinc-900/50 border-white/5">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
                  <p className="text-3xl font-headline font-bold text-white mt-1">{stat.value}</p>
                </div>
                <div className={cn("p-3 rounded-xl bg-white/5", stat.color)}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Priority Queue */}
          <Card className="lg:col-span-2 bg-zinc-900/50 border-white/5">
            <CardHeader>
              <CardTitle className="text-xl">Intelligent Incident Triage</CardTitle>
              <CardDescription>Emergency requests sorted by AI priority scoring</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {MOCK_REQUESTS.map((req) => (
                  <div key={req.id} className="group p-4 rounded-xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all">
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <PriorityBadge level={req.priority} className={req.priority === 'Critical' ? 'animate-pulse-critical' : ''} />
                          <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">{req.disasterType} Incident • #{req.id}</span>
                        </div>
                        <h4 className="text-lg font-bold text-white mb-1">{req.victimName}</h4>
                        <div className="flex items-center gap-4 text-xs text-zinc-400 mb-3">
                          <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-primary" /> {req.location}</span>
                          <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> {new Date(req.createdAt).toLocaleTimeString()}</span>
                        </div>
                        <p className="text-sm text-zinc-300 italic bg-black/30 p-3 rounded-lg border-l-4 border-primary/50">
                          &quot;{req.priorityReasoning}&quot;
                        </p>
                      </div>
                      <div className="flex sm:flex-col gap-2 w-full sm:w-auto">
                        <Button size="sm" className="w-full bg-primary text-white">Assign Now</Button>
                        <Button size="sm" variant="outline" className="w-full border-white/10 text-white">View Details</Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Resource Status */}
          <div className="space-y-6">
            <Card className="bg-zinc-900/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-xl">Supply Chain Status</CardTitle>
                <CardDescription>Critical resource availability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { name: "Medical Kits", val: 82, color: "bg-blue-500" },
                  { name: "Potable Water", val: 45, color: "bg-cyan-500" },
                  { name: "Emergency Rations", val: 30, color: "bg-amber-500" },
                  { name: "Rescue Boats", val: 12, color: "bg-red-500" },
                ].map((item) => (
                  <div key={item.name} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-zinc-400">{item.name}</span>
                      <span className="text-white font-bold">{item.val}%</span>
                    </div>
                    <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full transition-all duration-1000", item.color)} style={{ width: `${item.val}%` }}></div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-zinc-900/50 border-white/5">
              <CardHeader>
                <CardTitle className="text-xl">Active Hotspots</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px] w-full rounded-xl bg-zinc-800 border border-white/5 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 command-grid opacity-20"></div>
                  <MapPin className="w-8 h-8 text-primary animate-bounce" />
                  <span className="text-zinc-500 text-xs font-medium uppercase mt-12 absolute">Geospatial Data Processing...</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
