---
name: domina-html
description: Imprenta Risográfica a dos tintas (kraft cálido y nocturna) para aprender HTML5 moderno paso a paso.
colors:
  kraft-ground: "#E3D9C3"
  kraft-paper: "#EBE3D2"
  kraft-raised: "#F1EAD9"
  kraft-pressed: "#D7CBB0"
  cobalt-ink: "#193A8A"
  cobalt-deep: "#112863"
  riso-orange: "#F06A43"
  riso-orange-hover: "#F58462"
  riso-orange-ink: "#95290D"
  paper-cream: "#FAF4E8"
  print-green: "#13563A"
  night-ground: "#121826"
  night-surface: "#192236"
  bone-ink: "#ECE6D8"
  cobalt-bright: "#7BA4FF"
  riso-orange-bright: "#F06A43"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "4.35rem"
    fontWeight: 800
    lineHeight: 0.96
    letterSpacing: "-0.01em"
  display-md:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "3.4rem"
    fontWeight: 800
    lineHeight: 1.04
  display-sm:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.65rem"
    fontWeight: 800
    lineHeight: 1.04
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.45rem"
    fontWeight: 800
    lineHeight: 1.04
  headline-sm:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2.4rem"
    fontWeight: 800
    lineHeight: 1.04
  section-lg:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 1.04
  section-md:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.85rem"
    fontWeight: 800
    lineHeight: 1.04
  section:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.7rem"
    fontWeight: 700
    lineHeight: 1.04
  title-lg:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.55rem"
    fontWeight: 700
    lineHeight: 1.08
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.08
  title-md:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.45rem"
    fontWeight: 700
    lineHeight: 1.1
  title-sm:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.38rem"
    fontWeight: 700
    lineHeight: 1.1
  title-xs:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "1.35rem"
    fontWeight: 700
    lineHeight: 1.1
  lead-sm:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 600
    lineHeight: 1.4
  lead:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.18rem"
    fontWeight: 400
    lineHeight: 1.5
  body-lg:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 1.62
  body-md:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.98rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 600
    lineHeight: 1.45
  caption-lg:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.92rem"
    fontWeight: 600
    lineHeight: 1.4
  ui-md:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 600
    lineHeight: 1.35
  ui-sm:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
    lineHeight: 1.35
  ui-xs:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.3
  meta:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.35
  label:
    fontFamily: "Martian Mono, ui-monospace, Consolas, monospace"
    fontSize: "0.78rem"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  xs: "3px"
  sm: "4px"
  md: "5px"
  lg: "6px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "20px"
  lg: "32px"
components:
  button-primary:
    backgroundColor: "{colors.riso-orange}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.sm}"
    padding: "11px 21px"
  button-primary-hover:
    backgroundColor: "{colors.riso-orange-hover}"
  button-secondary:
    backgroundColor: "{colors.kraft-paper}"
    textColor: "{colors.cobalt-deep}"
    rounded: "{rounded.sm}"
    padding: "11px 21px"
---

# Design System: domina-html

## Overview

**Creative North Star: "Imprenta Risográfica a Dos Tintas"**

`domina-html` rechaza deliberadamente tanto la documentación blanca genérica como el pizarrón verde de `domina-js`. La interfaz entera está concebida como un pliego de imprenta risográfica sobre papel kraft sin blanquear (`#E3D9C3`), impreso con dos tintas funcionales: azul cobalto (`#193A8A`) para la lectura, bordes estructurales y etiquetas HTML, y naranja riso (`#95290D`) para acciones primarias, focos y énfasis semántico.

Además, incorpora un botón persistente de cambio de tema hacia **Imprenta Nocturna** (`#121826`), conservando exactamente la misma lógica bicolor (tinta hueso `#ECE6D8`, cobalto luminoso `#7BA4FF` y naranja `#F06A43`) sin caer en brillos neón ni blanco puro.

**Key Characteristics:**
- Cero fondo `#FFFFFF` en modo claro o modo oscuro.
- Retícula de bordes nítidos de 2 px en tinta cobalto y trama sutil de puntos en el lienzo base.
- Visor interactivo nativo `Código ↔ Árbol DOM & A11y ↔ Vista previa` en Shadow DOM en tiempo real.
- Lecciones con medida editorial cómoda (`70ch`) y cuatro motores de práctica autocorregible al pie.

## Colors

Paleta bimedia basada en tinta sobre papel kraft en claro y carbón azulado en oscuro, garantizando contraste WCAG AA (≥ 4.5:1) en todos los textos y estados hover.

### Primary
- **Tinta Naranja Riso** (`#95290D` / oscuro `#F06A43`): Botones de acción primaria, extensión `.html` de la marca, encabezados de columna de árbol DOM y avisos `¡ojo!`.
- **Tinta Naranja Profunda** (`#7B2009`): Estado hover de botones y enlaces primarios activos en modo claro.

### Secondary
- **Tinta Cobalto Principal** (`#193A8A` / oscuro `#7BA4FF`): Texto corrido principal en modo claro, bordes de módulos de 2 px, enlaces y cabeceras del visor de código.
- **Verde Imprenta** (`#13563A` / oscuro `#5CD6A0`): Estados de lección resuelta, validaciones superadas del Laboratorio y callouts `tip`.

