export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export function movieImageUrl(
  path: string | null | undefined,
  size: "w500" | "w780" | "w1280" | "original" = "original",
): string | null {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
}
