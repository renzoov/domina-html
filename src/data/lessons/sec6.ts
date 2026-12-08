import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC6_LESSONS: Record<string, LessonContent> = {
  "semantica-estructural/por-que-importa-la-semantica": {
    lead: "Dos páginas pueden verse idénticas en pantalla y ser completamente distintas para el navegador, los lectores de pantalla y el modo lectura: la diferencia está en usar etiquetas con significado real en lugar de cajas genéricas.",
    visorHeading: "En el visor: «sopa de <div>» frente a semántica estructural",
    visorPresets: [
      {
        label: "Con semántica",
        note: "Observa en el árbol los roles implícitos (banner, navigation, main, contentinfo) que nacen gratis.",
        code: `<header>
  <h1>Diario del Puerto</h1>
  <nav aria-label="Principal">
    <a href="#noticias">Noticias</a>
    <a href="#agenda">Agenda</a>
  </nav>
</header>
<main>
  <article>
    <h2>Marea alta al amanecer</h2>
    <p>El tráfico portuario opera con normalidad.</p>
  </article>
</main>
<footer>
  <p>© 2026 Diario del Puerto</p>
</footer>`
      },
      {
        label: "Sopa de <div>",
        note: "Visualmente se parece, pero en el árbol desaparecen todos los puntos de referencia.",
        code: `<div class="header">
  <div class="titulo">Diario del Puerto</div>
  <div class="nav">
    <a href="#noticias">Noticias</a>
    <a href="#agenda">Agenda</a>
  </div>
</div>
<div class="main">
  <div class="post">
    <div class="subtitulo">Marea alta al amanecer</div>
    <p>El tráfico portuario opera con normalidad.</p>
  </div>
</div>
<div class="footer">
  <p>© 2026 Diario del Puerto</p>
</div>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. HTML comunica estructura, no apariencia" },
      {
        type: "p",
        text: "El color, la tipografía y las columnas pertenecen a CSS; el significado pertenece a HTML. Cuando escribes <nav> o <main>, estás describiendo qué papel cumple cada región del documento para cualquier máquina o tecnología de asistencia que lo lea."
      },
      { type: "h2", text: "2. ¿Quién lee tus etiquetas además del ojo humano?" },
      {
        type: "ul",
        items: [
          "Lectores de pantalla: exponen una lista de regiones (landmarks) para que una persona ciega salte directo al menú, al buscador o al contenido principal sin recorrer toda la cabecera.",
          "Modo lectura del navegador: distingue qué es el artículo principal (<main>, <article>) y descarta barras laterales, menús o pies de página.",
          "Buscadores y extractores: entienden qué bloque es navegación, qué contenido es independiente y qué enlaces pertenecen al pie.",
          "Mantenimiento en equipo: leer </main> o </aside> deja claro el límite de cada bloque sin depender de comentarios ni nombres de clase inventados."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "En Chrome, Edge o Firefox DevTools puedes abrir la pestaña Accessibility (Accesibilidad) para inspeccionar el Accessibility Tree que genera tu HTML en tiempo real."
      },
      { type: "h2", text: "3. Roles implícitos sin escribir ARIA" },
      {
        type: "p",
        text: "Los elementos estructurales de HTML5 traen incorporado su rol de accesibilidad de fábrica: <main> expone el rol main, <nav> expone navigation, <search> expone search y <aside> expone complementary. Usar la etiqueta nativa evita tener que añadir atributos role manualmente."
      }
    ],
    summary: [
      "La semántica describe la función de cada región del documento, independiente del diseño visual.",
      "Los landmarks nativos alimentan el árbol de accesibilidad, el modo lectura y la indexación.",
      "Un <div> con clase=\"nav\" no equivale a <nav>: los nombres de clase no crean significado para el navegador."
    ],
    exercises: {
      topicId: "semantica-estructural/por-que-importa-la-semantica",
      quiz: {
        title: "Semántica más allá de lo visual",
        questions: [
          {
            prompt: "¿Por qué un lector de pantalla prefiere <nav> antes que <div class=\"nav\">?",
            options: [
              "Porque <nav> tiene estilos CSS azules por defecto",
              "Porque <nav> expone automáticamente el rol de landmark navigation en el árbol de accesibilidad",
              "Porque <div> bloquea los enlaces <a> en su interior"
            ],
            correctIndex: 1,
            explanation: "Las clases CSS solo sirven para estilizar o seleccionar en JavaScript; el rol estructural viene de la etiqueta HTML."
          },
          {
            prompt: "¿Qué función del navegador depende directamente de distinguir <main> y <article> de barras laterales o pies?",
            options: [
              "El modo lectura (Reader Mode)",
              "La caché de imágenes",
              "El historial de descargas"
            ],
            correctIndex: 0,
            explanation: "El modo lectura localiza el contenido principal semántico para aislarlo de cabeceras, menús y anuncios."
          }
        ]
      },
      order: {
        title: "De capa visual a árbol semántico",
        instruction: "Ordena las regiones desde la parte superior del documento hasta el cierre del pie de página.",
        items: [
          "<footer><p>Contacto y aviso legal</p></footer>",
          "<main><h1>Guía del museo</h1></main>",
          "<header><nav><a href=\"/salas\">Salas</a></nav></header>"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Primero la cabecera con navegación (<header>), luego el contenido central (<main>) y al final el pie (<footer>)."
      },
      detective: {
        title: "Un menú invisible para los atajos de landmarks",
        symptom: "Los usuarios de teclado y lector de pantalla no encuentran la región de navegación ni el contenido principal en la lista de landmarks.",
        lines: [
          "<header>",
          "  <h1>Taller de Cerámica</h1>",
          "  <div class=\"menu-principal\"><a href=\"/clases\">Clases</a></div>",
          "</header>",
          "<main>",
          "  <p>Horarios de otoño disponibles.</p>",
          "</main>"
        ],
        bugLineIndex: 2,
        hint: "Busca qué bloque usa un contenedor genérico en lugar de un landmark de navegación.",
        fixes: [
          "Sustituir <div class=\"menu-principal\"> por <nav aria-label=\"Principal\">",
          "Cambiar <h1> por <div>",
          "Meter <header> dentro de <main>"
        ],
        correctFixIndex: 0,
        explanation: "Cambiar el <div> por <nav> registra inmediatamente el landmark de navegación."
      },
      lab: {
        title: "Limpia la sopa de <div>",
        instruction: "Convierte los tres bloques <div class=\"header\">, <div class=\"main\"> y <div class=\"footer\"> en etiquetas semánticas <header>, <main> y <footer>, manteniendo un <h1> dentro de <main>.",
        initialCode: `<div class="header">
  <p>Revista Norte</p>
</div>
<div class="main">
  <h1>Edición de primavera</h1>
  <p>Crónicas de la costa.</p>
</div>
<div class="footer">
  <p>Redacción central</p>
</div>`,
        rules: [
          { label: "Usa <header> para la cabecera", type: "selector", selector: "header" },
          { label: "Usa <main> con <h1> dentro", type: "selector", selector: "main h1" },
          { label: "Usa <footer> para el pie", type: "selector", selector: "footer" },
          { label: "Elimina los <div> estructurales (.header, .main, .footer)", type: "forbidSelector", selector: "div.header, div.main, div.footer" }
        ],
        hints: [
          "Cambia <div class=\"header\">...</div> por <header>...</header>.",
          "Haz lo mismo con <main> y <footer> hasta que no queden esas clases en <div>."
        ],
        solution: `<header>
  <p>Revista Norte</p>
</header>
<main>
  <h1>Edición de primavera</h1>
  <p>Crónicas de la costa.</p>
</main>
<footer>
  <p>Redacción central</p>
</footer>`,
        solutionNote: "Con tres sustituciones directas la página gana tres landmarks nativos sin cambiar nada más."
      }
    }
  },

  "semantica-estructural/landmarks-principales": {
    lead: "Cuatro etiquetas forman el esqueleto maestro de casi cualquier página web: <header>, <nav>, <main> y <footer>. Conocer dónde pueden vivir —y dónde no— evita errores clásicos de jerarquía.",
    visorHeading: "En el visor: mapa maestro y múltiples <nav>",
    visorPresets: [
      {
        label: "Estructura maestra",
        note: "Fíjate en el orden de hermanos: <header>, <main> y <footer> están al mismo nivel.",
        code: `<header>
  <a href="/">Inicio · Radio Faro</a>
  <nav aria-label="Principal">
    <ul>
      <li><a href="/programas">Programas</a></li>
      <li><a href="/directo">En directo</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1>Programación de hoy</h1>
  <p>Boletín informativo cada hora en punto.</p>
</main>
<footer>
  <nav aria-label="Legal">
    <a href="/privacidad">Privacidad</a>
  </nav>
</footer>`
      },
      {
        label: "Header dentro de article",
        note: "Un <header> dentro de <article> agrupa la cabecera del artículo, pero ya no es el banner global del sitio.",
        code: `<main>
  <article>
    <header>
      <h1>Crónica del concierto</h1>
      <p>Publicado el <time datetime="2026-04-12">12 de abril</time></p>
    </header>
    <p>El auditorio completó su aforo.</p>
    <footer>
      <p>Escrito por Lucía Méndez</p>
    </footer>
  </article>
</main>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Los cuatro landmarks cardinales" },
      {
        type: "ul",
        items: [
          "<header>: cabecera introductoria del documento (rol banner si no está dentro de <article>, <aside>, <main>, <nav> o <section>) o cabecera local de un artículo/sección.",
          "<nav>: bloque de enlaces de navegación principales o secundarios (menú global, migas de pan, paginación). Si tienes más de un <nav>, distínguelos con aria-label.",
          "<main>: el contenido único y dominante de esa ruta. No repitas en <main> la barra lateral global ni el menú del sitio.",
          "<footer>: pie del documento (rol contentinfo cuando es global) o pie de un bloque con autoría, fecha o enlaces relacionados."
        ]
      },
      { type: "h2", text: "2. Reglas estrictas de <main>" },
      {
        type: "p",
        text: "Según el HTML Living Standard, un documento solo puede tener un <main> visible (sin el atributo hidden). Además, <main> jamás debe ser descendiente de <article>, <aside>, <footer>, <header> ni <nav>: es el contenedor hermano principal de la página."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "No envuelvas cada enlace aislado en un <nav>. Resérvalo para grupos importantes de navegación (por ejemplo, el menú principal o un índice de capítulos). Un enlace suelto en el pie hacia Twitter no necesita un <nav> propio."
      }
    ],
    summary: [
      "<header>, <nav>, <main> y <footer> trazan los puntos de referencia principales del documento.",
      "Solo debe haber un <main> visible por página y nunca dentro de <header>, <nav>, <aside>, <article> o <footer>.",
      "Cuando haya varios <nav>, nómbralos con aria-label (por ejemplo, \"Principal\" y \"Legal\")."
    ],
    exercises: {
      topicId: "semantica-estructural/landmarks-principales",
      quiz: {
        title: "Reglas de landmarks",
        questions: [
          {
            prompt: "¿Cuál de estas afirmaciones sobre <main> es correcta según el estándar HTML?",
            options: [
              "Puede haber varios <main> visibles en la misma página para cada sección",
              "Solo debe existir un <main> visible y no puede estar dentro de <header>, <nav>, <article>, <aside> ni <footer>",
              "<main> debe ir siempre dentro de <header>"
            ],
            correctIndex: 1,
            explanation: "Un documento tiene un único contenido dominante (<main>) visible situado como región principal, no anidado dentro de otros landmarks o artículos."
          },
          {
            prompt: "Si una página tiene un menú arriba y otro de enlaces legales en el pie, ¿qué buena práctica conviene aplicar?",
            options: [
              "Diferenciar ambos <nav> con aria-label=\"Principal\" y aria-label=\"Legal\"",
              "Convertir el menú del pie en un segundo <main>",
              "Usar <nav1> y <nav2>"
            ],
            correctIndex: 0,
            explanation: "Etiquetar cada <nav> permite que la lista de landmarks muestre «navegación Principal» y «navegación Legal»."
          }
        ]
      },
      order: {
        title: "Orden lógico de página",
        instruction: "Ordena estos cuatro bloques para armar una página válida sin anidamientos prohibidos.",
        items: [
          "<footer><p>© 2026 Archivo Municipal</p></footer>",
          "<main><h1>Catálogo histórico</h1></main>",
          "<header><strong>Archivo Municipal</strong></header>",
          "<nav aria-label=\"Principal\"><a href=\"/fondos\">Fondos</a></nav>"
        ],
        correctOrder: [2, 3, 1, 0],
        explanation: "La cabecera (<header>) y la navegación (<nav>) preceden al contenido dominante (<main>), que cierra antes de <footer>."
      },
      detective: {
        title: "Un <main> atrapado en el sitio equivocado",
        symptom: "El validador HTML marca un error de jerarquía estructural en la ubicación de <main>.",
        lines: [
          "<header>",
          "  <h1>Biblioteca Central</h1>",
          "  <nav aria-label=\"Principal\"><a href=\"/libros\">Libros</a></nav>",
          "  <main><p>Horario: lunes a viernes de 9:00 a 20:00.</p></main>",
          "</header>",
          "<footer><p>Calle Mayor 12</p></footer>"
        ],
        bugLineIndex: 3,
        hint: "Revisa qué elemento está anidado dentro de <header> en la línea 4.",
        fixes: [
          "Sacar <main> fuera de <header>, dejándolo entre </header> y <footer>",
          "Cambiar <footer> por <aside>",
          "Quitar aria-label de <nav>"
        ],
        correctFixIndex: 0,
        explanation: "<main> nunca puede ser descendiente de <header>; debe ser hermano de <header> y <footer>."
      },
      lab: {
        title: "Arma el mapa de landmarks",
        instruction: "Corrige el documento para que tenga <header> con un <nav aria-label=\"Principal\">, un <main> separado (fuera de <header>) con <h1>, y un <footer> al final.",
        initialCode: `<header>
  <nav>
    <a href="/inicio">Inicio</a>
  </nav>
  <main>
    <h1>Museo del Mar</h1>
  </main>
</header>`,
        rules: [
          { label: "Incluye <header> con <nav> dentro", type: "selector", selector: "header nav" },
          { label: "<nav> tiene atributo aria-label", type: "attr", selector: "nav", attr: "aria-label" },
          { label: "<main> contiene <h1>", type: "selector", selector: "main h1" },
          { label: "<main> no está dentro de <header>", type: "forbidSelector", selector: "header main" },
          { label: "Incluye <footer> al final", type: "selector", selector: "footer" }
        ],
        hints: [
          "Cierra </header> justo después de </nav> y abre <main> debajo.",
          "Añade aria-label=\"Principal\" en <nav> y agrega <footer><p>Visitas guiadas</p></footer> al final."
        ],
        solution: `<header>
  <nav aria-label="Principal">
    <a href="/inicio">Inicio</a>
  </nav>
</header>
<main>
  <h1>Museo del Mar</h1>
</main>
<footer>
  <p>Visitas guiadas</p>
</footer>`,
        solutionNote: "Ahora el documento respeta las reglas de <main> único fuera de <header> y distingue su <nav> con nombre accesible."
      }
    }
  },

  "semantica-estructural/section-article-y-aside": {
    lead: "Elegir entre <article>, <section> y <aside> deja de ser un misterio cuando aplicas una prueba sencilla: ¿puede vivir por su cuenta, agrupa un capítulo con título o aporta contexto secundario?",
    blocks: [
      { type: "h2", text: "1. <article>: contenido autosuficiente" },
      {
        type: "p",
        text: "Usa <article> para cualquier pieza que tenga sentido completo si la recortas y la publicas aparte en un lector RSS, un boletín o una tarjeta compartida: una entrada de blog, una noticia, una reseña de usuario, una ficha de producto o un comentario dentro de un hilo."
      },
      { type: "h2", text: "2. <section>: agrupación temática con encabezado" },
      {
        type: "p",
        text: "<section> divide un documento o un artículo en capítulos o bloques temáticos claros (por ejemplo, «Requisitos», «Precios» o «Preguntas frecuentes»). Casi siempre debe llevar su propio encabezado (<h2>–<h6>). Si solo necesitas un contenedor para centrar o poner fondo en CSS, no uses <section>: usa <div>."
      },
      { type: "h2", text: "3. <aside>: contenido relacionado de apoyo" },
      {
        type: "p",
        text: "<aside> envuelve información tangencial al contenido que la rodea: una barra lateral con enlaces recomendados, un recuadro con la biografía del autor, un glosario rápido o una cita destacada. Si está al nivel de <main>, representa la barra lateral de la página; dentro de un <article>, aporta contexto exclusivo de ese artículo."
      },
      {
        type: "code",
        filename: "bloques-contenido.html",
        text: `<main>
  <article>
    <h1>Guía de poda de rosales</h1>
    <section>
      <h2>Herramientas necesarias</h2>
      <p>Tijeras limpias y guantes gruesos.</p>
    </section>
    <aside>
      <h3>Nota de temporada</h3>
      <p>Evita podar durante heladas fuertes.</p>
    </aside>
  </article>
</main>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Regla rápida: un <article> puede contener varias <section> (los capítulos del artículo), y una <section> de «Últimas noticias» puede contener varios <article> (cada noticia independiente)."
      }
    ],
    summary: [
      "<article> es autónomo y redistribuible por sí mismo (noticia, comentario, tarjeta de producto).",
      "<section> agrupa un tema específico y suele incluir un encabezado propio.",
      "<aside> contiene material secundario o complementario respecto al bloque principal."
    ],
    exercises: {
      topicId: "semantica-estructural/section-article-y-aside",
      quiz: {
        title: "Elegir entre section, article y aside",
        questions: [
          {
            prompt: "Estás maquetando una lista de 10 reseñas escritas por clientes sobre una cafetera. ¿Qué etiqueta representa mejor cada reseña individual?",
            options: [
              "<aside>",
              "<article>",
              "<nav>"
            ],
            correctIndex: 1,
            explanation: "Cada reseña es una composición independiente con autor, valoración y texto propio, por lo que encaja en <article>."
          },
          {
            prompt: "¿Cuándo NO deberías usar <section>?",
            options: [
              "Cuando necesitas agrupar el capítulo «Especificaciones técnicas» con su <h2>",
              "Cuando solo quieres envolver dos botones para darles Flexbox en CSS sin ningún tema ni encabezado",
              "Cuando divides un ensayo largo en tres partes"
            ],
            correctIndex: 1,
            explanation: "<section> no es un reemplazo genérico de <div> para maquetación visual."
          }
        ]
      },
      order: {
        title: "Un artículo dividido en secciones con nota lateral",
        instruction: "Ordena las etiquetas para que <main> contenga un <article>, dentro vaya una <section> temática y después un <aside> de apoyo.",
        items: [
          "  </article>",
          "    <aside><h3>Dato extra</h3><p>Dato breve.</p></aside>",
          "<main>",
          "  <article><h1>Guía rápida</h1>",
          "    <section><h2>Paso 1</h2><p>Prepara la base.</p></section>",
          "</main>"
        ],
        correctOrder: [2, 3, 4, 1, 0, 5],
        explanation: "<main> abre primero, luego <article> con su <h1>, seguido de <section> y <aside> antes de cerrar </article> y </main>."
      },
      detective: {
        title: "Etiquetas invertidas en la portada",
        symptom: "La barra lateral con anuncios y enlaces externos fue marcada como contenido principal y el capítulo de preguntas frecuentes usa una etiqueta incorrecta.",
        lines: [
          "<main>",
          "  <section>",
          "    <h2>Preguntas frecuentes</h2>",
          "    <p>Resolvemos las dudas habituales.</p>",
          "  </section>",
          "  <article>",
          "    <h3>Enlaces patrocinados</h3>",
          "    <p>Publicidad y lecturas externas sin relación directa.</p>",
          "  </article>",
          "</main>"
        ],
        bugLineIndex: 5,
        hint: "Un bloque de enlaces patrocinados tangenciales no es un contenido independiente principal del artículo.",
        fixes: [
          "Cambiar <article>...</article> por <aside>...</aside>",
          "Cambiar <section> por <footer>",
          "Borrar <h2>Preguntas frecuentes</h2>"
        ],
        correctFixIndex: 0,
        explanation: "La información tangencial o secundaria como publicidad o lecturas externas corresponde a <aside>."
      },
      lab: {
        title: "Organiza un artículo con sección y nota lateral",
        instruction: "Completa el <main> para incluir un <article> con <h1>, una <section> con <h2> y <p>, y un <aside> con <h3> y <p>.",
        initialCode: `<main>
  <h1>Cultivo en balcón</h1>
</main>`,
        rules: [
          { label: "Incluye un <article> dentro de <main>", type: "selector", selector: "main article" },
          { label: "Tiene un <h1> dentro del artículo", type: "selector", selector: "article h1" },
          { label: "Incluye una <section> con <h2>", type: "selector", selector: "article section h2" },
          { label: "Incluye un <aside> con <h3>", type: "selector", selector: "aside h3" }
        ],
        hints: [
          "Envuelve el <h1> dentro de <article>...</article>.",
          "Añade <section><h2>Luz solar</h2><p>Mínimo 4 horas.</p></section> y <aside><h3>Consejo</h3><p>Usa macetas con drenaje.</p></aside>."
        ],
        solution: `<main>
  <article>
    <h1>Cultivo en balcón</h1>
    <section>
      <h2>Luz solar</h2>
      <p>Mínimo 4 horas diarias.</p>
    </section>
    <aside>
      <h3>Consejo</h3>
      <p>Usa macetas con drenaje.</p>
    </aside>
  </article>
</main>`,
        solutionNote: "Tienes clara la jerarquía: el contenido autónomo es <article>, su subtema es <section> y el apunte complementario es <aside>."
      }
    }
  },

  "semantica-estructural/elemento-search-y-maquetacion": {
    lead: "Durante años tuvimos que escribir <div role=\"search\"> porque HTML no tenía etiqueta propia para buscar o filtrar. Desde el HTML Living Standard actual existe <search>, un landmark nativo pensado exactamente para eso.",
    visorHeading: "En el visor: <search> en cabecera o dentro de <main>",
    visorPresets: [
      {
        label: "Buscador global",
        note: "Observa en el árbol cómo <search> expone automáticamente el rol search sin usar role=\"...\".",
        code: `<header>
  <strong>Enciclopedia Botánica</strong>
  <search aria-label="Buscar en todo el sitio">
    <form action="/buscar">
      <label for="q">Buscar planta</label>
      <input id="q" name="q" type="search" placeholder="Ej. lavanda">
      <button type="submit">Buscar</button>
    </form>
  </search>
</header>`
      },
      {
        label: "Filtro en página",
        note: "<search> también sirve para filtrar tablas o catálogos mediante JavaScript sin necesidad de enviar formulario.",
        code: `<main>
  <h1>Catálogo de especies</h1>
  <search aria-label="Filtrar resultados">
    <label for="filtro">Filtrar por nombre</label>
    <input id="filtro" type="search" placeholder="Escribe para filtrar">
  </search>
  <ul>
    <li>Lavandula angustifolia</li>
    <li>Rosmarinus officinalis</li>
  </ul>
</main>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Qué es <search> y qué reemplaza" },
      {
        type: "p",
        text: "<search> representa una parte del documento que contiene controles de formulario u otros controles dedicados a buscar o filtrar información (ya sea dentro del sitio actual, de la web entera o de una lista local). Sustituye directamente al patrón antiguo <div role=\"search\"> o <form role=\"search\">."
      },
      { type: "h2", text: "2. Cómo combinar <search> con <form> y otras regiones" },
      {
        type: "ul",
        items: [
          "<search> no sustituye a <form>: cuando el buscador envía una petición al servidor (action=\"/buscar\"), pon <form> dentro de <search>.",
          "Si el buscador filtra datos en vivo en la misma página sin enviar nada, puedes usar <search> directamente alrededor del <label> y el <input type=\"search\">.",
          "Puede vivir en <header>, en <nav>, en <aside> o dentro de <main>. Si pones dos (por ejemplo, buscador global y filtro de tabla), dales nombres distintos con aria-label."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "No uses <search> para envolver únicamente los resultados de búsqueda mostrados tras una consulta, salvo que incluya los propios controles de búsqueda o filtrado. Para los resultados solos encajan mejor <section> o <main>."
      }
    ],
    summary: [
      "<search> es el elemento estándar moderno para agrupar controles de búsqueda y filtrado.",
      "Reemplaza a <div role=\"search\"> exponiendo el rol search de manera nativa.",
      "Combina <search> con <form> cuando hay envío al servidor y usa <input type=\"search\"> en su interior."
    ],
    exercises: {
      topicId: "semantica-estructural/elemento-search-y-maquetacion",
      quiz: {
        title: "Uso correcto de <search>",
        questions: [
          {
            prompt: "¿Qué patrón antiguo queda reemplazado por el elemento nativo <search>?",
            options: [
              "<div role=\"search\">",
              "<nav role=\"main\">",
              "<input type=\"text\">"
            ],
            correctIndex: 0,
            explanation: "<search> incorpora el landmark search de manera nativa sin necesidad de ARIA."
          },
          {
            prompt: "¿Es válido colocar un <form action=\"/buscar\"> dentro de <search>?",
            options: [
              "No, <search> prohíbe tener formularios dentro",
              "Sí, es la combinación recomendada cuando la búsqueda se envía mediante formulario",
              "Solo si el formulario usa method=\"dialog\""
            ],
            correctIndex: 1,
            explanation: "<search> aporta el rol de región de búsqueda y <form> aporta la mecánica de envío."
          }
        ]
      },
      order: {
        title: "Anatomía de un buscador accesible",
        instruction: "Ordena las etiquetas de afuera hacia adentro para construir un buscador completo.",
        items: [
          "    <label for=\"busq\">Buscar</label><input id=\"busq\" type=\"search\" name=\"q\">",
          "<search aria-label=\"Buscar en el sitio\">",
          "  </form>",
          "  <form action=\"/buscar\">",
          "</search>"
        ],
        correctOrder: [1, 3, 0, 2, 4],
        explanation: "<search> envuelve al <form>, que contiene el <label> y el <input type=\"search\">."
      },
      detective: {
        title: "Buscador con ARIA redundante y div antiguo",
        symptom: "El equipo dejó un patrón heredado en lugar de usar la etiqueta semántica nativa de búsqueda del estándar vivo.",
        lines: [
          "<header>",
          "  <a href=\"/\">Archivo</a>",
          "  <div role=\"search\">",
          "    <input type=\"search\" aria-label=\"Buscar\">",
          "  </div>",
          "</header>"
        ],
        bugLineIndex: 2,
        hint: "Fíjate en cómo está creado el contenedor del buscador en la línea 3.",
        fixes: [
          "Cambiar <div role=\"search\">...</div> por <search>...</search>",
          "Cambiar <header> por <footer>",
          "Cambiar type=\"search\" por type=\"email\""
        ],
        correctFixIndex: 0,
        explanation: "<search> reemplaza a <div role=\"search\"> cumpliendo con HTML Living Standard."
      },
      lab: {
        title: "Migra a <search> nativo",
        instruction: "Sustituye <div role=\"search\"> por <search> con un <form>, un <label>, un <input type=\"search\"> y un <button type=\"submit\">.",
        initialCode: `<header>
  <div role="search">
    <input type="text" placeholder="Buscar...">
  </div>
</header>`,
        rules: [
          { label: "Usa el elemento <search>", type: "selector", selector: "header search" },
          { label: "Incluye <form> dentro de <search>", type: "selector", selector: "search form" },
          { label: "Tiene <label> asociado o dentro del formulario", type: "selector", selector: "search form label" },
          { label: "El campo usa type=\"search\"", type: "attr", selector: "search input", attr: "type", value: "search" },
          { label: "Incluye <button type=\"submit\">", type: "attr", selector: "search button", attr: "type", value: "submit" },
          { label: "Elimina [role=\"search\"] heredado", type: "forbidSelector", selector: "[role=\"search\"]" }
        ],
        hints: [
          "Cambia <div role=\"search\"> por <search> y envuelve los controles en <form action=\"/buscar\">.",
          "Cambia el <input> a type=\"search\", añade <label for=\"q\">Buscar</label> y <button type=\"submit\">Ir</button>."
        ],
        solution: `<header>
  <search>
    <form action="/buscar">
      <label for="q">Buscar</label>
      <input id="q" name="q" type="search" placeholder="Buscar...">
      <button type="submit">Ir</button>
    </form>
  </search>
</header>`,
        solutionNote: "Así queda un buscador moderno: landmark nativo <search>, envío semántico con <form> y campo accesible."
      }
    }
  },

  "semantica-estructural/div-y-span-cuando-si": {
    lead: "Evitar la «sopa de <div>» no significa prohibir <div> y <span>: significan «aquí hay un envoltorio neutro para diseño o script, sin inventar un significado falso».",
    blocks: [
      { type: "h2", text: "1. El peligro de usar etiquetas semánticas por estética" },
      {
        type: "p",
        text: "Muchos desarrolladores reemplazan cada <div> por <section> pensando que «es más moderno». Es un error: llenar la página de <section> o <article> sin contenido temático real ensucia el árbol estructural. Cuando solo quieres alinear dos columnas con CSS Grid o dar un margen conjunto, <div> es la herramienta correcta."
      },
      { type: "h2", text: "2. <div> vs <span>: bloque frente a línea" },
      {
        type: "ul",
        items: [
          "<div> (flujo / bloque): agrupa varios elementos en bloque (tarjetas dentro de una rejilla, pares campo + etiqueta en un formulario, o grupos <dt>+<dd> dentro de una lista de descripción <dl>).",
          "<span> (fraseo / en línea): marca un tramo breve de texto dentro de un párrafo o título para aplicarle un color, icono o etiqueta visual sin añadir énfasis (<em>) ni importancia (<strong>).",
          "Regla de oro: nunca uses <div> o <span> para crear botones o enlaces falsos (<div onclick=\"...\">). Para acciones usa <button> y para navegar usa <a>."
        ]
      },
      {
        type: "code",
        filename: "div-span-validos.html",
        text: `<div class="rejilla-tarjetas">
  <article class="tarjeta">
    <h2>Plan Básico <span class="etiqueta-precio">9 €/mes</span></h2>
    <p>Ideal para proyectos personales.</p>
  </article>
</div>

<dl>
  <div class="fila-ficha">
    <dt>Formato</dt>
    <dd>HTML5</dd>
  </div>
</dl>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "El HTML Living Standard permite explícitamente envolver pares <dt> y <dd> dentro de un <div> hijo directo de <dl>. Es una de las mejores formas de maquetar fichas técnicas en CSS sin perder semántica."
      }
    ],
    summary: [
      "<div> y <span> tienen carga semántica nula a propósito: no crean landmarks ni énfasis.",
      "Usa <div> para envoltorios de maquetación (Grid/Flex) y para agrupar <dt>/<dd> en <dl>.",
      "Usa <span> para fragmentos breves en línea con fines visuales o de formato, nunca para simular botones."
    ],
    exercises: {
      topicId: "semantica-estructural/div-y-span-cuando-si",
      quiz: {
        title: "Cuándo sí usar <div> y <span>",
        questions: [
          {
            prompt: "Necesitas un contenedor cuyo único propósito es aplicar display: grid a tres <article> en pantalla. ¿Qué etiqueta conviene usar?",
            options: [
              "<div class=\"grid\">",
              "<nav class=\"grid\">",
              "<main class=\"grid\"> (aunque ya haya otro <main>)"
            ],
            correctIndex: 0,
            explanation: "Para una mera agrupación de maquetación sin significado propio, <div> es exactamente el elemento correcto."
          },
          {
            prompt: "¿Cuál de estos usos de <div> está explícitamente permitido por el HTML Living Standard?",
            options: [
              "Meter un <div> dentro de un <p>",
              "Envolver un grupo de <dt> y <dd> dentro de <dl>",
              "Usar <div role=\"button\"> en vez de <button> siempre que se quiera un icono"
            ],
            correctIndex: 1,
            explanation: "<dl> acepta <div> como hijo directo para agrupar términos y descripciones; en cambio <p> no puede contener bloques y los botones deben usar <button>."
          }
        ]
      },
      order: {
        title: "Agrupación válida dentro de <dl>",
        instruction: "Ordena las líneas para agrupar correctamente un par término-definición con <div> dentro de <dl>.",
        items: [
          "    <dd>Estándar vivo de la web</dd>",
          "<dl>",
          "  <div class=\"par\">",
          "    <dt>HTML</dt>",
          "  </div>",
          "</dl>"
        ],
        correctOrder: [1, 2, 3, 0, 4, 5],
        explanation: "<dl> contiene un <div>, que a su vez agrupa <dt> y <dd> en ese orden."
      },
      detective: {
        title: "Un falso botón hecho con <div>",
        symptom: "Los usuarios que navegan con la tecla Tab no pueden activar la acción de guardar.",
        lines: [
          "<article>",
          "  <h2>Preferencias de cuenta</h2>",
          "  <p>Estado actual: <span class=\"estado\">Activo</span></p>",
          "  <div class=\"boton-primario\">Guardar cambios</div>",
          "</article>"
        ],
        bugLineIndex: 3,
        hint: "El estado usa <span> correctamente, pero el control interactivo usa un contenedor neutro sin soporte de teclado.",
        fixes: [
          "Cambiar <div class=\"boton-primario\"> por <button type=\"button\" class=\"boton-primario\">",
          "Cambiar <span class=\"estado\"> por <main>",
          "Cambiar <article> por <span>"
        ],
        correctFixIndex: 0,
        explanation: "Un botón interactivo siempre debe ser <button>; <div> no recibe foco ni responde a Enter o Espacio por defecto."
      },
      lab: {
        title: "Usa contenedores neutros solo donde toca",
        instruction: "Construye una <section> con un <h2>, un párrafo que use <span class=\"precio\"> para destacar el precio en línea, y una lista <dl> donde un <div> agrupe <dt> y <dd>.",
        initialCode: `<section>
  <h2>Taller de grabado</h2>
  <p>Cuota mensual: 25 €</p>
</section>`,
        rules: [
          { label: "Incluye <span class=\"precio\"> dentro de <p>", type: "selector", selector: "section p span.precio" },
          { label: "Tiene <dl> con <div> dentro", type: "selector", selector: "section dl > div" },
          { label: "El <div> agrupa <dt> y <dd>", type: "selector", selector: "dl > div > dt + dd" },
          { label: "No mete <div> dentro de <p>", type: "forbidSelector", selector: "p div" }
        ],
        hints: [
          "Envuelve 25 € así: <span class=\"precio\">25 €</span>.",
          "Debajo del párrafo agrega <dl><div><dt>Duración</dt><dd>4 semanas</dd></div></dl>."
        ],
        solution: `<section>
  <h2>Taller de grabado</h2>
  <p>Cuota mensual: <span class="precio">25 €</span></p>
  <dl>
    <div>
      <dt>Duración</dt>
      <dd>4 semanas</dd>
    </div>
  </dl>
</section>`,
        solutionNote: "Has combinado semántica real (<section>, <dl>, <dt>, <dd>) con contenedores neutros bien ubicados (<span> en línea y <div> agrupando la fila de <dl>)."
      }
    }
  },

  "semantica-estructural/reto-de-marcado": {
    lead: "Llega el reto integrador de la Sección 6: vas a transformar una página construida a base de <div> genéricos en una arquitectura limpia de landmarks, regiones de contenido y <search> nativo.",
    blocks: [
      { type: "h2", text: "Lo que pondrás a prueba" },
      {
        type: "p",
        text: "En estos cuatro ejercicios consolidarás la diferencia entre regiones maestras (<header>, <nav>, <main>, <search>, <footer>) y bloques de contenido (<article>, <section>, <aside>), además de detectar errores reales de anidamiento."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Antes de escribir en el Laboratorio, traza mentalmente los hermanos de primer nivel: cabecera con navegación y búsqueda, cuerpo principal con artículo y apoyo lateral, y pie de página."
      }
    ],
    summary: [
      "Reemplaza contenedores div.header, div.nav o div[role=\"search\"] por landmarks nativos.",
      "Mantén un único <main> visible fuera de <header>, <nav>, <aside>, <article> y <footer>.",
      "Reserva <div> y <span> solo para diseño o agrupación neutra."
    ],
    exercises: {
      topicId: "semantica-estructural/reto-de-marcado",
      quiz: {
        title: "Repaso integral de Sección 6",
        questions: [
          {
            prompt: "¿Qué combinación cumple el HTML Living Standard sin crear errores de accesibilidad?",
            options: [
              "<header><nav aria-label=\"Principal\">...</nav><search>...</search></header><main>...</main><footer>...</footer>",
              "<header><main><h1>Hola</h1></main></header>",
              "<div role=\"search\"><main><article>...</article></main></div>"
            ],
            correctIndex: 0,
            explanation: "<header> puede alojar <nav> y <search>, mientras <main> y <footer> permanecen como hermanos al mismo nivel."
          },
          {
            prompt: "¿Cuál es la diferencia esencial entre <article> y <section>?",
            options: [
              "<article> solo puede llevar texto sin encabezados",
              "<article> es una pieza autosuficiente e independiente; <section> agrupa un tema dentro de un todo mayor",
              "<section> es un elemento en línea y <article> es de bloque"
            ],
            correctIndex: 1,
            explanation: "Si el bloque puede distribuirse o entenderse por separado (una noticia, un post, una tarjeta), es <article>; si divide un documento en temas, es <section>."
          }
        ]
      },
      order: {
        title: "Arquitectura completa de portal editorial",
        instruction: "Ordena las piezas principales desde la cabecera hasta el cierre del pie.",
        items: [
          "<footer><p>© 2026 Crónica Local</p></footer>",
          "<main><article><h1>Portada</h1></article><aside><h2>Lo más leído</h2></aside></main>",
          "<header><nav aria-label=\"Principal\"><a href=\"/hoy\">Hoy</a></nav><search><form><label for=\"b\">Buscar</label><input id=\"b\" type=\"search\"></form></search></header>"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Primero <header> (con <nav> y <search>), luego <main> (con <article> y <aside>) y finalmente <footer>."
      },
      detective: {
        title: "Auditoría de maquetación heredada",
        symptom: "Este documento tiene dos fallos de semántica: usa un div con ARIA para buscar y mete <main> dentro de otro bloque de cabecera.",
        lines: [
          "<header>",
          "  <nav aria-label=\"Principal\"><a href=\"/guia\">Guía</a></nav>",
          "  <div role=\"search\"><input type=\"search\" aria-label=\"Buscar\"></div>",
          "</header>",
          "<main>",
          "  <section><h1>Bienvenida</h1><p>Resumen general.</p></section>",
          "</main>",
          "<footer><p>Aviso legal</p></footer>"
        ],
        bugLineIndex: 2,
        hint: "Busca qué región de búsqueda sigue usando <div> + role en lugar del elemento HTML nativo.",
        fixes: [
          "Cambiar <div role=\"search\">...</div> por <search>...</search>",
          "Mover <main> dentro de <header>",
          "Cambiar <footer> por <section>"
        ],
        correctFixIndex: 0,
        explanation: "Usar <search> elimina el <div> y el atributo role=\"search\" redundante."
      },
      lab: {
        title: "Reto final: refactoriza la sopa de <div>",
        instruction: "Sustituye los <div> estructurales por una página semántica con <header>, <nav aria-label=\"Principal\">, <search> (con <form> e <input type=\"search\">), <main> con <article> (<h1>) y <aside>, y <footer>.",
        initialCode: `<div class="header">
  <div class="nav"><a href="/cursos">Cursos</a></div>
  <div role="search">
    <form><input type="search" aria-label="Buscar"></form>
  </div>
</div>
<div class="main">
  <div class="post"><h1>Novedades</h1><p>Contenido.</p></div>
  <div class="sidebar"><p>Relacionado</p></div>
</div>
<div class="footer"><p>© 2026</p></div>`,
        rules: [
          { label: "Incluye <header> con <nav aria-label>", type: "attr", selector: "header nav", attr: "aria-label" },
          { label: "Incluye <search> con <form> e input[type=\"search\"]", type: "selector", selector: "search form input[type=\"search\"]" },
          { label: "Incluye <main> fuera de <header> con <article> y <h1>", type: "selector", selector: "main article h1" },
          { label: "Incluye <aside> para el contenido lateral", type: "selector", selector: "aside" },
          { label: "Incluye <footer>", type: "selector", selector: "footer" },
          { label: "Sin divs heredados ni [role=\"search\"]", type: "forbidSelector", selector: "div.header, div.nav, div.main, div.post, div.sidebar, div.footer, [role=\"search\"]" }
        ],
        hints: [
          "Convierte .header en <header>, .nav en <nav aria-label=\"Principal\"> y [role=\"search\"] en <search>.",
          "Convierte .main en <main>, .post en <article>, .sidebar en <aside> y .footer en <footer>."
        ],
        solution: `<header>
  <nav aria-label="Principal"><a href="/cursos">Cursos</a></nav>
  <search>
    <form><input type="search" aria-label="Buscar"></form>
  </search>
</header>
<main>
  <article>
    <h1>Novedades</h1>
    <p>Contenido.</p>
  </article>
  <aside>
    <p>Relacionado</p>
  </aside>
</main>
<footer>
  <p>© 2026</p>
</footer>`,
        solutionNote: "¡Sección 6 completada! Has pasado de una sopa de <div> a una estructura moderna con landmarks claros y <search> nativo."
      }
    }
  }
};
