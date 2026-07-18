"use client";

import { useState, useEffect } from "react";
import { FavoriteCity, WeatherData } from "@/types/weather";
import { WEATHER_API_URL } from "@/lib/weather-utils";
import FavoriteCard from "./FavoriteCard";

export default function FavoritesList() {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [weatherData, setWeatherData] = useState<Record<string, WeatherData>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("weather-favorites");
    if (saved) {
      const parsedFavorites = JSON.parse(saved);
      setFavorites(parsedFavorites);
      fetchWeatherForFavorites(parsedFavorites);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchWeatherForFavorites = async (cities: FavoriteCity[]) => {
    if (cities.length === 0) {
      setLoading(false);
      return;
    }

    const weatherResults: Record<string, WeatherData> = {};
    
    try {
      await Promise.all(
        cities.map(async (city) => {
          const res = await fetch(
            `${WEATHER_API_URL}?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code&timezone=auto`
          );
          if (res.ok) {
            weatherResults[city.id] = await res.json();
          }
        })
      );
      setWeatherData(weatherResults);
    } catch (error) {
      console.error("Error fetching weather for favorites:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-zinc-100 dark:bg-zinc-800 animate-pulse rounded-xl"></div>
        ))}
      </div>
    );
  }

  if (favorites.length === 0) {
    return (
      <div className="text-center mt-12 py-12 border-2 border-dashed border-zinc-200 dark:border-zinc-700 rounded-xl">
        <p className="text-zinc-500">Vous n'avez pas encore de villes favorites.</p>
        <p className="text-sm text-zinc-400 mt-2">Recherchez une ville pour l'ajouter à vos favoris.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
      {favorites.map((city) => (
        <FavoriteCard 
          key={city.id} 
          city={city} 
          weather={weatherData[city.id]} 
        />
      ))}
    </div>
  );
}
