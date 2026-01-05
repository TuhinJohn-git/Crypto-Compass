import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type } from "@shared/routes";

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
export function useTopGainers() {
  return useQuery({
    queryKey: [api.market.topGainers.path],
    queryFn: async () => {
      const res = await fetch(api.market.topGainers.path);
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
    // We don't necessarily need to invalidate queries since this is an on-demand generation
    // but we could store it in a query cache if we wanted persistence
  });
}
