import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC9_LESSONS: Record<string, LessonContent> = {
  "html-interactivo-declarativo/details-summary-y-name": {
    lead: "Antes hacían falta decenas de líneas de JavaScript y atributos ARIA manuales para crear un desplegable o un acordeón. Hoy `<details>`, `<summary>` y el atributo `name` lo resuelven de forma nativa y accesible.",
    visorHeading: "En el visor: desplegables individuales y acordeón exclusivo con name",
    visorPresets: [
      {
        label: "Acordeón con name",
        note: "Al compartir name=\"faq\", abrir un panel cierra automáticamente el que estaba abierto.",
        code: `<section aria-label="Preguntas frecuentes">
  <details name="faq" open>
    <summary>¿Necesito JavaScript para este acordeón?</summary>
    <p>No. Compartir el mismo atributo name convierte varios details en un grupo exclusivo.</p>
  </details>
  <details name="faq">
    <summary>¿Funciona con teclado y lectores de pantalla?</summary>
    <p>Sí. El navegador gestiona foco, Enter/Espacio y el estado expandido o contraído.</p>
  </details>
  <details name="faq">
    <summary>¿Puedo abrir varios grupos independientes en la misma página?</summary>
    <p>Sí. Basta usar un valor de name distinto para cada bloque de preguntas.</p>
  </details>
</section>`
      },
      {
        label: "Panel individual",
        note: "Sin name, cada <details> se abre y cierra por separado; open lo muestra desplegado al cargar.",
        code: `<details open>
  <summary>Ver especificaciones técnicas</summary>
  <ul>
    <li>Peso: 420 g</li>
    <li>Material: aluminio reciclado</li>
    <li>Garantía: 3 años</li>
  </ul>
</details>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Anatomía de <details> y <summary>" },
      {
        type: "p",
        text: "El elemento <details> crea un contenedor revelable (disclosure widget). Su primer hijo debe ser un <summary>, que actúa como botón nativo visible en todo momento para alternar la visibilidad del resto del contenido."
      },
      {
        type: "ul",
        items: [
          "Si omites <summary>, el navegador inserta un rótulo genérico («Detalles»), poco claro para el usuario.",
          "Solo el primer <summary> actúa como disparador; colócalo siempre al inicio dentro de <details>.",
          "El usuario puede abrirlo y cerrarlo con clic, Enter o Espacio, y el lector de pantalla anuncia automáticamente si está expandido o contraído."
        ]
      },
      { type: "h2", text: "2. El atributo booleano open" },
      {
        type: "p",
        text: "Por defecto un <details> arranca cerrado. Añade el atributo booleano open para que inicie desplegado. Recuerda la regla de los atributos booleanos: open=\"false\" también lo abre porque basta que el atributo exista."
      },
      { type: "h2", text: "3. Acordeones exclusivos con el atributo name" },
      {
        type: "p",
        text: "En HTML Living Standard, cuando varios elementos <details> comparten el mismo valor en el atributo name (por ejemplo name=\"faq\"), forman un acordeón exclusivo: al abrir uno, el navegador cierra automáticamente cualquier otro del mismo grupo que estuviera abierto, igual que ocurre con los botones radio."
      },
      {
        type: "code",
        filename: "acordeon-nativo.html",
        text: `<details name="envios" open>
  <summary>Envío estándar (48 h)</summary>
  <p>Gratuito en pedidos superiores a 40 €.</p>
</details>
<details name="envios">
  <summary>Envío urgente (24 h)</summary>
  <p>Entrega garantizada al día siguiente laborable.</p>
</details>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Incluso puedes buscar texto dentro de un <details> cerrado con Ctrl+F: los navegadores modernos revelan automáticamente el panel si encuentran una coincidencia en su interior."
      }
    ],
    summary: [
      "<details> y <summary> crean widgets desplegables nativos sin JavaScript ni ARIA extra.",
      "<summary> debe ir como primer hijo dentro de <details>.",
      "El atributo booleano open hace que el panel aparezca desplegado inicialmente.",
      "Compartir el mismo atributo name entre varios <details> crea un acordeón exclusivo."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/details-summary-y-name",
      quiz: {
        title: "Desplegables y acordeones nativos",
        questions: [
          {
            prompt: "¿Qué efecto produce asignar el mismo atributo name=\"temario\" a tres elementos <details>?",
            options: [
              "Se envían dentro de un formulario como un campo de texto",
              "Forman un acordeón exclusivo: abrir uno cierra automáticamente los otros dos",
              "Impide que el usuario pueda cerrarlos con el teclado"
            ],
            correctIndex: 1,
            explanation: "Igual que los radio buttons con el mismo name, solo un <details> del grupo permanece abierto a la vez."
          },
          {
            prompt: "¿Qué ocurre si escribes <details open=\"false\">?",
            options: [
              "Aparece cerrado al cargar la página",
              "Aparece abierto porque open es un atributo booleano y su sola presencia lo activa",
              "El navegador elimina el elemento <summary>"
            ],
            correctIndex: 1,
            explanation: "En atributos booleanos no importa el texto del valor: si el atributo está presente, equivale a activo."
          }
        ]
      },
      order: {
        title: "Estructura correcta de un panel <details>",
        instruction: "Ordena las líneas para construir un panel desplegable abierto por defecto.",
        items: [
          "  <p>Aceptamos devoluciones durante 30 días.</p>",
          "</details>",
          "  <summary>Política de devoluciones</summary>",
          "<details name=\"ayuda\" open>"
        ],
        correctOrder: [3, 2, 0, 1],
        explanation: "Primero abre <details name=\"ayuda\" open>, luego va <summary> como primer hijo, después el contenido y al final </details>."
      },
      detective: {
        title: "El acordeón no cierra el panel anterior",
        symptom: "El equipo quería que al abrir la segunda pregunta se cerrase la primera, pero ambas quedan abiertas a la vez.",
        lines: [
          "<section>",
          "  <details name=\"faq-1\" open>",
          "    <summary>¿Hay garantía?</summary>",
          "    <p>Sí, de dos años.</p>",
          "  </details>",
          "  <details name=\"faq-2\">",
          "    <summary>¿Incluye soporte?</summary>",
          "    <p>Sí, por correo electrónico.</p>",
          "  </details>",
          "</section>"
        ],
        bugLineIndex: 5,
        hint: "Fíjate en el atributo que conecta ambos <details> en un mismo grupo.",
        fixes: [
          "Usar el mismo valor de name en ambos (por ejemplo name=\"faq\" en los dos)",
          "Cambiar <summary> por <h3>",
          "Añadir open al segundo <details>"
        ],
        correctFixIndex: 0,
        explanation: "Para que dos <details> sean mutuamente excluyentes deben compartir exactamente el mismo valor en name."
      },
      lab: {
        title: "Acordeón exclusivo de preguntas frecuentes",
        instruction: "Crea al menos dos <details> con name=\"faq\", cada uno con su <summary> directo y un <p> de respuesta. Marca el primero con el atributo booleano open.",
        initialCode: `<section>
  <details>
    <p>Envíos en 24 horas.</p>
  </details>
</section>`,
        rules: [
          { label: "Incluye al menos 2 <details name=\"faq\">", type: "countAtLeast", selector: "details[name=\"faq\"]", min: 2 },
          { label: "Cada <details> tiene un <summary> hijo directo", type: "countAtLeast", selector: "details > summary", min: 2 },
          { label: "Al menos un <details> inicia con el atributo booleano open", type: "attr", selector: "details[name=\"faq\"]", attr: "open", value: "" },
          { label: "Cada <details> contiene un <p> con su respuesta", type: "countAtLeast", selector: "details p", min: 2 }
        ],
        hints: [
          "Añade name=\"faq\" y open al primer <details>, e incluye <summary>...</summary> antes del <p>.",
          "Agrega un segundo <details name=\"faq\"> con su <summary> y su <p>."
        ],
        solution: `<section>
  <details name="faq" open>
    <summary>¿Cuánto tarda el envío?</summary>
    <p>Envíos en 24 horas a toda la península.</p>
  </details>
  <details name="faq">
    <summary>¿Puedo cambiar la dirección?</summary>
    <p>Sí, antes de que salga del almacén.</p>
  </details>
</section>`,
        solutionNote: "Dos <details> con el mismo name=\"faq\" ya funcionan como acordeón exclusivo nativo."
      }
    }
  },

  "html-interactivo-declarativo/dialog-nativo-y-closedby": {
    lead: "El elemento <dialog> lleva las ventanas modales a la capa superior nativa del navegador (top layer), gestiona el foco automáticamente y se cierra sin scripts gracias a method=\"dialog\" y al atributo closedby.",
    visorHeading: "En el visor: <dialog> con cierre por formulario y closedby",
    visorPresets: [
      {
        label: "Modal con cierre declarativo",
        note: "En el visor usamos el atributo open para previsualizarlo; en producción se abre con showModal() o Invoker Commands.",
        code: `<dialog open closedby="any" aria-labelledby="titulo-modal">
  <h2 id="titulo-modal">Confirmar suscripción</h2>
  <p>Recibirás un resumen semanal todos los viernes.</p>
  <form method="dialog">
    <button type="submit" value="cancelar">Cancelar</button>
    <button type="submit" value="confirmar">Confirmar</button>
  </form>
</dialog>`
      },
      {
        label: "Alerta estricta (closedby=\"none\")",
        note: "closedby=\"none\" exige pulsar una acción explícita dentro del diálogo.",
        code: `<dialog open closedby="none" aria-labelledby="titulo-alerta">
  <h2 id="titulo-alerta">Sesión a punto de caducar</h2>
  <p>Elige una opción para continuar trabajando.</p>
  <form method="dialog">
    <button type="submit" value="renovar">Mantener sesión</button>
  </form>
</dialog>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. La capa superior (top layer) y el elemento <dialog>" },
      {
        type: "p",
        text: "Un modal hecho con <div> suele sufrir peleas de z-index, recortes por overflow: hidden en contenedores padres y problemas graves de foco. <dialog> vive en la top layer del navegador: siempre flota por encima de todo el documento."
      },
      {
        type: "ul",
        items: [
          "Modo modal (showModal() o command=\"show-modal\"): oscurece el fondo con ::backdrop, deja el resto de la página inerte y atrapa el foco dentro del diálogo.",
          "Modo no modal (atributo booleano open o show()): muestra el cuadro sin bloquear la interacción con el resto de la página."
        ]
      },
      { type: "h2", text: "2. Cierre sin JavaScript con <form method=\"dialog\">" },
      {
        type: "p",
        text: "Si colocas un <form method=\"dialog\"> dentro de <dialog>, al enviar el formulario con cualquier <button type=\"submit\"> el navegador NO recarga ni envía datos por red: cierra automáticamente el diálogo y guarda el value del botón pulsado en dialog.returnValue."
      },
      { type: "h2", text: "3. Control de cierre ligero con closedby" },
      {
        type: "p",
        text: "Tradicionalmente un modal nativo se cerraba con la tecla Escape, pero hacer clic fuera en el fondo (::backdrop) requería JavaScript. El atributo closedby del estándar moderno permite declararlo directamente en HTML:"
      },
      {
        type: "ul",
        items: [
          "closedby=\"any\": permite cerrar haciendo clic fuera del diálogo (light dismiss), pulsando Escape o con un botón de cierre.",
          "closedby=\"closerequest\": permite cerrar con la tecla Escape o gesto de cierre de la plataforma, pero ignora clics en el fondo.",
          "closedby=\"none\": impide el cierre accidental por Escape o clic externo; el usuario debe elegir un botón explícito."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Añade siempre aria-labelledby apuntando al encabezado del <dialog> (o aria-label si no hay título visible) para que el lector de pantalla anuncie el propósito del modal nada más abrirse."
      },
      {
        type: "callout",
        kind: "ojo",
        calloutTitle: "Compatibilidad",
        text: "<dialog> y method=\"dialog\" funcionan en todos los navegadores modernos desde hace años. closedby es más reciente: lo soportan Chrome y Edge desde la versión 134 y Firefox desde la 141, y Safari lo incorpora en la 27.3, todavía en beta cuando se escribió esta lección. Revisa su insignia Baseline en MDN antes de depender de él. Si un navegador no lo reconoce, el <dialog> sigue funcionando: solo pierde el cierre que configuraste, y un modal abierto con showModal() se seguirá cerrando con Esc."
      }
    ],
    summary: [
      "<dialog> coloca ventanas y confirmaciones en la capa superior sin conflictos de z-index.",
      "<form method=\"dialog\"> cierra el diálogo automáticamente al pulsar un botón de envío.",
      "closedby=\"any\" habilita light-dismiss al hacer clic fuera o pulsar Escape sin JS.",
      "closedby=\"closerequest\" responde solo a Escape/cierre de sistema y closedby=\"none\" exige acción explícita."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/dialog-nativo-y-closedby",
      quiz: {
        title: "Modales nativos con <dialog>",
        questions: [
          {
            prompt: "¿Qué hace <form method=\"dialog\"> dentro de un <dialog> cuando el usuario pulsa un botón submit?",
            options: [
              "Envía una petición POST al servidor actual",
              "Cierra el diálogo sin recargar la página y guarda el value del botón en returnValue",
              "Convierte el diálogo en un popover manual"
            ],
            correctIndex: 1,
            explanation: "method=\"dialog\" está diseñado específicamente para cerrar su <dialog> contenedor de forma declarativa."
          },
          {
            prompt: "¿Qué valor de closedby permite que el usuario cierre el <dialog> haciendo clic fuera en el ::backdrop?",
            options: ["closedby=\"none\"", "closedby=\"closerequest\"", "closedby=\"any\""],
            correctIndex: 2,
            explanation: "closedby=\"any\" habilita tanto el cierre con Escape como el light-dismiss al hacer clic en el fondo."
          }
        ]
      },
      order: {
        title: "Diálogo con cierre declarativo",
        instruction: "Ordena las piezas para formar un <dialog> modal con cierre mediante formulario.",
        items: [
          "  <form method=\"dialog\"><button type=\"submit\">Aceptar</button></form>",
          "</dialog>",
          "<dialog closedby=\"any\" aria-labelledby=\"aviso-t\">",
          "  <h2 id=\"aviso-t\">Cambios guardados</h2>"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "Abre <dialog> con sus atributos, incluye el encabezado referenciado, luego <form method=\"dialog\"> y cierra </dialog>."
      },
      detective: {
        title: "El botón de cerrar recarga la página",
        symptom: "Al pulsar el botón Aceptar dentro del diálogo, en lugar de cerrarse se recarga la página y aparece ? en la URL.",
        lines: [
          "<dialog open closedby=\"any\">",
          "  <h2>Aviso importante</h2>",
          "  <form method=\"get\">",
          "    <button type=\"submit\">Aceptar</button>",
          "  </form>",
          "</dialog>"
        ],
        bugLineIndex: 2,
        hint: "Revisa el atributo method del formulario interno.",
        fixes: [
          "Cambiar method=\"get\" por method=\"dialog\"",
          "Quitar el atributo closedby=\"any\"",
          "Cambiar <dialog> por <section>"
        ],
        correctFixIndex: 0,
        explanation: "method=\"get\" envía el formulario como navegación HTTP; method=\"dialog\" cierra el diálogo nativamente."
      },
      lab: {
        title: "Modal declarativo con closedby=\"any\"",
        instruction: "Configura un <dialog> con el atributo booleano open, closedby=\"any\", un encabezado <h2> y un <form method=\"dialog\"> que contenga un <button type=\"submit\">.",
        initialCode: `<dialog>
  <h2>Confirmar borrado</h2>
  <button type="button">Cerrar</button>
</dialog>`,
        rules: [
          { label: "Tiene <dialog> con atributo booleano open", type: "attr", selector: "dialog", attr: "open", value: "" },
          { label: "Configura closedby=\"any\" en <dialog>", type: "attr", selector: "dialog", attr: "closedby", value: "any" },
          { label: "Incluye <form method=\"dialog\"> dentro de <dialog>", type: "attr", selector: "dialog form", attr: "method", value: "dialog" },
          { label: "Tiene un <button type=\"submit\"> dentro del formulario", type: "attr", selector: "dialog form button", attr: "type", value: "submit" }
        ],
        hints: [
          "Añade open closedby=\"any\" en la etiqueta <dialog>.",
          "Envuelve el botón en <form method=\"dialog\"> y cambia su type a \"submit\"."
        ],
        solution: `<dialog open closedby="any">
  <h2>Confirmar borrado</h2>
  <form method="dialog">
    <button type="submit" value="cerrar">Cerrar</button>
  </form>
</dialog>`,
        solutionNote: "Ya tienes un diálogo en la capa superior con light-dismiss y cierre nativo sin JavaScript."
      }
    }
  },

  "html-interactivo-declarativo/popover-y-popovertarget": {
    lead: "Con el atributo global popover y popovertarget puedes construir menús desplegables, tarjetas informativas y avisos en la capa superior con cierre automático al hacer clic fuera.",
    visorHeading: "En el visor: popover automático frente a popover=\"manual\"",
    visorPresets: [
      {
        label: "Menú con popover",
        note: "popover sin valor equivale a popover=\"auto\": incluye light-dismiss al pulsar fuera o Escape.",
        code: `<button type="button" popovertarget="menu-cuenta">Mi cuenta</button>

<nav id="menu-cuenta" popover aria-label="Opciones de cuenta">
  <ul>
    <li><a href="#perfil">Editar perfil</a></li>
    <li><a href="#ajustes">Preferencias</a></li>
  </ul>
  <button type="button" popovertarget="menu-cuenta" popovertargetaction="hide">
    Cerrar menú
  </button>
</nav>`
      },
      {
        label: "Aviso con popover=\"manual\"",
        note: "popover=\"manual\" no se cierra al hacer clic fuera: exige una acción explícita.",
        code: `<button type="button" popovertarget="toast-ayuda" popovertargetaction="show">
  Mostrar aviso
</button>

<div id="toast-ayuda" popover="manual" role="status">
  <p>Borrador guardado en local.</p>
  <button type="button" popovertarget="toast-ayuda" popovertargetaction="hide">
    Entendido
  </button>
</div>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. ¿Qué resuelve el atributo popover?" },
      {
        type: "p",
        text: "Colocar el atributo global popover en un elemento lo oculta inicialmente y, al activarlo, lo promueve a la top layer del navegador. A diferencia de un <dialog> modal, un popover no bloquea ni oscurece el resto de la página."
      },
      {
        type: "ul",
        items: [
          "popover (o popover=\"auto\"): comportamiento estándar. Al abrirlo cierra otros popovers automáticos abiertos y se cierra solo al hacer clic fuera o pulsar Escape (light-dismiss).",
          "popover=\"manual\": no cierra otros popovers ni se cierra al hacer clic fuera; resulta útil para notificaciones tipo toast o paneles persistentes que deben cerrarse explícitamente.",
          "popover=\"hint\" (novedad: completo en Chrome y Edge 151 y en Firefox 153; Safari lo trae en la 27.3): pensado para tooltips. Se cierra con clic fuera como auto, pero al abrirse no cierra los popovers auto que ya estén abiertos, así que puedes mostrar una pista sobre un menú desplegado."
        ]
      },
      { type: "h2", text: "2. Conectar botones con popovertarget y popovertargetaction" },
      {
        type: "p",
        text: "Cualquier <button> (o <input type=\"button\">) puede controlar un popover indicando el id del destino en popovertarget. Además, el navegador expone automáticamente la relación semántica y el estado expandido al árbol de accesibilidad."
      },
      {
        type: "code",
        filename: "popover-acciones.html",
        text: `<button type="button" popovertarget="glosario-a11y">¿Qué es AOM?</button>
<aside id="glosario-a11y" popover>
  <p>Accessibility Object Model: el árbol que leen los lectores de pantalla.</p>
  <button type="button" popovertarget="glosario-a11y" popovertargetaction="hide">Cerrar</button>
</aside>`
      },
      {
        type: "p",
        text: "El atributo opcional popovertargetaction admite tres valores: \"toggle\" (por defecto, alterna abrir y cerrar), \"show\" (solo abre) y \"hide\" (solo cierra)."
      },
      {
        type: "callout",
        kind: "tip",
        text: "El botón disparador debe apuntar exactamente al id del elemento que lleva popover. Si olvidas el atributo popover en el destino, el botón no abrirá nada."
      },
      {
        type: "callout",
        kind: "tip",
        calloutTitle: "Compatibilidad y siguiente paso",
        text: "popover (auto y manual) es Baseline desde 2024: funciona en Chrome, Edge, Firefox y Safari. popover=\"hint\" es más nuevo (Chrome y Edge 151, Firefox 153 y Safari a partir de la 27.3), así que trátalo como mejora progresiva. Por defecto el navegador centra los popovers en la pantalla; para pegarlos al botón que los abre se usa CSS Anchor Positioning (position-anchor y position-area), que ya es trabajo de CSS y no de HTML."
      }
    ],
    summary: [
      "El atributo global popover promueve menús y tooltips a la capa superior sin conflictos de z-index.",
      "popover (auto) incluye light-dismiss y cierre exclusivo entre popovers; popover=\"manual\" requiere cierre explícito.",
      "popovertarget=\"id\" conecta un <button> con el elemento popover.",
      "popovertargetaction puede valer \"toggle\" (defecto), \"show\" o \"hide\"."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/popover-y-popovertarget",
      quiz: {
        title: "Popovers nativos en HTML",
        questions: [
          {
            prompt: "¿Cuál es la diferencia principal entre popover (auto) y popover=\"manual\"?",
            options: [
              "popover=\"manual\" no se cierra al hacer clic fuera ni cierra otros popovers abiertos",
              "popover=\"manual\" bloquea todo el fondo como un modal",
              "popover=\"auto\" necesita JavaScript para cerrarse con Escape"
            ],
            correctIndex: 0,
            explanation: "Un popover manual desactiva el light-dismiss y permite coexistir con otros flotantes hasta que se cierre explícitamente."
          },
          {
            prompt: "¿Qué valor de popovertargetaction hace que un botón sirva únicamente para cerrar el popover?",
            options: ["\"close\"", "\"hide\"", "\"none\""],
            correctIndex: 1,
            explanation: "popovertargetaction acepta \"toggle\", \"show\" y \"hide\"."
          },
          {
            prompt: "¿Qué diferencia a popover=\"hint\" de popover=\"auto\"?",
            options: [
              "hint bloquea el fondo como un modal",
              "hint está pensado para tooltips y al abrirse no cierra los popovers auto que ya estaban abiertos",
              "hint no se puede cerrar con Escape"
            ],
            correctIndex: 1,
            explanation: "Un tooltip debe poder aparecer sobre un menú abierto sin cerrarlo; por eso hint no cierra los popovers auto. Aún es una novedad sin soporte en todos los navegadores."
          }
        ]
      },
      order: {
        title: "Botón disparador y panel popover",
        instruction: "Ordena estos fragmentos para crear un botón que abra un popover con botón de cierre interno.",
        items: [
          "<div id=\"ficha\" popover>",
          "  <button type=\"button\" popovertarget=\"ficha\" popovertargetaction=\"hide\">Cerrar</button>",
          "<button type=\"button\" popovertarget=\"ficha\">Ver ficha</button>",
          "</div>"
        ],
        correctOrder: [2, 0, 1, 3],
        explanation: "Primero el botón disparador externo, luego la apertura de <div id=\"ficha\" popover>, su botón interno con hide y el cierre </div>."
      },
      detective: {
        title: "El botón no abre el menú flotante",
        symptom: "Al pulsar el botón «Compartir» no aparece el menú popover en pantalla.",
        lines: [
          "<button type=\"button\" popovertarget=\"menu-compartir\">Compartir</button>",
          "<div id=\"compartir-menu\" popover>",
          "  <a href=\"#copiar\">Copiar enlace</a>",
          "</div>"
        ],
        bugLineIndex: 1,
        hint: "Compara el valor de popovertarget con el id del contenedor.",
        fixes: [
          "Igualar el id a id=\"menu-compartir\" para que coincida con popovertarget",
          "Cambiar popover por open",
          "Cambiar el botón por un <span>"
        ],
        correctFixIndex: 0,
        explanation: "popovertarget debe coincidir letra por letra con el id del elemento que lleva el atributo popover."
      },
      lab: {
        title: "Menú de opciones con popover",
        instruction: "Conecta el botón con popovertarget=\"menu-opciones\", convierte #menu-opciones en un popover booleano e incluye dentro un botón de cierre con popovertarget=\"menu-opciones\" y popovertargetaction=\"hide\".",
        initialCode: `<button type="button">Opciones</button>
<div id="menu-opciones">
  <p>Sin configurar aún</p>
</div>`,
        rules: [
          { label: "El botón principal tiene popovertarget=\"menu-opciones\"", type: "attr", selector: "button[popovertarget]", attr: "popovertarget", value: "menu-opciones" },
          { label: "#menu-opciones lleva el atributo booleano popover", type: "attr", selector: "#menu-opciones", attr: "popover", value: "" },
          { label: "Incluye un botón interno con popovertargetaction=\"hide\"", type: "attr", selector: "#menu-opciones button[popovertarget=\"menu-opciones\"]", attr: "popovertargetaction", value: "hide" }
        ],
        hints: [
          "Añade popovertarget=\"menu-opciones\" al botón superior y popover a <div id=\"menu-opciones\" popover>.",
          "Dentro de #menu-opciones agrega <button type=\"button\" popovertarget=\"menu-opciones\" popovertargetaction=\"hide\">Cerrar</button>."
        ],
        solution: `<button type="button" popovertarget="menu-opciones">Opciones</button>
<div id="menu-opciones" popover>
  <p>Ajustes rápidos del documento</p>
  <button type="button" popovertarget="menu-opciones" popovertargetaction="hide">Cerrar</button>
</div>`,
        solutionNote: "Botón disparador, capa superior y cierre explícito funcionando con HTML puro."
      }
    }
  },

  "html-interactivo-declarativo/invoker-commands": {
    lead: "Invoker Commands lleva la idea de popovertarget más allá: con los atributos command y commandfor en un <button>, puedes abrir modales, cerrarlos o alternar popovers directamente desde HTML.",
    visorHeading: "En el visor: command y commandfor en acción",
    visorPresets: [
      {
        label: "Modal con show-modal y close",
        note: "Un botón abre el <dialog> como modal y otro dentro lo cierra sin una línea de JavaScript.",
        code: `<button type="button" commandfor="dialogo-perfil" command="show-modal">
  Editar perfil
</button>

<dialog id="dialogo-perfil" closedby="any" aria-labelledby="perfil-h">
  <h2 id="perfil-h">Editar perfil</h2>
  <p>Actualiza tu nombre visible.</p>
  <button type="button" commandfor="dialogo-perfil" command="close">
    Cerrar
  </button>
</dialog>`
      },
      {
        label: "Popover y comando --*",
        note: "toggle-popover es nativo; los prefijos -- como --toggle-popover o --siguiente-paso quedan para comandos personalizados.",
        code: `<button type="button" commandfor="tarjeta-info" command="toggle-popover">
  Alternar tarjeta (nativo)
</button>

<button type="button" commandfor="tarjeta-info" command="--toggle-popover">
  Acción personalizada (--*)
</button>

<aside id="tarjeta-info" popover>
  <p>Contenido controlado mediante Invoker Commands.</p>
</aside>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. ¿Qué son los Invoker Commands (Baseline 2025)?" },
      {
        type: "p",
        text: "Hasta hace poco, abrir un <dialog> como modal obligaba a escribir JavaScript (dialog.showModal()). Con Invoker Commands del HTML Living Standard, basta añadir dos atributos a un <button>: commandfor con el id del elemento destino y command con la acción a ejecutar."
      },
      { type: "h2", text: "2. Comandos integrados vs comandos personalizados (--*)" },
      {
        type: "ul",
        items: [
          "Para <dialog>: command=\"show-modal\" lo abre como modal en la capa superior; command=\"close\" lo cierra de inmediato; command=\"request-close\" solicita el cierre respetando closedby y el evento cancel.",
          "Para elementos [popover]: command=\"toggle-popover\", command=\"show-popover\" y command=\"hide-popover\" equivalen a usar popovertarget.",
          "Comandos personalizados (--*): cualquier nombre que empiece por doble guion, como --rotar-vista o --marcar-favorito, está reservado para comandos propios que puedes escuchar en JavaScript con el evento command sin chocar con futuros comandos estándar del navegador."
        ]
      },
      {
        type: "code",
        filename: "invoker-dialog.html",
        text: `<button type="button" commandfor="modal-borrar" command="show-modal">
  Eliminar cuenta
</button>

<dialog id="modal-borrar" closedby="closerequest">
  <h2>¿Eliminar cuenta?</h2>
  <p>Esta acción no se puede deshacer.</p>
  <button type="button" commandfor="modal-borrar" command="close">
    Cancelar
  </button>
</dialog>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Los atributos command y commandfor solo funcionan en elementos <button> (y nunca en <a> ni en <div>). Además, dentro de un <form>, recuerda usar type=\"button\" para que no envíe el formulario al pulsarse."
      },
      {
        type: "callout",
        kind: "ojo",
        calloutTitle: "Compatibilidad",
        text: "Invoker Commands llegó a los tres motores a finales de 2025: Chrome y Edge desde la versión 135, Firefox desde la 144 y Safari 26.2. En un navegador anterior el botón no hace nada, así que en acciones críticas (pagar, borrar o enviar datos) conserva un respaldo, como un enlace o un pequeño script, mientras tu público use versiones antiguas."
      }
    ],
    summary: [
      "commandfor=\"id\" y command=\"...\" permiten que un <button> dispare acciones nativas sobre otro elemento.",
      "show-modal, close y request-close controlan <dialog>; toggle-popover, show-popover y hide-popover controlan [popover].",
      "El prefijo -- (por ejemplo --toggle-popover o --mi-accion) se reserva para comandos personalizados.",
      "Invoker Commands solo es válido en <button>, no en enlaces <a> ni contenedores genéricos."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/invoker-commands",
      quiz: {
        title: "Invoker Commands en HTML",
        questions: [
          {
            prompt: "¿Qué combinación abre un <dialog id=\"aviso\"> como modal usando únicamente HTML?",
            options: [
              "<a href=\"#aviso\" command=\"show-modal\">Abrir</a>",
              "<button type=\"button\" commandfor=\"aviso\" command=\"show-modal\">Abrir</button>",
              "<button type=\"button\" popovertarget=\"aviso\" command=\"open\">Abrir</button>"
            ],
            correctIndex: 1,
            explanation: "Se necesita un <button> con commandfor apuntando al id del <dialog> y command=\"show-modal\"."
          },
          {
            prompt: "¿Para qué reserva la especificación los comandos que empiezan con doble guion (--), como --rotar-vista?",
            options: [
              "Para comandos obsoletos de Internet Explorer",
              "Para comandos personalizados definidos por el autor mediante el evento command",
              "Para desactivar el elemento destino"
            ],
            correctIndex: 1,
            explanation: "El prefijo -- evita colisiones entre acciones personalizadas del desarrollador y comandos integrados del estándar."
          }
        ]
      },
      order: {
        title: "Modal completo con Invoker Commands",
        instruction: "Ordena estos fragmentos para abrir y cerrar un <dialog> declarativamente.",
        items: [
          "  <button type=\"button\" commandfor=\"ayuda\" command=\"close\">Cerrar</button>",
          "</dialog>",
          "<button type=\"button\" commandfor=\"ayuda\" command=\"show-modal\">Ver ayuda</button>",
          "<dialog id=\"ayuda\" closedby=\"any\">"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "Primero el botón que invoca show-modal, luego la apertura de <dialog id=\"ayuda\">, el botón interno con close y </dialog>."
      },
      detective: {
        title: "El disparador no ejecuta el comando",
        symptom: "Al pulsar «Abrir ajustes», el modal nunca se abre aunque el id y el nombre del comando son correctos.",
        lines: [
          "<a commandfor=\"modal-ajustes\" command=\"show-modal\">",
          "  Abrir ajustes",
          "</a>",
          "<dialog id=\"modal-ajustes\">",
          "  <p>Preferencias generales</p>",
          "</dialog>"
        ],
        bugLineIndex: 0,
        hint: "Revisa qué etiqueta HTML está usando el elemento disparador.",
        fixes: [
          "Sustituir <a>...</a> por <button type=\"button\" commandfor=\"modal-ajustes\" command=\"show-modal\">Abrir ajustes</button>",
          "Cambiar command=\"show-modal\" por command=\"open\"",
          "Quitar el id del <dialog>"
        ],
        correctFixIndex: 0,
        explanation: "Los atributos command y commandfor únicamente están soportados en elementos <button>."
      },
      lab: {
        title: "Abre y cierra un <dialog> con Invoker Commands",
        instruction: "Configura el botón externo para abrir #modal-ayuda con command=\"show-modal\" y añade dentro de #modal-ayuda un botón con commandfor=\"modal-ayuda\" y command=\"close\".",
        initialCode: `<button type="button">Abrir ayuda</button>
<dialog id="modal-ayuda">
  <p>Atajos del teclado</p>
</dialog>`,
        rules: [
          { label: "El botón externo apunta con commandfor=\"modal-ayuda\"", type: "attr", selector: "button[commandfor]", attr: "commandfor", value: "modal-ayuda" },
          { label: "El botón externo usa command=\"show-modal\"", type: "attr", selector: "button[command=\"show-modal\"]", attr: "command", value: "show-modal" },
          { label: "Incluye un botón dentro de #modal-ayuda con command=\"close\" y commandfor=\"modal-ayuda\"", type: "attr", selector: "#modal-ayuda button[commandfor=\"modal-ayuda\"]", attr: "command", value: "close" }
        ],
        hints: [
          "En el primer botón añade commandfor=\"modal-ayuda\" command=\"show-modal\".",
          "Dentro de <dialog id=\"modal-ayuda\"> agrega <button type=\"button\" commandfor=\"modal-ayuda\" command=\"close\">Cerrar</button>."
        ],
        solution: `<button type="button" commandfor="modal-ayuda" command="show-modal">Abrir ayuda</button>
<dialog id="modal-ayuda">
  <p>Atajos del teclado</p>
  <button type="button" commandfor="modal-ayuda" command="close">Cerrar</button>
</dialog>`,
        solutionNote: "Tanto la apertura modal como el cierre quedan resueltos en HTML puro con command y commandfor."
      }
    }
  },

  "html-interactivo-declarativo/inert-y-hidden-until-found": {
    lead: "Ocultar visualmente no siempre significa inactivar, y ocultar un bloque no debería impedir que el usuario encuentre lo que busca con Ctrl+F. Para esos dos casos exactos nacieron inert y hidden=\"until-found\".",
    blocks: [
      { type: "h2", text: "1. El atributo booleano inert: congelar todo un subárbol" },
      {
        type: "p",
        text: "Cuando un panel lateral, un banner bloqueante o una transición dejan parte de la página fuera de uso, poner solo opacity: 0.4 en CSS deja los enlaces y botones activos para la tecla Tab y los lectores de pantalla. Añadir el atributo booleano inert a un contenedor resuelve todo a la vez:"
      },
      {
        type: "ul",
        items: [
          "Bloquea clics, selección de texto y edición dentro de ese subárbol.",
          "Saca a todos sus enlaces y botones del orden de tabulación (teclado).",
          "Oculta ese bloque completo del árbol de accesibilidad, como si tuviera aria-hidden=\"true\"."
        ]
      },
      {
        type: "code",
        filename: "inert-ejemplo.html",
        text: `<main inert>
  <h1>Panel principal (temporalmente bloqueado)</h1>
  <button type="button">No recibo clics ni foco con Tab</button>
</main>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "No uses inert sobre un elemento que actualmente tiene el foco del teclado sin mover el foco primero a la zona activa (por ejemplo, al cajón o modal abierto)."
      },
      { type: "h2", text: "2. Búsqueda en página con hidden=\"until-found\"" },
      {
        type: "p",
        text: "El atributo booleano hidden clásico oculta un elemento por completo (display: none): ni se ve ni aparece al pulsar Ctrl+F / Cmd+F. En cambio, hidden=\"until-found\" mantiene la sección oculta visualmente, pero permite que el buscador del navegador o un enlace de ancla (#seccion) encuentren texto en su interior, disparen el evento beforematch y la revelen automáticamente."
      },
      {
        type: "code",
        filename: "until-found.html",
        text: `<section id="garantia" hidden="until-found">
  <h2>Condiciones de garantía extendida</h2>
  <p>Cubre fallos eléctricos y baterías durante 36 meses.</p>
</section>`
      },
      {
        type: "callout",
        kind: "ojo",
        calloutTitle: "Compatibilidad",
        text: "inert es Baseline desde 2023. hidden=\"until-found\" funciona en Chrome y Edge desde la versión 102 (2022) y en Firefox desde la 148. Firefox 139 a 147 y Safari 26.2 ya lo reconocen, pero no desplazan bien la página hasta el texto encontrado. En un navegador sin soporte, el bloque se comporta como un hidden normal: queda oculto y la búsqueda en página no lo encuentra. No escondas ahí información imprescindible sin otra forma de llegar a ella, como un <details> o un enlace."
      }
    ],
    summary: [
      "inert es un atributo booleano que desactiva clics, selección, foco de teclado y lectura en todo un subárbol.",
      "Es ideal para inactivar el fondo mientras un overlay personalizado está abierto.",
      "hidden=\"until-found\" oculta contenido pero deja que Ctrl+F o un fragmento #id lo encuentren y lo revelen.",
      "Al revelarse un bloque hidden=\"until-found\", el navegador dispara el evento beforematch."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/inert-y-hidden-until-found",
      quiz: {
        title: "Bloqueo con inert y hidden=\"until-found\"",
        questions: [
          {
            prompt: "¿Qué hace el atributo inert que NO hace aria-hidden=\"true\"?",
            options: [
              "Cambia el color del texto a gris",
              "Impide además que los botones y enlaces internos reciban clics o foco con la tecla Tab",
              "Hace que Ctrl+F revele el contenido oculto"
            ],
            correctIndex: 1,
            explanation: "aria-hidden solo oculta al lector de pantalla, mientras que inert bloquea también ratón, selección y teclado."
          },
          {
            prompt: "¿Para qué sirve hidden=\"until-found\"?",
            options: [
              "Para ocultar un bloque visualmente pero permitir que Ctrl+F o un enlace #id lo encuentren y lo muestren",
              "Para eliminar un nodo del DOM definitivamente",
              "Para bloquear el envío de formularios"
            ],
            correctIndex: 0,
            explanation: "hidden=\"until-found\" mantiene el texto indexable por la búsqueda en página del navegador."
          },
          {
            prompt: "¿Qué ocurre con un bloque hidden=\"until-found\" en un navegador que no soporta ese valor?",
            options: [
              "Se muestra siempre visible",
              "Se comporta como hidden: queda oculto y Ctrl+F no lo encuentra",
              "El navegador muestra un error y no carga la página"
            ],
            correctIndex: 1,
            explanation: "Un valor desconocido de hidden equivale a hidden normal. Por eso no conviene esconder ahí contenido imprescindible sin un camino alternativo."
          }
        ]
      },
      order: {
        title: "Sección oculta buscable con enlace de salto",
        instruction: "Ordena estos fragmentos para enlazar a una sección oculta con hidden=\"until-found\".",
        items: [
          "  <p>Envíos gratuitos desde 50 €.</p>",
          "<a href=\"#tarifas\">Ver tarifas ocultas</a>",
          "</section>",
          "<section id=\"tarifas\" hidden=\"until-found\">"
        ],
        correctOrder: [1, 3, 0, 2],
        explanation: "El enlace apunta a #tarifas, y el navegador revelará la sección al navegar al fragmento o buscar en página."
      },
      detective: {
        title: "Ctrl+F no encuentra las respuestas colapsadas",
        symptom: "Los usuarios buscan palabras clave con Ctrl+F pero el navegador dice «0 resultados» aunque el texto existe en el HTML.",
        lines: [
          "<article>",
          "  <h2>Centro de ayuda</h2>",
          "  <section id=\"devoluciones\" hidden>",
          "    <p>Plazo de devolución de 30 días naturales.</p>",
          "  </section>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Revisa el valor del atributo hidden en la línea de <section>.",
        fixes: [
          "Cambiar hidden por hidden=\"until-found\"",
          "Añadir inert a la <section>",
          "Cambiar <section> por <div> manteniendo hidden"
        ],
        correctFixIndex: 0,
        explanation: "hidden sin valor oculta el contenido por completo para Ctrl+F; hidden=\"until-found\" permite encontrarlo y desplegarlo."
      },
      lab: {
        title: "Fondo inerte y sección buscable",
        instruction: "Añade el atributo booleano inert a <main> para inactivar el fondo, y configura hidden=\"until-found\" en <section id=\"terminos\"> manteniendo su contenido.",
        initialCode: `<main>
  <button type="button">Guardar cambios</button>
</main>
<section id="terminos">
  <h2>Términos</h2>
  <p>Condiciones completas del servicio.</p>
</section>`,
        rules: [
          { label: "Aplica el atributo booleano inert sobre <main>", type: "attr", selector: "main", attr: "inert", value: "" },
          { label: "Configura hidden=\"until-found\" en #terminos", type: "attr", selector: "#terminos", attr: "hidden", value: "until-found" },
          { label: "Conserva el párrafo dentro de #terminos", type: "selector", selector: "#terminos p" }
        ],
        hints: [
          "Escribe <main inert> en la primera etiqueta.",
          "Cambia la apertura de la sección a <section id=\"terminos\" hidden=\"until-found\">."
        ],
        solution: `<main inert>
  <button type="button">Guardar cambios</button>
</main>
<section id="terminos" hidden="until-found">
  <h2>Términos</h2>
  <p>Condiciones completas del servicio.</p>
</section>`,
        solutionNote: "El bloque principal queda inaccesible con inert mientras #terminos permanece localizable mediante búsqueda en página."
      }
    }
  },

  "html-interactivo-declarativo/edicion-arrastre-y-select-moderno": {
    lead: "HTML ofrece atributos globales para editar texto directamente en el navegador, controlar la ortografía y habilitar arrastre, además de una gran evolución del clásico <select>.",
    blocks: [
      { type: "h2", text: "1. Edición directa con contenteditable y spellcheck" },
      {
        type: "p",
        text: "El atributo global contenteditable permite que cualquier elemento sea editable sin usar un <textarea>. En HTML Living Standard existen dos modos clave:"
      },
      {
        type: "ul",
        items: [
          "contenteditable=\"true\" (o sin valor): permite editar texto enriquecido (negritas, saltos, HTML pegado).",
          "contenteditable=\"plaintext-only\": permite editar solo texto plano y limpia automáticamente formatos al pegar desde Word o la web.",
          "spellcheck=\"true\" | \"false\": indica si el corrector ortográfico debe subrayar errores (pon spellcheck=\"false\" en fragmentos de código o nombres de usuario)."
        ]
      },
      { type: "h2", text: "2. Elementos arrastrables con draggable" },
      {
        type: "p",
        text: "Por defecto, en una web solo los enlaces <a> y las imágenes <img> se pueden arrastrar. Si añades draggable=\"true\" a una tarjeta o elemento de lista, habilitas su arrastre nativo para integrarlo con la API de Drag and Drop (recuerda ofrecer siempre botones alternativos para usuarios de teclado)."
      },
      { type: "h2", text: "3. El <select> moderno y personalizable" },
      {
        type: "p",
        text: "El elemento <select> también ha evolucionado para superar sus limitaciones históricas de diseño sin perder accesibilidad nativa. Ojo: estas dos novedades no tienen el mismo soporte en los navegadores."
      },
      {
        type: "ul",
        items: [
          "Separadores nativos con <hr>: puedes colocar <hr> directamente entre <option> o <optgroup> para dividir bloques visualmente. Funciona hoy en los navegadores principales.",
          "<select> personalizable (con CSS appearance: base-select, disponible en Chrome y Edge 135 y en Safari 27; Firefox todavía no lo activa por defecto): permite incluir un <button><selectedcontent></selectedcontent></button> para controlar el botón disparador y colocar iconos o subtítulos dentro de cada <option>, manteniendo navegación por teclado y envío en <form>."
        ]
      },
      {
        type: "code",
        filename: "select-moderno.html",
        text: `<label for="pais">País de envío</label>
<select id="pais" name="pais">
  <button><selectedcontent></selectedcontent></button>
  <option value="es">España</option>
  <option value="mx">México</option>
  <hr>
  <option value="otro">Otro país</option>
</select>`
      },
      {
        type: "callout",
        kind: "ojo",
        calloutTitle: "Mejora progresiva, no Baseline",
        text: "El <select> personalizable todavía no es Baseline: Firefox aún no lo activa por defecto (solo con una opción experimental). Úsalo como mejora progresiva: un navegador sin soporte descarta el <button> y el <selectedcontent> al leer el HTML y muestra el <select> clásico, que sigue funcionando con teclado y enviándose en el formulario. Consulta su insignia en MDN antes de depender de él."
      }
    ],
    summary: [
      "contenteditable=\"plaintext-only\" habilita edición en línea evitando que se pegue HTML no deseado.",
      "spellcheck=\"false\" evita marcas ortográficas en campos técnicos o código.",
      "draggable=\"true\" permite arrastrar elementos distintos de <a> e <img>.",
      "<select> moderno admite <hr> como separador nativo y, con appearance: base-select (Chrome, Edge y Safari 27; aún no en Firefox), <button><selectedcontent></selectedcontent></button> y opciones enriquecidas."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/edicion-arrastre-y-select-moderno",
      quiz: {
        title: "Atributos interactivos y <select> moderno",
        questions: [
          {
            prompt: "¿Qué ventaja tiene contenteditable=\"plaintext-only\" frente a contenteditable=\"true\"?",
            options: [
              "Traduce el texto automáticamente",
              "Permite editar texto plano evitando que al pegar contenido se inserten etiquetas HTML y estilos externos",
              "Activa el arrastrar y soltar"
            ],
            correctIndex: 1,
            explanation: "plaintext-only restringe la edición y el pegado a texto sin formato."
          },
          {
            prompt: "¿Qué elemento puedes insertar dentro de un <select> para separar visualmente grupos de opciones sin usar trucos de texto?",
            options: ["<br>", "<hr>", "<p>"],
            correctIndex: 1,
            explanation: "El estándar HTML permite usar <hr> como separador nativo dentro de <select>."
          }
        ]
      },
      order: {
        title: "Lista <select> con grupos y separador",
        instruction: "Ordena estos fragmentos para construir un <select> con separador <hr>.",
        items: [
          "  <hr>",
          "<select name=\"plan\">",
          "  <option value=\"empresa\">Empresa</option>",
          "  <option value=\"basico\">Básico</option>",
          "</select>"
        ],
        correctOrder: [1, 3, 0, 2, 4],
        explanation: "Abre <select>, coloca la primera opción, el separador <hr>, la segunda opción y cierra </select>."
      },
      detective: {
        title: "El editor de código subraya palabras clave en rojo",
        symptom: "Un bloque donde el usuario edita etiquetas HTML subraya palabras como «fieldset» o «popovertarget» como faltas de ortografía y además deja pegar negritas de Word.",
        lines: [
          "<pre",
          "  id=\"snippet\"",
          "  contenteditable=\"true\"",
          "  spellcheck=\"true\"",
          ">&lt;button popovertarget=\"menu\"&gt;Abrir&lt;/button&gt;</pre>"
        ],
        bugLineIndex: 3,
        hint: "Revisa el atributo encargado de la revisión ortográfica en código.",
        fixes: [
          "Cambiar a spellcheck=\"false\" (y usar contenteditable=\"plaintext-only\")",
          "Añadir draggable=\"true\"",
          "Quitar el atributo id"
        ],
        correctFixIndex: 0,
        explanation: "Para bloques de código conviene spellcheck=\"false\" y contenteditable=\"plaintext-only\"."
      },
      lab: {
        title: "Nota editable, tarjeta arrastrable y <select> con <hr>",
        instruction: "Configura #nota con contenteditable=\"plaintext-only\" y spellcheck=\"true\", añade draggable=\"true\" a una tarjeta <article> y coloca un separador <hr> entre las opciones de <select>.",
        initialCode: `<div id="nota">
  <p>Escribe aquí tu recordatorio.</p>
</div>
<article class="tarjeta">Arrástrame</article>
<select name="plan">
  <option value="free">Gratis</option>
  <option value="pro">Profesional</option>
</select>`,
        rules: [
          { label: "#nota usa contenteditable=\"plaintext-only\"", type: "attr", selector: "#nota", attr: "contenteditable", value: "plaintext-only" },
          { label: "#nota activa spellcheck=\"true\"", type: "attr", selector: "#nota", attr: "spellcheck", value: "true" },
          { label: "La tarjeta <article> tiene draggable=\"true\"", type: "attr", selector: "article", attr: "draggable", value: "true" },
          { label: "Incluye un separador <hr> dentro de <select>", type: "selector", selector: "select > hr" }
        ],
        hints: [
          "En <div id=\"nota\"> añade contenteditable=\"plaintext-only\" spellcheck=\"true\".",
          "En <article> agrega draggable=\"true\", y entre los dos <option> añade <hr>."
        ],
        solution: `<div id="nota" contenteditable="plaintext-only" spellcheck="true">
  <p>Escribe aquí tu recordatorio.</p>
</div>
<article class="tarjeta" draggable="true">Arrástrame</article>
<select name="plan">
  <option value="free">Gratis</option>
  <hr>
  <option value="pro">Profesional</option>
</select>`,
        solutionNote: "Has combinado edición de texto plano, corrector ortográfico, arrastre nativo y <select> moderno."
      }
    }
  },

  "html-interactivo-declarativo/reto-de-marcado": {
    lead: "Es hora de unir todo lo aprendido en la Sección 9: acordeones con name, menús popover, modales con closedby e Invoker Commands sin escribir JavaScript.",
    blocks: [
      { type: "h2", text: "Escenario del reto: centro de ayuda interactivo" },
      {
        type: "p",
        text: "Vas a maquetar la barra interactiva y las preguntas frecuentes de una aplicación web moderna usando únicamente HTML Living Standard / Baseline 2025:"
      },
      {
        type: "ul",
        items: [
          "Un menú de acciones rápidas flotante con popover y popovertarget.",
          "Un cuadro de diálogo modal (<dialog closedby=\"any\">) abierto y cerrado con Invoker Commands (commandfor y command).",
          "Un acordeón exclusivo de al menos dos preguntas usando <details name=\"soporte\"> y <summary>."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Comprueba cada atributo booleano (popover, open) sin asignar valores inventados como \"true\", y verifica que todos los id coincidan con popovertarget y commandfor."
      }
    ],
    summary: [
      "popover + popovertarget resuelven menús y tooltips ligeros en la top layer.",
      "commandfor + command (show-modal / close) controlan <dialog> declarativamente.",
      "details[name] organiza preguntas frecuentes exclusivas sin JavaScript."
    ],
    exercises: {
      topicId: "html-interactivo-declarativo/reto-de-marcado",
      quiz: {
        title: "Repaso de HTML interactivo declarativo",
        questions: [
          {
            prompt: "Si necesitas un menú desplegable que se cierre al hacer clic fuera, ¿qué mecanismo HTML es el más adecuado?",
            options: [
              "<div popover> controlado con popovertarget",
              "<dialog closedby=\"none\">",
              "<details name=\"menu\" inert>"
            ],
            correctIndex: 0,
            explanation: "popover incluye light-dismiss automático sin bloquear el resto de la página como un modal."
          },
          {
            prompt: "¿Qué combinación abre un <dialog id=\"confirmar\"> como modal con cierre por fondo o Escape?",
            options: [
              "<button commandfor=\"confirmar\" command=\"show-modal\"> + <dialog id=\"confirmar\" closedby=\"any\">",
              "<a href=\"#confirmar\" popovertarget=\"confirmar\"> + <dialog id=\"confirmar\">",
              "<button commandfor=\"confirmar\" command=\"toggle-popover\"> + <dialog id=\"confirmar\" inert>"
            ],
            correctIndex: 0,
            explanation: "command=\"show-modal\" abre el diálogo como modal y closedby=\"any\" habilita el cierre con clic externo o Escape."
          }
        ]
      },
      order: {
        title: "Flujo declarativo completo",
        instruction: "Ordena las piezas para construir el disparador del menú popover, el modal con Invoker Commands y el acordeón.",
        items: [
          "<dialog id=\"modal-contacto\" closedby=\"any\"><button type=\"button\" commandfor=\"modal-contacto\" command=\"close\">Cerrar</button></dialog>",
          "<details name=\"ayuda\" open><summary>¿Tiene coste?</summary><p>No.</p></details>",
          "<button type=\"button\" popovertarget=\"menu-ayuda\">Atajos</button>",
          "<div id=\"menu-ayuda\" popover><p>Pulsa ? para ver atajos.</p></div>",
          "<button type=\"button\" commandfor=\"modal-contacto\" command=\"show-modal\">Contactar</button>"
        ],
        correctOrder: [2, 3, 4, 0, 1],
        explanation: "Cada disparador queda junto a su elemento objetivo (popover y dialog) seguido del acordeón <details>."
      },
      detective: {
        title: "Tres errores declarativos en una interfaz",
        symptom: "El panel flotante aparece visible en medio del flujo normal, no como popover flotante en la capa superior.",
        lines: [
          "<section>",
          "  <button type=\"button\" popovertarget=\"panel-info\">Info</button>",
          "  <div id=\"panel-info\" hidden=\"until-found\">",
          "    <p>Versión 2.5 disponible</p>",
          "  </div>",
          "</section>"
        ],
        bugLineIndex: 2,
        hint: "popovertarget solo puede abrir elementos marcados con el atributo popover.",
        fixes: [
          "Sustituir hidden=\"until-found\" por el atributo booleano popover en #panel-info",
          "Añadir inert al <button>",
          "Cambiar <div id=\"panel-info\"> por <summary>"
        ],
        correctFixIndex: 0,
        explanation: "Para participar en la capa superior controlada por popovertarget, el destino debe tener el atributo popover."
      },
      lab: {
        title: "Reto integrador: centro de ayuda sin JS",
        instruction: "Completa la interfaz declarativa: 1) botón con popovertarget=\"menu-rapido\" y <div id=\"menu-rapido\" popover>; 2) botón con commandfor=\"modal-ticket\" y command=\"show-modal\" junto a <dialog id=\"modal-ticket\" closedby=\"any\"> con un botón interno command=\"close\"; 3) dos <details name=\"soporte\"> con <summary> (el primero con open).",
        initialCode: `<header>
  <button type="button">Acciones</button>
  <div id="menu-rapido">
    <a href="#guia">Guía rápida</a>
  </div>
  <button type="button">Abrir ticket</button>
</header>
<dialog id="modal-ticket">
  <h2>Nuevo ticket</h2>
</dialog>
<section>
  <details>
    <p>Respuesta inmediata.</p>
  </details>
</section>`,
        rules: [
          { label: "Botón con popovertarget=\"menu-rapido\"", type: "attr", selector: "button[popovertarget]", attr: "popovertarget", value: "menu-rapido" },
          { label: "#menu-rapido lleva el atributo booleano popover", type: "attr", selector: "#menu-rapido", attr: "popover", value: "" },
          { label: "Botón con commandfor=\"modal-ticket\" y command=\"show-modal\"", type: "attr", selector: "button[commandfor=\"modal-ticket\"]", attr: "command", value: "show-modal" },
          { label: "<dialog id=\"modal-ticket\"> usa closedby=\"any\"", type: "attr", selector: "#modal-ticket", attr: "closedby", value: "any" },
          { label: "Botón dentro de #modal-ticket con command=\"close\" y commandfor=\"modal-ticket\"", type: "attr", selector: "#modal-ticket button[commandfor=\"modal-ticket\"]", attr: "command", value: "close" },
          { label: "Al menos 2 <details name=\"soporte\">", type: "countAtLeast", selector: "details[name=\"soporte\"]", min: 2 },
          { label: "Al menos 2 <summary> directos dentro de <details>", type: "countAtLeast", selector: "details > summary", min: 2 },
          { label: "Uno de los <details> inicia con open", type: "attr", selector: "details[name=\"soporte\"]", attr: "open", value: "" }
        ],
        hints: [
          "Añade popovertarget=\"menu-rapido\" al primer botón y popover al <div id=\"menu-rapido\">.",
          "En el segundo botón usa commandfor=\"modal-ticket\" command=\"show-modal\"; en el <dialog> añade closedby=\"any\" y dentro un botón con commandfor=\"modal-ticket\" command=\"close\".",
          "Completa la <section> con dos <details name=\"soporte\"> (el primero con open) y su <summary> en cada uno."
        ],
        solution: `<header>
  <button type="button" popovertarget="menu-rapido">Acciones</button>
  <div id="menu-rapido" popover>
    <a href="#guia">Guía rápida</a>
  </div>
  <button type="button" commandfor="modal-ticket" command="show-modal">Abrir ticket</button>
</header>
<dialog id="modal-ticket" closedby="any">
  <h2>Nuevo ticket</h2>
  <p>Describe tu consulta para el equipo.</p>
  <button type="button" commandfor="modal-ticket" command="close">Cerrar</button>
</dialog>
<section>
  <details name="soporte" open>
    <summary>¿Cuál es el horario de atención?</summary>
    <p>De lunes a viernes, de 9:00 a 18:00.</p>
  </details>
  <details name="soporte">
    <summary>¿Cómo adjunto capturas?</summary>
    <p>Desde el modal de nuevo ticket.</p>
  </details>
</section>`,
        solutionNote: "Has construido menú popover, modal con Invoker Commands y acordeón exclusivo con 0 líneas de JavaScript."
      }
    }
  }
};
