"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<any[]>([]);
  const [show, setShow] = useState(false);

  const router = useRouter();

  // 🔥 Fetch search results
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const delay = setTimeout(async () => {
      const res = await fetch(
        `https://api.coingecko.com/api/v3/search?query=${query}`
      );

      const data = await res.json();
      setResults(data.coins.slice(0, 6)); // limit results
      setShow(true);
    }, 400); // debounce

    return () => clearTimeout(delay);
  }, [query]);

  function handleSelect(id: string) {
    setQuery("");
    setShow(false);
    router.push(`/coin/${id}`);
  }

  return (
    <div className="relative w-64">

      {/* Input */}
     <input
  value={query}
  onChange={(e) => setQuery(e.target.value)}
  placeholder="Search crypto..."
  className="
    w-full
    px-3 py-2
    rounded-md
    border
    border-gray-300
    bg-white
    text-gray-900
    dark:bg-gray-900
    dark:text-white
    dark:border-gray-700
    focus:outline-none
    focus:ring-2
    focus:ring-green-500
    transition
  "
/>

      {/* Dropdown */}
      {show && results.length > 0 && (
        <div className="absolute top-11 w-full bg-white dark:bg-gray-900 border dark:border-gray-700 rounded-lg shadow-lg z-50">

          {results.map((coin) => (
            <div
              key={coin.id}
              onClick={() => handleSelect(coin.id)}
              className="flex items-center gap-3 p-3 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <img src={coin.thumb} className="w-6 h-6" />

              <div>
                <p className="text-sm font-medium">
                  {coin.name}
                </p>
                <p className="text-xs text-gray-500">
                  {coin.symbol.toUpperCase()}
                </p>
              </div>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}