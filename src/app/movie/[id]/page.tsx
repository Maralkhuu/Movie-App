import React, { Suspense } from "react";
import { Header } from "@/app/components/Header";
import { MovieHero } from "@/app/components/MovieDetails/MovieHero";
import { getNowPlayingMovies } from "@/lib/tmdb";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

const MovieContent = async ({ params }: PageProps) => {
  const { id } = await params;

  const movies = await getNowPlayingMovies();

  const movie = movies.find((item) => item.id === Number(id));

  if (!movie) {
    notFound();
  }

  return <MovieHero movie={movie} />;
};

const Page = ({ params }: PageProps) => {
  return (
    <div>
      <Header />

      <Suspense fallback={<div>Loading movie...</div>}>
        <MovieContent params={params} />
      </Suspense>
    </div>
  );
};

export default Page;