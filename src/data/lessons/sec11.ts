import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC11_LESSONS: Record<string, LessonContent> = {
  "embebidos-y-puente-css-js/iframe-sandbox-y-seguridad": {
    lead: "Incrustar mapas, demos o documentos de terceros dentro de tu página abre la puerta a código ajeno: aprende a encerrar cada <iframe> en una caja de arena segura.",
    blocks: [
      { type: "h2", text: "1. Por qué un <iframe> necesita límites" },
      {
        type: "p",
        text: "Un <iframe> inserta un documento HTML completo dentro del tuyo. Si incrustas contenido externo sin restricciones, esa página podría lanzar ventanas emergentes, enviar formularios ocultos o intentar redirigir tu pestaña principal."
      },
      { type: "h2", text: "2. El escudo principal: sandbox" },
      {
        type: "p",
        text: "Cuando añades el atributo booleano sandbox (vacío), el navegador aplica el aislamiento máximo: bloquea JavaScript, formularios, ventanas emergentes y acceso al origen. A partir de esa base cerrada, solo habilitas los permisos mínimos que necesites."
      },
      {
        type: "ul",
        items: [
          "allow-scripts: permite ejecutar JavaScript dentro del iframe (pero sigue aislado de tu documento si no comparten origen).",
          "allow-forms: habilita el envío de formularios dentro del marco incrustado.",
          "allow-popups: autoriza abrir enlaces en ventanas o pestañas nuevas cuando el embebido lo requiere.",
          "allow-same-origin: permite que el documento incrustado conserve su propio origen (cookies y almacenamiento)."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Nunca combines allow-scripts y allow-same-origin en contenido externo o editable por usuarios: si el documento incrustado comparte origen contigo, su propio script podría eliminar el atributo sandbox del iframe y anular la protección."
      },
      { type: "h2", text: "3. HTML directo con srcdoc, permisos allow y carga diferida" },
      {
        type: "code",
        filename: "iframe-seguro.html",
        text: `<iframe
  title="Vista previa aislada de tarjeta"
  sandbox="allow-scripts"
  srcdoc="<h1>Demo segura</h1><p>Este HTML vive aislado dentro del marco.</p>"
  allow="fullscreen"
  referrerpolicy="no-referrer"
  loading="lazy"
  width="600"
  height="320"
></iframe>`
      },
      {
        type: "ul",
        items: [
          "title: obligatorio para accesibilidad; describe al lector de pantalla qué contiene el iframe.",
          "srcdoc: inyecta HTML en línea directamente desde el atributo, sin hacer otra petición de red.",
          "allow: concede permisos específicos de capacidades del navegador (como fullscreen o clipboard-write).",
          "loading=\"lazy\": retrasa la descarga del iframe hasta que el usuario se acerca haciendo scroll."
        ]
      },
      { type: "h2", text: "4. Otros embebidos: <object> y <embed>" },
      {
        type: "p",
        text: "<embed> y <object> nacieron para plugins como Flash, que ya no existen. Hoy <object> todavía sirve para incrustar un PDF, y su ventaja es que admite contenido de respaldo dentro: si el navegador no puede mostrar el archivo, enseña ese contenido. <embed> no tiene respaldo, así que conviene evitarlo. Para casi todo lo demás usa <iframe>, <img>, <video> o <audio>."
      },
      {
        type: "code",
        filename: "object-pdf.html",
        text: `<object data="/docs/reglamento.pdf" type="application/pdf" width="100%" height="600">
  <p>Tu navegador no puede mostrar el PDF. <a href="/docs/reglamento.pdf" download>Descarga el reglamento (PDF, 240 KB)</a>.</p>
</object>`
      }
    ],
    summary: [
      "Todo <iframe> debe llevar un atributo title descriptivo para lectores de pantalla.",
      "sandbox sin valor aplica aislamiento máximo; evita combinar allow-scripts y allow-same-origin.",
      "srcdoc permite incrustar HTML aislado en línea y loading=\"lazy\" ahorra ancho de banda.",
      "<object> puede incrustar un PDF con contenido de respaldo; <embed> no lo tiene y conviene evitarlo."
    ],
    exercises: {
      topicId: "embebidos-y-puente-css-js/iframe-sandbox-y-seguridad",
      quiz: {
        title: "Seguridad y atributos de <iframe>",
        questions: [
          {
            prompt: "¿Qué ocurre si escribes <iframe sandbox src=\"...\"> sin ningún permiso adicional?",
            options: [
              "Se bloquean scripts, formularios, popups y acceso a origen por defecto",
              "El iframe deja de mostrarse en pantalla",
              "Se permite todo excepto las imágenes"
            ],
            correctIndex: 0,
            explanation: "Un sandbox vacío aplica el nivel más estricto de restricciones hasta que añadas tokens concretos."
          },
          {
            prompt: "¿Por qué es peligroso juntar allow-scripts y allow-same-origin en un iframe?",
            options: [
              "Porque desactiva el atributo loading=\"lazy\"",
              "Porque el contenido incrustado podría usar JS para quitarse su propio sandbox si comparte origen",
              "Porque impide usar el atributo title"
            ],
            correctIndex: 1,
            explanation: "Combinar ambos permisos permite al script del iframe acceder al elemento padre cuando comparten origen y burlar la caja de arena."
          }
        ]
      },
      order: {
        title: "Configura un embebido seguro paso a paso",
        instruction: "Ordena los atributos desde la identidad accesible hasta la optimización de carga.",
        items: [
          "loading=\"lazy\"",
          "sandbox",
          "title=\"Mapa de la sede\"",
          "srcdoc=\"<p>Mapa cargado</p>\""
        ],
        correctOrder: [2, 1, 3, 0],
        explanation: "Primero aseguras el nombre accesible (title), luego el aislamiento (sandbox), el contenido (srcdoc) y la carga diferida (loading)."
      },
      detective: {
        title: "Caja de arena perforada",
        symptom: "La auditoría de seguridad señala que este iframe permite anular su propio aislamiento.",
        lines: [
          "<section>",
          "  <h2>Vista previa</h2>",
          "  <iframe title=\"Editor\" sandbox=\"allow-scripts allow-same-origin\" srcdoc=\"<p>Hola</p>\"></iframe>",
          "</section>"
        ],
        bugLineIndex: 2,
        hint: "Revisa los dos tokens que se combinaron dentro de sandbox.",
        fixes: [
          "Dejar sandbox=\"allow-scripts\" (o sandbox vacío) sin allow-same-origin",
          "Quitar el atributo title",
          "Cambiar srcdoc por alt"
        ],
        correctFixIndex: 0,
        explanation: "Evita combinar allow-scripts y allow-same-origin en el mismo sandbox para mantener el aislamiento real."
      },
      lab: {
        title: "Aísla un <iframe> accesible y diferido",
        instruction: "Configura el <iframe> con title descriptivo, sandbox vacío (aislamiento total), srcdoc con HTML de prueba y loading=\"lazy\".",
        initialCode: `<iframe src="https://ejemplo.com/widget"></iframe>`,
        rules: [
          { label: "Incluye atributo title no vacío", type: "attr", selector: "iframe", attr: "title" },
          { label: "Activa sandbox vacío de máximo aislamiento", type: "attr", selector: "iframe", attr: "sandbox", value: "" },
          { label: "No combina allow-scripts ni allow-same-origin", type: "forbidSelector", selector: "iframe[sandbox*='allow-scripts'][sandbox*='allow-same-origin']" },
          { label: "Usa srcdoc para incrustar HTML directo", type: "attr", selector: "iframe", attr: "srcdoc" },
          { label: "Incluye loading=\"lazy\"", type: "attr", selector: "iframe", attr: "loading", value: "lazy" }
        ],
        hints: [
          "Añade title=\"Demo segura\" y sandbox sin valor.",
          "Añade srcdoc=\"<p>Contenido aislado</p>\" y loading=\"lazy\"."
        ],
        solution: `<iframe title="Demo segura" sandbox srcdoc="<p>Contenido aislado</p>" loading="lazy"></iframe>`,
        solutionNote: "Con sandbox vacío, title, srcdoc y loading=\"lazy\" obtienes un embebido accesible, aislado y ligero."
      }
    }
  },

  "embebidos-y-puente-css-js/conectar-css-con-html": {
    lead: "HTML define qué es cada bloque y CSS decide su aspecto. Conectar ambas capas de forma limpia mantiene tu marcado ligero y fácil de rediseñar.",
    blocks: [
      { type: "h2", text: "1. La vía recomendada: <link rel=\"stylesheet\"> en <head>" },
      {
        type: "p",
        text: "En proyectos reales, guarda tus reglas visuales en un archivo .css separado y enlázalo dentro de <head>. Así el navegador descarga la hoja antes de pintar la página y la guarda en caché para todas las rutas del sitio."
      },
      {
        type: "code",
        filename: "puente-css.html",
        text: `<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Catálogo · Taller</title>
  <link rel="stylesheet" href="/css/estilos.css">
  <link rel="stylesheet" href="/css/impresion.css" media="print">
</head>
<body>
  <main>
    <article class="tarjeta-producto">
      <h2>Cuaderno cosido</h2>
      <p class="precio-destacado">14 €</p>
    </article>
  </main>
</body>`
      },
      { type: "h2", text: "2. <link>, <style> o atributo style=\"\": cuándo usar cada uno" },
      {
        type: "ul",
        items: [
          "<link rel=\"stylesheet\" href=\"...\">: estándar para producción; separa código, aprovecha caché y evita parpadeos sin estilo.",
          "<style> en <head>: útil para prototipos de un solo archivo o CSS crítico muy breve.",
          "Atributo style=\"...\" en etiquetas: mezcla diseño dentro del HTML y dificulta cambios globales; evítalo salvo valores dinámicos puntuales."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Elige nombres de class basados en el papel del elemento (class=\"aviso-error\"), no en su apariencia (class=\"texto-rojo\"). Si mañana cambias el color en CSS, el HTML seguirá teniendo sentido."
      }
    ],
    summary: [
      "Conecta CSS externo con <link rel=\"stylesheet\" href=\"...\"> dentro de <head>.",
      "Evita el atributo style=\"\" en línea para no mezclar presentación con estructura.",
      "Usa class semánticas y reutilizables como puente limpio hacia CSS."
    ],
    exercises: {
      topicId: "embebidos-y-puente-css-js/conectar-css-con-html",
      quiz: {
        title: "Puente limpio HTML–CSS",
        questions: [
          {
            prompt: "¿Cuál es la forma estándar de enlazar una hoja de estilos externa?",
            options: [
              "<style src=\"estilos.css\"></style> en <body>",
              "<link rel=\"stylesheet\" href=\"estilos.css\"> dentro de <head>",
              "<a rel=\"css\" href=\"estilos.css\">"
            ],
            correctIndex: 1,
            explanation: "<link rel=\"stylesheet\"> en <head> permite descubrir y cachear la hoja desde el inicio."
          },
          {
            prompt: "¿Qué nombre de clase respeta mejor la separación de capas?",
            options: [
              "class=\"caja-azul-grande\"",
              "class=\"tarjeta-resumen\"",
              "style=\"background: blue\""
            ],
            correctIndex: 1,
            explanation: "Los nombres por propósito sobreviven a rediseños visuales sin tener que tocar el HTML."
          }
        ]
      },
      order: {
        title: "Documento mínimo con hoja externa",
        instruction: "Ordena las piezas desde el inicio del documento hasta el contenido con clase.",
        items: [
          "<body><main><p class=\"aviso\">Publicado</p></main></body>",
          "<head><meta charset=\"utf-8\"><title>Guía</title>",
          "  <link rel=\"stylesheet\" href=\"/css/base.css\"></head>",
          "<!DOCTYPE html><html lang=\"es\">"
        ],
        correctOrder: [3, 1, 2, 0],
        explanation: "Primero la raíz del documento, luego <head> con el <link rel=\"stylesheet\"> y después <body>."
      },
      detective: {
        title: "Hoja de estilos ignorada",
        symptom: "El archivo estilos.css existe en la ruta correcta, pero el navegador no aplica ninguna regla visual.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Inicio</title>",
          "  <link href=\"/css/estilos.css\">",
          "</head>"
        ],
        bugLineIndex: 3,
        hint: "Al elemento <link> le falta indicar qué relación tiene ese recurso con el documento.",
        fixes: [
          "Añadir rel=\"stylesheet\" al elemento <link>",
          "Mover <link> dentro de <body>",
          "Cambiar href por src"
        ],
        correctFixIndex: 0,
        explanation: "Sin rel=\"stylesheet\", el navegador no sabe que el archivo enlazado es una hoja de estilos CSS."
      },
      lab: {
        title: "Limpia estilos en línea y conecta CSS",
        instruction: "Enlaza /css/app.css desde <head>, elimina el atributo style del párrafo y añade una class descriptiva.",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Aviso</title>
</head>
<body>
  <main>
    <p style="color: crimson; font-weight: bold;">Mantenimiento a las 22:00</p>
  </main>
</body>`,
        rules: [
          { label: "Incluye <link rel=\"stylesheet\"> en <head> con href", type: "attr", selector: "head link[rel=\"stylesheet\"]", attr: "href" },
          { label: "No quedan atributos style en línea", type: "forbidSelector", selector: "[style]" },
          { label: "El <p> dentro de <main> tiene atributo class", type: "attr", selector: "main p", attr: "class" }
        ],
        hints: [
          "Añade <link rel=\"stylesheet\" href=\"/css/app.css\"> dentro de <head>.",
          "Quita style=\"...\" de <p> y sustitúyelo por class=\"aviso-sistema\"."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Aviso</title>
  <link rel="stylesheet" href="/css/app.css">
</head>
<body>
  <main>
    <p class="aviso-sistema">Mantenimiento a las 22:00</p>
  </main>
</body>`,
        solutionNote: "HTML quedó limpio y expresivo; toda la apariencia se controla ahora desde estilos externos."
      }
    }
  },

  "embebidos-y-puente-css-js/conectar-js-con-html": {
    lead: "Un <script> mal colocado frena la lectura del documento. Con defer, async, type=\"module\" y atributos data-* conectas interactividad sin bloquear el render ni ensuciar etiquetas.",
    blocks: [
      { type: "h2", text: "1. Por qué un <script> clásico bloquea la página" },
      {
        type: "p",
        text: "Cuando el parser HTML encuentra un <script src=\"...\"></script> sin atributos en <head>, detiene el análisis del documento hasta descargar y ejecutar ese archivo JavaScript. Para evitar pantallas en blanco, hoy dispones de tres modos no bloqueantes."
      },
      { type: "h2", text: "2. defer, async y type=\"module\"" },
      {
        type: "ul",
        items: [
          "defer: descarga el archivo en paralelo sin frenar el HTML y lo ejecuta en orden justo cuando el árbol DOM está completo. Es la opción ideal para la lógica general del sitio.",
          "async: descarga en paralelo y ejecuta en cuanto termina la descarga, sin respetar el orden respecto a otros scripts. Útil solo para piezas independientes como analítica.",
          "type=\"module\": activa módulos ES modernos (import/export) y se comporta como defer por defecto."
        ]
      },
      {
        type: "code",
        filename: "puente-js.html",
        text: `<head>
  <meta charset="utf-8">
  <title>Panel interactivo</title>
  <script defer src="/js/panel.js"></script>
  <script type="module" src="/js/graficas.mjs"></script>
</head>
<body>
  <main>
    <button type="button" data-accion="exportar" data-formato="csv">
      Exportar datos
    </button>
  </main>
</body>`
      },
      { type: "h2", text: "3. Pasa datos declarativos con data-* en vez de onclick=\"\"" },
      {
        type: "p",
        text: "Evita mezclar código JavaScript dentro de atributos HTML como onclick=\"exportar()\". En su lugar, coloca atributos data-* (por ejemplo data-accion=\"exportar\") y deja que tu script externo lea element.dataset y escuche eventos limpiamente."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "<script> NO es un elemento vacío: aunque tenga atributo src, siempre requiere la etiqueta de cierre </script>. Si la olvidas, el navegador interpretará el resto del HTML como texto de script."
      },
      { type: "h2", text: "4. Respaldo y dependencias: <noscript>, importmap, nomodule e integrity" },
      {
        type: "ul",
        items: [
          "<noscript> muestra su contenido solo cuando JavaScript está desactivado o bloqueado. Úsalo para ofrecer una alternativa útil (un enlace o una explicación), no para un simple «activa JavaScript».",
          "<script type=\"importmap\"> asigna nombres cortos a URL de módulos, para escribir import { formatear } from \"fechas\" en lugar de la ruta completa. Debe aparecer antes de los módulos que lo usan.",
          "nomodule marca un script para navegadores antiguos que no entienden type=\"module\". Hoy casi todos los navegadores soportan módulos, así que apenas se necesita.",
          "integrity con crossorigin=\"anonymous\" (Subresource Integrity) añade el hash del archivo esperado: si alguien modifica el script en el CDN, el navegador se niega a ejecutarlo."
        ]
      },
      {
        type: "code",
        filename: "script-avanzado.html",
        text: `<script type="importmap">
  { "imports": { "fechas": "/js/vendor/fechas.js" } }
</script>
<script type="module" src="/js/app.js"></script>

<script src="https://cdn.ejemplo.com/lib@2.1.0/lib.min.js"
        integrity="sha384-HASH-DEL-ARCHIVO"
        crossorigin="anonymous" defer></script>

<noscript>
  <p>El mapa interactivo necesita JavaScript. <a href="/sucursales">Consulta la lista de sucursales</a>.</p>
</noscript>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "El valor de integrity lo publica el propio CDN junto a la URL del archivo, o lo puedes calcular tú; si el archivo cambia, el hash deja de coincidir y el script no se ejecuta."
      }
    ],
    summary: [
      "Usa defer o type=\"module\" en <head> para descargar JavaScript sin bloquear el HTML.",
      "Reserva async para scripts independientes cuyo orden de ejecución no importe.",
      "Comunica datos al script con data-* y evita manejadores en línea como onclick=\"\".",
      "<noscript> ofrece una alternativa sin JavaScript, importmap da nombres cortos a los módulos e integrity bloquea scripts alterados en un CDN."
    ],
    exercises: {
      topicId: "embebidos-y-puente-css-js/conectar-js-con-html",
      quiz: {
        title: "Carga de scripts y atributos data-*",
        questions: [
          {
            prompt: "¿Qué atributo permite descargar un script en paralelo y ejecutarlo en orden tras leer todo el HTML?",
            options: ["async", "defer", "blocking"],
            correctIndex: 1,
            explanation: "defer no bloquea el análisis del HTML y respeta el orden de aparición antes de DOMContentLoaded."
          },
          {
            prompt: "¿Cuál es la ventaja principal de usar data-id=\"42\" en un <button> frente a onclick=\"abrir(42)\"?",
            options: [
              "Mantiene la lógica separada en archivos JS y permite reutilizar el comportamiento de forma limpia",
              "Hace que el botón funcione sin JavaScript",
              "Evita tener que cerrar </button>"
            ],
            correctIndex: 0,
            explanation: "data-* entrega datos declarativos mediante dataset sin incrustar código JS en el marcado."
          },
          {
            prompt: "¿Qué protege el atributo integrity en un <script> cargado desde un CDN?",
            options: [
              "Acelera la descarga del archivo",
              "Impide que se ejecute el archivo si su contenido no coincide con el hash esperado",
              "Oculta el código fuente del script"
            ],
            correctIndex: 1,
            explanation: "Subresource Integrity compara el archivo descargado con el hash declarado y lo bloquea si fue modificado."
          }
        ]
      },
      order: {
        title: "Ciclo de vida de <script defer>",
        instruction: "Ordena qué ocurre desde que el navegador lee <head> hasta que ejecuta un script con defer.",
        items: [
          "El script defer se ejecuta en orden con el DOM listo",
          "El navegador encuentra <script defer src=\"app.js\"> en <head>",
          "Termina de construir el árbol DOM del documento",
          "Descarga app.js en paralelo mientras sigue leyendo el HTML"
        ],
        correctOrder: [1, 3, 2, 0],
        explanation: "La descarga ocurre en paralelo durante el parseo y la ejecución espera a que el DOM esté construido."
      },
      detective: {
        title: "La página desapareció por completo",
        symptom: "Después de añadir un script en <head>, el navegador muestra una página totalmente en blanco.",
        lines: [
          "<head>",
          "  <meta charset=\"utf-8\">",
          "  <title>Mi sitio</title>",
          "  <script defer src=\"/js/app.js\">",
          "  <link rel=\"stylesheet\" href=\"/css/base.css\">",
          "</head>"
        ],
        bugLineIndex: 3,
        hint: "<script> nunca es autocerrado; revisa el final de la línea del script.",
        fixes: [
          "Añadir </script> al final: <script defer src=\"/js/app.js\"></script>",
          "Cambiar defer por async",
          "Quitar <meta charset=\"utf-8\">"
        ],
        correctFixIndex: 0,
        explanation: "Sin </script>, el parser sigue tratando todo el código posterior (incluido </head> y <body>) como parte del script."
      },
      lab: {
        title: "Conecta JS sin bloqueo ni onclick",
        instruction: "Añade defer al <script> en <head>, quita el atributo onclick del botón y pasa la acción mediante data-accion.",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Panel</title>
  <script src="/js/panel.js"></script>
</head>
<body>
  <button type="button" onclick="guardar()">Guardar</button>
</body>`,
        rules: [
          { label: "El <script> de <head> usa defer", type: "attr", selector: "head script[src]", attr: "defer", value: "" },
          { label: "No hay manejadores onclick en línea", type: "forbidSelector", selector: "[onclick]" },
          { label: "El botón declara data-accion", type: "attr", selector: "body button", attr: "data-accion" }
        ],
        hints: [
          "Añade defer dentro de <script defer src=\"/js/panel.js\"></script>.",
          "Cambia onclick=\"guardar()\" por data-accion=\"guardar\"."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Panel</title>
  <script defer src="/js/panel.js"></script>
</head>
<body>
  <button type="button" data-accion="guardar">Guardar</button>
</body>`,
        solutionNote: "Script no bloqueante y marcado libre de JavaScript en línea: un puente limpio hacia tu módulo."
      }
    }
  },

  "embebidos-y-puente-css-js/template-slot-y-declarative-shadow-dom": {
    lead: "HTML moderno ofrece moldes inertes con <template>, ranuras de inserción con <slot> y encapsulación instantánea desde el servidor mediante Declarative Shadow DOM.",
    blocks: [
      { type: "h2", text: "1. <template>: un molde inerte en tu documento" },
      {
        type: "p",
        text: "Un <template> clásico guarda fragmentos HTML que el navegador analiza pero no dibuja ni ejecuta al cargar. Es ideal para filas repetibles o tarjetas que JavaScript clonará más tarde."
      },
      { type: "h2", text: "2. Declarative Shadow DOM con shadowrootmode=\"open\"" },
      {
        type: "p",
        text: "Cuando añades shadowrootmode=\"open\" a un <template> colocado como hijo directo de un componente anfitrión (por ejemplo <tarjeta-aviso>), el navegador convierte automáticamente ese template en un Shadow Root encapsulado durante la lectura del HTML, sin esperar a JavaScript."
      },
      {
        type: "code",
        filename: "declarative-shadow-dom.html",
        text: `<tarjeta-aviso>
  <template shadowrootmode="open">
    <style>
      article { border: 2px solid currentColor; padding: 12px; border-radius: 8px; }
      h2 { margin: 0 0 6px; font-size: 1.1rem; }
    </style>
    <article>
      <h2><slot name="titulo">Aviso general</slot></h2>
      <slot>Sin detalles adicionales.</slot>
    </article>
  </template>

  <span slot="titulo">Mantenimiento nocturno</span>
  <p>El portal volverá a estar activo a las 02:00.</p>
</tarjeta-aviso>`
      },
      { type: "h2", text: "3. Cómo funciona <slot> como puente con el contenido real" },
      {
        type: "ul",
        items: [
          "<slot name=\"titulo\"> proyecta cualquier elemento externo que tenga el atributo slot=\"titulo\".",
          "<slot> sin atributo name funciona como ranura por defecto para los hijos sin slot asignado.",
          "El texto escrito dentro de <slot>...</slot> actúa como contenido de respaldo si nadie rellena esa ranura.",
          "Los <style> escritos dentro del <template shadowrootmode=\"open\"> quedan encapsulados y no afectan al resto de la página."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Declarative Shadow DOM permite entregar componentes web renderizados desde el servidor (SSR) con estilos aislados desde el primer pintado."
      },
      { type: "h2", text: "4. Elementos personalizados: el guion obligatorio" },
      {
        type: "p",
        text: "Las etiquetas propias como <tarjeta-perfil> se llaman elementos personalizados (custom elements). Su nombre debe empezar por una letra minúscula y contener al menos un guion: así nunca chocarán con una etiqueta que el estándar añada en el futuro, porque ninguna etiqueta oficial lleva guion. Mientras JavaScript no la registre con customElements.define(), el navegador la trata como un elemento genérico sin rol, pero con Declarative Shadow DOM su contenido ya se dibuja sin scripts."
      },
      {
        type: "code",
        filename: "custom-element.html",
        text: `<!-- Válido: minúsculas y al menos un guion -->
<tarjeta-perfil>
  <template shadowrootmode="open">
    <slot name="nombre"></slot>
  </template>
  <span slot="nombre">Ana Pérez</span>
</tarjeta-perfil>

<!-- No válidos como elementos personalizados: <tarjeta>, <TarjetaPerfil> -->`
      }
    ],
    summary: [
      "<template> almacena HTML inerte que no se muestra hasta clonarse.",
      "<template shadowrootmode=\"open\"> crea un Shadow Root encapsulado directamente desde HTML.",
      "<slot> y slot=\"nombre\" proyectan el contenido del usuario dentro del diseño aislado.",
      "Un elemento personalizado empieza por minúscula y lleva al menos un guion, como <tarjeta-perfil>."
    ],
    exercises: {
      topicId: "embebidos-y-puente-css-js/template-slot-y-declarative-shadow-dom",
      quiz: {
        title: "Plantillas, ranuras y Shadow DOM declarativo",
        questions: [
          {
            prompt: "¿Qué efecto tiene añadir shadowrootmode=\"open\" a un <template> hijo de un componente?",
            options: [
              "Oculta el componente para siempre con display: none",
              "El parser HTML adjunta automáticamente un Shadow Root encapsulado sin esperar a JavaScript",
              "Convierte el componente en un <iframe> externo"
            ],
            correctIndex: 1,
            explanation: "Declarative Shadow DOM permite inicializar el árbol encapsulado y sus estilos locales directamente al parsear el HTML."
          },
          {
            prompt: "¿Dónde se inserta <span slot=\"titulo\">Noticias</span> dentro de un Shadow DOM?",
            options: [
              "En el elemento <slot name=\"titulo\"></slot>",
              "Fuera del componente anfitrión",
              "En el último <template> del <head>"
            ],
            correctIndex: 0,
            explanation: "El atributo slot=\"titulo\" enlaza el elemento del Light DOM con la ranura <slot name=\"titulo\">."
          },
          {
            prompt: "¿Cuál de estos nombres es válido para un elemento personalizado?",
            options: [
              "<tarjeta>",
              "<tarjeta-perfil>",
              "<TarjetaPerfil>"
            ],
            correctIndex: 1,
            explanation: "El nombre debe empezar por minúscula y contener un guion; así nunca coincide con una etiqueta estándar presente o futura."
          }
        ]
      },
      order: {
        title: "Anatomía de un componente declarativo",
        instruction: "Ordena las partes de un componente con Declarative Shadow DOM de apertura a cierre.",
        items: [
          "  <span slot=\"titulo\">Alerta</span><p>Revisa tu correo.</p>",
          "  <template shadowrootmode=\"open\"><slot name=\"titulo\"></slot><slot></slot></template>",
          "</tarjeta-aviso>",
          "<tarjeta-aviso>"
        ],
        correctOrder: [3, 1, 0, 2],
        explanation: "Primero abre el anfitrión, luego declara el <template shadowrootmode=\"open\">, añade el contenido con slot y cierra el anfitrión."
      },
      detective: {
        title: "El Shadow DOM no se activa",
        symptom: "El componente muestra la plantilla sin encapsular porque usó el nombre antiguo de atributo de prototipo.",
        lines: [
          "<ficha-curso>",
          "  <template shadowroot=\"open\">",
          "    <h3><slot name=\"nombre\"></slot></h3>",
          "  </template>",
          "  <span slot=\"nombre\">HTML5 moderno</span>",
          "</ficha-curso>"
        ],
        bugLineIndex: 1,
        hint: "Revisa el nombre exacto del atributo estandarizado en HTML Living Standard.",
        fixes: [
          "Cambiar shadowroot=\"open\" por shadowrootmode=\"open\"",
          "Cambiar slot=\"nombre\" por id=\"nombre\"",
          "Mover <template> dentro de <h3>"
        ],
        correctFixIndex: 0,
        explanation: "El atributo estándar para Declarative Shadow DOM es shadowrootmode=\"open\"."
      },
      lab: {
        title: "Construye una tarjeta con Declarative Shadow DOM",
        instruction: "Dentro de <tarjeta-nota>, añade un <template shadowrootmode=\"open\"> (con <style>, <slot name=\"titulo\"> y <slot>) y un elemento hijo con slot=\"titulo\" junto al <p> existente.",
        initialCode: `<tarjeta-nota>
  <p>Recuerda validar tu marcado.</p>
</tarjeta-nota>`,
        rules: [
          { label: "Incluye <template shadowrootmode=\"open\"> hijo de <tarjeta-nota>", type: "attr", selector: "tarjeta-nota > template", attr: "shadowrootmode", value: "open" },
          { label: "Proyecta un elemento con slot=\"titulo\"", type: "attr", selector: "tarjeta-nota > [slot]", attr: "slot", value: "titulo" },
          { label: "Conserva un <p> para el contenido por defecto", type: "selector", selector: "tarjeta-nota > p" }
        ],
        hints: [
          "Escribe <template shadowrootmode=\"open\"><style>section{padding:8px;}</style><section><h2><slot name=\"titulo\"></slot></h2><slot></slot></section></template> dentro de <tarjeta-nota>.",
          "Añade <span slot=\"titulo\">Recordatorio</span> encima del <p>."
        ],
        solution: `<tarjeta-nota>
  <template shadowrootmode="open">
    <style>
      section { border: 1px solid currentColor; padding: 10px; }
    </style>
    <section>
      <h2><slot name="titulo">Nota</slot></h2>
      <slot></slot>
    </section>
  </template>
  <span slot="titulo">Recordatorio</span>
  <p>Recuerda validar tu marcado.</p>
</tarjeta-nota>`,
        solutionNote: "Ya tienes un componente encapsulado desde HTML con estilos locales, ranura con nombre y ranura por defecto."
      }
    }
  },

  "embebidos-y-puente-css-js/reto-de-marcado": {
    lead: "Integra toda la Sección 11 en un documento real: conecta CSS y JavaScript sin bloquear el render, comunica datos con data-* y aísla un embebido seguro.",
    blocks: [
      { type: "h2", text: "Checklist de integración limpia" },
      {
        type: "ul",
        items: [
          "CSS conectado con <link rel=\"stylesheet\"> en <head> y sin atributos style=\"\" en línea.",
          "JS conectado con <script defer> o <script type=\"module\"> y sin manejadores onclick=\"\".",
          "Datos de comportamiento declarados en atributos data-* sobre elementos nativos.",
          "<iframe> con title descriptivo, sandbox seguro y loading=\"lazy\"."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "En el laboratorio final deberás sanear un documento que mezcla estilos en línea, script bloqueante, onclick e iframe desprotegido."
      }
    ],
    summary: [
      "Mantén HTML libre de CSS en línea (style) y de JS en línea (onclick).",
      "Carga hojas de estilo en <head> y scripts con defer o type=\"module\".",
      "Aísla siempre contenido de terceros en <iframe> con title y sandbox seguro."
    ],
    exercises: {
      topicId: "embebidos-y-puente-css-js/reto-de-marcado",
      quiz: {
        title: "Repaso de embebidos y puente CSS/JS",
        questions: [
          {
            prompt: "¿Qué combinación evita bloquear la lectura del HTML y respeta el orden de ejecución?",
            options: [
              "<script src=\"app.js\"></script> en <head>",
              "<script defer src=\"app.js\"></script> en <head>",
              "<button onclick=\"iniciar()\">"
            ],
            correctIndex: 1,
            explanation: "defer descarga en paralelo y ejecuta el script en orden cuando el DOM termina de construirse."
          },
          {
            prompt: "¿Qué par de atributos protege mejor la privacidad y accesibilidad de un <iframe> con HTML directo?",
            options: [
              "title + sandbox (sin combinar allow-scripts y allow-same-origin)",
              "style + onclick",
              "sandbox=\"allow-scripts allow-same-origin\" sin title"
            ],
            correctIndex: 0,
            explanation: "title da contexto a lectores de pantalla y sandbox evita que el embebido rompa su aislamiento."
          }
        ]
      },
      order: {
        title: "Cabecera y cuerpo integrados",
        instruction: "Ordena los bloques para construir una página limpia conectada a CSS, JS y un embebido.",
        items: [
          "<body><main><button type=\"button\" data-accion=\"recargar\">Recargar</button>",
          "<head><meta charset=\"utf-8\"><title>Panel</title>",
          "  <iframe title=\"Gráfica\" sandbox loading=\"lazy\" srcdoc=\"<p>OK</p>\"></iframe></main></body>",
          "  <link rel=\"stylesheet\" href=\"/css/app.css\"><script defer src=\"/js/app.js\"></script></head>"
        ],
        correctOrder: [1, 3, 0, 2],
        explanation: "Primero abre <head>, enlaza CSS y script defer, luego abre <main> con el botón data-* y el iframe aislado."
      },
      detective: {
        title: "Embebido inseguro en el panel",
        symptom: "El panel enlaza bien CSS y JS, pero el informe marca el <iframe> como vulnerable y sin nombre accesible.",
        lines: [
          "<head>",
          "  <link rel=\"stylesheet\" href=\"/css/panel.css\">",
          "  <script defer src=\"/js/panel.js\"></script>",
          "</head>",
          "<body>",
          "  <iframe sandbox=\"allow-scripts allow-same-origin\" src=\"https://externo.ejemplo/widget\"></iframe>",
          "</body>"
        ],
        bugLineIndex: 5,
        hint: "Fíjate en la línea del <iframe>: falta title y los dos tokens de sandbox juntos son inseguros.",
        fixes: [
          "Añadir title=\"Widget externo\" y dejar sandbox=\"allow-scripts\" sin allow-same-origin",
          "Quitar defer del <script>",
          "Cambiar <link> por <style>"
        ],
        correctFixIndex: 0,
        explanation: "Todo <iframe> necesita title y nunca debe combinar allow-scripts con allow-same-origin."
      },
      lab: {
        title: "Reto integrador: puente limpio y embebido seguro",
        instruction: "Conecta CSS y JS sin bloqueo en <head>, limpia style y onclick, añade data-accion al botón y asegura el <iframe> con title, sandbox y loading=\"lazy\".",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Integración</title>
</head>
<body>
  <main>
    <p style="color: navy;">Panel listo</p>
    <button type="button" onclick="actualizar()">Actualizar</button>
    <iframe src="https://ejemplo.com/widget"></iframe>
  </main>
</body>`,
        rules: [
          { label: "Conecta CSS con <link rel=\"stylesheet\" href=\"...\">", type: "attr", selector: "head link[rel=\"stylesheet\"]", attr: "href" },
          { label: "Carga JS con <script defer src=\"...\">", type: "attr", selector: "head script[defer]", attr: "src" },
          { label: "Sin atributos style ni onclick en línea", type: "forbidSelector", selector: "[style], [onclick]" },
          { label: "Botón con atributo data-accion", type: "attr", selector: "main button", attr: "data-accion" },
          { label: "<iframe> con title y sandbox", type: "attr", selector: "main iframe[sandbox]", attr: "title" },
          { label: "<iframe> no combina allow-scripts y allow-same-origin", type: "forbidSelector", selector: "iframe[sandbox*='allow-scripts'][sandbox*='allow-same-origin']" }
        ],
        hints: [
          "En <head>, añade <link rel=\"stylesheet\" href=\"/css/panel.css\"> y <script defer src=\"/js/panel.js\"></script>.",
          "Quita style=\"...\" del <p> (puedes usar class=\"estado\") y cambia onclick=\"...\" por data-accion=\"actualizar\".",
          "En <iframe>, añade title=\"Widget de resumen\", sandbox y loading=\"lazy\"."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Integración</title>
  <link rel="stylesheet" href="/css/panel.css">
  <script defer src="/js/panel.js"></script>
</head>
<body>
  <main>
    <p class="estado">Panel listo</p>
    <button type="button" data-accion="actualizar">Actualizar</button>
    <iframe title="Widget de resumen" sandbox loading="lazy" src="https://ejemplo.com/widget"></iframe>
  </main>
</body>`,
        solutionNote: "¡Sección 11 superada! Tus páginas conectan CSS y JS sin frenar la carga y aíslan contenido externo."
      }
    }
  }
};
