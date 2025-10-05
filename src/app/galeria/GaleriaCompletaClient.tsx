'use client';

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import galeriaData from "../../data/galeria.json";
import { X, ChevronLeft, ChevronRight, ArrowLeft, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ImageSkeleton } from "@/components/ImageSkeleton";

export default function GaleriaCompletaClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const router = useRouter();

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? galeriaData.length - 1 : (prev || 0) - 1
    );
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      (prev || 0) === galeriaData.length - 1 ? 0 : (prev || 0) + 1
    );
  };

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => new Set(prev).add(index));
  };

  // Navegación por scroll
  const handleWheel = (e: React.WheelEvent) => {
    if (lightboxIndex === null) return;
    
    e.preventDefault();
    if (e.deltaY > 0) {
      // Scroll hacia abajo = siguiente imagen
      handleNext();
    } else {
      // Scroll hacia arriba = imagen anterior
      handlePrev();
    }
  };

  // Navegación por teclado
  const handleKeyDown = (e: KeyboardEvent) => {
    if (lightboxIndex === null) return;
    
    switch (e.key) {
      case 'ArrowLeft':
        handlePrev();
        break;
      case 'ArrowRight':
        handleNext();
        break;
      case 'Escape':
        setLightboxIndex(null);
        break;
    }
  };

  // Funciones de touch para swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  // Agregar event listeners
  React.useEffect(() => {
    if (lightboxIndex !== null) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [lightboxIndex]);

  return (
    <>
      <div className="bg-background min-h-screen flex flex-col overflow-x-hidden relative">
        <Header />
        
        {/* Hero Section - Mejor centrado y menos espacio */}
        <section className="relative pt-20 pb-12 sm:py-16 px-4 md:px-8 lg:px-24 bg-gradient-to-br from-background via-background/95 to-background/90">
          <div className="container mx-auto">
            {/* Botón volver - Con espacio para navbar móvil */}
            <div className="relative mb-8">
              <button
                onClick={() => router.back()}
                className="flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-xl bg-primary/10 text-white hover:bg-primary/20 transition-all duration-300 linear hover:scale-105 backdrop-blur-sm border border-primary/20"
              >
                <ArrowLeft size={16} className="sm:w-[18px] sm:h-[18px]" />
                <span className="text-sm sm:text-base">Volver</span>
              </button>
            </div>

            {/* Título perfectamente centrado */}
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-3 sm:mb-4">
                Galería Completa
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-4 sm:mb-6">
                Descubre la belleza de Tomé a través de nuestras fotografías
              </p>
              <div className="flex items-center justify-center gap-2 text-muted-foreground">
                <ImageIcon size={18} className="sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">{galeriaData.length} fotografías</span>
              </div>
            </div>
          </div>
        </section>

        {/* Grid de fotos - Menos espacio superior */}
        <section className="pt-6 pb-12 px-4 md:px-8 lg:px-24">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {galeriaData.map((photo, i) => (
                <div
                  key={photo.id}
                  className="relative group overflow-hidden rounded-2xl shadow-lg border border-border/30 transition-all duration-500 linear hover:scale-[1.03] hover:shadow-2xl hover:border-primary/30 cursor-pointer bg-background/50 backdrop-blur-sm"
                  onClick={() => setLightboxIndex(i)}
                >
                  {/* Skeleton loading */}
                  {!loadedImages.has(i) && (
                    <ImageSkeleton variant="gallery" className="rounded-2xl" />
                  )}
                  
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className={`object-cover transition-all duration-500 linear group-hover:scale-110 ${
                        loadedImages.has(i) ? 'opacity-100' : 'opacity-0'
                      }`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      loading="lazy"
                      quality={85}
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAASIAEQEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                      onLoad={() => handleImageLoad(i)}
                    />
                  </div>
                  
                  {/* Overlay con información */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-500 linear">
                    <div className="text-white">
                      <h3 className="text-lg font-semibold mb-1">
                        {photo.titulo}
                      </h3>
                      <p className="text-gray-300 text-sm">{photo.lugar}</p>
                    </div>
                  </div>

                  {/* Indicador de hover */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 linear">
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <ImageIcon size={16} className="text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        <Footer />
      </div>

      {/* Lightbox reorganizado - Descripción arriba, controles abajo */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm overflow-hidden"
          onClick={() => setLightboxIndex(null)}
          onWheel={handleWheel}
        >
          <div
            className="relative w-full h-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Información superior - Mejor espaciado para móvil */}
            <div className="bg-gradient-to-b from-black/80 to-transparent p-3 sm:p-6 pt-6 sm:pt-8">
              <div className="text-center">
                <h3 className="text-white text-base sm:text-xl font-semibold mb-1 sm:mb-2">
                  {galeriaData[lightboxIndex].titulo}
                </h3>
                <p className="text-gray-300 text-xs sm:text-base">
                  {galeriaData[lightboxIndex].lugar}
                </p>
                <div className="flex items-center justify-center gap-2 mt-1 sm:mt-2">
                  <span className="text-gray-400 text-xs sm:text-sm">
                    {lightboxIndex + 1} de {galeriaData.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Imagen principal - Área central con mejor espaciado y touch */}
            <div 
              className="flex-1 flex items-center justify-center p-2 sm:p-4 touch-none"
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                src={galeriaData[lightboxIndex].src}
                alt={galeriaData[lightboxIndex].alt}
                width={1400}
                height={1000}
                className="w-full h-full max-h-[75vh] sm:max-h-[70vh] object-contain select-none"
                priority
                quality={90}
                draggable={false}
              />
            </div>

            {/* Controles inferiores - Mejor espaciado para móvil */}
            <div className="bg-gradient-to-t from-black/80 to-transparent p-3 sm:p-6 pb-6 sm:pb-8">
              <div className="flex justify-center items-center gap-4">
                {/* Botón anterior */}
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-all duration-200 linear backdrop-blur-sm"
                >
                  <ChevronLeft size={24} />
                </button>

                {/* Botón cerrar */}
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-all duration-200 linear backdrop-blur-sm"
                >
                  <X size={24} />
                </button>

                {/* Botón siguiente */}
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-black/40 text-white hover:bg-black/60 transition-all duration-200 linear backdrop-blur-sm"
                >
                  <ChevronRight size={24} />
                </button>
              </div>


              {/* Indicador de swipe para móvil */}
              <div className="md:hidden flex justify-center mt-2">
                <span className="text-gray-400 text-xs">
                  Desliza para navegar
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
