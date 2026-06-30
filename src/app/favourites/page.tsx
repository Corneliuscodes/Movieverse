import FavouritesList from "@/components/favorites/favourites-list";

export default function FavouritesPage() {
  return (
    <main className="min-h-screen bg-background p-6 md:p-10">
      <section className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">
            Your Favorites
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-neutral-500 md:text-base">
            Rewatch
            your favorites or discover similar titles based on your taste.
          </p>
        </div>

        <FavouritesList />
      </section>
    </main>
  );
}
