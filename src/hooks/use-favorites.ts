"use client";

import { useEffect, useState } from "react";
import {
  getFavorites,
  setFavorites,
  type FavoriteMovie,
} from "@/lib/favorites";

export function useFavorites() {
  const [favorites, setList] = useState<FavoriteMovie[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sync = () => setList(getFavorites());

    sync();
    setReady(true);
    window.addEventListener("favorites-changed", sync);
    return () => window.removeEventListener("favorites-changed", sync);
  }, []);

  const toggle = (movie: FavoriteMovie) => {
    const next = favorites.some((item) => item.id === movie.id)
      ? favorites.filter((item) => item.id !== movie.id)
      : [...favorites, movie];

    setFavorites(next);
    setList(next);
    window.dispatchEvent(new Event("favorites-changed"));
  };

  return {
    favorites,
    ready,
    toggle,
    isFavorite: (id: number) => favorites.some((item) => item.id === id),
  };
}
