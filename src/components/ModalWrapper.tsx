"use client";

import { useRouter, usePathname } from "next/navigation";
import { LocationPageClient } from "@/components/LocationPageClient";
import { useEffect, useState } from "react";
import { findLocationBySlug } from "@/lib/slug";
import lugaresData from "@/data/lugares.json";

export function ModalWrapper() {
  const router = useRouter();
  const pathname = usePathname();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalId, setModalId] = useState<string | null>(null);

  useEffect(() => {
    // Verificar si estamos en una ruta de lugar (tanto con ID como con slug)
    const lugarMatch = pathname.match(/^\/lugares\/(.+)$/);
    if (lugarMatch) {
      const slugOrId = lugarMatch[1];
      
      // Si es un número, es el ID antiguo
      if (/^\d+$/.test(slugOrId)) {
        setIsModalOpen(true);
        setModalId(slugOrId);
      } else {
        // Es un slug, buscar el lugar correspondiente
        const locationData = findLocationBySlug(slugOrId, lugaresData);
        if (locationData) {
          setIsModalOpen(true);
          setModalId(locationData.id.toString());
        } else {
          setIsModalOpen(false);
          setModalId(null);
        }
      }
    } else {
      setIsModalOpen(false);
      setModalId(null);
    }
  }, [pathname, isModalOpen]);

  const handleClose = () => {
    setIsModalOpen(false);
    setModalId(null);
    // Usar window.history para navegar sin recargar la página
    if (window.history.length > 1) {
      window.history.back();
    } else {
      // Si no hay historial (acceso directo), navegar a la raíz y scroll al hero
      router.push("/");
      // Scroll al hero después de navegar
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    }
  };

  if (!isModalOpen || !modalId) {
    return null;
  }

  return (
    <LocationPageClient 
      params={{ id: modalId }} 
      isModal={true}
      onClose={handleClose}
    />
  );
}
