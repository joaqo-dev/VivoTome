import { Metadata } from "next";
import { LocationPageClient } from "@/components/LocationPageClient";
import { findLocationBySlug } from "@/lib/slug";
import lugaresData from "@/data/lugares.json";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const locationData = findLocationBySlug(slug, lugaresData);

  if (!locationData) {
    return {
      title: "Lugar no encontrado",
      description: "El lugar que buscas no existe o fue movido.",
    };
  }

  return {
    title: `${locationData.titulo} - VivoTome`,
    description: locationData.descripcion,
    keywords: [
      locationData.titulo,
      locationData.categoria,
      locationData.zona,
      "Tomé",
      "turismo Chile",
      "atractivos turísticos",
    ],
    openGraph: {
      title: `${locationData.titulo} - VivoTome`,
      description: locationData.descripcion,
      images: [locationData.imagen_principal],
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const locationData = findLocationBySlug(slug, lugaresData);

  if (!locationData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center text-muted-foreground p-8">
        <h1 className="text-3xl font-bold">Lugar no encontrado</h1>
        <p className="mt-3">El lugar que buscas no existe o fue movido.</p>
      </div>
    );
  }

  // Convertir el slug de vuelta al ID para el componente
  return <LocationPageClient params={{ id: locationData.id.toString() }} />;
}
