import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC2_LESSONS: Record<string, LessonContent> = {
  "metadatos-y-seo/charset-viewport-y-title": {
    lead: "Antes de dibujar un solo pixel, las tres primeras líneas de tu <head> evitan acentos rotos, páginas diminutas en teléfonos y pestañas sin nombre.",
    visorHeading: "En el visor: qué va dentro de <head>",
    visorPresets: [
      {
        label: "Tríada inicial",
        note: "Recuerda que <meta> y <title> pertenecen a <head>, no a <body>.",
        code: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Panadería del Puerto · Horario y carta</title>
</head>
<body>
  <main>
    <h1>Panadería del Puerto</h1>
  </main>
</body>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. <meta charset=\"utf-8\"> primero que todo" },
      {
        type: "p",
        text: "El navegador necesita saber con qué mapa de caracteres leer los bytes del archivo antes de llegar al título. UTF-8 cubre tildes, eñes, símbolos matemáticos y cualquier alfabeto moderno. Ponlo siempre dentro de los primeros 1024 bytes del documento."
      },
      { type: "h2", text: "2. <meta name=\"viewport\"> para pantallas móviles" },
      {
        type: "p",
        text: "Sin esta etiqueta, los navegadores móviles simulan una pantalla de escritorio de ~980 píxeles de ancho y encogen toda tu web como si fuera una miniatura ilegible. Con content=\"width=device-width, initial-scale=1\" le indicas que use el ancho real del dispositivo."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Nunca bloquees el zoom con user-scalable=no o maximum-scale=1. Impedir que alguien amplíe la página es una barrera grave de accesibilidad."
      },
      { type: "h2", text: "3. <title>: el nombre en la pestaña, historial y Google" },
      {
        type: "p",
        text: "Cada página de tu sitio debe tener un <title> único y descriptivo (idealmente primero el tema específico y luego el nombre del sitio, por ejemplo «Formulario de contacto · Mi taller»)."
      }
    ],
    summary: [
      "<meta charset=\"utf-8\"> va al principio de <head> para evitar caracteres rotos.",
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> adapta la escala a móviles sin bloquear el zoom.",
      "Cada ruta necesita un <title> claro y único."
    ],
    exercises: {
      topicId: "metadatos-y-seo/charset-viewport-y-title",
      quiz: {
        title: "Tríada inicial de <head>",
        questions: [
          {
            prompt: "¿Qué pasa si olvidas <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">?",
            options: [
              "La web no carga en teléfonos",
              "El móvil simula un ancho de escritorio y muestra la página diminuta",
              "No funcionan las tildes ni la letra ñ"
            ],
            correctIndex: 1,
            explanation: "Sin viewport, el navegador móvil escala una vista de ~980 px hacia abajo."
          },
          {
            prompt: "¿Por qué no debes añadir user-scalable=no al atributo content del viewport?",
            options: [
              "Porque impide hacer zoom y perjudica la accesibilidad de personas con baja visión",
              "Porque desactiva el scroll vertical",
              "Porque solo existe en Safari"
            ],
            correctIndex: 0,
            explanation: "Respetar el zoom del usuario es un requisito esencial de accesibilidad."
          }
        ]
      },
      order: {
        title: "Prioridad dentro de <head>",
        instruction: "Ordena estas tres etiquetas en el orden recomendado dentro de <head>.",
        items: [
          "<title>Recetas de otoño · Taller</title>",
          "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">",
          "<meta charset=\"utf-8\">"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Primero charset=\"utf-8\" (antes incluso del título para que sus tildes se lean bien), luego viewport y <title>."
      },
      detective: {
        title: "Zoom bloqueado en móvil",
        symptom: "Una auditoría de accesibilidad marca un fallo crítico en la etiqueta viewport de este documento.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, user-scalable=no\">",
          "  <title>Catálogo</title>",
          "</head>"
        ],
        bugLineIndex: 2,
        hint: "Revisa las directivas dentro de content=\"...\" en el viewport.",
        fixes: [
          "Quitar user-scalable=no y dejar content=\"width=device-width, initial-scale=1\"",
          "Cambiar charset=\"utf-8\" por ascii",
          "Borrar <title>"
        ],
        correctFixIndex: 0,
        explanation: "Permitir el pellizco para ampliar garantiza acceso a usuarios con baja visión."
      },
      lab: {
        title: "Configura un <head> inicial impecable",
        instruction: "Completa el <head> con charset=\"utf-8\", viewport estándar y un <title> descriptivo.",
        initialCode: `<head>
  <title>Inicio</title>
</head>`,
        rules: [
          { label: "Incluye <meta charset=\"utf-8\">", type: "attr", selector: "head meta[charset]", attr: "charset", value: "utf-8" },
          { label: "Incluye <meta name=\"viewport\">", type: "attr", selector: "head meta[name=\"viewport\"]", attr: "content", value: "width=device-width, initial-scale=1" },
          { label: "Tiene <title> dentro de <head>", type: "selector", selector: "head title" }
        ],
        hints: [
          "Añade <meta charset=\"utf-8\"> encima de <title>.",
          "Añade <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Inicio · Guía HTML5</title>
</head>`,
        solutionNote: "Con estas tres líneas tu página ya arranca con codificación correcta, móvil legible y título claro."
      }
    }
  },

  "metadatos-y-seo/metadatos-para-buscadores": {
    lead: "Los buscadores leen ante todo el contenido real de tu <body>, pero unas pocas etiquetas en <head> les aclaran el resumen, qué páginas indexar y cuál es la URL oficial.",
    blocks: [
      { type: "h2", text: "1. Resumen en resultados: <meta name=\"description\">" },
      {
        type: "p",
        text: "Acompaña al título en la ficha del buscador. Conviene escribir una o dos frases claras (~140–155 caracteres) que expliquen de verdad qué resuelve esa URL, sin repetir palabras clave artificialmente."
      },
      {
        type: "code",
        filename: "seo-basico.html",
        text: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Guía de etiquetas semánticas · domina-html</title>
  <meta name="description" content="Aprende cuándo usar header, nav, main, search y footer en HTML5 moderno.">
  <link rel="canonical" href="https://domina-html.pages.dev/semantica-estructural/landmarks-principales">
</head>`
      },
      { type: "h2", text: "2. Control de indexación y URL canónica" },
      {
        type: "ul",
        items: [
          "<link rel=\"canonical\" href=\"...\"> indica la URL principal cuando una misma página puede abrirse con parámetros (?utm=...) o con/sin barra final.",
          "<meta name=\"robots\" content=\"noindex\"> pide a los buscadores que no muestren páginas privadas, resultados internos de búsqueda o borradores.",
          "Recuerda que <meta name=\"keywords\"> hoy está ignorado por los buscadores modernos: no hace falta escribirlo."
        ]
      },
      { type: "h2", text: "3. Versiones por idioma o región con hreflang" },
      {
        type: "p",
        text: "Si publicas la misma página para varios países hispanohablantes o en varios idiomas, indícalo con <link rel=\"alternate\" hreflang=\"...\"> en el <head>. Así los buscadores muestran a cada persona la versión de su región (precios en pesos o en euros, por ejemplo) y no la tratan como contenido duplicado."
      },
      {
        type: "ul",
        items: [
          "El valor es un código de idioma (es, en) seguido opcionalmente de una región de dos letras: es-ES, es-MX, es-AR.",
          "Cada versión debe listar todas las demás y también a sí misma, con las mismas etiquetas en todas las páginas.",
          "hreflang=\"x-default\" señala la página para quien no encaja en ninguna versión, como un selector de país.",
          "El atributo lang de <html> debe coincidir con el idioma real de cada versión."
        ]
      },
      {
        type: "code",
        filename: "head-hreflang.html",
        text: `<link rel="alternate" hreflang="es-ES" href="https://ejemplo.com/es-es/precios">
<link rel="alternate" hreflang="es-MX" href="https://ejemplo.com/es-mx/precios">
<link rel="alternate" hreflang="en" href="https://ejemplo.com/en/pricing">
<link rel="alternate" hreflang="x-default" href="https://ejemplo.com/precios">`
      }
    ],
    summary: [
      "meta description ofrece un resumen claro de la página para resultados de búsqueda.",
      "link rel=\"canonical\" evita contenido duplicado señalando la URL oficial.",
      "meta robots=\"noindex\" sirve para páginas que no quieres indexar; meta keywords está obsoleto.",
      "<link rel=\"alternate\" hreflang> conecta las versiones de una página por idioma o región, con x-default como respaldo."
    ],
    exercises: {
      topicId: "metadatos-y-seo/metadatos-para-buscadores",
      quiz: {
        title: "Metadatos SEO en HTML",
        questions: [
          {
            prompt: "¿Para qué sirve <link rel=\"canonical\" href=\"...\">?",
            options: [
              "Cargar la hoja de estilos principal",
              "Indicar a los buscadores cuál es la URL oficial ante posibles duplicados con parámetros",
              "Cambiar el ícono de la pestaña"
            ],
            correctIndex: 1,
            explanation: "Consolidar variantes de URL en una canónica evita dividir señales de posicionamiento."
          },
          {
            prompt: "¿Qué etiqueta quedó obsoleta e ignorada por los buscadores modernos?",
            options: ["<meta name=\"description\">", "<meta name=\"keywords\">", "<title>"],
            correctIndex: 1,
            explanation: "Los buscadores dejaron de usar meta keywords hace años debido al abuso de relleno de palabras."
          },
          {
            prompt: "¿Qué indica hreflang=\"x-default\"?",
            options: [
              "La versión en inglés de la página",
              "La página que se muestra a quien no encaja en ninguna de las versiones de idioma o región declaradas",
              "Que la página no debe indexarse"
            ],
            correctIndex: 1,
            explanation: "x-default es la opción de respaldo, normalmente un selector de país o la versión general."
          }
        ]
      },
      order: {
        title: "Bloque SEO ordenado en <head>",
        instruction: "Ordena estos elementos desde la base del documento hasta la URL canónica.",
        items: [
          "<link rel=\"canonical\" href=\"https://ejemplo.com/guia\">",
          "<meta name=\"description\" content=\"Guía práctica de tablas accesibles en HTML5.\">",
          "<title>Tablas accesibles · Guía</title>"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Título, descripción y enlace canónico forman un bloque limpio y fácil de mantener."
      },
      detective: {
        title: "La página de agradecimiento salió en Google",
        symptom: "Una página temporal de «Gracias por tu envío» aparece indexada en buscadores públicos cuando no debería mostrarse.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Gracias por tu mensaje</title>",
          "  <meta name=\"robots\" content=\"index, follow\">",
          "</head>"
        ],
        bugLineIndex: 3,
        hint: "La directiva robots está pidiendo explícitamente indexar la página.",
        fixes: [
          "Cambiar el contenido a content=\"noindex\"",
          "Borrar <title>",
          "Agregar <meta name=\"keywords\">"
        ],
        correctFixIndex: 0,
        explanation: "noindex indica a los rastreadores que no incluyan esa URL en el índice de resultados."
      },
      lab: {
        title: "Completa los metadatos SEO de un artículo",
        instruction: "Añade dentro de <head> una <meta name=\"description\"> con descripción no vacía y un <link rel=\"canonical\"> con href válido.",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Artículo sobre formularios</title>
</head>`,
        rules: [
          { label: "Tiene <meta name=\"description\">", type: "attr", selector: "head meta[name=\"description\"]", attr: "content" },
          { label: "Tiene <link rel=\"canonical\"> con href", type: "attr", selector: "head link[rel=\"canonical\"]", attr: "href" }
        ],
        hints: [
          "Agrega <meta name=\"description\" content=\"Aprende formularios accesibles en HTML5.\">.",
          "Agrega <link rel=\"canonical\" href=\"https://domina-html.pages.dev/formularios\">."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Artículo sobre formularios</title>
  <meta name="description" content="Aprende a crear formularios accesibles con validación nativa en HTML5.">
  <link rel="canonical" href="https://domina-html.pages.dev/formularios-modernos/como-funciona-form">
</head>`,
        solutionNote: "Con description y canonical cubres los dos metadatos técnicos más útiles de cualquier página pública."
      }
    }
  },

  "metadatos-y-seo/open-graph-y-redes": {
    lead: "Cuando alguien pega tu enlace en WhatsApp, Slack, LinkedIn o X, la tarjeta con imagen y titular no aparece por arte de magia: la definen las etiquetas Open Graph y de tarjetas sociales en tu <head>.",
    blocks: [
      { type: "h2", text: "1. El protocolo Open Graph (og:*)" },
      {
        type: "p",
        text: "Open Graph nació para convertir cualquier página web en un objeto rico dentro de redes sociales y aplicaciones de mensajería. A diferencia de los metadatos SEO clásicos que usan name=\"...\", las etiquetas Open Graph utilizan el atributo property=\"og:...\"."
      },
      {
        type: "code",
        filename: "open-graph.html",
        text: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Guía de formularios modernos · domina-html</title>

  <!-- Open Graph básico -->
  <meta property="og:type" content="article">
  <meta property="og:title" content="Guía de formularios modernos en HTML5">
  <meta property="og:description" content="Aprende a validar datos y mejorar la UX sin depender de librerías externas.">
  <meta property="og:url" content="https://domina-html.pages.dev/formularios">
  <meta property="og:image" content="https://domina-html.pages.dev/og/formularios.png">
  <meta property="og:image:alt" content="Esquema de un formulario HTML5 con etiquetas y validación nativa">
  <meta property="og:locale" content="es_ES">

  <!-- Tarjeta para X / Twitter -->
  <meta name="twitter:card" content="summary_large_image">
</head>`
      },
      { type: "h2", text: "2. Las cuatro propiedades mínimas y sus reglas" },
      {
        type: "ul",
        items: [
          "og:title: el titular de la tarjeta (conviene que sea breve y directo, sin el nombre del sitio repetido si ya usas og:site_name).",
          "og:type: el tipo de contenido (\"website\" para portadas y páginas generales; \"article\" para publicaciones o tutoriales).",
          "og:image: URL absoluta con https:// hacia la imagen de vista previa (el formato clásico recomendado es 1200 × 630 píxeles).",
          "og:url: la dirección canónica absoluta de la página compartida."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Usa siempre URLs absolutas (https://...) en og:image y og:url. Los rastreadores de WhatsApp o Telegram descargan las etiquetas sin navegar tu sitio, así que rutas relativas como /img/portada.png suelen fallar."
      },
      { type: "h2", text: "3. Tarjetas en X (twitter:card) y accesibilidad" },
      {
        type: "p",
        text: "Para mostrar una imagen grande encima del título en X basta añadir <meta name=\"twitter:card\" content=\"summary_large_image\">: la plataforma reutiliza automáticamente og:title, og:description y og:image si no declaras sus variantes twitter:*. Además, incluir og:image:alt aporta texto alternativo para lectores de pantalla cuando la tarjeta se comparte."
      }
    ],
    summary: [
      "Open Graph usa property=\"og:...\" en <meta> para definir título, tipo, imagen y URL al compartir.",
      "og:image y og:url deben llevar siempre URLs absolutas (https://...).",
      "twitter:card=\"summary_large_image\" activa tarjetas con imagen grande y reutiliza los metadatos og:*.",
      "Añade og:image:alt para describir la imagen de vista previa de forma accesible."
    ],
    exercises: {
      topicId: "metadatos-y-seo/open-graph-y-redes",
      quiz: {
        title: "Open Graph y tarjetas sociales",
        questions: [
          {
            prompt: "¿Qué atributo HTML utilizan las etiquetas Open Graph para identificar cada propiedad?",
            options: ["name=\"og:title\"", "property=\"og:title\"", "rel=\"og:title\""],
            correctIndex: 1,
            explanation: "Open Graph utiliza el atributo property (por ejemplo property=\"og:title\"), mientras que twitter:card usa name."
          },
          {
            prompt: "¿Por qué la vista previa de un enlace compartido puede aparecer sin imagen aunque og:image apunte a /assets/cover.jpg?",
            options: [
              "Porque og:image requiere una URL absoluta completa con protocolo (https://...)",
              "Porque los archivos .jpg no están permitidos en Open Graph",
              "Porque og:image debe ir dentro de <body>"
            ],
            correctIndex: 0,
            explanation: "Las plataformas sociales exigen URLs absolutas en og:image para localizar y cachear la imagen."
          }
        ]
      },
      order: {
        title: "Bloque Open Graph coherente",
        instruction: "Ordena estas etiquetas sociales desde el tipo de contenido hasta la tarjeta de X.",
        items: [
          "<meta property=\"og:image\" content=\"https://ejemplo.com/portada.png\">",
          "<meta name=\"twitter:card\" content=\"summary_large_image\">",
          "<meta property=\"og:type\" content=\"article\">",
          "<meta property=\"og:title\" content=\"Semántica HTML5 paso a paso\">"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "Primero se declara el tipo y título del recurso, después su imagen absoluta y por último la directiva twitter:card."
      },
      detective: {
        title: "Tarjeta compartida sin título ni imagen",
        symptom: "Al compartir esta página en mensajería, las aplicaciones ignoran los metadatos Open Graph.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Curso de HTML</title>",
          "  <meta name=\"og:title\" content=\"Curso práctico de HTML\">",
          "  <meta property=\"og:image\" content=\"https://ejemplo.com/og.png\">",
          "</head>"
        ],
        bugLineIndex: 3,
        hint: "Compara el atributo usado en og:title con el de og:image.",
        fixes: [
          "Cambiar name=\"og:title\" por property=\"og:title\"",
          "Mover og:image dentro de <body>",
          "Borrar <title>"
        ],
        correctFixIndex: 0,
        explanation: "Las propiedades de Open Graph deben declararse con property=\"og:...\", no con name."
      },
      lab: {
        title: "Prepara una tarjeta social completa",
        instruction: "Añade en <head> las etiquetas og:type (\"article\"), og:title, og:image (URL absoluta), og:url y twitter:card=\"summary_large_image\".",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Anatomía del DOM</title>
</head>`,
        rules: [
          { label: "Incluye og:type=\"article\"", type: "attr", selector: "head meta[property=\"og:type\"]", attr: "content", value: "article" },
          { label: "Incluye og:title con texto", type: "attr", selector: "head meta[property=\"og:title\"]", attr: "content" },
          { label: "Incluye og:image con URL absoluta", type: "attr", selector: "head meta[property=\"og:image\"]", attr: "content" },
          { label: "Incluye og:url con URL canónica", type: "attr", selector: "head meta[property=\"og:url\"]", attr: "content" },
          { label: "Configura twitter:card=\"summary_large_image\"", type: "attr", selector: "head meta[name=\"twitter:card\"]", attr: "content", value: "summary_large_image" }
        ],
        hints: [
          "Usa property=\"og:type\", property=\"og:title\", property=\"og:image\" y property=\"og:url\" con su atributo content.",
          "Agrega <meta name=\"twitter:card\" content=\"summary_large_image\"> al final del bloque."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Anatomía del DOM</title>
  <meta property="og:type" content="article">
  <meta property="og:title" content="Anatomía del DOM explicada con ejemplos">
  <meta property="og:image" content="https://domina-html.pages.dev/og/dom.png">
  <meta property="og:url" content="https://domina-html.pages.dev/anatomia-y-fundamentos/el-arbol-dom">
  <meta name="twitter:card" content="summary_large_image">
</head>`,
        solutionNote: "Con estas cinco etiquetas tu enlace mostrará una tarjeta social clara en cualquier plataforma."
      }
    }
  },

  "metadatos-y-seo/iconos-y-manifest": {
    lead: "Olvida las listas interminables de veinte favicons de hace diez años. Hoy basta un conjunto compacto de íconos, un color de tema y un manifest.webmanifest para cubrir escritorio, iOS y Android.",
    blocks: [
      { type: "h2", text: "1. El conjunto mínimo de íconos modernos" },
      {
        type: "p",
        text: "El navegador busca el ícono de pestaña y marcadores mediante elementos <link> dentro de <head>. La combinación moderna más limpia prioriza un archivo SVG vectorial y mantiene un respaldo clásico para compatibilidad total:"
      },
      {
        type: "code",
        filename: "iconos-y-manifest.html",
        text: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Cuaderno de campo</title>

  <!-- Ícono vectorial principal y respaldos -->
  <link rel="icon" href="/favicon.ico" sizes="32x32">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">

  <!-- Color de la barra del navegador y Web App Manifest -->
  <meta name="theme-color" content="#193A8A" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0F172A" media="(prefers-color-scheme: dark)">
  <link rel="manifest" href="/manifest.webmanifest">
</head>`
      },
      { type: "h2", text: "2. Por qué usar favicon.svg + apple-touch-icon" },
      {
        type: "ul",
        items: [
          "rel=\"icon\" con type=\"image/svg+xml\": escala nítido en pantallas de cualquier densidad y puede incluir estilos internos que reaccionen a modo claro u oscuro.",
          "rel=\"icon\" con href=\"/favicon.ico\" y sizes=\"32x32\": respaldo universal para lectores de feeds, navegadores antiguos o herramientas externas.",
          "rel=\"apple-touch-icon\": imagen PNG de 180 × 180 px usada cuando alguien guarda la web en la pantalla de inicio de iOS o iPadOS."
        ]
      },
      { type: "h2", text: "3. Color de tema y manifest.webmanifest" },
      {
        type: "p",
        text: "Con <meta name=\"theme-color\" content=\"...\"> sugieres al navegador móvil (y a las ventanas de aplicaciones web instaladas) de qué color pintar su barra superior. Incluso puedes declarar dos usando el atributo media para adaptarse al esquema claro u oscuro."
      },
      {
        type: "p",
        text: "Por último, <link rel=\"manifest\" href=\"/manifest.webmanifest\"> apunta al archivo JSON que describe el nombre de tu aplicación, los íconos de 192 px y 512 px para Android e instalación en escritorio, la URL inicial y el modo de visualización."
      }
    ],
    summary: [
      "Un favicon.svg vectorial junto a favicon.ico y apple-touch-icon cubre prácticamente todos los dispositivos actuales.",
      "meta theme-color personaliza el color de la interfaz del navegador y admite media queries de esquema claro/oscuro.",
      "link rel=\"manifest\" conecta el documento con manifest.webmanifest para instalación y pantalla de inicio."
    ],
    exercises: {
      topicId: "metadatos-y-seo/iconos-y-manifest",
      quiz: {
        title: "Íconos, theme-color y Manifest",
        questions: [
          {
            prompt: "¿Qué ventaja tiene <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\"> frente a declarar diez tamaños de PNG?",
            options: [
              "Un único archivo SVG se adapta con nitidez a cualquier resolución de pantalla",
              "Hace que la página funcione sin servidor",
              "Reemplaza por completo a <title>"
            ],
            correctIndex: 0,
            explanation: "Al ser vectorial, el SVG mantiene bordes nítidos en cualquier densidad de píxeles sin multiplicar archivos."
          },
          {
            prompt: "¿Para qué sirve <link rel=\"manifest\" href=\"/manifest.webmanifest\">?",
            options: [
              "Para cargar fuentes tipográficas externas",
              "Para enlazar el archivo JSON con metadatos de aplicación web (nombre, íconos de instalación, URL de inicio)",
              "Para declarar las palabras clave de SEO"
            ],
            correctIndex: 1,
            explanation: "El Web App Manifest describe cómo debe comportarse y mostrarse el sitio al instalarse en un dispositivo."
          }
        ]
      },
      order: {
        title: "Orden limpio de íconos y manifest",
        instruction: "Ordena las etiquetas desde el respaldo .ico hasta el archivo manifest.",
        items: [
          "<link rel=\"manifest\" href=\"/manifest.webmanifest\">",
          "<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">",
          "<link rel=\"icon\" href=\"/favicon.ico\" sizes=\"32x32\">",
          "<meta name=\"theme-color\" content=\"#193A8A\">"
        ],
        correctOrder: [2, 1, 3, 0],
        explanation: "Primero los íconos (respaldo y SVG), después theme-color y al final el enlace al manifest."
      },
      detective: {
        title: "Manifest enlazado con el atributo equivocado",
        symptom: "El navegador no detecta el archivo manifest.webmanifest aunque la ruta es correcta.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Mi app</title>",
          "  <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">",
          "  <link rel=\"stylesheet\" href=\"/manifest.webmanifest\">",
          "</head>"
        ],
        bugLineIndex: 4,
        hint: "Fíjate en el valor del atributo rel de la línea del manifest.",
        fixes: [
          "Cambiar rel=\"stylesheet\" por rel=\"manifest\"",
          "Cambiar href=\"/manifest.webmanifest\" por src=\"/manifest.webmanifest\"",
          "Quitar type=\"image/svg+xml\" del favicon"
        ],
        correctFixIndex: 0,
        explanation: "Los Web App Manifests deben enlazarse siempre con rel=\"manifest\", no como hojas de estilo."
      },
      lab: {
        title: "Configura íconos, color de tema y manifest",
        instruction: "Completa <head> con un favicon SVG (rel=\"icon\" y type=\"image/svg+xml\"), un apple-touch-icon, un meta theme-color y un link rel=\"manifest\".",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>App de notas</title>
</head>`,
        rules: [
          { label: "Incluye favicon SVG con type=\"image/svg+xml\"", type: "attr", selector: "head link[rel=\"icon\"][type=\"image/svg+xml\"]", attr: "href" },
          { label: "Incluye apple-touch-icon con href", type: "attr", selector: "head link[rel=\"apple-touch-icon\"]", attr: "href" },
          { label: "Incluye <meta name=\"theme-color\">", type: "attr", selector: "head meta[name=\"theme-color\"]", attr: "content" },
          { label: "Incluye <link rel=\"manifest\">", type: "attr", selector: "head link[rel=\"manifest\"]", attr: "href" }
        ],
        hints: [
          "Agrega <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\"> y <link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\">.",
          "Añade <meta name=\"theme-color\" content=\"#193A8A\"> y <link rel=\"manifest\" href=\"/manifest.webmanifest\">."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>App de notas</title>
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <meta name="theme-color" content="#193A8A">
  <link rel="manifest" href="/manifest.webmanifest">
</head>`,
        solutionNote: "Cuatro líneas limpias y suficientes para ofrecer identidad visual en escritorio, móviles y aplicaciones instalables."
      }
    }
  },

  "metadatos-y-seo/recursos-en-head": {
    lead: "El elemento <head> también decide qué recursos descarga primero el navegador y cómo se resuelven las rutas del documento. Elegir bien <link>, <base>, preconnect y preload evita segundos de espera innecesarios.",
    blocks: [
      { type: "h2", text: "1. Hojas de estilo y pistas de conexión (<link>)" },
      {
        type: "p",
        text: "El elemento <link> conecta el HTML con recursos externos sin formar parte del contenido visible. Para CSS usas rel=\"stylesheet\". Cuando dependes de otro dominio crítico (por ejemplo un servidor de fuentes), puedes adelantar la negociación de red con rel=\"preconnect\"."
      },
      {
        type: "code",
        filename: "recursos-head.html",
        text: `<head>
  <meta charset="utf-8">
  <title>Revista de arquitectura</title>

  <!-- Adelanta DNS + TCP + TLS hacia un origen externo crítico -->
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <!-- Precarga de un recurso clave para el primer pintado -->
  <link rel="preload" href="/fonts/titulo.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/img/portada.webp" as="image">

  <link rel="stylesheet" href="/css/estilos.css">
</head>`
      },
      { type: "h2", text: "2. Diferencia entre preconnect, preload y prefetch" },
      {
        type: "ul",
        items: [
          "rel=\"preconnect\": solo abre la conexión temprana al servidor externo (útil si sabes que pedirás archivos allí enseguida). Para peticiones CORS como fuentes, incluye el atributo booleano crossorigin.",
          "rel=\"preload\": descarga con prioridad alta un recurso imprescindible de la página actual antes de que el parser lo descubra tarde (por ejemplo una fuente declarada dentro del CSS o la imagen principal). Exige siempre el atributo as=\"...\" (font, image, style, script).",
          "rel=\"prefetch\": sugiere al navegador descargar con prioridad baja un recurso pensado para la siguiente navegación probable del usuario."
        ]
      },
      { type: "h2", text: "3. El elemento <base>: poder y precaución" },
      {
        type: "p",
        text: "<base href=\"https://ejemplo.com/docs/\"> fija la URL base desde la que se resuelven todas las rutas relativas del documento. Solo puede existir un <base> por página y debe ir antes de cualquier elemento con URL."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Ten cuidado con <base href=\"...\">: también afecta a los enlaces internos con almohadilla (#seccion). Si estás en /docs/guia y pusiste <base href=\"/docs/\">, un enlace <a href=\"#indice\"> intentará ir a /docs/#indice en lugar de quedarse en la página actual."
      }
    ],
    summary: [
      "rel=\"stylesheet\" enlaza hojas de estilo; rel=\"preconnect\" adelanta la conexión a orígenes críticos.",
      "rel=\"preload\" acelera recursos clave de la página actual y requiere siempre el atributo as=\"...\".",
      "rel=\"prefetch\" prepara recursos para futuras navegaciones con prioridad baja.",
      "Puede haber un único <base> en <head>, pero afecta incluso a los enlaces de fragmento (#id)."
    ],
    exercises: {
      topicId: "metadatos-y-seo/recursos-en-head",
      quiz: {
        title: "Recursos y pistas en <head>",
        questions: [
          {
            prompt: "¿Qué atributo obligatorio necesita <link rel=\"preload\"> para que el navegador sepa qué tipo de recurso descarga y con qué prioridad?",
            options: ["media", "as", "sizes"],
            correctIndex: 1,
            explanation: "Sin as=\"image\", as=\"font\", as=\"style\", etc., el navegador no puede asignar prioridad ni cabeceras correctas (y puede descargarlo dos veces)."
          },
          {
            prompt: "¿Cuántos elementos <base> puede tener un documento HTML válido?",
            options: [
              "Como máximo uno, dentro de <head>",
              "Uno por cada <section>",
              "Tantos como rutas relativas existan"
            ],
            correctIndex: 0,
            explanation: "El estándar HTML permite un único <base> con href o target en <head>."
          }
        ]
      },
      order: {
        title: "Prioridad de recursos en <head>",
        instruction: "Ordena estas etiquetas desde la conexión temprana al servidor de fuentes hasta la hoja de estilos.",
        items: [
          "<link rel=\"stylesheet\" href=\"/estilos.css\">",
          "<link rel=\"preload\" href=\"/fuente.woff2\" as=\"font\" type=\"font/woff2\" crossorigin>",
          "<link rel=\"preconnect\" href=\"https://cdn.ejemplo.com\" crossorigin>"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Primero se establece la conexión temprana (preconnect), luego se precarga el archivo crítico (preload) y se enlaza el CSS."
      },
      detective: {
        title: "Preload ignorado o duplicado",
        symptom: "La herramienta de rendimiento avisa de que el <link rel=\"preload\"> de la imagen principal no tiene definido el tipo de recurso.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Portada</title>",
          "  <link rel=\"preload\" href=\"/img/heroe.webp\">",
          "  <link rel=\"stylesheet\" href=\"/app.css\">",
          "</head>"
        ],
        bugLineIndex: 3,
        hint: "Falta indicar al navegador qué clase de archivo está precargando.",
        fixes: [
          "Añadir as=\"image\" al <link rel=\"preload\">",
          "Cambiar rel=\"preload\" por rel=\"icon\"",
          "Mover el enlace debajo de </body>"
        ],
        correctFixIndex: 0,
        explanation: "Todo <link rel=\"preload\"> debe especificar as=\"...\" (en este caso as=\"image\")."
      },
      lab: {
        title: "Acelera fuentes y estilos desde <head>",
        instruction: "Añade en <head>: un preconnect hacia https://fonts.gstatic.com con crossorigin, un preload de /fuente.woff2 con as=\"font\" y crossorigin, y una hoja de estilos rel=\"stylesheet\".",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Tipografía rápida</title>
</head>`,
        rules: [
          { label: "Tiene <link rel=\"preconnect\"> con href", type: "attr", selector: "head link[rel=\"preconnect\"]", attr: "href" },
          { label: "Preconnect incluye crossorigin", type: "selector", selector: "head link[rel=\"preconnect\"][crossorigin]" },
          { label: "Tiene <link rel=\"preload\"> con as=\"font\"", type: "attr", selector: "head link[rel=\"preload\"]", attr: "as", value: "font" },
          { label: "Preload incluye crossorigin", type: "selector", selector: "head link[rel=\"preload\"][crossorigin]" },
          { label: "Enlaza <link rel=\"stylesheet\"> con href", type: "attr", selector: "head link[rel=\"stylesheet\"]", attr: "href" }
        ],
        hints: [
          "Escribe <link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>.",
          "Escribe <link rel=\"preload\" href=\"/fuente.woff2\" as=\"font\" type=\"font/woff2\" crossorigin> y <link rel=\"stylesheet\" href=\"/estilos.css\">."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Tipografía rápida</title>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" href="/fuente.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/estilos.css">
</head>`,
        solutionNote: "Al combinar preconnect, preload con as=\"font\" y crossorigin, las fuentes llegan listas mucho antes."
      }
    }
  },

  "metadatos-y-seo/datos-estructurados-json-ld": {
    lead: "Los buscadores entienden mucho mejor tu página cuando, además de HTML semántico, incluyes una ficha estructurada con vocabulario Schema.org usando JSON-LD dentro de <head>.",
    blocks: [
      { type: "h2", text: "1. ¿Qué es JSON-LD y cómo encaja en HTML?" },
      {
        type: "p",
        text: "JSON-LD (JSON for Linking Data) permite describir de forma explícita si una página trata de un artículo, un curso, una receta o un evento. En HTML se inserta dentro de un elemento <script type=\"application/ld+json\">: ese tipo MIME especial indica al navegador que NO debe ejecutarlo como JavaScript, sino exponerlo como bloque de datos para motores de búsqueda."
      },
      {
        type: "code",
        filename: "json-ld.html",
        text: `<head>
  <meta charset="utf-8">
  <title>Cómo hacer masa madre · Panadería</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Cómo hacer masa madre en cinco días",
    "inLanguage": "es",
    "datePublished": "2026-04-10",
    "author": {
      "@type": "Person",
      "name": "Lucía Méndez"
    }
  }
  </script>
</head>`
      },
      { type: "h2", text: "2. JSON-LD frente a Microdata" },
      {
        type: "p",
        text: "Antes de JSON-LD se usaba mucho Microdata, que añade atributos como itemscope, itemtype e itemprop directamente sobre las etiquetas visibles del <body>. Sigue siendo válido en HTML, pero acopla los datos de SEO a la estructura visual del diseño."
      },
      {
        type: "ul",
        items: [
          "JSON-LD separa los datos del marcado visual: puedes rediseñar tarjetas o mover elementos del <body> sin romper tus datos estructurados.",
          "Es el formato recomendado oficialmente por los principales buscadores por su legibilidad y facilidad para anidar autores, fechas o valoraciones.",
          "Regla de oro: nunca declares en JSON-LD precios, reseñas o fechas que no aparezcan realmente en el contenido visible de la página."
        ]
      }
    ],
    summary: [
      "JSON-LD usa <script type=\"application/ld+json\"> con vocabulario de https://schema.org.",
      "Gracias a type=\"application/ld+json\", el navegador lo trata como bloque de datos y no como JavaScript ejecutable.",
      "Frente a Microdata (itemscope/itemprop en el <body>), JSON-LD mantiene limpio el marcado visual.",
      "Los datos estructurados deben coincidir siempre con lo que el usuario ve en la página."
    ],
    exercises: {
      topicId: "metadatos-y-seo/datos-estructurados-json-ld",
      quiz: {
        title: "JSON-LD y Schema.org",
        questions: [
          {
            prompt: "¿Qué atributo hace que el navegador trate un <script> como bloque de datos JSON-LD y no como código JavaScript?",
            options: [
              "type=\"application/ld+json\"",
              "rel=\"schema\"",
              "data-format=\"json\""
            ],
            correctIndex: 0,
            explanation: "Cuando type es application/ld+json, el parser HTML guarda el texto como datos sin ejecutarlo."
          },
          {
            prompt: "¿Cuál es la principal ventaja práctica de JSON-LD frente a Microdata?",
            options: [
              "No hace falta declarar @context ni @type",
              "Desacopla los datos estructurados del marcado visual de <body>",
              "Reemplaza a <meta charset=\"utf-8\">"
            ],
            correctIndex: 1,
            explanation: "Puedes reorganizar el HTML visible sin tener que reescribir atributos itemprop repartidos por todo el árbol."
          }
        ]
      },
      order: {
        title: "Estructura básica de un bloque JSON-LD",
        instruction: "Ordena las líneas para formar un bloque JSON-LD válido en <head>.",
        items: [
          "  \"headline\": \"Introducción a HTML5\"",
          "  \"@type\": \"Article\",",
          "<script type=\"application/ld+json\">",
          "  \"@context\": \"https://schema.org\",",
          "}</script>"
        ],
        correctOrder: [2, 3, 1, 0, 4],
        explanation: "Tras abrir <script type=\"application/ld+json\"> (y la llave {), se declaran @context, @type y las propiedades del esquema."
      },
      detective: {
        title: "Error de sintaxis por tipo de script equivocado",
        symptom: "La consola del navegador lanza un SyntaxError intentando ejecutar el objeto JSON-LD como JavaScript.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Curso de accesibilidad</title>",
          "  <script type=\"text/javascript\">",
          "    { \"@context\": \"https://schema.org\", \"@type\": \"Course\", \"name\": \"A11y\" }",
          "  </script>",
          "</head>"
        ],
        bugLineIndex: 3,
        hint: "Revisa el atributo type del elemento <script>.",
        fixes: [
          "Cambiar type=\"text/javascript\" por type=\"application/ld+json\"",
          "Quitar @context del objeto",
          "Cambiar <script> por <meta>"
        ],
        correctFixIndex: 0,
        explanation: "Solo type=\"application/ld+json\" evita que el motor JS intente ejecutar el JSON como script."
      },
      lab: {
        title: "Añade datos estructurados Schema.org de un artículo",
        instruction: "Inserta en <head> un <script type=\"application/ld+json\"> que incluya \"@context\": \"https://schema.org\", \"@type\": \"Article\" y \"headline\".",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Guía de etiquetas</title>
</head>`,
        rules: [
          { label: "Incluye <script type=\"application/ld+json\"> en <head>", type: "selector", selector: "head script[type=\"application/ld+json\"]" },
          { label: "Declara @context con schema.org", type: "text", selector: "script[type=\"application/ld+json\"]", expectedText: "https://schema.org" },
          { label: "Declara @type \"Article\"", type: "text", selector: "script[type=\"application/ld+json\"]", expectedText: "\"Article\"" },
          { label: "Incluye la propiedad \"headline\"", type: "text", selector: "script[type=\"application/ld+json\"]", expectedText: "\"headline\"" }
        ],
        hints: [
          "Abre <script type=\"application/ld+json\"> dentro de <head>.",
          "Escribe un objeto JSON válido con \"@context\": \"https://schema.org\", \"@type\": \"Article\" y \"headline\": \"Guía de etiquetas\"."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Guía de etiquetas</title>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Guía de etiquetas HTML5",
    "inLanguage": "es"
  }
  </script>
</head>`,
        solutionNote: "Los buscadores ya pueden leer el tipo de recurso y su titular directamente desde el <head>."
      }
    }
  },

  "metadatos-y-seo/reto-de-marcado": {
    lead: "Cierre de la Sección 2: reúne codificación, viewport accesible, SEO técnico, Open Graph, íconos modernos y datos estructurados en un <head> listo para producción.",
    blocks: [
      { type: "h2", text: "Checklist de un <head> profesional" },
      {
        type: "p",
        text: "En proyectos reales es habitual encontrar cabeceras incompletas, con viewport que bloquea el zoom, og:title usando name en vez de property o sin enlace canónico. En esta lección pondrás a prueba todo lo visto en la sección."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Recuerda el orden lógico: codificación y viewport arriba, título y metadatos SEO después, tarjetas sociales, íconos/manifest y al final pistas de rendimiento o JSON-LD."
      }
    ],
    summary: [
      "charset=\"utf-8\", viewport sin bloquear el zoom y <title> único abren cualquier documento.",
      "description y link rel=\"canonical\" orientan a buscadores; og:* y twitter:card preparan vistas previas.",
      "favicon.svg, theme-color, manifest y JSON-LD completan una cabecera moderna y mantenible."
    ],
    exercises: {
      topicId: "metadatos-y-seo/reto-de-marcado",
      quiz: {
        title: "Repaso integral de Sección 2",
        questions: [
          {
            prompt: "¿Cuál de estas etiquetas está escrita correctamente según el estándar actual?",
            options: [
              "<meta name=\"og:image\" content=\"/cover.png\">",
              "<meta property=\"og:image\" content=\"https://ejemplo.com/cover.png\">",
              "<meta name=\"viewport\" content=\"width=device-width, user-scalable=no\">"
            ],
            correctIndex: 1,
            explanation: "Open Graph usa property y URL absoluta; además nunca debe bloquearse el zoom en viewport."
          },
          {
            prompt: "¿Qué pareja de atributos necesita <link rel=\"preload\"> para precargar una fuente WOFF2?",
            options: [
              "as=\"font\" y crossorigin",
              "rel=\"preconnect\" y sizes=\"32x32\"",
              "media=\"screen\" y charset=\"utf-8\""
            ],
            correctIndex: 0,
            explanation: "Las fuentes precargadas requieren as=\"font\" y crossorigin para evitar descargas duplicadas."
          }
        ]
      },
      order: {
        title: "Orden de producción en <head>",
        instruction: "Ordena las secciones de un <head> desde la codificación inicial hasta los datos estructurados.",
        items: [
          "<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">",
          "<meta name=\"description\" content=\"Guía práctica de HTML.\">",
          "<script type=\"application/ld+json\">{\"@context\":\"https://schema.org\"}</script>",
          "<meta charset=\"utf-8\">",
          "<meta property=\"og:title\" content=\"Guía práctica de HTML\">"
        ],
        correctOrder: [3, 1, 4, 0, 2],
        explanation: "Primero charset, luego descripción SEO, tarjetas Open Graph, íconos y por último JSON-LD."
      },
      detective: {
        title: "Auditoría de <head> con varios fallos",
        symptom: "Aunque el título y la descripción están bien, una auditoría automática marca un error grave de accesibilidad móvil.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1, maximum-scale=1\">",
          "  <title>Taller de cerámica</title>",
          "  <meta name=\"description\" content=\"Clases semanales de torno y esmaltado.\">",
          "  <link rel=\"canonical\" href=\"https://taller.example/clases\">",
          "</head>"
        ],
        bugLineIndex: 2,
        hint: "Mira el límite de escala dentro del atributo content del viewport.",
        fixes: [
          "Eliminar maximum-scale=1 para permitir que el usuario haga zoom libremente",
          "Quitar <link rel=\"canonical\">",
          "Cambiar charset=\"utf-8\" por latin1"
        ],
        correctFixIndex: 0,
        explanation: "maximum-scale=1 impide ampliar el texto en móviles igual que user-scalable=no."
      },
      lab: {
        title: "Reto integrador: <head> completo de producción",
        instruction: "Completa el <head> con: charset=\"utf-8\", viewport estándar, <title>, description, canonical, og:title, favicon SVG y un <script type=\"application/ld+json\"> con \"https://schema.org\".",
        initialCode: `<head>
  <title>Artículo técnico</title>
</head>`,
        rules: [
          { label: "Incluye <meta charset=\"utf-8\">", type: "attr", selector: "head meta[charset]", attr: "charset", value: "utf-8" },
          { label: "Incluye viewport estándar", type: "attr", selector: "head meta[name=\"viewport\"]", attr: "content", value: "width=device-width, initial-scale=1" },
          { label: "Incluye <meta name=\"description\">", type: "attr", selector: "head meta[name=\"description\"]", attr: "content" },
          { label: "Incluye <link rel=\"canonical\">", type: "attr", selector: "head link[rel=\"canonical\"]", attr: "href" },
          { label: "Incluye property=\"og:title\"", type: "attr", selector: "head meta[property=\"og:title\"]", attr: "content" },
          { label: "Incluye favicon SVG", type: "attr", selector: "head link[rel=\"icon\"][type=\"image/svg+xml\"]", attr: "href" },
          { label: "Incluye JSON-LD con schema.org", type: "text", selector: "head script[type=\"application/ld+json\"]", expectedText: "https://schema.org" }
        ],
        hints: [
          "Empieza añadiendo <meta charset=\"utf-8\"> y <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"> antes de <title>.",
          "Añade description, canonical, og:title y <link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">.",
          "Cierra con <script type=\"application/ld+json\">{\"@context\":\"https://schema.org\",\"@type\":\"Article\",\"headline\":\"Artículo técnico\"}</script>."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Artículo técnico · domina-html</title>
  <meta name="description" content="Aprende a configurar un head HTML5 completo para SEO, redes y dispositivos.">
  <link rel="canonical" href="https://domina-html.pages.dev/metadatos-y-seo/reto-de-marcado">
  <meta property="og:title" content="Artículo técnico · domina-html">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Artículo técnico"
  }
  </script>
</head>`,
        solutionNote: "¡Sección 2 completada! Tu <head> ya cumple con estándares modernos de codificación, SEO, redes sociales y datos estructurados."
      }
    }
  }
};
