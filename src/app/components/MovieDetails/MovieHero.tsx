"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type MovieHeroProps = {
  foundMovie: Movie;
  scheduledMovie: Movie;
};

export const MovieHero = ({ foundMovie, scheduledMovie }: MovieHeroProps) => {
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);

  const video = foundMovie.videos?.results?.find(
    (result) => result.name === "Official trailer",
  );

  const trailer = video?.key ?? foundMovie.videos?.results?.[0]?.key;

  const genres = foundMovie.genres
    ?.map((genre: { name: string }) => genre.name)
    .join(" · ");

  const starring = foundMovie.credits?.cast
    ?.slice(0, 5)
    .map((actor: { name: string }) => actor.name)
    .join(" · ");

  return (
    <div className="relative max-w-7xl h-160 mx-auto overflow-hidden bg-zinc-950 text-white px-20">
      <div className="mx-auto px-8 pb-10 pt-[41.5px] h-110 flex gap-8">
        <img
          src={`https://image.tmdb.org/t/p/original${foundMovie.backdrop_path}`}
          alt={foundMovie.title}
          className="object-cover opacity-25 absolute h-full w-full inset-0 bg-transparent"
        />

        <div>
          <Link
            href="/"
            className="items-center relative mb-8 inline-flex gap-2 text-xs text-zinc-400 hover:text-white"
          >
            <ArrowLeft />
            Back to movies
          </Link>

          <div className="flex items-center gap-6 sm:gap-10">
            <div className="relative hidden w-44 overflow-hidden rounded-xl shadow-2xl sm:block">
              <img
                src={`https://image.tmdb.org/t/p/w500${foundMovie.poster_path}`}
                alt={foundMovie.title}
              />
            </div>

            <div className="max-w-2xl py-3">
              <Badge className="ring ring-black bg-[#00000099] text-white">
                {`HALL ${scheduledMovie.hall}`}
              </Badge>

              <h1 className="mt-4 md:text-6xl tracking-tight text-4xl font-black">
                {foundMovie.title}
              </h1>

              <div className="flex gap-3 mt-5 flex-wrap text-xs items-center">
                <Star size={16} />
                <p>{Number(foundMovie.vote_average.toFixed(1))}</p>
                <span>|</span>
                <p>{foundMovie.runtime} min</p>
                <span>|</span>
                <p>{genres}</p>
              </div>

              <p className="mt-5 leading-7 text-sm text-zinc-300">
                {foundMovie.overview}
              </p>

              <p className="mt-5 leading-7 text-sm text-zinc-300">
                <span className="text-white font-black">Starring </span>
                {starring}
              </p>

              {trailer && (
                <Button
                  onClick={() => setIsTrailerOpen(true)}
                  className="w-30 h-10 relative bg-white/5 text-white rounded-lg"
                >
                  Watch trailer
                </Button>
              )}

              {isTrailerOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
                  <div className="relative w-full max-w-4xl">
                    <button
                      onClick={() => setIsTrailerOpen(false)}
                      className="absolute -top-10 right-0 text-white"
                    >
                      ✕ Close
                    </button>

                    <iframe
                      className="aspect-video w-full rounded-lg"
                      src={`https://www.youtube-nocookie.com/embed/${trailer}`}
                      title={`${foundMovie.title} trailer`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
