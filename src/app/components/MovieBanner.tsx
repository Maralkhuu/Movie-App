import { Button } from "@base-ui/react";
import React from "react";
import { GENRES } from "@/lib/genres";

type MovieProps = {
  movie: Movie;
};



export const MovieBannerCard = ({ movie }: MovieProps) => {

const GenreMatch = movie.genre_ids.map(
  (id) => GENRES[id]
);

// const search = movie.title.map(
//     (title) => movie[title]
// )

  return (
    <div className="">
      <div className="h-[445px] rounded-4xl border-2 border-[#D6D3D1] flex flex-col overflow-hidden bg-[#171717] mt-10">
        <p className="mx-3 mt-3 text-base font-semibold">{movie.title}</p>

        <p className="mx-3 mb-3 mt-1 text-xs"> {GenreMatch.join(" · ")}</p>

        <p className="text-[#A1A1A1] mx-3 mt-auto flex items-center gap-1.5 text-xs">
          Daily · 10:00
        </p>
      </div>
    </div>
  );
};
