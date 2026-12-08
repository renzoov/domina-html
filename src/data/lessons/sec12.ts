import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC12_LESSONS: Record<string, LessonContent> = {
  "estandares-legado-y-futuro/tolerancia-del-parser-vs-validez": {
    lead: "HTML casi nunca detiene la pantalla con un error de sintaxis: el navegador repara tu código roto en silencio, pero esa amabilidad esconde trampas en CSS, JavaScript y accesibilidad.",
    blocks: [
      { type: "h2", text: "1. Por qué el navegador «perdona» casi todo en HTML" },
      {
        type: "p",
        text: "En lenguajes estrictos como XML o JavaScript, una etiqueta sin cerrar o un paréntesis olvidado detiene la ejecución. En cambio, la especificación HTML5 (WHATWG) definió reglas exactas de recuperación de errores para que los sitios antiguos no dejaran de verse y todos los navegadores construyeran el mismo árbol DOM ante código defectuoso."
      },
      { type: "h2", text: "2. Que se vea bien no significa que sea válido" },
      {
        type: "p",
        text: "Cuando anidas elementos prohibidos (como un <button> dentro de un <a>, o un <div> directo dentro de <ul>) o cruzas etiquetas (<b><i>texto</b></i>), el parser mueve nodos de sitio o crea etiquetas vacías por detrás. Las consecuencias aparecen cuando menos lo esperas:"
      },
      {
        type: "ul",
        items: [
          "Selectores CSS y consultas JavaScript (querySelector) que fallan porque el elemento acabó fuera del padre que pensabas.",
          "Lectores de pantalla desorientados ante controles interactivos anidados o listas mal construidas.",
          "Diferencias graves al editar o clonar fragmentos con JavaScript sobre un DOM reparado de forma imprevisible."
        ]
      },
      {
        type: "code",
        filename: "reparacion-silenciosa.html",
        text: `<!-- ❌ El parser cierra <p> al ver <section> y convierte </p> en un párrafo vacío -->
<p>Introducción
  <section><h2>Tema</h2></section>
</p>

<!-- ✅ Marcado válido: cada bloque ocupa su lugar real -->
<p>Introducción</p>
<section>
  <h2>Tema</h2>
</section>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Compara siempre «Ver código fuente» con el panel Elements de DevTools y pasa tus páginas por el validador W3C (validator.w3.org) para descubrir reparaciones silenciosas."
      }
    ],
    summary: [
      "El parser HTML5 estandarizó cómo reparar errores para no romper la web histórica.",
      "Confiar en que «en pantalla se ve bien» oculta árboles DOM rotos, bugs de CSS/JS y fallos de accesibilidad.",
      "Valida tu marcado y evita anidar elementos interactivos o hijos inválidos en listas."
    ],
    exercises: {
      topicId: "estandares-legado-y-futuro/tolerancia-del-parser-vs-validez",
      quiz: {
        title: "Tolerancia del parser vs código válido",
        questions: [
          {
            prompt: "¿Por qué HTML5 especificó reglas exactas de recuperación ante etiquetas mal cerradas?",
            options: [
              "Para que todos los navegadores construyan el mismo DOM ante errores sin romper páginas antiguas",
              "Porque en HTML está prohibido cerrar etiquetas",
              "Para convertir automáticamente HTML en JSON"
            ],
            correctIndex: 0,
            explanation: "Antes de HTML5 cada navegador reparaba errores a su manera; WHATWG estandarizó el algoritmo."
          },
          {
            prompt: "¿Qué problema real provoca anidar <button> dentro de <a href=\"...\">?",
            options: [
              "El navegador borra toda la hoja de estilos",
              "Rompe la validez, confunde al foco por teclado y desorienta a los lectores de pantalla",
              "Impide usar atributos class"
            ],
            correctIndex: 1,
            explanation: "HTML prohíbe anidar contenido interactivo dentro de otro elemento interactivo."
          }
        ]
      },
      order: {
        title: "Cuando el parser repara un error",
        instruction: "Ordena qué ocurre desde que escribes un bloque inválido hasta que aparece el fallo en tu web.",
        items: [
          "Un selector CSS o lector de pantalla falla porque la estructura cambió",
          "Escribes <div> dentro de <p> o cruzas etiquetas de cierre",
          "En pantalla parece verse aceptable y no ves alertas",
          "El parser HTML cierra <p> antes de tiempo y reorganiza el DOM"
        ],
        correctOrder: [1, 3, 2, 0],
        explanation: "El parser corrige el árbol en silencio, el diseño puede disimularlo y el problema estalla en selectores o accesibilidad."
      },
      detective: {
        title: "Doble interacción ilegal",
        symptom: "El validador HTML y la auditoría de accesibilidad marcan un anidamiento interactivo prohibido en la navegación.",
        lines: [
          "<nav aria-label=\"Principal\">",
          "  <ul>",
          "    <li><a href=\"/curso\"><button type=\"button\">Empezar curso</button></a></li>",
          "  </ul>",
          "</nav>"
        ],
        bugLineIndex: 2,
        hint: "Hay un elemento interactivo (<button>) metido dentro de otro elemento interactivo (<a>).",
        fixes: [
          "Dejar solo <a href=\"/curso\" class=\"boton\">Empezar curso</a> sin <button> dentro",
          "Cambiar <ul> por <div>",
          "Quitar aria-label de <nav>"
        ],
        correctFixIndex: 0,
        explanation: "Si navega a una URL, debe ser únicamente un <a> (estilado con CSS si quieres aspecto de botón)."
      },
      lab: {
        title: "Repara un árbol DOM mal anidado",
        instruction: "Corrige el marcado inválido: saca la nota fuera de <ul> (o conviértela en <li> válido), separa <a> y <button> sin anidarlos, y mantén <section> con <h2> y <p>.",
        initialCode: `<main>
  <ul>
    <li>HTML semántico</li>
    <div class="nota">Repaso</div>
  </ul>
  <section>
    <h2>Resumen</h2>
    <p>Corrige los anidamientos.</p>
  </section>
  <a href="/empezar"><button type="button">Empezar</button></a>
</main>`,
        rules: [
          { label: "Todos los hijos directos de <ul> son <li>", type: "forbidSelector", selector: "ul > :not(li)" },
          { label: "No anida <a> y <button> uno dentro del otro", type: "forbidSelector", selector: "a button, button a" },
          { label: "<section> contiene <h2> seguido de <p>", type: "selector", selector: "main > section > h2 + p" },
          { label: "Mantiene un enlace <a> con href dentro de <main>", type: "selector", selector: "main a[href]" }
        ],
        hints: [
          "Convierte <div class=\"nota\">Repaso</div> en <li>Repaso</li> o sácalo fuera de <ul>.",
          "Elimina el <button> de dentro de <a href=\"/empezar\">Empezar</a>."
        ],
        solution: `<main>
  <ul>
    <li>HTML semántico</li>
    <li>Repaso</li>
  </ul>
  <section>
    <h2>Resumen</h2>
    <p>Corrige los anidamientos.</p>
  </section>
  <a href="/empezar" class="boton">Empezar</a>
</main>`,
        solutionNote: "Ahora el árbol DOM coincide exactamente con lo que escribiste y supera cualquier validador."
      }
    }
  },

  "estandares-legado-y-futuro/museo-html-obsoleto": {
    lead: "Los navegadores aún entienden reliquias de los años noventa por compatibilidad histórica, pero usar etiquetas obsoletas rompe la accesibilidad, el móvil y la separación de capas.",
    blocks: [
      { type: "h2", text: "1. Por qué quedaron obsoletas estas etiquetas" },
      {
        type: "p",
        text: "En los primeros años de la web no existía CSS maduro, así que HTML cargó con tareas visuales como centrar texto, elegir colores o mover letreros. Cuando CSS asumió la presentación y se priorizó la accesibilidad en múltiples pantallas, el estándar declaró obsoletas esas piezas."
      },
      { type: "h2", text: "2. Piezas de museo y su reemplazo actual" },
      {
        type: "ul",
        items: [
          "<center> y <font color=\"...\" size=\"...\">: mezclaban diseño dentro del HTML y obligaban a editar cientos de líneas para cambiar un color. Hoy se usa HTML semántico (<h1>, <p>) junto a CSS (text-align, color, font-size).",
          "<marquee> y <blink>: texto desplazándose o parpadeando sin control, un problema serio de legibilidad y accesibilidad (mareos y distracción). Hoy se sustituye por texto claro o animaciones CSS que respeten prefers-reduced-motion.",
          "<frameset> y <frame>: dividían la ventana en marcos rígidos incompatibles con pantallas pequeñas y URLs compartibles. Hoy se maqueta con CSS Grid/Flexbox y solo se usa <iframe> para embebidos aislados.",
          "Atributos presentacionales (bgcolor, align, border) y manifest=\"...\" (AppCache): eliminados en favor de CSS y Service Workers."
        ]
      },
      {
        type: "code",
        filename: "museo-vs-moderno.html",
        text: `<!-- ❌ Años 90: presentación incrustada y texto en movimiento -->
<center><font size="5" color="blue">Oferta especial</font></center>
<marquee>Solo hoy</marquee>

<!-- ✅ HTML5 moderno: semántica pura + CSS externo -->
<header class="banner-oferta">
  <h1>Oferta especial</h1>
  <p>Solo hoy</p>
</header>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Cuando heredes un sitio antiguo, eliminar <frameset>, <marquee>, <center> y <font> suele ser el primer paso para que funcione en móviles y lectores de pantalla."
      }
    ],
    summary: [
      "<center>, <font>, <marquee>, <blink> y <frameset> están obsoletos y prohibidos en HTML5 moderno.",
      "La apariencia visual pertenece a CSS, nunca a etiquetas o atributos como bgcolor, color o align.",
      "Quitar texto en movimiento involuntario (<marquee>) protege la lectura y la accesibilidad."
    ],
    exercises: {
      topicId: "estandares-legado-y-futuro/museo-html-obsoleto",
      quiz: {
        title: "HTML obsoleto vs estándar actual",
        questions: [
          {
            prompt: "¿Por qué quedaron obsoletas etiquetas como <center> y <font>?",
            options: [
              "Porque mezclaban presentación visual dentro del HTML en lugar de delegarla a CSS",
              "Porque solo funcionaban en Linux",
              "Porque ralentizaban el envío de formularios"
            ],
            correctIndex: 0,
            explanation: "HTML5 separa significado (HTML) de presentación visual (CSS) para mantener sitios mantenibles y accesibles."
          },
          {
            prompt: "¿Qué reemplazó a <frameset> y <frame> en la web moderna?",
            options: [
              "Las tablas anidadas con bgcolor",
              "Maquetación con CSS (Grid/Flexbox) e <iframe> solo para documentos incrustados puntuales",
              "La etiqueta <marquee>"
            ],
            correctIndex: 1,
            explanation: "<frameset> rompía la navegación por URL y los móviles; hoy maquetas con CSS y usas <iframe> cuando incrustas contenido aislado."
          }
        ]
      },
      order: {
        title: "Plan para modernizar una web heredada",
        instruction: "Ordena los pasos recomendados para limpiar una página escrita en HTML de los años noventa.",
        items: [
          "Aplicar diseño adaptable y colores desde una hoja CSS externa",
          "Reemplazar <center>, <font> y <marquee> por encabezados y párrafos semánticos",
          "Añadir <!DOCTYPE html>, <meta charset=\"utf-8\"> y viewport",
          "Auditar accesibilidad con el panel Elements y el validador W3C"
        ],
        correctOrder: [2, 1, 0, 3],
        explanation: "Primero aseguras la base del documento, limpias el marcado obsoleto, pasas el estilo a CSS y validas el resultado."
      },
      detective: {
        title: "Reliquia noventera en cabecera nueva",
        symptom: "El validador W3C rechaza este componente nuevo por usar etiquetas presentacionales obsoletas.",
        lines: [
          "<header>",
          "  <h1>Boletín semanal</h1>",
          "  <marquee>Nueva edición disponible</marquee>",
          "</header>"
        ],
        bugLineIndex: 2,
        hint: "Una etiqueta animada de los años 90 se coló en la línea del subtítulo.",
        fixes: [
          "Sustituir <marquee>...</marquee> por <p class=\"aviso\">Nueva edición disponible</p>",
          "Cambiar <h1> por <font size=\"6\">",
          "Envolver <header> en <center>"
        ],
        correctFixIndex: 0,
        explanation: "<marquee> es obsoleta y dañina para la accesibilidad; un <p> con clase CSS es limpio y legible."
      },
      lab: {
        title: "Restaura una cabecera de los años 90",
        instruction: "Elimina <center>, <font>, <marquee> y sus atributos presentacionales, y reconstruye <header> con un <h1> y un <p> semánticos.",
        initialCode: `<header>
  <center><font size="5" color="blue">Taller Web</font></center>
  <marquee>Inscripciones abiertas</marquee>
</header>`,
        rules: [
          { label: "Sin etiquetas obsoletas (<center>, <font>, <marquee>)", type: "forbidSelector", selector: "center, font, marquee" },
          { label: "Sin atributos presentacionales (color, size, align, bgcolor)", type: "forbidSelector", selector: "[color], [size], [align], [bgcolor]" },
          { label: "Contiene un <h1> dentro de <header>", type: "selector", selector: "header h1" },
          { label: "Contiene un <p> dentro de <header>", type: "selector", selector: "header p" }
        ],
        hints: [
          "Sustituye <center><font ...>Taller Web</font></center> por <h1>Taller Web</h1>.",
          "Sustituye <marquee>Inscripciones abiertas</marquee> por <p>Inscripciones abiertas</p>."
        ],
        solution: `<header>
  <h1>Taller Web</h1>
  <p>Inscripciones abiertas</p>
</header>`,
        solutionNote: "Menos código, cero etiquetas muertas y semántica impecable lista para estilar con CSS."
      }
    }
  },

  "estandares-legado-y-futuro/evolucion-whatwg-y-siguiente-paso": {
    lead: "HTML no se congeló en 2014: sigue evolucionando cada año bajo WHATWG y Baseline, y ahora tienes la base sólida para dar el salto hacia CSS y JavaScript.",
    blocks: [
      { type: "h2", text: "1. HTML Living Standard y Baseline: cómo mantenerte al día" },
      {
        type: "p",
        text: "El estándar vive en html.spec.whatwg.org como un documento continuo. En lugar de esperar años por una versión llamada «HTML6», las novedades (como <search>, popover, commandfor o <details name>) llegan conforme los principales navegadores las implementan."
      },
      {
        type: "p",
        text: "Para decidir si una novedad ya es segura en producción, mira la insignia Baseline en MDN: cuando una característica es Baseline Newly o Widely available, funciona de forma estable en Chrome, Edge, Firefox y Safari."
      },
      { type: "h2", text: "2. La tríada web: qué sigue después de HTML" },
      {
        type: "ul",
        items: [
          "HTML (tu base actual): define arquitectura, semántica, accesibilidad, formularios nativos e interacción declarativa.",
          "CSS (tu siguiente paso): aprende selectores, modelo de caja, Flexbox, Grid, variables CSS, :has() y diseño responsivo para vestir tu HTML sin tocar su significado.",
          "JavaScript (el tercer pilar): úsalo cuando lo declarativo no baste para gestionar estado complejo, eventos, peticiones fetch y lógica de negocio conectada vía atributos data-*."
        ]
      },
      {
        type: "code",
        filename: "triada-moderna.html",
        text: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Proyecto limpio · Tríada web</title>
  <link rel="stylesheet" href="/css/estilos.css">
  <script type="module" src="/js/app.js"></script>
</head>
<body>
  <main>
    <button type="button" class="btn-primario" data-accion="abrir-resumen">
      Ver resumen
    </button>
  </main>
</body>
</html>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Cuando empieces con CSS y JavaScript, conserva siempre una regla: nunca destruyas la semántica ni la accesibilidad que lograste en HTML (por ejemplo, nunca cambies un <button> por un <div>)."
      }
    ],
    summary: [
      "HTML evoluciona de forma continua en WHATWG y Baseline indica el soporte real entre navegadores.",
      "El siguiente paso natural tras dominar HTML es aprender CSS (diseño y maquetación) y luego JavaScript (lógica dinámica).",
      "La mejor arquitectura web combina HTML semántico, CSS externo y módulos JS conectados limpiamente."
    ],
    exercises: {
      topicId: "estandares-legado-y-futuro/evolucion-whatwg-y-siguiente-paso",
      quiz: {
        title: "Estándar vivo y salto a CSS/JS",
        questions: [
          {
            prompt: "¿Qué te indica la etiqueta Baseline en la documentación de MDN?",
            options: [
              "Que una función ya tiene soporte interoperable en los principales navegadores modernos",
              "Que la etiqueta quedó obsoleta",
              "Que solo funciona en modo oscuro"
            ],
            correctIndex: 0,
            explanation: "Baseline resume cuándo una capacidad web es compatible de forma consistente en Chrome, Edge, Firefox y Safari."
          },
          {
            prompt: "Al pasar a aprender CSS y JavaScript, ¿qué principio debes mantener siempre intacto?",
            options: [
              "Sustituir todos los <button> y <nav> por <div> para tener más control",
              "Respetar la semántica, el foco por teclado y la accesibilidad base del HTML",
              "Escribir estilos y scripts dentro de atributos HTML"
            ],
            correctIndex: 1,
            explanation: "CSS y JS deben potenciar un HTML accesible, nunca degradar su significado ni su navegación por teclado."
          }
        ]
      },
      order: {
        title: "Orden saludable para construir una interfaz web",
        instruction: "Ordena las capas de trabajo desde el cimiento hasta la lógica interactiva avanzada.",
        items: [
          "Añadir JavaScript modular solo donde HTML declarativo no alcance",
          "Diseñar disposición, tipografía y color en CSS externo",
          "Verificar accesibilidad y soporte Baseline",
          "Escribir HTML semántico y accesible con controles nativos"
        ],
        correctOrder: [3, 1, 0, 2],
        explanation: "Construyes sobre HTML sólido, aplicas estilo con CSS, añades JS si hace falta y verificas accesibilidad/soporte."
      },
      detective: {
        title: "Retroceso semántico al añadir JavaScript",
        symptom: "Un compañero añadió interactividad con JS, pero rompió el acceso por teclado y mezcló lógica en el HTML.",
        lines: [
          "<main>",
          "  <h1>Lista de tareas</h1>",
          "  <div class=\"btn\" onclick=\"nuevaTarea()\">Añadir tarea</div>",
          "</main>"
        ],
        bugLineIndex: 2,
        hint: "Un <div> con onclick no recibe foco con Tab ni anuncia rol de botón.",
        fixes: [
          "Cambiar por <button type=\"button\" class=\"btn\" data-accion=\"nueva-tarea\">Añadir tarea</button>",
          "Cambiar <h1> por <p>",
          "Quitar <main>"
        ],
        correctFixIndex: 0,
        explanation: "Usar <button> con class y data-* conserva la accesibilidad nativa y separa el código JS."
      },
      lab: {
        title: "Prepara una base lista para CSS y JS",
        instruction: "Enlaza una hoja CSS en <head>, carga un script con type=\"module\", elimina el <div> clickable y cámbialo por un <button> con class y data-accion.",
        initialCode: `<head>
  <meta charset="utf-8">
  <title>Siguiente paso</title>
</head>
<body>
  <main>
    <div onclick="abrir()">Abrir detalle</div>
  </main>
</body>`,
        rules: [
          { label: "Conecta CSS externo con <link rel=\"stylesheet\">", type: "attr", selector: "head link[rel=\"stylesheet\"]", attr: "href" },
          { label: "Carga JS con <script type=\"module\" src=\"...\">", type: "attr", selector: "head script[type=\"module\"]", attr: "src" },
          { label: "Sin <div> en <main> ni atributos onclick", type: "forbidSelector", selector: "[onclick], main div" },
          { label: "Usa <button> con class y data-accion", type: "attr", selector: "main button[class]", attr: "data-accion" }
        ],
        hints: [
          "Añade <link rel=\"stylesheet\" href=\"/css/estilos.css\"> y <script type=\"module\" src=\"/js/app.js\"></script> en <head>.",
          "Reemplaza el <div> por <button type=\"button\" class=\"btn\" data-accion=\"abrir\">Abrir detalle</button>."
        ],
        solution: `<head>
  <meta charset="utf-8">
  <title>Siguiente paso</title>
  <link rel="stylesheet" href="/css/estilos.css">
  <script type="module" src="/js/app.js"></script>
</head>
<body>
  <main>
    <button type="button" class="btn" data-accion="abrir">Abrir detalle</button>
  </main>
</body>`,
        solutionNote: "Excelente punto de partida: HTML semántico conectado limpiamente a CSS y módulos ES."
      }
    }
  },

  "estandares-legado-y-futuro/reto-final-html5": {
    lead: "Llegaste al reto final del curso. Aquí auditas y reconstruyes un documento completo aplicando todo lo aprendido: estructura HTML5, semántica, accesibilidad, formularios modernos, embebidos seguros y cero código obsoleto.",
    blocks: [
      { type: "h2", text: "Tu lista maestra de auditoría HTML5" },
      {
        type: "ul",
        items: [
          "Base sólida: <!DOCTYPE html>, <html lang=\"es\">, <meta charset=\"utf-8\">, viewport que permita zoom, <title> y recursos CSS/JS sin bloqueo.",
          "Semántica y limpieza: landmarks (<header>, <main>), encabezados en orden y cero etiquetas obsoletas (<center>, <font>, <marquee>).",
          "Formularios accesibles: cada campo conectado a su <label for=\"...\">, tipo semántico (type=\"email\") y validación nativa (required).",
          "Seguridad en embebidos: <iframe> con title y sandbox sin combinar allow-scripts + allow-same-origin."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Tómate este último laboratorio como una auditoría real: revisa cada requisito del panel derecho hasta ver el 100 % en verde."
      }
    ],
    summary: [
      "Un gran documento HTML5 combina semántica, accesibilidad, validación nativa y seguridad desde la base.",
      "Evita mezclar capas o usar etiquetas obsoletas aunque el navegador intente tolerarlas.",
      "Ya dominas HTML5 moderno: estás listo para conquistar CSS y JavaScript."
    ],
    exercises: {
      topicId: "estandares-legado-y-futuro/reto-final-html5",
      quiz: {
        title: "Examen final de HTML5 moderno",
        questions: [
          {
            prompt: "¿Cuál de estas prácticas reúne accesibilidad, seguridad y HTML5 moderno?",
            options: [
              "<div onclick=\"enviar()\">Enviar</div> dentro de <center>",
              "<label for=\"mail\">Correo</label><input id=\"mail\" type=\"email\" required>",
              "<iframe sandbox=\"allow-scripts allow-same-origin\"></iframe>"
            ],
            correctIndex: 1,
            explanation: "La asociación explícita <label for> + id junto a type=\"email\" y required ofrece accesibilidad y validación nativa."
          },
          {
            prompt: "¿Qué combinación en <head> evita caracteres rotos, zoom roto y bloqueo del render por scripts?",
            options: [
              "<meta charset=\"utf-8\">, viewport sin user-scalable=no y <script defer>",
              "<meta keywords> y <script> sin atributos en <body>",
              "Omitir <!DOCTYPE html> y usar <font>"
            ],
            correctIndex: 0,
            explanation: "UTF-8, viewport accesible y scripts con defer o module forman la base estándar de producción."
          }
        ]
      },
      order: {
        title: "Arquitectura completa de producción",
        instruction: "Ordena las secciones de un documento HTML5 completo desde la primera línea hasta el cierre.",
        items: [
          "  <main><section aria-labelledby=\"t1\"><h2 id=\"t1\">Registro</h2></section></main>",
          "<!DOCTYPE html><html lang=\"es\">",
          "  <footer><p>© 2026 Taller Web</p></footer></body></html>",
          "  <head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Portal</title></head>",
          "<body><header><h1>Portal HTML5</h1></header>"
        ],
        correctOrder: [1, 3, 4, 0, 2],
        explanation: "Doctype y raíz <html lang>, <head> completo, <body> con <header>, <main> y <footer>."
      },
      detective: {
        title: "Última auditoría antes de publicar",
        symptom: "El formulario de suscripción falla en lectores de pantalla y no valida el formato de correo.",
        lines: [
          "<main>",
          "  <h1>Boletín</h1>",
          "  <form action=\"/alta\" method=\"post\">",
          "    <input type=\"text\" placeholder=\"Tu correo\">",
          "    <button type=\"submit\">Suscribirme</button>",
          "  </form>",
          "</main>"
        ],
        bugLineIndex: 3,
        hint: "Falta <label for> asociado y el tipo correcto para validar correos.",
        fixes: [
          "Añadir <label for=\"correo\">Correo</label> y usar <input id=\"correo\" type=\"email\" required>",
          "Quitar el botón submit",
          "Cambiar <main> por <div>"
        ],
        correctFixIndex: 0,
        explanation: "Todo campo necesita su <label for> conectado por id, y type=\"email\" + required valida sin JS."
      },
      lab: {
        title: "Reto final: moderniza y audita todo el documento",
        instruction: "Añade <!DOCTYPE html>, viewport en <head>, <link rel=\"stylesheet\">, script con defer o module; reemplaza los <div>/<center>/<font> por <header> con <h1> y <main>; conecta <label for> con <input type=\"email\" id required>; y asegura el <iframe> con title y sandbox.",
        initialCode: `<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Portal</title>
  <script src="/js/app.js"></script>
</head>
<body>
  <div class="cabecera">
    <center><font size="5">Boletín Tech</font></center>
  </div>
  <div class="principal">
    <form>
      <input type="text" placeholder="Tu correo">
      <button type="submit">Suscribirme</button>
    </form>
    <iframe src="https://ejemplo.com/vista"></iframe>
  </div>
</body>
</html>`,
        rules: [
          { label: "Incluye <!DOCTYPE html>", type: "doctype" },
          { label: "Configura viewport estándar en <head>", type: "attr", selector: "head meta[name=\"viewport\"]", attr: "content", value: "width=device-width, initial-scale=1" },
          { label: "Conecta CSS externo con <link rel=\"stylesheet\">", type: "selector", selector: "head link[rel=\"stylesheet\"][href]" },
          { label: "Carga <script> con defer o type=\"module\"", type: "selector", selector: "head script[defer][src], head script[type=\"module\"][src]" },
          { label: "Sin etiquetas obsoletas ni style/onclick en línea", type: "forbidSelector", selector: "center, font, marquee, [style], [onclick]" },
          { label: "Usa <header> con <h1>", type: "selector", selector: "header h1" },
          { label: "Formulario accesible en <main> (<label for> + email required)", type: "selector", selector: "main form label[for] ~ input[type=\"email\"][id][required]" },
          { label: "<iframe> en <main> con title y sandbox", type: "attr", selector: "main iframe[sandbox]", attr: "title" },
          { label: "<iframe> no combina allow-scripts y allow-same-origin", type: "forbidSelector", selector: "iframe[sandbox*='allow-scripts'][sandbox*='allow-same-origin']" }
        ],
        hints: [
          "Empieza con <!DOCTYPE html> y añade en <head> el meta viewport, <link rel=\"stylesheet\" href=\"/css/estilos.css\"> y defer en <script>.",
          "Cambia <div class=\"cabecera\"><center><font ...>...</font></center></div> por <header><h1>Boletín Tech</h1></header> y <div class=\"principal\"> por <main>.",
          "En <form>, añade <label for=\"correo\">Correo</label> y <input id=\"correo\" type=\"email\" required placeholder=\"tu@correo.com\">.",
          "En <iframe>, añade title=\"Vista previa\" y sandbox."
        ],
        solution: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portal · Boletín Tech</title>
  <link rel="stylesheet" href="/css/estilos.css">
  <script defer src="/js/app.js"></script>
</head>
<body>
  <header>
    <h1>Boletín Tech</h1>
  </header>
  <main>
    <form action="/suscripcion" method="post">
      <label for="correo">Correo electrónico</label>
      <input id="correo" type="email" required placeholder="tu@correo.com">
      <button type="submit">Suscribirme</button>
    </form>
    <iframe title="Vista previa del boletín" sandbox loading="lazy" src="https://ejemplo.com/vista"></iframe>
  </main>
</body>
</html>`,
        solutionNote: "¡Felicidades! Has superado el reto final de HTML5 con un documento válido, semántico, accesible y seguro."
      }
    }
  }
};
