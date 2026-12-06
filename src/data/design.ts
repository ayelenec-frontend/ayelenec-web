// Piezas de diseño gráfico (bilingüe). Selección de Ayelen.
// Las imágenes van en /public/diseno/<carpeta>/01.webp, 02.webp, ... (1080x1350);
// los originales quedan en docs/diseno-elegidos (no se publican).
// Un carrusel es una pieza con más de una lámina (`slides`).

interface Loc {
  es: string;
  en: string;
}

export interface Piece {
  folder: string;
  title: Loc;
  slides: number;
  /** Lámina a mostrar cuando la carpeta tiene posts sueltos (no es carrusel) */
  only?: number;
}

export const designClients = ['Animal Save Movement', 'Plant Based Treaty'];

export function slideSrc(folder: string, n: number): string {
  return `/diseno/${folder}/${String(n).padStart(2, '0')}.webp`;
}

export const carousels: Piece[] = [
  { folder: 'gallinas', slides: 14, title: { es: 'Mes del respeto por las gallinas', en: 'Respect for Chickens Month' } },
  { folder: 'pulpos', slides: 9, title: { es: 'Día Mundial del Pulpo', en: 'World Octopus Day' } },
  { folder: 'calor-india', slides: 6, title: { es: 'Ola de calor en India', en: 'Heatwave in India' } },
  { folder: 'vegan-fest', slides: 6, title: { es: 'Sorteo para Vegan Life Live', en: 'Vegan Life Live raffle' } },
];

const mozzarella: Loc = { es: 'Basta Mozzarella', en: 'Stop Mozzarella' };

export const posts: Piece[] = [
  { folder: 'bonn', slides: 1, title: { es: 'Comida 100 % vegetal en Bonn', en: '100% plant-based catering in Bonn' } },
  { folder: 'attenborough', slides: 1, title: { es: '100 años de David Attenborough', en: "David Attenborough's 100th birthday" } },
  { folder: 'foie-gras', slides: 1, title: { es: 'Brasil prohíbe el foie gras', en: 'Brazil bans foie gras' } },
  { folder: 'mozzarella', slides: 1, only: 1, title: mozzarella },
  { folder: 'mozzarella', slides: 1, only: 2, title: mozzarella },
  { folder: 'mozzarella', slides: 1, only: 3, title: mozzarella },
];
