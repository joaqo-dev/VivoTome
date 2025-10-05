'use client';

import React, { useState, useEffect, useCallback } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

interface HeaderProps {
  onLinkClick?: (id: string) => void;
}

export function Header({ onLinkClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLinkClick = (e: React.MouseEvent | React.KeyboardEvent, id: string) => {
    e.preventDefault();
    console.log('Header handleLinkClick called with id:', id); // Debug log
    console.log('onLinkClick function:', onLinkClick); // Debug log
    if (onLinkClick) {
      onLinkClick(id);
    }
    toggleMenu(); // Cierra menú en móvil después del clic
  };

  const controlHeader = useCallback(() => {
    if (!isMenuOpen) {
      if (window.scrollY > lastScrollY) {
        setShowHeader(false); // Scroll down -> ocultar
      } else {
        setShowHeader(true); // Scroll up -> mostrar
      }
    }
    setLastScrollY(window.scrollY);
  }, [isMenuOpen, lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", controlHeader);
    return () => {
      window.removeEventListener("scroll", controlHeader);
    };
  }, [controlHeader]);

  const navLinks = [
    { id: "lugares", label: "Lugares" },
    { id: "galeria", label: "Galería" },
    { id: "nosotros", label: "Nosotros" },
    { id: "contacto", label: "Contáctanos" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-transform duration-150 linear ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="flex items-center justify-between px-6 md:px-12 py-4 bg-background/70 backdrop-blur-md shadow-sm rounded-b-2xl border-b border-white/10">
        {/* Logo */}
        <Link href="/" className="font-bold text-xl tracking-tight text-white">
          VivoTomé
        </Link>

        {/* Navegación Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleLinkClick(e, link.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Ir a sección ${link.label}`}
              className="relative text-sm font-medium text-white/80 hover:text-white transition-colors duration-100 after:content-[''] after:block after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-150 after:linear hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Botón móvil */}
        <div className="md:hidden">
          <button
            onClick={toggleMenu}
            aria-label="Abrir menú de navegación"
            className="text-white"
          >
            {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {isMenuOpen && (
        <nav className="absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg shadow-lg flex flex-col items-center gap-6 py-8 md:hidden transition-all duration-150 linear">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleLinkClick(e, link.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Ir a sección ${link.label}`}
              className="text-lg font-medium text-white/80 hover:text-white transition-colors duration-100"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
