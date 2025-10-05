'use client';

import React, { useState } from "react";
import galeriaData from "../data/galeria.json";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type PhotoItem = typeof galeriaData[0];
type ButtonItem = { id: string; type: "button" };
type GalleryItem = PhotoItem | ButtonItem;

function isPhotoItem(item: GalleryItem): item is PhotoItem {
  return !('type' in item) || item.type !== "button";
}

export function Gallery() {
  const [startIndex, setStartIndex] = useState(0);
  const router = useRouter();

  const itemsPerPage = 3;
  const maxItems = 6;

  // Preparamos fotos + botón
  let photosToShow: GalleryItem[] = galeriaData.slice(0, maxItems);
  if (galeriaData.length > maxItems) {
    photosToShow = [
      ...galeriaData.slice(0, maxItems - 1),
      { id: "ver-todas", type: "button" as const },
    ];
  }

  const totalPages = Math.ceil(photosToShow.length / itemsPerPage);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - itemsPerPage));
  };

  const handleNext = () => {
    setStartIndex((prev) =>
      Math.min((totalPages - 1) * itemsPerPage, prev + itemsPerPage)
    );
  };

  const visiblePhotos = photosToShow.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <section
      id="galeria"
      className="py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-tr from-background to-card/50"
    >
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Galería Artística
          </h2>
        </div>

        {/* 📱 Mobile: scroll horizontal */}
        <div className="flex gap-4 overflow-x-auto px-2 snap-x snap-mandatory scrollbar-hide lg:hidden">
        {photosToShow.map((photo) => {
          if (!isPhotoItem(photo)) {
            return (
              <div
                key="ver-todas"
                className="flex-shrink-0 w-[85%] flex flex-col items-center justify-center gap-2 h-80 rounded-xl shadow-lg border border-border/50 bg-gradient-to-tr from-primary/90 to-primary text-white cursor-pointer snap-center"
                onClick={() => router.push("/galeria")}
              >
                <Images size={36} className="text-white" />
                <span className="text-lg font-semibold">Ver todas</span>
              </div>
            );
          }
          
          // TypeScript ahora sabe que photo es PhotoItem
          return (
            <div
              key={photo.id}
              className="flex-shrink-0 w-[85%] relative group overflow-hidden rounded-xl shadow-lg border border-border/50 cursor-pointer snap-center"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover transition-transform duration-500 linear group-hover:scale-105"
                sizes="(max-width: 768px) 85vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 linear">
                <h3 className="text-white text-lg font-semibold">
                  {photo.titulo}
                </h3>
                <p className="text-gray-300 text-sm mt-1">{photo.lugar}</p>
                <p className="text-gray-400 text-xs mt-0.5">
                  Por {photo.fotografo}
                </p>
              </div>
            </div>
          );
        })}
        </div>

        {/* 💻 Desktop: grid + flechas */}
        <div className="hidden lg:flex relative items-center justify-center">
          {/* Flecha Izquierda */}
          {startIndex > 0 && (
            <button
              onClick={handlePrev}
              className="absolute -left-12 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Grid desktop */}
          <div className="w-full grid grid-cols-3 gap-6 px-4">
            {visiblePhotos.map((photo) => {
              if (!isPhotoItem(photo)) {
                return (
                  <div
                    key="ver-todas"
                    className="flex flex-col items-center justify-center gap-2 h-80 rounded-xl shadow-lg border border-border/50 bg-gradient-to-tr from-primary/90 to-primary text-white cursor-pointer hover:scale-[1.02] transition-all duration-300 linear"
                    onClick={() => router.push("/galeria")}
                  >
                    <Images size={36} className="text-white" />
                    <span className="text-lg font-semibold">Ver todas</span>
                  </div>
                );
              }
              
              // TypeScript ahora sabe que photo es PhotoItem
              return (
                <div
                  key={photo.id}
                  className="relative group overflow-hidden rounded-xl shadow-lg border border-border/50 transition-all duration-300 linear hover:scale-[1.01] hover:border-foreground/20 cursor-pointer h-80"
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    className="object-cover transition-transform duration-500 linear group-hover:scale-105"
                    sizes="(max-width: 1200px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 linear">
                    <h3 className="text-white text-lg font-semibold">
                      {photo.titulo}
                    </h3>
                    <p className="text-gray-300 text-sm mt-1">{photo.lugar}</p>
                    <p className="text-gray-400 text-xs mt-0.5">
                      Por {photo.fotografo}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Flecha Derecha */}
          {startIndex + itemsPerPage < photosToShow.length && (
            <button
              onClick={handleNext}
              className="absolute -right-12 z-10 bg-white/80 p-2 rounded-full shadow-md hover:bg-white"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
