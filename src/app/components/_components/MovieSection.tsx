"use client";

import { useState } from "react";
import { Searching } from "./SearchBar";
import { HallFilter } from "./HallFilter";
import { MovieFeed } from "./MovieFeed";

type MainPageProps = {
  movies: Movie[];
};

export const MovieSection = ({ movies }: MainPageProps) => {
  const [filter, setFilter] = useState("All Halls");
  const [search, setSearch] = useState("");

  const SearchMovie = search.trim().toLocaleLowerCase();

  const filteredMovies = movies.filter((movie) => {
    return (
      (filter === "All Halls" || `Hall ${movie.hall}` === filter) &&
      movie.title.toLocaleLowerCase().includes(SearchMovie)
    );
  });

  const movieCount = filteredMovies.length;

  return (
    <div>
      <Searching
        selectedSearch={search}
        onCategorySearch={setSearch}
        MovieCount={movieCount}
      />

      <HallFilter selectedCategory={filter} onCategoryChange={setFilter} />

      <MovieFeed filteredMovie={filteredMovies} />
    </div>
  );
};
