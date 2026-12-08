# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Personas hispanohablantes que quieren aprender HTML5 moderno desde cero o actualizar sus bases de marcado web. Llegan buscando explicaciones claras, en español, sin barreras de registro y sin tener que aprender CSS o JavaScript avanzados al mismo tiempo.

## Product Purpose

Enseñar HTML5 moderno (estándar WHATWG vigente hasta 2026) paso a paso, mediante lecciones cortas centradas en una sola idea, un visor interactivo vivo (`Código ↔ Árbol DOM / Accesibilidad + Vista previa`) y ejercicios autocorregibles al pie de cada tema. El éxito del estudiante es comprender cómo el navegador interpreta la estructura, semántica y accesibilidad de un documento HTML y practicarlo directamente en la página.

## Positioning

Curso hermano de `domina-js`, con una estructura editorial y pedagógica equivalente (13 secciones y 82 temas en Astro, `/temario`, `/glosario`, búsqueda rápida y progreso local exportable), pero con una identidad visual totalmente nueva y 100 % enfocada en HTML5 declarativo y moderno — dejando fuera Rayos X y contenidos profundos de CSS o JavaScript. Incluye una sección propia de 8 proyectos integradores solo con HTML5.

## Operating Context

Lectura y práctica interactiva en navegador (escritorio y móvil). El curso opera como sitio estático en Astro (`astro: ^7.4.14`), con 13 secciones numeradas (0 a 12), 82 temas (incluyendo retos de marcado al cierre de cada sección), barra lateral persistente con buscador (`/`), página de `/temario` con respaldo/carga de progreso en `localStorage` `/glosario` alfabético de etiquetas y atributos HTML, y `/proyectos` con 8 proyectos guiados (submódulo Git `proyectos/` → `domina-html-proyectos`).

## Capabilities and Constraints

- **Contenido original:** El temario toma como guía estructural los índices de *Manning - HTML5 in Action* y *O'Reilly - HTML5 The Missing Manual, 2nd Edition*, actualizado con especificaciones modernas de HTML (2024–2026) y redactado con explicaciones, ejemplos y ejercicios 100 % originales.
- **Alcance técnico:** Enfoque estricto en HTML5. CSS y JavaScript solo se mencionan en lo mínimo necesario (enlaces `<link>`, `<script>`, `class`/`id`, `data-*`) y se destacan las capacidades HTML declarativas actuales (`<dialog>`, `popover`, Invoker Commands `command`/`commandfor`, `<details name="...">`, `inert`, `hidden="until-found"`, `<search>`, `<picture>`).
- **Sin Rayos X:** No incluye sandbox libre de ejecución.
- **Proyectos HTML5:** `/proyectos` en Bento Grid con 8 proyectos por niveles (Fácil, Intermedio, Avanzado y Proyecto final). Cada uno tiene una guía paso a paso con explicación, comprobación, pistas y solución copiable; descargas `proyecto-inicial.zip` y `proyecto-final.zip`, y una demo viva. Cada proyecto lleva su propia estética en `estilos.css` ya terminado, para que el alumno solo escriba HTML. El proyecto final (08) funciona en modo «arreglar»: parte de una web heredada rota y la repara paso a paso.
- **Mecánica de lección:** Lectura breve + avisos (`¡ojo!`, `tip`) + visor vivo (`Código ↔ Árbol DOM / Accesibilidad + Vista previa`) + resumen + bloque `¡A practicar!` (Autoevaluación, Ordenar, Detective y Laboratorio con pistas y validación en vivo).
- **Sin cuenta ni backend:** Gratis, sin registro; el progreso se guarda localmente en `localStorage` con exportación/importación en JSON.

## Brand Commitments

- Nombre del producto: `domina-html`
- Idioma: Español (`lang="es"`)
- Diseño visual aprobado por el usuario: **Imprenta Risográfica** (papel kraft `#E3D9C3` con tintas cobalto `#193A8A` y naranja riso `#F06A43` como relleno / `#95290D` como texto, cero fondo blanco) más **botón de cambio a modo oscuro** (papel carbón/azul noche `#121826` con tintas hueso `#ECE6D8`, cobalto claro `#7BA4FF` y naranja riso `#F06A43`).
- El diseño debe ser totalmente nuevo y distinto al pizarrón verde con tiza de `domina-js`.

## Evidence on Hand

- Estructura verificada del proyecto hermano `domina-js` (`https://domina-js.pages.dev/`): arquitectura por secciones, `/temario`, `/glosario`, mecánicas de práctica y guardado local.
- Índice maestro de 13 secciones definido y aprobado por el usuario: 80 temas originales más 2 añadidos en diciembre de 2026 (menús y migas de pan en la sección 4; prueba con teclado y lector de pantalla en la sección 10).
- No hay testimonios, métricas de usuarios ni reseñas externas; futuras superficies no deben inventar cifras de alumnos o valoraciones.

## Product Principles

- **HTML primero:** Enseñar hasta dónde llega HTML moderno por sí solo antes de recurrir a CSS o JavaScript.
- **Ver la estructura:** Hacer visible el árbol DOM y el árbol de accesibilidad junto al resultado visual.
- **Aprender haciendo en corto:** Cada lección explica una idea concreta y se consolida con práctica inmediata autocorregible.
- **Cero fricción:** Gratis, sin cuentas, navegación rápida y progreso portátil entre navegadores.

## Accessibility & Inclusion

Dado que es un curso sobre HTML5 moderno y semántica, la propia web debe ser ejemplar en HTML semántico, contraste legible, navegación completa por teclado, foco visible, landmarks correctos y soporte para lectores de pantalla.
