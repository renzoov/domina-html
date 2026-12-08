export interface TopicMeta {
  slug: string;
  sectionSlug: string;
  title: string;
  summary: string;
  minutes: number;
  exercises: number;
  published: boolean;
  hasVisor?: boolean;
  isChallenge?: boolean;
  badge?: "Baseline 2025" | "HTML Living" | "A11y";
}

export interface SectionMeta {
  number: number;
  slug: string;
  title: string;
  description: string;
  topics: TopicMeta[];
}

export const SECTIONS: SectionMeta[] = [
  {
    number: 0,
    slug: "antes-de-empezar",
    title: "Antes de empezar",
    description: "Qué es HTML hoy, cómo lee el navegador tu código, tu primer documento y cómo validar marcado.",
    topics: [
      {
        slug: "que-es-html-hoy",
        sectionSlug: "antes-de-empezar",
        title: "Qué es HTML hoy y cómo lo interpreta el navegador",
        summary: "De documento académico a estándar vivo (WHATWG): cómo el navegador convierte texto plano en estructura.",
        minutes: 7,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "HTML Living"
      },
      {
        slug: "tu-entorno-y-herramientas",
        sectionSlug: "antes-de-empezar",
        title: "Tu entorno y herramientas",
        summary: "Editor, navegador moderno y cómo usar el panel Elements y Accessibility Tree de DevTools.",
        minutes: 6,
        exercises: 4,
        published: true
      },
      {
        slug: "tu-primer-documento-html",
        sectionSlug: "antes-de-empezar",
        title: "Tu primer documento HTML",
        summary: "Crea tu primer archivo .html desde cero, ábrelo en el navegador y comprueba cómo cobra forma.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "documentacion-y-validacion",
        sectionSlug: "antes-de-empezar",
        title: "Cómo leer documentación y validar código",
        summary: "MDN, WHATWG, Baseline y el validador oficial W3C para detectar errores reales antes de publicar.",
        minutes: 7,
        exercises: 4,
        published: true
      }
    ]
  },
  {
    number: 1,
    slug: "anatomia-y-fundamentos",
    title: "Anatomía y fundamentos del documento",
    description: "Etiquetas, atributos, el esqueleto mínimo HTML5, atributos globales y el árbol DOM.",
    topics: [
      {
        slug: "etiquetas-atributos-anidamiento",
        sectionSlug: "anatomia-y-fundamentos",
        title: "Etiquetas, atributos y reglas de anidamiento",
        summary: "Apertura, cierre, elementos vacíos (void elements) y por qué el orden de cierre importa.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "esqueleto-minimo-html5",
        sectionSlug: "anatomia-y-fundamentos",
        title: "El esqueleto mínimo: <!DOCTYPE html>, <html>, <head> y <body>",
        summary: "Para qué sirve cada pieza obligatoria del documento y qué pasa si falta el doctype.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "atributos-globales-esenciales",
        sectionSlug: "anatomia-y-fundamentos",
        title: "Atributos globales esenciales",
        summary: "id, class, title, lang, dir, hidden y data-*: atributos que cualquier etiqueta entiende.",
        minutes: 10,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "espacios-comentarios-entidades",
        sectionSlug: "anatomia-y-fundamentos",
        title: "Espacios en blanco, comentarios y entidades HTML",
        summary: "Por qué HTML colapsa saltos de línea, cómo documentar con <!-- --> y escribir <, > o &.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "el-arbol-dom",
        sectionSlug: "anatomia-y-fundamentos",
        title: "El árbol DOM: de texto plano a jerarquía viva",
        summary: "Padres, hijos y hermanos: cómo representa el navegador cada nodo de tu archivo HTML.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "anatomia-y-fundamentos",
        title: "Reto de marcado",
        summary: "Cierre integrador de la sección: repara anidamientos rotos, atributos globales y estructura base.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 2,
    slug: "metadatos-y-seo",
    title: "Metadatos, <head> y SEO técnico",
    description: "Codificación, viewport, SEO técnico, tarjetas sociales, íconos, precarga y JSON-LD.",
    topics: [
      {
        slug: "charset-viewport-y-title",
        sectionSlug: "metadatos-y-seo",
        title: "Codificación (charset), viewport y <title>",
        summary: "La tríada indispensable al inicio del <head> para caracteres, móviles y pestañas.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "metadatos-para-buscadores",
        sectionSlug: "metadatos-y-seo",
        title: "Metadatos para buscadores (description, robots, canonical)",
        summary: "Cómo indicar descripción, indexación y URL canónica sin trucos obsoletos.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "open-graph-y-redes",
        sectionSlug: "metadatos-y-seo",
        title: "Vista previa en redes sociales (Open Graph y tarjetas)",
        summary: "Controla título, imagen y descripción al compartir tu enlace en mensajería y redes.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "iconos-y-manifest",
        sectionSlug: "metadatos-y-seo",
        title: "Íconos modernos (favicon), color de tema y Manifest",
        summary: "Favicon en SVG, theme-color y manifest.webmanifest para escritorio y móvil.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "recursos-en-head",
        sectionSlug: "metadatos-y-seo",
        title: "Recursos desde <head>: <link>, <base>, preconnect y preload",
        summary: "Relaciones de recursos y pistas al navegador para acelerar fuentes e imágenes críticas.",
        minutes: 9,
        exercises: 4,
        published: true
      },
      {
        slug: "datos-estructurados-json-ld",
        sectionSlug: "metadatos-y-seo",
        title: "Datos estructurados modernos: JSON-LD frente a Microdata",
        summary: "Cómo describir artículos, cursos o recetas para buscadores con Schema.org.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "metadatos-y-seo",
        title: "Reto de marcado",
        summary: "Audita y completa un <head> real listo para producción, móvil y buscadores.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 3,
    slug: "texto-y-jerarquia",
    title: "Texto, significado y jerarquía",
    description: "Encabezados <h1>–<h6>, énfasis semántico, citas, texto técnico, fechas y anotaciones.",
    topics: [
      {
        slug: "encabezados-y-hgroup",
        sectionSlug: "texto-y-jerarquia",
        title: "Encabezados <h1>–<h6>, jerarquía real y <hgroup>",
        summary: "Por qué los saltos de nivel rompen la lectura y el fin del mito del outline automático.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "parrafos-saltos-separadores",
        sectionSlug: "texto-y-jerarquia",
        title: "Párrafos, saltos y separadores (<p>, <br>, <wbr>, <hr>)",
        summary: "Diferencia entre cambio de tema (<hr>), salto forzado (<br>) y corte sugerido (<wbr>).",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "enfasis-e-importancia",
        sectionSlug: "texto-y-jerarquia",
        title: "Énfasis e importancia (<em> vs <i>, <strong> vs <b>, <mark>)",
        summary: "Semántica real frente a apariencia tipográfica en texto corrido.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "citas-y-abreviaturas",
        sectionSlug: "texto-y-jerarquia",
        title: "Citas y definiciones (<blockquote>, <q>, <cite>, <abbr>, <dfn>)",
        summary: "Atribuir fuentes, citas en bloque o en línea y definir términos técnicos.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "texto-tecnico-y-fechas",
        sectionSlug: "texto-y-jerarquia",
        title: "Texto técnico, fechas y datos (<code>, <pre>, <kbd>, <time>, <data>)",
        summary: "Marcar atajos de teclado, salidas de consola y fechas legibles por máquinas.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "ediciones-y-anotaciones",
        sectionSlug: "texto-y-jerarquia",
        title: "Ediciones, dirección y anotaciones (<ins>, <del>, <bdi>, <ruby>, <sub>)",
        summary: "Cambios en documentos, texto bidireccional, anotaciones fonéticas y subíndices.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "texto-y-jerarquia",
        title: "Reto de marcado",
        summary: "Transforma un texto plano en un artículo con jerarquía y semántica precisa.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 4,
    slug: "enlaces-y-navegacion",
    title: "Enlaces y navegación",
    description: "Rutas, fragmentos, descargas, seguridad en pestañas nuevas, skip links, menús y migas de pan.",
    topics: [
      {
        slug: "etiqueta-a-y-rutas",
        sectionSlug: "enlaces-y-navegacion",
        title: "La etiqueta <a>, rutas absolutas/relativas y fragmentos (#id)",
        summary: "El corazón de la web: enlazar páginas externas, rutas locales y secciones internas.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "target-download-rel-seguridad",
        sectionSlug: "enlaces-y-navegacion",
        title: "target, download, rel y seguridad (noopener, noreferrer)",
        summary: "Cuándo abrir en pestaña nueva, forzar descargas y proteger el contexto de navegación.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "enlaces-especiales-y-skip-links",
        sectionSlug: "enlaces-y-navegacion",
        title: "Enlaces especiales (mailto:, tel:) y skip links",
        summary: "Acciones de contacto y enlaces de salto directo al contenido principal.",
        minutes: 7,
        exercises: 4,
        published: true,
        badge: "A11y"
      },
      {
        slug: "menus-migas-y-fragmentos",
        sectionSlug: "enlaces-y-navegacion",
        title: "Menús, migas de pan y enlaces a fragmentos de texto (#:~:text=)",
        summary: "Marca la página actual con aria-current, construye migas de pan accesibles y enlaza a una frase concreta.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "A11y"
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "enlaces-y-navegacion",
        title: "Reto de marcado",
        summary: "Construye una barra de navegación segura y accesible sin enlaces rotos.",
        minutes: 9,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 5,
    slug: "listas-y-tablas",
    title: "Listas y tablas de datos",
    description: "Listas ordenadas, de descripción y tablas semánticas accesibles para datos tabulares.",
    topics: [
      {
        slug: "listas-ul-ol-y-atributos",
        sectionSlug: "listas-y-tablas",
        title: "Listas (<ul>, <ol>, <li>) y atributos (start, reversed, type)",
        summary: "Listas anidadas, rankings invertidos y qué elementos pueden vivir dentro de un <ul>.",
        minutes: 7,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "listas-de-descripcion",
        sectionSlug: "listas-y-tablas",
        title: "Listas de descripción (<dl>, <dt>, <dd>)",
        summary: "Pares término-definición ideales para glosarios, fichas técnicas y metadatos.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "anatomia-tabla-semantica",
        sectionSlug: "listas-y-tablas",
        title: "Anatomía de una tabla (<table>, <caption>, <thead>, <tbody>, <tfoot>)",
        summary: "Cuándo usar una tabla (solo datos tabulares) y cómo estructurar sus grupos.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "encabezados-scope-y-fusion",
        sectionSlug: "listas-y-tablas",
        title: "Encabezados y fusión (<th>, scope, headers, colspan, rowspan)",
        summary: "Cómo asocian los lectores de pantalla cada celda con su fila y columna.",
        minutes: 9,
        exercises: 4,
        published: true,
        badge: "A11y"
      },
      {
        slug: "colgroup-y-accesibilidad-tablas",
        sectionSlug: "listas-y-tablas",
        title: "Agrupación de columnas (<colgroup>, <col>) y accesibilidad",
        summary: "Describir grupos de columnas y mantener tablas legibles en distintos tamaños.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "listas-y-tablas",
        title: "Reto de marcado",
        summary: "Arma un horario o comparativa de precios accesible con scope, caption y grupos.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 6,
    slug: "semantica-estructural",
    title: "Semántica estructural y arquitectura de página",
    description: "Landmarks principales, regiones independientes, el nuevo elemento <search> y cuándo usar <div>.",
    topics: [
      {
        slug: "por-que-importa-la-semantica",
        sectionSlug: "semantica-estructural",
        title: "Por qué importa la semántica más allá de lo visual",
        summary: "Cómo interpretan tu página los navegadores, lectores de pantalla y modo lectura.",
        minutes: 7,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "landmarks-principales",
        sectionSlug: "semantica-estructural",
        title: "Landmarks principales: <header>, <nav>, <main> y <footer>",
        summary: "El mapa maestro de cualquier documento y las reglas de un único <main> visible.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "section-article-y-aside",
        sectionSlug: "semantica-estructural",
        title: "Bloques de contenido: <section>, <article> y <aside>",
        summary: "Criterio práctico para elegir entre <article> autosuficiente y <section> temática.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "elemento-search-y-maquetacion",
        sectionSlug: "semantica-estructural",
        title: "El elemento <search> y cómo estructurar una página real",
        summary: "El landmark moderno para buscadores y filtros sin recurrir a div role=\"search\".",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "HTML Living"
      },
      {
        slug: "div-y-span-cuando-si",
        sectionSlug: "semantica-estructural",
        title: "<div> y <span>: cuándo sí tienen sentido",
        summary: "Contenedores genéricos sin carga semántica para agrupar estilos sin inventar significado.",
        minutes: 6,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "semantica-estructural",
        title: "Reto de marcado",
        summary: "Sustituye una sopa de <div> por landmarks limpios y árbol de accesibilidad claro.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 7,
    slug: "imagenes-multimedia-graficos",
    title: "Imágenes, multimedia y gráficos en HTML",
    description: "Imágenes responsivas, <picture>, carga eficiente, audio/video con <track>, SVG y MathML Core.",
    topics: [
      {
        slug: "img-alt-y-dimensiones",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "<img>, el arte de alt y reservar espacio con width/height",
        summary: "Texto alternativo útil vs alt=\"\" decorativo, y cómo evitar saltos visuales (CLS).",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "A11y"
      },
      {
        slug: "imagenes-adaptables-srcset-sizes",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Imágenes adaptables con srcset y sizes",
        summary: "Deja que el navegador elija la resolución exacta según pantalla y densidad de píxeles.",
        minutes: 9,
        exercises: 4,
        published: true
      },
      {
        slug: "picture-y-formatos-modernos",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Dirección de arte y formatos modernos (<picture> y <source>)",
        summary: "Servir AVIF/WebP con respaldo o cambiar el recorte según ancho de pantalla.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "rendimiento-loading-fetchpriority",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Rendimiento nativo (loading=\"lazy\", decoding, fetchpriority)",
        summary: "Prioriza la imagen principal y difiere las inferiores con atributos HTML.",
        minutes: 8,
        exercises: 4,
        published: true,
        badge: "HTML Living"
      },
      {
        slug: "figure-y-figcaption",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Contenido autocontenido con <figure> y <figcaption>",
        summary: "Ilustraciones, fragmentos de código o citas vinculadas a su pie explicativo.",
        minutes: 6,
        exercises: 4,
        published: true
      },
      {
        slug: "audio-y-video-nativo",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Audio y video nativo (<audio>, <video>, poster, playsinline)",
        summary: "Reproductores nativos, múltiples <source> y reglas modernas de reproducción.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "subtitulos-con-track",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Subtítulos y accesibilidad multimedia (<track> y WebVTT)",
        summary: "Captions, subtítulos y capítulos directamente en HTML.",
        minutes: 7,
        exercises: 4,
        published: true,
        badge: "A11y"
      },
      {
        slug: "svg-canvas-y-mathml",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Gráficos y fórmulas en HTML: SVG inline, <canvas> y MathML Core",
        summary: "Cuándo usar SVG en el documento, qué rol cumple <canvas> y notación matemática nativa.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "imagenes-multimedia-graficos",
        title: "Reto de marcado",
        summary: "Configura una galería multimedia accesible, veloz y con subtítulos.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 8,
    slug: "formularios-modernos",
    title: "Formularios modernos y validación nativa",
    description: "Controles accesibles, tipos semánticos, teclados móviles, validación sin JS y salidas nativas.",
    topics: [
      {
        slug: "como-funciona-form",
        sectionSlug: "formularios-modernos",
        title: "Cómo funciona <form>: action, method, enctype y autocomplete",
        summary: "El ciclo nativo de envío de datos sin escribir una línea de JavaScript.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "label-fieldset-legend",
        sectionSlug: "formularios-modernos",
        title: "<label>, <fieldset> y <legend>: formularios accesibles",
        summary: "Asociación explícita de etiquetas y agrupación lógica de controles.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "A11y"
      },
      {
        slug: "campos-de-texto-semanticos",
        sectionSlug: "formularios-modernos",
        title: "Campos de texto y tipos semánticos (email, url, tel, search, password)",
        summary: "Cada tipo comunica intención al navegador, gestores de contraseñas y teclados.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "numeros-rangos-fechas-color",
        sectionSlug: "formularios-modernos",
        title: "Números, rangos, fechas y color (number, range, date, time, color)",
        summary: "Controles nativos con step, min y max directamente en HTML.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "seleccion-radio-checkbox-select-datalist",
        sectionSlug: "formularios-modernos",
        title: "Opciones: radio, checkbox, <select>, <hr> en <select> y <datalist>",
        summary: "Elegir una opción, varias, listas agrupadas y sugerencias autocompletables.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true
      },
      {
        slug: "textarea-file-y-button",
        sectionSlug: "formularios-modernos",
        title: "Texto largo, archivos y botones (<textarea>, file/accept, <button>)",
        summary: "Diferencia vital entre type=\"button\", \"submit\" y \"reset\".",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "teclados-moviles-inputmode-enterkeyhint",
        sectionSlug: "formularios-modernos",
        title: "Teclados móviles en HTML: inputmode y enterkeyhint",
        summary: "Personaliza el teclado virtual y la tecla de acción en teléfonos sin hacks.",
        minutes: 7,
        exercises: 4,
        published: true,
        badge: "HTML Living"
      },
      {
        slug: "validacion-nativa-sin-js",
        sectionSlug: "formularios-modernos",
        title: "Validación nativa sin JavaScript (required, pattern, min/max)",
        summary: "Reglas declarativas en HTML y atributos formnovalidate en botones secundarios.",
        minutes: 9,
        exercises: 4,
        published: true
      },
      {
        slug: "output-progress-y-meter",
        sectionSlug: "formularios-modernos",
        title: "Resultados e indicadores nativos (<output>, <progress> y <meter>)",
        summary: "Mostrar resultados calculados, avance de tareas y mediciones dentro de rango.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "formularios-modernos",
        title: "Reto de marcado",
        summary: "Diseña un formulario completo de registro y pago accesible con validación nativa.",
        minutes: 12,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 9,
    slug: "html-interactivo-declarativo",
    title: "HTML interactivo y declarativo",
    description: "Acordeones, modales, popovers, Invoker Commands, inert y búsqueda en página sin JavaScript.",
    topics: [
      {
        slug: "details-summary-y-name",
        sectionSlug: "html-interactivo-declarativo",
        title: "Acordeones nativos con <details>, <summary> y el atributo name",
        summary: "Desplegables individuales y acordeones exclusivos sin una sola línea de script.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "HTML Living"
      },
      {
        slug: "dialog-nativo-y-closedby",
        sectionSlug: "html-interactivo-declarativo",
        title: "Ventanas modales con <dialog>, method=\"dialog\" y closedby",
        summary: "La capa superior nativa, cierre automático desde formularios y control de cierre.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "HTML Living"
      },
      {
        slug: "popover-y-popovertarget",
        sectionSlug: "html-interactivo-declarativo",
        title: "Menús y tooltips en la capa superior: popover y popovertarget",
        summary: "Flotantes con light-dismiss automático sin pelear con z-index ni overflow.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "Baseline 2025"
      },
      {
        slug: "invoker-commands",
        sectionSlug: "html-interactivo-declarativo",
        title: "Invoker Commands: command y commandfor",
        summary: "Botones que abren modales o alternan popovers declarativamente desde HTML.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "Baseline 2025"
      },
      {
        slug: "inert-y-hidden-until-found",
        sectionSlug: "html-interactivo-declarativo",
        title: "Bloqueo y búsqueda en página: inert y hidden=\"until-found\"",
        summary: "Inactivar subárboles de fondo y permitir que Ctrl+F revele secciones colapsadas.",
        minutes: 8,
        exercises: 4,
        published: true,
        badge: "HTML Living"
      },
      {
        slug: "edicion-arrastre-y-select-moderno",
        sectionSlug: "html-interactivo-declarativo",
        title: "Edición nativa (contenteditable, spellcheck) y <select> personalizable",
        summary: "Atributos interactivos nativos y la evolución moderna del elemento <select>.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "html-interactivo-declarativo",
        title: "Reto de marcado",
        summary: "Construye una interfaz con acordeón, menú popover y modal usando HTML declarativo.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 10,
    slug: "accesibilidad-desde-html",
    title: "Accesibilidad (a11y) desde el HTML",
    description: "Árbol de accesibilidad, foco por teclado, reglas de WAI-ARIA y auditoría con lector de pantalla.",
    topics: [
      {
        slug: "el-arbol-de-accesibilidad",
        sectionSlug: "accesibilidad-desde-html",
        title: "El árbol de accesibilidad: qué lee realmente un lector de pantalla",
        summary: "Rol, nombre accesible y estado: la tríada que nace de tus etiquetas HTML.",
        minutes: 8,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "A11y"
      },
      {
        slug: "foco-teclado-y-tabindex",
        sectionSlug: "accesibilidad-desde-html",
        title: "Navegación por teclado, foco nativo y uso correcto de tabindex",
        summary: "Por qué un <button> gana siempre a un <div> y cuándo evitar tabindex positivos.",
        minutes: 8,
        exercises: 4,
        published: true,
        badge: "A11y"
      },
      {
        slug: "primera-regla-de-aria",
        sectionSlug: "accesibilidad-desde-html",
        title: "Primera regla de ARIA: HTML nativo antes que atributos ARIA",
        summary: "Por qué ningún ARIA es mejor que un ARIA mal aplicado.",
        minutes: 7,
        exercises: 4,
        published: true,
        badge: "A11y"
      },
      {
        slug: "atributos-aria-clave",
        sectionSlug: "accesibilidad-desde-html",
        title: "Atributos ARIA clave (aria-label, aria-labelledby, aria-live, aria-expanded)",
        summary: "Los pocos atributos ARIA que de verdad necesitas conocer junto al HTML.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "A11y"
      },
      {
        slug: "probar-con-teclado-y-lector-de-pantalla",
        sectionSlug: "accesibilidad-desde-html",
        title: "Prueba tu HTML con teclado y lector de pantalla (NVDA y VoiceOver)",
        summary: "Una auditoría manual de diez minutos: foco, orden, encabezados, landmarks y nombres accesibles.",
        minutes: 9,
        exercises: 4,
        published: true,
        hasVisor: true,
        badge: "A11y"
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "accesibilidad-desde-html",
        title: "Reto de marcado (auditoría de accesibilidad)",
        summary: "Detecta y corrige barreras reales de teclado, contraste estructural y nombres accesibles.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true,
        badge: "A11y"
      }
    ]
  },
  {
    number: 11,
    slug: "embebidos-y-puente-css-js",
    title: "Embebidos y puente mínimo con CSS y JS",
    description: "Iframes seguros, cómo enlazar CSS y JS sin mezclar capas, Declarative Shadow DOM y carga.",
    topics: [
      {
        slug: "iframe-sandbox-y-seguridad",
        sectionSlug: "embebidos-y-puente-css-js",
        title: "Contenido incrustado seguro con <iframe> (sandbox, allow, srcdoc)",
        summary: "Aislar documentos externos y cargar iframes bajo demanda con loading=\"lazy\".",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "conectar-css-con-html",
        sectionSlug: "embebidos-y-puente-css-js",
        title: "Conectar CSS con HTML sin mezclar responsabilidades",
        summary: "Uso de <link rel=\"stylesheet\">, <style>, class e id dejando el diseño en CSS.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "conectar-js-con-html",
        sectionSlug: "embebidos-y-puente-css-js",
        title: "Conectar JavaScript con HTML (defer, async, type=\"module\", data-*)",
        summary: "Cómo cargar scripts sin bloquear la lectura del HTML y pasar datos declarativos.",
        minutes: 8,
        exercises: 4,
        published: true
      },
      {
        slug: "template-slot-y-declarative-shadow-dom",
        sectionSlug: "embebidos-y-puente-css-js",
        title: "Encapsulación declarativa: <template>, <slot> y Declarative Shadow DOM",
        summary: "Componentes renderizados directamente en HTML con shadowrootmode sin esperar a JS.",
        minutes: 9,
        exercises: 4,
        published: true,
        badge: "HTML Living"
      },
      {
        slug: "reto-de-marcado",
        sectionSlug: "embebidos-y-puente-css-js",
        title: "Reto de marcado",
        summary: "Conecta recursos externos sin bloquear el render y aísla un embebido seguro.",
        minutes: 10,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  },
  {
    number: 12,
    slug: "estandares-legado-y-futuro",
    title: "Estándares, legado y qué sigue",
    description: "Tolerancia a errores del parser, etiquetas obsoletas, evolución del estándar y salto a CSS/JS.",
    topics: [
      {
        slug: "tolerancia-del-parser-vs-validez",
        sectionSlug: "estandares-legado-y-futuro",
        title: "Tolerancia a errores del parser HTML frente a código válido",
        summary: "Por qué el navegador intenta arreglar HTML roto y qué riesgos oculta eso.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "museo-html-obsoleto",
        sectionSlug: "estandares-legado-y-futuro",
        title: "Museo de HTML obsoleto: qué evitar hoy",
        summary: "Etiquetas center, marquee, AppCache, font y frameset: qué los sustituyó.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "evolucion-whatwg-y-siguiente-paso",
        sectionSlug: "estandares-legado-y-futuro",
        title: "Cómo evoluciona HTML (WHATWG, Baseline) y tu salto a CSS y JS",
        summary: "Cómo seguir al día y cómo encajan HTML, CSS y JavaScript como tríada web.",
        minutes: 7,
        exercises: 4,
        published: true
      },
      {
        slug: "reto-final-html5",
        sectionSlug: "estandares-legado-y-futuro",
        title: "Reto final de HTML5",
        summary: "Auditoría completa de un documento real: semántica, formularios, accesibilidad y modernización.",
        minutes: 15,
        exercises: 4,
        published: true,
        isChallenge: true
      }
    ]
  }
];

export const ALL_TOPICS: TopicMeta[] = SECTIONS.flatMap((s) => s.topics);
export const TOTAL_TOPICS = ALL_TOPICS.length;
export const PUBLISHED_TOPICS = ALL_TOPICS.filter((t) => t.published).length;

export function topicUrl(topic: TopicMeta): string {
  return `/${topic.sectionSlug}/${topic.slug}`;
}

export function getTopicContext(sectionSlug: string, topicSlug: string) {
  const section = SECTIONS.find((s) => s.slug === sectionSlug);
  if (!section) return null;
  const topicIndexInSection = section.topics.findIndex((t) => t.slug === topicSlug);
  if (topicIndexInSection === -1) return null;
  const topic = section.topics[topicIndexInSection];
  const globalIndex = ALL_TOPICS.findIndex(
    (t) => t.sectionSlug === sectionSlug && t.slug === topicSlug
  );
  const prev = globalIndex > 0 ? ALL_TOPICS[globalIndex - 1] : null;
  const next = globalIndex < ALL_TOPICS.length - 1 ? ALL_TOPICS[globalIndex + 1] : null;
  return { section, topic, topicIndexInSection, globalIndex, prev, next };
}
