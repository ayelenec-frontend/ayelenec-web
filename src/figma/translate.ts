// Traduce las paginas /en/ al compilar, para que el HTML salga del servidor en ingles.
// Usa el mismo diccionario que public/figma/i18n.js, que en el navegador sigue
// traduciendo lo que se arma sobre la marcha (contadores, mensajes del formulario).
import source from '../../public/figma/i18n.js?raw';

// Toma del script solo el diccionario y las funciones de traduccion, sin tocar el DOM.
const start = source.indexOf('var D = {');
const end = source.indexOf("var lang = 'es';");
const { D, tr } = new Function(`${source.slice(start, end)}; return { D: D, tr: tr };`)() as {
  D: Record<string, string>;
  tr: (value: string) => string;
};

const ATTRS = /(\s(?:aria-label|placeholder|alt|data-n|title)=")([^"]*)(")/g;
// Comentarios, scripts y estilos enteros; despues etiquetas; lo demas es texto.
const TOKENS = /(<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^'">])*>)/;

// En los scripts solo se cambian las cadenas que estan tal cual en el diccionario.
const script = (code: string) =>
  code.replace(/'((?:\\.|[^'\\\n])*)'/g, (all, s) =>
    Object.prototype.hasOwnProperty.call(D, s) ? `'${D[s].replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'` : all,
  );

export function toEnglish(html: string): string {
  return html
    .split(TOKENS)
    .map((part, i) => {
      if (i % 2 === 0) return tr(part);
      if (part.startsWith('<script')) return script(part);
      if (part.startsWith('<!--') || part.startsWith('<style')) return part;
      return part.replace(ATTRS, (_m, a, v, b) => a + tr(v) + b);
    })
    .join('');
}
