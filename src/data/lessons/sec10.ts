import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC10_LESSONS: Record<string, LessonContent> = {
  "accesibilidad-desde-html/el-arbol-de-accesibilidad": {
    lead: "El navegador no solo dibuja píxeles: a partir de tu HTML construye el Árbol de Accesibilidad (AOM). Si tus etiquetas carecen de semántica, los lectores de pantalla reciben un mapa vacío.",
    visorHeading: "En el visor: semántica con rol, nombre y estado frente a sopa de <div>",
    visorPresets: [
      {
        label: "HTML accesible",
        note: "Cada elemento expone su rol (navigation, heading, link, button), nombre y estado.",
        code: `<nav aria-label="Principal">
  <h1>Panel de cursos</h1>
  <a href="/temario">Ver temario</a>
  <button type="button">Guardar progreso</button>
</nav>`
      },
      {
        label: "Sopa de <div>",
        note: "Visualmente puede parecer igual con CSS, pero para un lector de pantalla todo son contenedores genéricos sin acción.",
        code: `<div class="nav">
  <div class="titulo">Panel de cursos</div>
  <div class="enlace">Ver temario</div>
  <div class="boton">Guardar progreso</div>
</div>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Del HTML al Árbol de Accesibilidad" },
      {
        type: "p",
        text: "Cuando el navegador lee un archivo HTML crea dos árboles en paralelo: el DOM (para CSS y JavaScript) y el Árbol de Accesibilidad (AOM), que expone la interfaz a tecnologías de asistencia como lectores de pantalla (NVDA, VoiceOver, JAWS, TalkBack), control por voz o líneas braille."
      },
      { type: "h2", text: "2. La tríada de cada nodo: Rol, Nombre y Estado" },
      {
        type: "ul",
        items: [
          "Rol (Role): indica qué es el elemento (<button> → button, <a href> → link, <nav> → navigation, <h2> → heading). <div> y <span> tienen rol genérico: no comunican nada.",
          "Nombre accesible (Accessible Name): es la etiqueta que lee en voz alta el lector («Guardar», «Correo electrónico»). Nace del texto interno, del <label for>, del atributo alt en <img> o de aria-label / aria-labelledby.",
          "Estado y propiedades (States): informa si un control está marcado (checked), deshabilitado (disabled), expandido (open en <details>) o es obligatorio (required)."
        ]
      },
      {
        type: "code",
        filename: "triada-accesible.html",
        text: `<label for="buscar">Buscar lección</label>
<input id="buscar" type="search" required>
<button type="submit">Buscar</button>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "En Chrome, Edge o Firefox DevTools puedes abrir la pestaña Accessibility dentro del panel Elements para inspeccionar en tiempo real el rol, el nombre calculado y el estado de cualquier etiqueta."
      }
    ],
    summary: [
      "El navegador genera el Árbol de Accesibilidad a partir del HTML semántico.",
      "Todo nodo interactivo necesita Rol (qué es), Nombre accesible (cómo se llama) y Estado (cómo se encuentra).",
      "<div> y <span> no aportan rol ni interacción en el árbol de accesibilidad.",
      "Un <button> sin texto visible ni aria-label queda sin nombre accesible."
    ],
    exercises: {
      topicId: "accesibilidad-desde-html/el-arbol-de-accesibilidad",
      quiz: {
        title: "El árbol de accesibilidad",
        questions: [
          {
            prompt: "¿Cuáles son las tres informaciones clave que expone un control en el árbol de accesibilidad?",
            options: [
              "Color, tipografía y margen",
              "Rol, nombre accesible y estado/propiedades",
              "Etiqueta CSS, z-index y ruta del script"
            ],
            correctIndex: 1,
            explanation: "Un lector de pantalla anuncia qué es el control (rol), cómo se identifica (nombre) y su situación actual (estado)."
          },
          {
            prompt: "¿Qué ocurre en el árbol de accesibilidad si creas un botón usando <div class=\"btn\">Enviar</div>?",
            options: [
              "Se anuncia automáticamente como botón interactivo",
              "Aparece como un contenedor genérico sin rol de botón ni soporte de teclado",
              "El navegador lo reemplaza por <button> al cargar"
            ],
            correctIndex: 1,
            explanation: "Un <div> carece de rol semántico y no entra en el orden de tabulación del teclado."
          }
        ]
      },
      order: {
        title: "Del código a la tecnología de asistencia",
        instruction: "Ordena las etapas desde que escribes el archivo hasta que el usuario escucha el contenido.",
        items: [
          "Árbol de accesibilidad (Rol, Nombre, Estado)",
          "Archivo HTML semántico",
          "Lector de pantalla / control por voz",
          "Árbol DOM"
        ],
        correctOrder: [1, 3, 0, 2],
        explanation: "El navegador parsea el HTML al DOM, deriva el árbol de accesibilidad y lo expone al lector de pantalla."
      },
      detective: {
        title: "Botón invisible para teclado y lector",
        symptom: "Un usuario que navega con lector de pantalla escucha «Publicar» como texto plano, sin saber que es un botón clickable.",
        lines: [
          "<footer class=\"acciones\">",
          "  <div class=\"boton-primario\" onclick=\"enviar()\">",
          "    Publicar comentario",
          "  </div>",
          "</footer>"
        ],
        bugLineIndex: 1,
        hint: "Un <div> con onclick no tiene rol de botón ni es enfocable por teclado.",
        fixes: [
          "Sustituir <div ...> por <button type=\"button\" onclick=\"enviar()\">Publicar comentario</button>",
          "Añadir class=\"button\" al <div>",
          "Cambiar <footer> por <div>"
        ],
        correctFixIndex: 0,
        explanation: "<button type=\"button\"> otorga automáticamente rol button, foco con Tab y activación con Enter o Espacio."
      },
      lab: {
        title: "Reemplaza una sopa de <div> por semántica real",
        instruction: "Convierte el bloque en una navegación accesible con <nav aria-label=\"Principal\">, un encabezado <h1>, un enlace <a href=\"/inicio\"> y un <button type=\"button\">.",
        initialCode: `<div class="nav">
  <div class="titulo">Panel</div>
  <div class="enlace">Inicio</div>
  <div class="accion">Guardar</div>
</div>`,
        rules: [
          { label: "Usa <nav> con atributo aria-label", type: "attr", selector: "nav", attr: "aria-label" },
          { label: "Incluye un encabezado <h1>", type: "selector", selector: "h1" },
          { label: "Incluye un enlace <a href=\"...\"> dentro de <nav>", type: "attr", selector: "nav a", attr: "href" },
          { label: "Usa <button type=\"button\"> real", type: "attr", selector: "button", attr: "type", value: "button" }
        ],
        hints: [
          "Cambia el <div class=\"nav\"> por <nav aria-label=\"Principal\">.",
          "Reemplaza los div internos por <h1>, <a href=\"/inicio\"> y <button type=\"button\">."
        ],
        solution: `<nav aria-label="Principal">
  <h1>Panel</h1>
  <a href="/inicio">Inicio</a>
  <button type="button">Guardar</button>
</nav>`,
        solutionNote: "Ahora el árbol de accesibilidad expone un landmark navigation, un heading, un link y un button."
      }
    }
  },

  "accesibilidad-desde-html/foco-teclado-y-tabindex": {
    lead: "Millones de personas navegan la web sin ratón: usan Tab, Enter, Espacio o lectores de pantalla. HTML nativo ya gestiona el foco si respetas el orden del documento y sabes cuándo usar (y cuándo evitar) tabindex.",
    blocks: [
      { type: "h2", text: "1. Qué elementos reciben foco de teclado de forma nativa" },
      {
        type: "p",
        text: "Al pulsar Tab, el navegador recorre en el orden exacto del HTML todos los elementos interactivos nativos: <a href=\"...\"> (si falta href no es enfocable), <button>, <input>, <select>, <textarea>, <summary> y elementos con contenteditable."
      },
      { type: "h2", text: "2. Los tres valores de tabindex" },
      {
        type: "ul",
        items: [
          "tabindex=\"0\": inserta un elemento no interactivo en el flujo natural de Tab. Úsalo solo en casos muy puntuales (como un componente personalizado complejo que ya implementa rol y teclas).",
          "tabindex=\"-1\": mantiene el elemento fuera del recorrido de Tab, pero permite enfocarlo por programa (elemento.focus()) o mediante un enlace de salto como <a href=\"#contenido-principal\">.",
          "tabindex=\"1\" o mayor (antipatrón): fuerza un orden artificial distinto al del DOM. Rompe la navegación lógica y confunde por completo a quien navega con teclado."
        ]
      },
      {
        type: "code",
        filename: "skip-link.html",
        text: `<a class="skip-link" href="#contenido-principal">Saltar al contenido</a>
<header>
  <nav aria-label="Principal">...</nav>
</header>
<main id="contenido-principal" tabindex="-1">
  <h1>Guía de foco y teclado</h1>
</main>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Jamás elimines el anillo de foco en CSS con outline: none sin ofrecer un indicador visible alternativo (por ejemplo con :focus-visible). Quitarlo deja «a ciegas» a quien usa teclado."
      }
    ],
    summary: [
      "<button>, <a href>, <input>, <select>, <textarea> y <summary> reciben foco nativamente.",
      "Un <a> sin href no entra en el orden de tabulación.",
      "tabindex=\"-1\" permite enfocar un destino con #id o .focus() sin añadirlo al orden de Tab.",
      "Evita siempre valores positivos en tabindex (tabindex=\"1\", \"2\", ...)."
    ],
    exercises: {
      topicId: "accesibilidad-desde-html/foco-teclado-y-tabindex",
      quiz: {
        title: "Foco por teclado y tabindex",
        questions: [
          {
            prompt: "¿Para qué sirve poner tabindex=\"-1\" en <main id=\"contenido\">?",
            options: [
              "Para impedir que se pueda leer el texto dentro de <main>",
              "Para permitir que un enlace de salto (#contenido) o JavaScript muevan el foco allí sin meter <main> en el orden de Tab",
              "Para darle máxima prioridad antes que la cabecera"
            ],
            correctIndex: 1,
            explanation: "tabindex=\"-1\" habilita foco programático y por ancla sin añadir una parada innecesaria al tabular."
          },
          {
            prompt: "¿Por qué debe evitarse tabindex=\"1\" o tabindex=\"5\"?",
            options: [
              "Porque solo funciona en navegadores antiguos",
              "Porque desordena el recorrido de Tab respecto al flujo visual y del DOM",
              "Porque bloquea la tecla Enter"
            ],
            correctIndex: 1,
            explanation: "Un tabindex positivo salta por delante de elementos previos del documento y desorienta al usuario de teclado."
          }
        ]
      },
      order: {
        title: "Estructura de enlace de salto (skip link)",
        instruction: "Ordena las etiquetas para que el enlace de salto sea el primer foco de la página y aterrice en <main>.",
        items: [
          "<main id=\"contenido\" tabindex=\"-1\">",
          "  <h1>Artículo principal</h1>",
          "<header><a href=\"/contacto\">Contacto</a></header>",
          "<a href=\"#contenido\">Saltar al contenido</a>",
          "</main>"
        ],
        correctOrder: [3, 2, 0, 1, 4],
        explanation: "El skip link va primero en el documento, antes del <header>, y apunta a <main id=\"contenido\" tabindex=\"-1\">."
      },
      detective: {
        title: "El foco salta al pie de página antes que al formulario",
        symptom: "Al pulsar Tab por primera vez en la página, el foco salta directamente al botón del pie de página en lugar de recorrer los enlaces superiores.",
        lines: [
          "<header><a href=\"/inicio\">Inicio</a></header>",
          "<main><button type=\"button\">Continuar</button></main>",
          "<footer>",
          "  <button type=\"button\" tabindex=\"1\">Suscribirme</button>",
          "</footer>"
        ],
        bugLineIndex: 3,
        hint: "Observa qué atributo altera el orden natural de tabulación en el botón del footer.",
        fixes: [
          "Eliminar tabindex=\"1\" para respetar el orden natural del DOM",
          "Poner tabindex=\"2\" en el enlace Inicio",
          "Cambiar <button> por <div>"
        ],
        correctFixIndex: 0,
        explanation: "Quitar el tabindex positivo restaura el recorrido predecible de arriba abajo."
      },
      lab: {
        title: "Corrige el orden de foco y añade un skip link",
        instruction: "Convierte el primer <a> en un skip link hacia #contenido-principal, añade tabindex=\"-1\" a <main id=\"contenido-principal\">, reemplaza <div tabindex=\"1\"> por un <button type=\"button\"> y elimina todos los tabindex positivos.",
        initialCode: `<header>
  <a tabindex="2">Saltar al contenido</a>
  <div tabindex="1">Menú</div>
</header>
<main>
  <h1>Bienvenido</h1>
</main>`,
        rules: [
          { label: "El enlace apunta a #contenido-principal", type: "attr", selector: "a", attr: "href", value: "#contenido-principal" },
          { label: "<main id=\"contenido-principal\"> tiene tabindex=\"-1\"", type: "attr", selector: "main#contenido-principal", attr: "tabindex", value: "-1" },
          { label: "Usa <button type=\"button\"> dentro de <header>", type: "attr", selector: "header button", attr: "type", value: "button" },
          { label: "Elimina los tabindex positivos (1 o 2)", type: "forbidSelector", selector: "[tabindex=\"1\"], [tabindex=\"2\"]" }
        ],
        hints: [
          "Quita tabindex=\"2\" del enlace y añade href=\"#contenido-principal\".",
          "Cambia <div tabindex=\"1\">Menú</div> por <button type=\"button\">Menú</button> y pon id=\"contenido-principal\" tabindex=\"-1\" en <main>."
        ],
        solution: `<a href="#contenido-principal">Saltar al contenido</a>
<header>
  <button type="button">Menú</button>
</header>
<main id="contenido-principal" tabindex="-1">
  <h1>Bienvenido</h1>
</main>`,
        solutionNote: "Orden de foco natural restaurado y destino principal listo para recibir foco directo."
      }
    }
  },

  "accesibilidad-desde-html/primera-regla-de-aria": {
    lead: "WAI-ARIA es un puente potente, pero su propia especificación empieza con una advertencia clara: si HTML nativo ya hace el trabajo, no lo sustituyas por etiquetas genéricas llenas de atributos ARIA.",
    blocks: [
      { type: "h2", text: "1. La Primera Regla de ARIA" },
      {
        type: "p",
        text: "El documento oficial «Using ARIA» del W3C establece la Primera Regla de ARIA: si puedes usar un elemento o atributo HTML nativo con la semántica y el comportamiento que necesitas, úsalo en lugar de reutilizar un elemento sin semántica y añadirle role y aria-*."
      },
      {
        type: "ul",
        items: [
          "Usa <button type=\"button\"> en vez de <div role=\"button\" tabindex=\"0\"> (te ahorras gestionar Enter, Espacio y estado disabled).",
          "Usa <nav> en vez de <div role=\"navigation\">, <main> en vez de <div role=\"main\"> y <h2> en vez de <div role=\"heading\" aria-level=\"2\">.",
          "Usa <input type=\"checkbox\"> en vez de <span role=\"checkbox\" aria-checked=\"false\">."
        ]
      },
      { type: "h2", text: "2. Las otras cuatro reglas esenciales de WAI-ARIA" },
      {
        type: "ul",
        items: [
          "2.ª regla — No cambies la semántica nativa sin necesidad: en lugar de <h2 role=\"button\">, anida el botón dentro del encabezado: <h2><button type=\"button\">...</button></h2>.",
          "3.ª regla — Todo control ARIA interactivo debe funcionar con teclado (Enter, Espacio, flechas según el patrón).",
          "4.ª regla — Nunca pongas role=\"presentation\" ni aria-hidden=\"true\" en un elemento enfocable: dejarías controles fantasma que reciben Tab pero el lector de pantalla no anuncia.",
          "5.ª regla — Todo elemento interactivo debe poseer un nombre accesible claro."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "«Ningún ARIA es mejor que un ARIA mal aplicado.» Añadir role=\"button\" a un <span> sin añadir soporte de teclado promete al lector de pantalla un botón que en realidad no se puede pulsar con Enter ni Espacio."
      }
    ],
    summary: [
      "Primera regla de ARIA: prefiere siempre elementos HTML nativos frente a <div> o <span> con role.",
      "No sobrescribas el rol de un encabezado (<h2>) con role=\"button\"; anida el <button> dentro.",
      "Jamás ocultes un elemento enfocable con aria-hidden=\"true\" o role=\"presentation\".",
      "Un ARIA incompleto rompe la experiencia más que no poner ARIA."
    ],
    exercises: {
      topicId: "accesibilidad-desde-html/primera-regla-de-aria",
      quiz: {
        title: "Las reglas de WAI-ARIA",
        questions: [
          {
            prompt: "¿Qué indica la Primera Regla de ARIA?",
            options: [
              "Añadir role a todas las etiquetas HTML5 por compatibilidad",
              "Usar elementos HTML nativos siempre que ya ofrezcan la semántica y el comportamiento necesarios",
              "Reemplazar <button> por <div role=\"button\"> para tener más control CSS"
            ],
            correctIndex: 1,
            explanation: "Los elementos nativos traen de serie rol, foco, atajos de teclado y estados sin código extra."
          },
          {
            prompt: "¿Por qué <button aria-hidden=\"true\">Cerrar</button> viola la Cuarta Regla de ARIA?",
            options: [
              "Porque sigue recibiendo foco con la tecla Tab, pero desaparece para los usuarios de lectores de pantalla",
              "Porque impide aplicar estilos CSS al botón",
              "Porque convierte el botón en un enlace"
            ],
            correctIndex: 0,
            explanation: "Ocultar al árbol de accesibilidad un control que sigue siendo enfocable deja al usuario perdido al tabular."
          }
        ]
      },
      order: {
        title: "Botón dentro de encabezado (2.ª regla)",
        instruction: "Ordena las líneas para respetar la segunda regla de ARIA sin convertir el <h2> en role=\"button\".",
        items: [
          "  <button type=\"button\">",
          "  </button>",
          "<h2>",
          "    Mostrar detalles de envío",
          "</h2>"
        ],
        correctOrder: [2, 0, 3, 1, 4],
        explanation: "El botón interactivo vive dentro de <h2> para conservar tanto la jerarquía de encabezado como la interacción nativa."
      },
      detective: {
        title: "Parada de Tab fantasma en lector de pantalla",
        symptom: "Al tabular, el foco se detiene en un elemento que el lector de pantalla omite por completo.",
        lines: [
          "<aside class=\"aviso\">",
          "  <p>Oferta válida hasta el viernes.</p>",
          "  <button type=\"button\" aria-hidden=\"true\">Cerrar aviso</button>",
          "</aside>"
        ],
        bugLineIndex: 2,
        hint: "Revisa el atributo ARIA aplicado sobre el elemento interactivo <button>.",
        fixes: [
          "Quitar aria-hidden=\"true\" del <button> (o usar hidden / inert si realmente debe desactivarse)",
          "Añadir role=\"button\" al <button>",
          "Cambiar <aside> por <div role=\"complementary\">"
        ],
        correctFixIndex: 0,
        explanation: "Nunca debe aplicarse aria-hidden=\"true\" a un control que puede recibir foco de teclado."
      },
      lab: {
        title: "Cambia roles ARIA redundantes por HTML nativo",
        instruction: "Sustituye <div role=\"navigation\"> por <nav>, <div role=\"heading\" aria-level=\"2\"> por <h2> y <span role=\"button\" tabindex=\"0\"> por <button type=\"button\">, eliminando los roles ARIA innecesarios.",
        initialCode: `<div role="navigation">
  <div role="heading" aria-level="2">Acciones</div>
  <span role="button" tabindex="0">Publicar</span>
</div>`,
        rules: [
          { label: "Usa <nav> nativo en lugar de role=\"navigation\"", type: "selector", selector: "nav" },
          { label: "Usa <h2> nativo dentro de <nav>", type: "selector", selector: "nav h2" },
          { label: "Usa <button type=\"button\"> dentro de <nav>", type: "attr", selector: "nav button", attr: "type", value: "button" },
          { label: "Elimina los roles redundantes (navigation, heading, button)", type: "forbidSelector", selector: "[role=\"navigation\"], [role=\"heading\"], [role=\"button\"]" }
        ],
        hints: [
          "Cambia el contenedor exterior a <nav> y el subtítulo a <h2>Acciones</h2>.",
          "Reemplaza <span role=\"button\" tabindex=\"0\">Publicar</span> por <button type=\"button\">Publicar</button>."
        ],
        solution: `<nav>
  <h2>Acciones</h2>
  <button type="button">Publicar</button>
</nav>`,
        solutionNote: "Más corto, sin atributos redundantes y 100 % accesible por teclado desde el navegador."
      }
    }
  },

  "accesibilidad-desde-html/atributos-aria-clave": {
    lead: "Cuando HTML por sí solo no alcanza —como en un botón que solo muestra un icono, una nota de ayuda vinculada a un campo o un mensaje dinámico de estado—, unos pocos atributos ARIA cubren el hueco con precisión.",
    visorHeading: "En el visor: nombres, descripciones y regiones vivas ARIA",
    visorPresets: [
      {
        label: "Botón de icono y nav",
        note: "aria-label nombra el botón sin texto visible; aria-hidden=\"true\" silencia el SVG decorativo; aria-current=\"page\" marca la ruta actual.",
        code: `<nav aria-label="Navegación principal">
  <a href="/inicio" aria-current="page">Inicio</a>
  <a href="/temario">Temario</a>
</nav>

<button type="button" aria-label="Cerrar panel lateral">
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" stroke-width="2" />
  </svg>
</button>`
      },
      {
        label: "Ayuda y región aria-live",
        note: "aria-describedby enlaza instrucciones secundarias; aria-live=\"polite\" anuncia cambios sin interrumpir.",
        code: `<label for="clave">Contraseña</label>
<input id="clave" type="password" aria-describedby="ayuda-clave">
<p id="ayuda-clave">Usa al menos 12 caracteres.</p>

<p role="status" aria-live="polite">3 lecciones completadas</p>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Dar nombre y descripción: aria-label, aria-labelledby y aria-describedby" },
      {
        type: "ul",
        items: [
          "aria-label=\"...\": asigna un nombre accesible directo cuando no hay texto visible (por ejemplo un botón de cerrar con solo un SVG) o para distinguir dos <nav> en la misma página.",
          "aria-labelledby=\"id\": toma el nombre accesible desde otro elemento visible en el documento (tiene prioridad sobre aria-label).",
          "aria-describedby=\"id\": asocia una explicación complementaria (como requisitos de formato bajo un <input>) sin reemplazar al <label>."
        ]
      },
      { type: "h2", text: "2. Estado y ubicación: aria-expanded, aria-current y aria-hidden" },
      {
        type: "ul",
        items: [
          "aria-expanded=\"true|false\": indica si un disparador personalizado mantiene abierto o cerrado un panel (con <details> o popovertarget ya es automático).",
          "aria-current=\"page\": señala cuál es el enlace de la página actual dentro de un menú o ruta de migas.",
          "aria-hidden=\"true\": oculta gráficos o iconos decorativos (<svg aria-hidden=\"true\">) que acompañan a un texto o a un botón ya etiquetado."
        ]
      },
      { type: "h2", text: "3. Anuncios dinámicos con aria-live" },
      {
        type: "p",
        text: "Una región con aria-live=\"polite\" hace que el lector de pantalla anuncie cambios de texto nuevos (como «Cambios guardados» o «4 resultados») cuando termine de leer la frase actual. Reserva aria-live=\"assertive\" únicamente para errores críticos urgentes."
      },
      {
        type: "callout",
        kind: "tip",
        text: "El elemento nativo <output> de HTML ya actúa implícitamente como región viva (status / polite) para resultados calculados."
      }
    ],
    summary: [
      "aria-label y aria-labelledby proporcionan el nombre accesible; aria-describedby añade ayuda secundaria.",
      "aria-current=\"page\" identifica la página activa dentro de una navegación.",
      "aria-hidden=\"true\" silencia iconos SVG puramente decorativos.",
      "aria-live=\"polite\" anuncia actualizaciones dinámicas sin robar el foco del usuario."
    ],
    exercises: {
      topicId: "accesibilidad-desde-html/atributos-aria-clave",
      quiz: {
        title: "Atributos ARIA esenciales",
        questions: [
          {
            prompt: "¿Cuál es la diferencia entre aria-labelledby y aria-describedby en un <input>?",
            options: [
              "aria-labelledby define el nombre principal del campo; aria-describedby enlaza información de ayuda complementaria",
              "aria-describedby oculta el campo al lector de pantalla",
              "Son exactamente idénticos y se usan al azar"
            ],
            correctIndex: 0,
            explanation: "El lector anuncia primero el nombre (label o aria-labelledby), luego el rol/estado y después la descripción adicional (aria-describedby)."
          },
          {
            prompt: "¿Qué valor de aria-live conviene usar para avisos informativos como «Borrador guardado»?",
            options: ["aria-live=\"off\"", "aria-live=\"polite\"", "aria-live=\"assertive\""],
            correctIndex: 1,
            explanation: "polite espera a que el lector termine su anuncio actual sin interrumpir abruptamente al usuario."
          }
        ]
      },
      order: {
        title: "Campo con etiqueta y ayuda vinculada",
        instruction: "Ordena las líneas para asociar un campo de contraseña con su <label> y su texto de ayuda mediante aria-describedby.",
        items: [
          "<p id=\"clave-ayuda\">Mínimo 12 caracteres.</p>",
          "<input id=\"clave\" type=\"password\" aria-describedby=\"clave-ayuda\">",
          "<label for=\"clave\">Contraseña nueva</label>"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Primero <label for=\"clave\">, luego el <input id=\"clave\" aria-describedby=\"clave-ayuda\"> y debajo el párrafo con id=\"clave-ayuda\"."
      },
      detective: {
        title: "Botón mudo en la cabecera",
        symptom: "El lector de pantalla anuncia únicamente «botón» sin explicar qué hace al enfocar el icono de menú.",
        lines: [
          "<header>",
          "  <button type=\"button\">",
          "    <svg width=\"20\" height=\"20\" aria-hidden=\"true\"></svg>",
          "  </button>",
          "</header>"
        ],
        bugLineIndex: 1,
        hint: "El SVG está oculto con aria-hidden=\"true\" y el <button> no contiene texto visible.",
        fixes: [
          "Añadir aria-label=\"Abrir menú\" al <button>",
          "Quitar type=\"button\" del botón",
          "Poner aria-live=\"assertive\" al <header>"
        ],
        correctFixIndex: 0,
        explanation: "Cuando un botón solo contiene un icono decorativo, necesita aria-label (o texto visualmente oculto) para tener nombre accesible."
      },
      lab: {
        title: "Etiqueta navegación, botón de icono y región viva",
        instruction: "Añade aria-label a <nav>, marca el primer enlace con aria-current=\"page\", pon aria-label al botón, oculta el <svg> con aria-hidden=\"true\" y configura aria-live=\"polite\" en #estado.",
        initialCode: `<nav>
  <a href="/inicio">Inicio</a>
  <a href="/perfil">Perfil</a>
</nav>
<button type="button">
  <svg width="16" height="16"></svg>
</button>
<p id="estado">Listo</p>`,
        rules: [
          { label: "Identifica <nav> con aria-label", type: "attr", selector: "nav", attr: "aria-label" },
          { label: "Marca el enlace activo con aria-current=\"page\"", type: "attr", selector: "nav a", attr: "aria-current", value: "page" },
          { label: "Asigna aria-label al botón sin texto", type: "attr", selector: "button", attr: "aria-label" },
          { label: "Oculta el <svg> decorativo con aria-hidden=\"true\"", type: "attr", selector: "button svg", attr: "aria-hidden", value: "true" },
          { label: "Configura aria-live=\"polite\" en #estado", type: "attr", selector: "#estado", attr: "aria-live", value: "polite" }
        ],
        hints: [
          "En <nav> añade aria-label=\"Principal\" y en el primer <a> pon aria-current=\"page\".",
          "En <button> agrega aria-label=\"Cerrar panel\", en <svg> pon aria-hidden=\"true\" y en <p id=\"estado\"> añade aria-live=\"polite\"."
        ],
        solution: `<nav aria-label="Principal">
  <a href="/inicio" aria-current="page">Inicio</a>
  <a href="/perfil">Perfil</a>
</nav>
<button type="button" aria-label="Cerrar panel">
  <svg width="16" height="16" aria-hidden="true"></svg>
</button>
<p id="estado" role="status" aria-live="polite">Listo</p>`,
        solutionNote: "Todos los elementos tienen nombre accesible claro, icono silenciado y región viva respetuosa."
      }
    }
  },

  "accesibilidad-desde-html/probar-con-teclado-y-lector-de-pantalla": {
    lead: "Las herramientas automáticas solo detectan una parte de los problemas de accesibilidad. En diez minutos, con el teclado y un lector de pantalla gratuito, descubrirás lo que ningún validador ve: si tu página se entiende y se puede usar sin mirarla.",
    visorHeading: "En el visor: lo que el lector de pantalla puede recorrer",
    visorPresets: [
      {
        label: "Página fácil de recorrer",
        note: "Observa en el árbol los landmarks (banner, navigation, main), los encabezados y el nombre accesible de cada control: es lo que recorren los atajos del lector.",
        code: `<header>
  <h1>Reservas del taller</h1>
</header>
<nav aria-label="Principal">
  <a href="#reservar">Reservar</a>
</nav>
<main id="reservar">
  <h2>Elige día</h2>
  <label for="dia">Día</label>
  <input id="dia" type="date">
  <button type="button">Reservar</button>
</main>`
      },
      {
        label: "Página difícil de recorrer",
        note: "Sin landmarks ni encabezados, y con un campo sin etiqueta: en el árbol no hay nada a lo que saltar y el campo no tiene nombre.",
        code: `<div class="cabecera">Reservas del taller</div>
<div class="contenido">
  <div class="titulo">Elige día</div>
  Día <input type="date">
  <div class="boton">Reservar</div>
</div>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. La prueba de teclado en dos minutos" },
      {
        type: "p",
        text: "Deja el ratón a un lado y recorre la página solo con Tab (avanzar), Mayús+Tab (retroceder), Enter (activar enlaces y botones), Espacio (marcar casillas y pulsar botones), las flechas (dentro de radios y selects) y Esc (cerrar diálogos y popovers)."
      },
      {
        type: "ul",
        items: [
          "¿Ves siempre dónde está el foco? Si desaparece, falta un estilo de foco visible.",
          "¿El orden sigue la lectura de la página? Si salta de un lado a otro, revisa el orden del HTML o un tabindex positivo.",
          "¿Llegas a todo lo que se puede pulsar? Un <div onclick> no recibe foco.",
          "¿Puedes salir de cada componente? Si el foco queda atrapado fuera de un modal, hay una trampa de teclado."
        ]
      },
      { type: "h2", text: "2. Primeros pasos con NVDA y VoiceOver" },
      {
        type: "p",
        text: "NVDA es gratuito para Windows; VoiceOver viene incluido en macOS e iOS. No hace falta dominarlos: con unos pocos atajos ya puedes recorrer la página como lo hace mucha gente que los usa a diario."
      },
      {
        type: "ul",
        items: [
          "NVDA (Windows): H salta al siguiente encabezado, D al siguiente landmark, K al siguiente enlace, F al siguiente campo de formulario y B al siguiente botón. NVDA+F7 abre la lista de elementos (la tecla NVDA suele ser Insert).",
          "VoiceOver (macOS): Cmd+F5 lo activa y desactiva. Las órdenes usan la tecla VO (Control+Opción): VO+flechas recorren el contenido y VO+U abre el rotor, con listas de encabezados, enlaces, landmarks y campos.",
          "VoiceOver (iOS): actívalo en Ajustes › Accesibilidad. Desliza a la derecha para avanzar, toca dos veces para activar y gira dos dedos para usar el rotor."
        ]
      },
      { type: "h2", text: "3. Qué escuchar en cada elemento" },
      {
        type: "ul",
        items: [
          "La lista de encabezados reproduce el índice de la página: si está vacía o desordenada, revisa <h1>–<h6>.",
          "Los landmarks (banner, navegación, principal, pie) deben existir y tener nombre cuando se repiten.",
          "Cada control anuncia rol, nombre y estado: «Correo, cuadro de edición, obligatorio». Si oyes «cuadro de edición» sin nombre, falta un <label>.",
          "Las imágenes informativas leen su alt y las decorativas no se anuncian."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "La pestaña Accesibilidad de las DevTools y herramientas como Lighthouse o axe son un buen primer filtro, pero no sustituyen esta prueba manual: no saben si un alt describe bien la imagen ni si el orden de lectura tiene sentido."
      }
    ],
    summary: [
      "Recorre la página solo con Tab, Mayús+Tab, Enter, Espacio, flechas y Esc: foco visible, orden lógico y sin trampas.",
      "NVDA (Windows) y VoiceOver (macOS e iOS) son gratuitos; con H, D, K y F, o con el rotor, ya puedes auditar.",
      "Cada control debe anunciar rol, nombre y estado; un «cuadro de edición» sin nombre delata un <label> ausente.",
      "Las herramientas automáticas son un primer filtro, no una auditoría completa."
    ],
    exercises: {
      topicId: "accesibilidad-desde-html/probar-con-teclado-y-lector-de-pantalla",
      quiz: {
        title: "Auditar con teclado y lector de pantalla",
        questions: [
          {
            prompt: "En NVDA, ¿qué tecla te lleva al siguiente encabezado de la página?",
            options: [
              "K",
              "H",
              "Tab"
            ],
            correctIndex: 1,
            explanation: "H recorre los encabezados; K los enlaces y Tab solo los elementos que reciben foco."
          },
          {
            prompt: "Al llegar a un campo, el lector solo dice «cuadro de edición». ¿Qué falta casi seguro?",
            options: [
              "Un placeholder más largo",
              "Un <label> asociado que le dé nombre accesible",
              "El atributo autofocus"
            ],
            correctIndex: 1,
            explanation: "Sin nombre accesible, el control solo anuncia su rol. Un <label for> lo soluciona."
          },
          {
            prompt: "¿Por qué no basta con pasar Lighthouse o axe?",
            options: [
              "Porque solo funcionan en Chrome",
              "Porque no pueden juzgar si un alt es adecuado ni si el orden de lectura tiene sentido",
              "Porque modifican el HTML de la página"
            ],
            correctIndex: 1,
            explanation: "Las herramientas automáticas detectan fallos técnicos, pero la comprensión del contenido exige una prueba humana."
          }
        ]
      },
      order: {
        title: "Una página fácil de recorrer",
        instruction: "Ordena las líneas para que el lector de pantalla encuentre primero el enlace para saltar, después la cabecera, la navegación y el contenido principal.",
        items: [
          "<main id=\"contenido\">",
          "<a class=\"saltar\" href=\"#contenido\">Saltar al contenido</a>",
          "  <h1>Reservas del taller</h1>",
          "<nav aria-label=\"Principal\"><a href=\"#reservar\">Reservar</a></nav>",
          "</main>",
          "<header><p>Rueda Libre</p></header>"
        ],
        correctOrder: [1, 5, 3, 0, 2, 4],
        explanation: "El enlace para saltar va primero, luego los landmarks banner y navigation, y el <main> con el <h1> que abre el contenido."
      },
      detective: {
        title: "El campo sin nombre",
        symptom: "Con NVDA, al pulsar F para saltar al campo, solo se oye «cuadro de edición». Visualmente la etiqueta «Correo» está justo encima.",
        lines: [
          "<form action=\"/reservar\" method=\"post\">",
          "  <label>Correo</label>",
          "  <input id=\"correo\" name=\"correo\" type=\"email\" required>",
          "  <button type=\"submit\">Reservar</button>",
          "</form>"
        ],
        bugLineIndex: 1,
        hint: "La etiqueta existe, pero ¿está conectada con el campo?",
        fixes: [
          "Añadir for=\"correo\" al <label> para asociarlo al input",
          "Cambiar el <label> por un <p>",
          "Añadir placeholder=\"Correo\" al input"
        ],
        correctFixIndex: 0,
        explanation: "Un <label> sin for (y sin envolver al input) no está asociado: el campo se queda sin nombre accesible."
      },
      lab: {
        title: "Haz recorrible una página de reservas",
        instruction: "Repara el fragmento para que un lector de pantalla pueda recorrerlo: un <h1> real, una imagen con alt, un <label for=\"correo\"> asociado y un <button> en lugar del <div> clicable.",
        initialCode: `<div class="titulo">Reserva tu revisión</div>
<img src="bici.jpg">
Correo
<input id="correo" name="correo" type="email">
<div class="boton" onclick="reservar()">Reservar</div>`,
        rules: [
          { label: "El título es un <h1>", type: "selector", selector: "h1" },
          { label: "La imagen tiene un alt descriptivo", type: "attr", selector: "img", attr: "alt" },
          { label: "El campo tiene un <label for=\"correo\">", type: "selector", selector: "label[for=\"correo\"]" },
          { label: "La acción es un <button> con el texto «Reservar»", type: "text", selector: "button", expectedText: "reservar" },
          { label: "No queda ningún <div> con onclick", type: "forbidSelector", selector: "div[onclick]" }
        ],
        hints: [
          "Convierte el <div class=\"titulo\"> en <h1> y añade alt a la imagen describiendo la foto.",
          "Envuelve «Correo» en <label for=\"correo\"> y cambia el <div onclick> por <button type=\"submit\">."
        ],
        solution: `<h1>Reserva tu revisión</h1>
<img src="bici.jpg" alt="Bicicleta urbana en el banco de trabajo del taller">
<label for="correo">Correo</label>
<input id="correo" name="correo" type="email">
<button type="submit">Reservar</button>`,
        solutionNote: "Ahora el lector encuentra el encabezado con H, anuncia la imagen, nombra el campo y el botón se activa con teclado."
      }
    }
  },

  "accesibilidad-desde-html/reto-de-marcado": {
    lead: "Cierre de la Sección 10: ponte en el papel de auditor de accesibilidad para detectar y reparar barreras de teclado, semántica y nombres accesibles en un fragmento real.",
    blocks: [
      { type: "h2", text: "Lista de auditoría rápida desde HTML" },
      {
        type: "ul",
        items: [
          "1. Landmarks y foco: ¿existe <nav aria-label=\"...\"> y un <main id=\"contenido\" tabindex=\"-1\"> sin tabindex positivos?",
          "2. Controles reales: ¿se usan <button> y <a href> nativos en lugar de <div role=\"button\">?",
          "3. Imágenes y gráficos: ¿tienen <img> su atributo alt (descriptivo o alt=\"\" si es decorativa) y los SVG decorativos aria-hidden=\"true\"?",
          "4. Formularios: ¿cada <input> está conectado explícitamente a un <label for=\"...\">?"
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Más del 60 % de los errores detectados en auditorías reales WCAG nacen de olvidar etiquetas nativas (<label>, <button>, alt, <nav>, <main>), no de casos avanzados."
      }
    ],
    summary: [
      "Audita primero landmarks, orden de foco (sin tabindex > 0) y controles nativos.",
      "Verifica que ninguna imagen o botón se quede sin nombre accesible.",
      "Cada campo de formulario requiere su <label for> asociado."
    ],
    exercises: {
      topicId: "accesibilidad-desde-html/reto-de-marcado",
      quiz: {
        title: "Auditoría de accesibilidad HTML",
        questions: [
          {
            prompt: "En una auditoría encuentras <a href=\"/ajustes\"><svg></svg></a> sin texto ni aria-label. ¿Cuál es el fallo?",
            options: [
              "Falta el atributo alt en el enlace",
              "El enlace carece de nombre accesible; conviene poner aria-label en <a> y aria-hidden=\"true\" en <svg>",
              "Los enlaces no pueden contener SVG"
            ],
            correctIndex: 1,
            explanation: "Sin texto ni aria-label, el lector de pantalla solo lee «enlace» o la URL sin contexto."
          },
          {
            prompt: "¿Cuál de estas correcciones resuelve a la vez rol, foco y teclado para una acción de envío?",
            options: [
              "Cambiar <div role=\"button\" tabindex=\"4\"> por <button type=\"button\">",
              "Cambiar tabindex=\"4\" por tabindex=\"1\"",
              "Añadir aria-live=\"polite\" al <div>"
            ],
            correctIndex: 0,
            explanation: "Un <button> nativo reemplaza el rol, el tabindex positivo y la lógica de Enter/Espacio de golpe."
          }
        ]
      },
      order: {
        title: "Cabecera y contenido principal accesibles",
        instruction: "Ordena las piezas de una página auditada con skip link, navegación etiquetada y <main> enfocable.",
        items: [
          "<main id=\"contenido\" tabindex=\"-1\"><h1>Panel</h1></main>",
          "<header><nav aria-label=\"Principal\"><a href=\"/cursos\" aria-current=\"page\">Cursos</a></nav></header>",
          "<a href=\"#contenido\">Saltar al contenido</a>"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Primero el enlace de salto, después el <header> con <nav> y al final <main id=\"contenido\" tabindex=\"-1\">."
      },
      detective: {
        title: "Enlace de perfil sin nombre accesible",
        symptom: "Una herramienta automática marca «Enlace sin texto discernible» en la barra superior.",
        lines: [
          "<nav aria-label=\"Usuario\">",
          "  <a href=\"/perfil\">",
          "    <img src=\"/avatar.jpg\">",
          "  </a>",
          "</nav>"
        ],
        bugLineIndex: 2,
        hint: "El enlace solo contiene una imagen; si la imagen no tiene alt, el enlace no tiene nombre accesible.",
        fixes: [
          "Añadir un alt descriptivo como alt=\"Mi perfil\" en la etiqueta <img>",
          "Añadir aria-hidden=\"true\" al <a>",
          "Quitar el href del enlace"
        ],
        correctFixIndex: 0,
        explanation: "El texto alt de una <img> única dentro de un enlace se convierte en el nombre accesible del enlace."
      },
      lab: {
        title: "Audita y repara un fragmento completo",
        instruction: "Repara todos los fallos: convierte la barra en <nav aria-label=\"Principal\"> con aria-current=\"page\" en el enlace; usa <main id=\"contenido\" tabindex=\"-1\">; añade alt a la <img>; reemplaza <div role=\"button\" tabindex=\"3\"> por <button type=\"button\">; y asocia un <label for=\"correo\"> al input.",
        initialCode: `<div class="nav">
  <a href="/cursos">Cursos</a>
</div>
<div id="contenido">
  <img src="/logo.svg">
  <div role="button" tabindex="3">Inscribirme</div>
  <input id="correo" type="email" placeholder="tu@correo.com">
</div>`,
        rules: [
          { label: "Usa <nav> con aria-label", type: "attr", selector: "nav", attr: "aria-label" },
          { label: "Marca el enlace actual con aria-current=\"page\"", type: "attr", selector: "nav a", attr: "aria-current", value: "page" },
          { label: "Usa <main id=\"contenido\" tabindex=\"-1\">", type: "attr", selector: "main#contenido", attr: "tabindex", value: "-1" },
          { label: "Añade atributo alt no vacío a <img>", type: "attr", selector: "img", attr: "alt" },
          { label: "Usa <button type=\"button\"> real dentro de <main>", type: "attr", selector: "main button", attr: "type", value: "button" },
          { label: "Elimina [role=\"button\"] y [tabindex=\"3\"]", type: "forbidSelector", selector: "[role=\"button\"], [tabindex=\"3\"]" },
          { label: "Conecta un <label for=\"correo\"> al campo de correo", type: "attr", selector: "label", attr: "for", value: "correo" }
        ],
        hints: [
          "Cambia <div class=\"nav\"> por <nav aria-label=\"Principal\"> y añade aria-current=\"page\" al <a>.",
          "Cambia <div id=\"contenido\"> por <main id=\"contenido\" tabindex=\"-1\"> y añade alt=\"Academia HTML\" a la <img>.",
          "Sustituye el <div role=\"button\"> por <button type=\"button\">Inscribirme</button> y agrega <label for=\"correo\">Correo electrónico</label> antes del <input>."
        ],
        solution: `<nav aria-label="Principal">
  <a href="/cursos" aria-current="page">Cursos</a>
</nav>
<main id="contenido" tabindex="-1">
  <img src="/logo.svg" alt="Logotipo de Domina HTML">
  <label for="correo">Correo electrónico</label>
  <input id="correo" type="email" placeholder="tu@correo.com">
  <button type="button">Inscribirme</button>
</main>`,
        solutionNote: "Auditoría superada: landmarks claros, foco limpio, imagen con alt, botón nativo y campo etiquetado."
      }
    }
  }
};
