import { MovieBannerCard } from "../Head/MovieBanner";

type MovieFeedProps = {
  filteredMovie: Movie[];
};

export const MovieFeed = ({ filteredMovie }: MovieFeedProps) => {
  return (
    <div className="max-w-7xl mx-auto ">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 px-10">
        {filteredMovie.map((movie) => (
          <MovieBannerCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};