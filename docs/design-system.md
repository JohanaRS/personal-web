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
| `--input` | `color-mix(in oklab, #203C3D 24%, #F5F1E8)` | |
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

- **Fraunces** (`--font-fraunces`, clase `font-display`) para titulares h1–h3 y acentos editoriales en itálica. Usa optical sizing automático y tracking de −0.015 em a −0.025 em en tamaños display.
- **Inter** (`font-sans`) para cuerpo, navegación, controles y eyebrows (mayúsculas con tracking de 0.14 em).
- **Manrope** solo en las herramientas Pausa, como ya está implementado.
- Escala fluida con `clamp()` para h1 y h2. El cuerpo tiene un mínimo de 16 px y line-height de 1.5–1.6.
- Las reglas tipográficas globales solo aplican dentro del scope `.theme-human-evolution`.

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
3. Las reglas globales del rediseño (titulares Fraunces, selección, botón pill) se escriben con el prefijo del scope, por ejemplo `.theme-human-evolution [data-slot="button"]`.
4. El bloque `.pausa-theme` existente queda intacto.

## 7. Logo

Siempre va sobre superficie clara (header Ivory). Nunca se coloca sobre Deep Ocean ni Aqua, y no se recolorea ni se recorta.
