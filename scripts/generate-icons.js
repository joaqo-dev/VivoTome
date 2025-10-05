const fs = require('fs');
const path = require('path');

// Función para crear un icono SVG simple
function createIconSVG(size) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
    <rect width="${size}" height="${size}" fill="#1e40af"/>
    <circle cx="${size/2}" cy="${size/2}" r="${size/3}" fill="white"/>
    <text x="${size/2}" y="${size/2 + size/20}" text-anchor="middle" fill="#1e40af" font-family="Arial, sans-serif" font-size="${size/4}" font-weight="bold">V</text>
  </svg>`;
}

// Función para crear un icono PNG simple (usando canvas si está disponible)
function createIconPNG(size) {
  // Para simplificar, vamos a crear un SVG que se puede convertir a PNG
  const svg = createIconSVG(size);
  return svg;
}

// Crear los iconos necesarios
const publicDir = path.join(__dirname, '..', 'public');

// Crear icon-192x192.png (como SVG por ahora)
const icon192 = createIconSVG(192);
fs.writeFileSync(path.join(publicDir, 'icon-192x192.svg'), icon192);

// Crear icon-512x512.png (como SVG por ahora)
const icon512 = createIconSVG(512);
fs.writeFileSync(path.join(publicDir, 'icon-512x512.svg'), icon512);

// Crear favicon.ico simple
const favicon = createIconSVG(32);
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), favicon);

console.log('Iconos creados exitosamente!');
console.log('Nota: Los archivos SVG se crearon. Para PNG reales, necesitarías una librería como sharp o canvas.');
