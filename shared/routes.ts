import { z } from 'zod';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  market: {
    trending: {
      method: 'GET' as const,
      path: '/api/market/trending',
      input: z.object({
        currency: z.string().optional(),
      }).optional(),
      responses: {
        200: z.object({
          coins: z.array(z.object({
            item: z.object({
              id: z.string(),
              name: z.string(),
              symbol: z.string(),
              market_cap_rank: z.number().nullable(),
              thumb: z.string(),
              large: z.string(),
              price_btc: z.number(),
              score: z.number(),
              data: z.object({
                price: z.string(),
                price_change_percentage_24h: z.record(z.number()),
                market_cap: z.string(),
                total_volume: z.string(),
                sparkline: z.string(),
              }).optional(),
            }),
          })),
        }),
      },
    },
    topGainers: {
      method: 'GET' as const,
      path: '/api/market/gainers',
      input: z.object({
        currency: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.object({
          id: z.string(),
          symbol: z.string(),
          name: z.string(),
          image: z.string(),
          current_price: z.number(),
          market_cap: z.number(),
          market_cap_rank: z.number(),
          price_change_percentage_24h: z.number(),
        })),
      },
    },
    analysis: {
      method: 'POST' as const,
      path: '/api/market/analysis',
      input: z.object({
        query: z.string().optional(),
      }),
      responses: {
        200: z.object({
          analysis: z.string(),
          recommendations: z.array(z.object({
            symbol: z.string(),
            action: z.enum(['buy', 'sell', 'hold', 'watch']),
            reason: z.string(),
          })),
        }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
