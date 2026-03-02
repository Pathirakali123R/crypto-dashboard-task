"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import MarketCards from "@/components/MarketCards";
import CryptoTable from "@/components/CryptoTable";

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [showTable, setShowTable] = useState(false);

  useEffect(() => {
    async function getCoins() {
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false"
      );

      const data = await res.json();
      setCoins(data);
    }

    getCoins();
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-6xl mx-auto">

        {/* Cards */}
        <MarketCards onViewMore={() => setShowTable(true)} />

        {/* Trending Table */}
        {showTable && <CryptoTable data={coins} />}

      </div>
    </>
  );
}