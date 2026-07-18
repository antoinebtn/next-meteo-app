import { WeatherData } from "@/types/weather";
import { getWeatherInfo } from "@/lib/weather-utils";
import FavoriteButton from "@/components/FavoriteButton";
import WeatherInsights from "@/components/WeatherInsights";
import Link from "next/link";

interface PageProps {
  params: Promise<{ nom: string }>;
  searchParams: Promise<{ lat?: string; lon?: string; country?: string }>;
}

async function getWeatherData(lat: string, lon: string): Promise<WeatherData> {
  const res = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,showers,snowfall,weather_code,cloud_cover,pressure_msl,surface_pressure,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error("Failed to fetch weather data");
  return res.json();
}

// SERVER COMPONENT
// Récupère les données météo côté serveur (SSR) pour une performance et un SEO optimaux.
export default async function CityPage({ params, searchParams }: PageProps) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const nom = decodeURIComponent(resolvedParams.nom);
  const lat = resolvedSearchParams.lat;
  const lon = resolvedSearchParams.lon;
  const country = resolvedSearchParams.country;

  if (!lat || !lon) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        <h1 className="text-2xl font-bold mb-4">Ville non trouvée</h1>
        <Link href="/" className="text-blue-500 hover:underline">
          Retour à l'accueil
        </Link>
      </div>
    );
  }

  const weather = await getWeatherData(lat, lon);
  const currentInfo = getWeatherInfo(weather.current.weather_code);

  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/" className="text-zinc-500 hover:text-zinc-800 flex items-center gap-2 mb-6 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          Retour
        </Link>

        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-extrabold mb-1">{nom}</h1>
            <p className="text-xl text-zinc-500">{country}</p>
          </div>
          <FavoriteButton city={{ name: nom, latitude: Number(lat), longitude: Number(lon), country }} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Conditions actuelles */}
        <div className="lg:col-span-2 bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 rounded-3xl p-8 text-white shadow-lg">
          <div className="flex justify-between items-center mb-8">
            <div>
              <p className="text-lg opacity-80 mb-1">Météo actuelle</p>
              <h2 className="text-6xl font-bold">{Math.round(weather.current.temperature_2m)}°C</h2>
              <p className="text-xl mt-2">{currentInfo.label}</p>
            </div>
            <span className="text-8xl">{currentInfo.icon}</span>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-white/20">
            <div>
              <p className="text-white/60 text-sm mb-1">Ressenti</p>
              <p className="text-lg font-semibold">{Math.round(weather.current.apparent_temperature)}°C</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Humidité</p>
              <p className="text-lg font-semibold">{weather.current.relative_humidity_2m}%</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Vent</p>
              <p className="text-lg font-semibold">{weather.current.wind_speed_10m} km/h</p>
            </div>
            <div>
              <p className="text-white/60 text-sm mb-1">Pression</p>
              <p className="text-lg font-semibold">{weather.current.pressure_msl} hPa</p>
            </div>
          </div>
        </div>

        {/* Soleil et Détails */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Éphéméride</h3>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 10 3.2-4.55a.53.53 0 0 1 .82.02l3 4.48a.52.52 0 0 1-.38.8l-7.28.3a.52.52 0 0 1-.36-.85ZM2 22h20M7 22v-5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"/></svg>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">Lever du soleil</p>
                <p className="font-bold">{new Date(weather.daily.sunrise[0]).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 10 3.2 4.55a.53.53 0 0 0 .82-.02l3-4.48a.52.52 0 0 0-.38-.8l-7.28-.3a.52.52 0 0 0-.36.85ZM2 22h20M7 22v-5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v5"/></svg>
              </div>
              <div>
                <p className="text-zinc-500 text-sm">Coucher du soleil</p>
                <p className="font-bold">{new Date(weather.daily.sunset[0]).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</p>
              </div>
            </div>
            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
               <div className="flex justify-between items-center">
                 <span className="text-zinc-500">Indice UV Max</span>
                 <span className="font-bold px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">{weather.daily.uv_index_max[0]}</span>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Prévisions */}
      <section className="mb-12">
        <h3 className="text-2xl font-bold mb-6">Prévisions sur 7 jours</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {weather.daily.time.map((time, i) => {
            const info = getWeatherInfo(weather.daily.weather_code[i]);
            const date = new Date(time);
            const isToday = i === 0;

            return (
              <div 
                key={time} 
                className={`p-4 rounded-2xl flex flex-col items-center text-center ${
                  isToday 
                    ? "bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800" 
                    : "bg-white dark:bg-zinc-900 border border-zinc-100 dark:border-zinc-800"
                }`}
              >
                <p className={`font-medium ${isToday ? "text-blue-600 dark:text-blue-400" : "text-zinc-500"}`}>
                  {isToday ? "Aujourd'hui" : date.toLocaleDateString('fr-FR', { weekday: 'short' })}
                </p>
                <p className="text-sm text-zinc-400 mb-3">{date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</p>
                <span className="text-3xl mb-3">{info.icon}</span>
                <div className="flex gap-2">
                  <span className="font-bold">{Math.round(weather.daily.temperature_2m_max[i])}°</span>
                  <span className="text-zinc-400">{Math.round(weather.daily.temperature_2m_min[i])}°</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Insights et Activités */}
      <WeatherInsights weather={weather} />
    </main>
  );
}
