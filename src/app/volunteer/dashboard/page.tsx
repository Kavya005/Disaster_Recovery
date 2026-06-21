import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PriorityBadge } from "@/components/dashboard/priority-badge";
import { MOCK_REQUESTS } from "@/app/lib/mock-data";
import { MapPin, Navigation, Package, CheckCircle2, ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function VolunteerDashboard() {
  const activeTasks = MOCK_REQUESTS.slice(0, 1); // Mock one assigned task
  const nearbyRequests = MOCK_REQUESTS.slice(1);

  return (
    <DashboardLayout role="volunteer" userName="John Rescuer">
      <div className="space-y-8">
        <div>
          <h2 className="text-2xl font-headline font-bold text-white mb-1">Operational Status</h2>
          <p className="text-zinc-400">Ready for dispatch. Proximity tracking active.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Task */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-primary flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>
              Current Assignment
            </h3>
            
            {activeTasks.map((task) => (
              <Card key={task.id} className="bg-primary/5 border-primary/20 overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-6 border-b border-primary/10">
                    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <PriorityBadge level={task.priority} />
                          <span className="text-xs font-medium text-primary">ASSIGNED • {task.disasterType}</span>
                        </div>
                        <h4 className="text-2xl font-bold text-white">{task.victimName}</h4>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-zinc-400">ETA to Location</p>
                        <p className="text-xl font-headline font-bold text-accent">12 MIN</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-black/20">
                        <MapPin className="w-5 h-5 text-primary mt-0.5" />
                        <div>
                          <p className="text-xs text-zinc-500 uppercase font-bold">Location</p>
                          <p className="text-sm text-zinc-200">{task.location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 p-3 rounded-lg bg-black/20">
                        <Package className="w-5 h-5 text-accent mt-0.5" />
                        <div>
                          <p className="text-xs text-zinc-500 uppercase font-bold">Required Supplies</p>
                          <p className="text-sm text-zinc-200">First Aid Kit, 2L Water</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button className="bg-primary text-white h-11 px-6">
                        <Navigation className="mr-2 h-4 w-4" /> Start Navigation
                      </Button>
                      <Button variant="outline" className="h-11 border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/10">
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Mark as Completed
                      </Button>
                    </div>
                  </div>
                  
                  {/* Status Timeline */}
                  <div className="p-6 bg-black/20">
                    <h5 className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">Task Lifecycle</h5>
                    <div className="flex items-center gap-0">
                      {[
                        { label: 'Assigned', done: true },
                        { label: 'Dispatched', done: true },
                        { label: 'On Route', done: false },
                        { label: 'Completed', done: false }
                      ].map((step, i, arr) => (
                        <div key={step.label} className="flex items-center flex-1 last:flex-none">
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border-2",
                            step.done ? "bg-primary border-primary text-white" : "bg-transparent border-white/10 text-zinc-600"
                          )}>
                            {step.done ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs">{i+1}</span>}
                          </div>
                          {i < arr.length - 1 && (
                            <div className={cn("h-1 flex-1 mx-2 rounded-full", step.done ? "bg-primary" : "bg-white/10")}></div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mt-12 mb-6">Nearby Emergency Requests</h3>
            <div className="space-y-4">
              {nearbyRequests.map((req) => (
                <Card key={req.id} className="bg-zinc-900/50 border-white/5 hover:border-white/20 transition-all cursor-pointer group">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        <MapPin className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <PriorityBadge level={req.priority} className="text-[10px] px-1.5 py-0" />
                          <span className="text-xs text-zinc-500">{req.location} • 1.4km away</span>
                        </div>
                        <h4 className="font-bold text-white">{req.victimName}</h4>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-zinc-500 hover:text-white">
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Volunteer Stats & Map */}
          <div className="space-y-6">
            <Card className="bg-zinc-900 border-white/5">
              <CardHeader>
                <CardTitle className="text-xl">Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5 text-center">
                  <p className="text-xs text-zinc-500 uppercase mb-1">Rescues</p>
                  <p className="text-2xl font-headline font-bold text-white">12</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5 text-center">
                  <p className="text-xs text-zinc-500 uppercase mb-1">Hours</p>
                  <p className="text-2xl font-headline font-bold text-white">48</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900 border-white/5">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-xl">Relief Map</CardTitle>
                <div className="flex items-center gap-1 text-[10px] text-emerald-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  GPS ON
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full rounded-xl bg-zinc-800 border border-white/5 relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 command-grid opacity-20"></div>
                  <div className="z-10 text-center">
                    <Navigation className="w-8 h-8 text-accent mx-auto mb-2 animate-pulse" />
                    <p className="text-zinc-400 text-xs font-medium uppercase">Active Sector A-9</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-zinc-900 border-white/5">
              <CardHeader>
                <CardTitle className="text-xl">Recent Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { msg: "New flood alert in Sector B", time: "5m ago", color: "text-red-400" },
                  { msg: "Assignment req1 updated", time: "1h ago", color: "text-zinc-400" },
                ].map((notif, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-zinc-500 mt-0.5" />
                    <div className="flex-1">
                      <p className={cn("text-sm", notif.color)}>{notif.msg}</p>
                      <p className="text-[10px] text-zinc-600">{notif.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
