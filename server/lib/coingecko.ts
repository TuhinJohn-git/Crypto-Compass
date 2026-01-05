import axios from "axios";

const COINGECKO_API = "https://api.coingecko.com/api/v3";

export async function getTrending() {
  const response = await axios.get(`${COINGECKO_API}/search/trending`);
  return response.data;
}

export async function getTopGainers(currency: string = "usd") {
  try {
    // Fetch top 100 coins by market cap and sort by 24h change
    const response = await axios.get(`${COINGECKO_API}/coins/markets`, {
      params: {
        vs_currency: currency,
        order: "market_cap_desc",
        per_page: 100,
        page: 1,
        sparkline: false,
      },
    });

    const allCoins = response.data;
    // Sort by percentage change descending
    const gainers = allCoins.sort((a: any, b: any) => b.price_change_percentage_24h - a.price_change_percentage_24h);
    
    // Return top 10
    return gainers.slice(0, 10);
  } catch (error) {
    console.error("Error fetching gainers from CoinGecko:", error);
    // Return empty array instead of throwing to prevent 500
    return [];
  }
}
