"use client";

import { useRouter } from "next/navigation";
import { FaEye } from "react-icons/fa";

export default function CryptoTable({ data }: any) {
  const router = useRouter();

  const goToCoin = (id: string) => {
    router.push(`/coin/${id}`);
  };

  return (
    <div
      className="
      bg-white dark:bg-gray-900
      rounded-xl
      border border-gray-200 dark:border-gray-800
      shadow-sm
      mt-6
      "
    >
      {/* ✅ RESPONSIVE SCROLL WRAPPER */}
      <div className="overflow-x-auto">

        <table className="min-w-[700px] w-full text-sm">

          {/* HEADER */}
          <thead
            className="
            bg-gray-50 dark:bg-gray-800
            text-gray-600 dark:text-gray-300
            sticky top-0
            "
          >
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">24h</th>
              <th className="p-4 text-left">Market Cap</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          {/* BODY */}
          <tbody>
            {data.map((coin: any) => (
              <tr
                key={coin.id}
                className="
                border-t border-gray-200 dark:border-gray-800
                hover:bg-gray-50 dark:hover:bg-gray-800
                transition
                "
              >
                {/* NAME */}
                <td className="p-4 font-medium">
                  <div className="flex items-center gap-3">
                    <img
                      src={coin.image}
                      alt={coin.name}
                      className="w-6 h-6"
                    />
                    {coin.name} ({coin.symbol.toUpperCase()})
                  </div>
                </td>

                {/* PRICE */}
                <td className="p-4">
                  ${coin.current_price.toLocaleString()}
                </td>

                {/* CHANGE */}
                <td
                  className={`p-4 font-semibold ${
                    coin.price_change_percentage_24h > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {coin.price_change_percentage_24h?.toFixed(2)}%
                </td>

                {/* MARKET CAP */}
                <td className="p-4">
                  ${coin.market_cap.toLocaleString()}
                </td>

                {/* BUTTON */}
                <td className="p-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      goToCoin(coin.id);
                    }}
                    className="
                      flex items-center gap-2
                      bg-green-500 hover:bg-green-600
                      text-white
                      px-3 py-1.5
                      rounded-md
                      transition
                    "
                  >
                    <FaEye />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}