
import CoinCard from "@/components/CoinCard";

async function getTopGainers() {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=price_change_percentage_24h_desc&per_page=20&page=1",
      {
        cache: "no-store",
        headers: {
          Accept: "application/json",
        },
      }
    );

    if (!res.ok) {
      console.log("API failed:", res.status);
      return [];
    }

    const data = await res.json();

    return Array.isArray(data) ? data : [];

  } catch (error) {
    console.error("Fetch error:", error);
    return [];
  }
}

export default async function GainersPage() {
  const coins = await getTopGainers();

  return (
    <div className="max-w-6xl mx-auto p-4">

      <h1 className="text-2xl font-bold mb-6">
        🚀 Top Gainers
      </h1>

      {coins.length === 0 ? (
        <p className="text-red-500">Failed to load coins.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {coins.map((coin: any) => (
            <CoinCard key={coin.id} coin={coin} />
          ))}
        </div>
      )}

    </div>
  );
}