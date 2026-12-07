import { Badge } from "@/components/ui/badge";
import { GENRES } from "@/lib/genres";
import { ArrowLeft, Star } from "lucide-react";
import Link from "next/link";

type MovieProps = {
  movie: Movie;
};

export const MovieHero = ({ movie }: MovieProps) => {
  const GenreMatch = movie.genre_ids.map((id) => GENRES[id]);
  return (
    <div className="relative max-w-7xl h-110 overflow-hidden bg-zinc-950 text-white px-20">
      <div className="mx-auto px-8 pb-10 pt-[41.5px] h-110 flex gap-8 ">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          className="object-cover opacity-25 absolute h-full w-full inset-0 bg-transparent "
        />
        <div className="relative mx-auto max-w-7xl px-5 py-10">
          <Link
            href="/"
            className="items-center mb-8 inline-flex gap-2 text-xs text-zinc-400 hover:text-white"
          >
            <ArrowLeft />
            Back to movies
          </Link>
          <div className="flex items-end gap-6 sm:gap-10">
            <div className="relative hidden aspect-2/3 w-44 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:block">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
              />
            </div>
            <div className="max-w-2xl py-3">
              <Badge className="ring ring-black bg-[#00000099] text-white">{`HALL ${movie.hall}`}</Badge>
              <h1 className="mt-4 md:text-6xl tracking-tight text-4xl font-black">
                {movie.title}
              </h1>
              <div className="flex gap-3 mt-5 flex-wrap text-xs items-center">
                <Star size={16} />
                <p>{movie.vote_average}</p>
                <span>|</span>
                <p>{GenreMatch.join(" · ")}</p>
              </div>
              <p className="mt-5 leading-7 text-sm text-zinc-300">
                {movie.overview}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
