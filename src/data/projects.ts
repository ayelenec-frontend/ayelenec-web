// Datos de proyectos (bilingue). Agregar un proyecto = sumar un objeto aqui.
// Cada tarjeta del carrusel linkea al sitio en vivo (`href`). `image` va en /public/work/.

export type Kind = 'redesign' | 'maintenance';

interface Loc {
  es: string;
  en: string;
}

export interface Project {
  slug: string;
  client: string;
  country: string;
  kind: Kind;
  title: Loc;
  description: Loc;
  /** Chips: rubro + herramientas (el tipo de trabajo va en la pildora) */
  tags: Loc[];
  image?: string;
  /** Sitio en vivo */
  href?: string;
  /** Caso ampliado (pagina de diseño web). Solo datos reales. */
  detail?: { context?: Loc; role?: Loc; decisions?: Loc; result?: Loc };
}

export const kindLabel: Record<Kind, Loc> = {
  redesign: { es: 'Rediseño', en: 'Redesign' },
  maintenance: { es: 'Mejora continua', en: 'Ongoing support' },
};

export const projects: Project[] = [
  {
    slug: 'termas-de-chillan',
    image: '/work/termas-de-chillan.webp',
    client: 'Hotel Termas de Chillán',
    country: 'Chile',
    kind: 'redesign',
    title: {
      es: 'Un hotel de montaña, listo para reservar',
      en: 'A mountain hotel, ready to book',
    },
    description: {
      es: 'Rediseño del sitio del hotel: actividades de invierno y verano, habitaciones, spa y reservas en línea en una navegación clara.',
      en: "Redesign of the hotel's site: winter and summer activities, rooms, spa and online booking in a clear navigation.",
    },
    tags: [
      { es: 'Turismo', en: 'Tourism' },
      { es: 'WordPress', en: 'WordPress' },
    ],
    href: 'https://termaschillan.cl/',
    detail: {
      context: {
        es: 'Hotel de montaña en los Nevados de Chillán que ofrece cosas muy distintas según la temporada: ski y nieve en invierno, termas y naturaleza en verano. El sitio tenía que mostrar todo eso y llevar a la reserva sin que la persona se pierda.',
        en: 'A mountain hotel in Nevados de Chillán that offers very different things depending on the season: ski and snow in winter, hot springs and nature in summer. The site had to show all of it and lead to booking without people getting lost.',
      },
      role: {
        es: 'El rediseño en WordPress con Elementor y algunas piezas a medida. Una es un widget flotante con el clima en tiempo real, conectado a la API de Open-Meteo. También armo reportes periódicos de Search Console para el equipo del hotel.',
        en: 'The redesign in WordPress with Elementor and a few custom pieces. One is a floating widget with real-time weather, connected to the Open-Meteo API. I also put together regular Search Console reports for the hotel\'s team.',
      },
      decisions: {
        es: 'Usé fotos grandes de experiencias para mostrar primero la montaña y después el hotel. El buscador de reservas se ve desde el hero. El clima va en un botón flotante: está a mano pero no tapa nada.',
        en: 'I used large photos of experiences to show the mountain first and the hotel second. The booking search is visible right from the hero. The weather sits in a floating button: it\'s at hand but doesn\'t cover anything.',
      },
    },
  },
  {
    slug: 'la-butiq',
    image: '/work/la-butiq.webp',
    client: 'La Butiq',
    country: 'Chile',
    kind: 'redesign',
    title: {
      es: 'Una tienda de vinos y licores más fácil de recorrer',
      en: 'A wine and spirits store that is easier to browse',
    },
    description: {
      es: 'Rediseño del e-commerce de vinos, champagnes y whisky: promociones, categorías y catálogo ordenados para comprar rápido.',
      en: 'Redesign of a wine, champagne and whisky e-commerce site: promotions, categories and catalog organized for quick buying.',
    },
    tags: [
      { es: 'WordPress', en: 'WordPress' },
      { es: 'WooCommerce', en: 'WooCommerce' },
    ],
    href: 'https://labutiq.cl/',
    detail: {
      context: {
        es: 'E-commerce de vinos, champagnes y whisky con despacho a todo Chile y un catálogo grande que cambia con cada promoción. Además del diseño había problemas técnicos: la tienda se caía con Error 524 y el buscador mostraba resultados poco relevantes.',
        en: 'A wine, champagne and whisky e-commerce site that ships all over Chile, with a large catalog that changes with every promotion. Besides the design there were technical problems: the store went down with Error 524 and the search showed results that were not very relevant.',
      },
      role: {
        es: 'El rediseño en WooCommerce y la gestión continua. Encontré la causa de las caídas: bots del plugin BlueX que saturaban el servidor. Arreglé la relevancia de FiboSearch, acompañé la migración de hosting fuera de Kinsta e hice una auditoría SEO.',
        en: 'The redesign in WooCommerce and ongoing management. I found the cause of the outages: bots from the BlueX plugin that were overloading the server. I fixed the relevance of FiboSearch, supported the hosting migration away from Kinsta and ran an SEO audit.',
      },
      decisions: {
        es: 'Las promociones van arriba y las categorías se ordenan por tipo de bebida. El buscador es el protagonista porque muchos clientes llegan sabiendo qué botella quieren.',
        en: 'Promotions go at the top and categories are organized by type of drink. The search takes center stage because many customers arrive knowing which bottle they want.',
      },
    },
  },
  {
    slug: 'yoprofe',
    image: '/work/yoprofe.webp',
    client: 'YoProfe',
    country: 'Chile',
    kind: 'redesign',
    title: {
      es: 'Docentes y colegios, un paso más cerca',
      en: 'Teachers and schools, one step closer',
    },
    description: {
      es: 'Rediseño de la plataforma que conecta a profesores con colegios: un sitio que explica rápido cómo funciona y lleva a la app.',
      en: 'Redesign of the platform that connects teachers with schools: a site that quickly explains how it works and leads to the app.',
    },
    tags: [
      { es: 'Educación', en: 'Education' },
      { es: 'WordPress', en: 'WordPress' },
    ],
    href: 'https://yoprofe.cl/',
    detail: {
      context: {
        es: 'Plataforma chilena que conecta docentes con colegios para trabajos por horas, jornadas o semanas. El sitio tenía que convencer a profesores de registrarse y bajar la app, explicando un modelo que muchos no conocían.',
        en: 'A Chilean platform that connects teachers with schools for work by the hour, day or week. The site had to convince teachers to sign up and download the app, explaining a model many of them did not know.',
      },
      role: {
        es: 'Rediseño completo en WordPress. Ordené el contenido como un recorrido: qué es, cómo funciona, beneficios, testimonios y pasos para registrarse, con una sección aparte para que los colegios pidan una demo.',
        en: 'A complete redesign in WordPress. I organized the content as a journey: what it is, how it works, benefits, testimonials and sign-up steps, with a separate section for schools to request a demo.',
      },
      decisions: {
        es: 'El hero destaca la flexibilidad, que es lo que más le importa a un docente, y el botón de registro se repite en toda la página. Testimonios reales, datos de escasez docente, colores vivos y fotos de personas dan confianza y cercanía.',
        en: 'The hero highlights flexibility, which is what matters most to a teacher, and the sign-up button repeats throughout the page. Real testimonials, data on the teacher shortage, vivid colors and photos of people build trust and warmth.',
      },
    },
  },
  {
    slug: 'bcd-travel',
    image: '/work/bcd-travel.webp',
    client: 'BCD Travel',
    country: 'España',
    kind: 'redesign',
    title: {
      es: 'Viajes corporativos, más fáciles de entender',
      en: 'Corporate travel, easier to understand',
    },
    description: {
      es: 'Rediseño del sitio de gestión de viajes corporativos en España: propuesta de valor, productos y acceso de clientes en una navegación clara.',
      en: 'Redesign of the corporate travel management site in Spain: value proposition, products and client access in a clear navigation.',
    },
    tags: [
      { es: 'Viajes corporativos', en: 'Corporate travel' },
      { es: 'WordPress', en: 'WordPress' },
    ],
    href: 'https://bcdtravel.es/',
    detail: {
      context: {
        es: 'BCD Travel es la empresa de gestión de viajes corporativos (TMC) número 1 en España y una de las dos más grandes del mundo, con presencia en más de 110 países. Su sitio para España tenía que rediseñarse para replicar fielmente la web principal de la marca, de la que es la versión local.',
        en: 'BCD Travel is the number 1 travel management company (TMC) in Spain and one of the two largest in the world, with a presence in more than 110 countries. Its site for Spain had to be redesigned to faithfully replicate the brand\'s main website, of which it is the local version.',
      },
      role: {
        es: 'Participé en el diseño, la estructura y la implementación del sitio de BCD Travel España. Diseñé secciones de varias páginas en Figma y las implementé en WordPress con Elementor. Además, recorté y reescribí los textos para que fueran más cortos y directos.',
        en: 'I took part in the design, structure and implementation of the BCD Travel Spain site. I designed sections of several pages in Figma and built them in WordPress with Elementor. I also trimmed and rewrote the copy to make it shorter and more direct.',
      },
      decisions: {
        es: 'Respeté el sistema visual del sitio principal para que la versión española se sintiera parte de la misma marca global. También usé textos cortos y directos para mantener un tono corporativo pero cercano y que cada servicio se entienda rápido.',
        en: 'I followed the main site\'s visual system so the Spanish version would feel part of the same global brand. I also used short, direct copy to keep a corporate but approachable tone and make each service quick to understand.',
      },
    },
  },
  {
    slug: 'tw-logistica',
    image: '/work/tw-logistica.webp',
    client: 'TW Logística',
    country: 'Chile',
    kind: 'redesign',
    title: {
      es: 'Logística con mucho que mostrar',
      en: 'Logistics with a lot to show',
    },
    description: {
      es: 'Rediseño del sitio de un operador logístico con muchos servicios y rubros, para que cada cliente encuentre su solución rápido.',
      en: 'Redesign of a logistics operator site with many services and industries, so each client finds their solution fast.',
    },
    tags: [
      { es: 'Logística', en: 'Logistics' },
      { es: 'WordPress', en: 'WordPress' },
    ],
    href: 'https://www.tw.cl/',
    detail: {
      context: {
        es: 'Operador logístico chileno con casi 30 años y sitios en Chile y Perú. Quería generar contactos, pero casi no aparecía en búsquedas generales y la versión peruana repetía la chilena.',
        en: 'A Chilean logistics operator with almost 30 years of experience and sites in Chile and Peru. It wanted to generate leads, but it barely showed up in general searches and the Peruvian version repeated the Chilean one.',
      },
      role: {
        es: 'Rediseño en WordPress y estrategia SEO y de contenidos para los dos países. Reordené la navegación y el inicio, armé el blog a partir de Search Console y palabras clave, y reescribí el sitio de Perú.',
        en: 'A WordPress redesign plus SEO and content strategy for both countries. I reorganized the navigation and home page, built the blog from Search Console data and keywords, and rewrote the Peru site.',
      },
      decisions: {
        es: 'Organicé el sitio por servicios e industrias y repetí el llamado a cotizar, porque el objetivo era generar contactos. El blog va ordenado por etapa de compra, y Perú tiene texto propio para no competir con Chile.',
        en: 'I organized the site by services and industries and repeated the call to request a quote, because the goal was to generate leads. The blog is ordered by buying stage, and Peru has its own copy so it does not compete with Chile.',
      },
    },
  },
  {
    slug: 'aldea-nativa',
    image: '/work/aldea-nativa.webp',
    client: 'Aldea Nativa',
    country: 'Chile',
    kind: 'maintenance',
    title: {
      es: 'Una tienda de productos naturales, fácil de recorrer',
      en: 'A natural foods store, easy to browse',
    },
    description: {
      es: 'Carga y actualización de productos, ajustes de diseño y mejoras de SEO en la tienda, con reportes periódicos.',
      en: 'Product updates, design tweaks and SEO improvements across the store, with regular reporting.',
    },
    tags: [
      { es: 'E-commerce', en: 'E-commerce' },
      { es: 'Shopify', en: 'Shopify' },
    ],
    href: 'https://aldeanativa.cl/',
    detail: {
      context: {
        es: 'Tienda en Shopify de productos naturales con un catálogo amplio (caldos, superalimentos, suplementos, cuidado personal) y opciones según el tipo de dieta. Necesitaba mantenimiento constante más que un rediseño puntual.',
        en: 'A Shopify store for natural products with a broad catalog (broths, superfoods, supplements, personal care) and options by type of diet. It needed constant maintenance more than a one-off redesign.',
      },
      role: {
        es: 'Cargo y actualizo productos, hago ajustes de diseño en el tema y trabajo el SEO. También preparo reportes periódicos de Search Console escritos para que el cliente los entienda.',
        en: 'I add and update products, make design tweaks to the theme and work on SEO. I also prepare regular Search Console reports written so the client can understand them.',
      },
      decisions: {
        es: 'En la home se navega por tipo de dieta, para que cada persona encuentre lo suyo rápido. Hay banners por categoría para destacar líneas de producto. Los reportes van en lenguaje simple, sin jerga técnica.',
        en: 'On the home page you browse by type of diet, so everyone finds what suits them quickly. There are category banners to highlight product lines. The reports use plain language, with no technical jargon.',
      },
    },
  },
  {
    slug: 'auto360',
    image: '/work/auto360.webp',
    client: 'Auto360',
    country: 'Chile',
    kind: 'maintenance',
    title: {
      es: 'Autos usados, publicados y fáciles de encontrar',
      en: 'Used cars, listed and easy to find',
    },
    description: {
      es: 'Actualización de contenidos, ajustes de diseño y nuevas secciones en WordPress, a medida que el negocio lo necesita.',
      en: 'Content updates, design tweaks and new WordPress sections, as the business needs them.',
    },
    tags: [
      { es: 'Automotriz', en: 'Automotive' },
      { es: 'WordPress', en: 'WordPress' },
    ],
    href: 'https://www.auto360.cl/',
    detail: {
      context: {
        es: 'Plataforma chilena de compra y venta de autos usados. El sitio tiene que ir cambiando al ritmo del negocio: publicaciones nuevas, secciones nuevas y servicios como el taller.',
        en: 'A Chilean platform for buying and selling used cars. The site has to change at the pace of the business: new listings, new sections and services such as the workshop.',
      },
      role: {
        es: 'Mantenimiento en WordPress: actualizo contenidos, ajusto el diseño y sumo secciones nuevas cuando el negocio las necesita.',
        en: 'WordPress maintenance: I update content, adjust the design and add new sections when the business needs them.',
      },
      decisions: {
        es: 'El hero tiene dos acciones bien separadas, comprar o vender, y los autos publicados hace poco se ven enseguida. Cada sección nueva respeta el sistema visual que ya existía, para que el sitio crezca sin perder coherencia.',
        en: 'The hero has two clearly separate actions, buy or sell, and recently listed cars are visible right away. Each new section follows the existing visual system, so the site grows without losing consistency.',
      },
    },
  },
];
