import { LocationPageClient } from "@/components/LocationPageClient";
import { findLocationBySlug } from "@/lib/slug";
import lugaresData from "@/data/lugares.json";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ModalPage({ params }: Props) {
  const { slug } = await params;
  const locationData = findLocationBySlug(slug, lugaresData);

  if (!locationData) {
    return null;
  }

  return <LocationPageClient params={{ id: locationData.id.toString() }} isModal={true} />;
}
