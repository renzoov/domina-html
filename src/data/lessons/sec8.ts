import type { LessonContent } from "../../layouts/LessonLayout.astro";

export const SEC8_LESSONS: Record<string, LessonContent> = {
  "formularios-modernos/como-funciona-form": {
    lead: "Antes de escribir una sola línea de JavaScript, <form> ya sabe empaquetar campos, enviárselos al servidor y recordar datos habituales del usuario con solo cuatro atributos.",
    visorHeading: "En el visor: envío POST de registro vs búsqueda GET",
    visorPresets: [
      {
        label: "Registro (POST)",
        note: "Usa method=\"post\" cuando creas cuentas o envías datos sensibles; cada campo necesita name.",
        code: `<form action="/registro" method="post" autocomplete="on">
  <label for="nombre">Nombre completo</label>
  <input id="nombre" name="nombre" type="text" autocomplete="name" required>

  <label for="correo">Correo electrónico</label>
  <input id="correo" name="correo" type="email" autocomplete="email" required>

  <button type="submit">Crear cuenta</button>
</form>`
      },
      {
        label: "Búsqueda (GET)",
        note: "Con method=\"get\" los parámetros viajan en la URL (?q=html) para poder compartirla o recargarla.",
        code: `<search>
  <form action="/buscar" method="get">
    <label for="q">Buscar tema</label>
    <input id="q" name="q" type="search" placeholder="formularios">
    <button type="submit">Buscar</button>
  </form>
</search>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. action y method: adónde va y cómo viaja" },
      {
        type: "p",
        text: "El elemento <form> envuelve un conjunto de controles y coordina su envío. Con action indicas la ruta que recibirá los datos (si la omites, se envía a la URL actual). Con method eliges el método HTTP:"
      },
      {
        type: "ul",
        items: [
          "method=\"get\" (por defecto): añade los pares clave=valor al final de la URL (?q=tablas&orden=fecha). Ideal para búsquedas, filtros o paginación porque la URL se puede guardar en favoritos.",
          "method=\"post\": envía los datos dentro del cuerpo de la petición HTTP, sin exponerlos en la barra de direcciones. Obligatorio para registros, inicios de sesión, pagos y cualquier cambio en servidor."
        ]
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Jamás envíes contraseñas, tokens o datos personales con method=\"get\": quedarían grabados en el historial del navegador, en los registros del servidor y en cabeceras Referer."
      },
      { type: "h2", text: "2. El atributo name: sin él no hay envío" },
      {
        type: "p",
        text: "El atributo id sirve para enlazar etiquetas (<label>) o estilos, pero el navegador lo ignora al enviar el formulario. Para que un control viaje en la petición debe tener un atributo name (y no estar deshabilitado con disabled)."
      },
      { type: "h2", text: "3. enctype y autocomplete" },
      {
        type: "p",
        text: "El atributo enctype define el formato del cuerpo en envíos POST: por defecto es application/x-www-form-urlencoded (texto), pero si incluyes un <input type=\"file\"> debes cambiarlo a enctype=\"multipart/form-data\"."
      },
      {
        type: "p",
        text: "Por su parte, autocomplete=\"on\" en <form> permite autocompletar, y en cada campo conviene usar tokens específicos (name, email, username, current-password, new-password, postal-code) para que el navegador y los gestores rellenen el dato exacto."
      },
      { type: "h2", text: "4. Campos ocultos y controles fuera del <form>" },
      {
        type: "p",
        text: "<input type=\"hidden\"> envía un par nombre=valor que el usuario no ve ni edita, como el identificador del pedido que está modificando o un token que genera el servidor. No es un lugar secreto: cualquiera puede leer y cambiar su valor desde «Ver código fuente» o las DevTools, así que el servidor debe validarlo siempre."
      },
      {
        type: "p",
        text: "El atributo form conecta un control con un formulario aunque esté fuera de él: basta con darle al <form> un id y escribir ese mismo valor en el atributo form del control. Es útil cuando el diseño coloca un botón o un campo lejos del formulario, por ejemplo en el pie de una tarjeta."
      },
      {
        type: "code",
        filename: "hidden-y-form.html",
        text: `<form id="pedido" action="/pedidos/actualizar" method="post">
  <input type="hidden" name="pedido_id" value="A-1048">
  <label for="direccion">Nueva dirección</label>
  <input id="direccion" name="direccion" autocomplete="street-address" required>
</form>

<!-- Fuera del <form>, pero enviado con él gracias a form="pedido" -->
<button type="submit" form="pedido">Guardar cambios</button>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Nunca guardes contraseñas, precios que decidan un cobro ni permisos en un campo hidden: el usuario puede alterarlos antes de enviar."
      }
    ],
    summary: [
      "action define la URL de destino y method elige entre get (consultas compartibles en URL) o post (mutaciones y datos privados).",
      "Solo los controles con atributo name (y sin disabled) se incluyen en el envío.",
      "enctype=\"multipart/form-data\" es indispensable cuando el formulario sube archivos.",
      "Tokens semánticos en autocomplete ayudan a rellenar formularios con precisión.",
      "<input type=\"hidden\"> envía datos invisibles pero no secretos; el servidor debe validarlos.",
      "El atributo form=\"id\" asocia un control a un formulario aunque esté fuera de él."
    ],
    exercises: {
      topicId: "formularios-modernos/como-funciona-form",
      quiz: {
        title: "Ciclo nativo de <form>",
        questions: [
          {
            prompt: "Un usuario rellena un <input id=\"ciudad\" type=\"text\">, pero el servidor no recibe ese campo. ¿Qué falta?",
            options: [
              "Falta el atributo name=\"ciudad\" en el input",
              "Falta poner action=\"#\" en el input",
              "Falta cambiar method=\"post\" por method=\"put\""
            ],
            correctIndex: 0,
            explanation: "Los datos enviados por un formulario se indexan por el atributo name, no por id."
          },
          {
            prompt: "¿Cuál es el único método adecuado para un formulario de inicio de sesión con contraseña?",
            options: ["method=\"get\"", "method=\"post\"", "Omitir method para que use el valor por defecto"],
            correctIndex: 1,
            explanation: "GET (y omitir method, que equivale a GET) expondría la contraseña en la URL."
          },
          {
            prompt: "¿Cuándo debes añadir enctype=\"multipart/form-data\" al <form>?",
            options: [
              "Siempre que haya más de tres campos",
              "Cuando el formulario incluye subida de archivos con <input type=\"file\">",
              "Solo cuando usas method=\"get\""
            ],
            correctIndex: 1,
            explanation: "multipart/form-data permite transmitir archivos binarios junto con campos de texto en POST."
          },
          {
            prompt: "¿Por qué no debes confiar en el valor de un <input type=\"hidden\">?",
            options: [
              "Porque el navegador no lo envía",
              "Porque el usuario puede verlo y modificarlo desde el código fuente o las DevTools",
              "Porque se borra al recargar la página"
            ],
            correctIndex: 1,
            explanation: "hidden solo oculta el campo en pantalla; su valor viaja en claro y se puede alterar, así que el servidor debe validarlo."
          }
        ]
      },
      order: {
        title: "Estructura básica de un formulario POST",
        instruction: "Ordena las líneas para construir un formulario de suscripción funcional.",
        items: [
          "  <button type=\"submit\">Suscribirme</button>",
          "</form>",
          "<form action=\"/boletin\" method=\"post\" autocomplete=\"on\">",
          "  <input id=\"correo\" name=\"correo\" type=\"email\" autocomplete=\"email\">",
          "  <label for=\"correo\">Tu correo</label>"
        ],
        correctOrder: [2, 4, 3, 0, 1],
        explanation: "Abre <form> con action/method/autocomplete, coloca la pareja label + input con name y cierra con el botón submit y </form>."
      },
      detective: {
        title: "Credenciales expuestas en la URL",
        symptom: "Al pulsar «Entrar», la contraseña escrita aparece visible en la barra de direcciones del navegador.",
        lines: [
          "<main>",
          "  <form action=\"/entrar\" method=\"get\">",
          "    <label for=\"user\">Usuario</label>",
          "    <input id=\"user\" name=\"user\" type=\"text\" autocomplete=\"username\">",
          "    <label for=\"pass\">Contraseña</label>",
          "    <input id=\"pass\" name=\"pass\" type=\"password\" autocomplete=\"current-password\">",
          "    <button type=\"submit\">Entrar</button>",
          "  </form>",
          "</main>"
        ],
        bugLineIndex: 1,
        hint: "Revisa qué método HTTP se está usando en la etiqueta <form>.",
        fixes: [
          "Cambiar method=\"get\" por method=\"post\"",
          "Quitar name=\"pass\" del campo de contraseña",
          "Añadir enctype=\"text/plain\""
        ],
        correctFixIndex: 0,
        explanation: "method=\"post\" envía las credenciales en el cuerpo de la petición en lugar de adjuntarlas a la URL."
      },
      lab: {
        title: "Configura un formulario de registro limpio",
        instruction: "Completa el <form> con action=\"/crear-cuenta\", method=\"post\", autocomplete=\"on\", un <input> con name=\"correo\" y autocomplete=\"email\", y un <button type=\"submit\">.",
        initialCode: `<form>
  <label for="correo">Correo</label>
  <input id="correo" type="email">
</form>`,
        rules: [
          { label: "El <form> tiene action=\"/crear-cuenta\"", type: "attr", selector: "form", attr: "action", value: "/crear-cuenta" },
          { label: "El <form> usa method=\"post\"", type: "attr", selector: "form", attr: "method", value: "post" },
          { label: "El <form> activa autocomplete=\"on\"", type: "attr", selector: "form", attr: "autocomplete", value: "on" },
          { label: "El input tiene name=\"correo\" y autocomplete=\"email\"", type: "attr", selector: "form input[name=\"correo\"]", attr: "autocomplete", value: "email" },
          { label: "Incluye <button type=\"submit\">", type: "selector", selector: "form button[type=\"submit\"]" }
        ],
        hints: [
          "Actualiza la apertura a <form action=\"/crear-cuenta\" method=\"post\" autocomplete=\"on\">.",
          "Añade name=\"correo\" autocomplete=\"email\" al <input> y cierra con <button type=\"submit\">Enviar</button>."
        ],
        solution: `<form action="/crear-cuenta" method="post" autocomplete="on">
  <label for="correo">Correo</label>
  <input id="correo" name="correo" type="email" autocomplete="email">
  <button type="submit">Crear cuenta</button>
</form>`,
        solutionNote: "Con action, method, autocomplete y name bien puestos, el formulario ya comunica intención clara al navegador y al servidor."
      }
    }
  },

  "formularios-modernos/label-fieldset-legend": {
    lead: "Un formulario sin etiquetas ni grupos lógicos deja a ciegas a los lectores de pantalla y reduce el área táctil. <label>, <fieldset> y <legend> lo resuelven en HTML puro.",
    visorHeading: "En el visor: etiquetas vinculadas y grupos con <fieldset>",
    visorPresets: [
      {
        label: "Asociación explícita",
        note: "Haz clic en el texto «Teléfono» en la vista previa: el foco salta directo al campo.",
        code: `<form>
  <fieldset>
    <legend>Datos de contacto</legend>
    <label for="nombre">Nombre completo</label>
    <input id="nombre" name="nombre" type="text">

    <label for="tel">Teléfono</label>
    <input id="tel" name="tel" type="tel">
  </fieldset>
</form>`
      },
      {
        label: "Grupo de radios",
        note: "En grupos de radio o checkbox, <legend> anuncia la pregunta común antes de cada opción.",
        code: `<form>
  <fieldset>
    <legend>Horario de entrega</legend>
    <label><input type="radio" name="turno" value="manana" checked> Mañana (9–14 h)</label>
    <label><input type="radio" name="turno" value="tarde"> Tarde (16–20 h)</label>
  </fieldset>
</form>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. Por qué <label> es insustituible" },
      {
        type: "p",
        text: "El elemento <label> vincula un texto descriptivo con un control específico. Sus beneficios son inmediatos: los lectores de pantalla anuncian qué pide el campo al enfocarlo, y al hacer clic o tocar sobre el texto de la etiqueta el navegador enfoca el input (o marca un checkbox/radio)."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "placeholder nunca sustituye a <label>: desaparece en cuanto empiezas a escribir, suele tener bajo contraste y no siempre se anuncia igual en tecnologías de asistencia. Úsalo solo para pistas breves de formato."
      },
      { type: "h2", text: "2. Dos formas válidas de asociar un <label>" },
      {
        type: "ul",
        items: [
          "Asociación explícita (recomendada): <label for=\"cp\">Código postal</label> seguido de <input id=\"cp\" ...>. El valor de for debe coincidir exactamente con el id del control.",
          "Asociación implícita: envolver el control dentro de <label>Acepto las condiciones <input type=\"checkbox\" name=\"ok\"></label>. Muy cómoda para checkboxes y radios, siempre con un único control por <label>."
        ]
      },
      { type: "h2", text: "3. Agrupar con <fieldset> y <legend>" },
      {
        type: "p",
        text: "Cuando varios campos forman una unidad lógica (dirección de envío, datos de facturación, o una pregunta con múltiples radios), envuélvelos en <fieldset> y coloca <legend> como su primer hijo directo. Así el lector de pantalla contextualiza el grupo completo."
      },
      {
        type: "p",
        text: "Dato útil del estándar: si añades el atributo booleano disabled a <fieldset>, desactivas de golpe todos los controles descendientes salvo los que estén dentro de su propio <legend>."
      }
    ],
    summary: [
      "Todo control visible necesita un <label> asociado (por for/id o envolviéndolo).",
      "placeholder es solo un ejemplo opcional, jamás el nombre accesible del campo.",
      "<fieldset> agrupa controles relacionados y <legend> (primer hijo) nombra el grupo."
    ],
    exercises: {
      topicId: "formularios-modernos/label-fieldset-legend",
      quiz: {
        title: "Accesibilidad con label y fieldset",
        questions: [
          {
            prompt: "¿Cuál es el error más común al intentar ahorrar etiquetas visuales en un formulario?",
            options: [
              "Usar <label for=\"...\"> junto a <input id=\"...\">",
              "Usar solo placeholder como único texto del campo y omitir <label>",
              "Agrupar campos dentro de <fieldset>"
            ],
            correctIndex: 1,
            explanation: "Al escribir, placeholder desaparece y el usuario pierde el contexto de qué pedía el campo."
          },
          {
            prompt: "¿Qué posición debe ocupar <legend> dentro de <fieldset> según el estándar HTML?",
            options: [
              "Debe ser el primer hijo directo de <fieldset>",
              "Puede ir al final después de </fieldset>",
              "Debe ir dentro de un <h2>"
            ],
            correctIndex: 0,
            explanation: "El primer hijo de <fieldset> debe ser <legend> para actuar como título accesible del grupo."
          }
        ]
      },
      order: {
        title: "Bloque accesible de dirección",
        instruction: "Ordena las etiquetas para formar un grupo <fieldset> válido y accesible.",
        items: [
          "  <input id=\"ciudad\" name=\"ciudad\" type=\"text\">",
          "<fieldset>",
          "  <label for=\"ciudad\">Ciudad</label>",
          "</fieldset>",
          "  <legend>Dirección de envío</legend>"
        ],
        correctOrder: [1, 4, 2, 0, 3],
        explanation: "<fieldset> abre el grupo, <legend> va primero, luego <label for=\"ciudad\"> y su <input id=\"ciudad\">."
      },
      detective: {
        title: "La etiqueta no enfoca el campo",
        symptom: "Al pulsar el texto «Correo corporativo», el cursor no salta al campo de texto y la auditoría reporta un campo sin etiqueta.",
        lines: [
          "<form>",
          "  <fieldset>",
          "    <legend>Acceso</legend>",
          "    <label for=\"email-empresa\">Correo corporativo</label>",
          "    <input id=\"correo\" name=\"correo\" type=\"email\">",
          "  </fieldset>",
          "</form>"
        ],
        bugLineIndex: 4,
        hint: "Compara el atributo for del <label> con el id del <input>.",
        fixes: [
          "Igualar id del input con el for del label: id=\"email-empresa\"",
          "Cambiar <legend> por <h3>",
          "Quitar el atributo type=\"email\""
        ],
        correctFixIndex: 0,
        explanation: "La asociación explícita exige coincidencia exacta entre label[for] e input[id]."
      },
      lab: {
        title: "Agrupa datos de envío accesibles",
        instruction: "Dentro de <form>, añade un <fieldset> con <legend> como primer hijo y dos parejas asociadas explícitamente mediante for/id: «calle» y «postal».",
        initialCode: `<form>
  <input type="text" name="calle" placeholder="Calle">
  <input type="text" name="postal" placeholder="Código postal">
</form>`,
        rules: [
          { label: "Incluye <legend> como primer hijo de <fieldset>", type: "selector", selector: "form > fieldset > legend:first-child" },
          { label: "Hay <label for=\"calle\">", type: "attr", selector: "fieldset label[for=\"calle\"]", attr: "for", value: "calle" },
          { label: "Existe <input id=\"calle\"> dentro del fieldset", type: "selector", selector: "fieldset input#calle" },
          { label: "Hay <label for=\"postal\">", type: "attr", selector: "fieldset label[for=\"postal\"]", attr: "for", value: "postal" },
          { label: "Existe <input id=\"postal\"> dentro del fieldset", type: "selector", selector: "fieldset input#postal" }
        ],
        hints: [
          "Envuelve los campos en <fieldset><legend>Dirección</legend>...</fieldset>.",
          "Añade <label for=\"calle\">Calle</label> y pon id=\"calle\" en su input; haz lo mismo con postal."
        ],
        solution: `<form>
  <fieldset>
    <legend>Dirección de envío</legend>
    <label for="calle">Calle</label>
    <input id="calle" name="calle" type="text">
    <label for="postal">Código postal</label>
    <input id="postal" name="postal" type="text">
  </fieldset>
</form>`,
        solutionNote: "Grupo semántico completo: cualquier lector de pantalla anunciará «Dirección de envío» junto a cada campo."
      }
    }
  },

  "formularios-modernos/campos-de-texto-semanticos": {
    lead: "Escribir siempre type=\"text\" desperdicia superpoderes nativos: email, url, tel, search y password activan teclados adecuados, gestores de claves y validación sin código extra.",
    blocks: [
      { type: "h2", text: "1. Cada tipo comunica una intención" },
      {
        type: "p",
        text: "Si omites type o el navegador no reconoce su valor, <input> adopta type=\"text\". Pero cuando usas el tipo específico, el navegador adapta la interfaz automáticamente:"
      },
      {
        type: "ul",
        items: [
          "type=\"email\": valida la sintaxis de correo y muestra la tecla @ en móviles. Si añades el atributo booleano multiple, acepta varios correos separados por comas.",
          "type=\"url\": exige una URL absoluta con esquema (https://...) y ofrece accesos rápidos a / y .com.",
          "type=\"tel\": abre el teclado telefónico en pantallas táctiles. No impone formato estricto porque los prefijos internacionales varían; combínalo con autocomplete=\"tel\".",
          "type=\"search\": indica campo de búsqueda (ideal dentro de <search>); muchos navegadores añaden un botón rápido para borrar el texto.",
          "type=\"password\": oculta los caracteres y avisa a los gestores de contraseñas. Usa autocomplete=\"current-password\" al iniciar sesión y autocomplete=\"new-password\" al crear o cambiar clave."
        ]
      },
      {
        type: "code",
        filename: "tipos-texto.html",
        text: `<form action="/perfil" method="post">
  <label for="correo">Correos de aviso</label>
  <input id="correo" name="correo" type="email" multiple required>

  <label for="web">Sitio web</label>
  <input id="web" name="web" type="url" placeholder="https://ejemplo.com">

  <label for="clave">Nueva contraseña</label>
  <input id="clave" name="clave" type="password" autocomplete="new-password" minlength="12" required>
</form>`
      },
      { type: "h2", text: "2. Atributos de texto: readonly vs disabled" },
      {
        type: "p",
        text: "Ambos impiden que el usuario edite el contenido, pero su comportamiento es opuesto al enviar el formulario: un campo readonly sí puede recibir foco con Tab y su valor SÍ se envía al servidor; un campo disabled queda atenuado, no recibe foco y NO se envía en absoluto."
      },
      {
        type: "callout",
        kind: "tip",
        text: "En campos de usuario, correos o códigos técnicos, añade spellcheck=\"false\" para evitar que el corrector ortográfico subraye en rojo nombres propios o identificadores."
      },
      { type: "h2", text: "3. autofocus y dirname: dos atributos con matices" },
      {
        type: "ul",
        items: [
          "autofocus coloca el foco en un campo al cargar la página. Úsalo solo donde el campo es el propósito evidente de la página (un buscador dedicado o el primer campo de un <dialog>) y como mucho una vez por documento: en una página con contenido previo, el lector de pantalla salta directamente al campo y la persona pierde el contexto.",
          "dirname=\"nombre.dir\" envía, junto al texto, la dirección en que se escribió (ltr o rtl). Sirve en sitios multilingües para que el servidor muestre después un comentario en árabe o hebreo en la dirección correcta."
        ]
      },
      {
        type: "code",
        filename: "autofocus-dirname.html",
        text: `<dialog id="buscar-dialogo">
  <label for="q">Buscar en la ayuda</label>
  <input id="q" name="q" type="search" autofocus>
</dialog>

<label for="comentario">Comentario</label>
<textarea id="comentario" name="comentario" dirname="comentario.dir"></textarea>`
      }
    ],
    summary: [
      "Elige email, url, tel, search o password en lugar de dejar todo en type=\"text\".",
      "email admite multiple para varios destinatarios; password se beneficia de new-password o current-password.",
      "readonly bloquea la edición pero envía el valor; disabled bloquea foco y excluye el campo del envío.",
      "autofocus solo donde el campo es el objetivo claro de la página y, como mucho, una vez por documento."
    ],
    exercises: {
      topicId: "formularios-modernos/campos-de-texto-semanticos",
      quiz: {
        title: "Tipos semánticos de texto",
        questions: [
          {
            prompt: "Quieres que un campo type=\"email\" permita escribir varios correos separados por comas. ¿Qué atributo añades?",
            options: ["list", "multiple", "pattern=\"*\""],
            correctIndex: 1,
            explanation: "El atributo booleano multiple habilita listas de direcciones separadas por comas en type=\"email\"."
          },
          {
            prompt: "Un código de descuento fijo debe mostrarse al usuario sin que pueda editarlo, pero el servidor necesita recibirlo al enviar. ¿Qué atributo usas?",
            options: ["disabled", "readonly", "hidden"],
            correctIndex: 1,
            explanation: "readonly impide modificar el valor pero mantiene el campo incluido en el envío del formulario."
          },
          {
            prompt: "¿Cuándo es razonable usar autofocus?",
            options: [
              "En todos los campos de un formulario largo, para ahorrar clics",
              "En el campo principal de un <dialog> o de una página cuyo único propósito es buscar",
              "En el primer enlace del menú de navegación"
            ],
            correctIndex: 1,
            explanation: "autofocus mueve el foco sin avisar: solo ayuda cuando ese campo es lo que la persona viene a hacer, y debe aparecer una sola vez."
          }
        ]
      },
      order: {
        title: "Formulario de alta con tipos adecuados",
        instruction: "Ordena las líneas para crear un formulario de cuenta con correo, teléfono y nueva clave.",
        items: [
          "  <input id=\"clave\" name=\"clave\" type=\"password\" autocomplete=\"new-password\" required>",
          "<form action=\"/alta\" method=\"post\">",
          "  <input id=\"tel\" name=\"tel\" type=\"tel\" autocomplete=\"tel\">",
          "  <button type=\"submit\">Registrar</button>",
          "  <input id=\"email\" name=\"email\" type=\"email\" autocomplete=\"email\" required>",
          "</form>"
        ],
        correctOrder: [1, 4, 2, 0, 3, 5],
        explanation: "Abre <form>, coloca correo, teléfono y nueva contraseña, luego el botón y cierra </form>."
      },
      detective: {
        title: "El código de invitación nunca llega al servidor",
        symptom: "El campo muestra «INVITA-2026» en pantalla, el usuario envía el formulario, pero el servidor recibe el parámetro vacío.",
        lines: [
          "<form action=\"/canjear\" method=\"post\">",
          "  <label for=\"cod\">Código aplicado</label>",
          "  <input id=\"cod\" name=\"codigo\" type=\"text\" value=\"INVITA-2026\" disabled>",
          "  <label for=\"mail\">Tu correo</label>",
          "  <input id=\"mail\" name=\"correo\" type=\"email\" required>",
          "  <button type=\"submit\">Canjear</button>",
          "</form>"
        ],
        bugLineIndex: 2,
        hint: "Fíjate en el atributo que bloquea la edición del campo código.",
        fixes: [
          "Sustituir disabled por readonly",
          "Cambiar type=\"text\" por type=\"search\"",
          "Borrar el atributo value"
        ],
        correctFixIndex: 0,
        explanation: "Los campos disabled no se envían nunca en el submit; readonly evita cambios manteniendo el envío."
      },
      lab: {
        title: "Refactoriza tipos genéricos a semánticos",
        instruction: "Convierte los campos del formulario a sus tipos semánticos: email (con atributo booleano multiple), url, tel y password (con autocomplete=\"new-password\").",
        initialCode: `<form>
  <input name="avisos" type="text">
  <input name="web" type="text">
  <input name="telefono" type="text">
  <input name="clave" type="text">
</form>`,
        rules: [
          { label: "Campo avisos usa type=\"email\"", type: "attr", selector: "input[name=\"avisos\"]", attr: "type", value: "email" },
          { label: "Campo avisos acepta multiple", type: "attr", selector: "input[name=\"avisos\"]", attr: "multiple", value: "" },
          { label: "Campo web usa type=\"url\"", type: "attr", selector: "input[name=\"web\"]", attr: "type", value: "url" },
          { label: "Campo telefono usa type=\"tel\"", type: "attr", selector: "input[name=\"telefono\"]", attr: "type", value: "tel" },
          { label: "Campo clave usa type=\"password\" y autocomplete=\"new-password\"", type: "attr", selector: "input[name=\"clave\"][type=\"password\"]", attr: "autocomplete", value: "new-password" }
        ],
        hints: [
          "En avisos pon type=\"email\" multiple.",
          "Cambia los otros tres a type=\"url\", type=\"tel\" y type=\"password\" autocomplete=\"new-password\"."
        ],
        solution: `<form>
  <input name="avisos" type="email" multiple>
  <input name="web" type="url">
  <input name="telefono" type="tel">
  <input name="clave" type="password" autocomplete="new-password">
</form>`,
        solutionNote: "Cada campo ahora activa el teclado y la semántica exacta en navegador y gestores de contraseñas."
      }
    }
  },

  "formularios-modernos/numeros-rangos-fechas-color": {
    lead: "Números, deslizadores, selectores de fecha, hora y color vienen integrados en HTML con límites declarativos (min, max y step) y formatos estándar consistentes.",
    blocks: [
      { type: "h2", text: "1. Cantidades y deslizadores: number y range" },
      {
        type: "p",
        text: "type=\"number\" está pensado para cantidades numéricas reales (unidades, edad, comensales). Admite min, max y step. Por defecto step vale 1 (solo enteros); si necesitas decimales de dinero o peso, indica step=\"0.01\" o step=\"any\"."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "No uses type=\"number\" para códigos postales, tarjetas bancarias o DNI: puede borrar ceros a la izquierda (08001 → 8001) y cambiar el valor por accidente al girar la rueda del ratón. Para esos casos usa type=\"text\" con inputmode=\"numeric\"."
      },
      {
        type: "p",
        text: "type=\"range\" muestra un control deslizante para valores aproximados dentro de un rango (por defecto de 0 a 100). Configura min, max y step para fijar los saltos permitidos."
      },
      { type: "h2", text: "2. Fechas y horas: siempre formato ISO en el código" },
      {
        type: "p",
        text: "Los tipos date, time, datetime-local, month y week muestran calendarios y relojes adaptados al idioma del sistema, pero en HTML (atributos value, min, max) y en el envío utilizan siempre formato ISO 8601:"
      },
      {
        type: "code",
        filename: "fechas-y-color.html",
        text: `<form>
  <label for="fecha">Día de reserva</label>
  <input id="fecha" name="fecha" type="date" min="2026-01-01" max="2026-12-31">

  <label for="hora">Hora</label>
  <input id="hora" name="hora" type="time" min="09:00" max="20:00" step="1800">

  <label for="tono">Color de marca</label>
  <input id="tono" name="tono" type="color" value="#193a8a">
</form>`
      },
      { type: "h2", text: "3. Selector de color: hexadecimal de 7 caracteres" },
      {
        type: "p",
        text: "type=\"color\" abre el selector nativo del sistema operativo. Tanto su valor inicial como el enviado exigen exactamente un color hexadecimal de 6 dígitos con almohadilla (#rrggbb, por ejemplo #193a8a); nombres como \"blue\" o rgb(...) no son válidos."
      }
    ],
    summary: [
      "number y range comparten min, max y step (step=\"any\" acepta cualquier decimal en number).",
      "Evita type=\"number\" en códigos con ceros iniciales como códigos postales.",
      "date (YYYY-MM-DD) y time (HH:MM) usan formato ISO 8601 en value, min y max.",
      "type=\"color\" exige siempre formato #rrggbb."
    ],
    exercises: {
      topicId: "formularios-modernos/numeros-rangos-fechas-color",
      quiz: {
        title: "Controles de valor acotado",
        questions: [
          {
            prompt: "¿Qué formato debes escribir en min y value dentro de <input type=\"date\">?",
            options: ["DD/MM/YYYY (ej. 15/06/2026)", "YYYY-MM-DD (ej. 2026-06-15)", "El nombre del mes en español"],
            correctIndex: 1,
            explanation: "En el código HTML y al enviarse, date utiliza siempre el formato ISO YYYY-MM-DD."
          },
          {
            prompt: "Un <input type=\"number\" min=\"0\" max=\"10\"> rechaza el valor 2.5 al validar. ¿Por qué?",
            options: [
              "Porque number no admite decimales en ningún caso",
              "Porque el step por defecto es 1 y falta añadir step=\"0.5\" o step=\"any\"",
              "Porque max debe ser 100"
            ],
            correctIndex: 1,
            explanation: "Sin step explícito, los incrementos válidos van de 1 en 1 desde min."
          },
          {
            prompt: "¿Qué valor inicial es válido para <input type=\"color\">?",
            options: ["value=\"#2b6cb0\"", "value=\"azul\"", "value=\"rgb(43, 108, 176)\""],
            correctIndex: 0,
            explanation: "type=\"color\" solo acepta formato hexadecimal #rrggbb."
          }
        ]
      },
      order: {
        title: "Reserva de sala con fecha, hora y asistentes",
        instruction: "Ordena el formulario desde su apertura hasta el cierre.",
        items: [
          "  <input id=\"personas\" name=\"personas\" type=\"number\" min=\"1\" max=\"12\" value=\"2\">",
          "  <input id=\"dia\" name=\"dia\" type=\"date\" min=\"2026-01-01\" required>",
          "<form action=\"/reservar\" method=\"post\">",
          "</form>",
          "  <input id=\"hora\" name=\"hora\" type=\"time\" step=\"1800\" required>"
        ],
        correctOrder: [2, 1, 4, 0, 3],
        explanation: "Abre <form>, solicita día, hora y número de personas, y cierra </form>."
      },
      detective: {
        title: "El límite de fecha mínima no funciona",
        symptom: "El selector de fecha permite elegir cualquier año pasado aunque intentamos restringirlo desde mayo de 2026.",
        lines: [
          "<form>",
          "  <label for=\"cita\">Fecha de la cita</label>",
          "  <input id=\"cita\" name=\"cita\" type=\"date\" min=\"01/05/2026\" required>",
          "  <label for=\"aforo\">Invitados</label>",
          "  <input id=\"aforo\" name=\"aforo\" type=\"number\" min=\"1\" max=\"6\">",
          "</form>"
        ],
        bugLineIndex: 2,
        hint: "Revisa cómo está escrita la fecha en el atributo min.",
        fixes: [
          "Escribir la fecha en formato ISO: min=\"2026-05-01\"",
          "Cambiar type=\"date\" por type=\"text\"",
          "Quitar el atributo required"
        ],
        correctFixIndex: 0,
        explanation: "Los navegadores ignoran min=\"01/05/2026\" porque no sigue el estándar YYYY-MM-DD."
      },
      lab: {
        title: "Panel de preferencias con controles nativos",
        instruction: "Configura en el <form> un campo date con min=\"2026-01-01\", un campo number con min=\"1\" y max=\"10\", un range con step=\"10\", y un color con value=\"#193a8a\".",
        initialCode: `<form>
  <input name="fecha" type="date">
  <input name="plazas" type="number">
  <input name="brillo" type="range">
  <input name="tema" type="color">
</form>`,
        rules: [
          { label: "El campo fecha tiene min=\"2026-01-01\"", type: "attr", selector: "input[type=\"date\"]", attr: "min", value: "2026-01-01" },
          { label: "El campo plazas tiene min=\"1\" y max=\"10\"", type: "attr", selector: "input[type=\"number\"][min=\"1\"]", attr: "max", value: "10" },
          { label: "El campo brillo usa type=\"range\" con step=\"10\"", type: "attr", selector: "input[type=\"range\"]", attr: "step", value: "10" },
          { label: "El selector color tiene value=\"#193a8a\"", type: "attr", selector: "input[type=\"color\"]", attr: "value", value: "#193a8a" }
        ],
        hints: [
          "Añade min=\"2026-01-01\" al input date y min=\"1\" max=\"10\" al number.",
          "Pon step=\"10\" en range y value=\"#193a8a\" en color."
        ],
        solution: `<form>
  <input name="fecha" type="date" min="2026-01-01">
  <input name="plazas" type="number" min="1" max="10">
  <input name="brillo" type="range" min="0" max="100" step="10">
  <input name="tema" type="color" value="#193a8a">
</form>`,
        solutionNote: "Todos los límites nativos quedan declarados en HTML sin JavaScript."
      }
    }
  },

  "formularios-modernos/seleccion-radio-checkbox-select-datalist": {
    lead: "Elegir una opción entre varias, marcar múltiples casillas, desplegar listas con separadores reales (<hr> dentro de <select>) o sugerir autocompletado con <datalist>.",
    visorHeading: "En el visor: desplegable con <hr> y sugerencias con <datalist>",
    visorPresets: [
      {
        label: "<select> con <hr>",
        note: "En HTML Living Standard puedes poner <hr> directo dentro de <select> para separar opciones sin trucos.",
        code: `<form>
  <label for="plan">Elige tu plan</label>
  <select id="plan" name="plan">
    <option value="">Selecciona una opción…</option>
    <hr>
    <optgroup label="Individual">
      <option value="gratis">Gratis</option>
      <option value="pro" selected>Pro mensual</option>
    </optgroup>
    <hr>
    <optgroup label="Empresas">
      <option value="equipo">Equipo</option>
    </optgroup>
  </select>
</form>`
      },
      {
        label: "<datalist> flexible",
        note: "A diferencia de <select>, <datalist> sugiere opciones pero deja escribir un valor libre.",
        code: `<form>
  <label for="ciudad">Ciudad</label>
  <input id="ciudad" name="ciudad" list="ciudades" placeholder="Escribe o elige...">
  <datalist id="ciudades">
    <option value="Madrid"></option>
    <option value="Bogotá"></option>
    <option value="Buenos Aires"></option>
    <option value="Ciudad de México"></option>
  </datalist>
</form>`
      }
    ],
    blocks: [
      { type: "h2", text: "1. radio y checkbox: la regla del atributo name" },
      {
        type: "p",
        text: "Varios <input type=\"radio\"> forman un grupo excluyente (solo uno activo a la vez) únicamente cuando comparten exactamente el mismo atributo name. Además, pon siempre un value distinto a cada radio; si lo omites, todos enviarán \"on\"."
      },
      {
        type: "p",
        text: "Con <input type=\"checkbox\"> cada casilla es independiente (puede marcarse cero, una o varias). Un checkbox desmarcado no se envía en el formulario. Usa el atributo booleano checked para marcar la opción inicial."
      },
      { type: "h2", text: "2. <select>, <optgroup> y <hr> dentro de <select>" },
      {
        type: "p",
        text: "Para listas largas de elección cerrada usa <select> con <option>. Puedes agruparlas bajo títulos no seleccionables con <optgroup label=\"...\"> y preseleccionar una con el atributo booleano selected."
      },
      {
        type: "p",
        text: "Según el HTML Living Standard, ya es válido insertar <hr> directamente dentro de <select> para dibujar un separador visual limpio entre opciones o grupos, evitando viejos trucos como <option disabled>────</option>."
      },
      { type: "h2", text: "3. <datalist>: sugerencias sin cerrar la puerta" },
      {
        type: "p",
        text: "Cuando quieres ofrecer opciones frecuentes pero permitir que el usuario escriba algo fuera de la lista, vincula un <input list=\"mi-lista\"> con <datalist id=\"mi-lista\"> y sus <option value=\"...\">."
      },
      { type: "h2", text: "4. Selección múltiple con <select multiple> y size" },
      {
        type: "p",
        text: "Con el atributo booleano multiple, un <select> permite elegir varias opciones con Ctrl (Cmd en Mac) o Mayús, y el formulario envía el mismo name repetido por cada opción elegida. size indica cuántas filas se ven a la vez. Muchas personas no saben usar Ctrl+clic, así que con pocas opciones suele ser más claro un grupo de checkbox dentro de un <fieldset>."
      },
      {
        type: "code",
        filename: "select-multiple.html",
        text: `<label for="idiomas">Idiomas que hablas</label>
<select id="idiomas" name="idiomas" multiple size="4">
  <option value="es">Español</option>
  <option value="en">Inglés</option>
  <option value="pt">Portugués</option>
  <option value="fr">Francés</option>
</select>
<!-- Envía: idiomas=es&idiomas=pt -->`
      }
    ],
    summary: [
      "Los botones radio deben compartir el mismo name para ser mutuamente excluyentes y tener value propio.",
      "<select> acepta <optgroup> y <hr> nativo como separador visual en HTML Living Standard.",
      "Usa checked en radio/checkbox y selected en <option> para valores iniciales.",
      "<datalist> ofrece autocompletado flexible manteniendo la escritura libre en el <input>.",
      "<select multiple> envía el mismo name una vez por opción elegida; con pocas opciones, los checkbox son más claros."
    ],
    exercises: {
      topicId: "formularios-modernos/seleccion-radio-checkbox-select-datalist",
      quiz: {
        title: "Controles de elección en HTML",
        questions: [
          {
            prompt: "¿Qué hace que tres <input type=\"radio\"> funcionen como un único grupo donde solo se puede marcar uno?",
            options: [
              "Que tengan el mismo id",
              "Que compartan exactamente el mismo atributo name",
              "Que estén separados por <hr>"
            ],
            correctIndex: 1,
            explanation: "El atributo name agrupa los radios; el id debe ser único en cada uno."
          },
          {
            prompt: "¿Para qué sirve <hr> dentro de un elemento <select> según el HTML Living Standard?",
            options: [
              "Es un error de sintaxis que rompe el desplegable",
              "Crea una línea separadora visual nativa entre opciones o grupos",
              "Convierte el select en un campo de texto"
            ],
            correctIndex: 1,
            explanation: "El estándar moderno admite <hr> como hijo de <select> para separar secciones visualmente."
          },
          {
            prompt: "¿Cuándo elegirías <datalist> en lugar de <select>?",
            options: [
              "Cuando quieres sugerir valores comunes pero también aceptar texto libre que no esté en la lista",
              "Cuando quieres obligar al usuario a elegir exclusivamente una de tres opciones",
              "Cuando necesitas un separador <hr>"
            ],
            correctIndex: 0,
            explanation: "<datalist> asiste al <input> sin restringir el valor final a la lista cerrada."
          },
          {
            prompt: "Si eliges Español y Portugués en <select name=\"idiomas\" multiple>, ¿qué envía el formulario?",
            options: [
              "idiomas=es,pt",
              "idiomas=es&idiomas=pt",
              "Solo la última opción: idiomas=pt"
            ],
            correctIndex: 1,
            explanation: "Cada opción seleccionada viaja como un par independiente con el mismo name."
          }
        ]
      },
      order: {
        title: "Desplegable ordenado con separador",
        instruction: "Ordena las líneas para crear un <select> con opción inicial, separador <hr> y grupo.",
        items: [
          "  <option value=\"\">Elige país…</option>",
          "  <optgroup label=\"Europa\"><option value=\"es\">España</option></optgroup>",
          "<select id=\"pais\" name=\"pais\">",
          "  <hr>",
          "</select>"
        ],
        correctOrder: [2, 0, 3, 1, 4],
        explanation: "Abre <select>, incluye la opción por defecto, el separador <hr>, el <optgroup> y cierra </select>."
      },
      detective: {
        title: "Todos los radios se quedan marcados a la vez",
        symptom: "El usuario puede seleccionar los tres métodos de pago simultáneamente en lugar de solo uno.",
        lines: [
          "<fieldset>",
          "  <legend>Método de pago</legend>",
          "  <label><input type=\"radio\" name=\"pago_tarjeta\" value=\"tarjeta\"> Tarjeta</label>",
          "  <label><input type=\"radio\" name=\"pago_bizum\" value=\"bizum\"> Bizum</label>",
          "  <label><input type=\"radio\" name=\"pago_transf\" value=\"transf\"> Transferencia</label>",
          "</fieldset>"
        ],
        bugLineIndex: 3,
        hint: "Compara los valores del atributo name en las tres opciones radio.",
        fixes: [
          "Poner el mismo name=\"pago\" en los tres <input type=\"radio\">",
          "Cambiar type=\"radio\" por type=\"checkbox\"",
          "Añadir el atributo multiple al <fieldset>"
        ],
        correctFixIndex: 0,
        explanation: "Al tener distinto name, cada radio formaba un grupo independiente de un solo botón."
      },
      lab: {
        title: "Construye radios, select con <hr> y datalist",
        instruction: "En el formulario: (1) añade dos radio con name=\"envio\", uno marcado con checked; (2) un <select name=\"pais\"> con al menos un <hr> dentro y un <option> con selected; (3) un <input list=\"navegadores\"> conectado a <datalist id=\"navegadores\"> con al menos 2 <option>.",
        initialCode: `<form>
  <!-- Radios de envío -->
  <!-- Select de país -->
  <!-- Input + datalist -->
</form>`,
        rules: [
          { label: "Tiene al menos 2 radios con name=\"envio\"", type: "countAtLeast", selector: "input[type=\"radio\"][name=\"envio\"]", min: 2 },
          { label: "Un radio está marcado con checked", type: "attr", selector: "input[type=\"radio\"][name=\"envio\"]", attr: "checked", value: "" },
          { label: "<select> contiene <hr> nativo", type: "selector", selector: "select hr" },
          { label: "Un <option> del select lleva selected", type: "attr", selector: "select option", attr: "selected", value: "" },
          { label: "Input con list=\"navegadores\"", type: "attr", selector: "form input", attr: "list", value: "navegadores" },
          { label: "<datalist id=\"navegadores\"> tiene al menos 2 opciones", type: "countAtLeast", selector: "datalist#navegadores option", min: 2 }
        ],
        hints: [
          "Para los radios: <input type=\"radio\" name=\"envio\" value=\"normal\" checked> y otro sin checked.",
          "Dentro de <select name=\"pais\"> pon un <option>, luego <hr>, y otro <option value=\"es\" selected>España</option>.",
          "Añade <input name=\"nav\" list=\"navegadores\"> y <datalist id=\"navegadores\"><option value=\"Firefox\"></option><option value=\"Chrome\"></option></datalist>."
        ],
        solution: `<form>
  <fieldset>
    <legend>Envío</legend>
    <label><input type="radio" name="envio" value="normal" checked> Estándar</label>
    <label><input type="radio" name="envio" value="express"> Exprés</label>
  </fieldset>

  <label for="pais">País</label>
  <select id="pais" name="pais">
    <option value="">Selecciona…</option>
    <hr>
    <option value="es" selected>España</option>
    <option value="mx">México</option>
  </select>

  <label for="nav">Navegador</label>
  <input id="nav" name="nav" list="navegadores">
  <datalist id="navegadores">
    <option value="Firefox"></option>
    <option value="Chrome"></option>
  </datalist>
</form>`,
        solutionNote: "Has combinado elección excluyente, desplegable moderno con <hr> y autocompletado libre con <datalist>."
      }
    }
  },

  "formularios-modernos/textarea-file-y-button": {
    lead: "Comentarios largos, archivos adjuntos y botones con propósito claro: tres controles donde pequeños detalles (como olvidar type=\"button\" o usar value en <textarea>) provocan fallos clásicos.",
    blocks: [
      { type: "h2", text: "1. <textarea>: lleva cierre y NO usa atributo value" },
      {
        type: "p",
        text: "A diferencia de <input>, <textarea> tiene etiqueta de cierre obligatoria (</textarea>). Su texto inicial se escribe directamente entre la apertura y el cierre, nunca dentro de un atributo value."
      },
      {
        type: "p",
        text: "Controla su tamaño inicial con rows (filas visibles) y cols (o mejor CSS), limita caracteres con maxlength y usa wrap=\"soft\" (por defecto) o wrap=\"hard\" si quieres enviar saltos de línea reales."
      },
      { type: "h2", text: "2. Subida de archivos: <input type=\"file\"> y accept" },
      {
        type: "p",
        text: "Para adjuntar ficheros recuerda primero configurar el formulario padre con method=\"post\" y enctype=\"multipart/form-data\". En el propio input dispones de dos atributos clave:"
      },
      {
        type: "ul",
        items: [
          "accept: orienta al selector de archivos del sistema sobre los formatos esperados, usando tipos MIME o extensiones (ej. accept=\"image/*,.pdf\"). Ojo: es solo comodidad visual, nunca reemplaza la validación en el servidor.",
          "multiple: atributo booleano que permite seleccionar varios archivos a la vez."
        ]
      },
      { type: "h2", text: "3. <button>: submit, button y reset" },
      {
        type: "p",
        text: "Frente a <input type=\"submit\">, <button> puede contener iconos SVG o marcado interno. Pero vigila su atributo type:"
      },
      {
        type: "ul",
        items: [
          "type=\"submit\": envía el formulario. ¡Cuidado! Es el valor por defecto si omites type dentro de un <form>.",
          "type=\"button\": botón neutro sin acción de envío ni borrado (para acciones secundarias, mostrar/ocultar ayuda o lanzar comandos).",
          "type=\"reset\": devuelve todos los campos a su estado inicial del HTML. Úsalo con extrema precaución porque un clic accidental borra todo el trabajo del usuario."
        ]
      },
      {
        type: "callout",
        kind: "tip",
        text: "Escribe siempre explícitamente type=\"button\" o type=\"submit\" en cada <button> dentro de un formulario; te ahorrarás envíos inesperados al pulsar botones auxiliares."
      },
      { type: "h2", text: "4. Botones que cambian el destino: formaction, formmethod y formtarget" },
      {
        type: "p",
        text: "Igual que formnovalidate, un botón de envío puede sobrescribir los atributos del <form> solo para su propio clic: formaction cambia la URL, formmethod el método y formtarget dónde se abre la respuesta. Así un mismo formulario puede tener «Publicar» y «Vista previa» sin JavaScript."
      },
      {
        type: "code",
        filename: "formaction.html",
        text: `<form action="/articulos/publicar" method="post">
  <label for="texto">Artículo</label>
  <textarea id="texto" name="texto" rows="6" required></textarea>

  <button type="submit" formaction="/articulos/vista-previa" formtarget="_blank">Vista previa</button>
  <button type="submit">Publicar</button>
</form>`
      }
    ],
    summary: [
      "<textarea> requiere etiqueta de cierre </textarea> y coloca su texto inicial entre las etiquetas.",
      "<input type=\"file\"> exige method=\"post\" y enctype=\"multipart/form-data\" en su <form>; admite accept y multiple.",
      "Todo <button> dentro de <form> sin type actúa como submit; especifica siempre type=\"button\" en botones secundarios.",
      "formaction, formmethod y formtarget cambian el destino del envío solo para el botón que los lleva."
    ],
    exercises: {
      topicId: "formularios-modernos/textarea-file-y-button",
      quiz: {
        title: "Textarea, archivos y botones",
        questions: [
          {
            prompt: "¿Qué ocurre si escribes <button>Calcular vista previa</button> dentro de un <form> sin atributo type?",
            options: [
              "No hace nada hasta añadir JavaScript",
              "Actúa como type=\"submit\" e intenta enviar el formulario",
              "Actúa como type=\"reset\" y limpia los campos"
            ],
            correctIndex: 1,
            explanation: "El valor por defecto de <button> dentro de un formulario es submit."
          },
          {
            prompt: "¿Dónde va el texto prellenado de un <textarea>?",
            options: [
              "En el atributo value=\"...\"",
              "Entre <textarea> y </textarea>",
              "En el atributo placeholder=\"...\""
            ],
            correctIndex: 1,
            explanation: "<textarea> no tiene atributo value en HTML; su contenido inicial va dentro del elemento."
          },
          {
            prompt: "¿Qué hace formaction=\"/vista-previa\" en un <button type=\"submit\">?",
            options: [
              "Cambia la URL de envío solo cuando se pulsa ese botón",
              "Cambia el action del formulario para todos los botones",
              "Convierte el botón en un enlace"
            ],
            correctIndex: 0,
            explanation: "Los atributos form* de un botón solo afectan al envío que ese botón provoca."
          }
        ]
      },
      order: {
        title: "Formulario de soporte con adjuntos",
        instruction: "Ordena las líneas para armar un envío de incidencias con archivo adjunto.",
        items: [
          "  <textarea id=\"desc\" name=\"descripcion\" rows=\"4\" required></textarea>",
          "  <input id=\"captura\" name=\"captura\" type=\"file\" accept=\"image/*,.pdf\" multiple>",
          "<form action=\"/soporte\" method=\"post\" enctype=\"multipart/form-data\">",
          "  <button type=\"submit\">Enviar incidencia</button>",
          "</form>"
        ],
        correctOrder: [2, 0, 1, 3, 4],
        explanation: "Primero <form> con enctype correcto, luego descripción, archivo y botón submit."
      },
      detective: {
        title: "La biografía aparece completamente en blanco",
        symptom: "Queríamos que el campo de biografía mostrara un texto editable por defecto, pero se ve vacío en pantalla.",
        lines: [
          "<form action=\"/perfil\" method=\"post\">",
          "  <label for=\"bio\">Biografía</label>",
          "  <textarea id=\"bio\" name=\"bio\" rows=\"4\" value=\"Desarrolladora web\"></textarea>",
          "  <button type=\"submit\">Guardar</button>",
          "</form>"
        ],
        bugLineIndex: 2,
        hint: "Revisa cómo se pasa el valor inicial en <textarea>.",
        fixes: [
          "Mover el texto entre las etiquetas: <textarea id=\"bio\" name=\"bio\" rows=\"4\">Desarrolladora web</textarea>",
          "Cambiar rows=\"4\" por cols=\"4\"",
          "Quitar </textarea>"
        ],
        correctFixIndex: 0,
        explanation: "<textarea> ignora el atributo value en HTML; el valor inicial es su contenido textual."
      },
      lab: {
        title: "Formulario de entrega de documentos",
        instruction: "Prepara el <form> con method=\"post\" y enctype=\"multipart/form-data\", un <textarea name=\"notas\" rows=\"4\">, un <input type=\"file\" accept=\"image/*,.pdf\" multiple>, un <button type=\"button\"> y un <button type=\"submit\">.",
        initialCode: `<form action="/entregar">
  <textarea name="notas"></textarea>
  <input name="archivos" type="file">
  <button>Vista previa</button>
  <button>Enviar</button>
</form>`,
        rules: [
          { label: "El <form> usa method=\"post\"", type: "attr", selector: "form", attr: "method", value: "post" },
          { label: "El <form> usa enctype=\"multipart/form-data\"", type: "attr", selector: "form", attr: "enctype", value: "multipart/form-data" },
          { label: "<textarea> tiene rows=\"4\"", type: "attr", selector: "textarea[name=\"notas\"]", attr: "rows", value: "4" },
          { label: "<input type=\"file\"> filtra con accept=\"image/*,.pdf\"", type: "attr", selector: "input[type=\"file\"]", attr: "accept", value: "image/*,.pdf" },
          { label: "<input type=\"file\"> permite multiple", type: "attr", selector: "input[type=\"file\"]", attr: "multiple", value: "" },
          { label: "Incluye botón auxiliar type=\"button\" y botón type=\"submit\"", type: "selector", selector: "button[type=\"button\"] ~ button[type=\"submit\"], button[type=\"submit\"] ~ button[type=\"button\"]" }
        ],
        hints: [
          "Agrega method=\"post\" enctype=\"multipart/form-data\" al <form>.",
          "Pon rows=\"4\" en <textarea>, accept=\"image/*,.pdf\" multiple en el file y type=\"button\" / type=\"submit\" en cada <button>."
        ],
        solution: `<form action="/entregar" method="post" enctype="multipart/form-data">
  <textarea name="notas" rows="4"></textarea>
  <input name="archivos" type="file" accept="image/*,.pdf" multiple>
  <button type="button">Vista previa</button>
  <button type="submit">Enviar</button>
</form>`,
        solutionNote: "Listo: el botón de vista previa ya no enviará el formulario accidentalmente y los archivos viajarán bien codificados."
      }
    }
  },

  "formularios-modernos/teclados-moviles-inputmode-enterkeyhint": {
    lead: "En teléfonos y tabletas puedes elegir exactamente qué teclado virtual aparece (inputmode) y qué palabra o icono muestra la tecla Enter (enterkeyhint) usando solo atributos HTML.",
    blocks: [
      { type: "h2", text: "1. inputmode: el teclado ideal sin falsear el tipo" },
      {
        type: "p",
        text: "Muchos datos parecen números pero NO son cantidades matemáticas: códigos SMS de 6 dígitos (004819), códigos postales, CVV o importes con coma decimal según región. Con inputmode controlas el teclado virtual manteniendo type=\"text\":"
      },
      {
        type: "ul",
        items: [
          "inputmode=\"numeric\": dígitos del 0 al 9. Perfecto para PIN, OTP, CVV o código postal.",
          "inputmode=\"decimal\": teclado numérico más separador decimal local (punto o coma). Ideal para precios, pesos o medidas.",
          "inputmode=\"tel\": teclado telefónico completo (con *, # y +).",
          "inputmode=\"email\" y inputmode=\"url\": atajos para @, / o .com incluso en un campo genérico.",
          "inputmode=\"search\": optimizado para búsquedas.",
          "inputmode=\"none\": oculta el teclado del sistema (solo si implementas un teclado propio en pantalla)."
        ]
      },
      { type: "h2", text: "2. enterkeyhint: guía la acción de la tecla Intro" },
      {
        type: "p",
        text: "En móviles, la tecla inferior derecha del teclado cambia su etiqueta o icono según el atributo enterkeyhint del HTML Living Standard. Sus valores estándar son:"
      },
      {
        type: "code",
        filename: "teclados-moviles.html",
        text: `<form action="/verificar" method="post">
  <label for="importe">Importe a transferir</label>
  <input id="importe" name="importe" type="text" inputmode="decimal" enterkeyhint="next" required>

  <label for="otp">Código de 6 dígitos</label>
  <input id="otp" name="otp" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" enterkeyhint="done" required>

  <button type="submit">Confirmar</button>
</form>`
      },
      {
        type: "p",
        text: "Los siete valores válidos de enterkeyhint son: enter, done, go, next, previous, search y send. Tanto inputmode como enterkeyhint funcionan en <input>, <textarea> y elementos con contenteditable."
      },
      {
        type: "callout",
        kind: "ojo",
        text: "inputmode solo cambia el teclado en pantalla; no valida ni bloquea lo que el usuario pegue desde el portapapeles. Combínalo con pattern o minlength cuando necesites reglas estrictas."
      },
      { type: "h2", text: "3. autocapitalize: controla las mayúsculas automáticas" },
      {
        type: "p",
        text: "En los teclados virtuales, autocapitalize decide si se activan las mayúsculas solas: none (u off) para nombres de usuario, códigos o referencias; sentences para texto normal; words para nombres y apellidos; characters para matrículas o códigos en mayúsculas. Los campos email, url y password ya desactivan las mayúsculas por su cuenta."
      },
      {
        type: "code",
        filename: "autocapitalize.html",
        text: `<label for="usuario">Nombre de usuario</label>
<input id="usuario" name="usuario" autocapitalize="none" autocomplete="username" spellcheck="false">

<label for="nombre">Nombre y apellidos</label>
<input id="nombre" name="nombre" autocapitalize="words" autocomplete="name">

<label for="matricula">Matrícula</label>
<input id="matricula" name="matricula" autocapitalize="characters">`
      }
    ],
    summary: [
      "inputmode=\"numeric\" y \"decimal\" muestran teclados numéricos en móviles sin los problemas de type=\"number\".",
      "enterkeyhint personaliza el botón de acción del teclado virtual (next, done, search, send, go, previous, enter).",
      "Para códigos SMS usa type=\"text\", inputmode=\"numeric\", autocomplete=\"one-time-code\" y pattern.",
      "autocapitalize ajusta las mayúsculas automáticas del teclado móvil: none, sentences, words o characters."
    ],
    exercises: {
      topicId: "formularios-modernos/teclados-moviles-inputmode-enterkeyhint",
      quiz: {
        title: "Teclados virtuales en HTML Living Standard",
        questions: [
          {
            prompt: "¿Qué combinación de atributos es la más sólida para un código de verificación por SMS como «049210»?",
            options: [
              "type=\"number\" sin más atributos",
              "type=\"text\" inputmode=\"numeric\" autocomplete=\"one-time-code\" pattern=\"[0-9]{6}\"",
              "type=\"tel\" enterkeyhint=\"previous\""
            ],
            correctIndex: 1,
            explanation: "Conserva ceros iniciales, abre el teclado de dígitos, activa el autorrelleno SMS y valida 6 cifras."
          },
          {
            prompt: "¿Cuál de estos valores es válido para enterkeyhint en un cuadro de chat donde al pulsar Intro se envía el mensaje?",
            options: ["submit", "send", "ok"],
            correctIndex: 1,
            explanation: "Los 7 valores estándar son enter, done, go, next, previous, search y send."
          },
          {
            prompt: "Si quieres cobrar un importe donde el usuario pueda escribir decimales (punto o coma), ¿qué inputmode conviene?",
            options: ["inputmode=\"decimal\"", "inputmode=\"numeric\"", "inputmode=\"none\""],
            correctIndex: 0,
            explanation: "decimal incluye la tecla del separador decimal además de los dígitos."
          },
          {
            prompt: "¿Qué valor de autocapitalize conviene en un campo de nombre de usuario?",
            options: [
              "words",
              "characters",
              "none"
            ],
            correctIndex: 2,
            explanation: "Un nombre de usuario no debe empezar en mayúscula por accidente; none desactiva las mayúsculas automáticas."
          }
        ]
      },
      order: {
        title: "Flujo móvil paso a paso",
        instruction: "Ordena este formulario móvil desde el buscador hasta el código de confirmación.",
        items: [
          "  <input id=\"otp\" name=\"otp\" type=\"text\" inputmode=\"numeric\" enterkeyhint=\"done\">",
          "  <input id=\"precio\" name=\"precio\" type=\"text\" inputmode=\"decimal\" enterkeyhint=\"next\">",
          "<form action=\"/pago\" method=\"post\">",
          "</form>",
          "  <input id=\"buscar\" name=\"q\" type=\"search\" enterkeyhint=\"search\">"
        ],
        correctOrder: [2, 4, 1, 0, 3],
        explanation: "Buscador (search), campo intermedio (next), campo final (done) y cierre </form>."
      },
      detective: {
        title: "Teclado incorrecto por valor inventado",
        symptom: "En teléfonos sigue apareciendo el teclado alfabético completo en el campo del código postal.",
        lines: [
          "<form>",
          "  <label for=\"cp\">Código postal</label>",
          "  <input id=\"cp\" name=\"cp\" type=\"text\" inputmode=\"number\" enterkeyhint=\"next\">",
          "  <label for=\"nota\">Nota</label>",
          "  <input id=\"nota\" name=\"nota\" type=\"text\" enterkeyhint=\"done\">",
          "</form>"
        ],
        bugLineIndex: 2,
        hint: "Comprueba si el valor escrito en inputmode existe en el estándar HTML.",
        fixes: [
          "Cambiar inputmode=\"number\" por inputmode=\"numeric\"",
          "Cambiar enterkeyhint=\"next\" por enterkeyhint=\"submit\"",
          "Cambiar name=\"cp\" por name=\"numeric\""
        ],
        correctFixIndex: 0,
        explanation: "El valor válido en HTML Living Standard es \"numeric\" (o \"decimal\"), nunca \"number\"."
      },
      lab: {
        title: "Optimiza los teclados de un formulario móvil",
        instruction: "Configura en el formulario: (1) el campo importe con inputmode=\"decimal\" y enterkeyhint=\"next\"; (2) el campo otp con inputmode=\"numeric\", autocomplete=\"one-time-code\" y enterkeyhint=\"done\"; (3) el campo q con type=\"search\" y enterkeyhint=\"search\".",
        initialCode: `<form>
  <input name="q" type="search">
  <input name="importe" type="text">
  <input name="otp" type="text">
</form>`,
        rules: [
          { label: "El campo q tiene enterkeyhint=\"search\"", type: "attr", selector: "input[name=\"q\"][type=\"search\"]", attr: "enterkeyhint", value: "search" },
          { label: "El campo importe usa inputmode=\"decimal\"", type: "attr", selector: "input[name=\"importe\"]", attr: "inputmode", value: "decimal" },
          { label: "El campo importe usa enterkeyhint=\"next\"", type: "attr", selector: "input[name=\"importe\"]", attr: "enterkeyhint", value: "next" },
          { label: "El campo otp usa inputmode=\"numeric\"", type: "attr", selector: "input[name=\"otp\"]", attr: "inputmode", value: "numeric" },
          { label: "El campo otp tiene autocomplete=\"one-time-code\" y enterkeyhint=\"done\"", type: "attr", selector: "input[name=\"otp\"][autocomplete=\"one-time-code\"]", attr: "enterkeyhint", value: "done" }
        ],
        hints: [
          "En q añade enterkeyhint=\"search\"; en importe añade inputmode=\"decimal\" enterkeyhint=\"next\".",
          "En otp añade inputmode=\"numeric\" autocomplete=\"one-time-code\" enterkeyhint=\"done\"."
        ],
        solution: `<form>
  <input name="q" type="search" enterkeyhint="search">
  <input name="importe" type="text" inputmode="decimal" enterkeyhint="next">
  <input name="otp" type="text" inputmode="numeric" autocomplete="one-time-code" enterkeyhint="done">
</form>`,
        solutionNote: "Cada campo adapta tanto el teclado numérico/búsqueda como la tecla de acción inferior en dispositivos táctiles."
      }
    }
  },

  "formularios-modernos/validacion-nativa-sin-js": {
    lead: "HTML incluye un motor completo de validación de restricciones: campos obligatorios, longitudes, rangos y expresiones regulares, más el atributo formnovalidate para botones secundarios.",
    blocks: [
      { type: "h2", text: "1. Atributos declarativos de validación" },
      {
        type: "p",
        text: "Antes de enviar un formulario, el navegador comprueba automáticamente estas reglas en sus controles:"
      },
      {
        type: "ul",
        items: [
          "required: impide el envío si el campo está vacío (en un grupo de radios basta ponerlo en uno; en checkbox exige marcar esa casilla).",
          "minlength y maxlength: longitud mínima y máxima en caracteres para entradas de texto y <textarea>.",
          "min, max y step: límites numéricos o temporales en number, range, date y time.",
          "pattern: expresión regular que debe cumplir TODO el texto introducido. HTML añade implícitamente ^ al principio y $ al final, así que no hace falta escribirlos. Acompáñalo siempre de un texto claro o title que explique el formato esperado."
        ]
      },
      {
        type: "code",
        filename: "validacion-nativa.html",
        text: `<form action="/publicar" method="post">
  <label for="titulo">Título (mínimo 5 caracteres)</label>
  <input id="titulo" name="titulo" type="text" minlength="5" maxlength="80" required>

  <label for="ref">Referencia (formato AB-123)</label>
  <input id="ref" name="ref" type="text" pattern="[A-Z]{2}-[0-9]{3}" title="Dos mayúsculas, guion y tres cifras" required>

  <button type="submit" formnovalidate>Guardar borrador</button>
  <button type="submit">Publicar ahora</button>
</form>`
      },
      { type: "h2", text: "2. novalidate vs formnovalidate" },
      {
        type: "p",
        text: "Si colocas novalidate en <form>, desactivas la validación del navegador para TODO el formulario (útil solo si vas a mostrar mensajes personalizados con la Constraint Validation API de JavaScript)."
      },
      {
        type: "p",
        text: "En cambio, cuando un formulario tiene un botón principal que sí debe validar («Publicar») y un botón secundario que guarda trabajo a medias («Guardar borrador»), pon el atributo booleano formnovalidate únicamente en el botón secundario."
      },
      {
        type: "callout",
        kind: "tip",
        text: "En CSS moderno puedes estilizar errores solo después de que el usuario haya interactuado con el campo gracias a :user-valid y :user-invalid, evitando marcar todo en rojo nada más cargar la página."
      },
      { type: "h2", text: "3. Mensajes de error accesibles: aria-invalid y aria-describedby" },
      {
        type: "p",
        text: "Los avisos nativos del navegador desaparecen en segundos, no se pueden diseñar y no sirven para los errores que detecta el servidor (un correo ya registrado, por ejemplo). Para esos casos escribe el error como texto visible junto al campo y conéctalo con el control:"
      },
      {
        type: "ul",
        items: [
          "aria-describedby enlaza el campo con su ayuda y con su mensaje de error: el lector de pantalla los lee al llegar al campo. Admite varios id separados por espacios.",
          "aria-invalid=\"true\" anuncia que el valor actual es incorrecto. Ponlo solo cuando de verdad hay un error (al devolver el formulario o tras validar), nunca de entrada en un campo vacío.",
          "El mensaje debe decir cómo corregirlo («Escribe 5 cifras, por ejemplo 28013»), no solo que algo está mal."
        ]
      },
      {
        type: "code",
        filename: "error-accesible.html",
        text: `<!-- Así lo devuelve el servidor cuando el código postal no es válido -->
<label for="cp">Código postal</label>
<input id="cp" name="cp" inputmode="numeric" pattern="[0-9]{5}" required
       aria-invalid="true" aria-describedby="cp-ayuda cp-error" value="2801">
<p id="cp-ayuda">Cinco cifras, sin espacios.</p>
<p id="cp-error" class="error">El código postal debe tener 5 cifras, por ejemplo 28013.</p>`
      },
      {
        type: "callout",
        kind: "tip",
        text: "Reparte el trabajo: :user-invalid (del consejo anterior) se encarga del aspecto visual en el navegador, y aria-invalid comunica el estado a las tecnologías de apoyo, también para los errores que solo detecta el servidor."
      }
    ],
    summary: [
      "required, minlength/maxlength, min/max/step y pattern validan sin JavaScript.",
      "pattern valida la cadena completa automáticamente (no necesita ^ ni $) y debe explicarse al usuario.",
      "formnovalidate en un <button type=\"submit\"> permite enviar borradores saltándose las restricciones solo en ese botón.",
      "Los errores del servidor se escriben como texto visible, enlazado con aria-describedby y marcado con aria-invalid=\"true\" solo cuando hay error."
    ],
    exercises: {
      topicId: "formularios-modernos/validacion-nativa-sin-js",
      quiz: {
        title: "Reglas de validación nativa",
        questions: [
          {
            prompt: "Un formulario de artículos tiene campos required, pero el botón «Guardar borrador» debe poder enviarse aunque falten campos. ¿Qué atributo añades?",
            options: [
              "novalidate en la etiqueta <form>",
              "formnovalidate en el <button type=\"submit\"> de borrador",
              "disabled en los campos required"
            ],
            correctIndex: 1,
            explanation: "formnovalidate omite la validación únicamente cuando se pulsa ese botón concreto."
          },
          {
            prompt: "Al usar pattern=\"[A-Z]{3}[0-9]{2}\", ¿qué comprueba el navegador?",
            options: [
              "Que el texto completo tenga exactamente 3 mayúsculas seguidas de 2 dígitos",
              "Que contenga esas letras en cualquier parte aunque haya texto extra",
              "Solo funciona si añadimos ^ y $ manualmente"
            ],
            correctIndex: 0,
            explanation: "HTML ancla automáticamente el patrón al inicio y al final del valor."
          },
          {
            prompt: "¿Cuándo debe aparecer aria-invalid=\"true\" en un campo?",
            options: [
              "Siempre, desde que carga la página, para avisar de que es obligatorio",
              "Solo cuando el valor actual es incorrecto, por ejemplo al devolver el formulario con errores",
              "Nunca: aria-invalid está obsoleto"
            ],
            correctIndex: 1,
            explanation: "Marcar un campo vacío como inválido desde el inicio hace que el lector de pantalla anuncie un error que la persona aún no ha cometido."
          }
        ]
      },
      order: {
        title: "Formulario con borrador y publicación",
        instruction: "Ordena las líneas para que los campos se validen al publicar pero permitan guardar borrador.",
        items: [
          "  <button type=\"submit\">Publicar</button>",
          "  <input id=\"sku\" name=\"sku\" type=\"text\" pattern=\"[A-Z]{2}-[0-9]{3}\" required>",
          "<form action=\"/productos\" method=\"post\">",
          "  <button type=\"submit\" formnovalidate>Guardar borrador</button>",
          "</form>"
        ],
        correctOrder: [2, 1, 3, 0, 4],
        explanation: "Abre <form>, define el campo validado, coloca los botones submit (con y sin formnovalidate) y cierra </form>."
      },
      detective: {
        title: "El botón «Publicar» envía campos vacíos sin avisar",
        symptom: "Alguien intentó que «Guardar borrador» no validara, pero ahora ni siquiera el botón principal «Publicar» exige los campos required.",
        lines: [
          "<form action=\"/articulo\" method=\"post\" novalidate>",
          "  <label for=\"tit\">Título</label>",
          "  <input id=\"tit\" name=\"titulo\" type=\"text\" minlength=\"5\" required>",
          "  <button type=\"submit\">Guardar borrador</button>",
          "  <button type=\"submit\">Publicar</button>",
          "</form>"
        ],
        bugLineIndex: 0,
        hint: "Revisa qué atributo en <form> apagó la validación para ambos botones.",
        fixes: [
          "Quitar novalidate de <form> y añadir formnovalidate solo al botón «Guardar borrador»",
          "Añadir pattern=\".*\" al input",
          "Cambiar el botón Publicar a type=\"button\""
        ],
        correctFixIndex: 0,
        explanation: "novalidate en <form> desactiva toda la validación nativa; formnovalidate la omite de forma selectiva por botón."
      },
      lab: {
        title: "Validación declarativa con botón de borrador",
        instruction: "Completa el <form> sin usar novalidate en <form>: haz obligatorio titulo con minlength=\"5\", exige en codigo el pattern=\"[A-Z]{2}-[0-9]{3}\" y required, pon formnovalidate en el botón de borrador y deja un segundo <button type=\"submit\"> normal para publicar.",
        initialCode: `<form action="/articulo" method="post" novalidate>
  <input name="titulo" type="text">
  <input name="codigo" type="text">
  <button type="submit">Guardar borrador</button>
  <button type="submit">Publicar</button>
</form>`,
        rules: [
          { label: "El <form> NO tiene novalidate", type: "forbidSelector", selector: "form[novalidate]" },
          { label: "titulo es required y tiene minlength=\"5\"", type: "attr", selector: "input[name=\"titulo\"][minlength=\"5\"]", attr: "required", value: "" },
          { label: "codigo tiene pattern=\"[A-Z]{2}-[0-9]{3}\" y required", type: "attr", selector: "input[name=\"codigo\"][pattern=\"[A-Z]{2}-[0-9]{3}\"]", attr: "required", value: "" },
          { label: "Un botón tiene formnovalidate", type: "attr", selector: "button[type=\"submit\"]", attr: "formnovalidate", value: "" },
          { label: "Hay un segundo botón submit sin formnovalidate", type: "selector", selector: "button[type=\"submit\"]:not([formnovalidate])" }
        ],
        hints: [
          "Borra novalidate del <form>.",
          "Añade minlength=\"5\" required en titulo y pattern=\"[A-Z]{2}-[0-9]{3}\" required en codigo.",
          "Añade formnovalidate únicamente en el botón «Guardar borrador»."
        ],
        solution: `<form action="/articulo" method="post">
  <input name="titulo" type="text" minlength="5" required>
  <input name="codigo" type="text" pattern="[A-Z]{2}-[0-9]{3}" required>
  <button type="submit" formnovalidate>Guardar borrador</button>
  <button type="submit">Publicar</button>
</form>`,
        solutionNote: "Validación nativa completa: Publicar exige ambos campos válidos, mientras Guardar borrador pasa directo."
      }
    }
  },

  "formularios-modernos/output-progress-y-meter": {
    lead: "HTML incluye tres elementos específicos para comunicar resultados e indicadores de estado: <output> para resultados calculados, <progress> para tareas en curso y <meter> para mediciones dentro de un rango.",
    blocks: [
      { type: "h2", text: "1. <output>: el resultado de un cálculo o acción" },
      {
        type: "p",
        text: "Usa <output> para mostrar el resultado derivado de otros controles del formulario (un presupuesto, una conversión o el valor actual de un slider). Con el atributo for indicas los id (separados por espacios) de los campos que intervienen en el cálculo."
      },
      {
        type: "p",
        text: "Además, los lectores de pantalla tratan <output> como una región viva implícita (equivalente a role=\"status\"), anunciando cambios sin interrumpir al usuario."
      },
      { type: "h2", text: "2. <progress>: avance de una tarea que termina" },
      {
        type: "p",
        text: "<progress> representa cuánto falta para completar un proceso (subir un archivo, completar pasos de un registro, descargar un paquete). Acepta value y max (por defecto max vale 1)."
      },
      {
        type: "p",
        text: "Si aún no conoces cuánto durará la tarea (estado indeterminado), omite por completo el atributo value: <progress>Cargando…</progress>. Pon siempre un texto de respaldo dentro de la etiqueta."
      },
      { type: "h2", text: "3. <meter>: mediciones escalares en un rango conocido" },
      {
        type: "p",
        text: "A diferencia de <progress>, <meter> mide un estado o proporción estática dentro de límites conocidos: espacio usado en disco, nivel de batería, puntuación de un test o fuerza de una contraseña."
      },
      {
        type: "code",
        filename: "indicadores.html",
        text: `<form oninput="total.value = Number(horas.value) * Number(tarifa.value)">
  <input id="horas" name="horas" type="number" value="4">
  <input id="tarifa" name="tarifa" type="number" value="25">
  <output name="total" for="horas tarifa">100</output> €
</form>

<p>Subida de copia: <progress value="60" max="100">60 %</progress></p>

<p>Espacio libre:
  <meter min="0" max="100" low="20" high="80" optimum="90" value="75">75 %</meter>
</p>`
      },
      {
        type: "callout",
        kind: "ojo",
        text: "Solo <meter> admite los atributos low, high y optimum (con los que el navegador colorea verde, amarillo o rojo la barra según lo cerca que esté del valor óptimo). <progress> únicamente usa value y max."
      }
    ],
    summary: [
      "<output for=\"id1 id2\"> muestra el resultado de cálculos vinculados a controles.",
      "<progress> mide el avance de una tarea (sin value = indeterminado).",
      "<meter> representa medidas dentro de un rango (min, max, value) con umbrales low, high y optimum."
    ],
    exercises: {
      topicId: "formularios-modernos/output-progress-y-meter",
      quiz: {
        title: "Elegir entre output, progress y meter",
        questions: [
          {
            prompt: "Quieres mostrar que un disco duro tiene ocupados 85 GB de 100 GB (y marcar alerta si pasa de 80). ¿Qué elemento usas?",
            options: ["<progress>", "<meter>", "<output>"],
            correctIndex: 1,
            explanation: "El uso de disco es una medición dentro de un rango con umbrales (low/high/optimum), no una tarea temporal."
          },
          {
            prompt: "¿Cómo indicas en <progress> que una descarga está en marcha pero aún no se conoce el porcentaje?",
            options: [
              "Poniendo value=\"-1\"",
              "Omitiendo el atributo value (<progress>Cargando…</progress>)",
              "Poniendo optimum=\"0\""
            ],
            correctIndex: 1,
            explanation: "Un <progress> sin atributo value entra automáticamente en modo indeterminado."
          },
          {
            prompt: "¿Qué va dentro del atributo for de <output>?",
            options: [
              "Una lista de id separados por espacios de los campos usados en el cálculo",
              "La URL del servidor",
              "El número máximo de decimales"
            ],
            correctIndex: 0,
            explanation: "for=\"horas tarifa\" relaciona explícitamente <output> con los inputs que lo alimentan."
          }
        ]
      },
      order: {
        title: "Calculadora declarativa con <output>",
        instruction: "Ordena el bloque para calcular el subtotal a partir de dos campos.",
        items: [
          "  <output name=\"total\" for=\"cantidad precio\">60</output>",
          "  <input id=\"precio\" name=\"precio\" type=\"number\" value=\"20\">",
          "<form>",
          "</form>",
          "  <input id=\"cantidad\" name=\"cantidad\" type=\"number\" value=\"3\">"
        ],
        correctOrder: [2, 4, 1, 0, 3],
        explanation: "Primero el formulario, luego los dos inputs (cantidad y precio) referenciados en <output for=\"cantidad precio\"> y el cierre </form>."
      },
      detective: {
        title: "Atributos de rango en la etiqueta equivocada",
        symptom: "El indicador de batería muestra un porcentaje, pero usa low, high y optimum sobre una etiqueta pensada para progreso de tareas.",
        lines: [
          "<section>",
          "  <h2>Estado del dispositivo</h2>",
          "  <p>Batería restante:",
          "    <progress min=\"0\" max=\"100\" low=\"20\" high=\"80\" optimum=\"90\" value=\"75\">75%</progress>",
          "  </p>",
          "</section>"
        ],
        bugLineIndex: 3,
        hint: "Comprueba qué etiqueta HTML admite min, low, high y optimum.",
        fixes: [
          "Sustituir <progress ...></progress> por <meter ...></meter>",
          "Quitar el atributo max=\"100\"",
          "Cambiar la etiqueta por <output>"
        ],
        correctFixIndex: 0,
        explanation: "La batería es una medición dentro de un rango conocido y corresponde a <meter>, que sí interpreta low, high y optimum."
      },
      lab: {
        title: "Panel con <output>, <progress> y <meter>",
        instruction: "Completa el bloque con: (1) un <output for=\"horas tarifa\"> junto a inputs con id=\"horas\" e id=\"tarifa\"; (2) un <progress value=\"60\" max=\"100\">; (3) un <meter min=\"0\" max=\"100\" low=\"25\" high=\"80\" optimum=\"90\" value=\"75\">.",
        initialCode: `<section>
  <form>
    <input id="horas" name="horas" type="number" value="4">
    <input id="tarifa" name="tarifa" type="number" value="25">
  </form>
</section>`,
        rules: [
          { label: "<output> referencia for=\"horas tarifa\"", type: "attr", selector: "form output", attr: "for", value: "horas tarifa" },
          { label: "Incluye <progress> con value=\"60\" y max=\"100\"", type: "attr", selector: "progress[max=\"100\"]", attr: "value", value: "60" },
          { label: "Incluye <meter> con low=\"25\", high=\"80\" y optimum=\"90\"", type: "attr", selector: "meter[low=\"25\"][high=\"80\"]", attr: "optimum", value: "90" },
          { label: "El <meter> marca value=\"75\" y max=\"100\"", type: "attr", selector: "meter[max=\"100\"]", attr: "value", value: "75" }
        ],
        hints: [
          "Dentro de <form> agrega <output for=\"horas tarifa\">100</output>.",
          "Debajo añade <progress value=\"60\" max=\"100\">60%</progress> y <meter min=\"0\" max=\"100\" low=\"25\" high=\"80\" optimum=\"90\" value=\"75\">75%</meter>."
        ],
        solution: `<section>
  <form>
    <input id="horas" name="horas" type="number" value="4">
    <input id="tarifa" name="tarifa" type="number" value="25">
    <output name="total" for="horas tarifa">100</output>
  </form>
  <progress value="60" max="100">60%</progress>
  <meter min="0" max="100" low="25" high="80" optimum="90" value="75">75%</meter>
</section>`,
        solutionNote: "Has diferenciado con precisión cálculo (<output>), avance de tarea (<progress>) y medición con umbrales (<meter>)."
      }
    }
  },

  "formularios-modernos/reto-de-marcado": {
    lead: "Reto final de la Sección 8: combina <form>, grupos accesibles con <fieldset>/<legend>, controles semánticos, <select> con <hr>, teclados móviles y validación nativa con formnovalidate.",
    blocks: [
      { type: "h2", text: "Tu misión de cierre de sección" },
      {
        type: "p",
        text: "Un buen formulario en producción no depende de librerías pesadas para funcionar: nace accesible, validado, amigable en pantallas táctiles y con la semántica exacta desde el propio HTML."
      },
      {
        type: "callout",
        kind: "tip",
        text: "En el Laboratorio final revisa cada requisito del panel derecho uno a uno: nombres de atributos, vinculación for/id, atributos booleanos sin valor (\"required\", \"selected\", \"formnovalidate\") y el separador <hr> dentro de <select>."
      }
    ],
    summary: [
      "Elige method=\"post\" (y multipart/form-data si subes archivos) y da name a todo control que deba enviarse.",
      "Asocia cada control con <label> y agrupa con <fieldset> + <legend>.",
      "Combina tipos semánticos, inputmode/enterkeyhint, validación declarativa y formnovalidate en botones secundarios."
    ],
    exercises: {
      topicId: "formularios-modernos/reto-de-marcado",
      quiz: {
        title: "Repaso integral de formularios modernos",
        questions: [
          {
            prompt: "¿Qué combinación cumple correctamente el HTML Living Standard para un formulario de pedido completo?",
            options: [
              "<form method=\"get\"> con <input type=\"password\"> y <button>Guardar borrador</button>",
              "<form action=\"/pedido\" method=\"post\"> con <fieldset><legend>, <label for>, <select> con <hr> y <button type=\"submit\" formnovalidate> para borrador",
              "<form novalidate> cuando queremos que required bloquee los campos vacíos"
            ],
            correctIndex: 1,
            explanation: "POST protege datos personales, fieldset/legend y label dan accesibilidad, <hr> en <select> separa opciones y formnovalidate exime solo al borrador."
          },
          {
            prompt: "¿Cuál de estas afirmaciones sobre controles nativos es cierta?",
            options: [
              "<textarea> guarda su valor inicial en el atributo value",
              "<meter> admite low, high y optimum; <progress> no",
              "inputmode=\"numeric\" impide automáticamente pegar letras con Ctrl+V"
            ],
            correctIndex: 1,
            explanation: "low, high y optimum son exclusivos de <meter>; inputmode solo ajusta el teclado virtual."
          }
        ]
      },
      order: {
        title: "Arquitectura de un formulario completo",
        instruction: "Ordena las piezas desde la apertura del formulario hasta el envío final.",
        items: [
          "  <button type=\"submit\">Confirmar inscripción</button>",
          "    <input id=\"correo\" name=\"correo\" type=\"email\" autocomplete=\"email\" required>",
          "<form action=\"/inscripcion\" method=\"post\" autocomplete=\"on\">",
          "  <fieldset><legend>Datos personales</legend>",
          "    <label for=\"correo\">Correo</label>",
          "  </fieldset>",
          "</form>"
        ],
        correctOrder: [2, 3, 4, 1, 5, 0, 6],
        explanation: "<form> envuelve el <fieldset> con su <legend>, <label> + <input>, el botón submit y </form>."
      },
      detective: {
        title: "Auditoría de formulario roto",
        symptom: "El campo del código postal elimina los ceros iniciales (08001 pasa a 8001) y cambia al girar la rueda del ratón.",
        lines: [
          "<form action=\"/envio\" method=\"post\">",
          "  <fieldset>",
          "    <legend>Entrega</legend>",
          "    <label for=\"cp\">Código postal</label>",
          "    <input id=\"cp\" name=\"cp\" type=\"number\" required>",
          "    <button type=\"submit\" formnovalidate>Guardar borrador</button>",
          "    <button type=\"submit\">Finalizar</button>",
          "  </fieldset>",
          "</form>"
        ],
        bugLineIndex: 4,
        hint: "Observa qué atributo type está usando el código postal.",
        fixes: [
          "Cambiar type=\"number\" por type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{5}\" required",
          "Quitar formnovalidate del botón borrador",
          "Borrar <legend>Entrega</legend>"
        ],
        correctFixIndex: 0,
        explanation: "Los códigos postales nunca deben usar type=\"number\"; type=\"text\" + inputmode=\"numeric\" + pattern preserva ceros iniciales y abre el teclado numérico."
      },
      lab: {
        title: "Reto integrador: formulario de alta y reserva",
        instruction: "Construye un <form action=\"/alta\" method=\"post\"> que contenga: (1) un <fieldset> con <legend> como primer hijo; (2) <label for=\"correo\"> vinculado a <input id=\"correo\" name=\"correo\" type=\"email\" required>; (3) <input name=\"cp\" type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{5}\" enterkeyhint=\"next\" required>; (4) un <select name=\"plan\"> con <hr> y un <option selected>; (5) un botón <button type=\"submit\" formnovalidate> y un <button type=\"submit\"> principal.",
        initialCode: `<form>
  <input name="correo" type="text">
  <input name="cp" type="number">
  <select name="plan">
    <option value="basico">Básico</option>
    <option value="pro">Pro</option>
  </select>
  <button>Borrador</button>
  <button>Enviar</button>
</form>`,
        rules: [
          { label: "El <form> tiene action=\"/alta\" y method=\"post\"", type: "attr", selector: "form[action=\"/alta\"]", attr: "method", value: "post" },
          { label: "Usa <fieldset> con <legend> como primer hijo", type: "selector", selector: "form fieldset > legend:first-child" },
          { label: "Incluye <label for=\"correo\">", type: "selector", selector: "form label[for=\"correo\"]" },
          { label: "El campo <input id=\"correo\" type=\"email\"> es required", type: "attr", selector: "form input#correo[type=\"email\"]", attr: "required", value: "" },
          { label: "El campo cp usa type=\"text\", inputmode=\"numeric\" y pattern=\"[0-9]{5}\"", type: "attr", selector: "input[name=\"cp\"][type=\"text\"][inputmode=\"numeric\"]", attr: "pattern", value: "[0-9]{5}" },
          { label: "El campo cp indica enterkeyhint=\"next\"", type: "attr", selector: "input[name=\"cp\"]", attr: "enterkeyhint", value: "next" },
          { label: "<select name=\"plan\"> incluye <hr> nativo", type: "selector", selector: "select[name=\"plan\"] hr" },
          { label: "<select name=\"plan\"> tiene un <option selected>", type: "attr", selector: "select[name=\"plan\"] option", attr: "selected", value: "" },
          { label: "Botón secundario con formnovalidate y botón principal submit", type: "selector", selector: "button[type=\"submit\"][formnovalidate] ~ button[type=\"submit\"]:not([formnovalidate]), button[type=\"submit\"]:not([formnovalidate]) ~ button[type=\"submit\"][formnovalidate]" }
        ],
        hints: [
          "Pon action=\"/alta\" method=\"post\" en <form> y envuelve los campos en <fieldset><legend>...</legend>...</fieldset>.",
          "Asocia <label for=\"correo\">Correo</label> con <input id=\"correo\" name=\"correo\" type=\"email\" required>, y cambia cp a type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{5}\" enterkeyhint=\"next\" required.",
          "Añade <hr> dentro de <select name=\"plan\"> y selected en un <option>; define ambos botones con type=\"submit\" (uno con formnovalidate)."
        ],
        solution: `<form action="/alta" method="post">
  <fieldset>
    <legend>Datos de alta</legend>
    <label for="correo">Correo electrónico</label>
    <input id="correo" name="correo" type="email" autocomplete="email" required>

    <label for="cp">Código postal</label>
    <input id="cp" name="cp" type="text" inputmode="numeric" pattern="[0-9]{5}" enterkeyhint="next" required>

    <label for="plan">Plan elegido</label>
    <select id="plan" name="plan">
      <option value="">Selecciona un plan…</option>
      <hr>
      <option value="basico">Básico</option>
      <option value="pro" selected>Pro</option>
    </select>
  </fieldset>

  <button type="submit" formnovalidate>Guardar borrador</button>
  <button type="submit">Completar alta</button>
</form>`,
        solutionNote: "¡Sección 8 superada! Ya dominas formularios modernos, accesibles y validados de forma nativa en HTML."
      }
    }
  }
};
