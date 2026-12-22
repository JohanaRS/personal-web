# Human Evolution — Design System

Dirección: **Human-Centered Editorial**. La estética combina una marca personal premium, una consultora boutique y un diseño editorial contemporáneo. El minimalismo es expresivo, con contraste entre superficies claras y oscuras.

Este documento está subordinado a `docs/visual-redesign-guardrails.md`.

## 1. Paleta (fuente de verdad)

| Nombre | HEX | OKLCH (conversión exacta) | Rol |
| --- | --- | --- | --- |
| Deep Ocean | `#203C3D` | `oklch(0.335 0.034 198.6)` | Color principal de marca: autoridad y profundidad |
| Aqua Splash | `#85CED1` | `oklch(0.805 0.073 199.1)` | Firma cromática de innovación y evolución |
| Warm Ivory | `#F5F1E8` | `oklch(0.959 0.013 86.8)` | Fondo principal |
| Soft Sage | `#A5B19A` | `oklch(0.744 0.035 129.8)` | Secundario |
| Terracotta | `#B8715D` | `oklch(0.621 0.095 36.5)` | Acento cálido |
| Graphite | `#303638` | `oklch(0.328 0.009 219.7)` | Texto y contenido |

Los tokens se escriben en HEX para evitar desvíos por redondeo. Los valores OKLCH son solo de referencia.

Distribución orientativa (dirección de arte, no una regla por página): Ivory 45 %, Deep Ocean 30 %, Aqua 15 %, Sage 5 % y Terracotta 5 %. Graphite se usa como foreground.

Los tintes derivados solo se pueden obtener con `color-mix()` entre colores de esta paleta. No se pueden introducir colores nuevos.

## 2. Contraste (WCAG 2.2, medido)

| Combinación | Ratio | Uso permitido |
| --- | --- | --- |
| Graphite sobre Ivory | 10.89 | Todo texto |
| Deep Ocean sobre Ivory | 10.49 | Todo texto, botones primarios |
| Ivory sobre Deep Ocean | 10.49 | Todo texto en superficies oscuras |
| Aqua sobre Deep Ocean | 6.62 | Texto, CTA, detalles editoriales |
| Deep Ocean sobre Aqua | 6.62 | Texto de CTA con fondo Aqua |
| Graphite sobre Sage | 5.47 | Texto |
| Deep Ocean sobre Sage | 5.27 | Texto |
| Terracotta sobre Ivory | 3.35 | Solo texto grande (≥ 24 px, o ≥ 18.66 px bold), iconos y elementos gráficos |
| Ivory sobre Terracotta | 3.35 | Solo texto grande |
| Aqua sobre Ivory | 1.59 | **Prohibido** para texto, iconos y anillos de foco. Solo como superficie con texto Deep Ocean encima |

## 3. Tokens semánticos

Los tokens se definen dentro del scope `.theme-human-evolution` (ver §6). `:root` conserva los valores de producción.

### Superficie clara (por defecto dentro del scope)

| Token | Valor | Notas |
| --- | --- | --- |
| `--background` | `#F5F1E8` Ivory | |
| `--foreground` | `#303638` Graphite | |
| `--card` | `color-mix(in oklab, #F5F1E8 88%, #A5B19A)` | Ivory con un leve tinte salvia |
| `--card-foreground` | `#303638` | |
| `--popover` / `--popover-foreground` | `#F5F1E8` / `#303638` | |
| `--primary` | `#203C3D` Deep Ocean | |
| `--primary-foreground` | `#F5F1E8` | |
| `--secondary` | `#A5B19A` Sage | |
| `--secondary-foreground` | `#303638` | |
| `--muted` | `color-mix(in oklab, #F5F1E8 80%, #A5B19A)` | |
| `--muted-foreground` | `color-mix(in oklab, #303638 82%, #F5F1E8)` | Objetivo ≥ 4.5:1, se verifica al implementar |
| `--accent` | `#85CED1` Aqua | Solo como superficie |
| `--accent-foreground` | `#203C3D` | |
| `--border` | `color-mix(in oklab, #203C3D 16%, #F5F1E8)` | |
| `--input` | `color-mix(in oklab, #203C3D 55%, #F5F1E8)` | Contornos de controles |
| `--ring` | `#203C3D` | Aqua no alcanza 3:1 sobre Ivory |
| `--signature` | `#85CED1` | Token nuevo: firma Aqua |
| `--warm` | `#B8715D` | Token nuevo: acento Terracotta |
| `--surface-inverse` | `#203C3D` | Token nuevo |
| `--surface-inverse-foreground` | `#F5F1E8` | Token nuevo |
| `--destructive` | sin cambios | |
| `--radius` | `0.75rem` | Solo dentro del scope |

### Superficie oscura (`.surface-inverse`, anidada en el scope)

Las secciones Deep Ocean (por ejemplo, el hero) redefinen los tokens localmente. Así los componentes existentes se adaptan sin cambiar su código.

| Token | Valor |
| --- | --- |
| `--background` | `#203C3D` |
| `--foreground` | `#F5F1E8` |
| `--muted-foreground` | `color-mix(in oklab, #F5F1E8 78%, #203C3D)` |
| `--primary` | `#85CED1` Aqua (CTA firma) |
| `--primary-foreground` | `#203C3D` |
| `--border` | `color-mix(in oklab, #85CED1 28%, #203C3D)` |
| `--ring` | `#85CED1` |

Los tokens `--chart-*`, `--clay`, `--sidebar-*` y todo el bloque `.pausa-theme` no se modifican.

## 4. Tipografía

