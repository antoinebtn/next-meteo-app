"use client";

import { useState, useEffect } from "react";
import { FavoriteCity } from "@/types/weather";

interface FavoriteButtonProps {
  city: {
    name: string;
    latitude: number;
    longitude: number;
    country?: string;
  };
}

export default function FavoriteButton({ city }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const cityId = `${city.name}-${city.latitude}-${city.longitude}`;

  useEffect(() => {
    const saved = localStorage.getItem("weather-favorites");
    if (saved) {
      const favorites: FavoriteCity[] = JSON.parse(saved);
      setIsFavorite(favorites.some((f) => f.id === cityId));
    }
  }, [cityId]);

  const toggleFavorite = () => {
    const saved = localStorage.getItem("weather-favorites");
    let favorites: FavoriteCity[] = saved ? JSON.parse(saved) : [];

    if (isFavorite) {
      favorites = favorites.filter((f) => f.id !== cityId);
    } else {
      favorites.push({
        id: cityId,
        name: city.name,
        latitude: city.latitude,
        longitude: city.longitude,
        country: city.country,
      });
    }

    localStorage.setItem("weather-favorites", JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  return (
    <button
      onClick={toggleFavorite}
      className={`p-3 rounded-full transition-colors ${
        isFavorite
          ? "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-500"
          : "bg-zinc-100 text-zinc-400 hover:text-yellow-600 dark:bg-zinc-800"
      }`}
      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={isFavorite ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-6 h-6"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </button>
  );
}
