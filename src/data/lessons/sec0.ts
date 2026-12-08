import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC0_LESSONS: Record<string, LessonContent> = {
  "antes-de-empezar/que-es-html-hoy": {
    lead: "HTML no es un lenguaje de programación ni sirve para pintar colores bonitos: es el lenguaje de marcado con el que defines qué es cada parte de un documento web.",
    visorHeading: "En el visor: cómo HTML da significado antes de añadir estilo",
    visorPresets: [
      {
        label: "Documento con sentido",
        note: "Cambia <h1> por <p> y observa cómo desaparece su rol heading en el árbol.",
        code: `<header>
  <h1>Crónica del taller</h1>
</header>
<main>
  <p>HTML describe qué es cada pieza: título, párrafo o buscador.</p>
  <search>
    <input type="search" placeholder="Buscar artículo...">
  </search>
</main>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Qué significa HTML realmente" },
      {
        type: "p",
        text: "HTML viene de HyperText Markup Language (lenguaje de marcado de hipertexto). Su trabajo no es calcular operaciones ni decidir la paleta de colores: su trabajo es envolver contenido con etiquetas para decirle al navegador, a los buscadores y a los lectores de pantalla qué papel cumple cada trozo de información."
      },
      {
        type: "p",
        text: "Cuando escribes <h1>Noticias</h1> en lugar de un simple texto grande en negrita, estás declarando jerarquía. Cuando usas <button> en lugar de un bloque genérico, el navegador ya sabe que esa pieza recibe foco por teclado y se activa con Enter o Espacio."
      },
      { type: "h2", text: "2. HTML5 hoy es un estándar vivo (WHATWG)" },
      {
        type: "p",
        text: "Durante años se habló de «HTML4» y «HTML5» como versiones congeladas en el tiempo. Hoy el lenguaje evoluciona de forma continua bajo el HTML Living Standard mantenido por WHATWG junto a los fabricantes de navegadores."
      },
      {
        type: "p",
        text: "Gracias a esa evolución constante, hoy existen elementos y atributos nativos que antes obligaban a cargar librerías enteras de JavaScript: <dialog> para modales, <search> para buscadores, <details name> para acordeones o popover para menús flotantes."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Regla de oro del curso: antes de buscar CSS o JavaScript para resolver algo interactivo o estructural, pregúntate primero si HTML moderno ya lo trae de serie."
      },
      { type: "h2", text: "3. Cómo se reparte el trabajo en la web" },
      {
        type: "ul",
        items: [
          "HTML define la estructura, el significado y la accesibilidad base del documento.",
          "CSS se encarga de la presentación visual: tipografía, color, espaciado y disposición.",
          "JavaScript aporta comportamiento dinámico complejo cuando HTML declarativo no alcanza."
        ]
      }
    ],
    summary: [
      "HTML es un lenguaje de marcado que describe estructura y significado, no un lenguaje de programación.",
      "Hoy evoluciona de forma continua como HTML Living Standard (WHATWG).",
      "Un buen HTML ya aporta navegación por teclado, roles de accesibilidad y controles nativos antes de escribir CSS o JavaScript."
    ],
    exercises: {
      topicId: "antes-de-empezar/que-es-html-hoy",
      quiz: {
        title: "El papel de HTML en la web actual",
        questions: [
          {
            prompt: "¿Cuál es la responsabilidad principal de HTML?",
            options: [
              "Definir la estructura y el significado del contenido",
              "Aplicar animaciones y colores de fondo",
              "Conectar directamente con bases de datos"
            ],
            correctIndex: 0,
            explanation: "HTML da estructura, semántica y accesibilidad; CSS da estilo y JS añade lógica."
          },
          {
            prompt: "¿Quién mantiene actualmente la especificación viva de HTML?",
            options: [
              "Un comité cerrado sin cambios desde 2014",
              "WHATWG mediante el HTML Living Standard",
              "Cada fabricante inventa sus propias etiquetas privadas"
            ],
            correctIndex: 1,
            explanation: "El HTML Living Standard de WHATWG se actualiza de forma continua con los navegadores."
          }
        ]
      },
      order: {
        title: "De archivo de texto a página comprensible",
        instruction: "Ordena las tres capas web desde la base estructural hasta la interactividad avanzada.",
        items: [
          "JavaScript añade comportamiento dinámico complejo",
          "HTML define la estructura y el significado",
          "CSS aplica diseño visual y tipografía"
        ],
        correctOrder: [1, 2, 0],
        explanation: "Primero construyes un HTML sólido, luego lo vistes con CSS y solo añades JavaScript donde haga falta."
      },
      detective: {
        title: "Un botón que no parece botón",
        symptom: "Un usuario que navega con Tab no logra llegar ni pulsar la acción principal de esta cabecera.",
        lines: [
          "<header>",
          "  <h1>Panel del curso</h1>",
          "  <div class=\"btn\">Empezar ahora</div>",
          "</header>"
        ],
        bugLineIndex: 2,
        hint: "Un <div> es un contenedor genérico sin rol interactivo ni foco por teclado.",
        fixes: [
          "Cambiar <h1> por <p>",
          "Cambiar <div class=\"btn\">Empezar ahora</div> por <button type=\"button\">Empezar ahora</button>",
          "Añadir otro <header> alrededor"
        ],
        correctFixIndex: 1,
        explanation: "Usar <button> entrega foco por teclado, activación con Enter/Espacio y rol de botón al instante."
      },
      lab: {
        title: "Tu primera estructura con sentido",
        instruction: "Convierte el bloque genérico en un documento con <header>, <h1>, <main> y un <search> en su interior.",
        initialCode: `<div>
  <div>Mi cuaderno web</div>
  <div>Aquí van las notas.</div>
</div>`,
        rules: [
          { label: "Contiene un <header>", type: "selector", selector: "header" },
          { label: "Tiene un <h1> con texto", type: "selector", selector: "h1" },
          { label: "Contiene un <main>", type: "selector", selector: "main" },
          { label: "Incluye un <search> dentro de <main>", type: "selector", selector: "main search" }
        ],
        hints: [
          "Sustituye los <div> exteriores por <header> para la cabecera y <main> para el cuerpo principal.",
          "Dentro de <header> coloca el <h1>Mi cuaderno web</h1>.",
          "Dentro de <main> añade <search><input type=\"search\" placeholder=\"Buscar...\"></search>."
        ],
        solution: `<header>
  <h1>Mi cuaderno web</h1>
</header>
<main>
  <search>
    <input type="search" placeholder="Buscar...">
  </search>
  <p>Aquí van las notas.</p>
</main>`,
        solutionNote: "Fíjate cómo en el árbol de vista previa cada región cobra su rol semántico (banner, main, search) sin escribir CSS ni JS."
      }
    }
  },

  "antes-de-empezar/tu-entorno-y-herramientas": {
    lead: "Para escribir HTML5 profesional no necesitas instaladores pesados ni servidores complejos: basta un buen editor de texto y las herramientas que ya trae tu navegador.",
    blocks: [
      { type: "h2", text: "1. Un editor pensado para código" },
      {
        type: "p",
        text: "Evita editores de documentos como Word, porque agregan formatos invisibles y comillas tipográficas que rompen las etiquetas. Usa un editor de código como Visual Studio Code, Zed o Sublime Text."
      },
      {
        type: "p",
        text: "Conviene activar dos ayudas desde el primer día: guardado automático (o atajo rápido) y ajuste de línea para no hacer scroll horizontal en etiquetas largas."
      },
      { type: "h2", text: "2. Tu mejor lupa: las DevTools del navegador" },
      {
        type: "p",
        text: "Cualquier navegador moderno (Firefox, Chrome, Edge o Safari) incluye herramientas de inspección. Pulsa F12 o clic derecho → Inspeccionar sobre cualquier página para abrir la pestaña Elementos."
      },
      {
        type: "ul",
        items: [
          "Panel Elements / Inspector: muestra el árbol DOM vivo que construyó el navegador, incluso si tu archivo HTML tenía errores.",
          "Accessibility Tree (Árbol de accesibilidad): enseña exactamente cómo ve tu página un lector de pantalla.",
          "View Source (Ver código fuente): muestra el HTML original tal como llegó antes de que el navegador o JS lo modifiquen."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "No confundas «Ver código fuente» con el panel «Elementos». Si olvidaste cerrar una etiqueta, el código fuente mostrará tu fallo, pero el panel Elementos mostrará cómo el navegador intentó repararlo."
      }
    ],
    summary: [
      "Necesitas un editor de código plano y un navegador moderno actualizado.",
      "El panel Elementos muestra el DOM vivo; «Ver código fuente» muestra el HTML original recibido.",
      "El árbol de accesibilidad integrado en DevTools te permite auditar tu semántica desde el día uno."
    ],
    exercises: {
      topicId: "antes-de-empezar/tu-entorno-y-herramientas",
      quiz: {
        title: "Herramientas del día a día",
        questions: [
          {
            prompt: "¿Por qué no debes escribir archivos .html en procesadores como Word?",
            options: [
              "Porque no existen en Windows",
              "Porque introducen estilos ocultos y comillas curvas que invalidan el marcado",
              "Porque solo permiten 100 líneas"
            ],
            correctIndex: 1,
            explanation: "HTML requiere texto plano con comillas rectas ASCII (\" o ')."
          },
          {
            prompt: "¿Dónde ves lo que un lector de pantalla recibe de tu página?",
            options: [
              "En el panel Accessibility / Accesibilidad de las DevTools",
              "En la pestaña Red (Network)",
              "En el historial del navegador"
            ],
            correctIndex: 0,
            explanation: "Los navegadores modernos exponen el Accessibility Tree junto al inspector de elementos."
          }
        ]
      },
      order: {
        title: "Flujo de trabajo básico",
        instruction: "Ordena los pasos para probar un cambio en un archivo HTML local.",
        items: [
          "Recargar el navegador e inspeccionar el DOM si algo falla",
          "Guardar el archivo con extensión .html",
          "Escribir o corregir las etiquetas en tu editor de código"
        ],
        correctOrder: [2, 1, 0],
        explanation: "Sin guardar el archivo en el disco, el navegador seguirá leyendo la versión anterior."
      },
      detective: {
        title: "Archivo invisible para el navegador",
        symptom: "Guardaste tu página web, pero al abrirla aparece el código HTML escrito como texto literal en pantalla en vez de interpretado.",
        lines: [
          "Nombre del archivo: mi-primera-web.html.txt",
          "<!DOCTYPE html>",
          "<html lang=\"es\">",
          "  <body><h1>Hola</h1></body>",
          "</html>"
        ],
        bugLineIndex: 0,
        hint: "Fíjate en la extensión final real del archivo.",
        fixes: [
          "Cambiar el nombre a mi-primera-web.html sin .txt al final",
          "Quitar <!DOCTYPE html>",
          "Escribir las etiquetas en mayúsculas"
        ],
        correctFixIndex: 0,
        explanation: "Si termina en .txt, el sistema y el navegador lo tratan como texto plano y no lo interpretan como HTML."
      },
      lab: {
        title: "Prepara una mini ficha de inspección",
        instruction: "Crea un <section> con un <h2> llamado «Paneles clave» y una lista <ul> con al menos 2 elementos <li>.",
        initialCode: `<section>
  <h2>Paneles clave</h2>
</section>`,
        rules: [
          { label: "Existe un <section>", type: "selector", selector: "section" },
          { label: "El <h2> dice «Paneles clave»", type: "text", selector: "h2", expectedText: "Paneles clave" },
          { label: "Contiene una lista <ul>", type: "selector", selector: "section ul" },
          { label: "Tiene al menos 2 elementos <li>", type: "countAtLeast", selector: "section ul li", min: 2 }
        ],
        hints: [
          "Añade <ul> ... </ul> justo debajo del <h2> dentro de <section>.",
          "Escribe dos elementos <li> dentro del <ul>, por ejemplo Elements y Accessibility."
        ],
        solution: `<section>
  <h2>Paneles clave</h2>
  <ul>
    <li>Elements (árbol DOM vivo)</li>
    <li>Accessibility (roles y nombres)</li>
  </ul>
</section>`,
        solutionNote: "Una lista ordenada o no ordenada dentro de una sección aparece al instante estructurada como list y listitem."
      }
    }
  },

  "antes-de-empezar/tu-primer-documento-html": {
    lead: "Escribir tu primer documento completo toma menos de diez líneas. Vamos a armar una página válida en español y ver qué hace cada parte.",
    visorHeading: "En el visor: anatomía viva de un primer documento",
    visorPresets: [
      {
        label: "Página mínima",
        note: "Prueba cambiar el texto de <h1> o añadir otro <p> dentro de <main>.",
        code: `<header>
  <h1>Hola desde HTML5</h1>
</header>
<main>
  <p>Este documento ya tiene estructura real.</p>
</main>`
      }
    ],
    blocks: [
      { type: "h2", text: "Un archivo .html completo" },
      {
        type: "p",
        text: "Un documento HTML real siempre tiene una declaración inicial (<!DOCTYPE html>), un elemento raíz (<html lang=\"es\">) y dos grandes mitades: <head> (metadatos invisibles en el lienzo) y <body> (lo que ve e interactúa quien visita la página)."
      },
      {
        type: "code",
        filename: "index.html",
        text: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Mi primera página</title>
</head>
<body>
  <main>
    <h1>Hola, web</h1>
    <p>Mi primer documento HTML5 válido.</p>
  </main>
</body>
</html>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Llama index.html a la página principal de cualquier carpeta: todos los servidores web la buscan automáticamente cuando alguien entra a la raíz del sitio."
      }
    ],
    summary: [
      "Guarda la portada de tus carpetas como index.html.",
      "Todo documento completo declara <!DOCTYPE html>, <html lang=\"...\">, <head> y <body>.",
      "Solo lo que va dentro de <body> se dibuja en el área visible de la página."
    ],
    exercises: {
      topicId: "antes-de-empezar/tu-primer-documento-html",
      quiz: {
        title: "Partes de tu primer archivo",
        questions: [
          {
            prompt: "¿Dónde vive el contenido visible (títulos, párrafos, botones) de la página?",
            options: ["Dentro de <head>", "Dentro de <body>", "Antes de <!DOCTYPE html>"],
            correctIndex: 1,
            explanation: "<head> contiene metadatos e instrucciones; <body> contiene el documento visible."
          },
          {
            prompt: "¿Para qué sirve el atributo lang=\"es\" en <html>?",
            options: [
              "Traduce automáticamente la página al inglés",
              "Indica a navegadores, buscadores y lectores de pantalla el idioma del documento",
              "Es obligatorio para poder usar CSS"
            ],
            correctIndex: 1,
            explanation: "Permite que los lectores de pantalla pronuncien bien el texto y ayuda con guiones y búsqueda."
          }
        ]
      },
      order: {
        title: "Orden de un documento mínimo",
        instruction: "Ordena de arriba hacia abajo las líneas de un documento HTML5 válido.",
        items: [
          "<body><h1>Hola</h1></body>",
          "<!DOCTYPE html>",
          "<head><meta charset=\"utf-8\"><title>Inicio</title></head>",
          "<html lang=\"es\">"
        ],
        correctOrder: [1, 3, 2, 0],
        explanation: "Primero va <!DOCTYPE html>, luego la raíz <html>, después <head> y por último <body>."
      },
      detective: {
        title: "El título aparece en medio del texto",
        symptom: "El texto «Guía de café» debía aparecer únicamente en la pestaña del navegador, pero no se configuró correctamente.",
        lines: [
          "<!DOCTYPE html>",
          "<html lang=\"es\">",
          "<head><meta charset=\"utf-8\"></head>",
          "<body>",
          "  <title>Guía de café</title>",
          "  <h1>Bienvenidos</h1>",
          "</body>"
        ],
        bugLineIndex: 4,
        hint: "El elemento <title> es un metadato del documento y tiene un lugar fijo.",
        fixes: [
          "Mover <title>Guía de café</title> dentro de <head>",
          "Cambiar <title> por <meta>",
          "Quitar <body>"
        ],
        correctFixIndex: 0,
        explanation: "<title> pertenece siempre a <head>, nunca a <body>."
      },
      lab: {
        title: "Arma un mini artículo válido",
        instruction: "Escribe un documento completo con <!DOCTYPE html>, <html lang=\"es\">, <head> con <title>, y un <body> con <main> y <h1>.",
        initialCode: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
</head>
<body>
  
</body>
</html>`,
        rules: [
          { label: "Incluye <!DOCTYPE html>", type: "doctype" },
          { label: "Tiene <title> en <head>", type: "selector", selector: "head title" },
          { label: "Contiene <main> dentro de <body>", type: "selector", selector: "body main" },
          { label: "Tiene un <h1> dentro de <main>", type: "selector", selector: "main h1" }
        ],
        hints: [
          "Agrega <title>Mi artículo</title> dentro de <head>.",
          "Dentro de <body> escribe <main><h1>Título</h1><p>Texto</p></main>."
        ],
        solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Mi artículo</title>
</head>
<body>
  <main>
    <h1>Mi primer artículo</h1>
    <p>Contenido principal del documento.</p>
  </main>
</body>
</html>`,
        solutionNote: "Con estas etiquetas ya cumples la estructura válida mínima de un documento HTML5 moderno."
      }
    }
  },

  "antes-de-empezar/documentacion-y-validacion": {
    lead: "Ningún desarrollador memoriza todos los atributos de HTML. Lo profesional es saber consultar fuentes fiables y pasar tu código por un validador antes de darlo por bueno.",
    blocks: [
      { type: "h2", text: "1. Tres fuentes de verdad para HTML" },
      {
        type: "ul",
        items: [
          "MDN Web Docs: la guía de referencia más clara del día a día, con ejemplos, atributos permitidos y tabla de compatibilidad.",
          "HTML Living Standard (WHATWG): la especificación oficial exacta para resolver dudas finas sobre qué etiquetas pueden ir dentro de cuáles.",
          "Baseline (en MDN y web.dev): te indica con una insignia clara si una función moderna ya funciona en Chrome, Edge, Firefox y Safari."
        ]
      },
      { type: "h2", text: "2. Por qué validar tu HTML aunque «se vea bien»" },
      {
        type: "p",
        text: "El navegador rara vez muestra un error visible cuando olvidas cerrar una etiqueta o anidas un bloque prohibido; simplemente intenta adivinar qué querías decir. Ese arreglo automático puede variar o romper lectores de pantalla sin que te des cuenta."
      },
      {
        type: "p",
        text: "El Validador oficial Nu HTML Checker (validator.w3.org/nu) revisa tu código contra las reglas reales del estándar y te avisa de errores de cierre, atributos obsoletos o ids duplicados."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Un id debe ser único en toda la página. Si lo repites en dos botones o formularios, un validador te lo señalará al instante."
      }
    ],
    summary: [
      "Consulta MDN para el uso práctico, Baseline para compatibilidad entre navegadores y WHATWG para el estándar exacto.",
      "Que una página «se vea bien» no garantiza que el HTML sea válido.",
      "El validador Nu HTML Checker detecta anidamientos inválidos, etiquetas obsoletas e ids duplicados."
    ],
    exercises: {
      topicId: "antes-de-empezar/documentacion-y-validacion",
      quiz: {
        title: "Documentación y validación",
        questions: [
          {
            prompt: "¿Qué significa que una etiqueta o atributo aparezca como «Baseline Widely available» en MDN?",
            options: [
              "Que solo funciona en Chrome experimental",
              "Que ya es estable y funciona de forma interoperable en los navegadores principales",
              "Que está obsoleto y debes borrarlo"
            ],
            correctIndex: 1,
            explanation: "Baseline resume la compatibilidad real entre los motores principales (Chromium, Gecko/Firefox y WebKit/Safari)."
          },
          {
            prompt: "¿Por qué conviene usar un validador si el navegador igual dibuja la página?",
            options: [
              "Porque el navegador repara errores en silencio y puede romper accesibilidad o scripts",
              "Porque sin validar no carga el favicon",
              "Porque el validador comprime las imágenes"
            ],
            correctIndex: 0,
            explanation: "Las reparaciones automáticas del parser varían según el contexto y generan árboles DOM inesperados."
          }
        ]
      },
      order: {
        title: "Investigar una etiqueta nueva",
        instruction: "Ordena los pasos recomendados antes de usar un elemento HTML muy reciente en producción.",
        items: [
          "Validar el documento final en Nu HTML Checker",
          "Comprobar en MDN qué contenido y atributos admite",
          "Revisar su estado Baseline o soporte en navegadores"
        ],
        correctOrder: [1, 2, 0],
        explanation: "Primero entiendes la etiqueta, luego verificas soporte real y finalmente validas tu marcado."
      },
      detective: {
        title: "El validador marca un error duplicado",
        symptom: "Al pasar este fragmento por el validador, falla la regla de unicidad de identificadores.",
        lines: [
          "<nav aria-label=\"Principal\">",
          "  <a id=\"enlace-inicio\" href=\"/\">Inicio</a>",
          "  <a id=\"enlace-inicio\" href=\"/temario\">Temario</a>",
          "</nav>"
        ],
        bugLineIndex: 2,
        hint: "Dos elementos distintos están usando exactamente el mismo identificador.",
        fixes: [
          "Cambiar el segundo id por uno único, como id=\"enlace-temario\", o quitar los id innecesarios",
          "Cambiar href=\"/temario\" por href=\"/\"",
          "Convertir <nav> en <div>"
        ],
        correctFixIndex: 0,
        explanation: "El atributo id identifica de forma única a un solo elemento en todo el documento."
      },
      lab: {
        title: "Corrige el enlace y los ids únicos",
        instruction: "Asegúrate de que existan dos enlaces <a> dentro de <nav>, cada uno con un id distinto (o sin duplicar) y texto descriptivo.",
        initialCode: `<nav>
  <a id="menu" href="/temario">Temario</a>
  <a id="menu" href="/glosario">Glosario</a>
</nav>`,
        rules: [
          { label: "Contiene un <nav>", type: "selector", selector: "nav" },
          { label: "Tiene al menos 2 enlaces <a>", type: "countAtLeast", selector: "nav a", min: 2 },
          { label: "El primer enlace conserva id=\"nav-temario\"", type: "attr", selector: "nav a", attr: "id", value: "nav-temario" },
          { label: "El segundo enlace tiene id=\"nav-glosario\"", type: "attr", selector: "nav a", attr: "id", value: "nav-glosario" }
        ],
        hints: [
          "Cambia id=\"menu\" del primer enlace a id=\"nav-temario\".",
          "Cambia id=\"menu\" del segundo enlace a id=\"nav-glosario\"."
        ],
        solution: `<nav>
  <a id="nav-temario" href="/temario">Temario</a>
  <a id="nav-glosario" href="/glosario">Glosario</a>
</nav>`,
        solutionNote: "Al tener identificadores distintos, los fragmentos #id y las referencias ARIA nunca colisionan."
      }
    }
  }
};
