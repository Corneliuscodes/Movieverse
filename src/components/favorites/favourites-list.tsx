"use client";

import Image from "next/image";
import Link from "next/link";
import { useFavorites } from "@/hooks/use-favorites";
import { movieImageUrl } from "@/lib/movie-image";
import ActionButton from "@/components/movies/action-button";

export default function FavouritesList() {
  const { favorites, ready, toggle } = useFavorites();

  if (!ready) {
    return <p className="text-sm text-neutral-500">Loading your favorites...</p>;
  }

  if (favorites.length === 0) {
    return (
      <div className="rounded-xl bg-neutral-100 px-6 py-12 text-center">
        <p className="text-neutral-600">You haven't added any favorites yet.</p>
        <Link
          href="/movies"
          className="mt-4 inline-block rounded-[10px] bg-button px-6 py-2 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Browse movies
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-sm font-semibold text-button">
        {favorites.length} {favorites.length === 1 ? "title" : "titles"}
      </p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {favorites.map((movie) => {
          const poster = movieImageUrl(movie.poster_path, "w500");

          return (
            <article key={movie.id} className="group">
              <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-200">
                {poster ? (
                  <>
        
                    <Image
                      src={poster}
                      alt={movie.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <ActionButton movieId={movie.id} />
                    
                    <button
                      type="button"
                      onClick={() => toggle(movie)}
                      aria-label={`Remove ${movie.title} from favorites`}
                      className="absolute right-2 top-2 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 shadow-sm hover:bg-white"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-4 w-4 text-button"
                        aria-hidden
                      >
                        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                      </svg>
                    </button>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                    No image
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
