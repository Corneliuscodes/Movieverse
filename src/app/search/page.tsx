import Image from "next/image";
import Link from "next/link";
import { clampApiPage, MAX_API_PAGE, movieApiFetch, movieImageUrl } from "@/lib/movie-api";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
};

type SearchResponse = {
  results: Movie[];
  total_pages: number;
  total_results: number;
};

type SearchPageProps = {
  searchParams?: Promise<{
    q?: string;
    page?: string;
  }>;
};

function getVisiblePages(
  currentPage: number,
  totalPages: number,
): (number | "ellipsis")[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
  }

  return [1, "ellipsis", currentPage, "ellipsis", totalPages];
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = (await searchParams) ?? {};
  const query = params.q?.trim() ?? "";
  const currentPage = clampApiPage(Number(params.page ?? 1));

  const data =
    query.length > 0
      ? await movieApiFetch<SearchResponse>("search/movie", {
          params: { query, page: currentPage },
        })
      : { results: [], total_pages: 0, total_results: 0 };

  const totalPages = Math.max(1, Math.min(data.total_pages, MAX_API_PAGE));
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <main className="min-h-screen bg-background p-6 md:p-10">
      <section className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-neutral-900">Search Results</h1>
          {query ? (
            <p className="mt-1 text-sm text-neutral-500">
              {data.total_results} result{data.total_results === 1 ? "" : "s"} for {query}
            </p>
          ) : (
            <p className="mt-1 text-sm text-neutral-500">
              Enter a movie title in the search bar above.
            </p>
          )}
        </div>

        {query && data.results.length === 0 && (
          <p className="rounded-lg bg-neutral-100 px-4 py-8 text-center text-neutral-600">
            No movies found for &ldquo;{query}&rdquo;. Try a different search term.
          </p>
        )}

        {data.results.length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {data.results.map((movie) => {
              const poster = movieImageUrl(movie.poster_path, "w500");
              const year = movie.release_date?.slice(0, 4);

              return (
                <article key={movie.id} className="group flex flex-col gap-2">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-neutral-200">
                    {poster ? (
                      <>
                        <Image
                          src={poster}
                          alt={movie.title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <Link
                          href={`/movies/${movie.id}`}
                          className="absolute bottom-3 left-1/2 flex -translate-x-1/2 translate-y-4 items-center justify-center rounded-sm bg-button px-4 py-2 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          View details
                        </Link>
                      </>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                        No image
                      </div>
                    )}
                  </div>
                  <h3 className="line-clamp-2 text-sm font-semibold">{movie.title}</h3>
                  <p className="text-xs text-neutral-500">
                    {movie.vote_average.toFixed(1)} Rating
                    {year ? ` • ${year}` : ""}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {query && data.total_pages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <Link
              href={{
                pathname: "/search",
                query: { q: query, page: Math.max(1, currentPage - 1) },
              }}
              className={`flex h-10 min-w-10 items-center justify-center rounded-full border border-neutral-300 bg-white px-3 text-neutral-700 hover:bg-neutral-100 ${
                currentPage === 1 ? "pointer-events-none opacity-40" : ""
              }`}
              aria-disabled={currentPage === 1}
            >
              Back
            </Link>

            {visiblePages.map((pageNumber, index) =>
              pageNumber === "ellipsis" ? (
                <span key={`ellipsis-${index}`} className="px-2 text-neutral-500">
                  ...
                </span>
              ) : (
                <Link
                  key={pageNumber}
                  href={{
                    pathname: "/search",
                    query: { q: query, page: pageNumber },
                  }}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border font-medium ${
                    currentPage === pageNumber
                      ? "border-red-500 bg-red-500 text-white"
                      : "border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-100"
                  }`}
                >
                  {pageNumber}
                </Link>
              ),
            )}

            <Link
              href={{
                pathname: "/search",
                query: { q: query, page: Math.min(totalPages, currentPage + 1) },
              }}
              className={`flex h-10 min-w-10 items-center justify-center rounded-full border border-neutral-300 bg-white px-3 text-neutral-700 hover:bg-neutral-100 ${
                currentPage === totalPages ? "pointer-events-none opacity-40" : ""
              }`}
              aria-disabled={currentPage === totalPages}
            >
              Forward
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}
