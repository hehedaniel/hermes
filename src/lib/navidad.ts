/** Las fiestas de Navidad: del 1 de diciembre al 6 de enero (Reyes), con look navideño. Sin dependencias. */
export function esNavidad(fecha: Date = new Date()): boolean {
  const m = fecha.getMonth(); // 0 = enero
  return m === 11 || (m === 0 && fecha.getDate() <= 6);
}

const ACENTO: Record<string, string> = {
  '#D6FF38': '#FF4D5A',
  '#BBF451': '#FF8A93',
  '#BEF264': '#FF8A93',
  '#A3E635': '#FF6B76',
  '#E2F17D': '#FFD54A',
  '#9AC84B': '#D96A73',
  '#9BC63B': '#D96A73',
  '#A9BA6B': '#C77A80',
  '#141A0C': '#1E0E11',
  '#1B2311': '#2B1216',
  '#202715': '#2E1519',
  '#222A16': '#301619',
  '#262E19': '#35181C',
  '#2B3518': '#3A1A1F',
  '#2B3917': '#3C1B20',
  '#3C4A17': '#5E1F27',
  '#43561B': '#72232C',
};

const memo = new Map<string, string>();

/**
 * En Navidad tiñe de verde pino los grises oscuros de las superficies (fondos, tarjetas, líneas)
 * y deja igual cualquier otro color. Fuera de Navidad devuelve el color tal cual.
 */
export function fiesta(hex: string): string {
  if (!esNavidad()) return hex;
  const acento = ACENTO[hex.toUpperCase()];
  if (acento) return acento;
  const hecho = memo.get(hex);
  if (hecho) return hecho;
  let salida = hex;
  const m = /^#([0-9a-f]{6})$/i.exec(hex);
  if (m) {
    const r = parseInt(m[1].slice(0, 2), 16);
    const g = parseInt(m[1].slice(2, 4), 16);
    const b = parseInt(m[1].slice(4, 6), 16);
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    if (max <= 0x44 && max - min <= 0x0c) {
      const aByte = (n: number) =>
        Math.max(0, Math.min(255, Math.round(n)))
          .toString(16)
          .padStart(2, '0');
      salida = `#${aByte(r * 0.5)}${aByte(g * 1.3 + 6)}${aByte(b * 0.8 + 2)}`;
    }
  }
  memo.set(hex, salida);
  return salida;
}
