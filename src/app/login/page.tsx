import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Shield } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#0F1115] command-grid flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(41,121,255,0.4)]">
            <Shield className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-headline font-bold text-white tracking-tight">Relief<span className="text-primary">Grid</span></h1>
          <p className="text-zinc-500 mt-2 uppercase tracking-widest text-xs font-bold">Encrypted Response Protocol</p>
        </div>

        <Card className="bg-zinc-900/80 border-white/10 backdrop-blur-md">
          <CardHeader>
            <CardTitle className="text-xl">Secure Login</CardTitle>
            <CardDescription>Enter your responder credentials</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-400">Response Email</Label>
              <Input id="email" type="email" placeholder="commander@reliefgrid.org" className="bg-white/5 border-white/10 text-white h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pass" className="text-zinc-400">Security Key</Label>
              <Input id="pass" type="password" placeholder="••••••••" className="bg-white/5 border-white/10 text-white h-12" />
            </div>
            <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold text-lg mt-4 shadow-[0_0_15px_rgba(41,121,255,0.3)]">
              INITIATE AUTH
            </Button>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <div className="flex items-center gap-2 w-full text-zinc-500 text-xs uppercase font-bold">
              <div className="h-px flex-1 bg-white/10"></div>
              <span>SIMULATED ROLES</span>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
            <div className="grid grid-cols-3 gap-2 w-full">
              <Button variant="outline" className="text-[10px] h-8 border-white/5 hover:bg-primary/10 hover:text-primary" asChild>
                <Link href="/admin/dashboard">ADMIN</Link>
              </Button>
              <Button variant="outline" className="text-[10px] h-8 border-white/5 hover:bg-emerald-500/10 hover:text-emerald-500" asChild>
                <Link href="/volunteer/dashboard">VOLUNTEER</Link>
              </Button>
              <Button variant="outline" className="text-[10px] h-8 border-white/5 hover:bg-accent/10 hover:text-accent" asChild>
                <Link href="/victim/request">VICTIM</Link>
              </Button>
            </div>
            <p className="text-center text-sm text-zinc-500 mt-4">
              Don't have an account? <Link href="/signup" className="text-primary hover:underline">Register Responder</Link>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
