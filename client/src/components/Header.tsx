import { Search, Bell, User } from "lucide-react";

export function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1 font-medium">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input 
            placeholder="Search assets..." 
            className="bg-secondary/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent w-64 transition-all"
          />
        </div>
        
        <button className="w-10 h-10 rounded-full bg-secondary/50 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors relative">
          <Bell className="w-5 h-5 text-white" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
        </button>
        
        <button className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          <User className="w-5 h-5 text-white" />
        </button>
      </div>
    </header>
  );
}
