import { WeatherData } from "@/types/weather";

interface WeatherInsightsProps {
  weather: WeatherData;
}

export default function WeatherInsights({ weather }: WeatherInsightsProps) {
  const current = weather.current;
  const uvIndex = weather.daily.uv_index_max[0];
  const temp = current.temperature_2m;
  const rain = current.rain + current.showers;
  const wind = current.wind_speed_10m;

  const getInsights = () => {
    const insights = [];

    // Protection Solaire
    if (uvIndex >= 6) {
      insights.push({
        title: "Protection solaire forte",
        description: "L'indice UV est élevé. Pensez à la crème solaire et aux lunettes de soleil.",
        icon: "🕶️",
        color: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300"
      });
    } else if (uvIndex >= 3) {
      insights.push({
        title: "Protection solaire modérée",
        description: "Une protection solaire est recommandée si vous restez longtemps dehors.",
        icon: "🧴",
        color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300"
      });
    }

    // Activités extérieures
    if (rain > 0) {
      insights.push({
        title: "Activités d'intérieur",
        description: "La pluie est au rendez-vous. C'est le moment idéal pour un musée ou un cinéma.",
        icon: "🏛️",
        color: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
      });
    } else if (temp > 15 && temp < 28 && wind < 20) {
      insights.push({
        title: "Idéal pour une balade",
        description: "Conditions parfaites pour une randonnée ou un pique-nique au parc.",
        icon: "🧺",
        color: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300"
      });
    } else if (temp >= 28) {
      insights.push({
        title: "Rafraîchissement nécessaire",
        description: "Il fait chaud ! Privilégiez les endroits climatisés ou une baignade.",
        icon: "🏊",
        color: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
      });
    }

    // Vent
    if (wind > 40) {
      insights.push({
        title: "Vent fort",
        description: "Attention aux rafales. Les activités nautiques ou en forêt peuvent être risquées.",
        icon: "🌬️",
        color: "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
      });
    }

    // Par défaut si pas d'insights spécifiques
    if (insights.length === 0) {
      insights.push({
        title: "Conditions calmes",
        description: "Pas de vigilance particulière aujourd'hui. Profitez de votre journée !",
        icon: "✨",
        color: "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
      });
    }

    return insights;
  };

  const insights = getInsights();

  return (
    <section className="mt-12">
      <h3 className="text-2xl font-bold mb-6">Conseils & Activités</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <div 
            key={index} 
            className={`flex gap-4 p-5 rounded-3xl border border-transparent transition-all hover:scale-[1.02] ${insight.color}`}
          >
            <span className="text-4xl shrink-0">{insight.icon}</span>
            <div>
              <h4 className="font-bold text-lg mb-1">{insight.title}</h4>
              <p className="opacity-90 leading-relaxed">{insight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
