import { Header } from "@/app/components/Head/Header";
import { MovieHero } from "@/app/components/MovieDetails/MovieHero";
import { getMovieDetails, getNowPlayingMovies } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { BookingSection } from "@/app/components/MovieDetails/BookingSection";
import { Seats } from "@/app/components/MovieDetails/Seats";

export const generateStaticParams = async () => {
  const movies = await getNowPlayingMovies();
  return movies.map((movie) => ({ id: movie.id.toString() }));
};
const MovieDetailPage = async ({ params }: PageProps<"/movies/[id]">) => {
  const { id } = await params;

  const foundMovie = await getMovieDetails(Number(id));

  if (!foundMovie) {
    notFound;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <Header />

      <MovieHero foundMovie={foundMovie} />
      <BookingSection />
      <Seats/>
    </div>
  );
};

export default MovieDetailPage;
