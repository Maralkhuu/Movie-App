import { HallFilter } from "./components/HallFilter";
import { Header } from "./components/Header";
import { MovieCard } from "./components/MovieCard";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-12">
      <div className="">
        <Header />
      </div>
      <div className="mt-10">
        <MovieCard />
      </div>
      <div className="">
        <HallFilter />
      </div>
    </div>
  );
}
