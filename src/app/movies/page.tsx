import Image from "next/image";
import Link from "next/link";
import ActionButton from "@/components/movies/action-button";
import { clampApiPage, MAX_API_PAGE, movieApiFetch, movieImageUrl } from "@/lib/movie-api";

type Movie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
};

type MoviesResponse = {
  results: Movie[];
  total_pages: number;
};

type MoviesPageProps = {
  searchParams?: Promise<{
    category?: string;
    page?: string;
  }>;
};

const pageSize = 10;
const categories = [
  { key: "all", label: "All" },
  { key: "popular", label: "Popular" },
  { key: "trending", label: "Trending" },
  { key: "top_rated", label: "Top Rated" },
] as const;

function getVisiblePages(currentPage: number, totalPages: number): (number | "ellipsis")[] {

  if (totalPages <= 5 || currentPage <= 3) {
    return [1, 2, 3, "ellipsis", totalPages]; 
  }

  if (currentPage >= totalPages - 2) {
    return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
  }
  
  return [1, "ellipsis", currentPage, "ellipsis", totalPages];
}

async function getMovies(category: string, page: number) {
  if (category === "popular") {
    const data = await movieApiFetch<MoviesResponse>("movie/popular", {
      params: { page },
    });
    return {
      results: data.results.slice(0, pageSize),
      total_pages: data.total_pages,
    };
  }

  if (category === "trending") {
    const data = await movieApiFetch<MoviesResponse>("trending/movie/day", {
      params: { page },
    });
    return {
      results: data.results.slice(0, pageSize),
      total_pages: data.total_pages,
    };
  }

  if (category === "top_rated") {
    const data = await movieApiFetch<MoviesResponse>("movie/top_rated", {
      params: { page },
    });
    return {
      results: data.results.slice(0, pageSize),
      total_pages: data.total_pages,
    };
  }

  const [popularData, trendingData, topRatedData] = await Promise.all([
    movieApiFetch<MoviesResponse>("movie/popular", { params: { page } }),
    movieApiFetch<MoviesResponse>("trending/movie/day", { params: { page } }),
    movieApiFetch<MoviesResponse>("movie/top_rated", { params: { page } }),
  ]);

  

  const seen = new Set<number>();
  const combined = [...popularData.results, ...trendingData.results, ...topRatedData.results]
    .filter((movie) => {
      if (seen.has(movie.id)) return false;
      seen.add(movie.id);
      return true;
    })
    .slice((page - 1) * pageSize, page * pageSize);

  return {
    results: combined,
    total_pages: Math.max(
      popularData.total_pages,
      trendingData.total_pages,
      topRatedData.total_pages,
    ),
  };
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const params = (await searchParams) ?? {};
  const category = categories.some((item) => item.key === params.category)
    ? params.category
    : "all";
  const currentPage = clampApiPage(Number(params.page ?? 1));

  const data = await getMovies(category ?? "all", currentPage);

  const totalPages = Math.max(1, Math.min(data.total_pages, MAX_API_PAGE));
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <main className="min-h-screen bg-background p-6 md:p-10">
      <section className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          {categories.map((item) => {
            const isActive = item.key === category;

            return (
              <Link
                key={item.key}
                href={{ pathname: "/movies", query: { category: item.key, page: 1 } }}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-button text-white"
                    : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {data.results.map((movie) => {
            const poster = movieImageUrl(movie.poster_path, "w500");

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
                      <ActionButton movieId={movie.id} />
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
                </p>
              </article>
            );
          })}
        </div>

       {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-3">
            <Link
              href={{
                pathname: "/movies",
                query: {
                  category,
                  page: Math.max(1, currentPage - 1),
                },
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
                    pathname: "/movies",
                    query: {
                      category,
                      page: pageNumber,
                    },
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
                pathname: "/movies",
                query: {
                  category,
                  page: Math.min(totalPages, currentPage + 1),
                },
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