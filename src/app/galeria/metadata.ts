import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Galería Completa - VivoTome',
  description: 'Explora nuestra galería completa de fotografías de Tomé. Descubre la belleza natural, cultura y tradiciones de nuestra comuna a través de imágenes artísticas.',
  keywords: [
    'galería Tomé',
    'fotografías Tomé',
    'arte Tomé',
    'imágenes Tomé',
    'fotografía Chile',
    'galería artística',
    'VivoTome galería'
  ],
  openGraph: {
    title: 'Galería Completa - VivoTome',
    description: 'Explora nuestra galería completa de fotografías de Tomé. Descubre la belleza natural, cultura y tradiciones de nuestra comuna.',
    images: [
      {
        url: '/og-gallery.jpg',
        width: 1200,
        height: 630,
        alt: 'Galería de fotografías de Tomé',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Galería Completa - VivoTome',
    description: 'Explora nuestra galería completa de fotografías de Tomé.',
    images: ['/og-gallery.jpg'],
  },
}
