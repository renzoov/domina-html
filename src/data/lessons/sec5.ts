import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC5_LESSONS: Record<string, LessonContent> = {
  "listas-y-tablas/listas-ul-ol-y-atributos": {
    lead: "Las listas comunican colecciones y secuencias a navegadores y lectores de pantalla, siempre que respetes qué elementos pueden vivir dentro de <ul> y <ol>.",
    visorHeading: "En el visor: listas anidadas y numeración controlada",
    visorPresets: [
      {
        label: "Sublista dentro de <li>",
        note: "La sublista <ul> siempre vive dentro de un <li> padre, nunca suelta dentro de otro <ul> o <ol>.",
        code: `<section>
  <h2>Lista de compras</h2>
  <ul>
    <li>Fruta
      <ul>
        <li>Manzanas</li>
        <li>Naranjas</li>
      </ul>
    </li>
    <li>Pan integral</li>
  </ul>
</section>`
      },
      {
        label: "Ranking invertido (<ol reversed>)",
        note: "start y reversed cambian el valor semántico de la secuencia directamente desde HTML.",
        code: `<section>
  <h2>Podio final</h2>
  <ol start="3" reversed>
    <li>Bronce: Equipo Norte</li>
    <li>Plata: Equipo Sur</li>
    <li>Oro: Equipo Centro</li>
  </ol>
</section>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. ¿<ul> o <ol>? El criterio del orden" },
      {
        type: "p",
        text: "Usa <ul> (unordered list) cuando el orden de los elementos no altera su significado: ingredientes, enlaces de un menú o características. Usa <ol> (ordered list) cuando la secuencia importa: pasos de una receta, instrucciones o un ranking."
      },
      { type: "h2", text: "2. Qué puede ir directamente dentro de <ul> y <ol>" },
      {
        type: "p",
        text: "Los únicos hijos visibles válidos de <ul> y <ol> son elementos <li>. Si necesitas anidar una sublista, un párrafo o un encabezado secundario, colócalos dentro del <li> correspondiente."
      },
      {
        type: "code",
        filename: "lista-anidada.html",
        text: `<ol>
  <li>Prepara el entorno
    <ul>
      <li>Instala un editor</li>
      <li>Abre DevTools</li>
    </ul>
  </li>
  <li>Valida el documento</li>
</ol>`
      },
      { type: "h2", text: "3. Atributos útiles de <ol>: start, reversed, type y value" },
      {
        type: "ul",
        items: [
          "start=\"4\": arranca la numeración en un número distinto de 1.",
          "reversed: atributo booleano que cuenta hacia atrás (3, 2, 1).",
          "type=\"1 | a | A | i | I\": define el tipo de marcador cuando la letra o número romano forma parte del contenido (por ejemplo, apartados legales).",
          "<li value=\"10\">: salta explícitamente a un número concreto en ese ítem."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Nunca coloques un <ul>, <p> o <h3> directamente como hermano de <li> dentro de un <ul>/<ol>. Aunque algunos navegadores lo dibujen, rompe la validez HTML y confunde el conteo de elementos en lectores de pantalla."
      }
    ],
    summary: [
      "Elige <ul> para colecciones sin orden obligatorio y <ol> para pasos o clasificaciones.",
      "Los hijos directos de <ul> y <ol> deben ser exclusivamente <li>; las sublistas van dentro de un <li>.",
      "<ol> admite start, reversed y type para controlar el significado de la numeración."
    ],
    exercises: {
      topicId: "listas-y-tablas/listas-ul-ol-y-atributos",
      quiz: {
        title: "Reglas de <ul>, <ol> y <li>",
        questions: [
          {
            prompt: "¿Dónde debe ir una sublista <ul> anidada dentro de una lista principal <ol>?",
            options: [
              "Como hija directa de <ol>, entre dos <li>",
              "Dentro del <li> al que pertenece",
              "Justo después de cerrar </ol>"
            ],
            correctIndex: 1,
            explanation: "En HTML, <ul> y <ol> solo aceptan <li> como hijos de contenido; las sublistas deben anidarse dentro de un <li>."
          },
          {
            prompt: "¿Qué combinación crea una cuenta regresiva 5, 4, 3 en una lista <ol> de tres ítems?",
            options: [
              "<ol start=\"5\" reversed>",
              "<ol start=\"3\" type=\"desc\">",
              "<ol reversed=\"false\" start=\"5\">"
            ],
            correctIndex: 0,
            explanation: "start=\"5\" fija el inicio en 5 y el atributo booleano reversed hace decrecer cada <li>."
          }
        ]
      },
      order: {
        title: "Anidamiento válido de sublista",
        instruction: "Ordena los fragmentos para formar una lista con sublista correctamente anidada.",
        items: [
          "  <li>Html\n    <ul>\n      <li>Etiquetas</li>\n    </ul>\n  </li>",
          "</ul>",
          "  <li>CSS</li>",
          "<ul>"
        ],
        correctOrder: [3, 0, 2, 1],
        explanation: "Abre <ul>, coloca el primer <li> (con su sublista dentro antes de cerrar </li>), luego el segundo <li> y cierra </ul>."
      },
      detective: {
        title: "Sublista huérfana fuera de <li>",
        symptom: "El validador W3C reporta que un elemento <ul> no está permitido como hijo directo de <ol>.",
        lines: [
          "<ol>",
          "  <li>Configurar proyecto</li>",
          "  <ul>",
          "    <li>Crear index.html</li>",
          "  </ul>",
          "  <li>Abrir en el navegador</li>",
          "</ol>"
        ],
        bugLineIndex: 2,
        hint: "El <ul> interno se abrió después de cerrar </li> en la línea 1.",
        fixes: [
          "Mover el <ul> interno dentro del primer <li> antes de su etiqueta de cierre </li>",
          "Cambiar el <ol> exterior por un <div>",
          "Eliminar las etiquetas <li> de la sublista"
        ],
        correctFixIndex: 0,
        explanation: "La sublista pertenece al primer paso, así que debe quedar contenida dentro de ese <li>."
      },
      lab: {
        title: "Ranking invertido con sublista válida",
        instruction: "Transforma la lista en un <ol start=\"3\" reversed> con al menos 3 <li> e incluye una sublista <ul> dentro de uno de los <li>.",
        initialCode: `<section>
  <h2>Top 3 etiquetas más usadas</h2>
  <ul>
    <li>div</li>
    <li>a</li>
    <li>p</li>
  </ul>
</section>`,
        rules: [
          { label: "Usa <ol> con atributo booleano reversed", type: "selector", selector: "section > ol[reversed]" },
          { label: "El <ol> tiene start=\"3\"", type: "attr", selector: "section > ol", attr: "start", value: "3" },
          { label: "Contiene al menos 3 elementos <li> directos en <ol>", type: "countAtLeast", selector: "ol > li", min: 3 },
          { label: "Incluye una sublista <ul> dentro de un <li>", type: "selector", selector: "ol > li > ul > li" },
          { label: "No hay sublistas directas fuera de <li>", type: "forbidSelector", selector: "ol > ul, ul > ul" }
        ],
        hints: [
          "Cambia el <ul> principal por <ol start=\"3\" reversed>.",
          "Dentro de uno de los <li> añade <ul><li>detalle</li></ul> antes de cerrar </li>."
        ],
        solution: `<section>
  <h2>Top 3 etiquetas más usadas</h2>
  <ol start="3" reversed>
    <li>p</li>
    <li>a
      <ul>
        <li>href</li>
        <li>rel</li>
      </ul>
    </li>
    <li>div</li>
  </ol>
</section>`,
        solutionNote: "Ranking invertido con numeración real 3, 2, 1 y sublista correctamente anidada."
      }
    }
  },

  "listas-y-tablas/listas-de-descripcion": {
    lead: "Cuando necesitas asociar términos con sus definiciones, glosarios o fichas técnicas de clave-valor, HTML ofrece un trío específico: <dl>, <dt> y <dd>.",
    blocks: [
      { type: "h2", text: "1. Anatomía de <dl>, <dt> y <dd>" },
      {
        type: "p",
        text: "El contenedor <dl> (description list) agrupa pares de nombre y descripción: cada nombre o término va en <dt> (description term) y su valor o definición en <dd> (description details)."
      },
      {
        type: "ul",
        items: [
          "1 término -> 1 descripción: el caso más habitual en fichas técnicas o metadatos.",
          "1 término -> varias descripciones: por ejemplo, un término con múltiples acepciones o varios autores.",
          "Varios términos -> 1 descripción: sinónimos o variantes ortográficas que comparten definición."
        ]
      },
      { type: "h2", text: "2. Agrupar pares con <div> dentro de <dl>" },
      {
        type: "p",
        text: "A diferencia de <ul> u <ol>, el estándar HTML permite envolver cada grupo de <dt> + <dd> dentro de un <div> hijo directo de <dl>. Esto facilita maquetar tarjetas o cuadrículas con CSS manteniendo intacta la relación semántica."
      },
      {
        type: "code",
        filename: "ficha-dl.html",
        text: `<dl>
  <div>
    <dt>Autoría</dt>
    <dd>Equipo de documentación</dd>
  </div>
  <div>
    <dt>Licencia</dt>
    <dd>MIT</dd>
    <dd>Uso comercial y educativo permitido</dd>
  </div>
</dl>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "No uses <dl> solo para conseguir sangría visual: los lectores de pantalla anuncian la relación término-descripción."
      }
    ],
    summary: [
      "<dl> representa listas de pares nombre-valor: glosarios, especificaciones, metadatos o preguntas frecuentes.",
      "Cada grupo admite uno o varios <dt> seguidos de uno o varios <dd>.",
      "Es válido envolver cada grupo <dt>/<dd> con un <div> directo dentro de <dl> para aplicar estilos."
    ],
    exercises: {
      topicId: "listas-y-tablas/listas-de-descripcion",
      quiz: {
        title: "Listas de descripción",
        questions: [
          {
            prompt: "¿Cuál es el uso semántico más adecuado para <dl>, <dt> y <dd>?",
            options: [
              "Una lista de pasos numerados en orden estricto",
              "Pares término-definición como un glosario o ficha de metadatos",
              "Una tabla con 6 columnas y totales financieros"
            ],
            correctIndex: 1,
            explanation: "<dl> modela asociaciones nombre-valor; los pasos usan <ol> y los datos tabulares usan <table>."
          },
          {
            prompt: "¿Qué elemento contenedor sí permite el estándar HTML como hijo directo de <dl> para agrupar cada par <dt>/<dd>?",
            options: ["<div>", "<li>", "<p>"],
            correctIndex: 0,
            explanation: "HTML Living Standard permite <div> envolviendo grupos de <dt>/<dd> dentro de <dl>."
          }
        ]
      },
      order: {
        title: "Arma un glosario con <dl>",
        instruction: "Ordena las líneas para formar una lista de descripción válida.",
        items: [
          "  <dd>Elemento que marca el término en una lista de descripción.</dd>",
          "</dl>",
          "<dl>",
          "  <dt>Elemento &lt;dt&gt;</dt>"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "Primero se abre <dl>, luego va el término <dt>, después su definición <dd> y cierra </dl>."
      },
      detective: {
        title: "Etiqueta incorrecta dentro de <dl>",
        symptom: "Un compañero mezcló elementos de lista común dentro de una lista de descripción.",
        lines: [
          "<dl>",
          "  <li>",
          "    <dt>Formato</dt>",
          "    <dd>HTML5</dd>",
          "  </li>",
          "</dl>"
        ],
        bugLineIndex: 1,
        hint: "<li> solo pertenece a <ul>, <ol> o <menu>.",
        fixes: [
          "Sustituir <li> y </li> por <div> y </div> (o quitar el envoltorio)",
          "Cambiar <dl> por <ol>",
          "Cambiar <dt> por <th>"
        ],
        correctFixIndex: 0,
        explanation: "Dentro de <dl> los pares pueden ir directos o agrupados con <div>, nunca con <li>."
      },
      lab: {
        title: "Convierte una lista genérica en ficha técnica <dl>",
        instruction: "Sustituye el <ul> por una lista de descripción <dl> con al menos 2 términos <dt> y 2 descripciones <dd>.",
        initialCode: `<section>
  <h2>Ficha técnica</h2>
  <ul>
    <li>Estándar: HTML Living Standard</li>
    <li>Licencia: MIT</li>
  </ul>
</section>`,
        rules: [
          { label: "Incluye una lista <dl> dentro de <section>", type: "selector", selector: "section dl" },
          { label: "Elimina el <ul> anterior", type: "forbidSelector", selector: "section ul" },
          { label: "Contiene al menos 2 términos <dt>", type: "countAtLeast", selector: "dl dt", min: 2 },
          { label: "Contiene al menos 2 descripciones <dd>", type: "countAtLeast", selector: "dl dd", min: 2 }
        ],
        hints: [
          "Reemplaza <ul>...</ul> por <dl>...</dl>.",
          "Usa <dt>Estándar</dt><dd>HTML Living Standard</dd> y repite para Licencia."
        ],
        solution: `<section>
  <h2>Ficha técnica</h2>
  <dl>
    <div>
      <dt>Estándar</dt>
      <dd>HTML Living Standard</dd>
    </div>
    <div>
      <dt>Licencia</dt>
      <dd>MIT</dd>
    </div>
  </dl>
</section>`,
        solutionNote: "La ficha técnica ahora comunica explícitamente qué etiqueta es la clave (<dt>) y cuál es su valor (<dd>)."
      }
    }
  },

  "listas-y-tablas/anatomia-tabla-semantica": {
    lead: "Las tablas HTML solo deben usarse para datos tabulares de filas y columnas. Su estructura interna —caption, thead, tbody y tfoot— da contexto claro antes de leer una sola cifra.",
    visorHeading: "En el visor: anatomía completa de una tabla",
    visorPresets: [
      {
        label: "Tabla semántica",
        note: "Observa el orden estándar: <caption> primero, luego <thead>, <tbody> y <tfoot>.",
        code: `<table>
  <caption>Gastos de abril</caption>
  <thead>
    <tr>
      <th scope="col">Concepto</th>
      <th scope="col">Importe</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Dominio</td>
      <td>14 €</td>
    </tr>
    <tr>
      <td>Alojamiento</td>
      <td>20 €</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>34 €</td>
    </tr>
  </tfoot>
</table>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Solo para datos tabulares, nunca para maquetar" },
      {
        type: "p",
        text: "Una tabla existe cuando cada celda se entiende cruzando su fila y su columna (horarios, presupuestos, comparativas). Para alinear tarjetas o columnas de página, utiliza CSS Grid o Flexbox."
      },
      { type: "h2", text: "2. Piezas principales de <table> en su orden correcto" },
      {
        type: "ul",
        items: [
          "<caption>: título accesible de la tabla. Debe ser el primer hijo directo de <table>.",
          "<thead>: agrupa las filas de encabezados de columna (con celdas <th>).",
          "<tbody>: contiene las filas principales de datos (<tr> con <td> y encabezados de fila <th>).",
          "<tfoot>: agrupa filas de totales o notas de cierre después de <tbody>."
        ]
      },
      {
        type: "code",
        filename: "tabla-anatomia.html",
        text: `<table>
  <caption>Inventario inicial</caption>
  <thead>
    <tr>
      <th scope="col">Artículo</th>
      <th scope="col">Unidades</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Teclados</td>
      <td>12</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>12</td>
    </tr>
  </tfoot>
</table>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Si omites <tbody> y escribes <tr> directamente dentro de <table>, el navegador inserta un <tbody> implícito en el DOM. Escribir <thead>, <tbody> y <tfoot> explícitos mantiene tu código claro y predecible."
      }
    ],
    summary: [
      "Usa <table> únicamente para datos tabulares de dos dimensiones.",
      "<caption> va siempre como primer hijo de <table> y sirve de título para tecnologías de asistencia.",
      "Separa semánticamente cabecera (<thead>), cuerpo de datos (<tbody>) y resumen final (<tfoot>)."
    ],
    exercises: {
      topicId: "listas-y-tablas/anatomia-tabla-semantica",
      quiz: {
        title: "Anatomía de <table>",
        questions: [
          {
            prompt: "¿En qué posición dentro de <table> debe ir el elemento <caption>?",
            options: [
              "Justo después de </tfoot>",
              "Como primer hijo directo dentro de <table>",
              "Fuera de <table>, encima de la etiqueta de apertura"
            ],
            correctIndex: 1,
            explanation: "El estándar HTML exige que <caption> sea el primer hijo de <table> para asociar su título antes de leer celdas."
          },
          {
            prompt: "¿Cuál es la función de <tfoot> en una tabla semántica?",
            options: [
              "Contener el pie de página global del sitio web",
              "Agrupar las filas de resumen o totales de la tabla",
              "Reemplazar a <caption> cuando la tabla es larga"
            ],
            correctIndex: 1,
            explanation: "<tfoot> agrupa las filas de totales o pie propio de esa tabla."
          }
        ]
      },
      order: {
        title: "Orden estructural dentro de <table>",
        instruction: "Ordena las secciones internas de una tabla HTML5 moderna.",
        items: [
          "  <tbody><tr><td>HTML</td><td>8 h</td></tr></tbody>",
          "  <tfoot><tr><th>Total</th><td>8 h</td></tr></tfoot>\n</table>",
          "  <caption>Horas del módulo</caption>",
          "<table>",
          "  <thead><tr><th>Tema</th><th>Duración</th></tr></thead>"
        ],
        correctOrder: [3, 2, 4, 0, 1],
        explanation: "La secuencia estándar es <table>, <caption>, <thead>, <tbody> y <tfoot> (seguido de </table>)."
      },
      detective: {
        title: "Título no permitido directamente en <table>",
        symptom: "El validador marca que <h3> no puede ser hijo directo de <table>.",
        lines: [
          "<table>",
          "  <h3>Comparativa mensual</h3>",
          "  <thead>",
          "    <tr><th>Mes</th><th>Visitas</th></tr>",
          "  </thead>",
          "  <tbody><tr><td>Enero</td><td>1200</td></tr></tbody>",
          "</table>"
        ],
        bugLineIndex: 1,
        hint: "Las tablas tienen su propia etiqueta nativa para el título.",
        fixes: [
          "Reemplazar <h3>Comparativa mensual</h3> por <caption>Comparativa mensual</caption>",
          "Mover <h3> dentro de <thead>",
          "Quitar <thead> y dejar solo <tbody>"
        ],
        correctFixIndex: 0,
        explanation: "<caption> es el elemento semántico obligatorio para titular una tabla dentro de <table>."
      },
      lab: {
        title: "Estructura completa de tabla semántica",
        instruction: "Convierte esta tabla plana agregando <caption> al inicio, <thead> con celdas <th>, <tbody> para los datos y <tfoot> para la fila Total.",
        initialCode: `<table>
  <tr>
    <td>Producto</td>
    <td>Precio</td>
  </tr>
  <tr>
    <td>Cuaderno</td>
    <td>12 €</td>
  </tr>
  <tr>
    <td>Total</td>
    <td>12 €</td>
  </tr>
</table>`,
        rules: [
          { label: "<caption> es el primer hijo de <table>", type: "selector", selector: "table > caption:first-child" },
          { label: "Incluye <thead> con al menos 2 celdas <th>", type: "countAtLeast", selector: "table > thead th", min: 2 },
          { label: "Contiene datos en <tbody>", type: "selector", selector: "table > tbody > tr > td" },
          { label: "Incluye fila resumen dentro de <tfoot>", type: "selector", selector: "table > tfoot > tr" }
        ],
        hints: [
          "Añade <caption>Pedido de papelería</caption> justo después de <table>.",
          "Envuelve la primera fila en <thead> usando <th>, la fila de Cuaderno en <tbody> y la de Total en <tfoot>."
        ],
        solution: `<table>
  <caption>Pedido de papelería</caption>
  <thead>
    <tr>
      <th scope="col">Producto</th>
      <th scope="col">Precio</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Cuaderno</td>
      <td>12 €</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <th scope="row">Total</th>
      <td>12 €</td>
    </tr>
  </tfoot>
</table>`,
        solutionNote: "Tabla semántica completa con título accesible y sus tres grupos bien diferenciados."
      }
    }
  },

  "listas-y-tablas/encabezados-scope-y-fusion": {
    lead: "Un lector de pantalla no «ve» en qué columna cae una celda: necesita <th>, scope, o headers en tablas complejas, además de cálculos exactos al fusionar con colspan y rowspan.",
    blocks: [
      { type: "h2", text: "1. <th> y el atributo scope" },
      {
        type: "p",
        text: "Usa <th> para toda celda que actúe como encabezado, tanto en columnas como en filas. El atributo scope indica explícitamente qué dirección encabeza:"
      },
      {
        type: "ul",
        items: [
          "scope=\"col\": encabeza toda su columna (habitual dentro de <thead>).",
          "scope=\"row\": encabeza toda su fila (por ejemplo, el nombre de un plan o turno al inicio de cada <tr> en <tbody>).",
          "scope=\"colgroup\" y scope=\"rowgroup\": encabezan un grupo completo de columnas o filas."
        ]
      },
      { type: "h2", text: "2. Fusión de celdas: colspan y rowspan" },
      {
        type: "p",
        text: "colspan=\"N\" expande una celda horizontalmente a lo largo de N columnas; rowspan=\"N\" la estira verticalmente a través de N filas. Recuerda ajustar el número de celdas en las filas afectadas para que la cuadrícula siga cuadrando."
      },
      {
        type: "code",
        filename: "tabla-scope-colspan.html",
        text: `<table>
  <caption>Turnos de soporte</caption>
  <thead>
    <tr>
      <th scope="col">Franja</th>
      <th scope="col">Sábado</th>
      <th scope="col">Domingo</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Mañana</th>
      <td>Guardia A</td>
      <td>Guardia B</td>
    </tr>
    <tr>
      <th scope="row">Tarde</th>
      <td colspan="2">Sin atención telefónica</td>
    </tr>
  </tbody>
</table>`
      },
      { type: "h2", text: "3. Tablas complejas con id y headers" },
      {
        type: "p",
        text: "Si una tabla tiene varios niveles de encabezados irregulares donde scope no basta, asigna id únicos a los <th> y enuméralos en cada <td> mediante headers=\"id1 id2\". Conviene evitar tablas excesivamente enrevesadas siempre que puedas dividirlas en tablas simples."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Un error frecuente al usar rowspan=\"2\" es dejar la celda extra en la fila siguiente, lo que empuja las columnas hacia la derecha y desalinea toda la tabla."
      }
    ],
    summary: [
      "Marca los encabezados con <th> y añade scope=\"col\" o scope=\"row\" para vincular cada dato.",
      "colspan fusiona columnas horizontalmente; rowspan fusiona filas verticalmente.",
      "Para tablas irregulares de múltiples niveles existe headers=\"id1 id2\", aunque simplificar la tabla suele ser mejor."
    ],
    exercises: {
      topicId: "listas-y-tablas/encabezados-scope-y-fusion",
      quiz: {
        title: "Encabezados y fusión de celdas",
        questions: [
          {
            prompt: "En una tabla de tarifas donde la primera celda de cada fila de <tbody> es el nombre del plan, ¿qué marcado es el más accesible?",
            options: [
              "<td scope=\"row\">Pro</td>",
              "<th scope=\"row\">Pro</th>",
              "<th scope=\"col\">Pro</th>"
            ],
            correctIndex: 1,
            explanation: "Los encabezados de fila deben usar <th> (no <td>) junto con scope=\"row\"."
          },
          {
            prompt: "Si una tabla tiene 3 columnas y en una fila colocas un <th> normal más un <td> que debe ocupar las 2 columnas restantes, ¿qué atributo necesita el <td>?",
            options: [
              "rowspan=\"2\"",
              "colspan=\"2\"",
              "headers=\"2\""
            ],
            correctIndex: 1,
            explanation: "colspan=\"2\" extiende la celda a lo ancho de dos columnas (1 + 2 = 3 columnas totales)."
          }
        ]
      },
      order: {
        title: "Tabla con fila combinada",
        instruction: "Ordena las partes de esta tabla para que la cabecera preceda al cuerpo con colspan.",
        items: [
          "  <tbody>\n    <tr><th scope=\"row\">Tarde</th><td colspan=\"2\">Cerrado</td></tr>\n  </tbody>",
          "</table>",
          "<table>\n  <caption>Horario</caption>",
          "  <thead>\n    <tr><th scope=\"col\">Turno</th><th scope=\"col\">Lun</th><th scope=\"col\">Mar</th></tr>\n  </thead>"
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "Primero <table> y <caption>, luego <thead> con sus 3 columnas, después <tbody> con el td colspan=\"2\" y cierre </table>."
      },
      detective: {
        title: "Fusión en dirección equivocada",
        symptom: "La celda «Descanso general» debía cubrir las columnas de Lunes y Martes en la misma fila, pero invadió la fila siguiente.",
        lines: [
          "<table>",
          "  <thead>",
          "    <tr><th scope=\"col\">Hora</th><th scope=\"col\">Lunes</th><th scope=\"col\">Martes</th></tr>",
          "  </thead>",
          "  <tbody>",
          "    <tr><th scope=\"row\">11:00</th><td rowspan=\"2\">Descanso general</td></tr>",
          "    <tr><th scope=\"row\">11:30</th><td>HTML</td><td>CSS</td></tr>",
          "  </tbody>",
          "</table>"
        ],
        bugLineIndex: 5,
        hint: "Revisa el atributo de fusión en la celda «Descanso general».",
        fixes: [
          "Cambiar rowspan=\"2\" por colspan=\"2\" para fusionar las dos columnas horizontales",
          "Cambiar scope=\"row\" por scope=\"col\"",
          "Borrar la fila de las 11:30"
        ],
        correctFixIndex: 0,
        explanation: "Para abarcar Lunes y Martes en la misma fila horizontal se usa colspan=\"2\", no rowspan=\"2\"."
      },
      lab: {
        title: "Aplica scope y colspan en el horario",
        instruction: "Convierte los encabezados de <thead> en <th scope=\"col\">, los nombres de turno en <tbody> en <th scope=\"row\"> y haz que «Práctica libre» ocupe 2 columnas con colspan=\"2\".",
        initialCode: `<table>
  <caption>Horarios de laboratorio</caption>
  <thead>
    <tr>
      <th>Turno</th>
      <th>Lunes</th>
      <th>Martes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Mañana</td>
      <td>HTML</td>
      <td>CSS</td>
    </tr>
    <tr>
      <td>Tarde</td>
      <td>Práctica libre</td>
    </tr>
  </tbody>
</table>`,
        rules: [
          { label: "Los 3 <th> en <thead> llevan scope=\"col\"", type: "countAtLeast", selector: "thead th[scope=\"col\"]", min: 3 },
          { label: "Mañana y Tarde en <tbody> usan <th scope=\"row\">", type: "countAtLeast", selector: "tbody th[scope=\"row\"]", min: 2 },
          { label: "«Práctica libre» usa colspan=\"2\"", type: "attr", selector: "tbody td[colspan]", attr: "colspan", value: "2" }
        ],
        hints: [
          "Añade scope=\"col\" a los tres <th> dentro de <thead>.",
          "Cambia <td>Mañana</td> y <td>Tarde</td> por <th scope=\"row\">...</th> y añade colspan=\"2\" a <td>Práctica libre</td>."
        ],
        solution: `<table>
  <caption>Horarios de laboratorio</caption>
  <thead>
    <tr>
      <th scope="col">Turno</th>
      <th scope="col">Lunes</th>
      <th scope="col">Martes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Mañana</th>
      <td>HTML</td>
      <td>CSS</td>
    </tr>
    <tr>
      <th scope="row">Tarde</th>
      <td colspan="2">Práctica libre</td>
    </tr>
  </tbody>
</table>`,
        solutionNote: "Ahora cada celda queda asociada correctamente a su fila y columna, y la fila Tarde completa las 3 columnas."
      }
    }
  },

  "listas-y-tablas/colgroup-y-accesibilidad-tablas": {
    lead: "Agrupar columnas con <colgroup> y <col> ordena la estructura de la tabla, mientras que envolver tablas anchas en regiones desplazables mantiene la accesibilidad en móviles.",
    blocks: [
      { type: "h2", text: "1. <colgroup> y <col>: describir columnas" },
      {
        type: "p",
        text: "Justo después de <caption> y antes de <thead> puedes declarar un <colgroup> con elementos vacíos <col>. Cada <col> representa una columna (o varias si usas span=\"2\") para aplicar clases o anchos de columna desde un único punto."
      },
      {
        type: "code",
        filename: "colgroup-ejemplo.html",
        text: `<table>
  <caption id="tabla-precios">Comparativa de planes</caption>
  <colgroup>
    <col class="col-concepto">
    <col span="2" class="col-importes">
  </colgroup>
  <thead>
    <tr>
      <th scope="col">Prestación</th>
      <th scope="col">Básico</th>
      <th scope="col">Pro</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Copias diarias</th>
      <td>No</td>
      <td>Sí</td>
    </tr>
  </tbody>
</table>`
      },
      { type: "h2", text: "2. Tablas anchas y accesibilidad moderna" },
      {
        type: "ul",
        items: [
          "Evita el atributo obsoleto summary=\"...\" en <table>; usa <caption> (y texto de apoyo fuera si hace falta).",
          "En pantallas estrechas, envuelve la tabla en un <div> con desplazamiento horizontal, role=\"region\", tabindex=\"0\" y aria-labelledby apuntando al id del <caption> para que usuarios de teclado puedan hacer scroll con las flechas.",
          "Evita romper la semántica aplicando display: block directamente sobre <table> o <tr>, ya que algunos lectores de pantalla pierden la navegación por celdas."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Un elemento <col> es un elemento vacío (void element): nunca lleva etiqueta de cierre </col>."
      }
    ],
    summary: [
      "<colgroup> y <col> (con o sin span) se colocan después de <caption> y antes de <thead>.",
      "El atributo summary en <table> está obsoleto; emplea <caption> para describir la tabla.",
      "Para scroll horizontal accesible en móvil usa un contenedor con role=\"region\", tabindex=\"0\" y aria-labelledby."
    ],
    exercises: {
      topicId: "listas-y-tablas/colgroup-y-accesibilidad-tablas",
      quiz: {
        title: "<colgroup> y accesibilidad en tablas",
        questions: [
          {
            prompt: "¿Dónde se coloca <colgroup> dentro de <table>?",
            options: [
              "Después de <caption> y antes de <thead>",
              "Dentro de <thead> envolviendo a los <th>",
              "Al final de la tabla, debajo de <tfoot>"
            ],
            correctIndex: 0,
            explanation: "El modelo de contenido de <table> sitúa <colgroup> entre <caption> y <thead>."
          },
          {
            prompt: "¿Por qué se añade tabindex=\"0\" y role=\"region\" al <div> que envuelve una tabla con scroll horizontal?",
            options: [
              "Para convertir todas las celdas en enlaces",
              "Para que quien navega solo con teclado pueda enfocar el área y desplazarla con las flechas",
              "Para ocultar la tabla en lectores de pantalla"
            ],
            correctIndex: 1,
            explanation: "Sin tabindex=\"0\", un contenedor con overflow horizontal no recibe foco de teclado."
          }
        ]
      },
      order: {
        title: "Orden de hijos dentro de <table>",
        instruction: "Ordena estos cuatro bloques según la especificación HTML.",
        items: [
          "  <thead><tr><th scope=\"col\">A</th><th scope=\"col\">B</th></tr></thead>",
          "  <colgroup><col><col></colgroup>",
          "  <tbody><tr><td>1</td><td>2</td></tr></tbody>\n</table>",
          "<table>\n  <caption>Datos</caption>"
        ],
        correctOrder: [3, 1, 0, 2],
        explanation: "Primero <table> y <caption>, luego <colgroup>, después <thead> y finalmente <tbody>."
      },
      detective: {
        title: "<colgroup> fuera de lugar",
        symptom: "El validador indica que <colgroup> no está permitido después de <tbody>.",
        lines: [
          "<table>",
          "  <caption>Métricas</caption>",
          "  <thead><tr><th scope=\"col\">Día</th><th scope=\"col\">Visitas</th></tr></thead>",
          "  <tbody><tr><td>Lunes</td><td>450</td></tr></tbody>",
          "  <colgroup><col><col></colgroup>",
          "</table>"
        ],
        bugLineIndex: 4,
        hint: "Comprueba en qué orden deben ir <caption>, <colgroup> y <thead>.",
        fixes: [
          "Mover <colgroup><col><col></colgroup> justo después de <caption> y antes de <thead>",
          "Cambiar <colgroup> por <tfoot>",
          "Eliminar <caption>"
        ],
        correctFixIndex: 0,
        explanation: "<colgroup> solo puede aparecer tras <caption> (si existe) y antes de <thead>/<tbody>."
      },
      lab: {
        title: "Moderniza la tabla con <colgroup> y región accesible",
        instruction: "Quita el atributo obsoleto summary de <table>, añade <caption id=\"titulo-planes\"> al inicio, declara un <colgroup> con al menos 2 <col> antes de <thead> y configura el <div> contenedor con role=\"region\", tabindex=\"0\" y aria-labelledby=\"titulo-planes\".",
        initialCode: `<div>
  <table summary="Comparativa de planes">
    <thead>
      <tr>
        <th scope="col">Característica</th>
        <th scope="col">Básico</th>
        <th scope="col">Pro</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Soporte</th>
        <td>Correo</td>
        <td>24/7</td>
      </tr>
    </tbody>
  </table>
</div>`,
        rules: [
          { label: "Sin atributo obsoleto summary en <table>", type: "forbidSelector", selector: "table[summary]" },
          { label: "<caption> con id=\"titulo-planes\" como primer hijo de <table>", type: "attr", selector: "table > caption:first-child", attr: "id", value: "titulo-planes" },
          { label: "Incluye <colgroup> con al menos 2 <col>", type: "countAtLeast", selector: "table > colgroup > col", min: 2 },
          { label: "El <div> tiene role=\"region\", tabindex=\"0\" y aria-labelledby=\"titulo-planes\"", type: "attr", selector: "div[role=\"region\"][tabindex=\"0\"]", attr: "aria-labelledby", value: "titulo-planes" }
        ],
        hints: [
          "Añade role=\"region\" tabindex=\"0\" aria-labelledby=\"titulo-planes\" en <div> y quita summary de <table>.",
          "Pon <caption id=\"titulo-planes\">Comparativa de planes</caption> seguido de <colgroup><col><col span=\"2\"></colgroup>."
        ],
        solution: `<div role="region" tabindex="0" aria-labelledby="titulo-planes">
  <table>
    <caption id="titulo-planes">Comparativa de planes</caption>
    <colgroup>
      <col>
      <col span="2">
    </colgroup>
    <thead>
      <tr>
        <th scope="col">Característica</th>
        <th scope="col">Básico</th>
        <th scope="col">Pro</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Soporte</th>
        <td>Correo</td>
        <td>24/7</td>
      </tr>
    </tbody>
  </table>
</div>`,
        solutionNote: "Has eliminado atributos heredados y dotado a la tabla de agrupación de columnas y desplazamiento accesible."
      }
    }
  },

  "listas-y-tablas/reto-de-marcado": {
    lead: "Cierre de sección: combina una tabla de tarifas accesible —con caption, colgroup, scope, colspan y tfoot— junto a un glosario con <dl>.",
    blocks: [
      { type: "h2", text: "Cuándo elegir lista o tabla" },
      {
        type: "ul",
        items: [
          "Lista simple (<ul> / <ol>): ítems unidimensionales o secuencias ordenadas con <li>.",
          "Lista de descripción (<dl>): pares término-valor con <dt> y <dd>.",
          "Tabla (<table>): matriz bidimensional con encabezados <th scope=\"...\">, <caption> y grupos semánticos."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "En el Laboratorio final recuerda mantener <table> completo con <thead>, <tbody> y <tfoot> y revisar que cada fila conserve el mismo número total de columnas."
      }
    ],
    summary: [
      "Usa cada estructura según la forma real de los datos: <ul>/<ol>, <dl> o <table>.",
      "Una tabla lista para producción une <caption>, <colgroup>, <thead>, <tbody>, <tfoot>, scope y región desplazable."
    ],
    exercises: {
      topicId: "listas-y-tablas/reto-de-marcado",
      quiz: {
        title: "Repaso integral de listas y tablas",
        questions: [
          {
            prompt: "¿Qué estructura HTML representa mejor una lista de especificaciones «Peso: 180 g / Batería: 4000 mAh / Color: Azul»?",
            options: [
              "<ol> con atributos start y reversed",
              "<dl> con <dt> para cada propiedad y <dd> para su valor",
              "<table> sin <caption> ni <th>"
            ],
            correctIndex: 1,
            explanation: "Los pares propiedad-valor simples encajan de forma natural en <dl>, <dt> y <dd>."
          },
          {
            prompt: "En una tabla con región desplazable por teclado, ¿qué conecta al <div> contenedor con el título de la tabla?",
            options: [
              "aria-labelledby en el <div> apuntando al id de <caption>",
              "scope=\"colgroup\" en el <div>",
              "El atributo summary del <table>"
            ],
            correctIndex: 0,
            explanation: "aria-labelledby reutiliza el texto de <caption> para nombrar la región desplazable."
          }
        ]
      },
      order: {
        title: "Secuencia completa de tabla accesible",
        instruction: "Ordena las piezas desde el contenedor desplazable hasta el pie de tabla.",
        items: [
          "    <colgroup><col><col span=\"2\"></colgroup>",
          "    <tbody><tr><th scope=\"row\">Base</th><td>10 €</td><td>100 €</td></tr></tbody>",
          "    <tfoot><tr><th scope=\"row\">Nota</th><td colspan=\"2\">IVA incluido</td></tr></tfoot>\n  </table>\n</div>",
          "<div role=\"region\" tabindex=\"0\" aria-labelledby=\"t1\">\n  <table>\n    <caption id=\"t1\">Tarifas</caption>",
          "    <thead><tr><th scope=\"col\">Plan</th><th scope=\"col\">Mes</th><th scope=\"col\">Año</th></tr></thead>"
        ],
        correctOrder: [3, 0, 4, 1, 2],
        explanation: "Contenedor + <table> + <caption> -> <colgroup> -> <thead> -> <tbody> -> <tfoot> y cierres."
      },
      detective: {
        title: "<caption> al final de la tabla",
        symptom: "El validador rechaza la ubicación de <caption> dentro de esta tabla.",
        lines: [
          "<table>",
          "  <thead><tr><th scope=\"col\">Plan</th><th scope=\"col\">Precio</th></tr></thead>",
          "  <tbody><tr><th scope=\"row\">Pro</th><td>15 €</td></tr></tbody>",
          "  <caption>Resumen de tarifas</caption>",
          "</table>"
        ],
        bugLineIndex: 3,
        hint: "<caption> no funciona como pie de tabla.",
        fixes: [
          "Mover <caption>Resumen de tarifas</caption> para que sea el primer hijo justo después de <table>",
          "Cambiar <caption> por <dd>",
          "Mover <thead> debajo de <tbody>"
        ],
        correctFixIndex: 0,
        explanation: "<caption> debe ser siempre el primer hijo directo de <table>."
      },
      lab: {
        title: "Reto integrador: tabla de tarifas y glosario",
        instruction: "Completa el <div> con role=\"region\", tabindex=\"0\" y aria-labelledby=\"tabla-tarifas\"; estructura la tabla con <caption id=\"tabla-tarifas\">, <colgroup> (mínimo 2 <col>), <thead> con 3 <th scope=\"col\">, <tbody> con 2 <th scope=\"row\"> y <td colspan=\"2\"> en Equipo, <tfoot> y un <dl> final con al menos 2 <dt>/<dd>.",
        initialCode: `<section>
  <h2>Comparativa</h2>
  <div>
    <table>
      <tr>
        <td>Plan</td>
        <td>Mensual</td>
        <td>Anual</td>
      </tr>
      <tr>
        <td>Inicial</td>
        <td>9 €</td>
        <td>90 €</td>
      </tr>
      <tr>
        <td>Equipo</td>
        <td>Precio a medida</td>
      </tr>
    </table>
  </div>
</section>`,
        rules: [
          { label: "Contenedor <div> con role=\"region\", tabindex=\"0\" y aria-labelledby=\"tabla-tarifas\"", type: "attr", selector: "div[role=\"region\"][tabindex=\"0\"]", attr: "aria-labelledby", value: "tabla-tarifas" },
          { label: "<caption id=\"tabla-tarifas\"> como primer hijo de <table>", type: "attr", selector: "table > caption:first-child", attr: "id", value: "tabla-tarifas" },
          { label: "Incluye <colgroup> con al menos 2 <col>", type: "countAtLeast", selector: "table > colgroup > col", min: 2 },
          { label: "3 encabezados <th scope=\"col\"> en <thead>", type: "countAtLeast", selector: "thead th[scope=\"col\"]", min: 3 },
          { label: "Al menos 2 encabezados <th scope=\"row\"> en <tbody>", type: "countAtLeast", selector: "tbody th[scope=\"row\"]", min: 2 },
          { label: "Celda combinada <td colspan=\"2\"> en <tbody>", type: "attr", selector: "tbody td[colspan]", attr: "colspan", value: "2" },
          { label: "Incluye fila de resumen en <tfoot>", type: "selector", selector: "table > tfoot > tr" },
          { label: "Contiene al menos 2 términos <dt> en <dl>", type: "countAtLeast", selector: "section dl dt", min: 2 },
          { label: "Contiene al menos 2 descripciones <dd> en <dl>", type: "countAtLeast", selector: "section dl dd", min: 2 }
        ],
        hints: [
          "Añade role=\"region\" tabindex=\"0\" aria-labelledby=\"tabla-tarifas\" al <div> y coloca <caption id=\"tabla-tarifas\"> y <colgroup> al inicio de <table>.",
          "Separa las filas en <thead>, <tbody> y <tfoot>, usando scope=\"col\", scope=\"row\" y colspan=\"2\" en Precio a medida.",
          "Debajo del <div> agrega un <dl> con dos pares <dt> y <dd>."
        ],
        solution: `<section>
  <h2>Comparativa</h2>
  <div role="region" tabindex="0" aria-labelledby="tabla-tarifas">
    <table>
      <caption id="tabla-tarifas">Tarifas del servicio</caption>
      <colgroup>
        <col>
        <col span="2">
      </colgroup>
      <thead>
        <tr>
          <th scope="col">Plan</th>
          <th scope="col">Mensual</th>
          <th scope="col">Anual</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Inicial</th>
          <td>9 €</td>
          <td>90 €</td>
        </tr>
        <tr>
          <th scope="row">Equipo</th>
          <td colspan="2">Precio a medida</td>
        </tr>
      </tbody>
      <tfoot>
        <tr>
          <th scope="row">Impuestos</th>
          <td colspan="2">IVA incluido</td>
        </tr>
      </tfoot>
    </table>
  </div>
  <dl>
    <dt>Facturación anual</dt>
    <dd>Incluye dos meses sin coste.</dd>
    <dt>Soporte</dt>
    <dd>Respuesta en menos de 24 horas.</dd>
  </dl>
</section>`,
        solutionNote: "¡Sección 5 superada! Dominas listas, pares de descripción y tablas accesibles de nivel profesional."
      }
    }
  }
};
