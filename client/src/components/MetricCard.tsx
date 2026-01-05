import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon?: React.ReactNode;
  delay?: number;
  prefix?: string;
  suffix?: string;
}

export function MetricCard({ 
  title, 
  value, 
  change, 
  icon, 
  delay = 0,
  prefix = "",
  suffix = "" 
}: MetricCardProps) {
  const isPositive = change !== undefined && change >= 0;
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.1 }}
      className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:bg-secondary/70 transition-colors"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        {icon || <Activity className="w-16 h-16" />}
      </div>
      
      <h3 className="text-muted-foreground text-sm font-medium mb-2 uppercase tracking-wider">{title}</h3>
      
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-display font-bold text-white">
          {prefix}{value}{suffix}
        </span>
      </div>
      
      {change !== undefined && (
        <div className={cn(
          "flex items-center mt-3 text-sm font-medium px-2 py-1 rounded-full w-fit",
          isPositive ? "text-primary bg-primary/10" : "text-destructive bg-destructive/10"
        )}>
          {isPositive ? <ArrowUpRight className="w-4 h-4 mr-1" /> : <ArrowDownRight className="w-4 h-4 mr-1" />}
          {Math.abs(change).toFixed(2)}%
        </div>
      )}
    </motion.div>
  );
}
