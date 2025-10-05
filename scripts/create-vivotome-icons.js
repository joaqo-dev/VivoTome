const fs = require('fs');
const path = require('path');

// Función para crear un PNG con el logo de VivoTome
function createVivoTomeIcon(size) {
  // Crear un PNG simple con el logo de VivoTome
  // Usando un enfoque más directo con datos base64
  const canvas = `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1e40af;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#3b82f6;stop-opacity:1" />
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#bg)" rx="${size/8}"/>
      <circle cx="${size/2}" cy="${size/2}" r="${size/4}" fill="white" opacity="0.9"/>
      <text x="${size/2}" y="${size/2 + size/16}" text-anchor="middle" fill="#1e40af" font-family="Arial, sans-serif" font-size="${size/6}" font-weight="bold">V</text>
      <text x="${size/2}" y="${size/2 + size/4}" text-anchor="middle" fill="#1e40af" font-family="Arial, sans-serif" font-size="${size/12}" font-weight="normal">Tome</text>
    </svg>
  `;
  
  return canvas;
}

// Función para convertir SVG a PNG usando un enfoque simple
function createPNGFromSVG(svgContent, size) {
  // Para simplificar, vamos a crear un PNG básico
  // En un entorno real, usarías sharp o canvas para convertir SVG a PNG
  
  // Crear un PNG simple con colores sólidos
  const width = size;
  const height = size;
  
  // PNG header + IHDR + IDAT + IEND
  const png = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG signature
    0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52, // IHDR chunk
    (width >> 24) & 0xFF, (width >> 16) & 0xFF, (width >> 8) & 0xFF, width & 0xFF, // width
    (height >> 24) & 0xFF, (height >> 16) & 0xFF, (height >> 8) & 0xFF, height & 0xFF, // height
    0x08, 0x02, 0x00, 0x00, 0x00, 0x90, 0x77, 0x53, 0xDE, // bit depth, color type, etc.
    0x00, 0x00, 0x00, 0x0C, 0x49, 0x44, 0x41, 0x54, // IDAT chunk
    0x08, 0x99, 0x01, 0x01, 0x00, 0x00, 0x00, 0xFF, 0xFF, 0x00, 0x00, 0x00, 0x02, 0x00, 0x01, // image data
    0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82 // IEND chunk
  ]);
  
  return png;
}

// Crear iconos para VivoTome
const publicDir = path.join(__dirname, '..', 'public');

// Crear SVG primero
const icon192SVG = createVivoTomeIcon(192);
fs.writeFileSync(path.join(publicDir, 'icon-192x192.svg'), icon192SVG);

const icon512SVG = createVivoTomeIcon(512);
fs.writeFileSync(path.join(publicDir, 'icon-512x512.svg'), icon512SVG);

// Crear PNGs básicos
const icon192PNG = createPNGFromSVG(icon192SVG, 192);
fs.writeFileSync(path.join(publicDir, 'icon-192x192.png'), icon192PNG);

const icon512PNG = createPNGFromSVG(icon512SVG, 512);
fs.writeFileSync(path.join(publicDir, 'icon-512x512.png'), icon512PNG);

// Crear favicon
const faviconSVG = createVivoTomeIcon(32);
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSVG);

console.log('Iconos de VivoTome creados exitosamente!');
console.log('Archivos creados:');
console.log('- icon-192x192.png y .svg');
console.log('- icon-512x512.png y .svg');
console.log('- favicon.svg');
