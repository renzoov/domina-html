import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC1_LESSONS: Record<string, LessonContent> = {
  "anatomia-y-fundamentos/etiquetas-atributos-anidamiento": {
    lead: "Casi todo en HTML sigue tres piezas simples: etiquetas de apertura y cierre, atributos que ajustan su comportamiento y reglas claras de anidamiento.",
    visorHeading: "En el visor: elementos con cierre vs elementos vacíos",
    visorPresets: [
      {
        label: "Anidamiento correcto",
        note: "Observa cómo <input> y <hr> no llevan etiqueta de cierre.",
        code: `<article>
  <h2>Ficha técnica</h2>
  <p>Usa <strong>etiquetas bien anidadas</strong> siempre.</p>
  <hr>
  <label for="correo">Correo:</label>
  <input id="correo" type="email" placeholder="tu@correo.com">
</article>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Anatomía de un elemento HTML" },
      {
        type: "p",
        text: "Un elemento normal tiene tres partes: etiqueta de apertura (<p>), contenido y etiqueta de cierre (</p>). Los atributos viven siempre dentro de la etiqueta de apertura, en formato nombre=\"valor\"."
      },
      {
        type: "code",
        filename: "anatomia.html",
        text: `<a href="/temario" title="Ir al temario completo">Ver temario</a>`
      },
      { type: "h2", text: "2. Elementos vacíos (void elements)" },
      {
        type: "p",
        text: "Algunos elementos no envuelven texto ni otros hijos, así que jamás llevan etiqueta de cierre: <img>, <input>, <meta>, <link>, <br>, <hr> o <source>. En HTML5 no hace falta escribir la barra final estilo XHTML (<br />): basta <br>."
      },
      { type: "h2", text: "3. La regla de oro del anidamiento" },
      {
        type: "p",
        text: "La última etiqueta que abres debe ser la primera que cierras, como muñecas rusas o paréntesis matemáticos. Cruzar etiquetas (<p><strong>Texto</p></strong>) obliga al navegador a adivinar dónde termina cada una."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Los atributos booleanos como disabled, required, open o hidden no necesitan valor explícito: basta escribir <dialog open> o <input required>. Poner required=\"false\" no lo desactiva: solo cuenta si el atributo está presente o ausente."
      }
    ],
    summary: [
      "Un elemento habitual consta de apertura, contenido y cierre; los atributos van en la apertura.",
      "Los elementos vacíos (<img>, <input>, <hr>, <br>, <meta>, <link>) nunca tienen etiqueta de cierre.",
      "Anida respetando el orden: lo último que abres es lo primero que cierras.",
      "Un atributo booleano se activa por su presencia (open, required, hidden), no por escribir \"false\"."
    ],
    exercises: {
      topicId: "anatomia-y-fundamentos/etiquetas-atributos-anidamiento",
      quiz: {
        title: "Etiquetas y atributos",
        questions: [
          {
            prompt: "¿Cuál de estos es un elemento vacío (void element) que no lleva etiqueta de cierre?",
            options: ["<p>", "<input>", "<section>"],
            correctIndex: 1,
            explanation: "<input> no puede contener hijos, por lo que nunca lleva </input>."
          },
          {
            prompt: "¿Qué ocurre si escribes <dialog open=\"false\"> en HTML5?",
            options: [
              "El diálogo permanece cerrado",
              "El diálogo se abre igual porque open es un atributo booleano y su mera presencia equivale a verdadero",
              "Lanza un error de sintaxis que detiene la página"
            ],
            correctIndex: 1,
            explanation: "En atributos booleanos, si el atributo existe en la etiqueta, está activo; para desactivarlo debes quitarlo."
          }
        ]
      },
      order: {
        title: "Anidamiento sin cruces",
        instruction: "Ordena estas líneas para que el enlace quede correctamente anidado dentro del párrafo.",
        items: [
          "</a>.",
          "<p>",
          "  Consulta la <a href=\"/glosario\">referencia",
          "</p>"
        ],
        correctOrder: [1, 2, 0, 3],
        explanation: "<p> envuelve al texto y al enlace <a>; primero cierra </a> y después </p>."
      },
      detective: {
        title: "Etiquetas cruzadas",
        symptom: "El cierre de las etiquetas en línea está invertido respecto al orden de apertura.",
        lines: [
          "<article>",
          "  <h2>Novedades HTML5</h2>",
          "  <p>Descubre <strong><em>qué cambió</p></strong></em> hoy.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Revisa en qué orden se abrieron <p>, <strong> y <em>.",
        fixes: [
          "Cerrar en orden inverso: <p>Descubre <strong><em>qué cambió</em></strong> hoy.</p>",
          "Quitar <article>",
          "Cambiar <h2> por <h6>"
        ],
        correctFixIndex: 0,
        explanation: "Primero se cierra </em>, luego </strong> y al final </p>."
      },
      lab: {
        title: "Tarjeta bien anidada con atributo booleano",
        instruction: "Construye un <article> con un <h2>, un párrafo que contenga <strong> y un <details open> con su <summary>.",
        initialCode: `<article>
  <h2>Nota rápida</h2>
</article>`,
        rules: [
          { label: "Contiene <article> con <h2>", type: "selector", selector: "article h2" },
          { label: "Usa <strong> dentro de un <p>", type: "selector", selector: "article p strong" },
          { label: "Incluye <details open>", type: "selector", selector: "article details[open]" },
          { label: "Tiene un <summary> dentro de <details>", type: "selector", selector: "details > summary" }
        ],
        hints: [
          "Añade <p>Texto con <strong>énfasis</strong>.</p> dentro de <article>.",
          "Debajo agrega <details open><summary>Ver detalle</summary><p>Contenido abierto.</p></details>."
        ],
        solution: `<article>
  <h2>Nota rápida</h2>
  <p>Texto con <strong>énfasis</strong>.</p>
  <details open>
    <summary>Ver detalle</summary>
    <p>Contenido abierto por defecto.</p>
  </details>
</article>`,
        solutionNote: "Fíjate cómo open funciona sin necesidad de asignarle =\"true\"."
      }
    }
  },

  "anatomia-y-fundamentos/esqueleto-minimo-html5": {
    lead: "Detrás de cualquier web moderna —desde un blog personal hasta una aplicación compleja— existe exactamente el mismo esqueleto de cuatro piezas.",
    visorHeading: "En el visor: las cuatro columnas vertebrales del documento",
    visorPresets: [
      {
        label: "Esqueleto completo",
        note: "Fíjate qué nodos aparecen en el árbol: solo lo que vive dentro de <body>.",
        code: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Ejemplo base</title>
</head>
<body>
  <header>
    <h1>Encabezado visible</h1>
  </header>
  <main>
    <p>Cuerpo del documento.</p>
  </main>
</body>
</html>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. <!DOCTYPE html>: adiós modo peculiar" },
      {
        type: "p",
        text: "La primera línea del archivo no es una etiqueta HTML sino un interruptor histórico. Le dice al navegador: «interpreta esta página siguiendo el estándar moderno (standards mode)». Si la omites, muchos navegadores entran en quirks mode, imitando fallos de diseño de los años noventa."
      },
      { type: "h2", text: "2. <html lang=\"es\">: el elemento raíz" },
      {
        type: "p",
        text: "Envuelve absolutamente todo el documento y solo admite dos hijos directos: <head> y <body>. Añadir lang=\"es\" (o es-MX, es-ES, en, etc.) es clave para accesibilidad, correctores ortográficos, traducción automática y separación silábica."
      },
      { type: "h2", text: "3. <head>: la ficha técnica invisible" },
      {
        type: "p",
        text: "Contiene información sobre el documento, nunca párrafos ni botones visibles: codificación (<meta charset=\"utf-8\">), configuración móvil (viewport), título de pestaña (<title>), descripción SEO y enlaces a hojas de estilo o íconos."
      },
      { type: "h2", text: "4. <body>: todo lo que el usuario ve y usa" },
      {
        type: "p",
        text: "Solo existe un <body> por documento. Dentro de él estructurarás encabezados, navegación, contenido principal, formularios y pies de página."
      }
    ],
    summary: [
      "<!DOCTYPE html> va siempre en la primera línea para evitar el quirks mode.",
      "<html> es la raíz del documento y debe declarar su idioma con lang.",
      "<head> guarda metadatos y recursos; <body> alberga todo el contenido visible."
    ],
    exercises: {
      topicId: "anatomia-y-fundamentos/esqueleto-minimo-html5",
      quiz: {
        title: "Las 4 piezas del esqueleto",
        questions: [
          {
            prompt: "¿Qué ocurre si omites <!DOCTYPE html> al principio del archivo?",
            options: [
              "La página no carga ninguna imagen",
              "El navegador puede activar el quirks mode con reglas heredadas antiguas",
              "Se borra el contenido de <head>"
            ],
            correctIndex: 1,
            explanation: "Sin doctype, los navegadores activan compatibilidad retroactiva con comportamientos antiguos."
          },
          {
            prompt: "¿Cuántos hijos directos válidos debe tener <html>?",
            options: [
              "Uno: solo <body>",
              "Dos: <head> seguido de <body>",
              "Tantos <section> como tenga la página"
            ],
            correctIndex: 1,
            explanation: "El estándar define que <html> contiene primero <head> y luego <body>."
          }
        ]
      },
      order: {
        title: "Reconstruye el esqueleto",
        instruction: "Ordena las etiquetas principales de inicio a fin.",
        items: [
          "<body><main><h1>Hola</h1></main></body>",
          "<html lang=\"es\">",
          "</html>",
          "<!DOCTYPE html>",
          "<head><meta charset=\"utf-8\"><title>Web</title></head>"
        ],
        correctOrder: [3, 1, 4, 0, 2],
        explanation: "Doctype -> apertura html -> head -> body -> cierre html."
      },
      detective: {
        title: "Documento sin idioma ni doctype claro",
        symptom: "Un lector de pantalla en inglés está leyendo un texto en español con pronunciación incorrecta.",
        lines: [
          "<!DOCTYPE html>",
          "<html>",
          "  <head><meta charset=\"utf-8\"><title>Recetas</title></head>",
          "  <body><h1>Pan casero</h1></body>",
          "</html>"
        ],
        bugLineIndex: 1,
        hint: "Falta declarar el idioma del documento en la etiqueta raíz.",
        fixes: [
          "Añadir lang=\"es\" en la etiqueta de apertura: <html lang=\"es\">",
          "Poner lang=\"es\" dentro de <title>",
          "Mover <head> debajo de <body>"
        ],
        correctFixIndex: 0,
        explanation: "El atributo lang en <html> informa del idioma principal de todo el documento."
      },
      lab: {
        title: "Crea el esqueleto completo en español",
        instruction: "Escribe un documento completo con <!DOCTYPE html>, <html lang=\"es\">, <head> con <meta charset=\"utf-8\"> y <title>, y un <body> con <main>.",
        initialCode: `<html lang="en">
<head>
</head>
<body>
  <p>Contenido</p>
</body>
</html>`,
        rules: [
          { label: "Incluye <!DOCTYPE html>", type: "doctype" },
          { label: "<html> declara lang=\"es\"", type: "attr", selector: "html", attr: "lang", value: "es" },
          { label: "Incluye <meta charset=\"utf-8\">", type: "attr", selector: "head meta", attr: "charset", value: "utf-8" },
          { label: "Incluye <title> en <head> y <main> en <body>", type: "selector", selector: "body main" }
        ],
        hints: [
          "Añade <!DOCTYPE html> en la primera línea y cambia lang=\"en\" a lang=\"es\".",
          "Dentro de <head> coloca <meta charset=\"utf-8\"> y <title>Mi web</title>.",
          "Envuelve el contenido de <body> dentro de <main>...</main>."
        ],
        solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Mi web en español</title>
</head>
<body>
  <main>
    <h1>Bienvenido</h1>
    <p>Contenido principal.</p>
  </main>
</body>
</html>`,
        solutionNote: "Con esto tienes la plantilla base lista para cualquier página real."
      }
    }
  },

  "anatomia-y-fundamentos/atributos-globales-esenciales": {
    lead: "No todos los atributos pertenecen a una etiqueta concreta. Los atributos globales funcionan en cualquier elemento HTML y son la base para enlazar, identificar, traducir, ocultar o conectar datos.",
    visorHeading: "En el visor: atributos globales en acción",
    visorPresets: [
      {
        label: "id, lang, dir y hidden",
        note: "Observa cómo hidden oculta un elemento de la vista previa y data-* guarda metadatos limpios.",
        code: `<article id="nota-1" data-categoria="fundamentos">
  <h2>Cita bilingüe</h2>
  <p>En inglés se llama <span lang="en">markup</span>.</p>
  <p dir="rtl" lang="ar">مرحبا بالويب</p>
  <p hidden>Este borrador aún no se muestra.</p>
</article>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. id y class: identificar frente a agrupar" },
      {
        type: "p",
        text: "id da un nombre único a un solo elemento de la página: sirve para enlazar directamente a esa sección (#contacto), asociar un <label for=\"...\"> o vincular botones con popovertarget o commandfor. class, en cambio, puede repetirse en tantos elementos como quieras para aplicar estilos o agrupar piezas afines."
      },
      { type: "h2", text: "2. lang y dir: idiomas y dirección de escritura" },
      {
        type: "p",
        text: "Aunque <html> ya tenga lang=\"es\", puedes poner lang=\"en\" en un <span> o <i> puntual si introduces una palabra extranjera. Con dir=\"ltr\", \"rtl\" o \"auto\" controlas la dirección de lectura (por ejemplo árabe o hebreo, o texto introducido por el usuario con dir=\"auto\")."
      },
      { type: "h2", text: "3. title, hidden y data-*" },
      {
        type: "ul",
        items: [
          "title: muestra un texto auxiliar al pasar el ratón, pero no confíes en él para información vital porque en móvil y teclado casi no se ve.",
          "hidden: oculta un elemento por completo (también para lectores de pantalla). En HTML moderno existe además hidden=\"until-found\" para que Ctrl+F pueda revelarlo.",
          "data-*: te permite inventar atributos propios seguros para guardar datos que luego leerá JavaScript (por ejemplo data-tema=\"oscuro\" o data-orden=\"2\")."
        ]
      },
      { type: "h2", text: "4. translate y accesskey: dos globales con matices" },
      {
        type: "ul",
        items: [
          "translate=\"no\" pide a los traductores automáticos (como el del navegador) que no traduzcan ese fragmento. Úsalo en nombres de marca, código, comandos o nombres propios que deben quedarse tal cual: <span translate=\"no\">Rueda Libre</span>.",
          "accesskey define un atajo de teclado para un elemento, pero cada navegador y sistema lo activa con una combinación distinta y suele chocar con los atajos de los lectores de pantalla. Hoy se desaconseja: es mejor un orden de foco lógico y enlaces para saltar al contenido."
        ]
      },
      {
        type: "code",
        filename: "translate.html",
        text: `<p>Instala el paquete con <code translate="no">npm install astro</code>.</p>
<p>Bienvenido a <span translate="no">Rueda Libre</span>, tu taller de barrio.</p>`
      }
    ],
    summary: [
      "id es único en todo el documento; class se puede reutilizar en múltiples elementos.",
      "lang y dir pueden aplicarse a elementos concretos cuando cambia el idioma o sentido del texto.",
      "hidden oculta un elemento de la vista y de la accesibilidad; data-* almacena datos personalizados válidos.",
      "translate=\"no\" protege marcas y código de la traducción automática; accesskey se desaconseja."
    ],
    exercises: {
      topicId: "anatomia-y-fundamentos/atributos-globales-esenciales",
      quiz: {
        title: "Atributos globales",
        questions: [
          {
            prompt: "¿Cuál es la diferencia clave entre id y class?",
            options: [
              "id solo puede aparecer una vez por página; class puede repetirse en muchos elementos",
              "class solo funciona en <div>",
              "id solo se usa en formularios"
            ],
            correctIndex: 0,
            explanation: "Un id identifica de forma única a un nodo concreto del DOM."
          },
          {
            prompt: "¿Qué prefijo garantiza que un atributo personalizado sea válido en HTML5?",
            options: ["custom-", "data-", "x-"],
            correctIndex: 1,
            explanation: "Cualquier atributo que empiece por data- seguido de al menos un carácter en minúscula es estándar."
          },
          {
            prompt: "¿Para qué sirve translate=\"no\"?",
            options: [
              "Para que el navegador no muestre ese texto",
              "Para que los traductores automáticos no traduzcan ese fragmento, como un nombre de marca o un comando",
              "Para cambiar el idioma de toda la página"
            ],
            correctIndex: 1,
            explanation: "translate es un atributo global que marca contenido que debe conservarse tal cual al traducir la página."
          }
        ]
      },
      order: {
        title: "Anatomía de una etiqueta con atributos globales",
        instruction: "Ordena los fragmentos para formar un artículo válido en inglés dentro de una página en español.",
        items: [
          "  <p>Text inside the card.</p>",
          "</article>",
          "<article id=\"resumen-en\" lang=\"en\" data-nivel=\"basico\">"
        ],
        correctOrder: [2, 0, 1],
        explanation: "Los atributos globales se escriben dentro de la etiqueta de apertura."
      },
      detective: {
        title: "Atributo personalizado inválido",
        symptom: "El validador rechaza el atributo personalizado de esta tarjeta porque no sigue el estándar HTML5.",
        lines: [
          "<section>",
          "  <article id=\"curso-1\" categoria=\"html\">",
          "    <h2>Semántica</h2>",
          "  </article>",
          "</section>"
        ],
        bugLineIndex: 1,
        hint: "Inventar nombres sueltos de atributos rompe la validación; falta un prefijo estándar.",
        fixes: [
          "Cambiar categoria=\"html\" por data-categoria=\"html\"",
          "Cambiar <article> por <div>",
          "Quitar el id"
        ],
        correctFixIndex: 0,
        explanation: "Los atributos propios deben empezar siempre por data-."
      },
      lab: {
        title: "Etiqueta multilingüe con datos personalizados",
        instruction: "Crea un <article> con id=\"ficha\", atributo data-estado=\"activo\", un <p> con una palabra en <span lang=\"en\"> y otro <p hidden>.",
        initialCode: `<article>
  <p>En diseño web hablamos de layout.</p>
  <p>Borrador oculto.</p>
</article>`,
        rules: [
          { label: "El <article> tiene id=\"ficha\"", type: "attr", selector: "article", attr: "id", value: "ficha" },
          { label: "Tiene data-estado=\"activo\"", type: "attr", selector: "article", attr: "data-estado", value: "activo" },
          { label: "Marca la palabra extranjera con <span lang=\"en\">", type: "attr", selector: "article span", attr: "lang", value: "en" },
          { label: "Incluye un segundo <p hidden>", type: "selector", selector: "article p[hidden]" }
        ],
        hints: [
          "Añade id=\"ficha\" data-estado=\"activo\" en <article>.",
          "Envuelve layout en <span lang=\"en\">layout</span> y añade hidden al segundo <p>."
        ],
        solution: `<article id="ficha" data-estado="activo">
  <p>En diseño web hablamos de <span lang="en">layout</span>.</p>
  <p hidden>Borrador oculto.</p>
</article>`,
        solutionNote: "Usar lang puntual evita que un lector de pantalla en español pronuncie mal palabras de otro idioma."
      }
    }
  },

  "anatomia-y-fundamentos/espacios-comentarios-entidades": {
    lead: "Si dejas cinco espacios seguidos o diez saltos de línea entre dos palabras en HTML, el navegador los reduce a un solo espacio. Y si quieres escribir el símbolo < en pantalla, necesitas conocer las entidades.",
    blocks: [
      { type: "h2", text: "1. El colapso de espacios en blanco" },
      {
        type: "p",
        text: "El navegador trata múltiples espacios, tabulaciones y saltos de línea dentro del texto como un único espacio en blanco. Esto es buenísimo porque te permite indentar y ordenar tu código HTML para leerlo cómodo sin que aparezcan huecos raros en pantalla."
      },
      { type: "h2", text: "2. Comentarios en HTML" },
      {
        type: "p",
        text: "Todo lo que escribas entre <!-- y --> es ignorado por el navegador al dibujar la página. Sirve para dejar notas sobre la estructura, pero recuerda que cualquiera puede verlo en «Ver código fuente»: nunca guardes contraseñas ni datos privados en comentarios."
      },
      { type: "h2", text: "3. Entidades HTML para caracteres reservados" },
      {
        type: "p",
        text: "Como los signos < y > abren y cierran etiquetas, si quieres mostrar literalmente la palabra <h1> en un tutorial debes escribir sus entidades:"
      },
      {
        type: "ul",
        items: [
          "&lt; dibuja el signo menor que (<).",
          "&gt; dibuja el signo mayor que (>).",
          "&amp; dibuja el ampersand (&).",
          "&nbsp; inserta un espacio duro que impide que dos palabras se separen al final de una línea (por ejemplo «100 km»)."
        ]
      }
    ],
    summary: [
      "HTML colapsa espacios y saltos de línea consecutivos en un solo espacio.",
      "Los comentarios <!-- ... --> se ven en el código fuente, así que nunca incluyas secretos en ellos.",
      "Usa &lt;, &gt; y &amp; cuando quieras mostrar símbolos reservados como texto literal."
    ],
    exercises: {
      topicId: "anatomia-y-fundamentos/espacios-comentarios-entidades",
      quiz: {
        title: "Espacios, comentarios y entidades",
        questions: [
          {
            prompt: "¿Qué entidad HTML necesitas para mostrar literalmente el carácter < en un párrafo?",
            options: ["&amp;", "&lt;", "&gt;"],
            correctIndex: 1,
            explanation: "&lt; viene de less than (<) y evita que el navegador crea que estás abriendo una etiqueta."
          },
          {
            prompt: "¿Los comentarios <!-- nota --> llegan al usuario final?",
            options: [
              "Sí, aparecen en el código fuente descargado aunque no se pinten en la pantalla",
              "No, el navegador los elimina del archivo en el servidor",
              "Solo se descargan en modo incógnito"
            ],
            correctIndex: 0,
            explanation: "Los comentarios HTML forman parte del archivo enviado al navegador."
          }
        ]
      },
      order: {
        title: "Cómo se escribe un comentario válido",
        instruction: "Ordena las partes de un comentario HTML correcto.",
        items: [
          "Fin de la cabecera principal",
          "-->",
          "<!--"
        ],
        correctOrder: [2, 0, 1],
        explanation: "Empieza con <!-- y termina con --> (sin dobles guiones sueltos en medio)."
      },
      detective: {
        title: "La etiqueta desaparece del texto",
        symptom: "Queríamos explicar la etiqueta <main> dentro de un párrafo, pero el navegador la interpretó como etiqueta real en vez de mostrarla escrita.",
        lines: [
          "<article>",
          "  <h2>Ejemplo</h2>",
          "  <p>En HTML usamos <main> para el contenido central.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "El navegador vio <main> sin escapar y abrió un elemento landmark real.",
        fixes: [
          "Escribir &lt;main&gt; dentro del párrafo",
          "Cambiar <p> por <div>",
          "Quitar </article>"
        ],
        correctFixIndex: 0,
        explanation: "Escapar con &lt; y &gt; permite mostrar etiquetas como texto literal."
      },
      lab: {
        title: "Muestra código HTML literal en un párrafo",
        instruction: "Dentro de <p>, escribe un texto que mencione literalmente <code>&lt;dialog&gt;</code> usando entidades (es decir, que en la vista previa se lea «<dialog>» y no exista ningún elemento <dialog> real en el DOM).",
        initialCode: `<section>
  <p>La etiqueta <dialog> crea una ventana modal.</p>
</section>`,
        rules: [
          { label: "No crea un elemento <dialog> real en el DOM", type: "forbidSelector", selector: "dialog" },
          { label: "Contiene <code> dentro de <p>", type: "selector", selector: "p code" },
          { label: "El texto visible menciona <dialog>", type: "text", selector: "p code", expectedText: "<dialog>" }
        ],
        hints: [
          "Envuelve el nombre de la etiqueta en <code>...</code>.",
          "Sustituye <dialog> por &lt;dialog&gt; dentro de <code>."
        ],
        solution: `<section>
  <p>La etiqueta <code>&lt;dialog&gt;</code> crea una ventana modal.</p>
</section>`,
        solutionNote: "Al escapar con &lt; y &gt;, DOMParser interpreta el texto literal «<dialog>» sin crear un nodo dialog."
      }
    }
  },

  "anatomia-y-fundamentos/el-arbol-dom": {
    lead: "Aunque tú escribes HTML como texto línea tras línea, el navegador nunca trabaja sobre texto: lo convierte en un árbol vivo llamado DOM (Document Object Model).",
    visorHeading: "En el visor: padres, hijos y hermanos en tiempo real",
    visorPresets: [
      {
        label: "Jerarquía de nodos",
        note: "Observa los niveles de sangría en el árbol: <h2> y <p> son hermanos dentro de <section>.",
        code: `<main>
  <section>
    <h2>Capítulo 1</h2>
    <p>Primer párrafo.</p>
    <p>Segundo párrafo.</p>
  </section>
  <aside>
    <p>Nota lateral.</p>
  </aside>
</main>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. De archivo plano a árbol genealógico" },
      {
        type: "p",
        text: "Cuando el navegador descarga tu archivo .html, lo recorre de arriba hacia abajo con su parser y arma una estructura de cajas conectadas como un árbol genealógico:"
      },
      {
        type: "ul",
        items: [
          "Nodo padre (parent): el elemento que contiene directamente a otro. Por ejemplo, <main> es padre de <section> y <aside>.",
          "Nodo hijo (child): el elemento contenido directamente dentro de otro.",
          "Nodos hermanos (siblings): elementos que comparten exactamente el mismo padre (en el ejemplo, <section> y <aside> son hermanos).",
          "Descendientes y ancestros: relación indirecta a cualquier profundidad (<h2> es descendiente de <main>)."
        ]
      },
      { type: "h2", text: "2. Por qué importa pensar en árbol" },
      {
        type: "p",
        text: "Entender el DOM te ahorra dolores de cabeza más adelante: tanto los selectores de CSS como las consultas de JavaScript y los lectores de pantalla recorren exactamente este árbol de padres, hijos y hermanos, no tus líneas de texto."
      }
    ],
    summary: [
      "El DOM es el árbol de objetos en memoria que el navegador construye a partir de tu HTML.",
      "Cada elemento es un nodo con relaciones claras de padre, hijo, hermano y descendiente.",
      "CSS, JavaScript y la accesibilidad operan sobre el árbol DOM."
    ],
    exercises: {
      topicId: "anatomia-y-fundamentos/el-arbol-dom",
      quiz: {
        title: "Relaciones en el árbol DOM",
        questions: [
          {
            prompt: "En <article><h2>Título</h2><p>Texto</p></article>, ¿qué relación tienen <h2> y <p>?",
            options: [
              "Son padre e hijo",
              "Son nodos hermanos (siblings)",
              "No pertenecen al mismo árbol"
            ],
            correctIndex: 1,
            explanation: "Ambos están al mismo nivel y comparten el mismo padre: <article>."
          },
          {
            prompt: "¿Cuál es el nodo raíz de los elementos del documento HTML?",
            options: ["<body>", "<html>", "<main>"],
            correctIndex: 1,
            explanation: "<html> es el elemento raíz que contiene a <head> y <body>."
          }
        ]
      },
      order: {
        title: "De ancestro a descendiente",
        instruction: "Ordena estos nodos desde el más externo hasta el más profundo.",
        items: [
          "<strong>importante</strong>",
          "<main>",
          "<p>",
          "<article>"
        ],
        correctOrder: [1, 3, 2, 0],
        explanation: "<main> contiene a <article>, que contiene a <p>, que contiene a <strong>."
      },
      detective: {
        title: "Hijo fuera de lugar",
        symptom: "En este menú, uno de los elementos debía ser hijo de <ul>, pero quedó como hermano externo.",
        lines: [
          "<nav>",
          "  <ul>",
          "    <li><a href=\"/\">Inicio</a></li>",
          "  </ul>",
          "  <li><a href=\"/temario\">Temario</a></li>",
          "</nav>"
        ],
        bugLineIndex: 4,
        hint: "Un <li> debe vivir siempre dentro de <ul>, <ol> o <menu>.",
        fixes: [
          "Mover <li><a href=\"/temario\">Temario</a></li> dentro del <ul> antes de </ul>",
          "Cambiar <nav> por <section>",
          "Eliminar el primer <li>"
        ],
        correctFixIndex: 0,
        explanation: "Ambos <li> deben ser hijos directos de <ul>."
      },
      lab: {
        title: "Construye un árbol de 3 niveles exactos",
        instruction: "Crea un <main> que tenga dos hermanos: <article> (con un <h2> y un <p>) y <aside> (con un <p>).",
        initialCode: `<main>
  
</main>`,
        rules: [
          { label: "Tiene <article> hijo directo de <main>", type: "selector", selector: "main > article" },
          { label: "<article> contiene <h2> y <p>", type: "selector", selector: "main > article > h2 + p" },
          { label: "Tiene <aside> hermano de <article>", type: "selector", selector: "main > article + aside" },
          { label: "<aside> contiene un <p>", type: "selector", selector: "main > aside > p" }
        ],
        hints: [
          "Dentro de <main>, escribe primero <article><h2>...</h2><p>...</p></article>.",
          "Justo después de cerrar </article>, añade <aside><p>...</p></aside>."
        ],
        solution: `<main>
  <article>
    <h2>Noticia del día</h2>
    <p>Resumen principal.</p>
  </article>
  <aside>
    <p>Dato complementario.</p>
  </aside>
</main>`,
        solutionNote: "En el árbol DOM puedes ver a <article> y <aside> al mismo nivel como hijos hermanos de <main>."
      }
    }
  },

  "anatomia-y-fundamentos/reto-de-marcado": {
    lead: "Hora de unir todo lo aprendido en la Sección 1: esqueleto HTML5, anidamiento limpio, atributos globales, entidades y jerarquía DOM.",
    blocks: [
      { type: "h2", text: "Tu misión de cierre de sección" },
      {
        type: "p",
        text: "En los cuatro retos siguientes no solo recordarás teoría: tendrás que cazar varios errores juntos de marcado real y construir desde cero una ficha completa válida y bien estructurada."
      },
      {
        type: "callout",
        kind: "tip",
        text: "Tómate tu tiempo en el Laboratorio final: revisa cada requisito del panel derecho mientras escribes."
      }
    ],
    summary: [
      "Todo documento empieza con <!DOCTYPE html> y <html lang=\"...\">.",
      "Respeta el anidamiento y recuerda qué elementos son vacíos.",
      "Usa id único, data-* para datos propios y entidades para símbolos reservados."
    ],
    exercises: {
      topicId: "anatomia-y-fundamentos/reto-de-marcado",
      quiz: {
        title: "Repaso integral de Sección 1",
        questions: [
          {
            prompt: "¿Cuál de estas líneas es completamente válida en HTML5?",
            options: [
              "<p data-orden=\"1\">Texto con <strong>cierre</p></strong>",
              "<input id=\"nombre\" type=\"text\" required>",
              "<hr></hr>"
            ],
            correctIndex: 1,
            explanation: "<input> es void element y required es un atributo booleano válido."
          },
          {
            prompt: "¿Qué par de etiquetas son hijos directos válidos de <html>?",
            options: ["<header> y <main>", "<head> y <body>", "<title> y <section>"],
            correctIndex: 1,
            explanation: "<html> contiene únicamente <head> y <body>."
          }
        ]
      },
      order: {
        title: "Arma un archivo completo de punta a punta",
        instruction: "Ordena las piezas desde el doctype hasta el cierre final.",
        items: [
          "  <body><main id=\"inicio\"><h1>Listo</h1></main></body>",
          "<!DOCTYPE html>",
          "  <head><meta charset=\"utf-8\"><title>Reto</title></head>",
          "</html>",
          "<html lang=\"es\">"
        ],
        correctOrder: [1, 4, 2, 0, 3],
        explanation: "Doctype, apertura html, head, body y cierre html."
      },
      detective: {
        title: "Auditoría de ficha rota",
        symptom: "Este fragmento mezcla un atributo booleano mal usado y texto literal que debía escaparse.",
        lines: [
          "<section id=\"aviso\" data-tipo=\"alerta\">",
          "  <h2>Uso de etiquetas</h2>",
          "  <p>Escribe <em>&lt;section&gt;</em> para agrupar temas.</p>",
          "  <details open=\"false\"><summary>Ver nota</summary></details>",
          "</section>"
        ],
        bugLineIndex: 3,
        hint: "Poner =\"false\" en un atributo booleano no lo cierra.",
        fixes: [
          "Quitar el atributo open de <details> para que empiece cerrado: <details><summary>Ver nota</summary></details>",
          "Cambiar &lt;section&gt; por <section>",
          "Cambiar data-tipo por tipo"
        ],
        correctFixIndex: 0,
        explanation: "Los atributos booleanos se desactivan quitando el atributo, nunca con =\"false\"."
      },
      lab: {
        title: "Reto integrador: ficha técnica válida",
        instruction: "Construye un documento completo con <!DOCTYPE html>, <html lang=\"es\">, <head> con <title>, y dentro de <body> un <main> con <article id=\"ficha-1\" data-tema=\"html\">, un <h1> y un párrafo que muestre literalmente <code>&lt;main&gt;</code>.",
        initialCode: `<html lang="es">
<head>
  <meta charset="utf-8">
</head>
<body>
  <main>
    <article>
      <h1>Anatomía HTML</h1>
    </article>
  </main>
</body>
</html>`,
        rules: [
          { label: "Incluye <!DOCTYPE html>", type: "doctype" },
          { label: "Tiene <title> dentro de <head>", type: "selector", selector: "head title" },
          { label: "<article> tiene id=\"ficha-1\" y data-tema=\"html\"", type: "attr", selector: "article", attr: "data-tema", value: "html" },
          { label: "Muestra <main> en texto literal dentro de <code>", type: "text", selector: "article p code", expectedText: "<main>" }
        ],
        hints: [
          "Agrega <!DOCTYPE html> al principio y <title>Reto 1</title> en <head>.",
          "Pon id=\"ficha-1\" data-tema=\"html\" en <article>.",
          "Dentro de <article> agrega <p>La raíz visible vive en <code>&lt;main&gt;</code>.</p>."
        ],
        solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Reto 1</title>
</head>
<body>
  <main>
    <article id="ficha-1" data-tema="html">
      <h1>Anatomía HTML</h1>
      <p>La raíz visible vive en <code>&lt;main&gt;</code>.</p>
    </article>
  </main>
</body>
</html>`,
        solutionNote: "¡Sección 1 superada! Ya dominas la anatomía completa de un documento HTML5 válido."
      }
    }
  }
};
