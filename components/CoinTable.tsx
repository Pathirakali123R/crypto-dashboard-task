import { Coin } from "@/types/coin";

type Props = {
  coins: Coin[];
};

export default function CoinTable({ coins }: Props) {
  return (
<div className="overflow-x-auto mt-6 rounded-xl border dark:border-gray-800">      <table className="w-full border-collapse">
<thead className="bg-gray-100 dark:bg-gray-900 text-sm">        
  <tr className="
border-b dark:border-gray-800
hover:bg-gray-50 dark:hover:bg-gray-900
transition
">
            <th className="p-3">#</th>
            <th className="p-3">Coin</th>
            <th className="p-3">Price</th>
            <th className="p-3">24h Change</th>
            <th className="p-3">Market Cap</th>
          </tr>
        </thead>

        <tbody>
          {coins.map((coin, index) => {
            const positive =
              coin.price_change_percentage_24h >= 0;

            return (
              <tr
                key={coin.id}
                className="border-b dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                <td className="p-3">{index + 1}</td>

                <td className="p-3 flex items-center gap-3">
                  <img
                    src={coin.image}
                    className="w-6 h-6"
                  />
                  <span className="font-semibold">
                    {coin.name}
                  </span>
                  <span className="text-gray-500 uppercase">
                    {coin.symbol}
                  </span>
                </td>

                <td className="p-3">
                  ${coin.current_price.toLocaleString()}
                </td>

                <td
                  className={`p-3 ${
                    positive
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {coin.price_change_percentage_24h.toFixed(2)}%
                </td>

                <td className="p-3">
                  ${coin.market_cap.toLocaleString()}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}