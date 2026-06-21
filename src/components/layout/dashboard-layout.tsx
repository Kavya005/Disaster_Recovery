"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Shield, 
  LayoutDashboard, 
  Map as MapIcon, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Bell, 
  Activity, 
  Package, 
  Users,
  Settings,
  PlusCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserRole } from "@/lib/types";
import { cn } from "@/lib/utils";

interface NavItem {
  title: string;
  href: string;
  icon: any;
  roles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard, roles: ["admin"] },
  { title: "Dashboard", href: "/victim/dashboard", icon: LayoutDashboard, roles: ["victim"] },
  { title: "Dashboard", href: "/volunteer/dashboard", icon: LayoutDashboard, roles: ["volunteer"] },
  { title: "Relief Map", href: "/map", icon: MapIcon, roles: ["admin", "volunteer"] },
  { title: "New Request", href: "/victim/request", icon: PlusCircle, roles: ["victim"] },
  { title: "Resources", href: "/admin/resources", icon: Package, roles: ["admin"] },
  { title: "Volunteers", href: "/admin/volunteers", icon: Users, roles: ["admin"] },
  { title: "Activity", href: "/activity", icon: Activity, roles: ["admin", "volunteer", "victim"] },
  { title: "Profile", href: "/profile", icon: User, roles: ["admin", "volunteer", "victim"] },
];

export function DashboardLayout({ children, role, userName }: { children: React.ReactNode; role: UserRole; userName: string }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const filteredNav = NAV_ITEMS.filter(item => item.roles.includes(role));

  return (
    <div className="flex h-screen bg-[#0F1115] text-white overflow-hidden">
      {/* Sidebar for Desktop */}
      <aside className="hidden md:flex flex-col w-64 border-r border-white/10 bg-[#0F1115]">
        <div className="p-6 h-20 flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-headline font-bold">Relief<span className="text-primary">Grid</span></span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          {filteredNav.map((item) => (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                pathname === item.href 
                  ? "bg-primary text-white shadow-[0_0_15px_rgba(41,121,255,0.3)]" 
                  : "text-zinc-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <Button variant="ghost" className="w-full justify-start text-zinc-400 hover:text-red-400 hover:bg-red-400/10" asChild>
            <Link href="/">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </Link>
          </Button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/10 flex items-center justify-between px-6 bg-[#0F1115]/80 backdrop-blur-md z-30">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-headline font-bold text-white hidden sm:block">
              {pathname.split('/').pop()?.replace(/^\w/, (c) => c.toUpperCase()) || "Dashboard"}
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-zinc-400">Response System Online</span>
            </div>
            
            <Button variant="ghost" size="icon" className="relative text-zinc-400 hover:text-white">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-[#0F1115]"></span>
            </Button>
            
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <div className="text-right hidden lg:block">
                <p className="text-sm font-medium text-white">{userName}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-widest">{role}</p>
              </div>
              <Avatar className="h-9 w-9 border-2 border-primary/20">
                <AvatarImage src={`https://picsum.photos/seed/${userName}/40`} />
                <AvatarFallback className="bg-primary/20 text-primary">{userName.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-white/10">
          {children}
        </main>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 w-64 bg-[#0F1115] border-r border-white/10 flex flex-col">
            <div className="p-6 h-20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-primary" />
                <span className="text-xl font-headline font-bold">ReliefGrid</span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-1">
              {filteredNav.map((item) => (
                <Link 
                  key={item.href} 
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                    pathname === item.href ? "bg-primary text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.title}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
