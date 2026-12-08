# domina.html

**Aprende HTML5 viendo su estructura real.** Curso gratuito en español, sin registro ni cuentas: lecciones cortas y directas, un visor interactivo que traduce tus etiquetas al árbol DOM y de accesibilidad al instante, ejercicios autocorregibles y proyectos paso a paso.

**👉 [domina-html.pages.dev](https://domina-html.pages.dev/)**

![Portada de domina.html con el título «Aprende HTML5 viendo su estructura real», barra lateral de 13 secciones, botón superior de Proyectos y visor vivo HTML5 ↔ DOM](docs/capturas/portada.png)

| | |
|---|---|
| **13 secciones** | de «Antes de empezar» hasta «Estándares, legado y futuro» (HTML Living Standard) |
| **82 lecciones** | 100% publicadas, una idea concreta por tema y código resaltado con botón para copiar |
| **Visor DOM & A11y** | editor HTML5 en vivo + árbol de nodos y roles implícitos de accesibilidad + vista previa aislada |
| **4 retos por lección** | Autoevaluación paso a paso, Ordenar marcado, Detective de errores y Laboratorio en vivo (`328` ejercicios en total) |
| **Proyectos HTML5** | sección [`/proyectos`](https://domina-html.pages.dev/proyectos) en Bento Grid con descargas `.zip`, demo viva y guía paso a paso |
| **Glosario A–W** | términos, etiquetas modernas y conceptos de accesibilidad con filtro instantáneo y enlace directo al temario |
| **Reporte de errores** | cada lección, reto y proyecto termina con «¿Viste un error…? Avísame en GitHub», que abre un formulario de issue con la página ya rellenada |

## Qué lo hace distinto

### 1. Un visor vivo que traduce tu HTML al árbol DOM y A11y

El navegador no dibuja texto plano: construye un árbol de nodos con jerarquía y roles semánticos. Cada concepto estructural incluye un visor interactivo de tres paneles en tiempo real:

- **Editor tipo IDE (`index.html`):** resaltado sintáctico en vivo, presets comparables y botón **Copiar**.
- **Árbol DOM & A11y:** muestra al instante qué nodos padre-hijo nacen de tu código y qué rol de accesibilidad expone cada elemento (`banner`, `navigation`, `main`, `search`, `heading`, `dialog`, `button`, `textbox`, etc.).
- **Vista previa real:** renderizada de forma aislada dentro de Shadow DOM para probar `<dialog>`, `popover`, `<details>`, formularios nativos o cambios de modo claro/oscuro sin salir de la lección.

### 2. Práctica fija a tu lado mientras lees

Cada lección mantiene fijado en escritorio el panel **¡A practicar!** (`Autoevaluación`, `Ordenar`, `Detective` y `Laboratorio`) para resolver los ejercicios mientras consultas la explicación:

- **Autoevaluación:** pregunta por pregunta, con barra de progreso y explicación inmediata en cada respuesta.
- **Ordenar estructura:** reorganiza etiquetas y bloques en la secuencia HTML válida.
- **Detective de marcado:** localiza la línea exacta que rompe una regla semántica o de accesibilidad y elige su corrección.
- **Laboratorio en vivo:** escribe HTML real y valida cada requisito declarativo (`DOMParser` en el navegador) hasta completar la lección.

![Vista de lección de domina.html con el editor IDE, árbol DOM en vivo y el panel lateral fijo de Autoevaluación](docs/capturas/leccion.png)

### 3. Proyectos integradores solo con HTML5

Desde el botón **Proyectos** en la cabecera superior accedes al [mapa en Bento Grid](https://domina-html.pages.dev/proyectos) con 8 proyectos reales por niveles (*Fácil*, *Intermedio*, *Avanzado* y *Proyecto final*), todos publicados. Cada proyecto vive en su propio repositorio ([`domina-html-proyectos`](https://github.com/renzoov/domina-html-proyectos)), conectado aquí mediante submódulo en `proyectos/`:

- Descargas **`proyecto-inicial.zip`** (`estilos.css` terminado + `index.html` con comentarios `<!-- PASO n -->` para enfocarte solo en HTML5). En el proyecto final el inicial es una web heredada rota y cada paso te muestra el fragmento antiguo que debes sustituir.
- Sigues la guía paso a paso con pistas, solución copiable y casillas de avance.
- Comparas tu trabajo abriendo la **demo en ejecución** o descargando **`proyecto-final.zip`**.

| N.º | Proyecto | Nivel | Conceptos clave |
|---|---|---|---|
| 01 | [Ficha editorial de perfil](https://domina-html.pages.dev/proyectos/ficha-de-perfil) | Fácil | `<!DOCTYPE>`, `<header>`, `<time>`, `<address>` |
| 02 | [Carta de cafetería y glosario](https://domina-html.pages.dev/proyectos/carta-de-cafeteria) | Fácil | `<dl>`/`<dt>`/`<dd>`, `<ol>`, anclas `#`, `<mark>` |
| 03 | [Comparativa accesible de planes](https://domina-html.pages.dev/proyectos/tabla-de-planes) | Intermedio | `<table>`, `<colgroup>`, `scope`, `colspan` |
| 04 | [Portada documental con buscador](https://domina-html.pages.dev/proyectos/portada-con-buscador) | Intermedio | `<search>`, skip link, `<article>`, `noopener` |
| 05 | [Galería multimedia adaptable](https://domina-html.pages.dev/proyectos/galeria-multimedia) | Intermedio | `<picture>`, `fetchpriority`, `<track>`, `<audio>` |
| 06 | [Formulario completo de inscripción](https://domina-html.pages.dev/proyectos/formulario-de-reserva) | Avanzado | `<fieldset>`, `inputmode`, `<datalist>`, `formnovalidate` |
| 07 | [Centro de ayuda interactivo sin JS](https://domina-html.pages.dev/proyectos/centro-de-ayuda) | Avanzado | `popover`, `<dialog>`, `commandfor`, `hidden="until-found"` |
| 08 | [Auditoría y rescate de HTML roto](https://domina-html.pages.dev/proyectos/rescate-html-roto) | Proyecto final | auditoría de accesibilidad, landmarks, teclado, HTML Living |

![Pantalla Bento Grid de Proyectos HTML5 agrupados por dificultad](docs/capturas/proyectos.png)

![Guía paso a paso del Proyecto 01 (Ficha editorial de perfil) con captura previa, descargas zip, demo en vivo y panel de avance](docs/capturas/proyecto-01.png)

## El temario completo (`82/82` temas publicados)

0. **Antes de empezar** (4 temas)
1. **Anatomía y fundamentos del documento** (6 temas)
2. **Metadatos, `<head>` y SEO técnico** (7 temas)
3. **Texto, significado y jerarquía** (7 temas)
4. **Enlaces y navegación** (5 temas)
5. **Listas y tablas de datos** (6 temas)
6. **Semántica estructural y arquitectura de página** (6 temas)
7. **Imágenes, multimedia y gráficos en HTML** (9 temas)
8. **Formularios modernos y validación nativa** (10 temas)
9. **HTML interactivo y declarativo** (`<details>`, `<dialog>`, `popover`, Invoker Commands, `inert`, `hidden="until-found"`) (7 temas)
10. **Accesibilidad (a11y) desde el HTML** (6 temas)
11. **Embebidos y puente mínimo con CSS y JS** (5 temas)
12. **Estándares, legado y qué sigue** (4 temas)

## Tu progreso y tema, guardados en el navegador

No necesitas cuenta ni backend: todo el avance de lecciones, retos resueltos, pasos de proyectos y la preferencia entre modo claro (**Papel kraft**) y modo oscuro (**Noche risográfica**) se guarda en `localStorage`. En [`/temario`](https://domina-html.pages.dev/temario) puedes descargar un respaldo `.json` y cargarlo en otro navegador para fusionar tu progreso.

## Diseño y tecnología

- **Dirección visual:** *Imprenta Risográfica* (`DESIGN.md`), con paleta en papel kraft cálido (`#E3D9C3`), tinta azul cobalto (`#193A8A`), naranja risográfico (`#F06A43`) y modo oscuro dedicado (`#121826`), usando las fuentes autoalojadas **Barlow Condensed**, **Source Sans 3** y **Martian Mono**, precargadas, con caché de un año (`public/_headers`) y respaldos del sistema con métricas ajustadas para que el texto no salte mientras cargan.
- **Stack:** [Astro](https://astro.build) en generación estática (`90+` rutas HTML puras, más una página 404 propia), TypeScript y JavaScript vanilla sin frameworks de UI pesados ni dependencias externas de resaltado.

## Cómo ejecutarlo en local

Requiere Node.js 22.23 o superior (ver `engines` en `package.json`) y clonar con el submódulo de proyectos:

```sh
git clone --recurse-submodules https://github.com/renzoov/domina-html.git
cd domina-html
npm install
npm run dev       # servidor de desarrollo en http://localhost:4321
npm run build     # compila ./dist y genera zips y demos de proyectos
npm run preview   # previsualiza el sitio estático compilado
```

Si clonaste sin `--recurse-submodules`, inicializa los proyectos con:

```sh
git submodule update --init --recursive
```

### Herramientas de proyectos

```sh
node herramientas/proyectos.mjs inicial 01-ficha-de-perfil   # genera inicial/ desde final/
node herramientas/proyectos.mjs capturas 01-ficha-de-perfil  # captura captura.png del proyecto terminado
node herramientas/proyectos.mjs verificar 01-ficha-de-perfil # valida estructura y sincronía inicial/final
node herramientas/proyectos.mjs paquetes                     # empaqueta zips y demos en dist/proyectos/
```

En producción, si las demos de proyectos viven en un subdominio separado (por ejemplo Cloudflare Pages de `domina-html-proyectos`), define la variable de entorno:

```sh
PUBLIC_PROJECTS_DEMO_URL=https://domina-html-proyectos.pages.dev
```

Si no se define, los enlaces de **Ver el proyecto terminado** usan la copia local servida en `/proyectos/<slug>/demo/`.

## Estructura del repositorio

```text
├── src/
│   ├── components/         BrandMark, Sidebar, ThemeToggle, BotonProyectos, HtmlDomVisor, PracticeSuite, CodeBlock, Callout y proyectos/PasoProyecto
│   ├── data/
│   │   ├── curriculum.ts   13 secciones y 82 temas completos
│   │   ├── glossary.ts     glosario A–W enlazado a lecciones
│   │   ├── proyectos.ts    metadatos, pasos, pistas y lecciones de cada proyecto
│   │   ├── sitio.ts        URL del sitio y del repositorio, y enlaces de reporte a GitHub
│   │   └── lessons/        contenido y 4 ejercicios por tema (sec0.ts .. sec12.ts)
│   ├── layouts/            BaseLayout (barra lateral, cabecera rápida y tema) y LessonLayout (split + panel fijo)
│   ├── lib/                analizador de pasos HTML para los proyectos (pasos-proyecto.mjs)
│   ├── pages/              portada, temario, glosario, 404, rutas dinámicas de lecciones y sección /proyectos
│   ├── styles/             tokens.css (claro/oscuro) y global.css
│   └── utils/              tokenizador y copiado HTML5 estilo IDE (highlightHtml.ts)
├── proyectos/              submódulo Git → renzoov/domina-html-proyectos
├── herramientas/           script Node para generar iniciales, capturas, verificar pasos y zips
├── public/                 favicon.svg, fuentes autoalojadas (.woff2) y _headers (caché en Cloudflare Pages)
├── .github/ISSUE_TEMPLATE/ formularios para reportar errores de lecciones, del sitio y sugerencias
└── docs/capturas/          capturas de este README
```

---

Creado por [@renzoov](https://github.com/renzoov) · Parte de la serie junto a [domina-js](https://github.com/renzoov/domina-js).
