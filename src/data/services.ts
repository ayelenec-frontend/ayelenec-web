// Paginas de servicios (bilingue). Los textos admiten HTML simple (links).
import type { Lang } from '../i18n';

export interface Service {
  title: string;
  description: string;
  h1: [string, string]; // [texto, final resaltado]
  intro: string[];
  when?: { title: string; items: string[] };
  offer?: { title: string; items: string[] };
  compare?: { title: string; paragraphs: string[] };
  processTitle: string;
  steps: [string, string][];
  deliverables: { title: string; items: string[]; note?: string };
  casesTitle: string;
  cases: [string, string][];
  casesLink: string;
  faqTitle: string;
  faq: [string, string][];
  cta: { title: string; text: string; button: string };
}

export const serviceSlugs = ['diseno-ux-ui', 'diseno-web-wordpress-shopify'] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export const services: Record<ServiceSlug, Record<Lang, Service>> = {
  'diseno-ux-ui': {
    es: {
      title: 'Diseño UX/UI para sitios y productos digitales · Ayelen Caceres',
      description: 'Investigación, arquitectura de información, wireframes y prototipos en Figma. Interfaces claras, pensadas para las personas que las usan.',
      h1: ['Diseño UX/UI para que tu producto', 'se entienda'],
      intro: [
        'Una interfaz clara no se nota: la persona llega, encuentra lo que busca y hace lo que vino a hacer. Cuando eso no pasa, aparecen las consultas repetidas, los formularios a medio completar y las ventas que se caen en el último paso. Mi trabajo es diseñar ese recorrido antes de que se construya, para que las decisiones se tomen sobre algo que ya se puede ver y probar.',
        'Soy diseñadora UX/UI y web. Vivo en Resistencia, Chaco, y trabajo de forma remota con personas y equipos de Argentina, Chile y España, en español y en inglés.',
      ],
      when: {
        title: 'Cuándo conviene',
        items: [
          'Tenés una idea de producto y necesitás darle forma antes de invertir en desarrollo.',
          'Tu sitio o tu app creció por partes y hoy cuesta encontrar las cosas.',
          'Vas a rediseñar y querés partir de lo que necesita la gente, no solo de lo que se ve lindo.',
          'Tu equipo de desarrollo necesita pantallas definidas para avanzar sin adivinar.',
        ],
      },
      processTitle: 'Cómo trabajo',
      steps: [
        ['Entender', 'Escucho al negocio y a las personas, y defino el problema antes que la solución. Conversamos sobre qué querés lograr, quién usa el producto y qué está fallando hoy. Si ya hay un sitio en línea, reviso lo que dicen los datos: por dónde llega la gente, qué busca y dónde se va.'],
        ['Ordenar', 'Armo la arquitectura de información, los flujos y los wireframes. Es la etapa en la que se decide qué va primero, cómo se agrupa el contenido y cuántos pasos lleva cada tarea. La estructura se valida antes del color, porque mover un bloque acá cuesta mucho menos que hacerlo con todo diseñado.'],
        ['Diseñar', 'Con la estructura aprobada, paso a la interfaz: sistema visual, componentes, estados y prototipo navegable en Figma. Cada decisión tiene una razón, y la explico para que puedas opinar con criterio. También diseño pensando en celulares y en accesibilidad: contraste, tamaños cómodos para tocar, etiquetas claras y orden de lectura.'],
        ['Construir y medir', 'Puedo desarrollar el sitio o acompañar a quien lo implemente. Después reviso cómo se usa y propongo ajustes: un producto digital se mejora con el tiempo.'],
      ],
      deliverables: {
        title: 'Qué te llevás',
        items: [
          'Un resumen del problema, los objetivos y las personas a las que apunta.',
          'La arquitectura de información y los flujos principales.',
          'Wireframes de las pantallas clave.',
          'El diseño final en Figma, para escritorio y celular.',
          'Un prototipo navegable para probar antes de construir.',
          'Los componentes, colores y tipografías ordenados, para que el producto crezca sin perder coherencia.',
        ],
        note: 'El alcance se ajusta a cada proyecto. A veces alcanza con revisar un flujo puntual, y otras veces hace falta diseñar todo desde cero.',
      },
      casesTitle: 'Casos relacionados',
      cases: [
        ['Hotel Termas Chillán (Chile)', 'Un hotel de montaña que ofrece cosas muy distintas según la temporada. El desafío era mostrar ski, termas y naturaleza y llevar a la reserva sin que la persona se pierda. Usé fotos grandes para mostrar primero la montaña, dejé el buscador de reservas visible desde el inicio y sumé el clima en un botón flotante.'],
        ['YoProfe (Chile)', 'Una plataforma que conecta docentes con colegios, con un modelo que muchos no conocían. Ordené el contenido como un recorrido: qué es, cómo funciona, beneficios, testimonios y pasos para registrarse.'],
        ['La Butiq (Chile)', 'Una tienda de vinos y licores con un catálogo grande. Como muchos clientes llegan sabiendo qué botella quieren, el buscador pasó a ser protagonista.'],
      ],
      casesLink: 'Ver todos los proyectos web',
      faqTitle: 'Preguntas frecuentes',
      faq: [
        ['¿Necesito tener los textos listos?', 'No. Podemos ordenarlos juntos. En el sitio de BCD Travel España, por ejemplo, también recorté y reescribí textos para que fueran más directos.'],
        ['¿Trabajás con equipos que ya tienen desarrolladores?', 'Sí. Entrego el diseño en Figma y acompaño la implementación para resolver dudas.'],
        ['¿Se puede rediseñar solo una parte?', 'Sí. Muchas veces conviene empezar por la página o el flujo que más problemas trae.'],
      ],
      cta: { title: '¿Tenés un proyecto en mente?', text: 'Contame qué querés construir o qué no está funcionando. Respondo en menos de 48 horas.', button: 'Escribime' },
    },
    en: {
      title: 'UX/UI design for websites and digital products · Ayelen Caceres',
      description: 'Research, information architecture, wireframes and prototypes in Figma. Clear interfaces, designed for the people who use them.',
      h1: ['UX/UI design so your product', 'makes sense'],
      intro: [
        'A clear interface goes unnoticed: people arrive, find what they are looking for and do what they came to do. When that does not happen, you get the same questions again and again, half-filled forms and sales lost at the last step. My job is to design that journey before it is built, so decisions are made on something you can already see and try.',
        'I am a UX/UI and web designer. I live in Resistencia, Chaco, and work remotely with people and teams in Argentina, Chile and Spain, in Spanish and English.',
      ],
      when: {
        title: 'When it helps',
        items: [
          'You have a product idea and need to shape it before investing in development.',
          'Your site or app grew piece by piece and things are now hard to find.',
          'You are about to redesign and want to start from what people need, not only from what looks nice.',
          'Your development team needs defined screens so they can move forward without guessing.',
        ],
      },
      processTitle: 'How I work',
      steps: [
        ['Understand', 'I listen to the business and the people, and define the problem before the solution. We talk about what you want to achieve, who uses the product and what is failing today. If there is already a live site, I look at what the data says: how people arrive, what they search for and where they leave.'],
        ['Organise', 'I build the information architecture, flows and wireframes. This is where we decide what comes first, how content is grouped and how many steps each task takes. Structure is validated before colour, because moving a block here costs far less than doing it once everything is designed.'],
        ['Design', 'With the structure approved, I move on to the interface: visual system, components, states and a clickable prototype in Figma. Every decision has a reason, and I explain it so you can weigh in. I also design for phones and accessibility: contrast, comfortable tap targets, clear labels and reading order.'],
        ['Build and measure', 'I can build the site or support whoever implements it. Then I look at how it is used and suggest adjustments: a digital product improves over time.'],
      ],
      deliverables: {
        title: 'What you get',
        items: [
          'A summary of the problem, the goals and the people it is for.',
          'The information architecture and main flows.',
          'Wireframes of the key screens.',
          'The final design in Figma, for desktop and mobile.',
          'A clickable prototype to test before building.',
          'Organised components, colours and typography, so the product can grow without losing consistency.',
        ],
        note: 'The scope is adjusted to each project. Sometimes reviewing a single flow is enough, and other times everything needs to be designed from scratch.',
      },
      casesTitle: 'Related work',
      cases: [
        ['Hotel Termas Chillán (Chile)', 'A mountain hotel that offers very different things each season. The challenge was to show skiing, hot springs and nature and lead to booking without the visitor getting lost. I used large photos to show the mountain first, kept the booking search visible from the start and added the weather in a floating button.'],
        ['YoProfe (Chile)', 'A platform that connects teachers with schools, with a model many did not know. I arranged the content as a journey: what it is, how it works, benefits, testimonials and sign-up steps.'],
        ['La Butiq (Chile)', 'A wine and spirits store with a large catalogue. Since many customers arrive knowing which bottle they want, search took centre stage.'],
      ],
      casesLink: 'See all web projects',
      faqTitle: 'Frequently asked questions',
      faq: [
        ['Do I need to have the copy ready?', 'No. We can organise it together. On the BCD Travel Spain site, for example, I also trimmed and rewrote copy to make it more direct.'],
        ['Do you work with teams that already have developers?', 'Yes. I deliver the design in Figma and support the implementation to answer questions.'],
        ['Can you redesign just one part?', 'Yes. It often makes sense to start with the page or flow that causes the most trouble.'],
      ],
      cta: { title: 'Got a project in mind?', text: 'Tell me what you want to build or what is not working. I reply within 48 hours.', button: 'Get in touch' },
    },
  },
  'diseno-web-wordpress-shopify': {
    es: {
      title: 'Diseño web en WordPress y Shopify · Ayelen Caceres',
      description: 'Sitios institucionales y tiendas en línea en WordPress, WooCommerce y Shopify: diseño, rediseño y mejora continua.',
      h1: ['Diseño web en', 'WordPress y Shopify'],
      intro: [
        'Tu sitio es, muchas veces, el primer contacto con tu negocio. Tiene que cargar rápido, explicar qué ofrecés y dejar claro el siguiente paso: reservar, comprar, pedir un presupuesto o escribirte. Diseño y desarrollo sitios institucionales y tiendas en línea, y también me ocupo de que sigan funcionando y mejorando después de publicados.',
      ],
      offer: {
        title: 'Qué puedo hacer',
        items: [
          '<strong>Sitios institucionales</strong> en WordPress, con Elementor y piezas a medida cuando hacen falta.',
          '<strong>Tiendas en línea</strong> en WooCommerce o Shopify.',
          '<strong>Rediseños</strong> de sitios que quedaron viejos, lentos o difíciles de recorrer.',
          '<strong>Mejora continua:</strong> carga de productos, actualizaciones de contenido, secciones nuevas y ajustes de diseño.',
          '<strong>SEO y reportes:</strong> mejoras en el sitio y reportes de Search Console escritos para que se entiendan.',
        ],
      },
      compare: {
        title: 'WordPress o Shopify',
        paragraphs: [
          '<strong>WordPress</strong> sirve muy bien para sitios institucionales, blogs y sitios con mucho contenido o necesidades particulares. Con WooCommerce también puede ser una tienda.',
          '<strong>Shopify</strong> está pensado para vender en línea. La plataforma se encarga de la parte técnica y se administra con facilidad, a cambio de una cuota mensual y de menos libertad en algunos detalles.',
          'No hay una opción mejor para todo. Depende de qué vendés, quién va a administrar el sitio y qué presupuesto de mantenimiento tenés. Lo vemos antes de empezar.',
        ],
      },
      processTitle: 'Cómo trabajo',
      steps: [
        ['Entender', 'Defino con vos el objetivo del sitio y para quién es. Si ya existe, reviso qué páginas funcionan, qué buscan las personas y qué problemas técnicos hay, para no perder en el rediseño lo que ya está andando bien.'],
        ['Ordenar', 'Armo el mapa del sitio, la navegación y los wireframes. Decidimos qué contenido queda, cuál se reescribe y cuál se va.'],
        ['Diseñar', 'Diseño la interfaz en Figma, para escritorio y celular, y la revisamos antes de construir.'],
        ['Construir y medir', 'Desarrollo el sitio, pruebo en distintos tamaños de pantalla y publico. Después mido el resultado y ajusto.'],
      ],
      deliverables: {
        title: 'Qué te llevás',
        items: [
          'El sitio publicado y adaptado a celulares.',
          'Un diseño coherente, que puede crecer con secciones nuevas.',
          'La base de SEO: títulos, descripciones, encabezados, textos alternativos y sitemap.',
          'Formularios o proceso de compra probados.',
          'Indicaciones para que puedas actualizar el contenido.',
        ],
      },
      casesTitle: 'Casos relacionados',
      cases: [
        ['TW Logística (Chile y Perú)', 'Un operador logístico con casi 30 años que casi no aparecía en búsquedas generales. Hice el rediseño en WordPress y la estrategia SEO y de contenidos para los dos países, con texto propio para Perú.'],
        ['La Butiq (Chile)', 'Además del rediseño en WooCommerce, la tienda se caía con Error 524. Encontré la causa en unos bots de un plugin que saturaban el servidor, mejoré la relevancia del buscador y acompañé la migración de hosting.'],
        ['BCD Travel (España)', 'Participé en la implementación del sitio en WordPress: llevé a Elementor el diseño que ya estaba hecho en Figma y ajusté los textos.'],
        ['Aldea Nativa (Chile)', 'Una tienda Shopify de productos naturales. Cargo y actualizo productos, hago ajustes de diseño, trabajo el SEO y preparo reportes periódicos.'],
        ['Auto360 (Chile)', 'Mantenimiento en WordPress de una plataforma de autos usados: contenidos, diseño y secciones nuevas a medida que el negocio las necesita.'],
      ],
      casesLink: 'Ver todos los proyectos web',
      faqTitle: 'Preguntas frecuentes',
      faq: [
        ['¿Cuánto cuesta un rediseño?', 'Depende del tamaño del sitio, las funciones y el estado del contenido. Lo explico en detalle en <a href="/blog/cuanto-cuesta-redisenar-sitio-web-argentina/">cuánto cuesta rediseñar un sitio web en Argentina</a>.'],
        ['¿Voy a perder posiciones en Google al rediseñar?', 'Es un riesgo real si cambian las direcciones o se borra contenido. Por eso reviso antes qué páginas reciben visitas y redirijo las que cambien.'],
        ['¿Te ocupás del sitio después de publicarlo?', 'Sí, si lo necesitás. Varios de los proyectos de arriba son de mantenimiento continuo.'],
      ],
      cta: { title: '¿Necesitás un sitio nuevo o mejorar el que tenés?', text: 'Contame sobre tu negocio y te respondo en menos de 48 horas.', button: 'Escribime' },
    },
    en: {
      title: 'WordPress and Shopify web design · Ayelen Caceres',
      description: 'Company websites and online stores in WordPress, WooCommerce and Shopify: design, redesign and ongoing improvement.',
      h1: ['Web design in', 'WordPress and Shopify'],
      intro: [
        'Your website is often the first contact with your business. It needs to load fast, explain what you offer and make the next step clear: book, buy, ask for a quote or get in touch. I design and build company websites and online stores, and I also make sure they keep working and improving after launch.',
      ],
      offer: {
        title: 'What I can do',
        items: [
          '<strong>Company websites</strong> in WordPress, with Elementor and custom pieces when needed.',
          '<strong>Online stores</strong> in WooCommerce or Shopify.',
          '<strong>Redesigns</strong> of sites that have become dated, slow or hard to browse.',
          '<strong>Ongoing improvement:</strong> product uploads, content updates, new sections and design tweaks.',
          '<strong>SEO and reports:</strong> improvements on the site and Search Console reports written to be understood.',
        ],
      },
      compare: {
        title: 'WordPress or Shopify',
        paragraphs: [
          '<strong>WordPress</strong> works very well for company websites, blogs and sites with lots of content or specific needs. With WooCommerce it can also be a store.',
          '<strong>Shopify</strong> is built for selling online. The platform takes care of the technical side and is easy to manage, in exchange for a monthly fee and less freedom in some details.',
          'Neither is better at everything. It depends on what you sell, who will manage the site and what maintenance budget you have. We look at it before starting.',
        ],
      },
      processTitle: 'How I work',
      steps: [
        ['Understand', 'We define the goal of the site and who it is for. If it already exists, I check which pages work, what people search for and what technical problems there are, so the redesign does not lose what is already doing well.'],
        ['Organise', 'I build the site map, navigation and wireframes. We decide which content stays, which is rewritten and which goes.'],
        ['Design', 'I design the interface in Figma, for desktop and mobile, and we review it before building.'],
        ['Build and measure', 'I build the site, test it on different screen sizes and publish it. Then I measure the result and adjust.'],
      ],
      deliverables: {
        title: 'What you get',
        items: [
          'The site published and adapted to phones.',
          'A consistent design that can grow with new sections.',
          'SEO basics: titles, descriptions, headings, alt text and sitemap.',
          'Tested forms or checkout.',
          'Guidance so you can update the content.',
        ],
      },
      casesTitle: 'Related work',
      cases: [
        ['TW Logística (Chile and Peru)', 'A logistics operator with almost 30 years that barely showed up in general searches. I did the WordPress redesign and the SEO and content strategy for both countries, with its own copy for Peru.'],
        ['La Butiq (Chile)', 'Besides the WooCommerce redesign, the store kept going down with Error 524. I traced it to bots from a plugin that were overloading the server, improved search relevance and supported the hosting migration.'],
        ['BCD Travel (Spain)', 'I took part in building the site in WordPress: I brought the existing Figma design into Elementor and adjusted the copy.'],
        ['Aldea Nativa (Chile)', 'A Shopify store for natural products. I upload and update products, make design tweaks, work on SEO and prepare regular reports.'],
        ['Auto360 (Chile)', 'WordPress maintenance for a used car platform: content, design and new sections as the business needs them.'],
      ],
      casesLink: 'See all web projects',
      faqTitle: 'Frequently asked questions',
      faq: [
        ['How much does a redesign cost?', 'It depends on the size of the site, its features and the state of the content. I explain it in detail in <a href="/blog/cuanto-cuesta-redisenar-sitio-web-argentina/">how much it costs to redesign a website in Argentina</a> (in Spanish).'],
        ['Will I lose Google rankings with a redesign?', 'It is a real risk if addresses change or content is removed. That is why I first check which pages get visits and redirect the ones that change.'],
        ['Do you look after the site after launch?', 'Yes, if you need it. Several of the projects above are ongoing maintenance.'],
      ],
      cta: { title: 'Need a new site or want to improve yours?', text: 'Tell me about your business and I will reply within 48 hours.', button: 'Get in touch' },
    },
  },
};
