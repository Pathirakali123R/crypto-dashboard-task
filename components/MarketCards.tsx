

"use client";

import { useRouter } from "next/navigation";

type Props = {
  onViewMore: (type: "trending") => void;
};

export default function MarketCards({ onViewMore }: Props) {
  const router = useRouter();

  return (
    <div className="grid md:grid-cols-3 gap-4 my-6">

      {/* Market Cap */}
      <div
        className="
          p-5 rounded-xl border
          bg-white text-gray-900
          dark:bg-gray-900 dark:text-white
          dark:border-gray-800
          shadow-sm hover:shadow-md transition
        "
      >
        <h2 className="text-lg font-semibold">Market Cap</h2>
        <p className="text-2xl font-bold">$2.2T</p>
      </div>

      {/* ✅ Trending → SHOW TABLE */}
      <div
        className="
          p-5 rounded-xl border
          bg-white text-gray-900
          dark:bg-gray-900 dark:text-white
          dark:border-gray-800
          shadow-sm hover:shadow-md transition
        "
      >
        <h2 className="text-lg font-semibold">Trending</h2>

        <button
          onClick={() => onViewMore("trending")}
          className="text-green-500 mt-2 hover:underline font-medium cursor-pointer"
        >
          View more →
        </button>
      </div>

      {/* ✅ Top Gainers → CARD PAGE */}
      <div
        className="
          p-5 rounded-xl border
          bg-white text-gray-900
          dark:bg-gray-900 dark:text-white
          dark:border-gray-800
          shadow-sm hover:shadow-md transition
        "
      >
        <h2 className="text-lg font-semibold">🚀 Top Gainers</h2>

        <button
          onClick={() => router.push("/gainers")}
          className="text-green-500 mt-2 hover:underline font-medium cursor-pointer"
        >
          View more →
        </button>
      </div>

    </div>
  );
}