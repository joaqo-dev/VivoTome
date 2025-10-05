'use client';

import React from "react";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

interface HeroProps {
  onScrollClick?: () => void;
}

export function Hero({ onScrollClick }: HeroProps) {
  const handleClick = () => {
    console.log('Hero button clicked, onScrollClick function:', onScrollClick); // Debug log
    if (onScrollClick) {
      onScrollClick();
    }
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center text-center p-4 md:p-8">
      <Image
        src="https://www.saladeprensa.cl/wp-content/uploads/2024/09/Tome7-scaled.jpg"
        alt="Sendero de trekking con vistas de la naturaleza"
        fill
        className="object-cover z-0"
        priority
        sizes="100vw"
        quality={85}
        placeholder="blur"
        blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAABAAEDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 z-10"></div>

      <div className="relative z-20 text-white space-y-4 max-w-3xl px-4">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight drop-shadow-lg">
          Descubre los Encantos de Tomé
        </h1>
        <p className="text-base md:text-lg drop-shadow-md text-gray-200">
          Un portal dedicado a explorar la belleza natural, la cultura y las
          tradiciones de nuestra querida comuna.
        </p>
      </div>

      <button
        onClick={handleClick}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-white animate-slow-bounce transition-all duration-300 linear"
        aria-label="Desplazarse hacia abajo"
      >
        <ChevronDown size={52} className="drop-shadow-lg" />
      </button>
    </section>
  );
}
