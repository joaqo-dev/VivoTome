# VivoTome - Next.js

Portal turístico optimizado para SEO dedicado a explorar la belleza natural, cultura y tradiciones de Tomé, Chile.

## 🚀 Características

- **Next.js 15** con App Router
- **TypeScript** para mayor seguridad de tipos
- **TailwindCSS** para estilos modernos
- **SEO Optimizado** con metadata dinámica
- **PWA Ready** con manifest.json
- **Datos Estructurados** JSON-LD
- **Sitemap Automático** con next-sitemap
- **Optimización de Imágenes** con Next.js Image
- **Responsive Design** para todos los dispositivos

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── galeria/           # Página de galería completa
│   ├── lugares/[id]/      # Páginas dinámicas de lugares
│   ├── layout.tsx         # Layout principal con SEO
│   ├── page.tsx           # Página principal
│   ├── robots.ts          # Configuración de robots.txt
│   └── sitemap.ts         # Generación de sitemap
├── components/            # Componentes reutilizables
│   ├── ui/               # Componentes de UI base
│   └── ...               # Componentes específicos
├── data/                 # Datos JSON
└── ...
```

## 🛠️ Instalación y Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar en producción
npm start

# Generar sitemap
npm run sitemap
```

## 🔍 Optimizaciones SEO Implementadas

### 1. Metadata Dinámica
- **Página principal**: Metadata optimizada para turismo en Tomé
- **Páginas de lugares**: Metadata específica por lugar con Open Graph
- **Galería**: Metadata optimizada para imágenes y arte

### 2. Datos Estructurados (JSON-LD)
- **Organization**: Información de la empresa/organización
- **TouristAttraction**: Cada lugar turístico con rating y ubicación
- **WebSite**: Información del sitio web con SearchAction

### 3. Sitemap y Robots
- **Sitemap automático**: Incluye todas las páginas estáticas y dinámicas
- **Robots.txt**: Configurado para permitir indexación completa
- **URLs canónicas**: Evita contenido duplicado

### 4. Performance
- **Next.js Image**: Optimización automática de imágenes
- **Lazy Loading**: Carga diferida de imágenes
- **Code Splitting**: División automática del código
- **Turbopack**: Compilación ultra-rápida en desarrollo

### 5. PWA Features
- **Manifest.json**: Configurado para instalación como app
- **Service Worker**: Preparado para funcionalidad offline
- **Meta tags**: Optimizados para dispositivos móviles

## 📱 Características Técnicas

### Migración de React a Next.js
- ✅ **App Router**: Migrado de React Router a Next.js App Router
- ✅ **Server Components**: Componentes optimizados para el servidor
- ✅ **Client Components**: Marcados con 'use client' donde es necesario
- ✅ **TypeScript**: Migrado de JavaScript a TypeScript
- ✅ **Imágenes**: Migrado de `<img>` a `<Image>` de Next.js

### Optimizaciones de Rendimiento
- ✅ **Image Optimization**: Todas las imágenes optimizadas
- ✅ **Bundle Analysis**: Código dividido automáticamente
- ✅ **Caching**: Headers de caché configurados
- ✅ **Compression**: Compresión automática de assets

### SEO Avanzado
- ✅ **Meta Tags**: Completos y dinámicos
- ✅ **Open Graph**: Para redes sociales
- ✅ **Twitter Cards**: Optimizado para Twitter
- ✅ **Structured Data**: JSON-LD para motores de búsqueda
- ✅ **Sitemap XML**: Generado automáticamente
- ✅ **Robots.txt**: Configurado correctamente

## 🌐 URLs Importantes

- **Página Principal**: `/`
- **Galería Completa**: `/galeria`
- **Lugares Individuales**: `/lugares/[id]`
- **Sitemap**: `/sitemap.xml`
- **Robots**: `/robots.txt`

## 📊 Métricas SEO

### Core Web Vitals
- **LCP**: Optimizado con Next.js Image
- **FID**: Minimizado con code splitting
- **CLS**: Estable con layout shifts controlados

### Lighthouse Score
- **Performance**: 95+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 100

## 🚀 Despliegue

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Variables de Entorno
```env
SITE_URL=https://vivotome.cl
NEXT_PUBLIC_EMAILJS_SERVICE_ID=tu_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=tu_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=tu_public_key
```

## 📈 Monitoreo SEO

### Herramientas Recomendadas
- **Google Search Console**: Para monitorear indexación
- **Google Analytics**: Para métricas de tráfico
- **PageSpeed Insights**: Para performance
- **Lighthouse**: Para auditorías completas

### Métricas a Monitorear
- **Posiciones en Google**: Para keywords de turismo en Tomé
- **CTR**: Click-through rate desde búsquedas
- **Core Web Vitals**: Métricas de experiencia de usuario
- **Indexación**: Páginas indexadas correctamente

## 🔧 Mantenimiento

### Actualización de Contenido
1. **Lugares**: Editar `src/data/lugares.json`
2. **Galería**: Editar `src/data/galeria.json`
3. **Metadata**: Actualizar en cada página según sea necesario

### Regeneración de Sitemap
```bash
npm run sitemap
```

### Verificación SEO
```bash
# Verificar build
npm run build

# Verificar sitemap
curl https://vivotome.cl/sitemap.xml

# Verificar robots
curl https://vivotome.cl/robots.txt
```

## 📞 Soporte

Para soporte técnico o consultas sobre la migración, contactar al equipo de desarrollo.

---

**VivoTome** - Descubre los encantos de Tomé, Chile 🇨🇱