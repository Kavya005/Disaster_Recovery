import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Shield, Heart, Users, LifeBuoy } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-[#0F1115] command-grid flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(41,121,255,0.4)]">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-headline font-bold text-white tracking-tight">Register Responder</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="space-y-6">
            <h2 className="text-xl font-headline font-bold text-white">Choose Your Mission</h2>
            <div className="grid grid-cols-1 gap-4">
              {[
                { id: 'victim', icon: LifeBuoy, title: "Request Help", desc: "Report emergencies and track relief status.", color: "text-accent" },
                { id: 'volunteer', icon: Heart, title: "Volunteer", desc: "Respond to nearby incidents and help victims.", color: "text-emerald-500" },
                { id: 'admin', icon: Users, title: "Administrator", desc: "Manage resources, triage, and strategy.", color: "text-primary" },
              ].map((role) => (
                <button key={role.id} className="text-left group p-4 rounded-xl border border-white/10 bg-white/5 hover:border-primary/50 hover:bg-primary/5 transition-all">
                  <div className="flex items-center gap-4">
                    <div className={cn("p-3 rounded-lg bg-black/20 group-hover:scale-110 transition-transform", role.color)}>
                      <role.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white">{role.title}</h3>
                      <p className="text-xs text-zinc-500 leading-relaxed">{role.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <Card className="bg-zinc-900/80 border-white/10 backdrop-blur-md">
            <CardHeader>
              <CardTitle>Responder Details</CardTitle>
              <CardDescription>All communications are end-to-end encrypted</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-zinc-400">Full Name</Label>
                <Input id="name" placeholder="John Rescuer" className="bg-white/5 border-white/10 text-white h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-400">Official Email</Label>
                <Input id="email" type="email" placeholder="john@reliefgrid.org" className="bg-white/5 border-white/10 text-white h-11" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pass" className="text-zinc-400">Security Key</Label>
                <Input id="pass" type="password" placeholder="••••••••" className="bg-white/5 border-white/10 text-white h-11" />
              </div>
              <Button className="w-full h-11 bg-primary hover:bg-primary/90 text-white font-bold mt-4 shadow-[0_0_15px_rgba(41,121,255,0.3)]">
                JOIN COMMAND CENTER
              </Button>
            </CardContent>
            <CardFooter>
              <p className="text-center text-sm text-zinc-500 w-full">
                Already registered? <Link href="/login" className="text-primary hover:underline">Login Securely</Link>
              </p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

import { cn } from "@/lib/utils";
