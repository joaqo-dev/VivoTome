"use client";

import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter, useParams } from "next/navigation";
import { CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRightCircle,
  ArrowLeftCircle,
  MapPin,
  Star,
  Bus,
  X,
  Lightbulb,
  FileText,
  Image as ImageIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import lugaresData from "../data/lugares.json";
import { LazySlider } from "./LazySlider";
import { ImageSkeleton } from "./ImageSkeleton";
import ImageComponent from "next/image";

interface LocationPageClientProps {
  params: { id: string };
  isModal?: boolean;
  onClose?: () => void;
}

export function LocationPageClient({ params, isModal = false, onClose }: LocationPageClientProps) {
  const router = useRouter();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMainImageLoaded, setIsMainImageLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const locationData = lugaresData.find((l) => l.id === parseInt(params.id));

  useEffect(() => {
    setMounted(true);
    setIsDesktop(window.innerWidth >= 768);
    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, []);

  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.style.scrollBehavior = "smooth";
      (
        modalRef.current.style as CSSStyleDeclaration & {
          webkitOverflowScrolling?: string;
        }
      ).webkitOverflowScrolling = "touch";
    }
  }, []);

  if (!locationData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center text-muted-foreground p-8">
        <h1 className="text-3xl font-bold">Lugar no encontrado</h1>
        <p className="mt-3">El lugar que buscas no existe o fue movido.</p>
        <Button onClick={() => router.back()} className="mt-6">
          Volver
        </Button>
      </div>
    );
  }

  // Clase para secciones: margen superior en móvil, margen inferior siempre
  const sectionClass = "mt-6 mb-8 md:mt-0";

  // Clase para títulos: espacio entre icono/título y contenido
  const titleClass = "text-xl md:text-2xl font-semibold mb-2";

  // Flechas slider
  interface ArrowProps {
    onClick?: () => void;
  }

  const NextArrow = ({ onClick }: ArrowProps) => (
    <button
      onClick={onClick}
      className="absolute right-2 top-1/2 -translate-y-1/2 z-20 text-white p-2 hover:scale-110 transition-transform duration-200 linear"
    >
      <ArrowRightCircle size={28} />
    </button>
  );

  const PrevArrow = ({ onClick }: ArrowProps) => (
    <button
      onClick={onClick}
      className="absolute left-2 top-1/2 -translate-y-1/2 z-20 text-white p-2 hover:scale-110 transition-transform duration-200 linear"
    >
      <ArrowLeftCircle size={28} />
    </button>
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 420,
    slidesToShow: 1,
    slidesToScroll: 1,
    adaptiveHeight: false,
    arrows: isDesktop,
    prevArrow: isDesktop ? <PrevArrow onClick={() => {}} /> : undefined,
    nextArrow: isDesktop ? <NextArrow onClick={() => {}} /> : undefined,
  };

  const handleNext = () => {
    setLightboxIndex((prev) =>
      (prev || 0) === locationData.galeria.length - 1 ? 0 : (prev || 0) + 1
    );
  };

  const handlePrev = () => {
    setLightboxIndex((prev) =>
      (prev || 0) === 0 ? locationData.galeria.length - 1 : (prev || 0) - 1
    );
  };

  if (!mounted || !locationData || typeof window === "undefined") {
    return null;
  }

  const modalContent = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
    >
      {/* Fondo con blur y opacidad */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={() => {
          if (onClose) {
            onClose();
          } else {
            // Si no hay onClose (página completa), manejar navegación
            if (window.history.length > 1) {
              router.back();
            } else {
              // Si no hay historial (acceso directo), ir a la página principal
              router.push("/");
            }
          }
        }}
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
      />

      {/* Modal */}
      <div
        ref={modalRef}
        className="relative w-full max-w-3xl md:max-w-5xl lg:max-w-6xl shadow-xl rounded-2xl overflow-auto bg-background/90 z-10 m-4 max-h-[85vh] p-0"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          position: "relative",
        }}
      >
        <style>
          {`
            .overflow-auto::-webkit-scrollbar {
              display: none;
            }
          `}
        </style>

        {/* Banner */}
        <div className="relative w-full h-[36vh] md:h-[52vh]">
          {/* Skeleton loading */}
          {!isMainImageLoaded && <ImageSkeleton variant="hero" />}
          
          <ImageComponent
            src={locationData.imagen_principal}
            alt={locationData.titulo}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-opacity duration-500 ${isMainImageLoaded ? 'opacity-100' : 'opacity-0'}`}
            priority
            quality={90}
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAASIAEQEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
            onLoad={() => setIsMainImageLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6 md:p-8">
            <div className="flex justify-between items-end mb-2">
              <div className="flex items-center gap-2 text-yellow-400">
                <Star size={22} fill="currentColor" stroke="none" />
                <span className="text-lg font-semibold">
                  {locationData.rating}
                </span>
              </div>
              <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                {locationData.categoria}
              </Badge>
            </div>

            <h1 className="text-2xl md:text-4xl font-bold text-white mb-1 leading-tight">
              {locationData.titulo}
            </h1>
            <p className="text-sm md:text-base text-white/80 flex items-center gap-1">
              <MapPin size={16} />
              {locationData.zona}
            </p>
          </div>

          <Button
            onClick={() => {
              if (onClose) {
                onClose();
              } else {
                // Si no hay onClose (página completa), manejar navegación
                if (window.history.length > 1) {
                  router.back();
                } else {
                  // Si no hay historial (acceso directo), ir a la página principal
                  router.push("/");
                }
              }
            }}
            className="absolute top-4 left-4 z-10 p-2 rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30 transition-all duration-200 linear"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </div>

        {/* Contenido con grid-template-areas */}
        <CardContent className="p-6 md:p-10">
          <div
            className="grid gap-6"
            style={{
              display: "grid",
              gridTemplateAreas: isDesktop
                ? `"desc desc"
                   "how gallery"
                   "tips gallery"`
                : `"desc"
                   "how"
                   "tips"
                   "gallery"`,
              gridTemplateColumns: isDesktop ? "1fr 2fr" : "1fr",
            }}
          >
            {/* Descripción */}
            <div style={{ gridArea: "desc" }} className={sectionClass}>
              <h2 className={`${titleClass} flex items-center gap-2`}>
                <FileText size={20} className="text-white" />
                Descripción
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                {locationData.descripcion}
              </p>
            </div>

            {/* Cómo llegar */}
            <div style={{ gridArea: "how" }} className={sectionClass}>
              <h2 className={`${titleClass} flex items-center gap-2`}>
                <Bus size={20} className="text-white" />
                Cómo Llegar
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-2">
                {locationData.como_llegar}
              </p>

              {/* Botón de Google Maps usando mapLink */}
              <a
                href={locationData.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <Button className="flex items-center gap-2 text-sm text-white border-white/30 bg-white/10 hover:bg-white/20">
                  <MapPin size={16} />
                  Mapa
                </Button>
              </a>
            </div>

            {/* Tips */}
            {locationData.tips && (
              <div style={{ gridArea: "tips" }} className={sectionClass}>
                <h2 className={`${titleClass} flex items-center gap-2`}>
                  <Lightbulb size={20} className="text-white" />
                  Tips
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {locationData.tips}
                </p>
              </div>
            )}

            {/* galleria */}
            <div style={{ gridArea: "gallery" }}>
              <div className="grid grid-cols-1 md:grid-cols-1 gap-12 items-start">
                {locationData.galeria?.length > 0 && (
                  <div className="space-y-4 relative">
                    <h2 className={`${titleClass} flex items-center gap-2`}>
                      <ImageIcon size={20} className="text-white" />
                      Galeria
                    </h2>
                    <div className="w-full overflow-hidden relative">
                      <LazySlider settings={sliderSettings}>
                        {locationData.galeria.map((img, i) => (
                          <div
                            key={i}
                            className="w-full h-full cursor-pointer"
                            onClick={() => setLightboxIndex(i)}
                          >
                            <div className="w-full aspect-[16/11] relative">
                              <ImageComponent
                                src={img}
                                alt={`${locationData.titulo} - Foto ${i + 1}`}
                                fill
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                className="object-cover rounded-lg"
                                loading="lazy"
                                quality={85}
                                placeholder="blur"
                                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAASIAEQEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                              />
                            </div>
                          </div>
                        ))}
                      </LazySlider>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity linear"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative max-w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <ImageComponent
              src={locationData.galeria[lightboxIndex]}
              alt="Imagen completa"
              width={1200}
              height={800}
              sizes="90vw"
              className="max-w-[90vw] max-h-[90vh] rounded-lg object-contain"
            />

            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-all linear"
            >
              <X size={24} />
            </button>

            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-3xl p-1 rounded-full hover:bg-white/10 transition duration-200 linear"
            >
              ‹
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-3xl p-1 rounded-full hover:bg-white/10 transition duration-200 linear"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );

  if (typeof window === "undefined") return null;

  // Si es modal, renderiza con fondo de la página principal
  if (isModal) {
    return (
      <>
        {/* Fondo de la página principal con blur */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="w-full h-full blur-sm opacity-60 bg-background">
            {/* Aquí se renderizará el contenido de la página principal */}
            <div className="bg-background min-h-screen flex flex-col">
              <div className="py-20 px-4 md:px-8 lg:px-24 bg-gradient-to-b from-background via-card/40 to-background">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                    Lugares de Interés
                  </h2>
                </div>
                {/* Aquí podrías renderizar una versión simplificada de la galería */}
              </div>
            </div>
          </div>
        </div>
        {/* Modal encima */}
        {createPortal(modalContent, document.body)}
      </>
    );
  }

  // Si no es modal, renderiza solo la página de detalle
  return createPortal(modalContent, document.body);
}
