import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import { registerChatRoutes } from "./replit_integrations/chat";
import { registerImageRoutes } from "./replit_integrations/image";
import { openai } from "./replit_integrations/image/client"; // Re-using client
import { getTrending, getTopGainers } from "./lib/coingecko";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Register AI routes
  registerChatRoutes(app);
  registerImageRoutes(app);

  // Market Routes
  app.get(api.market.trending.path, async (req, res) => {
    try {
      const data = await getTrending();
      res.json(data);
    } catch (error) {
      console.error("Error fetching trending:", error);
      // Return empty structure to prevent frontend crash
      res.json({ coins: [] });
    }
  });

  app.get(api.market.topGainers.path, async (req, res) => {
    try {
      const currency = (req.query.currency as string) || "usd";
      const data = await getTopGainers(currency);
      res.json(data);
    } catch (error) {
      console.error("Error fetching gainers:", error);
      res.status(500).json({ message: "Failed to fetch top gainers" });
    }
  });

  app.post(api.market.analysis.path, async (req, res) => {
    try {
      // Fetch fresh data for analysis
      const [trending, gainers] = await Promise.all([
        getTrending(),
        getTopGainers()
      ]);

      const prompt = `
        As a senior crypto market analyst, provide a high-conviction investment strategy based on this real-time data:
        
        Trending Coins: ${JSON.stringify(trending.coins.map((c: any) => c.item.name).slice(0, 5))}
        Top Gainers: ${JSON.stringify(gainers.map((g: any) => ({ name: g.name, change: g.price_change_percentage_24h })).slice(0, 5))}
        
        Provide:
        1. A sophisticated daily update summary analyzing these trends.
        2. High-profit potential investment recommendations. Focus on coins with strong momentum or clear entry points.
        3. For each recommendation, include a "symbol", a high-conviction "action" (buy/sell/hold/watch), and a detailed "reason" explaining the profit potential.
        
        Format response as JSON with fields: "analysis" (string) and "recommendations" (array of objects).
      `;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0]?.message?.content || "{}");
      res.json(result);
    } catch (error) {
      console.error("Error generating analysis:", error);
      res.status(500).json({ message: "Failed to generate analysis" });
    }
  });

  return httpServer;
}