- **Newsreader** (`--font-newsreader`, `font-display` bajo `.he-editorial`) para titulares h1–h3 y acentos editoriales. La escala aprobada en portada se reutiliza: display 40–68 px, h2 32–56 px y h3 22–30 px con `clamp()`.
- **Manrope** (`--font-manrope`) para cuerpo, navegación, controles y etiquetas en `.he-editorial`. Las entradas de texto en Contacto tienen un mínimo de 16 px.
- Fraunces e Inter se conservan como tipografías heredadas fuera del alcance editorial; las herramientas mantienen sus fuentes y temas existentes.

## 5. Lenguaje visual

- Contraste de bloques: secciones Ivory alternadas con secciones Deep Ocean de borde a borde.
- Aqua visible: CTA principal sobre superficies oscuras, subrayados editoriales, líneas de acento, numerales y detalles de sección.
- Arco: se conserva el arco fotográfico existente y se extiende como motivo (marcos y máscaras CSS), sin editar las fotos.
- Formas orgánicas: trazos abstractos de "evolución" (curvas y anillos) hechos con CSS o SVG simple y marcados como decorativos (`aria-hidden`). No se usan blobs difusos.
- Menos cards genéricas: se prefieren listas editoriales con divisores, numeración tipográfica cuando hay secuencia real y espacio negativo.
- Sombras mínimas, hairlines de 1 px y radios moderados.
- Movimiento: una sola secuencia de entrada escalonada, respetando `prefers-reduced-motion`.

## 6. Estrategia de aislamiento

1. `:root` vuelve a los valores de producción (`main`), así que las herramientas y `/growth-os` heredan exactamente el aspecto actual.
2. La identidad nueva se aplica con la clase opt-in `.theme-human-evolution` en el `<main>` de las rutas dentro del alcance, más el header y el footer.
3. `.he-editorial` es la variante Newsreader/Manrope compartida con la portada. `.he-interior` opta a los patrones de hero, ritmo de secciones, headings, foco y CTA exclusivamente en las nueve rutas interiores. No se aplica a la portada, las herramientas ni Growth OS. El bloque `.pausa-theme` queda intacto.
4. Las variantes de color de página derivan `--he-page-accent` y `--he-hero-surface` de la paleta. `--he-gutter` y `--he-section-space` coordinan los márgenes laterales y el ritmo vertical.

## 7. Marca compartida

`Header editorial` y `Footer editorial` reutilizan `BrandLogo`: horizontal oficial sobre Ivory en desktop (desde 1024 px), monograma JR por debajo de ese ancho y horizontal blanco sobre Deep Ocean en el footer. Se preservan las proporciones, los archivos maestros, los favicons y los enlaces originales.

La web sirve versiones livianas de los maestros (`logo-horizontal-558.png`, `monograma-176.png`). El logo blanco del footer es `logo-blanco-calidad.png`, con la bajada aprobada por la propietaria: «Liderazgo · Coaching · Calidad».

## 8. Patrones de las páginas interiores

| Ruta | Tratamiento visual |
| --- | --- |
| `/sobre-mi` | Introducción editorial, retrato original dentro del mismo arco de la portada, jerarquía narrativa y cierre suave. |
| `/servicios` | Grilla de dos tarjetas destacadas y tres complementarias en desktop; medallones Sage, Deep Ocean, Aqua, Terracotta y Graphite en el orden aprobado. |
| `/servicios/coaching-personal` | Warm Ivory y Sage, bloques de lectura y cierre sobre superficie suave. |
| `/servicios/coaching-ejecutivo` | Hero centrado `surface-inverse`, CTA Aqua y secciones de lectura claras. |
| `/servicios/consultoria-organizacional` | Hero `surface-inverse` alineado a la izquierda en desktop, acento Aqua y bloques estratégicos diferenciados por superficie. |
| `/servicios/talleres-charlas` | Tinte Terracotta y reutilización de `EvolutionLines` como decoración, sin modificar el componente de portada. |
| `/servicios/formacion-qa` | Introducción estructurada con Graphite y superficies neutras de la marca. |
| `/contacto` | Paneles de formulario y canales, campos con borde `--input`, foco `--ring` y aviso de error tintado con texto Graphite. |
| `/recursos` | Tarjetas de acceso con `.he-listing-card`, divisores de sección y foco visible; las herramientas no se tematizan con `.he-interior`. |

`Services`, `About`, `Contact` y los bloques de cada detalle conservan su contenido y orden lógico. `.he-listing-card` comparte superficie, curva y estados de foco/hover entre Servicios y Recursos. `Button` conserva sus variantes y destinos; dentro de `.he-interior` admite saltos de línea y tiene una altura mínima de 44 px. Las transiciones y animaciones de los interiores se reducen con `prefers-reduced-motion`.

## Componentes del sitio (rediseño 2027)

Las páginas se arman con `components/site/`:

| Componente | Uso |
| --- | --- |
| `PageHero` | Portada de cada página. Una idea, una bajada y hasta dos acciones |
| `Section` | Bloque con tono `ivory`, `soft`, `warm` u `ocean` |
| `Situations`, `Columns`, `Facts`, `LinkRows`, `Disclosure` | Contenido sin tarjetas repetidas, separado por líneas finas |
| `ClosingCta` | Invitación final. Es el único bloque aqua grande de la página |
| `PauseLines` | Líneas de la marca: enredo, pausa y orden. Como máximo una vez por página |

Las fotos pasan por `components/site/portrait.tsx`: como máximo dos por página, con ajustes de encuadre, luz y color. No se retocan la cara ni el cuerpo.

Los subtítulos van siempre debajo del título, nunca al costado.
