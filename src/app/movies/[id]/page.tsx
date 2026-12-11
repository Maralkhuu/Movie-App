import { Header } from "@/app/components/Head/Header";
import { MovieHero } from "@/app/components/MovieDetails/MovieHero";
import { getMovieDetails, getNowPlayingMovies } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { BookingSection } from "@/app/components/MovieDetails/BookingSection";

export const instant = false;

export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();
  return movies.map((movie) => ({ id: movie.id.toString() }));
};
const MovieDetailPage = async ({ params }: PageProps<"/movies/[id]">) => {
  const { id } = await params;

  const foundMovie = await getMovieDetails(Number(id));

  const movies = await getNowPlayingMovies();

  const scheduledMovie = movies.find((movie) => movie.id === foundMovie.id);

  if (!foundMovie || !scheduledMovie) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto">
      <Header />

      <MovieHero foundMovie={foundMovie} scheduledMovie={scheduledMovie} />
      <BookingSection
        scheduledMovie={scheduledMovie}
        time={scheduledMovie.time}
        hall={scheduledMovie.hall}
      />
    </div>
  );
};

export default MovieDetailPage;
