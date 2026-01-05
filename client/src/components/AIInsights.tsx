import { useState, useEffect } from "react";
import { useMarketAnalysis } from "@/hooks/use-market";
import { motion, AnimatePresence } from "framer-motion";
import { BrainCircuit, Loader2, TrendingUp, TrendingDown, AlertCircle, RefreshCw, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "crypto_ai_analysis";

export function AIInsights() {
  const { mutate, isPending, data: serverData, error } = useMarketAnalysis();
  const [query, setQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [localData, setLocalData] = useState<any>(null);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLocalData(parsed);
        setHasSearched(true);
      } catch (e) {
        console.error("Failed to parse saved analysis", e);
      }
    }
  }, []);

  // Sync server data to local storage
  useEffect(() => {
    if (serverData) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serverData));
      setLocalData(serverData);
    }
  }, [serverData]);

  const displayData = serverData || localData;

  const handleAnalysis = () => {
    if (!query.trim()) return;
    setHasSearched(true);
    mutate(query);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAnalysis();
  };

  return (
    <div className="glass-card rounded-2xl overflow-hidden border border-primary/20 relative">
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="p-6 border-b border-white/5 bg-secondary/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-purple-800 flex items-center justify-center shadow-lg shadow-accent/20">
            <BrainCircuit className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Market Intelligence AI</h3>
            <p className="text-xs text-muted-foreground">Powered by GPT-4o analysis engine</p>
          </div>
        </div>
        
        {displayData && (
          <button 
            onClick={() => mutate(query)} 
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-muted-foreground hover:text-white"
            title="Refresh Analysis"
          >
            <RefreshCw className={cn("w-5 h-5", isPending && "animate-spin")} />
          </button>
        )}
      </div>

      <div className="p-6 space-y-6">
        {/* Input Area */}
        <div className="relative">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Ask about market conditions, specific coins, or investment strategies..."
            className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-4 pr-12 text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
            disabled={isPending}
          />
          <button 
            onClick={handleAnalysis}
            disabled={!query.trim() || isPending}
            className="absolute right-2 top-2 bottom-2 aspect-square flex items-center justify-center bg-accent text-white rounded-lg hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            {isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
          </button>
        </div>

        {/* Results Area */}
        <AnimatePresence mode="wait">
          {!hasSearched ? (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-10 text-center space-y-4 opacity-50"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                <BrainCircuit className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="max-w-md">
                <h4 className="text-white font-medium mb-1">Waiting for your input</h4>
                <p className="text-sm text-muted-foreground">Ask me to analyze "top DeFi tokens" or "Bitcoin support levels"</p>
              </div>
              
              <div className="flex flex-wrap justify-center gap-2 mt-4">
                {["Current market sentiment?", "Is BTC bullish?", "Top 3 undervalued alts"].map((s) => (
                  <button 
                    key={s}
                    onClick={() => {
                      setQuery(s);
                      setHasSearched(true);
                      mutate(s);
                    }}
                    className="text-xs border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          ) : isPending ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center text-center"
            >
              <div className="relative w-16 h-16 mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-accent/20"></div>
                <div className="absolute inset-0 rounded-full border-4 border-t-accent animate-spin"></div>
                <div className="absolute inset-4 rounded-full bg-accent/10 flex items-center justify-center animate-pulse">
                  <BrainCircuit className="w-4 h-4 text-accent" />
                </div>
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Analyzing Market Data</h3>
              <p className="text-muted-foreground text-sm">Processing real-time signals & trends...</p>
            </motion.div>
          ) : error ? (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-destructive/10 border border-destructive/20 rounded-xl text-destructive flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold">Analysis Failed</h4>
                <p className="text-sm opacity-90">{error.message}</p>
              </div>
            </motion.div>
          ) : displayData ? (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="prose prose-invert max-w-none">
                <div className="bg-background/40 p-4 rounded-xl border border-white/5 text-sm leading-relaxed text-gray-300">
                  {displayData.analysis}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {displayData.recommendations.map((rec: any, idx: number) => (
                  <motion.div
                    key={rec.symbol}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="p-4 rounded-xl border border-white/5 bg-secondary/50 hover:bg-secondary/80 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-bold font-mono text-lg">{rec.symbol}</span>
                      <span className={cn(
                        "text-xs font-bold px-2 py-1 rounded uppercase tracking-wider",
                        rec.action === 'buy' && "bg-primary/20 text-primary",
                        rec.action === 'sell' && "bg-destructive/20 text-destructive",
                        (rec.action === 'hold' || rec.action === 'watch') && "bg-yellow-500/20 text-yellow-500"
                      )}>
                        {rec.action}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground">{rec.reason}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
