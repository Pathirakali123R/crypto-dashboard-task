"use client";

import { useEffect, useState } from "react";

export default function CoinClient({ id }: { id: string }) {
  const [coin, setCoin] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCoin() {
      try {
        const res = await fetch(
          `https://api.coingecko.com/api/v3/coins/${id}`
        );

        if (!res.ok) throw new Error();

        const data = await res.json();
        setCoin(data);
      } catch {
        setError("Failed to load coin");
      } finally {
        setLoading(false);
      }
    }

    fetchCoin();
  }, [id]);

  if (loading)
    return (
      <div className="p-10 text-center">
        Loading coin data...
      </div>
    );

  if (error)
    return (
      <div className="p-10 text-red-500 text-center">
        {error}
      </div>
    );

  return (
    <div className="min-h-screen p-6 bg-gray-100 dark:bg-black text-black dark:text-white">
      <div className="max-w-4xl mx-auto">

        <div className="flex items-center gap-4 mb-8">
          <img src={coin.image.large} className="w-14 h-14" />
          <h1 className="text-3xl font-bold">
            {coin.name} ({coin.symbol.toUpperCase()})
          </h1>
        </div>

        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow grid grid-cols-2 gap-6">

          <Stat title="Price">
            ${coin.market_data.current_price.usd}
          </Stat>

          <Stat title="Market Cap">
            ${coin.market_data.market_cap.usd.toLocaleString()}
          </Stat>

          <Stat title="24h Change">
            {coin.market_data.price_change_percentage_24h.toFixed(2)}%
          </Stat>

          <Stat title="Rank">
            #{coin.market_cap_rank}
          </Stat>

        </div>

        <div className="mt-8 bg-white dark:bg-gray-900 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">
            About {coin.name}
          </h2>

          <p
            dangerouslySetInnerHTML={{
              __html: coin.description.en?.slice(0, 400),
            }}
          />
        </div>
      </div>
    </div>
  );
}

function Stat({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border dark:border-gray-700 rounded-lg p-4">
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-lg font-semibold">{children}</p>
    </div>
  );
}