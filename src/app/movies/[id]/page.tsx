import { Suspense } from "react";
import { Header } from "@/app/components/Head/Header";
import { MovieHero } from "@/app/components/MovieDetails/MovieHero";
import { getMovieDetails, getNowPlayingMovies } from "@/lib/tmdb";
import { notFound } from "next/navigation";
import { DateInput } from "@/app/components/MovieDetails/DateInput";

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
    <div>
      <Header />

      <MovieHero foundMovie={foundMovie} />
      <DateInput />
    </div>
  );
};

export default MovieDetailPage;
