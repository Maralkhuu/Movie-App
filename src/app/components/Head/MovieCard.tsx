"use client";

import { GENRES } from "@/lib/genres";
import { Button } from "@base-ui/react";
import { Sofa, ArrowRight, Star } from "lucide-react";
import Link from "next/link";

type MovieProps = {
  movie: Movie;
};

export const MovieCard = ({ movie }: MovieProps) => {
  const GenreMatch = movie.genre_ids.map((id) => GENRES[id]);
  console.log(movie);
  return (
    <div className="mx-auto relative max-w-7xl overflow-hidden bg-neutral-900 text-white sm:mt-6 sm:w-11/12 sm:rounded-3xl">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        className="object-cover object-top opacity-90 absolute w-full h-full"
      />

      <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-900/7 to-transparent" />
      <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-transparent to-transparent" />

      <div className="relative flex min-h-104 justify-end max-w-3xl flex-col items-start px-6 py-12 sm:px-12 md:min-h-124 md:py-16 lg:px-16">
        <div className="flex items-center gap-2">
          <span className="bg-stone-200 w-8 h-0.5" />
          <p className="text-lg font-semibold">FEATURED SCREENING</p>
        </div>

        <h1 className="leading-none text-[72px] tracking-tighter max-w-2xl font-black">
          {movie.title}
        </h1>

        <div className="flex gap-4 mt-5 items-center">
          <Star size={16} />
          <p>{movie.vote_average.toFixed(1)}</p>
          <span>|</span>
          <p>{GenreMatch.join(" · ")}</p>
        </div>

        <p className="mt-5 line-clamp-3 max-w-lg text-sm leading-7 text-zinc-300">
          {movie.overview}
        </p>

        <div className="flex gap-4 mt-8">
          <Link
            href={`/movies/${movie.id}`}
            className="bg-[#9F0712] text-white hover:bg-red-950 rounded-[10px] border flex justify-center items-center w-[174.06px] h-12 gap-2 cursor-pointer transition-colors"
          >
            <Sofa size={16} />
            Get tickets
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/#movies"
            className="w-[136.11px] h-12 rounded-[10px] border flex justify-center items-center bg-[#FFFFFF0D] hover:bg-white/10 cursor-pointer transition-colors"
          >
            Browse lineup
          </Link>
        </div>
      </div>
    </div>
  );
};
