# infografias/ — taller de infografías (oculto)

Carpeta de trabajo para construir y exportar las infografías horizontales de consulta rápida de los temas del Programa 2024. **No aparece en el menú ni en el índice del sitio**: el header y el index se arman desde `data/catalogo.json`, y esta carpeta no está registrada ahí.

## Reglas

1. **No enlazar** esta carpeta desde `index.html`, `js/views/header.js`, `data/catalogo.json` ni ninguna página de `materias/`.
2. Cada HTML de esta carpeta lleva `<meta name="robots" content="noindex, nofollow">`.
3. Lienzo **1920×1080 (16:9)**, fondo blanco, colores y tipografía de la §9 del README principal; fórmulas con KaTeX (`\dfrac`, nunca `a/b`); claves internas (`EST1-U1-T02`) nunca visibles.
4. Pie: «Autor: Pedro Nequiz · 2026».
5. Exportación: PDF o PNG a 1920×1080 desde el navegador (o con Playwright).
6. La especificación (checklist JSON) y la nomenclatura de archivos se agregan aquí cuando se confirmen; las infografías se construyen una por una, por número.

> Las versiones de cada curso (single page) irán en `materias/{asig}/` en una subcarpeta propia, según la nomenclatura que se acuerde.
