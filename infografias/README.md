# infografias/ — taller de infografías (oculto)

Carpeta de trabajo para construir y exportar las infografías horizontales de consulta rápida de los temas del Programa 2024. **No aparece en el menú ni en el índice del sitio**: el header y el index se arman desde `data/catalogo.json`, y esta carpeta no está registrada ahí.

## Reglas

1. **No enlazar** esta carpeta desde `index.html`, `js/views/header.js`, `data/catalogo.json` ni ninguna página de `materias/`.
2. Cada página de esta carpeta lleva `<meta name="robots" content="noindex, nofollow">`.
3. **Formato HTML**: cada infografía es una sección de **1920×1080 (16:9)** dentro de la página de su materia; fondo blanco; fórmulas con KaTeX (`\dfrac`, nunca `a/b`); claves internas (`EST1-U1-T02`) nunca visibles.
4. **Diseño «Guía visual»** (skill `infografia-guia-visual`), plantilla C horizontal: encabezado en tarjeta blanca con ícono de la materia, píldora «MATERIA · UNIDAD n», título en mayúsculas y subtítulo «Tema n.n»; tarjetas de consulta numeradas con mapeo 1 a 1 de color (turquesa, naranja, morado, azul, rojo, verde) e ícono en cada definición; color de materia: Matemáticas #1B2A47, Estadística #3730A3, Cibernética #0F4C5C; franja de acento #4A7DC0. Detalle en `spec/sistema-diseno.json`.
5. **Herramientas de diseño:** skill `infografia-guia-visual` como base; plugin **Superdesign** para explorar variantes (trabaja en su propio lienzo y puede pedir iniciar sesión la primera vez); plugin **Design** para revisar contraste y accesibilidad (WCAG 2.1 AA) antes de entregar.
6. Pie: «Consulta rápida · Programa de Estudios 2024 · CCH Plantel Oriente · Autor: Pedro Nequiz · 2026».
7. Exportación: PNG o PDF a 1920×1080 desde el visor de cada página.
8. Se construyen **una por una**, solo cuando se pide.

## Estructura

Una **página por materia**: `infografias/est1.html`, `est2.html`, `mat1.html` … `mat4.html`, `cib1.html`, `cib2.html`.

- **Galería:** cada infografía aparece como miniatura (16:9) con «Tema n.n» y su título, agrupadas por unidad.
- **Visor:** al tocar una miniatura se abre completa; flechas anterior/siguiente; Esc o × para cerrar.
- **Exportar:** desde el visor, PNG 1920×1080 o PDF de una página.
- **Compartir:** el enlace `{asig}.html?ver={clave}` abre **solo esa infografía** ampliada en HTML, sin galería, sin menú ni otras infografías, con sus botones Descargar PNG, Descargar PDF y Compartir. En celular, «Compartir» abre el menú nativo (enlace o imagen PNG); en computadora copia el enlace. El enlace solo funciona con el sitio publicado (p. ej. GitHub Pages).

## Nomenclatura

Clave `{ASIG}-U{unidad}-{nn}`, donde `nn` es el consecutivo del tema dentro de la unidad (tema 1.2 → `EST1-U1-02`). Es el `id` de su sección, el valor de `?ver=` al compartir y el inicio del nombre de exportación: `EST1-U1-02-representacion-tabular.png` / `.pdf`. En la infografía solo se ve «Tema 1.2» y el título.

## Archivos

| Archivo | Para qué |
|---|---|
| `CHECKLIST.md` | Índice de las 199 infografías con su estado (☐ pendiente · ◐ en curso · ☑ hecha) |
| `checklist.json` | El mismo índice en JSON: `id`, `tema`, `titulo`, `pagina`, `enlace_compartir`, `estado` |
| `spec/sistema-diseno.json` | Lienzo, paleta, tipografía, estructura, página por materia (galería, visor, modo compartido, exportar) y lista de revisión |
| `spec/{asig}.json` | Una ficha por infografía: tarjetas de consulta (concepto, fórmula KaTeX o código, definición breve, visual opcional) y su checklist |

## Cómo pedir una

«Construye EST1-U1-01» → se lee su objeto en `spec/est1.json` y `spec/sistema-diseno.json`, se exploran variantes en Superdesign, se agrega su sección a `infografias/est1.html` (la primera vez se crea la página con galería y visor), se revisa contraste y accesibilidad con Design y con su checklist y se marca `hecha` en `checklist.json` y `CHECKLIST.md`.
