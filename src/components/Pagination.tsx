'use client';

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = [...Array(totalPages).keys()].map((i) => i + 1);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);

    // Scroll suave solo en desktop
    if (window.innerWidth >= 768) {
      const target = document.getElementById("lugares-de-interes");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <div className="flex justify-center items-center gap-4 mt-12 text-gray-600">
      {/* Flecha izquierda */}
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center justify-center p-1 disabled:opacity-40 hover:text-white transition-colors linear"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Números de página */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => handlePageChange(page)}
          className={`transition-all duration-200 linear ${
            currentPage === page
              ? "text-white text-lg font-semibold scale-110"
              : "hover:text-white text-base"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Flecha derecha */}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center justify-center p-1 disabled:opacity-40 hover:text-white transition-colors linear"
      >
        <ChevronRight size={24} />
      </button>
    </div>
  );
}
