import "server-only";

import { movieImageUrl, IMAGE_BASE_URL } from "./movie-image";

export { movieImageUrl, IMAGE_BASE_URL };

const BASE_URL =
  process.env.MOVIE_API_BASE_URL ?? "https://api.themoviedb.org/3";

export const MAX_API_PAGE = 500;

export function clampApiPage(page: number): number {
  if (!Number.isFinite(page) || page < 1) return 1;
  return Math.min(page, MAX_API_PAGE);
}

export type ApiFetchOptions = RequestInit & {
  params?: Record<string, string | number | boolean | undefined>;
};

function buildUrl(
  path: string,
  params?: ApiFetchOptions["params"],
): URL {
  const apiKey = process.env.MOVIE_API_KEY;
  if (!apiKey) {
    throw new Error("MOVIE_API_KEY is missing.");
  }

  const cleanPath = path.startsWith("/") ? path.slice(1) : path;
  const url = new URL(cleanPath, `${BASE_URL}/`);

  url.searchParams.set("api_key", apiKey);

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
  }

  return url;
}

/** Fetches JSON from the TMDB API */
export async function movieApiFetch<T>(
  path: string,
  options: ApiFetchOptions = {},
): Promise<T> {
  const { params, ...fetchOptions } = options;
  const url = buildUrl(path, params);

  const response = await fetch(url, {
    ...fetchOptions,
    headers: {
      Accept: "application/json",
      ...fetchOptions.headers,
    },
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(`Movie API failed (${response.status}): ${message}`);
  }

  return response.json() as Promise<T>;
}
