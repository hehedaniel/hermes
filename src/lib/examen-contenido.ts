/** Qué unidades de un curso entran en un examen. Sin dependencias de React Native. */
import type { Bloque } from './contents';
import type { Archivo } from './data';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();

/** Las unidades de un curso que corresponden a lo que se ha puesto en el examen (número o parte del nombre). */
export function bloquesDelExamen(bloques: Bloque[], pedidos: string[]): Bloque[] {
  const salida: Bloque[] = [];
  for (const p of pedidos) {
    const n = norm(p);
    const numero = /^\d+$/.test(n)
      ? Number(n)
      : (n.match(/^(?:unidad|tema|ra)\s*(\d+)$/)?.[1] ?? null);
    const b = bloques.find(
      (x) => (numero !== null && x.numero === Number(numero)) || norm(x.nombre).includes(n),
    );
    if (b && !salida.includes(b)) salida.push(b);
  }
  return salida;
}

/** Los archivos del curso cuyo nombre contiene lo que se pidió (sin tildes ni mayúsculas). */
export function archivoDelExamen(bloques: Bloque[], nombre: string): Archivo[] {
  const n = norm(nombre);
  const salida: Archivo[] = [];
  for (const b of bloques)
    for (const m of b.modulos)
      for (const f of m.archivos) if (norm(f.nombre).includes(n)) salida.push(f);
  return salida;
}
