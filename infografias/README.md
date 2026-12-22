# infografias/ — taller de infografías (oculto)

Carpeta de trabajo para construir y exportar las infografías horizontales de consulta rápida de los temas del Programa 2024. **No aparece en el menú ni en el índice del sitio**: el header y el index se arman desde `data/catalogo.json`, y esta carpeta no está registrada ahí.

## Reglas

1. **No enlazar** esta carpeta desde `index.html`, `js/views/header.js`, `data/catalogo.json` ni ninguna página de `materias/`.
2. Cada página de esta carpeta lleva `<meta name="robots" content="noindex, nofollow">`.
3. **Formato HTML**: cada infografía es una sección de **1920×1080 (16:9)** dentro de la página de su materia; fondo blanco; fórmulas con KaTeX (`\dfrac`, nunca `a/b`); claves internas (`EST1-U1-T02`) nunca visibles.
4. **Diseño «Guía visual»** (skill `infografia-guia-visual`), plantilla C horizontal: encabezado en tarjeta blanca con ícono de la materia, píldora «MATERIA · UNIDAD n», título en mayúsculas y subtítulo «Tema n.n»; tarjetas de consulta numeradas con mapeo 1 a 1 de color (turquesa, naranja, morado, azul, rojo, verde) e ícono en cada definición; color de materia: Matemáticas #1B2A47, Estadística #3730A3, Cibernética #0F4C5C; franja de acento #4A7DC0. Detalle en `spec/sistema-diseno.json`.
   **Desde el 2026-12-21 rige el estilo «Estadística Visual» (v2)**: encabezado centrado tipo portada de libro, título serif a dos tonos, filetes dorados, tarjetas sin borde izquierdo con ícono en círculo y paleta sobria (ver `estilo_v2` en `spec/sistema-diseno.json`). Los colores de los specs se traducen en el generador; los specs no cambian. En Matemáticas I a IV y en Cibernética y Computación I y II cada infografía lleva además una gráfica central del tema, descrita en `spec/graficas-{asig}.json` y dibujada por `tools/graficas.py`; los datos de ejemplo van marcados como «Ejemplo». En Cibernética, los temas de código usan una ventana tipo IDE (`"tipo": "ide"`, ver `grafica_ide` en `spec/sistema-diseno.json`).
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
| `../checklist.json` | Checklist único del repositorio: el estado de cada infografía está en `infografia` de su temática (`id`, `estado`, `tarjetas`, `enlace`) |
| `spec/sistema-diseno.json` | Lienzo, paleta, tipografía, estructura, página por materia (galería, visor, modo compartido, exportar) y lista de revisión |
| `spec/{asig}.json` | Una ficha por infografía: tarjetas de consulta (concepto, fórmula KaTeX o código, definición breve, visual opcional) y su checklist |
| `{asig}.html` | Página de cada materia (generada): galería, visor, `?ver=`, PNG, PDF y Compartir |
| `assets/ig.css` · `assets/ig.js` | Estilos y comportamiento comunes (ajuste de texto, visor, exportar, compartir) |
| `../tools/generar_infografias.py` · `../tools/infografias_render.cjs` | Generador: lee `spec/` y escribe las 8 páginas con fórmulas KaTeX e íconos Lucide ya dibujados |

## Cómo cambiar o regenerar

1. Edita el objeto de la infografía en `spec/{asig}.json` (texto, fórmula, visual).
2. Regenera las páginas desde la raíz del repositorio:
   `npm i --prefix /tmp/ig katex@0.16.9 lucide@0.468.0` (una vez) y luego
   `NODE_PATH=/tmp/ig/node_modules python3 tools/generar_infografias.py`
3. Revisa la página y su checklist; deja el estado en `infografia` de su temática, en `../checklist.json`, y corre `python3 tools/checklist.py`.

Distribución de tarjetas: 3 → fila de 2 + 1 centrada · 4 → 2 × 2 · 5 → 3 + 2 centrada · 6 → 3 × 2. Con 3 o 4 tarjetas, el dibujo va a la derecha de la tarjeta; con 5 o 6, debajo.
