import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Shield, Users, Activity, Zap, ArrowRight, Globe } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0F1115] command-grid">
      <header className="px-6 h-20 flex items-center border-b border-white/10">
        <Link className="flex items-center justify-center gap-2" href="#">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Shield className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-headline font-bold text-white">Relief<span className="text-primary">Grid</span></span>
        </Link>
        <nav className="ml-auto flex gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors text-zinc-400" href="/login">Login</Link>
          <Button asChild size="sm" variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Link href="/signup">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-24 md:py-32 flex flex-col items-center text-center px-6">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full text-xs font-semibold text-primary mb-8 animate-pulse">
            <Zap className="h-3 w-3" />
            AI-POWERED DISASTER RESPONSE
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-white mb-6 leading-tight max-w-4xl">
            Command & Control the <span className="text-primary">Unpredictable</span>
          </h1>
          <p className="max-w-2xl text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed">
            ReliefGrid uses advanced GenAI to triage emergencies, optimize resource logistics, and synchronize volunteers in real-time.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary text-white font-bold h-14 px-8 rounded-xl hover:bg-primary/90">
              <Link href="/signup?role=victim" className="flex items-center gap-2">
                I Need Help <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 rounded-xl border-white/10 bg-white/5 text-white hover:bg-white/10">
              <Link href="/signup?role=volunteer">
                Volunteer Now
              </Link>
            </Button>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 max-w-6xl mx-auto pb-24">
          <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group">
            <Activity className="h-12 w-12 text-primary mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-headline font-bold text-white mb-3">AI Triage</h3>
            <p className="text-zinc-400 leading-relaxed">Intelligent risk assessment engine that prioritizes requests based on demographic danger and environmental severity.</p>
          </div>
          <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group">
            <Globe className="h-12 w-12 text-accent mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-headline font-bold text-white mb-3">Live Geospatial</h3>
            <p className="text-zinc-400 leading-relaxed">Interactive heatmaps and real-time location tracking for responders and supply chains across disaster zones.</p>
          </div>
          <div className="bg-zinc-900/50 p-8 rounded-2xl border border-white/5 hover:border-primary/20 transition-all group">
            <Users className="h-12 w-12 text-emerald-400 mb-6 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-headline font-bold text-white mb-3">Volunteer Sync</h3>
            <p className="text-zinc-400 leading-relaxed">Automated matching of skilled volunteers to critical tasks based on proximity, expertise, and availability.</p>
          </div>
        </section>
      </main>
      <footer className="py-12 border-t border-white/10 px-6 flex flex-col md:flex-row justify-between items-center text-zinc-500 gap-6">
        <p className="text-sm">© 2024 ReliefGrid AI Response Platforms. Secured Command Center.</p>
        <div className="flex gap-6 text-sm">
          <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-white transition-colors">Security</Link>
          <Link href="#" className="hover:text-white transition-colors">Support</Link>
        </div>
      </footer>
    </div>
  );
}
