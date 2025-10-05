"use client";

import React, { useState, useEffect } from "react";
import { TouristAttraction } from "./TouristAttraction";
import { CategoryFilter } from "./CategoryFilter";
import { Button } from "./ui/button";
import { Pagination } from "./Pagination";
import lugaresData from "../data/lugares.json";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { generateLocationSlug } from "@/lib/slug";

const MOBILE_INCREMENT = 5;
const DESKTOP_INCREMENT = 6;

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  return isMobile;
};

export function TouristAttractions() {
  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileCardsShown, setMobileCardsShown] = useState(MOBILE_INCREMENT);
  const router = useRouter();

  const isMobile = useIsMobile();
  const cardsPerPage = isMobile ? MOBILE_INCREMENT : DESKTOP_INCREMENT;

  const categories = [
    "Todos",
    ...new Set(lugaresData.map((lugar) => lugar.categoria)),
  ];

  const filteredAttractions =
    selectedCategory === "Todos"
      ? lugaresData
      : lugaresData.filter((lugar) => lugar.categoria === selectedCategory);

  useEffect(() => {
    setCurrentPage(1);
    setMobileCardsShown(MOBILE_INCREMENT);
  }, [selectedCategory, isMobile]);

  let attractionsToShow;
  if (isMobile) {
    attractionsToShow = filteredAttractions.slice(0, mobileCardsShown);
  } else {
    const startIndex = (currentPage - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;
    attractionsToShow = filteredAttractions.slice(startIndex, endIndex);
  }

  const handleLoadMore = () => {
    setMobileCardsShown((prevCount) => prevCount + MOBILE_INCREMENT);
  };

  const handleAttractionClick = (attraction: any, e: React.MouseEvent) => {
    e.preventDefault();
    // Guardar la posición de scroll actual
    const currentScrollPosition = window.scrollY;
    sessionStorage.setItem('savedScrollPosition', currentScrollPosition.toString());
    
    // Navega usando shallow routing para que se abra como modal
    const slug = generateLocationSlug(attraction.titulo);
    router.push(`/lugares/${slug}`);
  };

  const totalPages = Math.ceil(filteredAttractions.length / cardsPerPage);

  return (
    <section
      id="lugares-de-interes"
      className="py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-b from-background via-card/40 to-background scroll-mt-24"
    >
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Lugares de Interés
        </h2>
      </div>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10 max-w-8xl mx-auto">
        {attractionsToShow.map((attraction) => {
          const slug = generateLocationSlug(attraction.titulo);
          return (
            // Aquí es donde hacemos que cada tarjeta sea clickeable con Next.js
            <Link
              key={attraction.id}
              href={`/lugares/${slug}`}
              className="group"
              onClick={(e) => handleAttractionClick(attraction, e)}
            >
              <TouristAttraction attraction={attraction} />
            </Link>
          );
        })}
      </div>

      {!isMobile && totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      {isMobile && mobileCardsShown < filteredAttractions.length && (
        <div className="text-center mt-12">
          <Button onClick={handleLoadMore}>Ver más</Button>
        </div>
      )}
    </section>
  );
}
