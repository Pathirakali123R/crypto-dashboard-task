"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import MarketCards from "@/components/MarketCards";
import CryptoTable from "@/components/CryptoTable";

export default function Home() {
const [coins, setCoins] = useState<any[]>([]);  const [showTable, setShowTable] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getCoins() {
      try {
        const res = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"
        );

        if (!res.ok) {
          console.log("API failed:", res.status);
          setCoins([]);
          return;
        }

        const data = await res.json();
        setCoins(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Fetch error:", err);
        setCoins([]);
      } finally {
        setLoading(false);
      }
    }

    getCoins();
  }, []);

  return (
    <>
      <Navbar />
      <div className="p-6 max-w-6xl mx-auto">
        <MarketCards onViewMore={() => setShowTable(true)} />

        {loading && <p>Loading...</p>}
        {!loading && showTable && <CryptoTable data={coins} />}
      </div>
    </>
  );
}