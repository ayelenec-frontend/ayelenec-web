// Arma las paginas del diseño "Figma" a partir de los HTML de esta carpeta:
// pone las direcciones del sitio, los datos para buscadores, el CV, el blog y la medicion.
import index from './index.html?raw';
import web from './web.html?raw';
import grafico from './grafico.html?raw';
import cookies from './cookies.html?raw';
import { site } from '../data/site';
import { popup } from './popup';
import { menu, menuButton } from './menu';
import { mobile } from './mobile';
import { toEnglish } from './translate';
import { t, type Lang } from '../i18n';

const CLARITY_ID = 'zgn29u60lh';

const pages = {
  index: { html: index, path: '/' },
  web: { html: web, path: '/proyectos/web/' },
  grafico: { html: grafico, path: '/proyectos/grafico/' },
  cookies: { html: cookies, path: '/cookies/' },
};
export type Page = keyof typeof pages;

const meta: Record<Page, Record<Lang, [string, string]>> = {
  index: {
    es: [t.es.seo.title, t.es.seo.description],
    en: [t.en.seo.title, t.en.seo.description],
  },
  web: {
    es: [`Diseño y rediseño web en WordPress y Shopify · ${site.name}`, 'Rediseños y mejora continua de sitios institucionales y tiendas en línea: hotelería, vinos, educación, logística y más. Mirá los casos.'],
    en: [`WordPress and Shopify web design and redesign · ${site.name}`, 'Redesigns and ongoing improvement of company websites and online stores: hospitality, wine, education, logistics and more. See the cases.'],
  },
  grafico: {
    es: [`Diseño gráfico para redes y campañas · ${site.name}`, 'Carruseles, publicaciones y campañas para redes sociales, con foco en que el mensaje se entienda rápido. Mirá las piezas.'],
    en: [`Graphic design for social media and campaigns · ${site.name}`, 'Carousels, posts and campaigns for social media, designed so the message is understood quickly. See the pieces.'],
  },
  cookies: {
    es: [`Política de cookies y privacidad · ${site.name}`, 'Qué cookies usa este sitio, para qué sirven y cómo cambiar tu decisión.'],
    en: [`Cookie and privacy policy · ${site.name}`, 'Which cookies this site uses, what they are for and how to change your choice.'],
  },
};

const localize = (path: string, lang: Lang) => (lang === 'en' ? '/en' + path : path);

function structuredData(page: Page, lang: Lang, pageUrl: string, title: string): string {
  const root = new URL('/', site.url).href;
  const person = {
    '@type': 'Person',
    '@id': `${root}#person`,
    name: site.name,
    jobTitle: lang === 'en' ? site.roleEn : site.role,
    url: root,
    image: new URL('/ayelen.webp', root).href,
    email: `mailto:${site.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Resistencia', addressRegion: 'Chaco', addressCountry: 'AR' },
    sameAs: site.social.map((l) => l.href),
  };
  const graph =
    page === 'index'
      ? [
          { '@type': 'WebSite', '@id': `${root}#website`, url: root, name: site.name, inLanguage: ['es', 'en'], publisher: { '@id': person['@id'] } },
          person,
          { '@type': 'ProfessionalService', '@id': `${root}#service`, name: site.name, url: root, image: person.image, founder: { '@id': person['@id'] }, address: person.address, areaServed: ['AR', 'CL', 'ES'] },
        ]
      : [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Inicio', item: new URL(localize('/', lang), root).href },
              { '@type': 'ListItem', position: 2, name: title.split(' · ')[0], item: pageUrl },
            ],
          },
        ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
}

