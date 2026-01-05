import { useTrendingCoins, useTopGainers, CURRENCIES, type Currency, formatCurrency } from "@/hooks/use-market";
import { Navigation } from "@/components/Navigation";
import { Header } from "@/components/Header";
import { MetricCard } from "@/components/MetricCard";
import { TrendChart } from "@/components/TrendChart";
import { AIInsights } from "@/components/AIInsights";
import { motion } from "framer-motion";
import { Flame, TrendingUp, BarChart3, ArrowRight, Activity, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Dashboard() {
  const [currency, setCurrency] = useState<Currency>("inr");
  const { data: trending, isLoading: isLoadingTrending } = useTrendingCoins();
  const { data: gainers, isLoading: isLoadingGainers } = useTopGainers(currency);

  // Skeleton loaders
  if (isLoadingTrending || isLoadingGainers) {
    return (
      <div className="flex h-screen bg-background text-foreground overflow-hidden">
        <Navigation />
        <main className="flex-1 overflow-y-auto grid-bg p-6 md:p-10">
          <div className="animate-pulse space-y-8 max-w-7xl mx-auto">
            <div className="h-10 w-64 bg-white/5 rounded-lg"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-32 bg-white/5 rounded-2xl"></div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="h-96 bg-white/5 rounded-2xl"></div>
              <div className="h-96 bg-white/5 rounded-2xl"></div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const topTrending = trending?.coins.slice(0, 3) || [];
  const topGainers = gainers?.slice(0, 5) || [];

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background text-foreground overflow-hidden">
      <Navigation />
      
      <main className="flex-1 overflow-y-auto grid-bg">
        <div className="p-6 md:p-10 max-w-7xl mx-auto pb-24 md:pb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <Header title="Market Overview" subtitle="Real-time insights and AI analysis" />
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Currency</span>
              <Select value={currency} onValueChange={(v) => setCurrency(v as Currency)}>
                <SelectTrigger className="w-[100px] bg-white/5 border-white/10 h-9">
                  <SelectValue placeholder="Currency" />
                </SelectTrigger>
                <SelectContent className="bg-background border-white/10">
                  {Object.values(CURRENCIES).map((c) => (
                    <SelectItem key={c.value} value={c.value} className="focus:bg-primary/10">
                      {c.label} ({c.symbol})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Quick Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <MetricCard 
              title="Global Market Cap" 
              value="$2.41T" 
              change={2.4} 
              prefix=""
              delay={0}
              icon={<BarChart3 className="w-16 h-16" />}
            />
            <MetricCard 
              title="24h Volume" 
              value="$84.2B" 
              change={-5.1} 
              prefix=""
              delay={1}
              icon={<Activity className="w-16 h-16" />}
            />
            <MetricCard 
              title="BTC Dominance" 
              value="52.4" 
              suffix="%" 
              change={0.2} 
              delay={2}
              icon={<TrendingUp className="w-16 h-16" />}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
            {/* Left Column: Trending & Gainers */}
            <div className="xl:col-span-2 space-y-8">
              
              {/* Top Trending Section */}
              <section>
                <div className="flex items-center gap-2 mb-4">
                  <Flame className="w-5 h-5 text-orange-500" />
                  <h2 className="text-xl font-bold font-display">Trending Now</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {topTrending.map((coin, idx) => (
                    <motion.div
                      key={coin.item.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass-card p-4 rounded-xl flex flex-col justify-between hover:border-primary/50 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <img 
                            src={coin.item.thumb} 
                            alt={coin.item.name} 
                            className="w-10 h-10 rounded-full"
                          />
                          <div>
                            <h3 className="font-bold text-white group-hover:text-primary transition-colors">{coin.item.symbol}</h3>
                            <p className="text-xs text-muted-foreground truncate max-w-[80px]">{coin.item.name}</p>
                          </div>
                        </div>
                        <div className="px-2 py-1 rounded bg-white/5 text-xs font-mono">
                          #{coin.item.market_cap_rank || 'N/A'}
                        </div>
                      </div>
                      
                      {coin.item.data?.sparkline ? (
                        <div className="h-12 w-full mt-2 opacity-50 group-hover:opacity-100 transition-opacity">
                          <img src={coin.item.data.sparkline} alt="chart" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all" />
                        </div>
                      ) : (
                        <div className="h-12 w-full mt-2 bg-white/5 rounded animate-pulse" />
                      )}

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                         <span className="text-sm font-medium text-white">
                           {coin.item.data?.price ? (
                             typeof coin.item.data.price === 'number' 
                               ? formatCurrency(coin.item.data.price, currency)
                               : coin.item.data.price
                           ) : "N/A"}
                         </span>
                         {coin.item.data?.price_change_percentage_24h?.[currency] !== undefined && (
                           <span className={cn(
                             "text-xs font-bold flex items-center",
                             coin.item.data.price_change_percentage_24h[currency] >= 0 ? "text-primary" : "text-destructive"
                           )}>
                             {coin.item.data.price_change_percentage_24h[currency] >= 0 ? '+' : ''}
                             {coin.item.data.price_change_percentage_24h[currency].toFixed(2)}%
                           </span>
                         )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Top Gainers Table */}
              <section className="glass-card rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-bold font-display">Top Booms (24h)</h2>
                  </div>
                  <button className="text-xs font-medium text-primary hover:text-primary/80 flex items-center gap-1">
                    View All <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-white/5">
                        <th className="pb-3 pl-4 font-medium">Asset</th>
                        <th className="pb-3 font-medium text-right">Price</th>
                        <th className="pb-3 font-medium text-right">24h Change</th>
                        <th className="pb-3 pr-4 font-medium text-right">Mkt Cap</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {topGainers.map((coin, idx) => (
                        <motion.tr 
                          key={coin.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + (idx * 0.05) }}
                          className="hover:bg-white/5 transition-colors group cursor-pointer"
                        >
                          <td className="py-4 pl-4">
                            <div className="flex items-center gap-3">
                              <span className="text-muted-foreground font-mono text-xs w-4">{idx + 1}</span>
                              <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                              <div>
                                <div className="font-bold text-white group-hover:text-primary transition-colors">{coin.symbol.toUpperCase()}</div>
                                <div className="text-xs text-muted-foreground">{coin.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 text-right font-mono text-sm">
                            {formatCurrency(coin.current_price, currency)}
                          </td>
                          <td className="py-4 text-right">
                            <div className="inline-flex items-center px-2 py-1 rounded bg-primary/10 text-primary text-xs font-bold">
                              <ArrowUpRight className="w-3 h-3 mr-1" />
                              {coin.price_change_percentage_24h.toFixed(2)}%
                            </div>
                          </td>
                          <td className="py-4 pr-4 text-right text-sm text-muted-foreground">
                            {CURRENCIES[currency].symbol}{(coin.market_cap / 1000000).toFixed(0)}M
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>

            {/* AI Column */}
            <div className="xl:col-span-1 space-y-8">
              <AIInsights />
              
              <div className="glass-card p-6 rounded-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                <h3 className="font-bold font-display text-lg mb-4">Fear & Greed Index</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-4xl font-bold text-primary">74</span>
                  <span className="text-sm font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">Greed</span>
                </div>
                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 w-[74%]" />
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  Market sentiment is currently bullish. Investors are showing confidence in major assets.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
