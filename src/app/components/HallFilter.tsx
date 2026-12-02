"use client";
import { useState } from "react";

const categories = [
  "All halls",
  "Hall A",
  "Hall B",
  "Hall C",
  "Hall D",
  "Hall E",
];

export const HallFilter = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Halls");

  const filteredArticles = selectedCategory === "All Halls";
  return (
    <div className="max-w-7xl mx-auto">
      <div className=" border-[#E2E2DA] py-4 flex gap-4 flex-wrap w-full mx-auto px-20">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
            className={`rounded border px-3 py-2.5 text-xs transition-colors ${
              selectedCategory === category
                ? "bg-[#22241F] text-white"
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
