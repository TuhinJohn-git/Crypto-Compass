import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";

export type Currency = "usd" | "inr" | "eur" | "gbp";

export interface CurrencyConfig {
  label: string;
  value: Currency;
  symbol: string;
}

export const CURRENCIES: Record<Currency, CurrencyConfig> = {
  usd: { label: "USD", value: "usd", symbol: "$" },
  inr: { label: "INR", value: "inr", symbol: "₹" },
  eur: { label: "EUR", value: "eur", symbol: "€" },
  gbp: { label: "GBP", value: "gbp", symbol: "£" },
};

export function formatCurrency(value: number, currency: Currency = "usd") {
  const config = CURRENCIES[currency] || CURRENCIES.usd;
  return `${config.symbol}${value.toLocaleString(undefined, {
    minimumFractionDigits: value < 1 ? 4 : 2,
    maximumFractionDigits: value < 1 ? 6 : 2,
  })}`;
}

// GET /api/market/trending
export function useTrendingCoins() {
  return useQuery({
    queryKey: [api.market.trending.path],
    queryFn: async () => {
      const res = await fetch(api.market.trending.path);
      if (!res.ok) throw new Error("Failed to fetch trending coins");
      return api.market.trending.responses[200].parse(await res.json());
    },
    refetchInterval: 60000, // Refresh every minute
  });
}

// GET /api/market/gainers
export function useTopGainers(currency: string = "usd") {
  return useQuery({
    queryKey: [api.market.topGainers.path, { currency }],
    queryFn: async () => {
      const url = new URL(api.market.topGainers.path, window.location.origin);
      url.searchParams.set("currency", currency);
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch top gainers");
      return api.market.topGainers.responses[200].parse(await res.json());
    },
    refetchInterval: 60000,
  });
}

// POST /api/market/analysis
export function useMarketAnalysis() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (query?: string) => {
      const res = await fetch(api.market.analysis.path, {
        method: api.market.analysis.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });
      
      if (!res.ok) throw new Error("Failed to generate market analysis");
      return api.market.analysis.responses[200].parse(await res.json());
    },
  });
}
