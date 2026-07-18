import Link from "next/link";
import { FavoriteCity, WeatherData } from "@/types/weather";
import { getWeatherInfo } from "@/lib/weather-utils";

interface FavoriteCardProps {
  city: FavoriteCity;
  weather?: WeatherData;
}

export default function FavoriteCard({ city, weather }: FavoriteCardProps) {
  const info = weather ? getWeatherInfo(weather.current.weather_code) : null;

  return (
    <Link
      href={`/ville/${encodeURIComponent(city.name)}?lat=${city.latitude}&lon=${city.longitude}&country=${encodeURIComponent(city.country || "")}`}
      className="block p-5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:shadow-md transition-shadow"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-bold">{city.name}</h3>
          <p className="text-sm text-zinc-500">{city.country}</p>
        </div>
        {info && <span className="text-3xl">{info.icon}</span>}
      </div>
      {weather && (
        <div className="mt-4 flex items-end gap-2">
          <span className="text-2xl font-semibold">
            {Math.round(weather.current.temperature_2m)}°C
          </span>
          <span className="text-sm text-zinc-500 pb-1">
            {info?.label}
          </span>
        </div>
      )}
    </Link>
  );
}
