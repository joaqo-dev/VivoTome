'use client';

import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { Star, MapPin } from "lucide-react";
import Image from "next/image";

interface Attraction {
  id: number;
  titulo: string;
  descripcion: string;
  imagen_principal: string;
  categoria: string;
  zona: string;
  rating?: number;
}

interface TouristAttractionProps {
  attraction: Attraction;
}

export function TouristAttraction({ attraction }: TouristAttractionProps) {
  return (
    <Card
      role="article"
      aria-label={attraction.titulo}
      className="group overflow-hidden cursor-pointer h-full flex flex-col transition-all duration-300 linear hover:border-foreground/20 hover:shadow-lg hover:-translate-y-1"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={attraction.imagen_principal || "/placeholder.jpg"}
          alt={`${attraction.titulo} en ${attraction.zona}`}
          fill
          className="object-cover transition-transform duration-700 linear group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading="lazy"
          quality={80}
        />
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 linear" />
        {/* Badge categoria */}
        <div className="absolute top-4 left-4 z-10">
          <Badge className="bg-white/10 text-white border-white/20 backdrop-blur-sm">
            {attraction.categoria}
          </Badge>
        </div>
        {/* Rating */}
        {attraction.rating && (
          <div className="absolute top-4 right-4 z-10 flex items-center gap-1 text-white text-sm font-medium">
            <Star size={16} fill="currentColor" stroke="none" />
            <span>{attraction.rating}</span>
          </div>
        )}
      </div>
      <CardHeader className="flex-grow pt-4 pb-2">
        <CardTitle className="text-xl line-clamp-2 leading-tight text-foreground transition-colors duration-300 linear">
          {attraction.titulo}
        </CardTitle>
        <div className="flex items-center text-sm text-muted-foreground mt-1">
          <MapPin size={16} className="mr-1" />
          <CardDescription className="m-0 p-0 text-sm">
            {attraction.zona}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent className="mt-auto pt-0">
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {attraction.descripcion}
        </p>
      </CardContent>
    </Card>
  );
}
