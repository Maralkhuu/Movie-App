

import { getNowPlayingMovies } from "@/lib/tmdb";


const categories = [
  "All Halls",
  "Hall A",
  "Hall B",
  "Hall C",
  "Hall D",
  "Hall E",
];

export const SHOWTIMES = ["10:00"]

type HallFilterProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export const HallFilter = ({
  selectedCategory,
  onCategoryChange,
}: HallFilterProps) => {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="border-[#E2E2DA] py-4 flex gap-4 flex-wrap w-full mx-auto px-20">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`rounded-[14px] border cursor-pointer px-3 py-2 text-xs transition-colors ${
              selectedCategory === category
                ? "dark:bg-[#E5E5E5] dark:text-black bg-black text-white"
                : "text-[#65675F] hover:bg-[#EAE9E3]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
};