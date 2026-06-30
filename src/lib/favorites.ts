export type FavoriteMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
};

const STORAGE_KEY = "movie-explorer-favorites";

export function getFavorites(): FavoriteMovie[] {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function setFavorites(favorites: FavoriteMovie[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}
