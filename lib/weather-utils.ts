export const WEATHER_API_URL =
  process.env.NEXT_PUBLIC_WEATHER_API_URL || "https://api.open-meteo.com/v1/forecast";

export const weatherCodes: Record<number, { label: string; icon: string }> = {
  0: { label: "Ciel dégagé", icon: "☀️" },
  1: { label: "Principalement dégagé", icon: "🌤️" },
  2: { label: "Partiellement nuageux", icon: "⛅" },
  3: { label: "Couvert", icon: "☁️" },
  45: { label: "Brouillard", icon: "🌫️" },
  48: { label: "Brouillard givrant", icon: "🌫️" },
  51: { label: "Bruine légère", icon: "🌦️" },
  53: { label: "Bruine modérée", icon: "🌦️" },
  55: { label: "Bruine dense", icon: "🌦️" },
  61: { label: "Pluie légère", icon: "🌧️" },
  63: { label: "Pluie modérée", icon: "🌧️" },
  65: { label: "Pluie forte", icon: "🌧️" },
  71: { label: "Neige légère", icon: "❄️" },
  73: { label: "Neige modérée", icon: "❄️" },
  75: { label: "Neige forte", icon: "❄️" },
  95: { label: "Orage", icon: "⛈️" },
};

export const getWeatherInfo = (code: number) => {
  return weatherCodes[code] || { label: "Inconnu", icon: "❓" };
};
