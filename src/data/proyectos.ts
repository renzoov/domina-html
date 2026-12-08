export type NivelProyecto = "facil" | "intermedio" | "avanzado" | "final";

export type TamanoBento = "chico" | "destacado" | "ancho" | "final";

export interface PasoGuia {
  explicacion: string;
  comprobar: string;
  pistas: string[];
}

export interface ProyectoMeta {
  numero: number;
  slug: string;
  carpeta: string;
  titulo: string;
  resumen: string;
  intro?: string;
  nivel: NivelProyecto;
  tamano: TamanoBento;
  pasos: number;
  horas: string;
  temas: string[];
  puntos?: string[];
  lecciones: string[];
  publicado: boolean;
  guiasPasos?: PasoGuia[];
}

export const NIVELES_PROYECTO: Record<
  NivelProyecto,
  { nombre: string; plural: string; tono: "cobalt" | "accent" | "ok" }
> = {
  facil: { nombre: "Fácil", plural: "Fáciles", tono: "ok" },
  intermedio: { nombre: "Intermedio", plural: "Intermedios", tono: "cobalt" },
  avanzado: { nombre: "Avanzado", plural: "Avanzados", tono: "accent" },
  final: { nombre: "Proyecto final", plural: "Proyecto final", tono: "cobalt" }
};

