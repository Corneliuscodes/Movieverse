import Image from "next/image";
import { notFound } from "next/navigation";
import TrailerModal from "@/components/trailer-modal";
import MovieActions from "@/components/movies/movie-action";
import { movieApiFetch, movieImageUrl } from "@/lib/movie-api";
import ActionButton from "@/components/movies/action-button";

type MovieDetail = {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  vote_average: number;
  runtime: number | null;
  release_date: string;
  genres: { id: number; name: string }[];
};

type MovieVideo = {
  key: string;
  site: string;
  type: string;
};

type MovieVideosResponse = {
  results: MovieVideo[];
};

type SimilarMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date: string;
  genre_ids: number[];
};

type PopularMoviesResponse = {
  results: SimilarMovie[];
};

type GenreListResponse = {
  genres: { id: number; name: string }[];
};

type MoviePageProps = {
  params: Promise<{ id: string }>;
};

function formatRuntime(minutes: number | null): string {
  if (!minutes) return "N/A";
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}M`;
  if (mins === 0) return `${hours}H`;
  return `${hours}H ${mins}M`;
}

function pickRandomMovies(movies: SimilarMovie[], currentId: number, count: number) {
  return movies
    .filter((movie) => movie.id !== currentId)
    .sort(() => Math.random() - 0.5)
    .slice(0, count);
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = Number(id);

  if (!Number.isFinite(movieId)) {
    notFound();
  }

  let movie: MovieDetail;
  try {
    movie = await movieApiFetch<MovieDetail>(`movie/${movieId}`);
  } catch {
    notFound();
  }

  const [trailerData, popularData, genreList] = await Promise.all([
    movieApiFetch<MovieVideosResponse>(`movie/${movieId}/videos`),
    movieApiFetch<PopularMoviesResponse>("movie/popular"),
    movieApiFetch<GenreListResponse>("genre/movie/list"),
  ]);

  const trailerKey =
    trailerData.results.find(
      (video) =>
        video.site === "YouTube" &&
        (video.type === "Trailer" || video.type === "Teaser"),
    )?.key ?? trailerData.results.find((video) => video.site === "YouTube")?.key;

  const trailerUrl = trailerKey
    ? `https://www.youtube.com/embed/${trailerKey}`
    : "https://www.youtube.com/embed/dQw4w9WgXcQ";

  const poster = movieImageUrl(movie.poster_path, "w500");
  const year = movie.release_date?.slice(0, 4) ?? "N/A";
  const genreNames = movie.genres.map((genre) => genre.name).join(" • ");

  const genreMap = Object.fromEntries(
    genreList.genres.map((genre) => [genre.id, genre.name]),
  );

  const similarMovies = pickRandomMovies(popularData.results, movie.id, 4);

  return (
    <main className="min-h-screen bg-neutral-50">
      <section className="relative overflow-hidden px-6 py-10 md:px-12 lg:px-16">
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-neutral-100 via-white to-section1/40"
          aria-hidden
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-14">
            <div className="relative mx-auto aspect-[2/3] w-full max-w-[280px] shrink-0 overflow-hidden rounded-xl bg-neutral-200 shadow-lg lg:mx-0 lg:max-w-[300px]">
              {poster ? (
                <Image
                  src={poster}
                  alt={movie.title}
                  fill
                  sizes="(max-width: 1024px) 280px, 300px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                  No image
                </div>
              )}
            </div>

            <div className="flex-1">
              <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl lg:text-5xl">
                {movie.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-neutral-600">
                <span className="inline-flex items-center gap-1 font-semibold text-neutral-800">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-button"
                    aria-hidden
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.77 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                  </svg>
                  {movie.vote_average.toFixed(1)}
                </span>
                <span>{formatRuntime(movie.runtime)}</span>
                <span>{year}</span>
                {genreNames && <span>{genreNames}</span>}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TrailerModal trailerUrl={trailerUrl} title={movie.title} />
                <MovieActions
                  movie={{
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    vote_average: movie.vote_average,
                    release_date: movie.release_date,
                  }}
                />
              </div>

              <div className="mt-10 max-w-3xl">
                <h2 className="mb-3 text-lg font-bold text-button">Overview</h2>
                <p className="leading-relaxed text-neutral-600">{movie.overview}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 px-6 py-10 md:px-12 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold text-neutral-900">Similar Movies</h2>
          </div>

          <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 md:grid-cols-4">
            {similarMovies.map((similar) => {
              const similarPoster = movieImageUrl(similar.poster_path, "w500");
              const similarYear = similar.release_date?.slice(0, 4) ?? "";
              const primaryGenre =
                similar.genre_ids[0] !== undefined
                  ? genreMap[similar.genre_ids[0]]
                  : "Movie";

              return (
                <article key={similar.id} className="group flex flex-col gap-2">
                  <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-neutral-200">
                    {similarPoster ? (
                      <>
                        <Image
                          src={similarPoster}
                          alt={similar.title}
                          fill
                          sizes="(max-width: 768px) 50vw, 25vw"
                          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                        <div className="absolute right-2 top-2 flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-xs font-semibold text-white">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-3 w-3"
                            aria-hidden
                          >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.77 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                          </svg>
                          {similar.vote_average.toFixed(1)}
                        </div>
                        <ActionButton movieId={similar.id} />
                      </>
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                        No image
                      </div>
                    )}
                  </div>
                  <h3 className="line-clamp-2 text-sm font-bold text-neutral-900">
                    {similar.title}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {primaryGenre}
                    {similarYear ? ` • ${similarYear}` : ""}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
