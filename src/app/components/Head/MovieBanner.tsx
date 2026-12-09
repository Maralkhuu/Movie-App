import { Button } from "@base-ui/react";
import React from "react";
import { GENRES } from "@/lib/genres";
import { Badge } from "@/components/ui/badge";
import { Clock9 } from "lucide-react";
import Link from "next/link";

type MovieProps = {
  movie: Movie;
};

export const MovieBannerCard = ({ movie }: MovieProps) => {
  const GenreMatch = movie.genre_ids.map((id) => GENRES[id]);

  return (
    <Link href={`/movies/${movie.id}`} className="group">
      <div className="relative pb-4 shadow-sm h-120 transition hover:shadow-lg min-w-0 rounded-xl border border-[#525252] hover:border-white flex flex-col overflow-hidden dark:bg-[#171717] bg-[#FFFFFF] mt-10">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="cursor-pointer transition duration-500 group-hover:scale-105 object-cover hover:-translate-y-1 ease-in-out"
        />
        <div className="absolute left-3 top-3">
          <Badge className="ring ring-black bg-[#00000099] text-white">{`HALL ${movie.hall}`}</Badge>
        </div>

        <p className="mx-3 mt-3 text-base font-semibold">{movie.title}</p>

        <p className="mx-3 mb-3 mt-1 text-xs"> {GenreMatch.join(" · ")}</p>

        <p className="text-[#A1A1A1] mx-3 mt-auto flex items-center gap-1.5 text-xs border-t border-dashed pt-3 ">
          <Clock9 size={16} /> Daily · {movie.time}
        </p>
      </div>
    </Link>
  );
};
