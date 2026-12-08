import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC4_LESSONS: Record<string, LessonContent> = {
  "enlaces-y-navegacion/etiqueta-a-y-rutas": {
    lead: "La etiqueta <a> convierte documentos aislados en una red navegable. Dominar cuándo usar rutas absolutas, relativas o fragmentos (#id) evita enlaces rotos y problemas de teclado.",
    visorHeading: "En el visor: tipos de rutas y saltos internos",
    visorPresets: [
      {
        label: "Rutas y fragmentos",
        note: "Observa cómo cada href expresa un destino distinto: raíz del sitio, ruta relativa, URL externa o ancla interna.",
        code: `<nav aria-label="Navegación de ejemplo">
  <a href="/">Inicio</a>
  <a href="/temario">Temario</a>
  <a href="./contacto.html">Contacto</a>
  <a href="#preguntas">Preguntas frecuentes</a>
  <a href="https://html.spec.whatwg.org">Estándar WHATWG</a>
</nav>
<section id="preguntas">
  <h2>Preguntas frecuentes</h2>
  <p>El navegador desplaza el foco y la vista hasta este bloque.</p>
</section>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. La anatomía de <a>: sin href no hay enlace" },
      {
        type: "p",
        text: "El elemento <a> representa un hipervínculo solo cuando incluye el atributo href. Un <a> sin href deja de ser navegable con la tecla Tab y los lectores de pantalla no lo anuncian como enlace."
      },
      {
        type: "p",
        text: "El texto visible entre <a> y </a> es el nombre accesible del enlace: debe describir el destino por sí mismo («Ver tarifas de envío») en lugar de frases vacías como «Haz clic aquí» o «Leer más»."
      },
      { type: "h2", text: "2. Rutas absolutas, relativas a la raíz y relativas" },
      {
        type: "ul",
        items: [
          "URL absoluta (https://ejemplo.com/guia): apunta a un dominio externo o ruta completa con protocolo.",
          "Relativa a la raíz (/temario/html): empieza por / y parte siempre de la raíz del dominio, sin importar en qué subcarpeta estés.",
          "Relativa al documento (./guia.html o ../index.html): se resuelve respecto a la carpeta de la página actual."
        ]
      },
      { type: "h2", text: "3. Fragmentos internos con #id" },
      {
        type: "p",
        text: "Un href que empieza por # apunta al elemento del documento cuyo atributo id coincide exactamente (por ejemplo href=\"#preguntas\" con id=\"preguntas\"). También puedes combinar ruta y fragmento, como /guia#tablas."
      },
      {
        type: "code",
        filename: "enlaces-rutas.html",
        text: `<nav aria-label="Índice del artículo">
  <a href="#intro">Introducción</a>
  <a href="#ejemplos">Ejemplos</a>
</nav>

<section id="intro">
  <h2>Introducción</h2>
</section>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Si el usuario pulsa para ejecutar una acción en la misma página (abrir un menú, enviar un formulario, mostrar un modal) y no para navegar a una URL o fragmento, usa <button>, nunca <a href=\"#\">."
      }
    ],
    summary: [
      "Un <a> solo es un enlace interactivo y enfocable por teclado cuando lleva atributo href.",
      "Elige rutas relativas a la raíz (/ruta) para navegación interna estable, relativas (./ o ../) dentro de carpetas y absolutas (https://) para sitios externos.",
      "Los fragmentos (#id) enlazan directamente con un elemento que tenga ese mismo id.",
      "Redacta textos de enlace descriptivos; usa <button> para acciones y <a> para navegar."
    ],
    exercises: {
      topicId: "enlaces-y-navegacion/etiqueta-a-y-rutas",
      quiz: {
        title: "Rutas y comportamiento de <a>",
        questions: [
          {
            prompt: "¿Qué ocurre en el árbol de accesibilidad y navegación por teclado si escribes <a>Contacto</a> sin atributo href?",
            options: [
              "Sigue comportándose como un enlace normal hacia la página actual",
              "No recibe foco con Tab ni se expone como enlace interactivo",
              "Abre automáticamente /contacto"
            ],
            correctIndex: 1,
            explanation: "Según HTML Living Standard, un <a> sin href es un marcador de posición sin interactividad ni rol de enlace."
          },
          {
            prompt: "Estás en https://sitio.es/blog/2026/guia y escribes <a href=\"/temario\">Temario</a>. ¿A dónde apunta?",
            options: [
              "A https://sitio.es/blog/2026/temario",
              "A https://sitio.es/temario",
              "Da error porque falta https://"
            ],
            correctIndex: 1,
            explanation: "La barra inicial / indica una ruta relativa a la raíz del origen actual."
          }
        ]
      },
      order: {
        title: "Estructura de navegación con fragmento",
        instruction: "Ordena las líneas para crear una navegación válida hacia la sección de precios.",
        items: [
          "  <h2 id=\"precios\">Planes y precios</h2>",
          "</section>",
          "<nav aria-label=\"Secciones\"><a href=\"#precios\">Ver precios</a></nav>",
          "<section>"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "Primero el enlace con href=\"#precios\" dentro de <nav>, y después la <section> que contiene el id=\"precios\"."
      },
      detective: {
        title: "Enlace imposible de alcanzar con el teclado",
        symptom: "Un usuario que navega con la tecla Tab salta directamente del logo al contenido sin poder entrar en «Catálogo».",
        lines: [
          "<header>",
          "  <nav aria-label=\"Principal\">",
          "    <a href=\"/\">Inicio</a>",
          "    <a class=\"activo\">Catálogo</a>",
          "  </nav>",
          "</header>"
        ],
        bugLineIndex: 3,
        hint: "Compara el enlace de «Inicio» con el de «Catálogo».",
        fixes: [
          "Añadir href=\"/catalogo\" al enlace de Catálogo",
          "Quitar aria-label de <nav>",
          "Cambiar <header> por <footer>"
        ],
        correctFixIndex: 0,
        explanation: "Sin atributo href, <a> no forma parte del orden de tabulación ni funciona como enlace."
      },
      lab: {
        title: "Conecta rutas e índice interno",
        instruction: "Convierte el texto de inicio en un enlace a \"/\", añade otro enlace en <nav> hacia \"#faq\" y asigna id=\"faq\" al bloque de destino.",
        initialCode: `<nav aria-label="Principal">
  <a>Inicio</a>
</nav>
<main>
  <section>
    <h2>Preguntas frecuentes</h2>
  </section>
</main>`,
        rules: [
          { label: "Enlace hacia la raíz \"/\" dentro de <nav>", type: "attr", selector: "nav a[href=\"/\"]", attr: "href", value: "/" },
          { label: "Enlace de fragmento \"#faq\" dentro de <nav>", type: "attr", selector: "nav a[href=\"#faq\"]", attr: "href", value: "#faq" },
          { label: "Existe un elemento con id=\"faq\" en <main>", type: "selector", selector: "main #faq" },
          { label: "No quedan etiquetas <a> sin atributo href", type: "forbidSelector", selector: "a:not([href])" }
        ],
        hints: [
          "Añade href=\"/\" al enlace Inicio y agrega <a href=\"#faq\">Preguntas frecuentes</a>.",
          "Agrega id=\"faq\" a la etiqueta <section> o al <h2> dentro de <main>."
        ],
        solution: `<nav aria-label="Principal">
  <a href="/">Inicio</a>
  <a href="#faq">Preguntas frecuentes</a>
</nav>
<main>
  <section id="faq">
    <h2>Preguntas frecuentes</h2>
    <p>Respuestas sobre rutas en HTML.</p>
  </section>
</main>`,
        solutionNote: "Todos los enlaces son navegables por teclado y el fragmento #faq apunta a un destino real."
      }
    }
  },

  "enlaces-y-navegacion/target-download-rel-seguridad": {
    lead: "Abrir pestañas nuevas o iniciar descargas desde HTML exige cuidar tres atributos clave: target, download y rel, evitando sorpresas al usuario y riesgos de seguridad.",
    blocks: [
      { type: "h2", text: "1. target=\"_blank\": úsalo con criterio y avisa" },
      {
        type: "p",
        text: "Por defecto, los enlaces se abren en el contexto actual (target=\"_self\"). Usar target=\"_blank\" fuerza una pestaña o ventana nueva, lo que rompe el botón «Atrás» y puede desorientar a usuarios de lectores de pantalla o móviles. Resérvalo para casos justificados (por ejemplo, consultar documentación mientras se rellena un formulario) e indica en el texto que se abrirá en una pestaña nueva."
      },
      { type: "h2", text: "2. Seguridad y contexto con rel" },
      {
        type: "p",
        text: "Cuando un enlace abre una pestaña externa con target=\"_blank\", conviene acompañar el atributo con rel=\"noopener\" (o rel=\"noopener noreferrer\"). Aunque los navegadores modernos aplican noopener por defecto en _blank, declararlo evita que una página de terceros manipule tu ventana de origen mediante window.opener en entornos antiguos y deja clara la intención en el código."
      },
      {
        type: "ul",
        items: [
          "noopener: impide que la nueva pestaña acceda a window.opener.",
          "noreferrer: implica noopener y además oculta la cabecera HTTP Referer al destino.",
          "nofollow / ugc / sponsored: indican a buscadores relaciones editoriales o enlaces patrocinados."
        ]
      },
      { type: "h2", text: "3. Forzar descargas con download" },
      {
        type: "p",
        text: "El atributo booleano o con nombre download le pide al navegador que descargue el recurso en lugar de abrirlo en pantalla. Si le das un valor (download=\"guia-html5.pdf\"), sugiere ese nombre de archivo al guardar."
      },
      {
        type: "code",
        filename: "enlaces-seguros.html",
        text: `<p>
  Consulta la
  <a href="https://developer.mozilla.org/es/" target="_blank" rel="noopener noreferrer">
    documentación en MDN (abre en pestaña nueva)
  </a>.
</p>
<p>
  <a href="/recursos/chuleta-html5.pdf" download="chuleta-html5.pdf">
    Descargar guía rápida (PDF, 240 KB)
  </a>
</p>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Por seguridad, el atributo download solo surte efecto en URLs del mismo origen (o URLs blob:/data:). En dominios externos el navegador suele ignorar download y navegar normalmente."
      }
    ],
    summary: [
      "Evita abusar de target=\"_blank\"; cuando lo uses, avisa al usuario en el texto del enlace.",
      "Acompaña target=\"_blank\" con rel=\"noopener\" (y noreferrer si quieres omitir la URL de origen).",
      "download sugiere descargar el archivo en lugar de mostrarlo y permite proponer nombre en el mismo origen."
    ],
    exercises: {
      topicId: "enlaces-y-navegacion/target-download-rel-seguridad",
      quiz: {
        title: "target, download y rel",
        questions: [
          {
            prompt: "¿Qué protege exactamente rel=\"noopener\" en un enlace externo con target=\"_blank\"?",
            options: [
              "Cifra los archivos descargados",
              "Evita que la página abierta acceda a la referencia window.opener de tu pestaña",
              "Bloquea las cookies del sitio actual"
            ],
            correctIndex: 1,
            explanation: "noopener aísla el nuevo contexto de navegación para impedir ataques de reverse tabnabbing."
          },
          {
            prompt: "¿Cuándo respeta el navegador el nombre sugerido en download=\"factura.pdf\"?",
            options: [
              "Cuando el recurso pertenece al mismo origen (o es blob:/data:)",
              "Únicamente en dominios externos con HTTPS",
              "Solo si el enlace lleva también target=\"_blank\""
            ],
            correctIndex: 0,
            explanation: "Los navegadores restringen el renombrado y descarga forzada de download a recursos del mismo origen por seguridad."
          }
        ]
      },
      order: {
        title: "Bloque con enlace externo y descarga",
        instruction: "Ordena las líneas para cerrar primero el enlace externo seguro y después el de descarga.",
        items: [
          "  <a href=\"/manual.pdf\" download=\"manual.pdf\">Descargar manual (PDF)</a>",
          "</aside>",
          "<aside>",
          "  <a href=\"https://ejemplo.org\" target=\"_blank\" rel=\"noopener\">Referencia externa (pestaña nueva)</a>"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "El contenedor <aside> envuelve el enlace externo con rel=\"noopener\" y el enlace local con download."
      },
      detective: {
        title: "Contexto expuesto en enlace externo",
        symptom: "Una auditoría de seguridad señala que este enlace externo permite explícitamente acceso a window.opener.",
        lines: [
          "<p>",
          "  Revisa el portal asociado:",
          "  <a href=\"https://externo.example\" target=\"_blank\" rel=\"opener\">Portal externo (pestaña nueva)</a>",
          "</p>"
        ],
        bugLineIndex: 2,
        hint: "Fíjate en el valor del atributo rel.",
        fixes: [
          "Sustituir rel=\"opener\" por rel=\"noopener noreferrer\"",
          "Quitar el atributo href",
          "Añadir download al enlace externo"
        ],
        correctFixIndex: 0,
        explanation: "rel=\"opener\" desactiva la protección implícita de _blank y expone window.opener a un dominio externo."
      },
      lab: {
        title: "Asegura el enlace externo y habilita la descarga",
        instruction: "Añade rel=\"noopener\" (o noopener noreferrer) y un aviso visible de «pestaña nueva» al enlace externo, y agrega el atributo download al enlace PDF.",
        initialCode: `<aside>
  <a href="https://developer.mozilla.org" target="_blank">Documentación MDN</a>
  <a href="/archivos/guia.pdf">Descargar guía</a>
</aside>`,
        rules: [
          { label: "El enlace externo mantiene target=\"_blank\"", type: "attr", selector: "a[href^=\"https://\"]", attr: "target", value: "_blank" },
          { label: "El enlace externo incluye noopener en rel", type: "selector", selector: "a[target=\"_blank\"][rel~=\"noopener\"]" },
          { label: "El enlace externo indica «pestaña nueva» en su texto", type: "text", selector: "a[target=\"_blank\"]", expectedText: "pestaña nueva" },
          { label: "El enlace al PDF tiene el atributo download", type: "selector", selector: "a[href$=\".pdf\"][download]" }
        ],
        hints: [
          "Agrega rel=\"noopener noreferrer\" y «(pestaña nueva)» al texto del primer <a>.",
          "Agrega download=\"guia.pdf\" (o download) al segundo <a>."
        ],
        solution: `<aside>
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">Documentación MDN (abre en pestaña nueva)</a>
  <a href="/archivos/guia.pdf" download="guia.pdf">Descargar guía (PDF)</a>
</aside>`,
        solutionNote: "Enlace externo protegido e informado al usuario, más descarga directa habilitada."
      }
    }
  },

  "enlaces-y-navegacion/enlaces-especiales-y-skip-links": {
    lead: "Más allá de las páginas web, <a> activa llamadas o correos con esquemas especiales y permite a quienes usan teclado saltar bloques repetitivos al instante mediante skip links.",
    blocks: [
      { type: "h2", text: "1. Esquemas de contacto: mailto: y tel:" },
      {
        type: "p",
        text: "El esquema mailto: abre el cliente de correo del usuario y admite parámetros opcionales como ?subject=. Para teléfonos, tel: utiliza el formato internacional con prefijo de país (+34, +52, +57...) sin espacios problemáticos en el href."
      },
      {
        type: "code",
        filename: "contacto-enlaces.html",
        text: `<p>Correo: <a href="mailto:soporte@taller.es?subject=Soporte%20HTML">soporte@taller.es</a></p>
<p>Teléfono: <a href="tel:+34910001122">+34 910 00 11 22</a></p>`
      },
      { type: "h2", text: "2. Skip links: atajo vital para teclado" },
      {
        type: "p",
        text: "Quienes navegan con Tab o lectores de pantalla tendrían que recorrer decenas de enlaces de cabecera en cada nueva página si no existiera un enlace de salto (skip link). Colócalo como primer elemento enfocable dentro de <body> apuntando al id del <main>."
      },
      {
        type: "code",
        filename: "skip-link.html",
        text: `<body>
  <a class="skip-link" href="#contenido-principal">Saltar al contenido principal</a>
  <header>
    <nav aria-label="Principal">
      <a href="/">Inicio</a>
      <a href="/guia" aria-current="page">Guía</a>
    </nav>
  </header>
  <main id="contenido-principal">
    <h1>Guía de enlaces</h1>
  </main>
</body>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Usa aria-current=\"page\" en el enlace de <nav> que corresponde a la página actual: los lectores de pantalla lo anuncian como «página actual» sin depender de colores CSS."
      }
    ],
    summary: [
      "mailto: y tel: lanzan correo y llamada nativa; usa formato internacional (+código) en tel:.",
      "El skip link va primero dentro de <body> y enlaza al id de <main> (por ejemplo #contenido-principal).",
      "aria-current=\"page\" identifica la ruta activa dentro de la navegación."
    ],
    exercises: {
      topicId: "enlaces-y-navegacion/enlaces-especiales-y-skip-links",
      quiz: {
        title: "Enlaces de contacto y accesibilidad",
        questions: [
          {
            prompt: "¿En qué lugar del documento debe colocarse el skip link «Saltar al contenido principal»?",
            options: [
              "Al final de <footer>",
              "Como primer elemento enfocable dentro de <body>, antes de la navegación principal",
              "Dentro de <head> junto a <title>"
            ],
            correctIndex: 1,
            explanation: "Debe recibir el primer foco al pulsar Tab para evitar recorrer toda la cabecera repetitiva."
          },
          {
            prompt: "¿Qué comunica aria-current=\"page\" en un enlace dentro de <nav>?",
            options: [
              "Que el enlace abrirá una pestaña nueva",
              "Que ese enlace apunta a la página que el usuario está viendo ahora",
              "Que el enlace está deshabilitado"
            ],
            correctIndex: 1,
            explanation: "Las tecnologías de asistencia leen aria-current=\"page\" para indicar la ubicación actual en el menú."
          }
        ]
      },
      order: {
        title: "Secuencia accesible con skip link",
        instruction: "Ordena estos bloques para que el enlace de salto cumpla su función.",
        items: [
          "  <main id=\"contenido-principal\"><h1>Contacto</h1></main>",
          "  <header><nav aria-label=\"Principal\"><a href=\"/\">Inicio</a></nav></header>",
          "</body>",
          "<body>\n  <a href=\"#contenido-principal\">Saltar al contenido principal</a>"
        ],
        correctOrder: [3, 1, 0, 2],
        explanation: "Primero <body> con el skip link, luego <header>/<nav>, después <main id=\"contenido-principal\"> y cierre </body>."
      },
      detective: {
        title: "Teléfono que intenta abrir un archivo local",
        symptom: "Al pulsar el número de teléfono, el navegador muestra error 404 buscando una ruta relativa en lugar de abrir la app de llamadas.",
        lines: [
          "<address>",
          "  <p>Escríbenos a <a href=\"mailto:hola@ejemplo.es\">hola@ejemplo.es</a></p>",
          "  <p>Llámanos al <a href=\"+34910001122\">+34 910 00 11 22</a></p>",
          "</address>"
        ],
        bugLineIndex: 2,
        hint: "Al href del teléfono le falta el esquema del protocolo.",
        fixes: [
          "Cambiar a href=\"tel:+34910001122\"",
          "Cambiar <address> por <footer>",
          "Añadir target=\"_blank\" al enlace del teléfono"
        ],
        correctFixIndex: 0,
        explanation: "Sin el prefijo tel:, el navegador interpreta +34910001122 como una ruta de archivo relativa."
      },
      lab: {
        title: "Cabecera con skip link y contacto accesible",
        instruction: "Agrega un skip link hacia #contenido-principal antes de <header>, pon id=\"contenido-principal\" a <main>, marca /contacto con aria-current=\"page\" y añade enlaces mailto: y tel: dentro de <main>.",
        initialCode: `<body>
  <header>
    <nav aria-label="Principal">
      <a href="/">Inicio</a>
      <a href="/contacto">Contacto</a>
    </nav>
  </header>
  <main>
    <h1>Contacto</h1>
    <p>Escríbenos o llámanos.</p>
  </main>
</body>`,
        rules: [
          { label: "Skip link hacia #contenido-principal antes de <header>", type: "selector", selector: "body > a[href=\"#contenido-principal\"]" },
          { label: "El elemento <main> tiene id=\"contenido-principal\"", type: "selector", selector: "main#contenido-principal" },
          { label: "Enlace de contacto marcado con aria-current=\"page\"", type: "attr", selector: "nav a[href=\"/contacto\"]", attr: "aria-current", value: "page" },
          { label: "Incluye un enlace mailto:", type: "selector", selector: "main a[href^=\"mailto:\"]" },
          { label: "Incluye un enlace tel:", type: "selector", selector: "main a[href^=\"tel:\"]" }
        ],
        hints: [
          "Justo debajo de <body> escribe <a href=\"#contenido-principal\">Saltar al contenido principal</a> y en <main> pon id=\"contenido-principal\".",
          "Añade aria-current=\"page\" al enlace /contacto y dentro de <main> agrega un <a href=\"mailto:...\"> y un <a href=\"tel:...\">."
        ],
        solution: `<body>
  <a href="#contenido-principal">Saltar al contenido principal</a>
  <header>
    <nav aria-label="Principal">
      <a href="/">Inicio</a>
      <a href="/contacto" aria-current="page">Contacto</a>
    </nav>
  </header>
  <main id="contenido-principal">
    <h1>Contacto</h1>
    <p>Correo: <a href="mailto:hola@taller.es">hola@taller.es</a></p>
    <p>Teléfono: <a href="tel:+34910001122">+34 910 00 11 22</a></p>
  </main>
</body>`,
        solutionNote: "Has combinado navegación rápida por teclado, estado de página activa y enlaces directos de contacto."
      }
    }
  },

  "enlaces-y-navegacion/menus-migas-y-fragmentos": {
    lead: "Un sitio con varias páginas necesita decirle a cada persona dónde está y cómo volver. Un menú con aria-current, unas migas de pan bien marcadas y los enlaces a fragmentos de texto resuelven la orientación solo con HTML.",
    visorHeading: "En el visor: menú principal con página actual y migas de pan",
    visorPresets: [
      {
        label: "Migas de pan",
        note: "Fíjate en el árbol: navigation con nombre «Migas de pan» y una lista ordenada cuyo último elemento es la página actual.",
        code: `<nav aria-label="Migas de pan">
  <ol>
    <li><a href="/">Inicio</a></li>
    <li><a href="/cursos">Cursos</a></li>
    <li><a href="/cursos/html" aria-current="page">HTML5</a></li>
  </ol>
</nav>`
      },
      {
        label: "Menú con página actual",
        note: "aria-current=\"page\" hace que el lector anuncie «página actual» en el enlace activo.",
        code: `<nav aria-label="Principal">
  <ul>
    <li><a href="/">Inicio</a></li>
    <li><a href="/cursos" aria-current="page">Cursos</a></li>
    <li><a href="/contacto">Contacto</a></li>
  </ul>
</nav>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. El menú principal y la página actual" },
      {
        type: "p",
        text: "Un menú es una lista de enlaces dentro de <nav>: la <ul> le dice al lector de pantalla cuántas opciones hay. Si la página tiene más de un <nav> (menú principal, migas, pie), dale a cada uno un nombre con aria-label para distinguirlos."
      },
      {
        type: "p",
        text: "Para marcar la sección en la que está la persona, añade aria-current=\"page\" al enlace correspondiente. Una clase como class=\"activo\" solo cambia el aspecto: quien no ve la pantalla no se entera. Con aria-current el lector anuncia «página actual», y puedes usar el mismo atributo como selector en CSS: [aria-current=\"page\"]."
      },
      { type: "h2", text: "2. Migas de pan accesibles" },
      {
        type: "ul",
        items: [
          "Envuélvelas en <nav aria-label=\"Migas de pan\">: son navegación, y el nombre las distingue del menú principal.",
          "Usa una lista ordenada <ol>, porque el orden de los niveles importa (de lo general a lo concreto).",
          "El último elemento es la página actual: márcalo con aria-current=\"page\".",
          "Dibuja los separadores (›, /) con CSS y no como texto, para que el lector no lea «barra» entre cada enlace."
        ]
      },
      {
        type: "code",
        filename: "migas.html",
        text: `<nav aria-label="Migas de pan" class="migas">
  <ol>
    <li><a href="/">Inicio</a></li>
    <li><a href="/tienda">Tienda</a></li>
    <li><a href="/tienda/bicicletas">Bicicletas</a></li>
    <li><a href="/tienda/bicicletas/urbana-7v" aria-current="page">Urbana 7V</a></li>
  </ol>
</nav>`
      },
      { type: "h2", text: "3. Enlaces a una frase concreta: fragmentos de texto" },
      {
        type: "p",
        text: "Además de #id, la URL puede apuntar a un texto exacto con #:~:text=. El navegador desplaza la página hasta esa frase y la resalta, aunque no tenga id. Es ideal para citar una línea de la documentación o compartir una respuesta concreta."
      },
      {
        type: "code",
        filename: "fragmentos-de-texto.html",
        text: `<!-- Lleva a la primera aparición de «validación nativa» y la resalta -->
<a href="/guia#:~:text=validación%20nativa">Ver la validación nativa</a>

<!-- Un rango: desde «Paso 1» hasta «enviar» -->
<a href="/guia#:~:text=Paso%201,enviar">Leer los pasos</a>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Los espacios se escriben %20 y las comas que formen parte del texto, %2C. Si el texto no existe en la página, esta se abre normalmente sin error, así que no rompe nada en navegadores sin soporte. El resaltado se puede estilizar en CSS con ::target-text."
      }
    ],
    summary: [
      "Un menú es una lista de enlaces dentro de <nav>; con varios <nav>, cada uno necesita su aria-label.",
      "aria-current=\"page\" anuncia la página actual; una clase CSS solo cambia el aspecto.",
      "Las migas de pan van en <nav aria-label> con una <ol> y los separadores se dibujan con CSS.",
      "#:~:text= enlaza a una frase concreta y la resalta, aunque no tenga id."
    ],
    exercises: {
      topicId: "enlaces-y-navegacion/menus-migas-y-fragmentos",
      quiz: {
        title: "Orientarse dentro de un sitio",
        questions: [
          {
            prompt: "¿Cómo indicas de forma accesible cuál es la página actual dentro de un menú?",
            options: [
              "Con class=\"activo\" en el enlace",
              "Con aria-current=\"page\" en el enlace de la página actual",
              "Quitando el href del enlace actual sin más"
            ],
            correctIndex: 1,
            explanation: "aria-current=\"page\" se anuncia en el lector de pantalla y además sirve como selector CSS."
          },
          {
            prompt: "¿Por qué las migas de pan usan <ol> y no <ul>?",
            options: [
              "Porque <ol> es más corto de escribir",
              "Porque el orden de los niveles importa: van de lo general a lo concreto",
              "Porque <ul> no se permite dentro de <nav>"
            ],
            correctIndex: 1,
            explanation: "Cada miga es un nivel de la jerarquía; una lista ordenada comunica esa secuencia."
          },
          {
            prompt: "¿Qué hace un enlace a /guia#:~:text=formulario?",
            options: [
              "Busca un elemento con id=\"formulario\"",
              "Desplaza la página hasta la primera aparición del texto «formulario» y la resalta",
              "Abre la guía en una pestaña nueva"
            ],
            correctIndex: 1,
            explanation: "Los fragmentos de texto apuntan a un texto exacto de la página, sin necesidad de id."
          }
        ]
      },
      order: {
        title: "Migas de pan accesibles",
        instruction: "Ordena las líneas para construir unas migas de pan de tres niveles.",
        items: [
          "    <li><a href=\"/cursos/html\" aria-current=\"page\">HTML5</a></li>",
          "<nav aria-label=\"Migas de pan\">",
          "  </ol>",
          "    <li><a href=\"/\">Inicio</a></li>",
          "</nav>",
          "  <ol>",
          "    <li><a href=\"/cursos\">Cursos</a></li>"
        ],
        correctOrder: [1, 5, 3, 6, 0, 2, 4],
        explanation: "Primero <nav aria-label>, después la <ol> con los niveles de lo general a lo concreto, la página actual al final con aria-current, y se cierran </ol> y </nav>."
      },
      detective: {
        title: "El lector no sabe dónde estoy",
        symptom: "Con lector de pantalla, el menú se anuncia bien, pero nadie sabe cuál es la página actual: visualmente el enlace está resaltado en naranja.",
        lines: [
          "<nav aria-label=\"Principal\">",
          "  <ul>",
          "    <li><a href=\"/\">Inicio</a></li>",
          "    <li><a href=\"/talleres\" class=\"activo\">Talleres</a></li>",
          "    <li><a href=\"/contacto\">Contacto</a></li>",
          "  </ul>",
          "</nav>"
        ],
        bugLineIndex: 3,
        hint: "Busca el enlace que solo está marcado para la vista.",
        fixes: [
          "Añadir aria-current=\"page\" al enlace de Talleres",
          "Cambiar <ul> por <ol>",
          "Añadir title=\"Talleres\" al enlace"
        ],
        correctFixIndex: 0,
        explanation: "class=\"activo\" solo cambia el color; aria-current=\"page\" es lo que comunica la página actual a la tecnología de apoyo."
      },
      lab: {
        title: "Convierte un rastro de texto en migas de pan",
        instruction: "Transforma este rastro con separadores de texto en unas migas de pan accesibles: <nav aria-label=\"Migas de pan\">, una <ol> con al menos tres <li> enlazados y aria-current=\"page\" en el último.",
        initialCode: `<div class="migas">
  <a href="/">Inicio</a> &gt;
  <a href="/tienda">Tienda</a> &gt;
  <a href="/tienda/cascos">Cascos</a>
</div>`,
        rules: [
          { label: "Usa <nav> con aria-label", type: "attr", selector: "nav", attr: "aria-label" },
          { label: "Los niveles están en una lista ordenada dentro del <nav>", type: "selector", selector: "nav ol" },
          { label: "Hay al menos 3 <li> con enlace", type: "countAtLeast", selector: "nav ol li a", min: 3 },
          { label: "La página actual lleva aria-current=\"page\"", type: "attr", selector: "nav a", attr: "aria-current", value: "page" },
          { label: "Ya no quedan separadores dentro de un <div class=\"migas\">", type: "forbidSelector", selector: "div.migas" }
        ],
        hints: [
          "Cambia el <div> por <nav aria-label=\"Migas de pan\"> y mete cada enlace en un <li> dentro de una <ol>.",
          "Borra los &gt; y añade aria-current=\"page\" al último enlace."
        ],
        solution: `<nav aria-label="Migas de pan">
  <ol>
    <li><a href="/">Inicio</a></li>
    <li><a href="/tienda">Tienda</a></li>
    <li><a href="/tienda/cascos" aria-current="page">Cascos</a></li>
  </ol>
</nav>`,
        solutionNote: "La estructura ya comunica navegación, orden y página actual; los separadores se añadirían con CSS."
      }
    }
  },

  "enlaces-y-navegacion/reto-de-marcado": {
    lead: "Cierre de sección: audita y construye una navegación completa con skip link, estado activo, enlace externo seguro, descarga y contacto directo.",
    blocks: [
      { type: "h2", text: "Lista de verificación antes de publicar" },
      {
        type: "ul",
        items: [
          "¿El primer enlace en <body> es un skip link hacia el id de <main>?",
          "¿Todos los <a> tienen un href real y texto descriptivo?",
          "¿El enlace de la página actual usa aria-current=\"page\"?",
          "¿Los enlaces con target=\"_blank\" incluyen rel=\"noopener\" y avisan al usuario?",
          "¿Las descargas locales usan download y los contactos usan mailto:/tel:?"
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "En el Laboratorio final revisa cada condición del panel derecho; todas se evalúan directamente sobre el árbol DOM generado por tu HTML."
      }
    ],
    summary: [
      "Los enlaces deben funcionar con teclado, lector de pantalla y ratón por igual.",
      "Combina skip links, aria-current=\"page\", rel=\"noopener\" y esquemas mailto:/tel: en una arquitectura limpia."
    ],
    exercises: {
      topicId: "enlaces-y-navegacion/reto-de-marcado",
      quiz: {
        title: "Repaso integral de enlaces",
        questions: [
          {
            prompt: "¿Cuál de estos enlaces cumple mejor con accesibilidad, semántica y seguridad?",
            options: [
              "<a onclick=\"ir()\">Haz clic aquí</a>",
              "<a href=\"https://ejemplo.org/docs\" target=\"_blank\" rel=\"noopener noreferrer\">Documentación técnica (pestaña nueva)</a>",
              "<a href=\"#\" download>Descargar</a>"
            ],
            correctIndex: 1,
            explanation: "Tiene href válido, texto descriptivo, aviso de pestaña nueva y rel=\"noopener noreferrer\"."
          },
          {
            prompt: "Si una barra <nav> muestra cuatro enlaces de página, ¿cómo indicas cuál corresponde a la vista actual?",
            options: [
              "Añadiendo aria-current=\"page\" en ese enlace",
              "Quitándole el atributo href",
              "Poniendo target=\"_self\" solo en ese enlace"
            ],
            correctIndex: 0,
            explanation: "aria-current=\"page\" comunica de forma estándar cuál es la página activa manteniendo el enlace válido."
          }
        ]
      },
      order: {
        title: "Ordena una cabecera navegable completa",
        instruction: "Coloca en orden lógico desde el skip link hasta el contenido principal.",
        items: [
          "  <main id=\"contenido\"><h1>Recursos</h1></main>",
          "  <header>\n    <nav aria-label=\"Principal\"><a href=\"/\" aria-current=\"page\">Inicio</a></nav>\n  </header>",
          "</body>",
          "<body>\n  <a href=\"#contenido\">Saltar al contenido</a>"
        ],
        correctOrder: [3, 1, 0, 2],
        explanation: "Skip link primero en <body>, después <header> con <nav>, luego <main id=\"contenido\"> y cierre </body>."
      },
      detective: {
        title: "Enlace de correo mal formado en la cabecera",
        symptom: "Al pulsar el enlace de soporte, el navegador intenta cargar una página inexistente en el mismo dominio.",
        lines: [
          "<body>",
          "  <a href=\"#principal\">Saltar al contenido</a>",
          "  <main id=\"principal\">",
          "    <p>Escríbenos a <a href=\"soporte@miweb.es\">soporte@miweb.es</a>.</p>",
          "  </main>",
          "</body>"
        ],
        bugLineIndex: 3,
        hint: "Revisa el href del enlace de correo electrónico.",
        fixes: [
          "Añadir el esquema mailto:: href=\"mailto:soporte@miweb.es\"",
          "Cambiar id=\"principal\" por name=\"principal\"",
          "Quitar el skip link de la línea 2"
        ],
        correctFixIndex: 0,
        explanation: "Sin mailto:, cualquier dirección escrita en href se trata como una ruta relativa."
      },
      lab: {
        title: "Reto integrador: barra de navegación segura y accesible",
        instruction: "Construye un skip link hacia #contenido-principal, nombra el <nav> con aria-label, marca /recursos con aria-current=\"page\", convierte «Blog externo» en un enlace https:// con target=\"_blank\" y rel=\"noopener\", y agrega en <main> un enlace con download.",
        initialCode: `<body>
  <header>
    <nav>
      <a href="/">Inicio</a>
      <a href="/recursos">Recursos</a>
      <a>Blog externo</a>
    </nav>
  </header>
  <main>
    <h1>Recursos de HTML</h1>
    <p>Descarga la hoja de referencia.</p>
  </main>
</body>`,
        rules: [
          { label: "Incluye skip link hacia #contenido-principal", type: "selector", selector: "body > a[href=\"#contenido-principal\"]" },
          { label: "El <main> tiene id=\"contenido-principal\"", type: "selector", selector: "main#contenido-principal" },
          { label: "El <nav> tiene atributo aria-label no vacío", type: "attr", selector: "header nav", attr: "aria-label" },
          { label: "Enlace /recursos marcado con aria-current=\"page\"", type: "attr", selector: "nav a[href=\"/recursos\"]", attr: "aria-current", value: "page" },
          { label: "Enlace externo https:// con target=\"_blank\" y rel con noopener", type: "selector", selector: "a[href^=\"https://\"][target=\"_blank\"][rel~=\"noopener\"]" },
          { label: "Enlace dentro de <main> con atributo download", type: "selector", selector: "main a[download]" }
        ],
        hints: [
          "Añade <a href=\"#contenido-principal\">Saltar al contenido principal</a> tras <body> y id=\"contenido-principal\" en <main>.",
          "Pon aria-label=\"Principal\" en <nav> y aria-current=\"page\" en /recursos.",
          "Completa Blog externo con href=\"https://...\" target=\"_blank\" rel=\"noopener noreferrer\" y añade en <main> un <a href=\"/guia.pdf\" download>."
        ],
        solution: `<body>
  <a href="#contenido-principal">Saltar al contenido principal</a>
  <header>
    <nav aria-label="Navegación principal">
      <a href="/">Inicio</a>
      <a href="/recursos" aria-current="page">Recursos</a>
      <a href="https://html.spec.whatwg.org" target="_blank" rel="noopener noreferrer">Estándar WHATWG (pestaña nueva)</a>
    </nav>
  </header>
  <main id="contenido-principal">
    <h1>Recursos de HTML</h1>
    <p>Descarga la <a href="/docs/resumen-html5.pdf" download="resumen-html5.pdf">hoja de referencia (PDF)</a>.</p>
  </main>
</body>`,
        solutionNote: "¡Sección 4 superada! Tu navegación es accesible por teclado, clara para lectores de pantalla y segura."
      }
    }
  }
};
