import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Rocket, BrainCircuit, Wallet } from "lucide-react";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { label: "Dashboard", href: "/", icon: <LayoutDashboard className="w-5 h-5" /> },
    { label: "Markets", href: "/markets", icon: <Rocket className="w-5 h-5" /> },
    { label: "AI Insights", href: "/insights", icon: <BrainCircuit className="w-5 h-5" /> },
    { label: "Portfolio", href: "/portfolio", icon: <Wallet className="w-5 h-5" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:relative md:top-0 md:h-screen md:w-64 glass-card md:rounded-none md:border-r md:border-t-0 border-t border-white/10">
      <div className="flex flex-row md:flex-col h-full md:p-6 p-2 justify-around md:justify-start gap-1 md:gap-4">
        <div className="hidden md:flex items-center gap-3 px-4 mb-8">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Rocket className="text-black w-5 h-5 fill-current" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Crypto<span className="text-primary">Boom</span></span>
        </div>

        {navItems.map((item) => (
          <Link key={item.href} href={item.href}>
            <div
              className={cn(
                "flex flex-col md:flex-row items-center md:gap-3 px-3 py-2 md:px-4 md:py-3 rounded-xl cursor-pointer transition-all duration-200 group",
                location === item.href 
                  ? "bg-primary/10 text-primary shadow-[0_0_20px_rgba(16,185,129,0.2)]" 
                  : "text-muted-foreground hover:text-white hover:bg-white/5"
              )}
            >
              <div className={cn("transition-transform duration-200", location === item.href ? "scale-110" : "group-hover:scale-110")}>
                {item.icon}
              </div>
              <span className="text-[10px] md:text-sm font-medium mt-1 md:mt-0">{item.label}</span>
            </div>
          </Link>
        ))}
        
        <div className="hidden md:block mt-auto p-4 rounded-xl bg-gradient-to-br from-secondary to-background border border-white/5">
          <h4 className="font-display font-bold text-white mb-1">Pro Plan</h4>
          <p className="text-xs text-muted-foreground mb-3">Unlock advanced AI signals</p>
          <button className="w-full py-2 text-xs font-bold bg-white text-black rounded-lg hover:bg-gray-200 transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </nav>
  );
}
