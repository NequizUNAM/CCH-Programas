# infografias/ — taller de infografías (oculto)

Carpeta de trabajo para construir y exportar las infografías horizontales de consulta rápida de los temas del Programa 2024. **No aparece en el menú ni en el índice del sitio**: el header y el index se arman desde `data/catalogo.json`, y esta carpeta no está registrada ahí.

## Reglas

1. **No enlazar** esta carpeta desde `index.html`, `js/views/header.js`, `data/catalogo.json` ni ninguna página de `materias/`.
2. Cada HTML de esta carpeta lleva `<meta name="robots" content="noindex, nofollow">`.
3. Lienzo **1920×1080 (16:9)**, fondo blanco, colores y tipografía de la §9 del README principal; fórmulas con KaTeX (`\dfrac`, nunca `a/b`); claves internas (`EST1-U1-T02`) nunca visibles.
4. Pie: «Autor: Pedro Nequiz · 2026».
5. Exportación: PDF o PNG a 1920×1080 desde el navegador (o con Playwright).
6. Se construyen **una por una**, solo cuando se pide.

## Nomenclatura

`{ASIG}-U{unidad}-{nn}-{slug}.html`, donde `nn` es el consecutivo del tema dentro de la unidad (tema 1.2 → `U1-02`) y `slug` es el del tema en `data/asignaturas/`. Ejemplo: `infografias/est1/EST1-U1-02-representacion-tabular.html`. La clave es interna: en la infografía solo se ve «Tema 1.2» y el título.

## Archivos

| Archivo | Para qué |
|---|---|
| `CHECKLIST.md` | Índice de las 199 infografías con su estado (☐ pendiente · ◐ en curso · ☑ hecha) |
| `checklist.json` | El mismo índice en JSON: `id`, `tema`, `titulo`, `archivo`, `estado` |
| `spec/sistema-diseno.json` | Lienzo, paleta, tipografía, estructura, reglas y lista de revisión comunes |
| `spec/{asig}.json` | Una ficha por infografía: tarjetas de consulta (concepto, fórmula KaTeX o código, definición breve, visual opcional) y su checklist |
| `{asig}/` | Los HTML construidos (se crean al construir cada una) |

## Cómo pedir una

«Construye EST1-U1-01» → se lee su objeto en `spec/est1.json` y `spec/sistema-diseno.json`, se crea el HTML en su `archivo`, se revisa con la lista de revisión, se exporta a PNG y PDF y se marca `hecha` en `checklist.json` y `CHECKLIST.md`.
