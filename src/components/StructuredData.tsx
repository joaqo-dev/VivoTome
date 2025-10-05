import lugaresData from '../data/lugares.json';

export function generateStructuredData() {
  const baseUrl = 'https://vivotome.cl';
  
  // Datos estructurados para la organización
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "VivoTome",
    "url": baseUrl,
    "logo": `${baseUrl}/logo.png`,
    "description": "Portal turístico dedicado a explorar la belleza natural, cultura y tradiciones de Tomé, Chile.",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Tomé",
      "addressRegion": "Biobío",
      "addressCountry": "Chile"
    },
    "sameAs": [
      "https://www.facebook.com/vivotome",
      "https://www.instagram.com/vivotome",
      "https://www.twitter.com/vivotome"
    ]
  };

  // Datos estructurados para lugares turísticos
  const touristAttractions = lugaresData.map((lugar) => ({
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "name": lugar.titulo,
    "description": lugar.descripcion,
    "image": lugar.imagen_principal,
    "url": `${baseUrl}/lugares/${lugar.id}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": lugar.zona,
      "addressRegion": "Biobío",
      "addressCountry": "Chile"
    },
    "aggregateRating": lugar.rating ? {
      "@type": "AggregateRating",
      "ratingValue": lugar.rating,
      "bestRating": 5,
      "worstRating": 1
    } : undefined,
    "category": lugar.categoria,
    "geo": lugar.mapLink ? {
      "@type": "GeoCoordinates",
      "url": lugar.mapLink
    } : undefined
  }));

  // Datos estructurados para el sitio web
  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "VivoTome",
    "url": baseUrl,
    "description": "Descubre los encantos de Tomé, Chile. Guía turística con lugares de interés, galería de fotos y información cultural.",
    "publisher": {
      "@type": "Organization",
      "name": "VivoTome"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": `${baseUrl}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };

  return {
    organization,
    touristAttractions,
    website
  };
}

export function StructuredData() {
  const structuredData = generateStructuredData();
  
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.organization)
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData.website)
        }}
      />
      {structuredData.touristAttractions.map((attraction, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(attraction)
          }}
        />
      ))}
    </>
  );
}
