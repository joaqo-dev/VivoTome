/**
 * Genera un slug a partir de un título
 * Ejemplo: "Piedra El Arco" -> "piedra-el-arco"
 */
export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize('NFD') // Normaliza caracteres especiales
    .replace(/[\u0300-\u036f]/g, '') // Elimina acentos
    .replace(/[^a-z0-9\s-]/g, '') // Elimina caracteres especiales excepto espacios y guiones
    .trim()
    .replace(/\s+/g, '-') // Reemplaza espacios con guiones
    .replace(/-+/g, '-') // Elimina guiones duplicados
    .replace(/^-|-$/g, ''); // Elimina guiones al inicio y final
}

/**
 * Encuentra un lugar por su slug
 */
export function findLocationBySlug(slug: string, lugares: any[]) {
  return lugares.find(lugar => {
    const lugarSlug = generateLocationSlug(lugar.titulo);
    return lugarSlug === slug;
  });
}

/**
 * Genera el slug completo para un lugar (incluyendo "tome" al final)
 */
export function generateLocationSlug(titulo: string): string {
  const baseSlug = generateSlug(titulo);
  return `${baseSlug}-tome`;
}
