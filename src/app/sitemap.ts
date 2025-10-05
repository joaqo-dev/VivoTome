import { MetadataRoute } from 'next'
import lugaresData from '../data/lugares.json'
import { generateLocationSlug } from '@/lib/slug'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vivotome.cl'
  
  // Páginas estáticas
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/galeria`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]

  // Páginas dinámicas de lugares con slugs
  const locationPages = lugaresData.map((lugar) => {
    const slug = generateLocationSlug(lugar.titulo);
    return {
      url: `${baseUrl}/lugares/${slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    };
  });

  return [...staticPages, ...locationPages]
}
