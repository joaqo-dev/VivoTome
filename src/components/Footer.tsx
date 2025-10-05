'use client';

import React from "react";
import { Facebook, Instagram, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-border bg-gradient-to-b from-background to-muted/40">
      <div className="container mx-auto px-4 md:px-8 lg:px-24 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Texto */}
        <p className="text-sm text-muted-foreground text-center md:text-left">
          © {currentYear} <span className="font-semibold">VivoTomé</span>. Todos
          los derechos reservados.
        </p>

        {/* Navegación */}
        <nav className="flex gap-6 text-sm">
          <a
            href="#lugares"
            className="hover:text-foreground transition-colors linear text-muted-foreground"
          >
            Lugares
          </a>
          <a
            href="#galeria"
            className="hover:text-foreground transition-colors linear text-muted-foreground"
          >
            Galería
          </a>
          <a
            href="#nosotros"
            className="hover:text-foreground transition-colors linear text-muted-foreground"
          >
            Nosotros
          </a>
          <a
            href="#contacto"
            className="hover:text-foreground transition-colors linear text-muted-foreground"
          >
            Contacto
          </a>
        </nav>

        {/* Redes Sociales */}
        <div className="flex gap-5">
          <a
            href="#"
            aria-label="Facebook"
            className="text-muted-foreground hover:text-primary transition-colors linear"
          >
            <Facebook size={20} />
          </a>
          <a
            href="#"
            aria-label="Instagram"
            className="text-muted-foreground hover:text-primary transition-colors linear"
          >
            <Instagram size={20} />
          </a>
          <a
            href="#"
            aria-label="Twitter"
            className="text-muted-foreground hover:text-primary transition-colors linear"
          >
            <Twitter size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
