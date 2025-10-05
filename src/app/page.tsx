// app/page.tsx
"use client";

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { TouristAttractions } from "@/components/TouristAttractions";
import { Gallery } from "@/components/Gallery";
import { AboutUs } from "@/components/AboutUs";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { ModalWrapper } from "@/components/ModalWrapper";
import React, { useEffect, useState } from "react"; // Asegúrate de importar React si no lo está

// Acepta la prop 'modal' (el contenido del slot @modal)
export default function HomePage({ modal }: { modal: React.ReactNode }) {
  // Función simple para scroll a sección
  useEffect(() => {
    // Solo deshabilitar restauración automática de scroll
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    return () => {
      if ('scrollRestoration' in history) {
        history.scrollRestoration = 'auto';
      }
    };
  }, []);

  const handleScrollToSection = (id: string) => {
    console.log('handleScrollToSection called with id:', id); // Debug log
    
    const preferredId = id === "lugares" ? "lugares-de-interes" : id;
    const section = document.getElementById(preferredId) || document.getElementById(id);
    
    if (!section) {
      console.log('Section not found for id:', id);
      return;
    }

    console.log('Section found:', section); // Debug log

    // Scroll suave simple
    section.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });

    // Agregar efecto visual
    setTimeout(() => {
      section.classList.add(
        "ring-2",
        "ring-primary/60",
        "rounded-xl",
        "transition-all"
      );
      setTimeout(() => {
        section.classList.remove("ring-2", "ring-primary/60", "rounded-xl");
      }, 600);
    }, 300);
  };

  return (
    <>
      <div className="bg-background min-h-screen flex flex-col">
        <Header onLinkClick={handleScrollToSection} />
        <main className="flex-grow relative">
          <Hero onScrollClick={() => handleScrollToSection("lugares")} />
          <div id="lugares" className="scroll-mt-24">
            <TouristAttractions />
          </div>
          <div id="galeria" className="scroll-mt-24">
            <Gallery />
          </div>
          <AboutUs />
          <ContactForm />
        </main>
        <Footer />
      </div>

      {/* 🚀 ESTA LÍNEA ES CRÍTICA: Renderiza el contenido del modal aquí 🚀 */}
      {modal}
      
      {/* Modal wrapper para manejar las rutas de lugares */}
      <ModalWrapper />
    </>
  );
}
