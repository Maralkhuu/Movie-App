import { HallFilter } from "./components/HallFilter";
import { Header } from "./components/Header";
import { MovieCard } from "./components/MovieCard";
import { getNowPlayingMovies } from "@/lib/tmdb";
import { MovieFeed } from "./components/MovieFeed";
import { Searching } from "./components/SearchBar"

const Home = async () => {
  const movies = await getNowPlayingMovies();

  return (
    <div className="mx-auto w-full">
      <div className="">
        <Header />
      </div>
      <div className="mt-10">
        <MovieCard />
      </div>
      <Searching/>
      <div className="">
        <HallFilter />
        
      </div>
      <MovieFeed filteredMovie={movies} />
    </div>
  );
};
export default Home;