export const PROYECTOS: ProyectoMeta[] = [
  {
    numero: 1,
    slug: "ficha-de-perfil",
    carpeta: "01-ficha-de-perfil",
    titulo: "Ficha editorial de perfil",
    resumen: "Currículum y bio profesional en HTML5 semántico con jerarquía limpia, citas, fechas y bloque de contacto.",
    intro: "Tu primer proyecto integrador: una ficha editorial limpia y accesible construida solo con HTML5. El archivo estilos.css y el retrato SVG ya vienen listos; tú armas la estructura completa de la página en 6 pasos.",
    nivel: "facil",
    tamano: "ancho",
    pasos: 6,
    horas: "1–2",
    temas: ["<!DOCTYPE>", "<header>", "<time>", "<address>"],
    lecciones: [
      "anatomia-y-fundamentos/esqueleto-minimo-html5",
      "texto-y-jerarquia/encabezados-y-hgroup",
      "texto-y-jerarquia/texto-tecnico-y-fechas"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Completa el <head> con la tríada esencial de cualquier documento HTML5 moderno: codificación UTF-8, escala adaptable a móvil, título descriptivo de pestaña y descripción breve para buscadores.",
        comprobar: "Abre index.html en el navegador y verifica que la pestaña muestre el título con el punto medio (·) bien codificado.",
        pistas: [
          "Coloca <meta charset=\"utf-8\"> en la primera línea dentro de <!-- PASO 1 -->.",
          "Usa <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">, <title>...</title> y <meta name=\"description\" content=\"...\">."
        ]
      },
      {
        explicacion: "Construye la cabecera visual (<header>) dentro de <div class=\"ficha\">: un bloque izquierdo con el antetítulo (.etiqueta), el <h1> principal con el nombre y el subtítulo (.rol), acompañado de un <figure> con el retrato SVG (retrato.svg) y su <figcaption>.",
        comprobar: "Al recargar deberías ver el encabezado en dos columnas con el retrato editorial a la derecha y su pie debajo.",
        pistas: [
          "Envuelve el texto en un <div> para que el grid de CSS lo coloque a la izquierda del <figure>.",
          "En <img src=\"retrato.svg\" width=\"240\" height=\"280\" alt=\"...\"> añade un texto alternativo que describa la ilustración."
        ]
      },
      {
        explicacion: "Dentro de <main>, crea la primera <section aria-labelledby=\"bio-titulo\"> con su encabezado <h2> y dos párrafos narrativos combinando fechas reales (<time datetime=\"...\">), énfasis clave (<strong>) y matiz (<em>).",
        comprobar: "Comprueba que la fecha aparezca resaltada por estilos.css y que el navegador asocie la sección con su <h2>.",
        pistas: [
          "El id del <h2> debe coincidir exactamente con el valor de aria-labelledby en <section>.",
          "Para fechas de mes usa formato ISO como datetime=\"2018-09\" dentro de <time>."
        ]
      },
      {
        explicacion: "Añade la segunda sección («Trayectoria y especialidades») combinando una lista cronológica <ul> con etiquetas <time> por año y una lista de descripción <dl> (<dt> para etiqueta técnica y <dd> para detalle) con estándares, herramientas e idiomas.",
        comprobar: "Deberías ver tres hitos en viñetas y debajo la caja crema de dos columnas con términos en naranja a la izquierda.",
        pistas: [
          "Cada pareja en <dl> usa un <dt> seguido inmediatamente de su <dd>.",
          "Recuerda envolver cada año (2023, 2021, 2019) en <time datetime=\"AAAA\">."
        ]
      },
      {
        explicacion: "Crea la tercera sección («Criterio y trabajos recientes») con una cita destacada usando <blockquote> y <cite> para su autoría, seguida de un contenedor <div class=\"proyectos-lista\"> con dos <article> independientes encabezados por <h3>.",
        comprobar: "La cita mostrará una barra vertical naranja a la izquierda y debajo verás dos tarjetas paralelas con sus títulos en <h3>.",
        pistas: [
          "No saltes de <h2> a <h4>: los títulos dentro de cada <article> van en <h3>.",
          "Dentro de <blockquote> pon el texto en <p> y debajo la firma en <cite>."
        ]
      },
      {
        explicacion: "Cierra la ficha con un <footer> que incluya un bloque semántico <address> con correo electrónico enlazado (mailto:) y ubicación, junto al enlace de regreso al principio (<a class=\"subir\" href=\"#arriba\">).",
        comprobar: "Al hacer clic en «Volver arriba ↑» la ventana regresará suavemente al inicio de <body id=\"arriba\">.",
        pistas: [
          "Usa <address> únicamente para información de contacto de la persona autora, nunca para direcciones físicas genéricas sin relación.",
          "El href=\"#arriba\" apunta al id=\"arriba\" ya presente en la etiqueta <body>."
        ]
      }
    ]
  },
  {
    numero: 2,
    slug: "carta-de-cafeteria",
    carpeta: "02-carta-de-cafeteria",
    titulo: "Carta de cafetería y glosario",
    resumen: "Menú navegable por anclas internas, precios con listas de definición, recetas numeradas y notas de cata.",
    intro: "Construye la carta completa de una cafetería de especialidad en estética Coffee Lab urbana. El CSS brutalista ya viene incluido en estilos.css; tú estructuras toda la navegación interna, listas de definición, glosario técnico y receta paso a paso en HTML5.",
    nivel: "facil",
    tamano: "ancho",
    pasos: 6,
    horas: "1–2",
    temas: ["<dl>/<dt>/<dd>", "<ol>", "#anclas", "<mark>"],
    lecciones: [
      "enlaces-y-navegacion/etiqueta-a-y-rutas",
      "listas-y-tablas/listas-de-descripcion",
      "texto-y-jerarquia/enfasis-e-importancia"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Crea la cabecera (<header>) con el sello superior (.sello), el <h1> de la carta, el subtítulo (.sub) y un menú <nav aria-label=\"Secciones de la carta\"> cuyos cuatro enlaces apunten con anclas internas (#espresso, #filtrados, #origenes, #metodos) a cada sección.",
        comprobar: "Recarga y haz clic en cada botón del menú superior: la página debe desplazarse hasta el id correspondiente cuando completes los siguientes pasos.",
        pistas: [
          "Los enlaces internos dentro de la misma página empiezan por # seguido exactamente del id de la sección destino.",
          "Usa aria-label=\"Secciones de la carta\" en <nav> para distinguirlo en el árbol de accesibilidad."
        ]
      },
      {
        explicacion: "Construye la primera sección (<section id=\"espresso\">) con su <h2> y una lista de definición <dl> donde cada bebida va en <dt> (con una breve nota dentro de <span>) y su precio justo debajo en <dd>.",
        comprobar: "Verás la tabla de precios alineada a dos columnas dentro del recuadro blanco con separadores discontinuos.",
        pistas: [
          "Cada par bebida-precio usa un <dt> seguido inmediatamente de su <dd>.",
          "Envolver la descripción secundaria en <span> permite a estilos.css mostrarla debajo del nombre en tono gris."
        ]
      },
      {
        explicacion: "Añade la sección de filtrados (<section id=\"filtrados\">) utilizando <mark> para destacar las recomendaciones del día, junto a <strong> para valores clave y <em> para términos extranjeros como batch brew.",
        comprobar: "Las frases dentro de <mark> resaltarán con el verde ácido característico del proyecto.",
        pistas: [
          "Usa <mark> únicamente para resaltar fragmentos relevantes hoy, no como sustituto genérico de negrita.",
          "Recuerda asignar id=\"filtrados\" y aria-labelledby=\"t-filtrados\" a la sección."
        ]
      },
      {
        explicacion: "Crea la sección de orígenes (<section id=\"origenes\">) introduciendo abreviaturas técnicas con <abbr title=\"...\"> (SCA, RoR, m s. n. m.) y dos tarjetas <article> dentro de <div class=\"origenes-grid\">.",
        comprobar: "Al pasar el ratón sobre las abreviaturas verás el subrayado grueso y el significado completo en el tooltip nativo del navegador.",
        pistas: [
          "El atributo title en <abbr> guarda el texto expandido completo de la sigla o unidad.",
          "Mantén los encabezados de cada tarjeta de origen en <h3> para respetar la jerarquía bajo <h2>."
        ]
      },
      {
        explicacion: "Arma la sección de método V60 (<section id=\"metodos\">) con una lista ordenada <ol start=\"1\"> que enumere los 4 pasos de preparación y marque las duraciones con <time datetime=\"PT...\">.",
        comprobar: "Los tiempos (40 segundos, 2 minutos, 2 minutos y 45 segundos) se mostrarán en bloques negros con texto verde ácido.",
        pistas: [
          "El formato ISO para duraciones en <time datetime> empieza con PT: por ejemplo PT40S o PT2M45S.",
          "Cuando el orden altera el resultado (como una receta), corresponde <ol> en lugar de <ul>."
        ]
      },
      {
        explicacion: "Separa el cierre con <hr>, agrega la cita del tostador usando <blockquote cite=\"...\"> y <cite>, y cierra fuera de <main> con <footer> indicando el horario en <time> y un enlace #inicio para volver arriba.",
        comprobar: "Al pulsar «Subir a la carta ↑» la vista regresará suavemente al inicio de <body id=\"inicio\">.",
        pistas: [
          "El separador <hr> representa un cambio temático horizontal entre secciones.",
          "<footer> va fuera de <main>, justo antes de cerrar <div class=\"carta\">."
        ]
      }
    ]
  },
  {
    numero: 3,
    slug: "tabla-de-planes",
    carpeta: "03-tabla-de-planes",
    titulo: "Comparativa accesible de planes",
    resumen: "Tabla de suscripción legible para humanos y lectores de pantalla, con grupos de columnas y pie comparativo.",
    intro: "Construye una tabla comparativa real del Club Folio en estética Cianotipo Técnico (Prusia profundo y ocre). El diseño visual ya viene preparado en estilos.css; tú estructuras la tabla en HTML5 semántico para que cualquier persona y lector de pantalla recorra cada celda sin perder el contexto.",
    nivel: "intermedio",
    tamano: "destacado",
    pasos: 7,
    horas: "2",
    puntos: [
      "Título <caption> vinculado y filas agrupadas en <thead>, <tbody> y <tfoot>",
      "Atributos scope=\"col\" y scope=\"row\" para navegar celda por celda",
      "Estilos de columna declarados sin hacks usando <colgroup> y <col>",
      "Separadores de categoría con colspan y notas aclaratorias al pie"
    ],
    temas: ["<table>", "<colgroup>", "scope", "colspan"],
    lecciones: [
      "listas-y-tablas/anatomia-tabla-semantica",
      "listas-y-tablas/encabezados-scope-y-fusion",
      "listas-y-tablas/colgroup-y-accesibilidad-tablas"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Añade <caption> justo dentro de <table> para asignar un título programático a la comparativa de suscripciones. Los lectores de pantalla anuncian este título antes de entrar en las celdas.",
        comprobar: "Recarga en el navegador y verás aparecer el título superior en ocre encima de las columnas.",
        pistas: [
          "El elemento <caption> debe ser el primer hijo directo de <table>.",
          "Evita sustituirlo por un <h3> externo si el texto describe exactamente los datos de la tabla."
        ]
      },
      {
        explicacion: "Define la estructura física de las cuatro columnas con <colgroup> y cuatro <col>, añadiendo la clase .col-destacado a la tercera columna («Edición Completa»).",
        comprobar: "Cuando añadas las filas en los pasos siguientes, toda la columna central recibirá un sutil sombreado cian sin repetir clases en cada <td>.",
        pistas: [
          "Usa una etiqueta <col> por cada columna visual de la tabla (4 en total).",
          "En CSS, <col> acepta propiedades como background o width aplicándolas a toda la columna vertical."
        ]
      },
      {
        explicacion: "Crea la cabecera <thead> con una fila <tr> y cuatro encabezados <th scope=\"col\">: la primera columna indica el concepto y las tres siguientes cada plan con su precio mensual dentro de <span class=\"precio\">.",
        comprobar: "Verás la línea cian inferior separando los encabezados y el plan recomendado destacado en bloque ocre.",
        pistas: [
          "El atributo scope=\"col\" vincula explícitamente cada encabezado con toda su columna vertical.",
          "Incluye el precio dentro de <span class=\"precio\"> para que estilos.css lo muestre en línea inferior con números tabulares."
        ]
      },
      {
        explicacion: "Dentro de <tbody>, escribe las tres primeras filas de prestaciones digitales e impresas usando <th scope=\"row\"> para el nombre de cada fila y <abbr title=\"...\"> para siglas como EPUB y DRM.",
        comprobar: "Al pasar el ratón sobre EPUB o DRM verás el subrayado punteado y la descripción completa al detenerte.",
        pistas: [
          "Las celdas de etiqueta de fila deben ser <th scope=\"row\">, no <td>.",
          "Completa exactamente 3 <td> por fila para alinear cada valor con su plan en <thead>."
        ]
      },
      {
        explicacion: "Inserta una fila divisoria <tr class=\"grupo-fila\"> cuyo <th scope=\"colgroup\" colspan=\"4\"> abarque todo el ancho para agrupar el bloque «Comunidad, club de debate y eventos», seguido de sus dos filas de prestaciones.",
        comprobar: "Aparecerá la banda horizontal azul oscuro separando las ventajas de comunidad de las de lectura.",
        pistas: [
          "Como la tabla tiene 4 columnas en total, usa colspan=\"4\" en la celda agrupadora.",
          "El valor scope=\"colgroup\" indica que esa cabecera abarca todo el grupo de filas inferior."
        ]
      },
      {
        explicacion: "Añade <tfoot> con la fila resumen de pago anual («Total con pago anual (2 meses gratis)»), utilizando nuevamente <th scope=\"row\"> en la primera celda y los importes anuales en <td>.",
        comprobar: "En la parte inferior de la tabla verás la fila de cierre en ocre separada por otra línea cian.",
        pistas: [
          "<tfoot> agrupa totales o resúmenes de columnas para que tanto el DOM como lectores de pantalla lo reconozcan como pie de tabla.",
          "Respeta las 4 celdas (1 <th scope=\"row\"> + 3 <td>) para conservar la alineación."
        ]
      },
      {
        explicacion: "Completa <figure> con su <figcaption> explicando condiciones e impuestos, cierra </figure> y añade debajo un <aside aria-label=\"Información para bibliotecas y centros educativos\"> con enlace mailto: para licencias institucionales.",
        comprobar: "Verás la nota legal en tipografía suave bajo la tabla y la tarjeta inferior con el correo enlazado en ocre.",
        pistas: [
          "<figcaption> debe permanecer dentro de <figure>, inmediatamente después de cerrar </table>.",
          "<aside> representa contenido complementario independiente de la tabla principal."
        ]
      }
    ]
  },
  {
    numero: 4,
    slug: "portada-con-buscador",
    carpeta: "04-portada-con-buscador",
    titulo: "Portada documental con buscador",
    resumen: "Portada de revista con skip link accesible, landmarks completos, buscador nativo y enlaces externos seguros.",
    intro: "Maqueta la portada de la revista documental Hemeroteca Meridiano en estética Gaceta Nórdica (papel frío, tinta negra y azul cobalto). El CSS editorial ya viene listo en estilos.css; tú construyes los landmarks principales, el enlace accesible de salto, el buscador nativo con <search> y los enlaces externos seguros.",
    nivel: "intermedio",
    tamano: "ancho",
    pasos: 7,
    horas: "2",
    puntos: [
      "Enlace skip link para saltar directo al <main> desde el teclado",
      "Landmarks completos: <header>, <nav>, <search>, <main>, <aside> y <footer>",
      "Artículos con fechas <time> y jerarquía continua <h1> → <h2> → <h3>",
      "Enlaces externos protegidos con target=\"_blank\" rel=\"noopener noreferrer\""
    ],
    temas: ["<search>", "skip link", "<article>", "noopener"],
    lecciones: [
      "semantica-estructural/landmarks-principales",
      "semantica-estructural/elemento-search-y-maquetacion",
      "enlaces-y-navegacion/enlaces-especiales-y-skip-links"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Coloca al principio el enlace accesible .skip-link apuntando a #contenido y crea la cabecera <header class=\"cabecera\"> con el antetítulo (.cabecera-edicion), el <h1> de la revista y la bajada introductoria.",
        comprobar: "Al abrir index.html y pulsar la tecla Tab una vez, verás aparecer arriba a la izquierda el botón «Saltar al contenido principal» en azul cobalto.",
        pistas: [
          "El skip link debe ser el primer elemento enfocable dentro del documento para ayudar a quienes navegan con teclado.",
          "Apunta con href=\"#contenido\" al <main id=\"contenido\" tabindex=\"-1\"> que ya espera más abajo."
        ]
      },
      {
        explicacion: "Construye la barra <nav class=\"navegacion\" aria-label=\"Secciones de la portada\"> con cuatro enlaces por ancla (#top, #destacado, #archivo, #recursos) y marca el actual con aria-current=\"page\".",
        comprobar: "El enlace «Portada» aparecerá resaltado con fondo oscuro mientras el resto muestra hover en cobalto.",
        pistas: [
          "aria-current=\"page\" indica a lectores de pantalla y CSS cuál es la vista activa sin depender solo del color.",
          "Usa aria-label en <nav> para identificar la región de navegación principal."
        ]
      },
      {
        explicacion: "Añade el landmark nativo <search class=\"buscador\"> envolviendo un <form class=\"buscador-form\" action=\"#archivo\" method=\"get\"> con <label for=\"consulta\">, <input id=\"consulta\" type=\"search\"> y <button type=\"submit\">.",
        comprobar: "Verás la caja blanca del buscador con su campo de texto y botón azul cobalto alineados a la derecha.",
        pistas: [
          "En HTML moderno, <search> representa directamente la región semántica de búsqueda sin necesidad de role=\"search\".",
          "Conecta siempre el <label for=\"consulta\"> con el id=\"consulta\" del campo."
        ]
      },
      {
        explicacion: "Dentro de <main id=\"contenido\">, crea la primera sección (<section id=\"destacado\" aria-labelledby=\"t-destacado\">) con su <h2> y el reportaje central dentro de <article class=\"cronica-principal\"> usando <time datetime=\"...\">.",
        comprobar: "Aparecerá la tarjeta principal con borde negro marcado sobre el bloque izquierdo de la gaceta.",
        pistas: [
          "El h2 lleva id=\"t-destacado\" y el titular de la crónica usa <h3> para mantener la jerarquía.",
          "Usa formato ISO en datetime (como datetime=\"2026-04-12\" o \"1912\")."
        ]
      },
      {
        explicacion: "Crea debajo la sección de archivo (<section id=\"archivo\" aria-labelledby=\"t-archivo\">) y coloca dentro de <div class=\"rejilla-cronicas\"> tres fichas <article class=\"ficha\"> con categoría, fecha <time>, título <h3>, resumen y enlace.",
        comprobar: "Las tres fichas se organizarán automáticamente en una cuadrícula de tres columnas en pantalla ancha.",
        pistas: [
          "Cada <article> agrupa contenido independiente con su propia cabecera <h3> y fecha.",
          "En pantallas pequeñas CSS pasa de 3 columnas a 1 automáticamente."
        ]
      },
      {
        explicacion: "Fuera de </main> pero dentro de .cuerpo, añade <aside id=\"recursos\" class=\"lateral\" aria-labelledby=\"t-recursos\"> con una lista de archivos aliados cuyos enlaces externos usen target=\"_blank\" y rel=\"noopener noreferrer\".",
        comprobar: "Verás el bloque lateral azul grisáceo a la derecha con los tres enlaces externos y su icono ↗ acompañado de aviso textual.",
        pistas: [
          "rel=\"noopener noreferrer\" evita que la pestaña abierta acceda a window.opener y protege el origen de la petición.",
          "Avisar en el texto o con aria-hidden en el símbolo ayuda a anunciar cuándo un enlace abre una pestaña nueva."
        ]
      },
      {
        explicacion: "Cierra la portada con <footer class=\"pie\"> incluyendo el correo editorial dentro de <address> y un enlace .volver hacia #top.",
        comprobar: "Al hacer clic en «Volver arriba ↑» regresarás suavemente a la cabecera superior.",
        pistas: [
          "<footer> va fuera de .cuerpo, justo al final de <div class=\"pagina\">.",
          "Usa <address> para los datos de contacto de la redacción."
        ]
      }
    ]
  },
  {
    numero: 5,
    slug: "galeria-multimedia",
    carpeta: "05-galeria-multimedia",
    titulo: "Galería multimedia adaptable",
    resumen: "Láminas responsivas con <picture>, carga optimizada, reproductor de video con subtítulos WebVTT y audioguía.",
    intro: "Construye la sala digital de Galería Luz y Forma en estética Fundación Gráfica (rosa empolvado, tinta oscura y granate). Todos los medios (.webp, .jpg, .webm, subtítulos .vtt y audioguía .wav) y estilos.css ya vienen preparados; tú armas la dirección de arte con <picture>, prioridades de carga, video con subtítulos y audio accesible en 7 pasos.",
    nivel: "intermedio",
    tamano: "ancho",
    pasos: 7,
    horas: "2–3",
    puntos: [
      "Dirección de arte responsiva con <picture>, <source media> y formatos .webp/.jpg",
      "Prioridad de carga con fetchpriority=\"high\" en portada y loading=\"lazy\" en archivo",
      "Reproductor <video> con póster local, <source> WebM y subtítulos WebVTT (<track>)",
      "Audioguía en <audio>, descarga directa (download) y transcripción en <details>"
    ],
    temas: ["<picture>", "fetchpriority", "<track>", "<audio>"],
    lecciones: [
      "imagenes-multimedia-graficos/picture-y-formatos-modernos",
      "imagenes-multimedia-graficos/rendimiento-loading-fetchpriority",
      "imagenes-multimedia-graficos/subtitulos-con-track"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Crea la cabecera de exposición (<header class=\"cabecera\">) con su antetítulo, <h1> y bajada, seguida de la barra de navegación <nav class=\"salas\" aria-label=\"Salas de la exposición\"> apuntando a #obra-principal, #sala-laminas y #audiovisual.",
        comprobar: "Verás el título editorial sobre rosa empolvado y los tres botones de sala con borde granate al pasar el cursor.",
        pistas: [
          "Usa <nav aria-label=\"Salas de la exposición\"> con enlaces internos mediante anclas #.",
          "Los id destino (#obra-principal, #sala-laminas, #audiovisual) ya esperan dentro de <main>."
        ]
      },
      {
        explicacion: "Inserta la obra protagonista dentro de <figure class=\"obra-hero\"> usando <picture>: dos <source type=\"image/webp\"> con media queries (min-width: 720px para la panorámica y max-width: 719px para la cuadrada) y el <img> de respaldo con fetchpriority=\"high\" y width/height reales.",
        comprobar: "En escritorio cargará portada-ancha.webp y al estrechar la ventana por debajo de 720 px cambiará automáticamente a portada-cuadrada.webp.",
        pistas: [
          "El atributo alt siempre va en el <img> final dentro de <picture>, nunca en <source>.",
          "Indica fetchpriority=\"high\" y decoding=\"sync\" únicamente en la imagen hero visible al instante."
        ]
      },
      {
        explicacion: "Añade <figcaption> inmediatamente debajo de </picture> con el título de la obra en <strong>, el año en <time datetime=\"1964\">1964</time> y el detalle de formato.",
        comprobar: "Debajo de la lámina protagonista aparecerá la ficha técnica en tipografía suave dentro del mismo marco.",
        pistas: [
          "<figcaption> debe permanecer como hijo directo de <figure class=\"obra-hero\">.",
          "Envuelve el año en <time datetime=\"1964\"> para que tenga significado temporal explícito."
        ]
      },
      {
        explicacion: "Construye <div class=\"rejilla-laminas\"> con tres <figure class=\"lamina\">; cada una usa <picture> (<source srcset=\"...webp\" type=\"image/webp\"> + <img src=\"...jpg\" loading=\"lazy\" decoding=\"async\" width=\"800\" height=\"520\">) y su <figcaption>.",
        comprobar: "Verás tres láminas alineadas en columnas iguales con marco oscuro y ficha inferior.",
        pistas: [
          "loading=\"lazy\" aplaza la descarga de láminas fuera del primer pantallazo sin retrasar la portada.",
          "Incluir width y height evita saltos de diseño (CLS) mientras cargan las imágenes."
        ]
      },
      {
        explicacion: "Crea la ficha de video (<figure class=\"video-ficha\">) con <video controls preload=\"metadata\" width=\"1200\" height=\"675\" poster=\"medios/cartel-video.webp\">, su <source src=\"medios/recorrido.webm\" type=\"video/webm\"> y la pista de subtítulos <track kind=\"subtitles\" src=\"medios/subtitulos.vtt\" srclang=\"es\" label=\"Español\" default>.",
        comprobar: "Aparecerá el cartel del Pabellón Solar; al pulsar reproducir verás los 4 segundos animados con los subtítulos en español activados.",
        pistas: [
          "preload=\"metadata\" descarga solo metadatos iniciales sin consumir ancho de banda completo antes del clic.",
          "El atributo booleano default activa automáticamente la pista de subtítulos en español."
        ]
      },
      {
        explicacion: "Añade la ficha de audioguía (<figure class=\"audio-ficha\">) con <audio controls preload=\"metadata\" src=\"medios/audioguia.wav\">, el botón de descarga con download=\"luz-y-forma-audioguia.wav\" y una transcripción desplegable con <details> y <summary>.",
        comprobar: "Podrás escuchar el acorde introductorio en el reproductor nativo, descargar el .wav y abrir la transcripción sin JavaScript.",
        pistas: [
          "El atributo download fuerza la descarga del archivo con el nombre sugerido en lugar de abrirlo en otra pestaña.",
          "Ofrecer una transcripción escrita junto a audio/video garantiza acceso a personas con discapacidad auditiva."
        ]
      },
      {
        explicacion: "Cierra la galería con <footer class=\"pie\"> mostrando el horario dentro de <time> y un enlace de regreso a #top.",
        comprobar: "Al pulsar «Volver a la entrada ↑» la ventana se desplazará suavemente al inicio de la exposición.",
        pistas: [
          "<footer> va fuera de <main>, justo antes de cerrar <div class=\"pagina\">.",
          "Usa <time datetime=\"10:00\"> y <time datetime=\"20:00\"> para estructurar las horas de visita."
        ]
      }
    ]
  },
  {
    numero: 6,
    slug: "formulario-de-reserva",
    carpeta: "06-formulario-de-reserva",
    titulo: "Formulario completo de inscripción",
    resumen: "Registro multipaso en un solo documento con validación declarativa sin JS, teclados móviles, datalist y medidores.",
    intro: "Construye el formulario presencial de Imprenta Sur en estética Cuaderno Nocturno (pizarra oscura y ámbar). El diseño adaptable y los estados visuales (:user-invalid, :user-valid) ya están listos en estilos.css; tú estructuras los bloques con <fieldset>, teclados móviles, <datalist>, medidores y validación nativa sin JavaScript en 8 pasos.",
    nivel: "avanzado",
    tamano: "ancho",
    pasos: 8,
    horas: "3",
    puntos: [
      "Bloques semánticos con <fieldset>/<legend>, <progress> y <meter>",
      "Teclados móviles y accesibilidad con inputmode, enterkeyhint y autocomplete",
      "Desplegable agrupado <optgroup>, sugerencias <datalist> y selección radio/checkbox",
      "Validación nativa sin JS y botón secundario con formnovalidate"
    ],
    temas: ["<fieldset>", "inputmode", "<datalist>", "formnovalidate"],
    lecciones: [
      "formularios-modernos/label-fieldset-legend",
      "formularios-modernos/teclados-moviles-inputmode-enterkeyhint",
      "formularios-modernos/validacion-nativa-sin-js"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Crea la cabecera editorial (<header class=\"cabecera\">) y debajo la sección <section class=\"indicadores\"> con dos medidores nativos: <progress id=\"progreso-ficha\" value=\"3\" max=\"3\"> para el estado del formulario y <meter id=\"cupo-grupo\" value=\"18\" min=\"0\" max=\"24\" low=\"8\" high=\"20\" optimum=\"12\"> para la ocupación.",
        comprobar: "Verás aparecer las dos tarjetas superiores con barras nativas en ámbar y verde sobre fondo oscuro.",
        pistas: [
          "Usa <progress> para avance de una tarea y <meter> para magnitudes acotadas dentro de un rango (como plazas ocupadas).",
          "Asocia siempre cada barra con su <label for=\"...\">."
        ]
      },
      {
        explicacion: "Dentro de <form class=\"ficha-form\">, añade el primer <fieldset> («1. Identidad y contacto») con tres campos enlazados por <label for>: nombre (required, minlength=\"3\", autocomplete=\"name\"), correo (type=\"email\" required) y teléfono (type=\"tel\", inputmode=\"tel\", pattern).",
        comprobar: "Si escribes un correo incompleto y sales del campo, el borde se pondrá en coral por :user-invalid sin una sola línea de JS.",
        pistas: [
          "<legend> debe ser el primer hijo dentro de <fieldset>.",
          "autocomplete=\"name\", \"email\" y \"tel\" facilitan el autorrelleno nativo del navegador."
        ]
      },
      {
        explicacion: "Construye el segundo <fieldset> («2. Código postal y fecha preferida») combinando inputmode=\"numeric\" + pattern=\"[0-9]{5}\" + maxlength=\"5\" en el código postal y type=\"date\" con min=\"2026-05-01\" max=\"2026-10-31\" required en la fecha.",
        comprobar: "Al enfocar el código postal en móvil abrirá teclado numérico y el calendario limitará fechas fuera del rango permitido.",
        pistas: [
          "Para códigos postales usa type=\"text\" con inputmode=\"numeric\" en lugar de type=\"number\" para no perder ceros iniciales.",
          "Los límites min y max en fechas deben ir en formato YYYY-MM-DD."
        ]
      },
      {
        explicacion: "Añade el tercer <fieldset> («3. Turno formativo y sede habitual») con un <select id=\"turno\" required> organizado con dos <optgroup> y un campo de texto vinculado mediante list=\"ciudades-taller\" a un <datalist> con cinco ciudades.",
        comprobar: "Al escribir en «Ciudad desde la que asistes» aparecerá el desplegable de autocompletado nativo manteniendo escritura libre.",
        pistas: [
          "La primera opción del <select required> debe tener value=\"\" para que la validación exija elegir una opción real.",
          "El atributo list en <input> debe coincidir exactamente con el id del <datalist>."
        ]
      },
      {
        explicacion: "Crea el cuarto <fieldset> («4. Modalidad práctica y equipamiento») con tres botones radio que compartan name=\"mesa\" y dos casillas checkbox independientes bajo name=\"extras\".",
        comprobar: "Podrás elegir exactamente una estación de trabajo y marcar o desmarcar ambos extras.",
        pistas: [
          "Compartir el mismo name=\"mesa\" vincula las opciones de radio como selección excluyente.",
          "Envolver el <input> dentro de <label class=\"check-item\"> amplía toda la línea como área clicable."
        ]
      },
      {
        explicacion: "Construye el quinto <fieldset> («5. Experiencia previa y confirmación») con <textarea rows=\"3\" maxlength=\"320\">, un <input type=\"file\" accept=\".pdf,image/png,image/jpeg\"> y la casilla de aceptación legal obligatoria (required).",
        comprobar: "Si intentas confirmar sin marcar la casilla final, el navegador mostrará el aviso nativo sobre el checkbox.",
        pistas: [
          "Usa enterkeyhint=\"done\" en el <textarea> o campos finales para adaptar la tecla Enter en teclados móviles.",
          "accept filtra tipos MIME y extensiones recomendadas en el selector de archivos."
        ]
      },
      {
        explicacion: "Agrega debajo el bloque <div id=\"estado-envio\" class=\"estado\"> con un elemento semántico <output name=\"resumen\" for=\"nombre correo turno\"> explicando el comportamiento de envío y validación.",
        comprobar: "Aparecerá el recuadro informativo inferior justo encima de los botones de acción.",
        pistas: [
          "El atributo for de <output> enumera separados por espacio los id de los campos relacionados.",
          "Identificar el bloque con id=\"estado-envio\" coincide con action=\"#estado-envio\" del formulario."
        ]
      },
      {
        explicacion: "Cierra el formulario con <div class=\"acciones\"> y tres botones diferenciados: «Guardar borrador» (type=\"submit\" formnovalidate), «Limpiar ficha» (type=\"reset\") y «Confirmar inscripción» (type=\"submit\").",
        comprobar: "Pulsa «Confirmar inscripción» con campos vacíos para ver las validaciones nativas, y luego pulsa «Guardar borrador» para comprobar que formnovalidate las omite.",
        pistas: [
          "formnovalidate solo surte efecto en botones o inputs de tipo submit.",
          "El botón primario va al final en desktop para alinearse a la derecha siguiendo el orden natural de lectura."
        ]
      }
    ]
  },
  {
    numero: 7,
    slug: "centro-de-ayuda",
    carpeta: "07-centro-de-ayuda",
    titulo: "Centro de ayuda interactivo sin JS",
    resumen: "Acordeones exclusivos, menú flotante con popover, búsqueda en página y ventana modal con Invoker Commands.",
    intro: "Construye el centro de ayuda de Atlas Desk en estética Menta Operativa (tablero de soporte en menta con tinta verde petróleo y acento violeta). Los estilos de acordeones, popovers y ventana modal ya están listos en estilos.css; tú añades toda la interactividad con HTML declarativo —<details name>, popover, hidden=\"until-found\", <dialog closedby> e Invoker Commands— sin una sola línea de JavaScript en 8 pasos.",
    nivel: "avanzado",
    tamano: "ancho",
    pasos: 8,
    horas: "3",
    puntos: [
      "Acordeones exclusivos agrupados con <details name=\"...\">",
      "Menús flotantes con popover=\"auto\", popovertarget y popovertargetaction",
      "Contenido oculto que se revela al buscar en página con hidden=\"until-found\"",
      "Ventana modal <dialog closedby=\"any\"> abierta y cerrada con commandfor y command"
    ],
    temas: ["popover", "<dialog>", "commandfor", "until-found"],
    lecciones: [
      "html-interactivo-declarativo/details-summary-y-name",
      "html-interactivo-declarativo/popover-y-popovertarget",
      "html-interactivo-declarativo/invoker-commands"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Crea la cabecera del centro de ayuda (<header class=\"cabecera\">) con un antetítulo <p class=\"antetitulo\">, el único <h1> de la página («Centro de ayuda interactivo») y una bajada <p class=\"bajada\"> que resuma qué funciona sin scripts.",
        comprobar: "Verás el antetítulo violeta en monoespaciada sobre el gran título verde petróleo y la bajada en gris verdoso.",
        pistas: [
          "Una página debe tener un único <h1> que nombre su contenido principal.",
          "El <header> que está fuera de <main> expone el rol banner en el árbol de accesibilidad."
        ]
      },
      {
        explicacion: "Añade la barra <nav class=\"barra-utilidades\" aria-label=\"Accesos rápidos de soporte\"> con un <button type=\"button\" class=\"btn-popover\" popovertarget=\"menu-rapido\" popovertargetaction=\"toggle\"> y tres enlaces internos a #faq, #facturacion y #busqueda-pagina.",
        comprobar: "Aparece la barra blanca con el botón redondeado «Atajos de asistencia ▾». Todavía no abre nada: el popover se crea en el paso siguiente.",
        pistas: [
          "popovertarget debe coincidir exactamente con el id del elemento popover que vas a crear.",
          "Usa aria-label en <nav> cuando la página pueda tener más de una navegación, para que el lector de pantalla las distinga."
        ]
      },
      {
        explicacion: "Crea justo debajo el menú flotante <div id=\"menu-rapido\" class=\"menu-popover\" popover=\"auto\"> con un título, una lista <ul> de tres enlaces y un botón final «Cerrar menú» con popovertarget=\"menu-rapido\" y popovertargetaction=\"hide\".",
        comprobar: "Pulsa «Atajos de asistencia»: el menú aparece en la capa superior. Se cierra con Esc, con un clic fuera o con el botón «Cerrar menú».",
        pistas: [
          "Con popover=\"auto\" el navegador gestiona solo el cierre ligero (Esc y clic fuera) y cierra otros popovers auto abiertos.",
          "Un elemento con popover está oculto por defecto: no necesitas hidden ni CSS para esconderlo."
        ]
      },
      {
        explicacion: "Dentro de <main>, crea <section id=\"faq\" aria-labelledby=\"t-faq\"> con su <h2 id=\"t-faq\"> y un <div class=\"acordeon\"> con tres <details name=\"faq-cuenta\">, cada uno con su <summary> y un párrafo de respuesta. Deja abierto el primero con el atributo open.",
        comprobar: "Abre otra pregunta del grupo: la que estaba abierta se cierra sola, porque todos comparten el mismo name.",
        pistas: [
          "Los <details> con el mismo valor de name forman un grupo exclusivo: solo uno puede estar abierto a la vez.",
          "<summary> debe ser el primer hijo de <details>; es el control que se enfoca con el teclado y se activa con Enter o Espacio."
        ]
      },
      {
        explicacion: "Añade la segunda sección <section id=\"facturacion\" aria-labelledby=\"t-facturacion\"> con su <h2> y otro acordeón de dos <details name=\"faq-facturacion\"> sobre prorrateo y facturas rectificativas.",
        comprobar: "Puedes tener abierta una pregunta de cuenta y otra de facturación al mismo tiempo: cada grupo es exclusivo solo dentro de su propio name.",
        pistas: [
          "Usa un name distinto por grupo; si repites «faq-cuenta», los cinco acordeones se cerrarían entre sí.",
          "aria-labelledby convierte la <section> en una región con nombre accesible tomado de su encabezado."
        ]
      },
      {
        explicacion: "Crea <section id=\"busqueda-pagina\" aria-labelledby=\"t-busqueda\"> con una nota que explique el atajo Ctrl + F usando <kbd> y <code>, y debajo un <article class=\"ficha-oculta\" hidden=\"until-found\"> con la referencia técnica sobre webhooks y facturas rectificativas.",
        comprobar: "La ficha amarilla no se ve al cargar. Pulsa Ctrl + F (o Cmd + F) y busca «reintentan»: el navegador quita el hidden, muestra la ficha y resalta el texto encontrado.",
        pistas: [
          "A diferencia de hidden a secas, hidden=\"until-found\" deja el contenido disponible para la búsqueda en página y los enlaces a fragmentos.",
          "Marca las teclas con <kbd> y los términos técnicos con <code> para que su significado también quede en el HTML."
        ]
      },
      {
        explicacion: "Construye la tarjeta <section id=\"contacto-directo\" class=\"caja-soporte\"> con dos botones Invoker Commands: «Abrir ventana de soporte» con commandfor=\"modal-contacto\" command=\"show-modal\" y «Ver estado del servicio» con commandfor=\"aviso-estado\" command=\"toggle-popover\". Debajo añade el popover <div id=\"aviso-estado\" class=\"menu-popover\" popover=\"auto\">.",
        comprobar: "«Ver estado del servicio» abre y cierra el aviso flotante. «Abrir ventana de soporte» todavía no hace nada: el <dialog> llega en el último paso.",
        pistas: [
          "commandfor apunta al id del elemento que se controla y command indica la acción: show-modal, close, toggle-popover, show-popover o hide-popover.",
          "Invoker Commands sustituye al clásico onclick=\"dialog.showModal()\" por atributos declarativos."
        ]
      },
      {
        explicacion: "Fuera de <main>, crea <dialog id=\"modal-contacto\" class=\"modal\" closedby=\"any\" aria-labelledby=\"t-modal\"> con una cabecera (título <h2 id=\"t-modal\"> y un botón ✕ con command=\"close\" y aria-label=\"Cerrar ventana\") y un <form method=\"dialog\"> con asunto y descripción obligatorios, más los botones «Cancelar» (command=\"close\") y «Registrar consulta» (type=\"submit\").",
        comprobar: "Abre la ventana de soporte: el fondo se oscurece y el foco queda atrapado dentro. Puedes cerrarla con ✕, «Cancelar», Esc o un clic fuera; «Registrar consulta» la cierra solo si los dos campos están completos.",
        pistas: [
          "closedby=\"any\" permite cerrar con Esc y con clic en el fondo; closedby=\"closerequest\" solo con Esc.",
          "Un <form method=\"dialog\"> cierra su <dialog> al enviarse sin recargar la página, pero antes respeta la validación nativa con required."
        ]
      }
    ]
  },
  {
    numero: 8,
    slug: "rescate-html-roto",
    carpeta: "08-rescate-html-roto",
    titulo: "Auditoría y rescate de HTML roto",
    resumen: "Recibes una web heredada llena de etiquetas obsoletas, divs clicables e inputs sin label, y la reparas en 8 pasos.",
    intro: "Rescata la web de 2009 del taller de bicicletas Rueda Libre, en estética Señal de Taller (papel crema, tinta negra, amarillo de señalización y azul). Esta vez no partes de una página vacía: el index.html inicial funciona a medias, con doctype HTML 4.01, <center>, <font>, <marquee>, spans clicables, una tabla sin encabezados y un formulario sin etiquetas. En cada paso auditas un fragmento y lo sustituyes por HTML Living Standard accesible, sin tocar estilos.css.",
    nivel: "final",
    tamano: "final",
    pasos: 8,
    horas: "3–4",
    puntos: [
      "Doctype, lang, codificación UTF-8 y viewport que permite hacer zoom",
      "Landmarks header, nav, main y footer con enlace para saltar al contenido",
      "Enlaces y botones nativos en lugar de spans y divs con onclick",
      "Tabla de datos con <caption> y <th scope>, imagen con alt y formulario con <label>"
    ],
    temas: ["A11y audit", "Landmarks", "Teclado", "HTML Living"],
    lecciones: [
      "accesibilidad-desde-html/el-arbol-de-accesibilidad",
      "accesibilidad-desde-html/primera-regla-de-aria",
      "estandares-legado-y-futuro/museo-html-obsoleto"
    ],
    publicado: true,
    guiasPasos: [
      {
        explicacion: "Abre el index.html inicial en el navegador: verás acentos rotos («cÃ¡maras», «DÃa»). Audita las primeras líneas del documento: el doctype HTML 4.01, el <html> sin lang, el <meta http-equiv> que declara iso-8859-1 cuando el archivo está en UTF-8, un viewport de 1024 px que bloquea el zoom y un <title> genérico. Sustitúyelos por <!doctype html>, <html lang=\"es\">, <meta charset=\"utf-8\">, un viewport adaptable y un título descriptivo.",
        comprobar: "Recarga la página: los acentos y la ñ se ven bien y la pestaña muestra «Rueda Libre · Taller de bicicletas en Valparaíso». En el móvil ya puedes ampliar con dos dedos.",
        pistas: [
          "La codificación declarada debe coincidir con la real del archivo; hoy siempre es UTF-8, y <meta charset> debe aparecer en los primeros 1024 bytes.",
          "user-scalable=no y maximum-scale=1 impiden ampliar el texto: es un fallo de accesibilidad (WCAG 1.4.4)."
        ]
      },
      {
        explicacion: "Elimina bgcolor de <body>: el color de fondo pertenece a estilos.css. Después añade como primer hijo del body un enlace <a class=\"saltar\" href=\"#contenido\"> y convierte el <div class=\"cabecera\"> con <center> y <font> en un <header class=\"cabecera\"> con un <h1> real y un párrafo <p class=\"lema\">.",
        comprobar: "Pulsa Tab nada más cargar la página: aparece arriba el enlace «Saltar al contenido principal». En DevTools (pestaña Accesibilidad), el header expone el rol banner y el título es un heading de nivel 1.",
        pistas: [
          "<center> y <font> son obsoletos: solo cambiaban la apariencia y no aportaban ningún significado.",
          "El enlace para saltar debe ser lo primero que alcance el teclado; aunque esté oculto, el CSS lo muestra al recibir el foco."
        ]
      },
      {
        explicacion: "Los <span class=\"enlace\" onclick=\"location.href=...\"> parecen enlaces, pero no reciben foco con Tab, no se anuncian como enlaces y no se pueden abrir en otra pestaña. Reemplaza el <div class=\"menu\"> por <nav class=\"menu\" aria-label=\"Principal\"> con una lista <ul> de tres <a href> reales, y quita los separadores «|».",
        comprobar: "Recorre el menú con Tab: los tres enlaces reciben foco con su contorno y Enter te lleva a cada sección. El lector de pantalla anuncia «navegación Principal, lista, 3 elementos».",
        pistas: [
          "Primera regla de ARIA: si existe un elemento nativo (<a>, <button>), úsalo en lugar de añadir role y tabindex a un span.",
          "Agrupar los enlaces en una <ul> le dice a la tecnología de apoyo cuántas opciones tiene el menú."
        ]
      },
      {
        explicacion: "El contenido principal está dentro de un <div id=\"contenido\"> sin significado. Cambia solo la etiqueta de apertura por <main id=\"contenido\" tabindex=\"-1\">; el cierre lo corregirás en el paso 8.",
        comprobar: "Activa el enlace para saltar del paso 2: el foco aterriza en el contenido y la siguiente pulsación de Tab sigue desde la primera sección, no desde el menú.",
        pistas: [
          "Una página solo debe tener un <main> visible; es el landmark al que saltan los usuarios de lector de pantalla.",
          "tabindex=\"-1\" permite que el elemento reciba el foco desde el enlace sin añadirlo al recorrido normal con Tab."
        ]
      },
      {
        explicacion: "Audita la sección de servicios: el título es un <div class=\"titulo\">, la imagen no tiene alt y la lista está hecha con &bull; y <br>. Sustitúyela por <section id=\"servicios\" aria-labelledby=\"t-servicios\"> con un <h2 id=\"t-servicios\">, la imagen con alt descriptivo, width y height, y una <ul class=\"servicios\"> de cuatro <li>.",
        comprobar: "La lista muestra viñetas azules y, en el panel de accesibilidad, la imagen tiene nombre accesible y aparece la región «Nuestros servicios».",
        pistas: [
          "Sin alt, muchos lectores de pantalla leen el nombre del archivo («taller punto svg»). Si una imagen fuera decorativa usarías alt=\"\".",
          "width y height reservan el espacio de la imagen antes de que cargue y evitan saltos en el diseño."
        ]
      },
      {
        explicacion: "La tabla de horarios no tiene <caption> ni encabezados: los títulos son celdas <td> con <b>, y border, cellpadding y width son atributos de presentación obsoletos. Reescríbela dentro de <section id=\"horarios\"> con <caption>, un <thead> con tres <th scope=\"col\"> y un <tbody> en el que la primera celda de cada fila sea <th scope=\"row\">.",
        comprobar: "La fila de encabezados aparece en negro y amarillo, y la descripción sale encima de la tabla. Un lector de pantalla leerá «Sábado, Tarde: Cerrado» al moverse por las celdas.",
        pistas: [
          "<caption> debe ser el primer hijo de <table>: es el nombre accesible de la tabla.",
          "scope=\"col\" y scope=\"row\" indican qué celdas describe cada encabezado."
        ]
      },
      {
        explicacion: "El formulario usa placeholder en lugar de etiquetas, type=\"text\" para el correo, un <select> sin opción vacía y un <div class=\"boton\" onclick> que no funciona con el teclado. Reescríbelo en <section id=\"cita\"> con un <label for> por campo, type=\"email\", autocomplete, required, una primera <option value=\"\"> y un <button type=\"submit\" class=\"boton\">.",
        comprobar: "Haz clic en «Nombre» y el cursor salta a su campo. Pulsa «Pedir cita» con todo vacío y el navegador muestra sus avisos nativos; con Tab, el botón recibe el foco y se activa con Enter o Espacio.",
        pistas: [
          "El placeholder desaparece al escribir y no sustituye a un <label>: el nombre accesible debe estar siempre visible.",
          "Un <button type=\"submit\"> envía el formulario sin JavaScript y respeta la validación nativa; el div con onclick se la saltaba."
        ]
      },
      {
        explicacion: "Cierra el contenido principal cambiando el </div> por </main>. Después sustituye el <div class=\"pie\"> con <marquee> y <font> por un <footer class=\"pie\"> con un aviso estático <p class=\"aviso\">, un <address> con un enlace tel: y el copyright actualizado dentro de <small>.",
        comprobar: "El texto ya no se desplaza solo y el teléfono se puede pulsar. Valida el resultado en validator.w3.org («Check by file upload»): no debe aparecer ningún error. Compáralo con la demo terminada.",
        pistas: [
          "<marquee> es obsoleto y el movimiento automático sin pausa incumple WCAG 2.2.2: un texto estático es más legible.",
          "<address> marca la información de contacto del autor o del negocio, y <small> la letra pequeña como los derechos de autor."
        ]
      }
    ]
  }
];
