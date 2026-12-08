import { Header } from "./components/Head/Header";
import { MovieCard } from "./components/Head/MovieCard";
import { getNowPlayingMovies } from "@/lib/tmdb";

import { MovieSection } from "./components/Body/MovieSection";

const Home = async () => {
  const movies = await getNowPlayingMovies();
  const firstMovie = movies[0];

  return (
    <div className="mx-auto w-full">
      <div className="">
        <Header />
      </div>
      <div className="mt-10">
        <MovieCard
          movie={{
            adult: false,
            backdrop_path: firstMovie.backdrop_path,
            genre_ids: firstMovie.genre_ids,
            id: 0,
            title: firstMovie.title,
            overview: firstMovie.overview,
            poster_path: "",
            vote_average: firstMovie.vote_average,
          }}
        />
      </div>
      <MovieSection movies={movies} />
    </div>
  );
};
export default Home;
