// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

// Dominio definitivo: usado para canonical, Open Graph y sitemap.
export default defineConfig({
  site: 'https://ayelenec.com',
  integrations: [
    sitemap({
      // Agrega xhtml:link (hreflang) entre la version ES y la EN de cada URL.
      i18n: { defaultLocale: 'es', locales: { es: 'es', en: 'en' } },
      // /en/blog queda fuera mientras no haya articulos en ingles
      filter: (page) => !page.includes('/en/blog'),
      serialize(item) {
        const es = item.links?.find((l) => l.lang === 'es');
        if (es) item.links = [...item.links, { lang: 'x-default', url: es.url }];
        return item;
      },
    }),
    mdx(),
  ],
  build: {
    inlineStylesheets: 'always',
  },
});
