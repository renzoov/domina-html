export interface GlossaryEntry {
  term: string;
  letter: string;
  tag?: string;
  definition: string;
  example?: string;
  relatedHref?: string;
}

export const GLOSSARY: GlossaryEntry[] = [
  {
    term: "Accesibilidad (a11y)",
    letter: "A",
    definition: "Práctica de construir documentos HTML comprensibles y operables con teclado, lectores de pantalla y tecnologías de asistencia.",
    relatedHref: "/accesibilidad-desde-html/el-arbol-de-accesibilidad"
  },
  {
    term: "Árbol DOM",
    letter: "A",
    definition: "Representación jerárquica en memoria que el navegador construye al leer tu archivo HTML, formada por nodos padres, hijos y hermanos.",
    relatedHref: "/anatomia-y-fundamentos/el-arbol-dom"
  },
  {
    term: "aria-current",
    letter: "A",
    tag: "aria-current=\"page\"",
    definition: "Atributo ARIA que marca el elemento actual dentro de un conjunto, como el enlace de la página en la que estás dentro de un menú o de unas migas de pan.",
    relatedHref: "/enlaces-y-navegacion/menus-migas-y-fragmentos"
  },
  {
    term: "aria-invalid",
    letter: "A",
    tag: "aria-invalid=\"true\"",
    definition: "Atributo ARIA que anuncia que el valor de un campo es incorrecto. Se añade solo cuando hay un error real, junto a un mensaje enlazado con aria-describedby.",
    relatedHref: "/formularios-modernos/validacion-nativa-sin-js"
  },
  {
    term: "Atributo global",
    letter: "A",
    definition: "Atributo que puede colocarse en casi cualquier etiqueta HTML (como id, class, lang, dir, hidden, inert o data-*).",
    relatedHref: "/anatomia-y-fundamentos/atributos-globales-esenciales"
  },
  {
    term: "Baseline",
    letter: "B",
    definition: "Iniciativa del W3C WebDX que indica qué funciones de HTML, CSS y la plataforma web ya funcionan de forma interoperable en los principales navegadores.",
    relatedHref: "/antes-de-empezar/documentacion-y-validacion"
  },
  {
    term: "closedby",
    letter: "C",
    tag: "closedby=\"any\"",
    definition: "Atributo moderno del elemento <dialog> que define cómo puede cerrarse una modal (clic fuera, tecla Esc o solo por código).",
    relatedHref: "/html-interactivo-declarativo/dialog-nativo-y-closedby"
  },
  {
    term: "command / commandfor",
    letter: "C",
    tag: "<button commandfor=\"...\">",
    definition: "Atributos declarativos de la API Invoker Commands (Baseline 2025) para que un botón controle un <dialog> o popover sin JavaScript.",
    relatedHref: "/html-interactivo-declarativo/invoker-commands"
  },
  {
    term: "<!DOCTYPE html>",
    letter: "D",
    tag: "<!DOCTYPE html>",
    definition: "Declaración obligatoria en la primera línea del documento que activa el modo estándar moderno del navegador.",
    relatedHref: "/anatomia-y-fundamentos/esqueleto-minimo-html5"
  },
  {
    term: "<details> y <summary>",
    letter: "D",
    tag: "<details name=\"...\">",
    definition: "Control desplegable nativo. Si varios <details> comparten el mismo atributo name, forman un acordeón exclusivo sin JS.",
    relatedHref: "/html-interactivo-declarativo/details-summary-y-name"
  },
  {
    term: "<dialog>",
    letter: "D",
    tag: "<dialog>",
    definition: "Elemento nativo para cuadros de diálogo o modales que gestiona foco, tecla Esc y capa superior (top layer).",
    relatedHref: "/html-interactivo-declarativo/dialog-nativo-y-closedby"
  },
  {
    term: "Element / Etiqueta vacía (void)",
    letter: "E",
    definition: "Elemento HTML que no puede tener contenido ni etiqueta de cierre, como <img>, <input>, <meta>, <link>, <br> o <hr>.",
    relatedHref: "/anatomia-y-fundamentos/etiquetas-atributos-anidamiento"
  },
  {
    term: "Elemento personalizado (custom element)",
    letter: "E",
    definition: "Etiqueta propia como <tarjeta-perfil>. Su nombre empieza por minúscula y lleva al menos un guion para no chocar nunca con etiquetas estándar.",
    relatedHref: "/embebidos-y-puente-css-js/template-slot-y-declarative-shadow-dom"
  },
  {
    term: "fetchpriority",
    letter: "F",
    tag: "fetchpriority=\"high\"",
    definition: "Atributo de sugerencia de prioridad de descarga para <img>, <link> o <script> que ayuda a acelerar el contenido principal.",
    relatedHref: "/imagenes-multimedia-graficos/rendimiento-loading-fetchpriority"
  },
  {
    term: "Fragmento de texto",
    letter: "F",
    tag: "#:~:text=",
    definition: "Parte de la URL (#:~:text=) que desplaza la página hasta una frase concreta y la resalta, sin necesidad de id.",
    relatedHref: "/enlaces-y-navegacion/menus-migas-y-fragmentos"
  },
  {
    term: "<hgroup>",
    letter: "H",
    tag: "<hgroup>",
    definition: "Agrupa un único encabezado (<h1>–<h6>) con párrafos secundarios asociados, como un subtítulo o tagline.",
    relatedHref: "/texto-y-jerarquia/encabezados-y-hgroup"
  },
  {
    term: "hidden=\"until-found\"",
    letter: "H",
    tag: "hidden=\"until-found\"",
    definition: "Oculta visualmente un bloque pero permite que la búsqueda en página del navegador (Ctrl+F) lo encuentre y lo abra automáticamente.",
    relatedHref: "/html-interactivo-declarativo/inert-y-hidden-until-found"
  },
  {
    term: "hreflang",
    letter: "H",
    tag: "<link rel=\"alternate\" hreflang=\"...\">",
    definition: "Valor de <link rel=\"alternate\"> que indica a los buscadores qué versión de una página corresponde a cada idioma o región (es-ES, es-MX, x-default).",
    relatedHref: "/metadatos-y-seo/metadatos-para-buscadores"
  },
  {
    term: "inert",
    letter: "I",
    tag: "inert",
    definition: "Atributo global booleano que desactiva interacción, foco por teclado y lectura en tecnologías de asistencia para todo un bloque.",
    relatedHref: "/html-interactivo-declarativo/inert-y-hidden-until-found"
  },
  {
    term: "inputmode / enterkeyhint",
    letter: "I",
    tag: "inputmode=\"numeric\"",
    definition: "Atributos HTML para elegir qué teclado virtual móvil aparece y qué etiqueta muestra la tecla Intro.",
    relatedHref: "/formularios-modernos/teclados-moviles-inputmode-enterkeyhint"
  },
  {
    term: "Landmark",
    letter: "L",
    definition: "Región estructural principal (<header>, <nav>, <main>, <aside>, <footer>, <search>) que permite a lectores de pantalla saltar rápido por la página.",
    relatedHref: "/semantica-estructural/landmarks-principales"
  },
  {
    term: "<main>",
    letter: "M",
    tag: "<main>",
    definition: "Contiene el contenido dominante y único del documento; no debe repetirse lo que pertenece a cabecera o pie global.",
    relatedHref: "/semantica-estructural/landmarks-principales"
  },
  {
    term: "Migas de pan (breadcrumbs)",
    letter: "M",
    definition: "Navegación secundaria que muestra la ruta desde la portada hasta la página actual. Se marca con <nav aria-label>, una <ol> y aria-current=\"page\" en el último nivel.",
    relatedHref: "/enlaces-y-navegacion/menus-migas-y-fragmentos"
  },
  {
    term: "popover",
    letter: "P",
    tag: "popover=\"auto\"",
    definition: "Atributo global que convierte cualquier elemento en un flotante en la capa superior controlada por botones con popovertarget.",
    relatedHref: "/html-interactivo-declarativo/popover-y-popovertarget"
  },
  {
    term: "<picture>",
    letter: "P",
    tag: "<picture>",
    definition: "Contenedor para ofrecer distintas fuentes (<source>) de imagen según formato moderno (AVIF/WebP) o tamaño de pantalla.",
    relatedHref: "/imagenes-multimedia-graficos/picture-y-formatos-modernos"
  },
  {
    term: "<search>",
    letter: "S",
    tag: "<search>",
    definition: "Landmark semántico moderno para envolver formularios de búsqueda o filtrado dentro del sitio o de una sección.",
    relatedHref: "/semantica-estructural/elemento-search-y-maquetacion"
  },
  {
    term: "Shadow DOM declarativo",
    letter: "S",
    tag: "<template shadowrootmode=\"open\">",
    definition: "Permite definir árboles Shadow DOM encapsulados directamente en el HTML inicial sin esperar a JavaScript.",
    relatedHref: "/embebidos-y-puente-css-js/template-slot-y-declarative-shadow-dom"
  },
  {
    term: "Skip link",
    letter: "S",
    definition: "Enlace al inicio del documento (por ejemplo href=\"#contenido\") para que usuarios de teclado salten directo al contenido principal.",
    relatedHref: "/enlaces-y-navegacion/enlaces-especiales-y-skip-links"
  },
  {
    term: "Subresource Integrity (SRI)",
    letter: "S",
    tag: "integrity=\"sha384-...\"",
    definition: "Atributo integrity de <script> o <link> con el hash esperado del archivo: si un CDN lo modifica, el navegador se niega a usarlo.",
    relatedHref: "/embebidos-y-puente-css-js/conectar-js-con-html"
  },
  {
    term: "translate",
    letter: "T",
    tag: "translate=\"no\"",
    definition: "Atributo global que, con el valor no, pide a los traductores automáticos que no traduzcan un fragmento, como un nombre de marca o un comando.",
    relatedHref: "/anatomia-y-fundamentos/atributos-globales-esenciales"
  },
  {
    term: "WHATWG",
    letter: "W",
    definition: "Grupo de trabajo que mantiene el HTML Living Standard, la especificación viva y continua que implementan los navegadores.",
    relatedHref: "/antes-de-empezar/que-es-html-hoy"
  }
];
