"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { movieImageUrl } from "@/lib/movie-image";

export type TrendingMovie = {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
};

type TrendingMoviesProps = {
  movies: TrendingMovie[];
};

const initialVisible = 5;

export default function TrendingMovies({ movies }: TrendingMoviesProps) {
  const [showAll, setShowAll] = useState(false);
  const visibleMovies = showAll ? movies : movies.slice(0, initialVisible);
  const canViewAll = movies.length > initialVisible;

  return (
    <section className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div className="relative"> 
          <h2 className="text-lg font-bold">Trending Now</h2>
          <div className="absolute bottom-0 left-0 w-1/2 border-b-2 border-button"></div>
        </div>
        {canViewAll && !showAll && (
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="cursor-pointer text-[12px] font-semibold text-button sm:text-[10px]"
          >
            View all
          </button>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visibleMovies.map((movie) => {
          const poster = movieImageUrl(movie.poster_path, "w500");

          return (
            <article key={movie.id} className="group flex flex-col gap-2">
              <div className="relative aspect-[2/3] overflow-hidden rounded-lg bg-neutral-200">
                {poster ? (
                  <>
                    <Image
                      src={poster}
                      alt={movie.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <Link
                      href={`/movies/${movie.id}`}
                      className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center justify-center rounded-sm bg-button px-4 md:px-8 py-2 text-sm font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"
                    >
                      Watch now
                    </Link>
                  </>
                ) : (
                  <div className="flex h-full items-center justify-center text-sm text-neutral-500">
                    No image
                  </div>
                )}
              </div>
              <h3 className="line-clamp-2 text-sm font-bold">{movie.title}</h3>
              <p className="text-xs text-neutral-500">
                {movie.vote_average.toFixed(1)} Rating
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
