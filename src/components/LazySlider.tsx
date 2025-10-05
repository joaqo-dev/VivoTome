'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Importar CSS de Slick solo cuando se necesite
const loadSlickCSS = () => {
  if (typeof window !== 'undefined' && !document.querySelector('link[href*="slick"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.css';
    document.head.appendChild(link);
    
    const themeLink = document.createElement('link');
    themeLink.rel = 'stylesheet';
    themeLink.href = 'https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick-theme.css';
    document.head.appendChild(themeLink);
  }
};

// Cargar Slider dinámicamente
const Slider = dynamic(() => import('react-slick'), {
  ssr: false,
  loading: () => <div className="w-full h-64 bg-gray-200 animate-pulse rounded-lg" />
});

interface LazySliderProps {
  children: React.ReactNode;
  settings: any;
}

export function LazySlider({ children, settings }: LazySliderProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Cargar CSS y componente cuando sea necesario
    loadSlickCSS();
    setIsLoaded(true);
  }, []);

  if (!isLoaded) {
    return <div className="w-full h-64 bg-gray-200 animate-pulse rounded-lg" />;
  }

  return <Slider {...settings}>{children}</Slider>;
}
