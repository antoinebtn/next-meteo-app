import SearchBar from "@/components/SearchBar";
import FavoritesList from "@/components/FavoritesList";
import SearchHistory from "@/components/SearchHistory";

export default function Home() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
          Météo App
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-lg">
          Consultez la météo en temps réel et gérez vos villes favorites.
        </p>
      </div>

      <div className="mb-8">
        <SearchBar />
        <SearchHistory />
      </div>

      <section className="mt-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Mes Favoris</h2>
        </div>
        <FavoritesList />
      </section>
    </main>
  );
}
