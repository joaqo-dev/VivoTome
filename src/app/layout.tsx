import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { StructuredData } from '@/components/StructuredData'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'VivoTome - Descubre los Mejores Lugares de Tomé',
    template: '%s | VivoTome'
  },
  description: 'Explora los lugares más hermosos de Tomé, Chile. Playas, miradores, trekking y cultura en una sola plataforma. Descubre Piedra El Arco, Playa Dorada y más atractivos turísticos.',
  keywords: [
    'Tomé',
    'turismo Chile',
    'playas Tomé',
    'Piedra El Arco',
    'Playa Dorada',
    'Cocholgüe',
    'Coliumo',
    'miradores Tomé',
    'trekking Tomé',
    'atractivos turísticos',
    'fotografía Tomé',
    'gastronomía Tomé'
  ],
  authors: [{ name: 'VivoTome' }],
  creator: 'VivoTome',
  publisher: 'VivoTome',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://vivotome.cl'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CL',
    url: 'https://vivotome.cl',
    title: 'VivoTome - Descubre los Mejores Lugares de Tomé',
    description: 'Explora los lugares más hermosos de Tomé, Chile. Playas, miradores, trekking y cultura en una sola plataforma.',
    siteName: 'VivoTome',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'VivoTome - Lugares turísticos de Tomé',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VivoTome - Descubre los Mejores Lugares de Tomé',
    description: 'Explora los lugares más hermosos de Tomé, Chile. Playas, miradores, trekking y cultura.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className="scroll-smooth" data-scroll-behavior="smooth">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#1e40af" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        {/* DNS prefetch para recursos externos */}
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://www.saladeprensa.cl" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        
        {/* Preload de imágenes críticas */}
        <link rel="preload" as="image" href="https://www.saladeprensa.cl/wp-content/uploads/2024/09/Tome7-scaled.jpg" />
      </head>
      <body className={`${inter.className} bg-background min-h-screen flex flex-col overflow-x-hidden`}>
        <StructuredData />
        {children}
      </body>
    </html>
  )
}