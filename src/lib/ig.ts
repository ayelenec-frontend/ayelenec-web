// Recursos del estilo "Instagram": cada helper envuelve una palabra de un texto
// con el marcado que usan los estilos de src/styles/instagram.css.
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Caja de seleccion estilo editor (recuadro de puntos con cuatro cuadraditos) */
export const box = (w: string) => `<span class="ig-box">${w}<i></i><i></i><i></i><i></i></span>`;
/** Texto seleccionado con tiradores */
export const sel = (w: string) => `<span class="ig-sel">${w}</span>`;
/** Bloque resaltador */
export const block = (w: string) => `<span class="ig-block"><em>${w}</em></span>`;
/** Marcador de resaltador (variante de color opcional) */
export const mk = (w: string, variant = '') => `<span class="ig-mk ${variant}">${w}</span>`;
/** Subrayado a mano en serif italica */
export const ul = (w: string) => `<span class="ig-ul">${w}</span>`;

/** Reemplaza `word` dentro de `text` (escapado) por `fn(word)`. Si no esta, devuelve el texto. */
export function mark(text: string, word: string, fn: (w: string) => string): string {
  const i = text.indexOf(word);
  if (i < 0) return esc(text);
  return esc(text.slice(0, i)) + fn(esc(word)) + esc(text.slice(i + word.length));
}

/** Sello festoneado con una marca adentro: "x" (mito) o "ok" (realidad) */
export function seal(kind: 'x' | 'ok'): string {
  let d = '';
  for (let i = 0; i < 24; i++) {
    const r = i % 2 ? 24 : 28;
    const a = (i / 24) * Math.PI * 2;
    d += `${i ? 'L' : 'M'}${(30 + r * Math.cos(a)).toFixed(1)} ${(30 + r * Math.sin(a)).toFixed(1)}`;
  }
  const fill = kind === 'x' ? '#EBD3D9' : '#5C1F2E';
  const mark =
    kind === 'x'
      ? '<path d="M21 21L39 39M39 21L21 39" stroke="#5C1F2E" stroke-width="5" stroke-linecap="round"/>'
      : '<path d="M19 31L27 39L42 22" fill="none" stroke="#FCFBF9" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  return `<span class="ig-seal" aria-hidden="true"><svg viewBox="0 0 60 60"><path d="${d}Z" fill="${fill}"/>${mark}</svg></span>`;
}
