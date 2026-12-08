import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC3_LESSONS: Record<string, LessonContent> = {
  "texto-y-jerarquia/encabezados-y-hgroup": {
    lead: "Los encabezados de <h1> a <h6> no existen para agrandar o achicar letras, sino para trazar el índice real de la página que leen tanto los usuarios como las tecnologías de apoyo.",
    visorHeading: "En el visor: jerarquía continua y <hgroup>",
    visorPresets: [
      {
        label: "Jerarquía y hgroup",
        note: "Observa cómo <hgroup> une un título con su subtítulo <p> sin romper la escala de encabezados.",
        code: `<article>
  <hgroup>
    <p>Guía práctica · Sección 3</p>
    <h1>La arquitectura del texto web</h1>
    <p>Cómo organizar capítulos sin saltos de nivel</p>
  </hgroup>
  <h2>1. Primer apartado</h2>
  <p>Contenido introductorio del apartado.</p>
  <h3>1.1 Detalle específico</h3>
  <p>Subtema dependiente del apartado anterior.</p>
</article>`
      },
      {
        label: "Salto incorrecto",
        note: "Pasar directo de <h1> a <h4> rompe el árbol de navegación por encabezados.",
        code: `<article>
  <h1>Manual de usuario</h1>
  <h4>Instalación rápida</h4>
  <p>No uses <h4> solo porque te gusta su tamaño visual.</p>
</article>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. De <h1> a <h6>: un esquema sin saltos" },
      {
        type: "p",
        text: "Los seis niveles de encabezado funcionan como el índice de un libro. <h1> nombra el tema principal del documento; <h2> abre las grandes secciones; <h3> subdivide un <h2>, y así hasta <h6>. Muchas personas con lector de pantalla navegan saltando directamente de encabezado en encabezado, así que saltar de <h1> a <h4> les hace pensar que se perdieron niveles intermedios."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "El fin del mito del outline automático: en los inicios de HTML5 se propuso un algoritmo que convertía varios <h1> dentro de <section> en <h2> automáticamente. Ningún navegador ni lector de pantalla lo implementó jamás y el estándar HTML Living lo descartó. Usa un solo <h1> principal y sigue el orden <h2>, <h3>, <h4> de forma explícita."
      },
      { type: "h2", text: "2. <hgroup>: antetítulo o subtítulo sin inventar otro heading" },
      {
        type: "p",
        text: "A menudo quieres poner una pequeña categoría encima del título o una bajada explicativa debajo. Si usas <h2> para el subtítulo, contaminas el índice del documento con una sección falsa. En el HTML Living Standard actual, <hgroup> agrupa exactamente un encabezado (<h1>–<h6>) junto con uno o más <p> acompañantes."
      },
      {
        type: "code",
        filename: "hgroup.html",
        text: `<header>
  <hgroup>
    <p>Crónica de viaje</p>
    <h1>Cuarenta horas en tren nocturno</h1>
    <p>Un recorrido de norte a sur sin tomar un solo avión</p>
  </hgroup>
</header>`
      }
    ],
    summary: [
      "Elige <h1>–<h6> por jerarquía lógica, nunca por el tamaño de letra.",
      "Mantén un único <h1> principal y avanza nivel por nivel (<h2>, luego <h3>) sin saltos.",
      "El antiguo algoritmo automático de outline por <section> nunca existió en navegadores reales.",
      "Usa <hgroup> para agrupar un solo encabezado con párrafos de antetítulo o subtítulo."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/encabezados-y-hgroup",
      quiz: {
        title: "Jerarquía de encabezados y <hgroup>",
        questions: [
          {
            prompt: "¿Por qué conviene evitar saltar de <h1> directamente a <h4>?",
            options: [
              "Porque <h4> solo funciona dentro de <footer>",
              "Porque rompe la estructura lógica del índice y desorienta a quienes navegan por encabezados con lectores de pantalla",
              "Porque el navegador ignora cualquier encabezado mayor que <h3>"
            ],
            correctIndex: 1,
            explanation: "Los usuarios de lectores de pantalla saltan entre niveles de encabezado esperando una jerarquía continua."
          },
          {
            prompt: "Según el HTML Living Standard actual, ¿qué debe contener <hgroup>?",
            options: [
              "Varios <h1> seguidos para mejorar el SEO",
              "Un único elemento de encabezado (<h1>–<h6>) acompañado de uno o más <p> (antetítulo o subtítulo)",
              "Únicamente enlaces de navegación"
            ],
            correctIndex: 1,
            explanation: "<hgroup> asocia un título principal con párrafos complementarios sin crear falsos subniveles en el esquema."
          }
        ]
      },
      order: {
        title: "Índice jerárquico correcto",
        instruction: "Ordena estos encabezados para formar un esquema continuo dentro de un artículo.",
        items: [
          "  <h3>Ingredientes secos</h3>",
          "<h1>Receta de pan rústico</h1>",
          "  <h2>Preparación previa</h2>",
          "  <h2>Horneado y reposo</h2>"
        ],
        correctOrder: [1, 2, 0, 3],
        explanation: "<h1> abre el documento, <h2> abre el primer bloque, <h3> lo detalla y otro <h2> abre el siguiente bloque."
      },
      detective: {
        title: "Subtítulo que rompe el esquema",
        symptom: "El árbol de accesibilidad muestra un falso subcapítulo vacío debajo del título principal.",
        lines: [
          "<article>",
          "  <h1>Guía de bicicletas urbanas</h1>",
          "  <h4>Todo lo que necesitas saber antes de elegir cuadro</h4>",
          "  <h2>Tipos de cuadro</h2>",
          "  <p>Acero, aluminio y cromo-molibdeno.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Un subtítulo no es una sección ni debería usar un nivel de encabezado arbitrario.",
        fixes: [
          "Agrupar <h1> y el subtítulo como <p> dentro de <hgroup>",
          "Cambiar <h2> por <h5>",
          "Eliminar <h1> y dejar solo <h4>"
        ],
        correctFixIndex: 0,
        explanation: "Meter <h1> y un <p> dentro de <hgroup> evita crear un falso nivel <h4> antes del primer <h2>."
      },
      lab: {
        title: "Estructura un artículo con <hgroup> y jerarquía limpia",
        instruction: "Crea un <article> que contenga un <hgroup> (con un <h1> y un <p> subtítulo), seguido de un <h2> y dentro de ese apartado un <h3> sin saltos de nivel.",
        initialCode: `<article>
  <h1>Título principal</h1>
  <h4>Subsección saltada</h4>
</article>`,
        rules: [
          { label: "Usa <hgroup> dentro de <article>", type: "selector", selector: "article hgroup" },
          { label: "<hgroup> incluye <h1> y <p>", type: "selector", selector: "article hgroup h1 + p" },
          { label: "Tiene <h2> después del <hgroup>", type: "selector", selector: "article h2" },
          { label: "Tiene <h3> sin saltos y prohíbe <h4>", type: "selector", selector: "article h3" },
          { label: "No quedan encabezados <h4> sueltos", type: "forbidSelector", selector: "h4" }
        ],
        hints: [
          "Envuelve <h1> y un <p> de subtítulo dentro de <hgroup>...</hgroup>.",
          "Reemplaza el <h4> por un <h2> seguido de un <p> y un <h3>."
        ],
        solution: `<article>
  <hgroup>
    <h1>Título principal</h1>
    <p>Bajada explicativa del artículo</p>
  </hgroup>
  <h2>Primer capítulo</h2>
  <p>Introducción del capítulo.</p>
  <h3>Detalle del capítulo</h3>
  <p>Contenido específico.</p>
</article>`,
        solutionNote: "Así el árbol de encabezados avanza limpiamente de h1 a h2 y h3, mientras el subtítulo queda asociado en hgroup."
      }
    }
  },

  "texto-y-jerarquia/parrafos-saltos-separadores": {
    lead: "No todo corte en un texto significa lo mismo. HTML distingue entre un nuevo párrafo (<p>), un salto de línea obligatorio (<br>), un punto de corte sugerido (<wbr>) y un cambio de tema (<hr>).",
    blocks: [
      { type: "h2", text: "1. <p>: bloques de pensamiento completo" },
      {
        type: "p",
        text: "Usa <p> para agrupar frases que forman un párrafo coherente. Un error muy frecuente es insertar párrafos vacíos (<p></p>) o varios <br><br> seguidos para crear separación visual: el espaciado es tarea del diseño, nunca del HTML."
      },
      { type: "h2", text: "2. <br> vs <wbr>: salto forzado frente a corte sugerido" },
      {
        type: "ul",
        items: [
          "<br> (line break): inserta un salto de línea obligatorio SOLO cuando el salto forma parte del significado del texto, como los versos de un poema o las líneas de una dirección postal.",
          "<wbr> (word break opportunity): indica al navegador «si esta palabra o URL larga no cabe en la línea, puedes partirla justo aquí». Si cabe entera, no se ve nada."
        ]
      },
      {
        type: "code",
        filename: "saltos-y-separadores.html",
        text: `<article>
  <h2>Envío postal</h2>
  <p>
    Taller del Puerto<br>
    Calle del Muelle, 14<br>
    11006 Cádiz
  </p>

  <hr>

  <h2>Enlace de documentación</h2>
  <p>Consulta el módulo en <code>https://ejemplo.com/docs/<wbr>semantica/<wbr>texto-y-jerarquia</code>.</p>
</article>`
      },
      { type: "h2", text: "3. <hr>: cambio temático, no una línea decorativa" },
      {
        type: "p",
        text: "Aunque visualmente se dibuje como una raya horizontal, <hr> significa thematic break (cambio de escena o transición de tema dentro de una sección, como un cambio de escena en una novela). Si solo quieres un borde decorativo entre bloques sin cambio de tema, eso pertenece al estilo visual."
      }
    ],
    summary: [
      "<p> representa párrafos de texto; nunca añadas <p> vacíos para generar márgenes.",
      "<br> solo se justifica cuando el salto de línea es parte del contenido (poemas, direcciones postales).",
      "<wbr> ofrece puntos de corte opcionales dentro de palabras o URLs muy largas.",
      "<hr> marca una transición temática entre párrafos o escenas."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/parrafos-saltos-separadores",
      quiz: {
        title: "Párrafos, saltos y separadores",
        questions: [
          {
            prompt: "¿En cuál de estos casos es semánticamente correcto usar <br>?",
            options: [
              "Para separar dos párrafos distintos de un artículo",
              "Para separar los versos de un poema o las líneas de una dirección postal",
              "Para dejar cinco líneas en blanco encima del pie de página"
            ],
            correctIndex: 1,
            explanation: "<br> solo debe usarse cuando la división de líneas es parte intrínseca del contenido."
          },
          {
            prompt: "¿Qué hace el elemento vacío <wbr> dentro de una URL o palabra muy larga?",
            options: [
              "Fuerza siempre un salto de línea aunque sobre espacio",
              "Sugiere al navegador un lugar seguro donde partir la palabra solo si falta espacio horizontal",
              "Dibuja una línea horizontal divisoria"
            ],
            correctIndex: 1,
            explanation: "<wbr> es un punto de ruptura opcional invisible cuando hay espacio suficiente."
          }
        ]
      },
      order: {
        title: "Escenas separadas por transición temática",
        instruction: "Ordena estos fragmentos para formar un relato con cambio de escena entre dos párrafos.",
        items: [
          "<hr>",
          "<p>Al día siguiente, el puerto amaneció en calma.</p>",
          "<p>Aquella noche la tormenta golpeó el faro sin descanso.</p>"
        ],
        correctOrder: [2, 0, 1],
        explanation: "El primer párrafo cierra la escena nocturna, <hr> marca el salto temático y el segundo párrafo abre el nuevo día."
      },
      detective: {
        title: "Párrafos separados con dobles <br>",
        symptom: "En lugar de párrafos independientes, todo el artículo es un bloque continuo separado por <br><br>.",
        lines: [
          "<article>",
          "  <h2>Crónica breve</h2>",
          "  <p>El tren salió puntual.<br><br>Tres horas después cruzaba la sierra.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Dos ideas consecutivas en prosa deben ser dos elementos <p>, no saltos <br> encadenados.",
        fixes: [
          "Dividir en dos párrafos independientes: <p>El tren salió puntual.</p><p>Tres horas después cruzaba la sierra.</p>",
          "Cambiar <br><br> por <wbr><wbr>",
          "Sustituir <p> por <span>"
        ],
        correctFixIndex: 0,
        explanation: "Cada párrafo de prosa merece su propio elemento <p>; usar <br><br> rompe la semántica de párrafo."
      },
      lab: {
        title: "Dirección postal, transición temática y corte sugerido",
        instruction: "Crea un <article> con: un <p> de dirección postal usando <br>, un separador temático <hr>, y otro <p> que incluya una ruta larga con al menos un <wbr>.",
        initialCode: `<article>
  <p>Calle Mayor 10, Madrid</p>
  <p>https://recursos.ejemplo.com/documentacion/estandar-html</p>
</article>`,
        rules: [
          { label: "Usa <br> dentro del primer <p>", type: "selector", selector: "article p br" },
          { label: "Incluye transición temática <hr>", type: "selector", selector: "article hr" },
          { label: "Incluye al menos un <wbr> en el segundo <p>", type: "selector", selector: "article p wbr" },
          { label: "Mantiene al menos dos párrafos <p>", type: "countAtLeast", selector: "article p", min: 2 }
        ],
        hints: [
          "Divide la dirección en líneas usando <br> dentro del primer <p>.",
          "Coloca <hr> entre los dos <p> e inserta <wbr> antes de /documentacion y /estandar-html."
        ],
        solution: `<article>
  <p>
    Calle Mayor, 10<br>
    28013 Madrid
  </p>
  <hr>
  <p>https://recursos.ejemplo.com/<wbr>documentacion/<wbr>estandar-html</p>
</article>`,
        solutionNote: "Cada etiqueta cumple su función exacta: <p> para bloques, <br> en la dirección, <hr> entre temas y <wbr> en la URL."
      }
    }
  },

  "texto-y-jerarquia/enfasis-e-importancia": {
    lead: "En pantalla <em> e <i> se ven en cursiva, y <strong> y <b> se ven en negrita. Sin embargo, para el navegador, los lectores de pantalla y el estándar HTML significan cosas muy distintas.",
    visorHeading: "En el visor: énfasis e importancia frente a tipografía",
    visorPresets: [
      {
        label: "Semántica en texto",
        note: "Observa cómo cada etiqueta expresa una intención distinta aunque compartan estilo por defecto.",
        code: `<article>
  <p><strong>Aviso importante:</strong> desconecta la corriente antes de abrir la tapa.</p>
  <p>Yo <em>no</em> pedí cancelar el pedido (solo cambiar la fecha).</p>
  <p>En botánica el olivo se conoce como <i lang="la">Olea europaea</i>.</p>
  <p>El menú incluye <b>pan de masa madre</b> y <b>aceite virgen</b>.</p>
  <p>Resultado buscado: aprende <mark>semántica HTML</mark> desde cero.</p>
</article>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. <em> frente a <i>: cambio de tono o voz distinta" },
      {
        type: "ul",
        items: [
          "<em> (stress emphasis): marca énfasis que cambia el sentido o la entonación de la frase («Debes entregarlo *hoy*, no mañana»).",
          "<i> (idiomatic / alternate voice): señala texto con voz distinta sin énfasis emocional, como términos técnicos, nombres científicos (<i lang=\"la\">Homo sapiens</i>), pensamientos internos o extranjerismos (<i lang=\"fr\">déjà vu</i>)."
        ]
      },
      { type: "h2", text: "2. <strong> frente a <b>: urgencia real o simple resalte" },
      {
        type: "ul",
        items: [
          "<strong> (strong importance): indica importancia seria, gravedad o urgencia («<strong>Peligro:</strong> superficie caliente»).",
          "<b> (bring attention to): llama la atención visual sobre palabras clave o nombres de productos en un resumen sin añadir gravedad ni importancia crítica."
        ]
      },
      { type: "h2", text: "3. <mark>: texto resaltado por relevancia" },
      {
        type: "p",
        text: "La etiqueta <mark> funciona como un rotulador fluorescente contextual: destaca coincidencias en resultados de búsqueda o un fragmento concreto que quieres señalar dentro de una cita larga."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Si solo quieres poner en cursiva o negrita un bloque entero por estética decorativa, no uses <i> ni <b> por costumbre: usa CSS. Reserva estas etiquetas para cuando aporten el matiz de significado adecuado."
      },
      { type: "h2", text: "4. <small> y <u>: letra pequeña y anotaciones" },
      {
        type: "ul",
        items: [
          "<small> no significa «texto más pequeño», sino comentario al margen o letra pequeña: avisos legales, derechos de autor, condiciones o atribuciones. El tamaño lo decide el CSS.",
          "<u> marca una anotación sin palabras sobre el texto, como señalar una palabra mal escrita en un corrector o un nombre propio en ciertas escrituras. Úsalo poco: el subrayado se confunde con un enlace. Para destacar usa <em>, <strong> o <mark>, y para títulos de obras usa <cite>."
        ]
      },
      {
        type: "code",
        filename: "small-u.html",
        text: `<footer>
  <p><small>© 2026 Rueda Libre · Precios con impuestos incluidos.</small></p>
</footer>

<p>Corrige la palabra <u class="error-ortografia">recivir</u> por «recibir».</p>`
      }
    ],
    summary: [
      "<em> aporta énfasis entonacional que altera el significado; <i> marca extranjerismos, taxonomías o voces alternas.",
      "<strong> transmite importancia o urgencia seria; <b> destaca palabras clave sin gravedad extra.",
      "<mark> resalta fragmentos relevantes para el contexto actual (como términos buscados).",
      "<small> es letra pequeña o comentario al margen (avisos, copyright); <u> es una anotación y conviene usarlo poco."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/enfasis-e-importancia",
      quiz: {
        title: "Semántica de énfasis en línea",
        questions: [
          {
            prompt: "¿Qué etiqueta es la más adecuada para envolver el nombre científico «Felis catus» dentro de un artículo?",
            options: ["<strong>", "<i>", "<mark>"],
            correctIndex: 1,
            explanation: "<i> representa términos técnicos o taxonómicos en otra voz o idioma sin implicar énfasis emocional."
          },
          {
            prompt: "¿Cuál usarías para «Advertencia: no mezclar con lejía»?",
            options: ["<b>", "<strong>", "<i>"],
            correctIndex: 1,
            explanation: "<strong> expresa importancia grave o urgencia real."
          },
          {
            prompt: "¿Cuál es el uso correcto de <small>?",
            options: [
              "Reducir el tamaño de cualquier texto que quieras ver más pequeño",
              "Marcar letra pequeña o comentarios al margen, como avisos legales o derechos de autor",
              "Crear subíndices en fórmulas químicas"
            ],
            correctIndex: 1,
            explanation: "<small> aporta significado (letra pequeña); el tamaño visual se controla con CSS. Para subíndices existe <sub>."
          }
        ]
      },
      order: {
        title: "Construye una advertencia con énfasis y término técnico",
        instruction: "Ordena estos fragmentos para formar un párrafo coherente.",
        items: [
          "en estado <i lang=\"en\">standby</i>.</p>",
          "<p><strong>Atención:</strong>",
          " no apagues el equipo <em>durante</em> la actualización "
        ],
        correctOrder: [1, 2, 0],
        explanation: "Comienza con la advertencia <strong>, sigue con el énfasis <em> y termina con el extranjerismo en <i>."
      },
      detective: {
        title: "Énfasis mal elegido para una alerta crítica",
        symptom: "El aviso de seguridad se marcó con una etiqueta meramente visual sin valor de urgencia.",
        lines: [
          "<section>",
          "  <h2>Instrucciones de uso</h2>",
          "  <p><b>Peligro:</b> riesgo eléctrico al retirar la cubierta.</p>",
          "</section>"
        ],
        bugLineIndex: 2,
        hint: "Un aviso de peligro real requiere importancia fuerte, no solo atraer la vista.",
        fixes: [
          "Cambiar <b>Peligro:</b> por <strong>Peligro:</strong>",
          "Cambiar <b>Peligro:</b> por <mark>Peligro:</mark>",
          "Cambiar <p> por <div>"
        ],
        correctFixIndex: 0,
        explanation: "<strong> es la etiqueta semántica para advertencias de gravedad o urgencia."
      },
      lab: {
        title: "Diferencia importancia, énfasis, idioma alterno y resaltado",
        instruction: "Edita el <article> para usar <strong> en «Aviso:», <em> en «antes», <i lang=\"en\"> en «backup» y <mark> para destacar «copia de seguridad».",
        initialCode: `<article>
  <p>Aviso: realiza siempre una copia de seguridad antes de borrar datos (en inglés se llama backup).</p>
</article>`,
        rules: [
          { label: "Usa <strong> para «Aviso:»", type: "text", selector: "article p strong", expectedText: "Aviso" },
          { label: "Usa <em> para «antes»", type: "text", selector: "article p em", expectedText: "antes" },
          { label: "Usa <i lang=\"en\"> para «backup»", type: "attr", selector: "article p i", attr: "lang", value: "en" },
          { label: "Usa <mark> para resaltar «copia de seguridad»", type: "text", selector: "article p mark", expectedText: "copia de seguridad" }
        ],
        hints: [
          "Envuelve Aviso: en <strong> y copia de seguridad en <mark>.",
          "Envuelve antes en <em> y backup en <i lang=\"en\">backup</i>."
        ],
        solution: `<article>
  <p><strong>Aviso:</strong> realiza siempre una <mark>copia de seguridad</mark> <em>antes</em> de borrar datos (en inglés se llama <i lang="en">backup</i>).</p>
</article>`,
        solutionNote: "Cuatro etiquetas visuales parecidas en apariencia, cada una con su significado exacto en el DOM."
      }
    }
  },

  "texto-y-jerarquia/citas-y-abreviaturas": {
    lead: "Citar fuentes correctamente, definir siglas la primera vez que aparecen y marcar qué término estás explicando convierte un texto común en documentación clara y verificable.",
    blocks: [
      { type: "h2", text: "1. Citas en bloque (<blockquote>) y en línea (<q>)" },
      {
        type: "p",
        text: "Para citas extensas independientes usa <blockquote>, que suele contener uno o varios <p> y admite el atributo cite=\"https://...\" con la URL de origen. Para citas breves integradas dentro de una frase usa <q>: el navegador añade automáticamente las comillas adecuadas al idioma (lang) del documento, así que no las escribas a mano."
      },
      {
        type: "code",
        filename: "citas-y-definiciones.html",
        text: `<article>
  <p>El concepto de <dfn><abbr title="Document Object Model">DOM</abbr></dfn> describe el árbol vivo de nodos que crea el navegador.</p>

  <blockquote cite="https://html.spec.whatwg.org/">
    <p>El estándar vivo evoluciona de forma continua junto con los navegadores.</p>
  </blockquote>
  <p>Fragmento extraído de <cite>HTML Living Standard</cite>.</p>

  <p>Como recuerda el manual: <q>escribe HTML pensando en el significado, no en los píxeles</q>.</p>
</article>`
      },
      { type: "h2", text: "2. Qué va (y qué NO va) dentro de <cite>" },
      {
        type: "callout",
        kind: "ojo",
        text: "Según el HTML Living Standard, <cite> representa exclusivamente el título de una obra creativa (un libro, artículo, película, canción o sitio web), no el nombre de una persona. Para nombrar a la autora escribe su nombre en texto normal o dentro de <p> / <footer>."
      },
      { type: "h2", text: "3. <abbr> y <dfn>: siglas y definiciones" },
      {
        type: "ul",
        items: [
          "<abbr title=\"...\"> envuelve una sigla o abreviatura e incluye en title su significado completo la primera vez que aparece.",
          "<dfn> señala el término exacto que se está definiendo en ese mismo párrafo (por ejemplo <dfn>landmark</dfn>)."
        ]
      }
    ],
    summary: [
      "<blockquote> agrupa citas extensas (con cite=\"URL\" opcional); <q> inserta citas en línea con comillas automáticas.",
      "<cite> marca el título de una obra creativa, no el nombre de una persona.",
      "<abbr title=\"...\"> explica siglas y <dfn> destaca la instancia donde se define un término."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/citas-y-abreviaturas",
      quiz: {
        title: "Citas, obras y definiciones",
        questions: [
          {
            prompt: "Según el estándar HTML Living, ¿qué debes colocar dentro de la etiqueta <cite>?",
            options: [
              "El nombre del autor de la cita",
              "El título de la obra citada (libro, web, película, ensayo...)",
              "Cualquier texto entre paréntesis"
            ],
            correctIndex: 1,
            explanation: "<cite> se reserva para títulos de obras creativas; los nombres de personas no deben ir dentro de <cite>."
          },
          {
            prompt: "¿Por qué no debes escribir comillas manuales alrededor de <q>...</q>?",
            options: [
              "Porque el navegador genera las comillas automáticamente según el idioma (lang)",
              "Porque <q> solo funciona sin texto",
              "Porque rompe el DOCTYPE"
            ],
            correctIndex: 0,
            explanation: "Si añades comillas a mano alrededor de <q>, aparecerán comillas duplicadas."
          }
        ]
      },
      order: {
        title: "Cita en bloque con referencia a la obra",
        instruction: "Ordena las líneas para citar una frase y atribuir el título de la obra con <cite>.",
        items: [
          "<p>Publicado en <cite>Guía de accesibilidad web</cite>.</p>",
          "</blockquote>",
          "<blockquote cite=\"https://ejemplo.com/guia\">",
          "  <p>Todo contenido debe poder operarse con teclado.</p>"
        ],
        correctOrder: [2, 3, 1, 0],
        explanation: "Primero se abre <blockquote> con su atributo cite, dentro va el <p> citado, se cierra </blockquote> y debajo se nombra la obra con <cite>."
      },
      detective: {
        title: "Comillas duplicadas y uso indebido de <cite>",
        symptom: "La cita en línea muestra dobles comillas («\"...\"») porque se escribieron manualmente alrededor de <q>.",
        lines: [
          "<article>",
          "  <p>En <cite>Arquitectura Web</cite> leemos:</p>",
          "  <p>El principio clave dice \"<q>menos capas innecesarias</q>\".</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "<q> ya dibuja sus propias comillas tipográficas.",
        fixes: [
          "Quitar las comillas manuales y dejar <q>menos capas innecesarias</q>",
          "Cambiar <cite> por <abbr>",
          "Sustituir <q> por <blockquote> dentro del <p>"
        ],
        correctFixIndex: 0,
        explanation: "Los navegadores añaden comillas automáticas alrededor de <q>, así que escribir comillas extra las duplica."
      },
      lab: {
        title: "Cita fuentes y define siglas con rigor",
        instruction: "Construye un <article> con: un <p> que defina <dfn><abbr title=\"HyperText Markup Language\">HTML</abbr></dfn>, un <blockquote cite=\"https://html.spec.whatwg.org/\"> con un <p>, y un párrafo con <cite> y <q>.",
        initialCode: `<article>
  <p>HTML es el lenguaje base de la web.</p>
</article>`,
        rules: [
          { label: "Define el término con <dfn> y <abbr title=\"...\">", type: "attr", selector: "article p dfn abbr", attr: "title" },
          { label: "Incluye <blockquote cite=\"...\"> con un <p> dentro", type: "attr", selector: "article blockquote", attr: "cite" },
          { label: "Dentro de <blockquote> hay al menos un <p>", type: "selector", selector: "article blockquote p" },
          { label: "Nombra una obra con <cite>", type: "selector", selector: "article cite" },
          { label: "Incluye una cita corta en línea con <q>", type: "selector", selector: "article p q" }
        ],
        hints: [
          "Envuelve HTML en <dfn><abbr title=\"HyperText Markup Language\">HTML</abbr></dfn>.",
          "Añade <blockquote cite=\"https://html.spec.whatwg.org/\"><p>...</p></blockquote> y otro <p> que use <cite> y <q>."
        ],
        solution: `<article>
  <p><dfn><abbr title="HyperText Markup Language">HTML</abbr></dfn> es el lenguaje base de la web.</p>
  <blockquote cite="https://html.spec.whatwg.org/">
    <p>La web es una plataforma abierta para todo el mundo.</p>
  </blockquote>
  <p>En <cite>Manual de estándares</cite> resumen: <q>la semántica perdura</q>.</p>
</article>`,
        solutionNote: "Has combinado definición, sigla expandida, cita en bloque atribuida y cita en línea correctamente."
      }
    }
  },

  "texto-y-jerarquia/texto-tecnico-y-fechas": {
    lead: "HTML incluye etiquetas dedicadas para distinguir código fuente, bloques preformateados, teclas del usuario, fechas exactas y valores pensados para ser leídos por software.",
    blocks: [
      { type: "h2", text: "1. Código, bloques preformateados y entrada de teclado" },
      {
        type: "ul",
        items: [
          "<code>: representa un fragmento breve de código en línea (por ejemplo <code>&lt;main&gt;</code> o un nombre de función).",
          "<pre>: conserva intactos los espacios y saltos de línea tal como están en el archivo HTML. Para bloques de código multilínea se combinan juntos: <pre><code>...</code></pre>.",
          "<kbd>: indica entrada del usuario, como combinaciones de teclas (<kbd>Ctrl</kbd> + <kbd>K</kbd>) o comandos escritos.",
          "<samp> y <var>: completan la familia para salidas de un programa (<samp>OK 200</samp>) y variables (<var>n</var>)."
        ]
      },
      {
        type: "code",
        filename: "tecnico-y-fechas.html",
        text: `<article>
  <p>Publicado el <time datetime="2026-05-14">14 de mayo de 2026</time>.</p>
  <p>Pulsa <kbd>Ctrl</kbd> + <kbd>S</kbd> para guardar el archivo <code>index.html</code>.</p>
  <pre><code>&lt;!DOCTYPE html&gt;
&lt;html lang="es"&gt;</code></pre>
  <p>Referencia de catálogo: <data value="SKU-4092">Cuaderno cosido A5</data>.</p>
</article>`
      },
      { type: "h2", text: "2. <time> y <data>: puente entre humanos y máquinas" },
      {
        type: "p",
        text: "Las personas leen mejor «14 de mayo de 2026» o «dos horas y media», pero los buscadores, calendarios y scripts necesitan un formato estándar sin ambigüedad. Con <time datetime=\"2026-05-14\"> muestras texto natural y entregas un formato ISO 8601 (fechas AAAA-MM-DD, horas 19:30 o duraciones como PT2H30M) en datetime."
      },
      {
        type: "p",
        text: "Cuando el dato legible por máquina no es una fecha ni una hora (como un código de producto, un precio numérico o un identificador), se emplea <data value=\"...\">."
      }
    ],
    summary: [
      "<code> marca código en línea; <pre><code>...</code></pre> conserva saltos e indentación en bloques multilínea.",
      "<kbd> representa teclas o entradas del usuario.",
      "<time datetime=\"...\"> combina texto humano con fechas, horas o duraciones estándar.",
      "<data value=\"...\"> asocia texto visible con un valor equivalente procesable por software."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/texto-tecnico-y-fechas",
      quiz: {
        title: "Texto técnico, <time> y <data>",
        questions: [
          {
            prompt: "¿Cuál es la combinación estándar para un bloque de código fuente de varias líneas?",
            options: [
              "<pre><code>...</code></pre>",
              "<kbd><p>...</p></kbd>",
              "<code multiline>...</code>"
            ],
            correctIndex: 0,
            explanation: "<pre> preserva espacios y saltos de línea, mientras <code> aporta el significado semántico de código."
          },
          {
            prompt: "¿Qué formato debe llevar el atributo datetime en <time> para «3 de noviembre de 2026»?",
            options: [
              "\"03/11/26\"",
              "\"2026-11-03\"",
              "\"3 nov 2026\""
            ],
            correctIndex: 1,
            explanation: "HTML exige formato ISO (AAAA-MM-DD) para fechas sin ambigüedad entre día y mes."
          }
        ]
      },
      order: {
        title: "Entrada técnica en una guía",
        instruction: "Ordena estos fragmentos para describir un atajo y su bloque de código.",
        items: [
          "<pre><code>git status</code></pre>",
          "<p>Publicado el <time datetime=\"2026-06-01\">1 de junio de 2026</time>.</p>",
          "<p>Abre la terminal con <kbd>Ctrl</kbd> + <kbd>`</kbd> y ejecuta:</p>"
        ],
        correctOrder: [1, 2, 0],
        explanation: "Primero la fecha del apunte, luego la instrucción con <kbd> y debajo el bloque <pre><code>."
      },
      detective: {
        title: "Fecha ambigua en el atributo datetime",
        symptom: "El validador marca inválido el valor de datetime porque mezcla texto en español en lugar de formato estándar.",
        lines: [
          "<article>",
          "  <h2>Taller presencial</h2>",
          "  <p>Fecha: <time datetime=\"15 de octubre\">15 de octubre de 2026</time>.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "datetime necesita un formato numérico ISO (AAAA-MM-DD).",
        fixes: [
          "Cambiar datetime=\"15 de octubre\" por datetime=\"2026-10-15\"",
          "Cambiar <time> por <data>",
          "Quitar el texto interior del elemento <time>"
        ],
        correctFixIndex: 0,
        explanation: "El texto visible puede estar en español, pero datetime debe seguir el estándar AAAA-MM-DD."
      },
      lab: {
        title: "Documenta un comando con fecha y datos técnicos",
        instruction: "Crea un <article> con: una fecha usando <time datetime=\"2026-09-20\">, un atajo con al menos dos <kbd>, un bloque <pre><code> y un <data value=\"...\">.",
        initialCode: `<article>
  <p>Guía actualizada el 20 de septiembre de 2026.</p>
  <p>Pulsa Ctrl + F para buscar.</p>
</article>`,
        rules: [
          { label: "Incluye <time datetime=\"2026-09-20\">", type: "attr", selector: "article time", attr: "datetime", value: "2026-09-20" },
          { label: "Marca al menos 2 teclas con <kbd>", type: "countAtLeast", selector: "article kbd", min: 2 },
          { label: "Incluye un bloque <pre><code>", type: "selector", selector: "article pre code" },
          { label: "Incluye <data> con atributo value", type: "attr", selector: "article data", attr: "value" }
        ],
        hints: [
          "Envuelve «20 de septiembre de 2026» en <time datetime=\"2026-09-20\">...</time> y Ctrl / F en <kbd>.",
          "Añade un ejemplo con <pre><code>...</code></pre> y un <p> con <data value=\"v2\">versión 2</data>."
        ],
        solution: `<article>
  <p>Guía actualizada el <time datetime="2026-09-20">20 de septiembre de 2026</time> (<data value="2.0">edición 2.0</data>).</p>
  <p>Pulsa <kbd>Ctrl</kbd> + <kbd>F</kbd> para buscar.</p>
  <pre><code>&lt;meta charset="utf-8"&gt;</code></pre>
</article>`,
        solutionNote: "Has combinado fechas legibles por máquina, datos estructurados puntuales, atajos de teclado y bloque de código."
      }
    }
  },

  "texto-y-jerarquia/ediciones-y-anotaciones": {
    lead: "Más allá de párrafos y títulos, HTML tiene etiquetas precisas para registrar cambios editoriales, aislar nombres en otro sentido de escritura, añadir guías de pronunciación y escribir fórmulas.",
    blocks: [
      { type: "h2", text: "1. Control de cambios (<ins> y <del>) frente a <s>" },
      {
        type: "p",
        text: "<del> marca contenido eliminado en una revisión de documento, y <ins> marca contenido añadido (ambos aceptan datetime=\"...\" y cite=\"...\" para documentar cuándo y por qué cambió). En cambio, <s> indica que un dato dejó de ser vigente o exacto sin ser una corrección editorial, por ejemplo un precio antiguo en una oferta."
      },
      { type: "h2", text: "2. <bdi>: aislar texto bidireccional desconocido" },
      {
        type: "p",
        text: "Cuando muestras nombres de usuario o títulos aportados por el público en árabe o hebreo (de derecha a izquierda) junto a números o signos de puntuación en español, el algoritmo bidireccional puede desordenar los números. Envolver el fragmento dinámico con <bdi> aísla su dirección para no alterar lo que lo rodea."
      },
      {
        type: "code",
        filename: "ediciones-y-anotaciones.html",
        text: `<article>
  <p>El cupo máximo pasó de <del datetime="2026-03-01">20 plazas</del> <ins datetime="2026-03-01">30 plazas</ins>.</p>
  <p>Oferta semanal: antes <s>45 €</s>, hoy 29 €.</p>
  <p>Puntuación de <bdi>إياد</bdi>: 4 puntos.</p>
  <p>En japonés: <ruby>東京<rp>(</rp><rt>Tōkyō</rt><rp>)</rp></ruby>.</p>
  <p>Fórmula del agua: H<sub>2</sub>O; área de 12 m<sup>2</sup>.</p>
</article>`
      },
      { type: "h2", text: "3. <ruby>, <sub> y <sup>" },
      {
        type: "ul",
        items: [
          "<ruby> agrupa texto base con anotaciones fonéticas encima en <rt> (por ejemplo kanji con su lectura), usando <rp> para paréntesis de respaldo en lectores simples.",
          "<sub> y <sup> representan subíndices químicos/matemáticos (H<sub>2</sub>O) y superíndices (m<sup>2</sup>, 1.<sup>er</sup>, llamadas a notas al pie) únicamente cuando la posición cambia el significado."
        ]
      },
      { type: "h2", text: "4. <bdo>: forzar la dirección del texto" },
      {
        type: "p",
        text: "Mientras <bdi> aísla un texto y deja que el navegador detecte su dirección, <bdo> (bidirectional override) la impone: el atributo dir es obligatorio y el texto se dibuja exactamente en esa dirección, aunque sus letras sean de otro sistema. Se usa muy poco, por ejemplo para mostrar una palabra al revés en un ejemplo didáctico."
      },
      { type: "code", filename: "bdo.html", text: "<p>Al revés, «HTML» se lee <bdo dir=\"rtl\">HTML</bdo>.</p>" }
    ],
    summary: [
      "<del> e <ins> registran texto borrado y añadido en revisiones; <s> señala información ya no vigente.",
      "<bdi> protege frases y números cuando insertas texto de dirección desconocida (RTL/LTR).",
      "<ruby> con <rt> y <rp> añade guías de lectura o pronunciación.",
      "<sub> y <sup> marcan subíndices y superíndices con significado tipográfico real.",
      "<bdo dir=\"...\"> impone una dirección de escritura; <bdi> solo aísla y deja que el navegador la detecte."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/ediciones-y-anotaciones",
      quiz: {
        title: "Ediciones, <bdi>, <ruby> y subíndices",
        questions: [
          {
            prompt: "¿Para qué sirve envolver un nombre de usuario dinámico en <bdi>?",
            options: [
              "Para poner el nombre en negrita",
              "Para aislar su dirección de escritura (por ejemplo árabe o hebreo) y evitar que desordene números y signos vecinos",
              "Para traducirlo automáticamente al español"
            ],
            correctIndex: 1,
            explanation: "<bdi> (Bidirectional Isolate) evita que el algoritmo bidireccional mezcle la dirección del texto incrustado con la del párrafo."
          },
          {
            prompt: "¿Cuál es la diferencia entre <del> y <s>?",
            options: [
              "<del> documenta una eliminación en la edición de un texto; <s> señala información que ya no es exacta o actual (como un precio anterior)",
              "<s> solo sirve en tablas",
              "No existe ninguna diferencia en el estándar HTML"
            ],
            correctIndex: 0,
            explanation: "<del> va ligado a historial de ediciones (incluso con datetime y cite); <s> marca datos obsoletos o tachados."
          }
        ]
      },
      order: {
        title: "Anotación fonética completa con <ruby>",
        instruction: "Ordena las etiquetas para formar una anotación <ruby> con respaldo de paréntesis <rp>.",
        items: [
          "<rt>kan</rt>",
          "<ruby>漢",
          "<rp>)</rp></ruby>",
          "<rp>(</rp>"
        ],
        correctOrder: [1, 3, 0, 2],
        explanation: "Primero el carácter base dentro de <ruby>, luego el paréntesis de apertura <rp>, la lectura <rt> y el cierre."
      },
      detective: {
        title: "Fórmula química marcada como superíndice",
        symptom: "La fórmula del dióxido de carbono muestra el 2 elevado arriba en lugar de ir en la base.",
        lines: [
          "<article>",
          "  <p>La molécula de dióxido de carbono se escribe CO<sup>2</sup>.</p>",
          "  <p>Superficie total: 100 m<sup>2</sup>.</p>",
          "</article>"
        ],
        bugLineIndex: 1,
        hint: "En química los átomos van como subíndice, no como exponente.",
        fixes: [
          "Cambiar CO<sup>2</sup> por CO<sub>2</sub>",
          "Cambiar 100 m<sup>2</sup> por 100 m<sub>2</sub>",
          "Usar <del>2</del>"
        ],
        correctFixIndex: 0,
        explanation: "<sub> baja el índice para fórmulas químicas (CO₂), mientras <sup> eleva exponentes (m²)."
      },
      lab: {
        title: "Ficha con historial, <bdi>, <ruby> y fórmulas",
        instruction: "Completa el <article> incluyendo: una corrección con <del> e <ins>, un usuario dentro de <bdi>, una anotación <ruby> con <rt>, y una fórmula usando <sub> y un exponente con <sup>.",
        initialCode: `<article>
  <p>Versión: 1.0 (borrador).</p>
  <p>Autor invitado: ليلى - 3 aportes.</p>
  <p>Agua: H2O en 5 m2.</p>
</article>`,
        rules: [
          { label: "Usa <del> para texto corregido", type: "selector", selector: "article del" },
          { label: "Usa <ins> para texto añadido", type: "selector", selector: "article ins" },
          { label: "Aísla el nombre con <bdi>", type: "selector", selector: "article bdi" },
          { label: "Incluye <ruby> con <rt>", type: "selector", selector: "article ruby rt" },
          { label: "Usa <sub> y <sup> correctamente", type: "selector", selector: "article sub" },
          { label: "Incluye exponente con <sup>", type: "selector", selector: "article sup" }
        ],
        hints: [
          "Reemplaza «1.0 (borrador)» por <del>borrador</del> <ins>publicada</ins> y envuelve ليلى en <bdi>.",
          "Convierte H2O en H<sub>2</sub>O, m2 en m<sup>2</sup> y añade un ejemplo con <ruby>漢字<rp>(</rp><rt>kanji</rt><rp>)</rp></ruby>."
        ],
        solution: `<article>
  <p>Versión 1.0: <del>borrador</del> <ins>publicada</ins>.</p>
  <p>Autora invitada: <bdi>ليلى</bdi> - 3 aportes.</p>
  <p>Palabra de ejemplo: <ruby>漢字<rp>(</rp><rt>kanji</rt><rp>)</rp></ruby>.</p>
  <p>Agua: H<sub>2</sub>O en 5 m<sup>2</sup>.</p>
</article>`,
        solutionNote: "Has aplicado ediciones semánticas, aislamiento bidireccional, anotación ruby y sub/superíndices reales."
      }
    }
  },

  "texto-y-jerarquia/reto-de-marcado": {
    lead: "Cierre de la Sección 3: convierte un bloque plano lleno de etiquetas visuales en un artículo semántico con jerarquía limpia, énfasis preciso, citas, siglas, fechas y texto técnico.",
    blocks: [
      { type: "h2", text: "De texto plano a semántica exacta" },
      {
        type: "p",
        text: "En proyectos reales el contenido llega muchas veces como texto sin formato o con malas prácticas heredadas (<b> para avisos, saltos de <h1> a <h4>, comillas duplicadas en <q> o fechas sin datetime). En este reto pondrás orden."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Lee cada requisito del Laboratorio como una lista de auditoría: jerarquía de encabezados continua, significado exacto en línea y datos legibles por máquina."
      }
    ],
    summary: [
      "Respeta la escala <h1> → <h2> → <h3> y usa <hgroup> para subtítulos.",
      "Distingue <em>/<i>, <strong>/<b>, <mark>, <blockquote>/<q>/<cite>, <abbr>/<dfn>.",
      "Acompaña código, atajos, fechas y cambios editoriales con <code>, <kbd>, <time>, <del>/<ins>."
    ],
    exercises: {
      topicId: "texto-y-jerarquia/reto-de-marcado",
      quiz: {
        title: "Repaso integral de Sección 3",
        questions: [
          {
            prompt: "¿Cuál de estas opciones respeta fielmente el estándar HTML Living?",
            options: [
              "<cite>Miguel de Cervantes</cite> escribió <q>\"En un lugar...\"</q>",
              "<p>En <cite>El Quijote</cite> leemos <q>En un lugar de la Mancha</q>.</p>",
              "<h1>Título</h1><h4>Subtítulo</h4>"
            ],
            correctIndex: 1,
            explanation: "<cite> va en el título de la obra, <q> no lleva comillas manuales y no hay saltos de <h1> a <h4>."
          },
          {
            prompt: "¿Qué par de elementos marca un cambio de tema entre párrafos y un corte sugerido dentro de una URL larga?",
            options: [
              "<hr> y <wbr>",
              "<br> y <pre>",
              "<del> y <s>"
            ],
            correctIndex: 0,
            explanation: "<hr> marca una transición temática y <wbr> sugiere un posible punto de ruptura de palabra."
          }
        ]
      },
      order: {
        title: "Estructura completa de un artículo técnico",
        instruction: "Ordena las piezas desde la cabecera del artículo hasta el bloque de código final.",
        items: [
          "  <p>Publicado el <time datetime=\"2026-10-05\">5 de octubre de 2026</time>.</p>",
          "  <pre><code>&lt;h1&gt;Título&lt;/h1&gt;</code></pre>",
          "<article>",
          "  <hgroup><h1>Texto semántico</h1><p>Guía breve</p></hgroup>",
          "  <h2>Ejemplo de código</h2>"
        ],
        correctOrder: [2, 3, 0, 4, 1],
        explanation: "Abre <article>, sigue <hgroup> con <h1> y subtítulo, la fecha <time>, el apartado <h2> y el bloque <pre><code>."
      },
      detective: {
        title: "Texto con varios vicios acumulados",
        symptom: "El encabezado salta de nivel y el texto trata el nombre de una persona como si fuera el título de una obra.",
        lines: [
          "<article>",
          "  <h1>Manual de edición</h1>",
          "  <h3>Citas y fuentes</h3>",
          "  <p>Según <cite>Ana Torres</cite>, cada sigla debe explicarse al principio.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Entre <h1> y <h3> falta un nivel intermedio (y además revisa <cite>).",
        fixes: [
          "Corregir el salto de encabezado cambiando <h3>Citas y fuentes</h3> por <h2>Citas y fuentes</h2>",
          "Cambiar <h1> por <h6>",
          "Borrar <article>"
        ],
        correctFixIndex: 0,
        explanation: "La jerarquía de encabezados debe avanzar de <h1> a <h2> sin saltarse el nivel 2."
      },
      lab: {
        title: "Reto integrador: artículo editorial completo",
        instruction: "Construye un <article> con: <hgroup> (<h1> y <p>), un <h2>, una fecha <time datetime=\"2026-11-12\">, un <abbr title=\"...\">, un <strong> para una advertencia, un <blockquote cite=\"...\"> con <p>, y un bloque <pre><code>.",
        initialCode: `<article>
  <h1>Notas de laboratorio</h1>
  <h4>Resumen inicial</h4>
  <p>Publicado el 12 de noviembre de 2026. Advertencia: revisa el HTML antes de publicar.</p>
</article>`,
        rules: [
          { label: "Incluye <hgroup> con <h1> y <p>", type: "selector", selector: "article hgroup h1 + p" },
          { label: "Usa <h2> sin saltos y prohíbe <h4>", type: "selector", selector: "article h2" },
          { label: "No quedan encabezados <h4>", type: "forbidSelector", selector: "h4" },
          { label: "Fecha estándar con <time datetime=\"2026-11-12\">", type: "attr", selector: "article time", attr: "datetime", value: "2026-11-12" },
          { label: "Sigla explicada con <abbr title=\"...\">", type: "attr", selector: "article abbr", attr: "title" },
          { label: "Advertencia marcada con <strong>", type: "selector", selector: "article strong" },
          { label: "Cita en bloque <blockquote cite=\"...\"> con <p>", type: "attr", selector: "article blockquote", attr: "cite" },
          { label: "Bloque de código con <pre><code>", type: "selector", selector: "article pre code" }
        ],
        hints: [
          "Sustituye <h1> + <h4> por <hgroup><h1>Notas de laboratorio</h1><p>Guía práctica</p></hgroup> y usa <h2>Resumen inicial</h2>.",
          "Envuelve la fecha en <time datetime=\"2026-11-12\">, HTML en <abbr title=\"HyperText Markup Language\">HTML</abbr> y «Advertencia:» en <strong>.",
          "Añade <blockquote cite=\"https://html.spec.whatwg.org/\"><p>...</p></blockquote> y <pre><code>&lt;p&gt;Ejemplo&lt;/p&gt;</code></pre>."
        ],
        solution: `<article>
  <hgroup>
    <h1>Notas de laboratorio</h1>
    <p>Buenas prácticas de texto y jerarquía</p>
  </hgroup>
  <h2>Resumen inicial</h2>
  <p>Publicado el <time datetime="2026-11-12">12 de noviembre de 2026</time>. <strong>Advertencia:</strong> revisa el <abbr title="HyperText Markup Language">HTML</abbr> antes de publicar.</p>
  <blockquote cite="https://html.spec.whatwg.org/">
    <p>El significado del documento precede a su apariencia.</p>
  </blockquote>
  <pre><code>&lt;p&gt;Ejemplo limpio&lt;/p&gt;</code></pre>
</article>`,
        solutionNote: "¡Sección 3 superada! Ya manejas con soltura la jerarquía, la semántica en línea, las citas y el texto técnico."
      }
    }
  }
};
