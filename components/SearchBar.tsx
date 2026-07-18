"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { GeocodingResult, GeocodingResponse } from "@/types/weather";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const fetchSuggestions = useCallback(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          searchQuery
        )}&count=5&language=fr&format=json`
      );
      const data: GeocodingResponse = await response.json();
      setSuggestions(data.results || []);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      fetchSuggestions(query);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [query, fetchSuggestions]);

  const handleSelect = (result: GeocodingResult) => {
    const saved = localStorage.getItem("weather-history");
    let history: any[] = saved ? JSON.parse(saved) : [];
    const newEntry = {
      id: `${result.name}-${result.latitude}-${result.longitude}`,
      name: result.name,
      latitude: result.latitude,
      longitude: result.longitude,
      country: result.country
    };

    history = [newEntry, ...history.filter(item => item.id !== newEntry.id)].slice(0, 5);
    localStorage.setItem("weather-history", JSON.stringify(history));
    window.dispatchEvent(new Event("search-performed"));

    setQuery("");
    setSuggestions([]);
    router.push(
      `/ville/${encodeURIComponent(result.name)}?lat=${result.latitude}&lon=${
        result.longitude
      }&country=${encodeURIComponent(result.country || "")}`
    );
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="relative">
        <input
          type="text"
          className="w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-zinc-800 dark:border-zinc-700"
          placeholder="Rechercher une ville..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {isLoading && (
          <div className="absolute right-3 top-2.5">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {suggestions.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border rounded-lg shadow-lg dark:bg-zinc-800 dark:border-zinc-700 overflow-hidden">
          {suggestions.map((result) => (
            <li
              key={result.id}
              className="px-4 py-2 cursor-pointer hover:bg-zinc-100 dark:hover:bg-zinc-700"
              onClick={() => handleSelect(result)}
            >
              <div className="font-medium">{result.name}</div>
              <div className="text-sm text-zinc-500 dark:text-zinc-400">
                {result.admin1 ? `${result.admin1}, ` : ""}
                {result.country}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