### Neutral
- **Papel Kraft Base** (`#E3D9C3`): Fondo principal del documento en modo claro (`--bg`).
- **Pliego Kraft Elevado** (`#EBE3D2` y `#F1EAD9`): Barra lateral, tarjetas, bloques de código y paneles de ejercicios (`--surface`).
- **Papel Noche** (`#121826` y `#192236`): Lienzo principal y superficies elevadas en modo oscuro (`html[data-theme="dark"]`).
- **Tinta Hueso** (`#ECE6D8`): Texto legible sobre fondo oscuro nocturno.

### Named Rules
**The No-White-Canvas Rule.** Ninguna superficie principal ni tarjeta de contenido usa `#FFFFFF`. La claridad proviene del papel kraft tibio (`#E3D9C3` / `#EBE3D2`) y el contraste de tinta cobalto.

## Typography

**Display Font:** `Barlow Condensed` (fallback: `Arial Narrow, sans-serif`)
**Body Font:** `Source Sans 3` (fallback: `system-ui, sans-serif`)
**Label/Mono Font:** `Martian Mono` (fallback: `ui-monospace, Consolas, monospace`)

**Character:** Titulares condensados con presencia de cartel tipográfico combinados con lectura humanista de alta legibilidad (`Source Sans 3`) y monoespaciada técnica exclusivamente para etiquetas, códigos y badges.

### Hierarchy
- **Display** (`800`, `clamp(2.65rem, 5.4vw, 4.35rem)`, `0.96`): Titulares de portada en mayúsculas condensadas.
- **Headline** (`800`, `clamp(1.85rem, 3vw, 2.45rem)`, `1.04`): Secciones principales y títulos de lección.
- **Title** (`700`, `1.25rem`–`1.55rem`, `1.1`): Subtítulos de bloques, tarjetas y ejercicios.
- **Body** (`400`, `1.06rem`, `1.62`, medida `70ch`): Columna de lectura de las lecciones.
- **Label** (`600`, `0.78rem`–`0.82rem`, `1.3`): Badges técnicos, contadores tabulares y cabeceras de visor (`>= 12px` para legibilidad).

## Layout

Arquitectura de dos columnas persistentes (`312px` barra lateral izquierda + columna central fluida hasta `1080px` con lectura limitada a `70ch`). En móviles (`<= 960px`), la barra lateral se convierte en cajón deslizable con cabecera superior fija que mantiene accesible el botón de tema claro/oscuro y el acceso al temario.

## Elevation & Depth

Sistema plano táctil de tinta e imprenta. La profundidad se comunica mediante cambios tonales entre kraft base (`#E3D9C3`), papel elevado (`#EBE3D2`) y bordes firmes de `2px solid`, acompañados únicamente de una elevación suave difusa en contenedores principales (`0 2px 6px rgba(17, 40, 99, 0.08)`). Cero sombras duras desplazadas ni efectos glassmorphism.

## Shapes

Esquinas técnicas discretas (`3px` en badges y pestañas internas, `4px` en botones e inputs, `6px` en visores y tarjetas contenedoras) con trazos de `1.5px` a `2.5px` en tinta cobalto y divisores punteados (`2px dashed`) en la barra lateral.

## Components

### Buttons
- **Shape:** Rectángulos firmes (`4px` de radio) con borde de `2px`.
- **Primary:** Fondo `--accent` (`#95290D` claro / `#F06A43` oscuro), texto `--accent-ink` (`#FAF4E8` claro / `#121826` oscuro), padding `0.72rem 1.3rem`.
- **Hover / Focus:** Desplazamiento sutil al presionar (`1px`) y anillo de foco visible de `3px` en `--accent`.
- **Secondary:** Fondo `--surface`, texto `--ink-strong`, borde `2px solid var(--border)`.

### Theme Toggle
- **Style:** Botón compacto de imprenta en barra lateral y barra móvil con ícono SVG de luna/sol y etiqueta (`Modo oscuro` / `Modo kraft`), estado `aria-pressed` y persistencia inmediata en `localStorage` sin parpadeo inicial.

### Navigation
- **Style:** Barra lateral persistente con buscador `<search>` (atajo `/`), acceso a `/temario` y `/glosario`, y `<details>` nativos para las 13 secciones con marcas de progreso en `localStorage`.

### HtmlDomVisor (Signature Component)
- **Style:** Módulo tripartito (`Código HTML5` editable | `Árbol DOM & A11y` generado en vivo con `DOMParser` | `Vista previa` aislada en Shadow DOM) sincronizado automáticamente con los cambios de código y tema.

## Do's and Don'ts

### Do:
- **Do** mantener el texto funcional y metadatos en `0.78rem` (`~12.5px`) o superior para superar siempre el umbral mínimo de legibilidad.
- **Do** verificar contraste ≥ 4.5:1 en cualquier combinación nueva de tinta naranja o verde imprenta sobre kraft.
- **Do** priorizar elementos nativos HTML5 (`<search>`, `<details>`, `<dialog>`, `popover`) en la propia interfaz del curso.

### Don't:
- **Don't** usar `#FFFFFF` como fondo ni incluir kickers/eyebrows encima de los encabezados `<h1>`.
- **Don't** usar sombras duras desplazadas (`4px 4px 0`) ni gradientes brillantes sobre texto o tarjetas.
- **Don't** sustituir los íconos SVG consistentes por emojis en botones o avisos.
