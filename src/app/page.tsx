import { movieApiFetch, movieImageUrl } from "@/lib/movie-api";
import TrendingMovies from "@/components/home/trending-movies";
import TopRatedMovies from "@/components/home/top-rated";
import GenreGrid from "@/components/home/popular-genres";
import TrailerModal from "@/components/trailer-modal";
import Link from "next/link";

type Movie = {
  id: number;
  backdrop_path: string | null;
  poster_path: string | null;
  title: string;
  overview: string;
  vote_average: number;
};

type PopularMoviesResponse = {
  results: Movie[];
};

type MovieVideo = {
  key: string;
  site: string;
  type: string;
};

type MovieVideosResponse = {
  results: MovieVideo[];
};

export default async function Home() {
  const [data, trendingData, topRatedData] = await Promise.all([
    movieApiFetch<PopularMoviesResponse>("movie/popular"),
    movieApiFetch<PopularMoviesResponse>("trending/movie/day"),
    movieApiFetch<PopularMoviesResponse>("movie/top_rated"),
  ]);

  const firstMovie = data.results[0];
  const trailerData = firstMovie
    ? await movieApiFetch<MovieVideosResponse>(`movie/${firstMovie.id}/videos`)
    : null;

  const trailerKey =
    trailerData?.results.find(
      (video) =>
        video.site === "YouTube" &&
        (video.type === "Trailer" || video.type === "Teaser"),
    )?.key ??
    trailerData?.results.find((video) => video.site === "YouTube")?.key;

  const trailerUrl = trailerKey
    ? `https://www.youtube.com/embed/${trailerKey}`
    : "https://www.youtube.com/embed/dQw4w9WgXcQ";

  const backgroundImage = movieImageUrl(
    firstMovie?.backdrop_path ?? firstMovie?.poster_path,
    "original",
  );

  return (
    <main>
      <div
        className="relative bg-cover bg-center bg-no-repeat"
        style={
          backgroundImage
            ? { backgroundImage: `url(${backgroundImage})` }
            : undefined
        }
      >
        <div className="absolute inset-0 bg-white/5" aria-hidden />

        <div className="relative z-10 flex w-full min-h-screen items-end pb-16 md:pb-20 lg:items-center lg:pb-12">
          <div className="w-[80%] px-6 py-12 md:w-1/2 md:px-12">

            <div className="flex items-center gap-4">
              <p className="bg-section1 rounded-full font-bold px-4 py-1 text-[12px]">
                FEATURED
              </p>
              {firstMovie && (
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center text-section1" aria-hidden>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.77 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
                    </svg>
                  </span>
                  <span className="text-[12px] font-bold text-section1">
                    {firstMovie.vote_average.toFixed(1)} Rating
                  </span>
                </div>
              )}
            </div>

            <div className="text-neutral-900 text-[50px] font-bold">{firstMovie.title}</div>
            <div className="text-neutral-500">{firstMovie.overview}</div>
            <div className="flex gap-8 mt-8">
              <TrailerModal trailerUrl={trailerUrl} title={firstMovie?.title ?? "Movie trailer"} />
              <Link href={`/movies/${firstMovie.id}`} className="flex cursor-pointer justify-center items-center font-bold bg-neutral-400 py-2 rounded-[5px] px-8">
                Explore
              </Link>
            </div>

          </div>
        </div>
      </div>

      {/* trending movies */}
      <TrendingMovies movies={trendingData.results} />

      {/* Popular Genre */}
      <section className="bg-taupe-50 my-4 md:p-5">
        <GenreGrid />
      </section>

      {/* top rated movies */}
      <TopRatedMovies movies={topRatedData.results} />
    </main>
  );
}
