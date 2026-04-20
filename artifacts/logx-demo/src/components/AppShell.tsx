import { Link, useLocation } from "wouter";
import { LayoutDashboard, ClipboardList, Clock, BarChart2, Tag, Settings } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export default function AppShell({ children, pageTitle }: { children: React.ReactNode, pageTitle: string }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/dashboard", icon: LayoutDashboard, tooltip: "Dashboard" },
    { href: "/journal", icon: ClipboardList, tooltip: "Journal" },
    { href: "/journey", icon: Clock, tooltip: "Journey" },
    { href: "/insights", icon: BarChart2, tooltip: "Insights" },
    { href: "/tag", icon: Tag, tooltip: "Tag Trade" },
  ];

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      {/* Sidebar */}
      <div className="w-16 flex-shrink-0 bg-card border-r border-white/5 flex flex-col items-center py-4 z-20 relative">
        <Link href="/" className="mb-8">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-600 flex items-center justify-center font-mono font-bold text-white text-sm cursor-pointer shadow-lg hover:opacity-90 transition-opacity">
            LX
          </div>
        </Link>

        <div className="flex-1 w-full flex flex-col items-center gap-2">
          {navItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <Tooltip key={item.href}>
                <TooltipTrigger asChild>
                  <div className="relative w-full flex justify-center">
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#00c896]" />
                    )}
                    <Link href={item.href} className={`w-10 h-10 flex items-center justify-center rounded-md transition-colors ${isActive ? 'bg-[rgba(0,200,150,0.12)] text-[#00c896]' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}>
                      <Icon className="w-5 h-5" />
                    </Link>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right">
                  <p>{item.tooltip}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>

        <div className="w-full flex flex-col items-center gap-4 mt-auto">
          <Tooltip>
            <TooltipTrigger asChild>
              <button className="w-10 h-10 flex items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right">
              <p>Settings</p>
            </TooltipContent>
          </Tooltip>

          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-emerald-700 flex items-center justify-center font-sans font-medium text-xs text-white border border-white/10 shadow-sm cursor-pointer">
            VJ
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-14 flex-shrink-0 bg-card border-b border-white/5 flex items-center justify-between px-6 z-10 sticky top-0">
          <div className="font-mono text-[10px] uppercase text-muted-foreground tracking-wider">
            {pageTitle}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/[0.02]">
              <div className="w-2 h-2 rounded-full bg-[#00c896] animate-pulse" />
              <span className="font-sans text-xs text-muted-foreground">Zerodha Live</span>
            </div>
            
            <div className="font-mono text-xs text-muted-foreground border-l border-white/10 pl-4">
              {new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })} IST
            </div>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-auto bg-background/50">
          {children}
        </main>
      </div>
    </div>
  );
}
