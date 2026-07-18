export default function Loading() {
  return (
    <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 animate-pulse">
      <div className="mb-8">
        <div className="h-4 w-20 bg-zinc-200 dark:bg-zinc-800 rounded mb-6"></div>
        <div className="flex justify-between items-start">
          <div>
            <div className="h-10 w-48 bg-zinc-200 dark:bg-zinc-800 rounded mb-2"></div>
            <div className="h-6 w-32 bg-zinc-200 dark:bg-zinc-800 rounded"></div>
          </div>
          <div className="h-12 w-12 bg-zinc-200 dark:bg-zinc-800 rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2 h-64 bg-zinc-200 dark:bg-zinc-800 rounded-3xl"></div>
        <div className="h-64 bg-zinc-200 dark:bg-zinc-800 rounded-3xl"></div>
      </div>

      <div className="h-8 w-64 bg-zinc-200 dark:bg-zinc-800 rounded mb-6"></div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <div key={i} className="h-40 bg-zinc-200 dark:bg-zinc-800 rounded-2xl"></div>
        ))}
      </div>
    </main>
  );
}
