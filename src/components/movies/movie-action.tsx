"use client";

import { useFavorites } from "@/hooks/use-favorites";
import type { FavoriteMovie } from "@/lib/favorites";

type MovieActionsProps = {
  movie: FavoriteMovie;
};

export default function MovieActions({ movie }: MovieActionsProps) {
  const { toggle, isFavorite, ready } = useFavorites();
  const favorited = ready && isFavorite(movie.id);

  return (
    <button
      type="button"
      onClick={() => toggle(movie)}
      className="flex cursor-pointer items-center gap-2 rounded-[10px] border border-neutral-900 px-6 py-2 font-bold text-neutral-900 transition hover:bg-neutral-100"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={favorited ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={2}
        className="h-4 w-4 text-button"
        aria-hidden
      >
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
      {favorited ? "Remove from Favorites" : "Add to Favorites"}
    </button>
  );
}
