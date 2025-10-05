'use client';

import React from "react";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex justify-center flex-wrap gap-3 mb-10">
      {categories.map((category) => {
        const isSelected = selectedCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 linear
              ${
                isSelected
                  ? "bg-primary/90 text-white shadow-md scale-105"
                  : "bg-background/50 text-muted-foreground border border-white/20 backdrop-blur-sm hover:bg-white/10 hover:text-white hover:scale-105"
              }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
