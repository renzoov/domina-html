import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC7_LESSONS: Record<string, LessonContent> = {
  "imagenes-multimedia-graficos/img-alt-y-dimensiones": {
    lead: "Incrustar una imagen con <img> parece trivial hasta que ves qué ocurre sin texto alternativo ni dimensiones: lectores de pantalla leyendo nombres de archivo y páginas enteras saltando mientras cargan.",
    visorHeading: "En el visor: alt informativo vs alt=\"\" decorativo",
    visorPresets: [
      {
        label: "Informativa + decorativa",
        note: "Observa en el árbol los atributos alt: la primera describe el gráfico; la segunda usa alt=\"\" para silenciarlo.",
        code: `<article>
  <h2>Informe de consumo solar</h2>
  <img
    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120'%3E%3Crect width='240' height='120' fill='%23193A8A'/%3E%3Ccircle cx='60' cy='60' r='32' fill='%23F06A43'/%3E%3Ctext x='110' y='66' fill='%23FAF4E8' font-family='sans-serif' font-size='18'%3E+42%25 Solar%3C/text%3E%3C/svg%3E"
    alt="Gráfico: la energía solar subió un 42 % en abril"
    width="240"
    height="120"
  >
  <p>
    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20'%3E%3Ccircle cx='10' cy='10' r='8' fill='%2395290D'/%3E%3C/svg%3E"
      alt=""
      width="20"
      height="20"
    >
    Datos verificados con medidores municipales.
  </p>
</article>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. El arte de escribir el atributo alt" },
      {
        type: "p",
        text: "<img> es un elemento vacío (sin cierre) cuyos dos atributos esenciales son src y alt. El atributo alt comunica la información o función de la imagen cuando no se ve —ya sea por usar lector de pantalla, por conexión lenta o por fallo al cargar el recurso—."
      },
      {
        type: "ul",
        items: [
          "Imagen informativa: describe el mensaje concreto de forma breve. Evita muletillas como «imagen de» o «foto de»; los lectores de pantalla ya anuncian que es una imagen.",
          "Imagen funcional (dentro de un <a> o <button>): describe la acción o destino (por ejemplo, alt=\"Ir a inicio\" en un logotipo enlazado).",
          "Imagen puramente decorativa (adornos, separadores, iconos repetitivos junto a un texto claro): escribe alt=\"\" (cadena vacía). Eso indica al lector de pantalla que la ignore.",
          "Nunca omitas el atributo alt: si falta, muchos lectores de pantalla leen en voz alta la ruta o el nombre del archivo (img_2026_final_v2.webp)."
        ]
      },
      { type: "h2", text: "2. Reservar espacio con width y height (adiós CLS)" },
      {
        type: "p",
        text: "Cuando añades width y height en píxeles enteros directamente en HTML (sin unidades px), el navegador calcula enseguida la proporción (aspect-ratio) antes de descargar la imagen. Combinado con CSS responsivo (img { max-width: 100%; height: auto; }), reserva el hueco exacto y evita el salto brusco de contenido llamado CLS (Cumulative Layout Shift)."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Omitir alt no equivale a alt=\"\". Sin atributo alt, la imagen se vuelve un error de accesibilidad y expone la URL del archivo al usuario."
      },
      { type: "h2", text: "3. Zonas clicables en una imagen: <map> y <area>" },
      {
        type: "p",
        text: "Un mapa de imagen convierte partes de una foto en enlaces: el atributo usemap=\"#nombre\" de <img> apunta a un <map name=\"nombre\">, y cada <area> define una zona con shape (rect, circle o poly), coords en píxeles y href. Cada <area> con href necesita su propio alt, porque es lo que anuncia el lector de pantalla."
      },
      {
        type: "code",
        filename: "mapa-imagen.html",
        text: `<img src="plano-campus.png" alt="Plano del campus" width="600" height="400" usemap="#campus">
<map name="campus">
  <area shape="rect" coords="20,30,220,180" href="/biblioteca" alt="Biblioteca">
  <area shape="circle" coords="420,200,60" href="/cafeteria" alt="Cafetería">
</map>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Las coordenadas son píxeles fijos y no se adaptan cuando la imagen cambia de tamaño. Para planos o infografías adaptables suele ser mejor un SVG inline con enlaces <a> dentro, o una lista de enlaces junto a la imagen."
      }
    ],
    summary: [
      "<img> siempre debe llevar atributo alt: texto útil si aporta información o alt=\"\" si es decorativa.",
      "Si una imagen envuelve un enlace o botón, su alt describe la acción.",
      "Declarar width y height intrínsecos en HTML permite al navegador reservar espacio y prevenir saltos visuales (CLS).",
      "<map> y <area> crean zonas clicables en una imagen; cada <area> con href necesita su propio alt."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/img-alt-y-dimensiones",
      quiz: {
        title: "Accesibilidad y dimensiones en <img>",
        questions: [
          {
            prompt: "Tienes un icono decorativo al lado del texto «Descargar PDF» dentro de un botón. ¿Qué valor debe llevar alt en ese <img>?",
            options: [
              "No poner el atributo alt",
              "alt=\"\"",
              "alt=\"Icono de archivo rojo decorativo\""
            ],
            correctIndex: 1,
            explanation: "El texto del botón ya comunica la acción; usar alt=\"\" evita que el lector de pantalla repita ruido innecesario."
          },
          {
            prompt: "¿Para qué sirve poner width y height en <img> aunque CSS luego escale la imagen al 100% del contenedor?",
            options: [
              "Para que el navegador calcule la relación de aspecto de inmediato y reserve espacio sin saltos (CLS)",
              "Para comprimir automáticamente el archivo JPEG",
              "Para que la imagen pueda abrirse en pantalla completa"
            ],
            correctIndex: 0,
            explanation: "Los navegadores modernos derivan aspect-ratio a partir de width y height HTML antes de recibir los píxeles."
          },
          {
            prompt: "En un mapa de imagen, ¿qué necesita cada <area> que tenga href?",
            options: [
              "Un atributo alt que describa el destino del enlace",
              "Un atributo title obligatorio",
              "Un <figcaption> propio"
            ],
            correctIndex: 0,
            explanation: "Cada zona es un enlace; su alt es el texto que lee la tecnología de apoyo."
          }
        ]
      },
      order: {
        title: "Construye una etiqueta <img> completa",
        instruction: "Ordena las partes para escribir una etiqueta <img> accesible y con reserva de espacio.",
        items: [
          "  width=\"800\" height=\"500\">",
          "  alt=\"Puente romano iluminado al anochecer\"",
          "<img",
          "  src=\"/fotos/puente.jpg\""
        ],
        correctOrder: [2, 3, 1, 0],
        explanation: "La apertura <img contiene la fuente src, la descripción alt y las dimensiones width/height antes de cerrar >."
      },
      detective: {
        title: "Salto visual y texto alternativo ausente",
        symptom: "El lector de pantalla lee «banner_v3_final.jpg» y el párrafo de abajo salta hacia abajo cuando termina de descargarse la foto.",
        lines: [
          "<article>",
          "  <h2>Ruta de senderismo</h2>",
          "  <img src=\"/img/banner_v3_final.jpg\">",
          "  <p>Salida a las 8:00 desde la plaza.</p>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Fíjate en qué dos cosas le faltan a la etiqueta <img> de la línea 3.",
        fixes: [
          "Añadir alt descriptivo, width y height: <img src=\"/img/banner_v3_final.jpg\" alt=\"Sendero de pinos al amanecer\" width=\"1200\" height=\"675\">",
          "Añadir </img> al final",
          "Cambiar <article> por <div>"
        ],
        correctFixIndex: 0,
        explanation: "Sin alt se lee el nombre de archivo y sin width/height el navegador no conoce la altura hasta descargar la imagen."
      },
      lab: {
        title: "Configura imagen principal y adorno decorativo",
        instruction: "Completa la imagen .hero con un alt descriptivo, width y height; y añade alt=\"\" vacío a la imagen decorativa .adorno.",
        initialCode: `<section>
  <img class="hero" src="/img/taller.jpg">
  <p><img class="adorno" src="/img/estrella.svg"> Nuevo curso presencial.</p>
</section>`,
        rules: [
          { label: "La imagen .hero tiene alt descriptivo no vacío", type: "attr", selector: "img.hero", attr: "alt" },
          { label: "La imagen .hero reserva width", type: "attr", selector: "img.hero", attr: "width" },
          { label: "La imagen .hero reserva height", type: "attr", selector: "img.hero", attr: "height" },
          { label: "La imagen .adorno usa alt=\"\" decorativo", type: "attr", selector: "img.adorno", attr: "alt", value: "" }
        ],
        hints: [
          "En img.hero agrega alt=\"Mesa de trabajo del taller\" width=\"900\" height=\"600\".",
          "En img.adorno agrega alt=\"\" (y opcionalmente width/height)."
        ],
        solution: `<section>
  <img class="hero" src="/img/taller.jpg" alt="Mesa de trabajo del taller de carpintería" width="900" height="600">
  <p><img class="adorno" src="/img/estrella.svg" alt="" width="16" height="16"> Nuevo curso presencial.</p>
</section>`,
        solutionNote: "Has diferenciado perfectamente una imagen con contenido (alt descriptivo) de un adorno visual (alt=\"\")."
      }
    }
  },

  "imagenes-multimedia-graficos/imagenes-adaptables-srcset-sizes": {
    lead: "Enviar una foto de 2400 píxeles a un teléfono de 360 píxeles desperdicia megabytes y batería. Con srcset y sizes le das al navegador un menú de resoluciones para que elija el archivo exacto.",
    blocks: [
      { type: "h2", text: "1. Cambio de resolución con descriptores w y sizes" },
      {
        type: "p",
        text: "Cuando una misma foto solo cambia de tamaño según el ancho de pantalla, usa srcset con descriptores de ancho real (400w, 800w, 1200w) junto con sizes para indicar cuánto espacio ocupará la imagen en la maquetación."
      },
      {
        type: "code",
        filename: "srcset-sizes.html",
        text: `<img
  src="/img/ciudad-800.jpg"
  srcset="/img/ciudad-400.jpg 400w,
          /img/ciudad-800.jpg 800w,
          /img/ciudad-1400.jpg 1400w"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
  alt="Vista panorámica del casco histórico"
  width="800"
  height="533"
>`
      },
      { type: "h2", text: "2. Cómo decide el navegador" },
      {
        type: "ul",
        items: [
          "Lee sizes de izquierda a derecha y toma la primera condición que se cumple (si ninguna coincide, usa el valor final sin media query, aquí 600px).",
          "Multiplica ese tamaño calculado por la densidad de píxeles del dispositivo (DPR, por ejemplo 2x en pantallas Retina) y busca en srcset el archivo más cercano sin quedarse corto.",
          "Conserva siempre src como respaldo para navegadores antiguos o entornos restringidos."
        ]
      },
      { type: "h2", text: "3. Descriptores de densidad (1x, 2x) para iconos o miniaturas fijas" },
      {
        type: "p",
        text: "Si una imagen mide siempre lo mismo en CSS (por ejemplo, un avatar de 48×48 px), no hace falta sizes: basta srcset=\"avatar-48.png 1x, avatar-96.png 2x\"."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "No mezcles descriptores w y x en el mismo atributo srcset, y recuerda que si usas descriptores w, debes incluir sizes (salvo el caso especial de loading=\"lazy\" con sizes=\"auto\" en navegadores compatibles)."
      }
    ],
    summary: [
      "srcset con descriptores w lista archivos candidatos y su ancho real en píxeles.",
      "sizes informa al navegador qué ancho en pantalla tendrá la imagen según el viewport.",
      "Para imágenes de tamaño CSS fijo, puedes usar descriptores de densidad 1x y 2x sin sizes."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/imagenes-adaptables-srcset-sizes",
      quiz: {
        title: "Dominar srcset y sizes",
        questions: [
          {
            prompt: "En sizes=\"(max-width: 600px) 100vw, 50vw\", ¿qué significa 50vw cuando la ventana mide 1200 px?",
            options: [
              "Que la imagen ocupará la mitad del ancho del viewport (600 px)",
              "Que el archivo pesa 50 kilobytes",
              "Que la imagen se rotará 50 grados"
            ],
            correctIndex: 0,
            explanation: "50vw equivale al 50 % del ancho del viewport: si no se cumple max-width: 600px, el navegador estima que el hueco mide 600 px (multiplicado por DPR)."
          },
          {
            prompt: "¿Cuándo conviene usar descriptores 1x y 2x en srcset en lugar de 400w / 800w?",
            options: [
              "Cuando la imagen tiene siempre un ancho fijo en CSS (por ejemplo un logotipo de 120 px) y solo varía la densidad de pantalla",
              "Cuando el recorte cambia de vertical a horizontal",
              "Siempre que la imagen sea un SVG"
            ],
            correctIndex: 0,
            explanation: "Los descriptores x sirven para tamaño fijo con distinta densidad DPR; los descriptores w brillan cuando el tamaño cambia con el ancho de pantalla."
          }
        ]
      },
      order: {
        title: "Evaluación de condiciones en sizes",
        instruction: "Ordena las líneas de este <img> adaptable empezando por la apertura y src, luego srcset/sizes y al final alt y dimensiones.",
        items: [
          "  sizes=\"(max-width: 700px) 100vw, 50vw\"",
          "  alt=\"Puerto pesquero al alba\" width=\"800\" height=\"500\">",
          "<img src=\"/puerto-800.jpg\"",
          "  srcset=\"/puerto-400.jpg 400w, /puerto-800.jpg 800w\""
        ],
        correctOrder: [2, 3, 0, 1],
        explanation: "src actúa de base, srcset ofrece las variantes w, sizes indica el espacio ocupado y alt/dimensiones cierran el elemento."
      },
      detective: {
        title: "srcset con sintaxis inválida mezclada",
        symptom: "El navegador ignora los candidatos de resolución y descarga solo la imagen por defecto.",
        lines: [
          "<img",
          "  src=\"/img/bosque-800.jpg\"",
          "  srcset=\"/img/bosque-400.jpg 400px, /img/bosque-800.jpg 800px\"",
          "  sizes=\"(max-width: 600px) 100vw, 600px\"",
          "  alt=\"Bosque de niebla\" width=\"800\" height=\"533\">"
        ],
        bugLineIndex: 2,
        hint: "Mira con lupa la unidad escrita después de 400 y 800 en srcset.",
        fixes: [
          "Cambiar px por w: srcset=\"/img/bosque-400.jpg 400w, /img/bosque-800.jpg 800w\"",
          "Borrar alt",
          "Cambiar 100vw por 100w en sizes"
        ],
        correctFixIndex: 0,
        explanation: "En srcset se usa el descriptor de ancho w (no px); px se usa en sizes."
      },
      lab: {
        title: "Prepara una imagen adaptable con srcset y sizes",
        instruction: "Añade a la imagen los atributos srcset (con candidatos en w), sizes, alt descriptivo, width y height.",
        initialCode: `<img src="/img/montana-800.jpg">`,
        rules: [
          { label: "Incluye atributo src", type: "attr", selector: "img", attr: "src" },
          { label: "Incluye srcset con variantes", type: "attr", selector: "img", attr: "srcset" },
          { label: "Incluye atributo sizes", type: "attr", selector: "img", attr: "sizes" },
          { label: "Tiene alt descriptivo", type: "attr", selector: "img", attr: "alt" },
          { label: "Declara width y height", type: "attr", selector: "img[width][height]", attr: "width" }
        ],
        hints: [
          "Añade srcset=\"/img/montana-400.jpg 400w, /img/montana-800.jpg 800w, /img/montana-1200.jpg 1200w\".",
          "Añade sizes=\"(max-width: 640px) 100vw, 50vw\", alt=\"Cordillera nevada\", width=\"800\" y height=\"500\"."
        ],
        solution: `<img
  src="/img/montana-800.jpg"
  srcset="/img/montana-400.jpg 400w, /img/montana-800.jpg 800w, /img/montana-1200.jpg 1200w"
  sizes="(max-width: 640px) 100vw, 50vw"
  alt="Cordillera nevada al amanecer"
  width="800"
  height="500"
>`,
        solutionNote: "Con srcset en w y sizes, cada dispositivo descargará solo el ancho que necesita."
      }
    }
  },

  "imagenes-multimedia-graficos/picture-y-formatos-modernos": {
    lead: "Mientras srcset deja al navegador elegir tamaño libremente, <picture> te da el volante absoluto: sirve formatos modernos como AVIF o WebP con respaldo automático, o cambia por completo el recorte según la pantalla.",
    blocks: [
      { type: "h2", text: "1. Caso 1: formatos modernos (AVIF y WebP) con respaldo" },
      {
        type: "p",
        text: "El navegador recorre los <source> de arriba abajo y se queda con el primero cuyo atributo type reconozca. Al final siempre debe vivir un <img> obligatorio: es quien realmente dibuja la imagen, aporta el atributo alt y funciona como respaldo si ningún <source> aplica."
      },
      {
        type: "code",
        filename: "formatos-modernos.html",
        text: `<picture>
  <source srcset="/img/plaza.avif" type="image/avif">
  <source srcset="/img/plaza.webp" type="image/webp">
  <img src="/img/plaza.jpg" alt="Plaza mayor al mediodía" width="960" height="640">
</picture>`
      },
      { type: "h2", text: "2. Caso 2: dirección de arte con media" },
      {
        type: "p",
        text: "A veces una foto panorámica horizontal se vuelve minúscula en móvil. Con el atributo media en <source> puedes entregar un recorte vertical en teléfonos y la toma abierta en escritorio:"
      },
      {
        type: "code",
        filename: "direccion-arte.html",
        text: `<picture>
  <source media="(min-width: 800px)" srcset="/img/estudio-panoramico.jpg" width="1200" height="600">
  <img src="/img/estudio-vertical.jpg" alt="Mesa de diseño del estudio" width="600" height="800">
</picture>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "El elemento <img> dentro de <picture> no es opcional, nunca va el primero y es el único que lleva alt. Los atributos de estilo CSS también deben apuntar a img (no a picture)."
      }
    ],
    summary: [
      "<picture> envuelve cero o más <source> seguidos siempre por un <img> final obligatorio.",
      "Usa type=\"image/avif\" y type=\"image/webp\" ordenados del formato más eficiente al más compatible.",
      "Usa media=\"(...)\" cuando necesites dirección de arte (recortes o proporciones distintas por tamaño de pantalla)."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/picture-y-formatos-modernos",
      quiz: {
        title: "Uso de <picture> y <source>",
        questions: [
          {
            prompt: "Dentro de <picture>, ¿dónde se coloca el atributo alt?",
            options: [
              "En cada etiqueta <source>",
              "En el elemento <img> final dentro de <picture>",
              "En la etiqueta de apertura <picture alt=\"...\">"
            ],
            correctIndex: 1,
            explanation: "<picture> y <source> solo seleccionan qué recurso cargar; el elemento real que representa la imagen en el DOM es el <img>."
          },
          {
            prompt: "¿En qué orden debes listar los formatos dentro de <picture>?",
            options: [
              "JPEG primero, luego WebP y al final AVIF",
              "Primero el más moderno/compacto (AVIF), después WebP y por último el respaldo universal en <img> (JPEG/PNG)",
              "El orden no importa porque el navegador descarga todos y compara pesos"
            ],
            correctIndex: 1,
            explanation: "El navegador elige el primer <source> que soporta; si pusieras JPEG arriba, nunca usaría AVIF ni WebP."
          }
        ]
      },
      order: {
        title: "Orden de prioridad en <picture>",
        instruction: "Ordena las etiquetas para priorizar AVIF, luego WebP y dejar JPEG como respaldo en <img>.",
        items: [
          "  <img src=\"/foto.jpg\" alt=\"Faro sobre el acantilado\" width=\"800\" height=\"500\">",
          "<picture>",
          "  <source srcset=\"/foto.webp\" type=\"image/webp\">",
          "</picture>",
          "  <source srcset=\"/foto.avif\" type=\"image/avif\">"
        ],
        correctOrder: [1, 4, 2, 0, 3],
        explanation: "<picture> evalúa AVIF primero, luego WebP y finalmente recurre al <img> JPEG."
      },
      detective: {
        title: "Nadie ve la versión AVIF ni el alt funciona",
        symptom: "El navegador siempre carga la imagen JPEG de respaldo e ignora los formatos modernos.",
        lines: [
          "<picture>",
          "  <img src=\"/img/cafe.jpg\" alt=\"Taza de café\" width=\"600\" height=\"400\">",
          "  <source srcset=\"/img/cafe.avif\" type=\"image/avif\">",
          "  <source srcset=\"/img/cafe.webp\" type=\"image/webp\">",
          "</picture>"
        ],
        bugLineIndex: 1,
        hint: "Observa la posición de <img> respecto a las etiquetas <source>.",
        fixes: [
          "Mover <img> al final, después de todos los <source>",
          "Quitar el atributo type de los <source>",
          "Cambiar <picture> por <figure>"
        ],
        correctFixIndex: 0,
        explanation: "En <picture>, los <source> deben preceder siempre al elemento <img> de respaldo."
      },
      lab: {
        title: "Sirve AVIF y WebP con respaldo JPEG",
        instruction: "Crea un <picture> que ofrezca <source> en image/avif, luego <source> en image/webp y al final un <img> JPEG con alt, width y height.",
        initialCode: `<picture>
  <img src="/img/teatro.jpg">
</picture>`,
        rules: [
          { label: "Tiene <source type=\"image/avif\"> dentro de <picture>", type: "attr", selector: "picture > source[type=\"image/avif\"]", attr: "srcset" },
          { label: "Tiene <source type=\"image/webp\"> dentro de <picture>", type: "attr", selector: "picture > source[type=\"image/webp\"]", attr: "srcset" },
          { label: "El <img> final viene después de los <source>", type: "selector", selector: "picture > source + img" },
          { label: "El <img> tiene alt descriptivo, width y height", type: "attr", selector: "picture > img[width][height]", attr: "alt" }
        ],
        hints: [
          "Encima de <img> añade <source srcset=\"/img/teatro.avif\" type=\"image/avif\"> y <source srcset=\"/img/teatro.webp\" type=\"image/webp\">.",
          "Completa <img> con alt=\"Fachada del teatro histórico\" width=\"900\" height=\"600\"."
        ],
        solution: `<picture>
  <source srcset="/img/teatro.avif" type="image/avif">
  <source srcset="/img/teatro.webp" type="image/webp">
  <img src="/img/teatro.jpg" alt="Fachada del teatro histórico" width="900" height="600">
</picture>`,
        solutionNote: "Los navegadores modernos descargarán AVIF o WebP automáticamente y los antiguos usarán el JPEG sin romper nada."
      }
    }
  },

  "imagenes-multimedia-graficos/rendimiento-loading-fetchpriority": {
    lead: "El rendimiento de carga ya no depende solo de JavaScript: con tres atributos nativos en <img> le dices al navegador qué foto es urgente al abrir la página y cuáles pueden esperar al scroll.",
    blocks: [
      { type: "h2", text: "1. Diferir lo que queda abajo: loading=\"lazy\"" },
      {
        type: "p",
        text: "Con loading=\"lazy\", las imágenes situadas muy por debajo del área visible inicial no se descargan hasta que la persona se acerca a ellas haciendo scroll. Ahorra datos y evita saturar la red al arrancar."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Nunca pongas loading=\"lazy\" en la imagen principal visible arriba al cargar (el LCP o Largest Contentful Paint). Retrasa su descarga hasta que termina el layout inicial y empeora la velocidad percibida."
      },
      { type: "h2", text: "2. Prioridad de red con fetchpriority" },
      {
        type: "p",
        text: "El atributo fetchpriority (estándar en HTML Living Standard) admite \"high\", \"low\" o \"auto\". Si tu página tiene una foto protagonista arriba (hero), fetchpriority=\"high\" indica al navegador que la descargue con máxima prioridad por delante de iconos o recursos secundarios."
      },
      { type: "h2", text: "3. Decodificación asíncrona con decoding=\"async\"" },
      {
        type: "p",
        text: "Con decoding=\"async\" permites que el navegador decodifique los píxeles de imágenes secundarias fuera del hilo de renderizado del texto, evitando micro-tirones al mostrar galerías extensas."
      },
      {
        type: "code",
        filename: "rendimiento-imagenes.html",
        text: `<!-- Imagen principal visible al entrar (LCP) -->
<img
  src="/img/portada.webp"
  alt="Vista del observatorio astronómico"
  width="1200"
  height="675"
  fetchpriority="high"
>

<!-- Imagen inferior fuera de pantalla -->
<img
  src="/img/telescopio.webp"
  alt="Detalle de la cúpula metálica"
  width="800"
  height="533"
  loading="lazy"
  decoding="async"
>`
      }
    ],
    summary: [
      "Usa fetchpriority=\"high\" (y nunca loading=\"lazy\") en la imagen hero visible al instante.",
      "Usa loading=\"lazy\" en imágenes situadas debajo del primer pantallazo.",
      "decoding=\"async\" ayuda a que las imágenes secundarias no bloqueen el pintado del resto de la página."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/rendimiento-loading-fetchpriority",
      quiz: {
        title: "Prioridades nativas de imagen",
        questions: [
          {
            prompt: "¿Qué combinación es mejor para la foto gigante de portada visible nada más abrir la web (LCP)?",
            options: [
              "loading=\"lazy\" y fetchpriority=\"low\"",
              "Sin loading=\"lazy\" (carga eager por defecto) y fetchpriority=\"high\"",
              "decoding=\"sync\" y loading=\"lazy\""
            ],
            correctIndex: 1,
            explanation: "La imagen LCP debe descargarse cuanto antes; fetchpriority=\"high\" acelera su petición y omitir lazy evita esperas."
          },
          {
            prompt: "¿Qué hace loading=\"lazy\" en una galería situada al final de un artículo largo?",
            options: [
              "Borra las imágenes si no tienen alt",
              "Pospone la descarga de esas imágenes hasta que el usuario se acerque a ellas al desplazarse",
              "Reduce la resolución a la mitad"
            ],
            correctIndex: 1,
            explanation: "Lazy loading aplaza la petición de red hasta que la imagen está próxima al viewport."
          }
        ]
      },
      order: {
        title: "Prioridad de descarga de una página",
        instruction: "Ordena estas imágenes desde la de mayor urgencia al cargar hasta la diferida al final de la página.",
        items: [
          "<img src=\"/galeria-pie.webp\" alt=\"Mapa\" loading=\"lazy\" decoding=\"async\" width=\"600\" height=\"400\">",
          "<img src=\"/hero.webp\" alt=\"Portada\" fetchpriority=\"high\" width=\"1200\" height=\"600\">",
          "<img src=\"/secundaria.webp\" alt=\"Detalle\" fetchpriority=\"low\" width=\"600\" height=\"400\">"
        ],
        correctOrder: [1, 2, 0],
        explanation: "Primero se prioriza la portada (high), luego elementos secundarios visibles y por último las imágenes diferidas con lazy."
      },
      detective: {
        title: "LCP lento en la imagen de cabecera",
        symptom: "La auditoría de rendimiento avisa que la imagen principal arriba del todo tarda mucho en aparecer porque espera a que termine el cálculo de visibilidad.",
        lines: [
          "<section class=\"hero\">",
          "  <h1>Festival de Cine</h1>",
          "  <img src=\"/img/cartel-principal.webp\" alt=\"Cartel del festival\" width=\"1200\" height=\"675\" loading=\"lazy\">",
          "</section>"
        ],
        bugLineIndex: 2,
        hint: "Revisa el atributo de carga en la imagen hero de la línea 3.",
        fixes: [
          "Quitar loading=\"lazy\" y añadir fetchpriority=\"high\"",
          "Cambiar alt por título vacío",
          "Quitar width y height"
        ],
        correctFixIndex: 0,
        explanation: "Las imágenes above-the-fold nunca deben llevar loading=\"lazy\"; usar fetchpriority=\"high\" mejora el LCP."
      },
      lab: {
        title: "Optimiza portada y galería",
        instruction: "Configura .hero con fetchpriority=\"high\" (sin loading=\"lazy\") y configura .galeria con loading=\"lazy\" y decoding=\"async\". Ambas deben mantener alt, width y height.",
        initialCode: `<section>
  <img class="hero" src="/img/portada.webp" alt="Portada del museo" width="1200" height="630" loading="lazy">
  <img class="galeria" src="/img/sala-4.webp" alt="Sala de esculturas" width="800" height="533">
</section>`,
        rules: [
          { label: ".hero tiene fetchpriority=\"high\"", type: "attr", selector: "img.hero", attr: "fetchpriority", value: "high" },
          { label: ".hero NO usa loading=\"lazy\"", type: "forbidSelector", selector: "img.hero[loading=\"lazy\"]" },
          { label: ".galeria usa loading=\"lazy\"", type: "attr", selector: "img.galeria", attr: "loading", value: "lazy" },
          { label: ".galeria usa decoding=\"async\"", type: "attr", selector: "img.galeria", attr: "decoding", value: "async" }
        ],
        hints: [
          "En .hero borra loading=\"lazy\" y añade fetchpriority=\"high\".",
          "En .galeria añade loading=\"lazy\" y decoding=\"async\"."
        ],
        solution: `<section>
  <img class="hero" src="/img/portada.webp" alt="Portada del museo" width="1200" height="630" fetchpriority="high">
  <img class="galeria" src="/img/sala-4.webp" alt="Sala de esculturas" width="800" height="533" loading="lazy" decoding="async">
</section>`,
        solutionNote: "Excelente equilibrio: máxima prioridad arriba y carga diferida abajo."
      }
    }
  },

  "imagenes-multimedia-graficos/figure-y-figcaption": {
    lead: "No toda imagen necesita pie de foto, ni <figure> sirve solo para fotos: es el contenedor para cualquier contenido autocontenido —diagramas, código, citas o tablas— que lleva una leyenda explicativa.",
    blocks: [
      { type: "h2", text: "1. Cuándo usar <figure> y <figcaption>" },
      {
        type: "p",
        text: "<figure> representa contenido autónomo al que normalmente se hace referencia desde el texto principal («como muestra la Figura 2») y que podría moverse a un anexo sin romper la comprensión. Opcionalmente lleva un único <figcaption> como primer hijo o como último hijo."
      },
      {
        type: "code",
        filename: "figure-varios.html",
        text: `<figure>
  <img src="/img/esquema-dom.png" alt="Jerarquía de nodos desde html hasta p" width="720" height="400">
  <figcaption>Figura 1. Relación padre-hijo en un documento HTML mínimo.</figcaption>
</figure>

<figure>
  <pre><code>&lt;search&gt;&lt;input type="search"&gt;&lt;/search&gt;</code></pre>
  <figcaption>Ejemplo 1. Buscador nativo sin atributos ARIA adicionales.</figcaption>
</figure>`
      },
      { type: "h2", text: "2. Diferencia entre alt y <figcaption>" },
      {
        type: "ul",
        items: [
          "alt describe lo que aparece en la imagen para quien no puede verla (o cuando la imagen no carga).",
          "<figcaption> es visible para todos: aporta título, contexto, autoría o interpretación editorial.",
          "Evita copiar exactamente el mismo texto en alt y en <figcaption>; si el lector de pantalla lee ambos seguidos, escuchará la frase repetida dos veces."
        ]
      }
    ],
    summary: [
      "<figure> agrupa contenido autocontenido (fotos, diagramas, código, tablas o citas).",
      "<figcaption> proporciona el pie o título del bloque y debe ser primer o último hijo de <figure>.",
      "Complementa alt y <figcaption> sin duplicar exactamente la misma frase."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/figure-y-figcaption",
      quiz: {
        title: "Uso semántico de <figure>",
        questions: [
          {
            prompt: "¿Cuál de estos contenidos NO corresponde envolver en <figure>?",
            options: [
              "Un diagrama de arquitectura con su pie explicativo «Figura 1»",
              "Un bloque de código <pre><code> con un título «Listado 3» en <figcaption>",
              "El logotipo principal del sitio dentro de <header>"
            ],
            correctIndex: 2,
            explanation: "Un logotipo en la cabecera no es una figura autocontenida referenciable con pie editorial; <figure> es para ilustraciones, diagramas, citas o fragmentos con entidad propia."
          },
          {
            prompt: "¿Por qué conviene evitar que alt y <figcaption> tengan exactamente el mismo texto palabra por palabra?",
            options: [
              "Porque el navegador oculta la imagen si coinciden",
              "Porque los usuarios de lector de pantalla escucharían la misma frase repetida dos veces seguidas",
              "Porque HTML prohíbe poner alt dentro de <figure>"
            ],
            correctIndex: 1,
            explanation: "alt describe el contenido visual; <figcaption> añade contexto, autor o número de figura."
          }
        ]
      },
      order: {
        title: "Figura completa con leyenda",
        instruction: "Ordena las líneas para formar un <figure> válido con imagen y pie explicativo.",
        items: [
          "  <figcaption>Figura 2. Evolución anual de lluvias en la cuenca.</figcaption>",
          "<figure>",
          "  <img src=\"/lluvias.png\" alt=\"Gráfico de barras de lluvia mensual\" width=\"700\" height=\"420\">",
          "</figure>"
        ],
        correctOrder: [1, 2, 0, 3],
        explanation: "<figure> envuelve la imagen y cierra con <figcaption> como último hijo."
      },
      detective: {
        title: "Un pie de foto huérfano sin relación semántica",
        symptom: "El pie explicativo es un párrafo suelto desconectado de la imagen en el árbol de accesibilidad.",
        lines: [
          "<div class=\"imagen-con-pie\">",
          "  <img src=\"/img/observatorio.jpg\" alt=\"Cúpula del observatorio\" width=\"800\" height=\"500\">",
          "  <p class=\"pie\">Foto cortesía de Ana Ruiz.</p>",
          "</div>"
        ],
        bugLineIndex: 0,
        hint: "Hay una pareja de etiquetas nativas pensada exactamente para asociar un recurso con su leyenda.",
        fixes: [
          "Usar <figure> en lugar de <div class=\"imagen-con-pie\"> y <figcaption> en lugar de <p class=\"pie\">",
          "Cambiar alt por alt=\"\"",
          "Convertir <img> en <nav>"
        ],
        correctFixIndex: 0,
        explanation: "<figure> y <figcaption> vinculan semánticamente el pie editorial con la imagen."
      },
      lab: {
        title: "Vincula ilustración y leyenda con <figure>",
        instruction: "Envuelve la <img> en un <figure> y convierte el pie en un <figcaption> distinto del alt de la imagen.",
        initialCode: `<div class="foto">
  <img src="/img/mapa-metro.png" alt="Plano esquemático de tres líneas de metro" width="800" height="500">
  <p>Figura 1. Red de metro inaugurada en 2025.</p>
</div>`,
        rules: [
          { label: "Envuelve la imagen en <figure>", type: "selector", selector: "figure img" },
          { label: "Incluye <figcaption> dentro de <figure>", type: "selector", selector: "figure > figcaption" },
          { label: "La imagen mantiene alt no vacío", type: "attr", selector: "figure img", attr: "alt" },
          { label: "Elimina el <div class=\"foto\">", type: "forbidSelector", selector: "div.foto" }
        ],
        hints: [
          "Cambia <div class=\"foto\">...</div> por <figure>...</figure>.",
          "Cambia <p>...</p> por <figcaption>...</figcaption>."
        ],
        solution: `<figure>
  <img src="/img/mapa-metro.png" alt="Plano esquemático de tres líneas de metro" width="800" height="500">
  <figcaption>Figura 1. Red de metro inaugurada en 2025.</figcaption>
</figure>`,
        solutionNote: "Ahora el navegador y las tecnologías de asistencia asocian el pie directamente con la figura."
      }
    }
  },

  "imagenes-multimedia-graficos/audio-y-video-nativo": {
    lead: "HTML reproduce sonido y vídeo de forma nativa sin plugins: con <audio>, <video>, múltiples <source> y atributos como controls, poster o playsinline tienes control total de reproducción y experiencia.",
    blocks: [
      { type: "h2", text: "1. Anatomía de <video> y <audio>" },
      {
        type: "p",
        text: "Igual que <picture>, tanto <video> como <audio> aceptan varios <source> internos para que el navegador elija el primer códec compatible (por ejemplo WebM/VP9/Opus antes que MP4/H.264/AAC), más texto de respaldo al final por si el navegador no soporta reproducción."
      },
      {
        type: "code",
        filename: "multimedia-nativa.html",
        text: `<video controls playsinline poster="/media/portada-clase.jpg" preload="metadata" width="960" height="540">
  <source src="/media/clase.webm" type="video/webm">
  <source src="/media/clase.mp4" type="video/mp4">
  <p>Tu navegador no reproduce vídeo HTML5. <a href="/media/clase.mp4">Descarga el archivo MP4</a>.</p>
</video>

<audio controls preload="metadata">
  <source src="/media/entrevista.opus" type="audio/ogg; codecs=opus">
  <source src="/media/entrevista.mp3" type="audio/mpeg">
  <p>Descarga el audio en <a href="/media/entrevista.mp3">formato MP3</a>.</p>
</audio>`
      },
      { type: "h2", text: "2. Atributos clave y reglas de reproducción automática" },
      {
        type: "ul",
        items: [
          "controls (booleano): muestra los botones nativos de reproducir, volumen, línea de tiempo y pantalla completa. No lo omitas salvo que programes controles propios accesibles.",
          "poster: imagen previa que se muestra antes de pulsar reproducir en <video>.",
          "playsinline (booleano): evita que iOS Safari fuerce pantalla completa automáticamente al reproducir un vídeo integrado en el artículo.",
          "preload=\"metadata\": descarga solo duración y dimensiones al inicio sin gastar todo el ancho de banda.",
          "autoplay y muted: los navegadores modernos bloquean autoplay con sonido por defecto. Si necesitas un vídeo decorativo en bucle automático, requiere muted (y respeta a usuarios con sensibilidad al movimiento)."
        ]
      }
    ],
    summary: [
      "Incluye siempre controls para dar control de reproducción al usuario.",
      "Ofrece múltiples <source> con type específico y un enlace de descarga de respaldo dentro de la etiqueta.",
      "Usa poster, preload=\"metadata\" y playsinline para una carga y reproducción móvil limpias."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/audio-y-video-nativo",
      quiz: {
        title: "Reproductores nativos en HTML5",
        questions: [
          {
            prompt: "¿Por qué suele fallar <video autoplay> si no añades ningún otro atributo?",
            options: [
              "Porque los navegadores bloquean la reproducción automática con audio; suele requerir muted",
              "Porque <video> solo admite autoplay en archivos .gif",
              "Porque autoplay fue eliminado de HTML5"
            ],
            correctIndex: 0,
            explanation: "Las políticas modernas de los navegadores impiden sonido inesperado al abrir una pestaña; autoplay exige muted en la mayoría de los casos."
          },
          {
            prompt: "¿Qué hace el atributo playsinline en <video>?",
            options: [
              "Convierte el vídeo en un elemento de texto en línea",
              "Permite que en móviles (especialmente iOS) el vídeo se reproduzca dentro de su caja sin saltar obligado a pantalla completa",
              "Activa los subtítulos automáticamente"
            ],
            correctIndex: 1,
            explanation: "playsinline mantiene la reproducción integrada en el flujo de la página en dispositivos móviles."
          }
        ]
      },
      order: {
        title: "Estructura de un <video> con múltiples fuentes",
        instruction: "Ordena las líneas desde la apertura de <video> hasta su cierre.",
        items: [
          "  <p>Descarga el <a href=\"/demo.mp4\">vídeo</a>.</p>",
          "  <source src=\"/demo.webm\" type=\"video/webm\">",
          "</video>",
          "<video controls playsinline poster=\"/poster.jpg\" width=\"800\" height=\"450\">",
          "  <source src=\"/demo.mp4\" type=\"video/mp4\">"
        ],
        correctOrder: [3, 1, 4, 0, 2],
        explanation: "Primero <video> con sus atributos, luego los <source> de mayor a menor prioridad, el respaldo textual y finalmente </video>."
      },
      detective: {
        title: "El usuario no puede pausar ni iniciar el audio",
        symptom: "El reproductor de pódcast aparece invisible en la página y el visitante no tiene interfaz para escucharlo.",
        lines: [
          "<article>",
          "  <h2>Episodio 12: La web sin plugins</h2>",
          "  <audio preload=\"metadata\">",
          "    <source src=\"/audio/ep12.mp3\" type=\"audio/mpeg\">",
          "  </audio>",
          "</article>"
        ],
        bugLineIndex: 2,
        hint: "Sin cierto atributo booleano, el navegador no dibuja ningún reproductor visual para <audio>.",
        fixes: [
          "Añadir controls en <audio>: <audio controls preload=\"metadata\">",
          "Añadir poster=\"portada.jpg\" en <audio>",
          "Cambiar <source> por <track>"
        ],
        correctFixIndex: 0,
        explanation: "<audio> sin el atributo controls (y sin controles personalizados en JS) no muestra barra de reproducción en pantalla."
      },
      lab: {
        title: "Configura un reproductor de vídeo completo",
        instruction: "Completa el <video> con controls, playsinline, poster, width, height, dos <source> (video/webm y video/mp4) y un párrafo de respaldo.",
        initialCode: `<video>
  <source src="/media/taller.mp4" type="video/mp4">
</video>`,
        rules: [
          { label: "Incluye atributo booleano controls", type: "selector", selector: "video[controls]" },
          { label: "Incluye atributo booleano playsinline", type: "selector", selector: "video[playsinline]" },
          { label: "Tiene atributo poster", type: "attr", selector: "video", attr: "poster" },
          { label: "Declara width y height", type: "attr", selector: "video[width][height]", attr: "width" },
          { label: "Ofrece al menos dos <source>", type: "countAtLeast", selector: "video > source", min: 2 },
          { label: "Incluye párrafo de respaldo", type: "selector", selector: "video p" }
        ],
        hints: [
          "Añade controls playsinline poster=\"/media/taller.jpg\" width=\"800\" height=\"450\" en <video>.",
          "Agrega <source src=\"/media/taller.webm\" type=\"video/webm\"> arriba y un <p> de descarga abajo."
        ],
        solution: `<video controls playsinline poster="/media/taller.jpg" width="800" height="450">
  <source src="/media/taller.webm" type="video/webm">
  <source src="/media/taller.mp4" type="video/mp4">
  <p>Tu navegador no soporta vídeo nativo. <a href="/media/taller.mp4">Descárgalo aquí</a>.</p>
</video>`,
        solutionNote: "Tienes un reproductor nativo robusto, adaptado a móviles y con respaldo claro."
      }
    }
  },

  "imagenes-multimedia-graficos/subtitulos-con-track": {
    lead: "Un vídeo sin subtítulos excluye a personas sordas, a quien viaja sin auriculares y a quien no habla el idioma original. HTML lo resuelve con una sola etiqueta vacía: <track>.",
    blocks: [
      { type: "h2", text: "1. El elemento <track> y el formato WebVTT" },
      {
        type: "p",
        text: "<track> se coloca dentro de <video> o <audio> (después de los <source>) y apunta a un archivo de texto sincronizado en formato WebVTT (.vtt). Es un elemento vacío: no lleva etiqueta de cierre."
      },
      {
        type: "code",
        filename: "video-con-subtitulos.html",
        text: `<video controls width="800" height="450" poster="/media/charla.jpg">
  <source src="/media/charla.mp4" type="video/mp4">
  <track
    kind="captions"
    src="/media/charla-es.vtt"
    srclang="es"
    label="Español (CC)"
    default
  >
  <track
    kind="subtitles"
    src="/media/charla-en.vtt"
    srclang="en"
    label="English"
  >
</video>`
      },
      { type: "h2", text: "2. Tipos de pista (kind) y cuándo usar cada uno" },
      {
        type: "ul",
        items: [
          "captions: transcripción para personas sordas o con pérdida auditiva; incluye diálogos y sonidos relevantes como [música suave] o [aplausos].",
          "subtitles: traducción del diálogo a otro idioma asumiendo que la persona oye los efectos sonoros.",
          "descriptions: descripción textual de lo que ocurre visualmente para sintetizadores de voz.",
          "chapters: marcadores de capítulos para navegar rápidamente por vídeos largos."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Cuando kind=\"subtitles\", el atributo srclang (por ejemplo srclang=\"es\") es obligatorio en HTML. Además, solo puede haber un <track> con el atributo booleano default por cada tipo."
      }
    ],
    summary: [
      "<track> es un elemento vacío dentro de <video> o <audio> que enlaza pistas WebVTT (.vtt).",
      "Distingue kind=\"captions\" (diálogo + sonidos para accesibilidad) de kind=\"subtitles\" (traducción).",
      "Acompáñalo de src, srclang, label legible para el menú del reproductor y default en la pista inicial."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/subtitulos-con-track",
      quiz: {
        title: "Accesibilidad multimedia con <track>",
        questions: [
          {
            prompt: "¿Qué diferencia práctica existe entre kind=\"captions\" y kind=\"subtitles\"?",
            options: [
              "captions transcribe diálogos y además efectos de sonido o música para accesibilidad; subtitles traduce el habla",
              "subtitles solo funciona en audio y captions solo en vídeo",
              "captions usa archivos .mp4 y subtitles usa .jpg"
            ],
            correctIndex: 0,
            explanation: "Los closed captions (CC) cubren todo el contenido sonoro relevante, no solo las palabras habladas."
          },
          {
            prompt: "¿Qué formato de archivo estándar espera el atributo src de <track> en HTML5?",
            options: [
              "WebVTT (.vtt)",
              "PDF (.pdf)",
              "SVG (.svg)"
            ],
            correctIndex: 0,
            explanation: "WebVTT (Web Video Text Tracks) es el formato estándar nativo de marcas de tiempo y texto para <track>."
          }
        ]
      },
      order: {
        title: "Vídeo con fuentes y pistas de texto",
        instruction: "Ordena las etiquetas dentro de <video> respetando el orden recomendado (primero fuente multimedia, luego pistas).",
        items: [
          "  <track kind=\"subtitles\" src=\"/en.vtt\" srclang=\"en\" label=\"English\">",
          "  <source src=\"/clase.mp4\" type=\"video/mp4\">",
          "</video>",
          "  <track kind=\"captions\" src=\"/es.vtt\" srclang=\"es\" label=\"Español\" default>",
          "<video controls width=\"640\" height=\"360\">"
        ],
        correctOrder: [4, 1, 3, 0, 2],
        explanation: "Tras abrir <video>, van los <source> y después las pistas <track> con captions por defecto y subtítulos alternativos."
      },
      detective: {
        title: "Pista de traducción sin idioma declarado",
        symptom: "El validador HTML marca un error en la pista de subtítulos en inglés y el menú del reproductor no sabe identificar el idioma.",
        lines: [
          "<video controls width=\"800\" height=\"450\">",
          "  <source src=\"/documental.mp4\" type=\"video/mp4\">",
          "  <track kind=\"subtitles\" src=\"/sub-en.vtt\" label=\"English\">",
          "</video>"
        ],
        bugLineIndex: 2,
        hint: "Revisa qué atributo obligatorio falta en un <track kind=\"subtitles\">.",
        fixes: [
          "Añadir srclang=\"en\" en el elemento <track>",
          "Añadir </track> al final",
          "Cambiar kind=\"subtitles\" por kind=\"poster\""
        ],
        correctFixIndex: 0,
        explanation: "Según el HTML Living Standard, cuando kind=\"subtitles\" es obligatorio especificar srclang."
      },
      lab: {
        title: "Añade subtítulos accesibles a un vídeo",
        instruction: "Dentro de <video controls>, añade una pista <track> de tipo captions en español (srclang=\"es\", label, default) y una segunda pista de tipo subtitles en inglés (srclang=\"en\", label).",
        initialCode: `<video controls width="800" height="450">
  <source src="/media/guia.mp4" type="video/mp4">
</video>`,
        rules: [
          { label: "Incluye <track kind=\"captions\">", type: "attr", selector: "video track[kind=\"captions\"]", attr: "src" },
          { label: "La pista captions tiene srclang=\"es\" y default", type: "selector", selector: "video track[kind=\"captions\"][srclang=\"es\"][default]" },
          { label: "Incluye <track kind=\"subtitles\"> con srclang=\"en\"", type: "attr", selector: "video track[kind=\"subtitles\"][srclang=\"en\"]", attr: "label" },
          { label: "Ambas pistas tienen label legible", type: "countAtLeast", selector: "video track[label]", min: 2 }
        ],
        hints: [
          "Añade <track kind=\"captions\" src=\"/media/guia-es.vtt\" srclang=\"es\" label=\"Español\" default>.",
          "Añade <track kind=\"subtitles\" src=\"/media/guia-en.vtt\" srclang=\"en\" label=\"English\">."
        ],
        solution: `<video controls width="800" height="450">
  <source src="/media/guia.mp4" type="video/mp4">
  <track kind="captions" src="/media/guia-es.vtt" srclang="es" label="Español" default>
  <track kind="subtitles" src="/media/guia-en.vtt" srclang="en" label="English">
</video>`,
        solutionNote: "Cualquier usuario podrá activar captions en español por defecto o cambiar al inglés desde el menú nativo CC."
      }
    }
  },

  "imagenes-multimedia-graficos/svg-canvas-y-mathml": {
    lead: "HTML5 convive directamente con otros tres lenguajes especializados dentro del mismo documento: gráficos vectoriales SVG, lienzos de píxeles <canvas> y notación matemática nativa con MathML Core.",
    blocks: [
      { type: "h2", text: "1. SVG inline (<svg>): vectores vivos en el DOM" },
      {
        type: "p",
        text: "Un <svg> incrustado directamente en HTML forma parte del árbol DOM: escala con nitidez infinita, acepta estilos CSS (fill, stroke, currentColor) y permite accesibilidad con <title> (o aria-hidden=\"true\" si es puramente decorativo). Ideal para iconos, logotipos, diagramas e ilustraciones."
      },
      { type: "h2", text: "2. <canvas>: dibujo por píxeles con JavaScript" },
      {
        type: "p",
        text: "<canvas width=\"...\" height=\"...\"> reserva un lienzo bitmap controlado por script (APIs 2D, WebGL o WebGPU) para juegos, simulaciones físicas o gráficas de miles de puntos. Como su interior no genera nodos DOM, escribe dentro del <canvas>...</canvas> contenido de respaldo accesible para navegadores sin script o lectores de pantalla."
      },
      { type: "h2", text: "3. MathML Core (<math>): fórmulas nativas sin librerías" },
      {
        type: "p",
        text: "Hoy MathML Core es estándar interoperable en los navegadores modernos. Con <math> representas fracciones (<mfrac>), potencias (<msup>), raíces (<msqrt>) e identificadores (<mi>, <mn>, <mo>) con semántica matemática real."
      },
      {
        type: "code",
        filename: "graficos-y-formulas.html",
        text: `<svg viewBox="0 0 120 60" width="120" height="60" role="img" aria-labelledby="ico-titulo">
  <title id="ico-titulo">Semáforo en verde</title>
  <rect x="4" y="4" width="112" height="52" rx="10" fill="#193A8A" />
  <circle cx="90" cy="30" r="14" fill="#22C55E" />
</svg>

<canvas width="300" height="150">
  <p>Simulación interactiva de mareas (requiere JavaScript).</p>
</canvas>

<math display="block">
  <mrow>
    <msup><mi>a</mi><mn>2</mn></msup>
    <mo>+</mo>
    <msup><mi>b</mi><mn>2</mn></msup>
    <mo>=</mo>
    <msup><mi>c</mi><mn>2</mn></msup>
  </mrow>
</math>`
      }
    ],
    summary: [
      "Usa SVG inline para gráficos vectoriales nítidos estilables con CSS y accesibles con <title> o aria-hidden=\"true\".",
      "Usa <canvas> para renderizado bitmap dinámico vía JavaScript, incluyendo siempre contenido de respaldo dentro.",
      "Usa MathML Core (<math>) para escribir fórmulas matemáticas semánticas directamente en HTML."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/svg-canvas-y-mathml",
      quiz: {
        title: "SVG, Canvas y MathML Core",
        questions: [
          {
            prompt: "Necesitas dibujar un icono de lupa que cambie de color con CSS :hover y sea nítido en pantallas 4K. ¿Qué tecnología encaja mejor?",
            options: [
              "<canvas>",
              "SVG inline (<svg>)",
              "<math>"
            ],
            correctIndex: 1,
            explanation: "Los elementos dentro de <svg> viven en el DOM, responden a CSS (fill: currentColor) y son vectoriales."
          },
          {
            prompt: "¿Por qué conviene colocar un párrafo o enlace de respaldo dentro de <canvas>...</canvas>?",
            options: [
              "Para proporcionar información alternativa accesible a tecnologías que no leen píxeles dibujados por script",
              "Para que <canvas> se convierta en vectorial",
              "Porque <canvas> es un void element"
            ],
            correctIndex: 0,
            explanation: "<canvas> expone su contenido interno como subárbol de accesibilidad / respaldo."
          }
        ]
      },
      order: {
        title: "Fracción en MathML Core",
        instruction: "Ordena las etiquetas para escribir la fracción 1/2 en un bloque <math display=\"block\">.",
        items: [
          "    <mn>2</mn>",
          "  <mfrac>",
          "</math>",
          "<math display=\"block\">",
          "    <mn>1</mn>",
          "  </mfrac>"
        ],
        correctOrder: [3, 1, 4, 0, 5, 2],
        explanation: "<mfrac> toma dos hijos en orden: primero el numerador (1) y luego el denominador (2)."
      },
      detective: {
        title: "Icono SVG sin título ni marcado decorativo",
        symptom: "El icono vectorial transmite un estado de advertencia importante, pero los lectores de pantalla no anuncian qué significa.",
        lines: [
          "<p>",
          "  <svg viewBox=\"0 0 24 24\" width=\"24\" height=\"24\" role=\"img\">",
          "    <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#95290D\" />",
          "  </svg>",
          "  Estado del servidor",
          "</p>"
        ],
        bugLineIndex: 1,
        hint: "Un <svg role=\"img\"> necesita un nombre accesible mediante <title> o aria-label.",
        fixes: [
          "Añadir <title>Alerta crítica</title> dentro del <svg> (o aria-label=\"Alerta crítica\" en <svg>)",
          "Cambiar <svg> por <canvas>",
          "Quitar el atributo viewBox"
        ],
        correctFixIndex: 0,
        explanation: "Todo gráfico informativo con role=\"img\" requiere un nombre accesible claro."
      },
      lab: {
        title: "Combina vector SVG y fórmula MathML",
        instruction: "Dentro de <figure>, añade un <svg viewBox=\"0 0 100 100\"> con un <title> y una forma (por ejemplo <circle>), y debajo un <math display=\"block\"> que use <msup> o <mfrac>.",
        initialCode: `<figure>
  <figcaption>Teorema visual y algebraico</figcaption>
</figure>`,
        rules: [
          { label: "Incluye <svg> con viewBox dentro de <figure>", type: "attr", selector: "figure svg", attr: "viewBox" },
          { label: "El <svg> tiene un elemento <title>", type: "selector", selector: "figure svg title" },
          { label: "Incluye <math display=\"block\">", type: "attr", selector: "figure math", attr: "display", value: "block" },
          { label: "La fórmula usa <msup> o <mfrac>", type: "selector", selector: "figure math msup, figure math mfrac" }
        ],
        hints: [
          "Añade <svg viewBox=\"0 0 100 100\" width=\"100\" height=\"100\"><title>Triángulo</title><circle cx=\"50\" cy=\"50\" r=\"40\" /></svg>.",
          "Debajo agrega <math display=\"block\"><msup><mi>x</mi><mn>2</mn></msup></math>."
        ],
        solution: `<figure>
  <svg viewBox="0 0 100 100" width="100" height="100" role="img">
    <title>Círculo unitario</title>
    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="4" />
  </svg>
  <math display="block">
    <mrow>
      <msup><mi>x</mi><mn>2</mn></msup>
      <mo>+</mo>
      <msup><mi>y</mi><mn>2</mn></msup>
      <mo>=</mo>
      <mn>1</mn>
    </mrow>
  </math>
  <figcaption>Teorema visual y algebraico</figcaption>
</figure>`,
        solutionNote: "SVG y MathML Core conviven de forma nativa dentro de HTML5 sin depender de imágenes externas ni librerías JavaScript."
      }
    }
  },

  "imagenes-multimedia-graficos/reto-de-marcado": {
    lead: "Cierre de la Sección 7: vas a construir una galería multimedia rápida, responsiva y totalmente accesible combinando <picture>, carga optimizada, <figure>/<figcaption> y <video> con subtítulos WebVTT.",
    blocks: [
      { type: "h2", text: "Tu lista de verificación multimedia" },
      {
        type: "ul",
        items: [
          "Portada con <picture> (AVIF/WebP + <img> con alt, width, height y fetchpriority=\"high\").",
          "Imágenes inferiores diferidas con loading=\"lazy\" y decoding=\"async\" dentro de <figure>/<figcaption>.",
          "Vídeo nativo con controls, playsinline, poster, al menos dos <source> y pistas <track> con captions por defecto."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Recuerda que en <picture> el atributo alt y fetchpriority van siempre en la etiqueta <img> final, no en <source>."
      }
    ],
    summary: [
      "Combina formatos modernos (<picture>) con prioridad alta en la imagen LCP.",
      "Diferir las imágenes secundarias (loading=\"lazy\") y vincular figuras (<figure>/<figcaption>) mejora rendimiento y claridad.",
      "Todo audio o vídeo publicado necesita controls y pistas <track>."
    ],
    exercises: {
      topicId: "imagenes-multimedia-graficos/reto-de-marcado",
      quiz: {
        title: "Repaso integral de Sección 7",
        questions: [
          {
            prompt: "En una ficha de producto tienes una foto protagonista arriba y 6 miniaturas abajo. ¿Dónde debe ir fetchpriority=\"high\"?",
            options: [
              "En el <img> protagonista de arriba (sin loading=\"lazy\")",
              "En todas las 6 miniaturas de abajo junto con loading=\"lazy\"",
              "En la etiqueta <figcaption>"
            ],
            correctIndex: 0,
            explanation: "Solo debe marcarse como prioridad alta el recurso visual clave visible desde el inicio; priorizar todo anula el beneficio."
          },
          {
            prompt: "¿Cuál de estas parejas de atributos pertenece a una pista de subtítulos accesibles por defecto en español?",
            options: [
              "<track kind=\"captions\" src=\"/es.vtt\" srclang=\"es\" label=\"Español\" default>",
              "<track kind=\"poster\" src=\"/es.jpg\" autoplay>",
              "<source kind=\"captions\" src=\"/es.vtt\">"
            ],
            correctIndex: 0,
            explanation: "<track> con kind=\"captions\", srclang, label y default configura la pista accesible inicial."
          }
        ]
      },
      order: {
        title: "Secuencia de una galería multimedia rápida",
        instruction: "Ordena las piezas de la página desde la imagen protagonista hasta el vídeo con subtítulos.",
        items: [
          "<video controls playsinline poster=\"/p.jpg\" width=\"800\" height=\"450\"><source src=\"/v.mp4\" type=\"video/mp4\"><track kind=\"captions\" src=\"/es.vtt\" srclang=\"es\" label=\"Español\" default></video>",
          "<picture><source srcset=\"/hero.avif\" type=\"image/avif\"><img src=\"/hero.jpg\" alt=\"Exposición\" width=\"1200\" height=\"600\" fetchpriority=\"high\"></picture>",
          "<figure><img src=\"/detalle.webp\" alt=\"Escultura\" width=\"600\" height=\"400\" loading=\"lazy\" decoding=\"async\"><figcaption>Detalle en piedra.</figcaption></figure>"
        ],
        correctOrder: [1, 2, 0],
        explanation: "Primero la cabecera <picture> prioritaria, luego la figura diferida de galería y después el vídeo accesible."
      },
      detective: {
        title: "Auditoría multimedia con tres tropiezos",
        symptom: "En este fragmento, la imagen principal está marcada para carga diferida y el vídeo carece de pista de subtítulos.",
        lines: [
          "<main>",
          "  <picture>",
          "    <source srcset=\"/sala.avif\" type=\"image/avif\">",
          "    <img src=\"/sala.jpg\" alt=\"Sala principal\" width=\"1200\" height=\"675\" loading=\"lazy\">",
          "  </picture>",
          "  <video controls width=\"800\" height=\"450\"><source src=\"/guia.mp4\" type=\"video/mp4\"></video>",
          "</main>"
        ],
        bugLineIndex: 3,
        hint: "Fíjate primero en el atributo loading de la imagen principal de portada.",
        fixes: [
          "Cambiar loading=\"lazy\" por fetchpriority=\"high\" en el <img> principal (y añadir <track kind=\"captions\"> en <video>)",
          "Borrar alt=\"Sala principal\"",
          "Poner <img> antes que <source> dentro de <picture>"
        ],
        correctFixIndex: 0,
        explanation: "Una imagen hero nunca debe llevar loading=\"lazy\"; necesita prioridad alta, y el vídeo precisa <track>."
      },
      lab: {
        title: "Reto final: galería multimedia completa",
        instruction: "Construye un <main> con: (1) un <picture> de portada con <source type=\"image/avif\"> y <img> con alt, width, height y fetchpriority=\"high\"; (2) un <figure> con <img loading=\"lazy\" decoding=\"async\" alt=\"...\"> y <figcaption>; y (3) un <video controls playsinline poster=\"...\"> con <source> y <track kind=\"captions\" srclang=\"es\" default>.",
        initialCode: `<main>
  <picture>
    <img src="/img/hero.jpg">
  </picture>
  <figure>
    <img src="/img/pieza.jpg">
  </figure>
  <video>
    <source src="/media/visita.mp4" type="video/mp4">
  </video>
</main>`,
        rules: [
          { label: "Portada <picture> con <source type=\"image/avif\">", type: "attr", selector: "picture > source[type=\"image/avif\"]", attr: "srcset" },
          { label: "<img> de <picture> tiene fetchpriority=\"high\" y alt", type: "attr", selector: "picture > img[fetchpriority=\"high\"][width][height]", attr: "alt" },
          { label: "<figure> tiene imagen diferida (loading=\"lazy\", decoding=\"async\")", type: "selector", selector: "figure img[loading=\"lazy\"][decoding=\"async\"]" },
          { label: "La imagen de <figure> tiene alt descriptivo y <figcaption>", type: "attr", selector: "figure img", attr: "alt" },
          { label: "Incluye <figcaption> dentro de <figure>", type: "selector", selector: "figure > figcaption" },
          { label: "<video> incluye controls, playsinline y poster", type: "attr", selector: "video[controls][playsinline]", attr: "poster" },
          { label: "<video> incluye <track kind=\"captions\" srclang=\"es\" default>", type: "selector", selector: "video track[kind=\"captions\"][srclang=\"es\"][default]" }
        ],
        hints: [
          "En <picture>, agrega <source srcset=\"/img/hero.avif\" type=\"image/avif\"> antes del <img> y añade alt, width, height y fetchpriority=\"high\".",
          "En <figure>, añade alt, width, height, loading=\"lazy\" y decoding=\"async\" a <img> y pon <figcaption>...</figcaption> justo debajo.",
          "En <video>, añade controls playsinline poster=\"/media/poster.jpg\" y dentro <track kind=\"captions\" src=\"/media/visita-es.vtt\" srclang=\"es\" label=\"Español\" default>."
        ],
        solution: `<main>
  <picture>
    <source srcset="/img/hero.avif" type="image/avif">
    <img src="/img/hero.jpg" alt="Entrada del pabellón de arquitectura" width="1200" height="675" fetchpriority="high">
  </picture>
  <figure>
    <img src="/img/pieza.jpg" alt="Maqueta a escala de la cubierta" width="800" height="533" loading="lazy" decoding="async">
    <figcaption>Figura 1. Maqueta original en madera de balsa.</figcaption>
  </figure>
  <video controls playsinline poster="/media/poster.jpg" width="800" height="450">
    <source src="/media/visita.mp4" type="video/mp4">
    <track kind="captions" src="/media/visita-es.vtt" srclang="es" label="Español" default>
  </video>
</main>`,
        solutionNote: "¡Sección 7 completada! Dominas imágenes modernas, rendimiento nativo, multimedia accesible, SVG y MathML Core."
      }
    }
  }
};