export function render(page: Page, lang: Lang = 'es'): Response {
  return new Response(renderHtml(page, lang), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

export function renderHtml(page: Page, lang: Lang, customHead?: string): string {
  const { html, path } = pages[page];
  const [title, description] = meta[page][lang];
  const url = (p: string, l: Lang) => new URL(localize(p, l), site.url).href;
  const own = page === 'web' || page === 'grafico';
  const image = new URL(own ? `/og-${page}.png` : site.ogImage, site.url).href;
  const ld = structuredData(page, lang, url(path, lang), title);

  const head = `<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url(path, lang)}">
<link rel="alternate" hreflang="es" href="${url(path, 'es')}">
<link rel="alternate" hreflang="en" href="${url(path, 'en')}">
<link rel="alternate" hreflang="x-default" href="${url(path, 'es')}">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url(path, lang)}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'es_AR'}">
<script type="application/ld+json">${ld}</script>
<meta name="twitter:card" content="summary_large_image">
<script>window.ALT_PATH=${JSON.stringify(localize(path, lang === 'en' ? 'es' : 'en'))};window.WEB3FORMS_KEY=${JSON.stringify(site.web3formsKey)}</script>`;

  // Clarity solo con consentimiento y solo en el dominio real; #escribime abre el formulario.
  const tail = `<script>(function(){var K='cookie-consent',loaded=false;
function read(){try{return localStorage.getItem(K)}catch(e){return null}}
function load(){if(loaded||location.hostname!=='ayelenec.com')return;loaded=true;
window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
var s=document.createElement('script');s.async=true;s.src='https://www.clarity.ms/tag/${CLARITY_ID}';document.head.appendChild(s)}
function stop(){if(window.clarity)window.clarity('consent',false);
['_clck','_clsk'].forEach(function(n){['','; domain='+location.hostname,'; domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d})})}
document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('[data-cp]');if(c)(c.getAttribute('data-cp')==='granted'?load:stop)()});
var v=read();if(v==='granted')load();else if(v!=='denied'){var p=document.getElementById('cp');if(p)p.classList.add('on')}
if(location.hash==='#escribime'){var b=document.querySelector('header a.btn');if(b)b.click()}})();</script>`;

  const home = localize('/', lang);
  const routes: Record<string, string> = {
    index: home,
    web: localize('/proyectos/web/', lang),
    grafico: localize('/proyectos/grafico/', lang),
    cookies: localize('/cookies/', lang),
  };

  let out = html
    .replace(/\r\n/g, '\n')
    .replace(/<html lang="es"/, `<html lang="${lang}"`)
    .replace(/<title>[^<]*<\/title>/, () => customHead ?? head)
    // En las paginas internas no hay formulario emergente: se abre el de la portada.
    .replaceAll('href="index.html#contacto"', `href="${home}#escribime"`)
    .replace(/(["'])(index|web|grafico|cookies)\.html(#[\w-]*)?\1/g, (_m, q, name, hash = '') => `${q}${routes[name]}${hash}${q}`)
    .replace(/(["'(])assets\//g, '$1/figma/')
    .replace('src="i18n.js"', 'src="/figma/i18n.js"')
    .replace(
      /href="#contacto"( style="[^"]*">Descargar CV)/,
      `href="/cv/cv-ayelen-caceres-${lang}.pdf" download$1`,
    )
    // Blog en el menu y en el pie, cada uno con el estilo de sus vecinos
    .replace(/(<nav aria-label="Principal"[\s\S]*?)(<\/nav>)/, '$1<a class="nl" href="/blog/">Blog</a>$2')
    .replace(/(<nav aria-label="Navegación"[\s\S]*?)(<\/nav>)/, '$1<a class="fl3" href="/blog/">Blog</a>$2')
    .replace('</header>', () => `${menuButton}</header>`)
    // Mismos valores de consentimiento que ya guardaba el sitio
    .replaceAll('data-cp="accepted"', 'data-cp="granted"')
    .replaceAll('data-cp="rejected"', 'data-cp="denied"')
    .replaceAll("v==='accepted'", "v==='granted'")
    .replaceAll("v==='rejected'", "v==='denied'")
    .replace('</body>', () => `${page === 'index' ? '' : popup}${menu}${mobile}${tail}\n</body>`);

  if (lang !== 'en') return out;

  out = out.replaceAll('href="/servicios/diseno-ux-ui-y-web/"', 'href="/en/servicios/diseno-ux-ui-y-web/"');
  // Solo el cuerpo: el <head> ya se arma en el idioma que corresponde.

  const body = out.indexOf('<body');

  return out.slice(0, body) + toEnglish(out.slice(body));
}
