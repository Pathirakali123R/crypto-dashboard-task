import Link from "next/link";
import { Coin } from "@/types/coin";

type Props = {
  coin: Coin;
};

export default function CoinCard({ coin }: Props) {
  const isPositive = coin.price_change_percentage_24h >= 0;

  return (
    <Link href={`/coin/${coin.id}`}>
      <div className="flex justify-between items-center p-4 rounded-xl shadow-md bg-white dark:bg-gray-800 cursor-pointer hover:scale-[1.02] transition">

        <div className="flex items-center gap-4">
          <img src={coin.image} alt={coin.name} className="w-10 h-10" />

          <div>
            <p className="font-semibold">{coin.name}</p>
            <p className="text-sm text-gray-500 uppercase">
              {coin.symbol}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className="font-semibold">
            ${coin.current_price.toLocaleString()}
          </p>

          <p className={isPositive ? "text-green-500" : "text-red-500"}>
            {coin.price_change_percentage_24h.toFixed(2)}%
          </p>
        </div>

      </div>
    </Link>
  );
}