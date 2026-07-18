"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FavoriteCity } from "@/types/weather";

export default function SearchHistory() {
  const [history, setHistory] = useState<FavoriteCity[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("weather-history");
    if (saved) {
      setHistory(JSON.parse(saved));
    }

    const handleRefresh = () => {
      const updated = localStorage.getItem("weather-history");
      if (updated) setHistory(JSON.parse(updated));
    };
    window.addEventListener("search-performed", handleRefresh);
    return () => window.removeEventListener("search-performed", handleRefresh);
  }, []);

  if (history.length === 0) return null;

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Recherches récentes</h2>
        <button 
          onClick={() => {
            localStorage.removeItem("weather-history");
            setHistory([]);
          }}
          className="text-sm text-zinc-500 hover:text-red-500"
        >
          Effacer
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {history.map((city, i) => (
          <Link
            key={`${city.id}-${i}`}
            href={`/ville/${encodeURIComponent(city.name)}?lat=${city.latitude}&lon=${city.longitude}&country=${encodeURIComponent(city.country || "")}`}
            className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-full text-sm transition-colors"
          >
            {city.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
