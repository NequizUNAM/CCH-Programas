# README — Pagina Web CCH (0056 · plataforma-git-programa-2024)

Plataforma estática (GitHub Pages) de los **Programas de Estudio 2024 (1.ª ed., julio 2024)** del Área de Matemáticas, ENCCH-UNAM **Plantel Oriente**. Autor: **Prof. Pedro Ernesto Nequiz Medina** (marca **NEQUIZ**).

Este documento es la regla de trabajo del proyecto. **Toda página, plantilla o script debe cumplirlo; ante una duda, gana lo que dice este README y, sobre todo, el texto oficial.**

---

## 1. Regla de oro: fidelidad literal al programa oficial

1. El texto de **propósito, horas, aprendizajes, temáticas y estrategias sugeridas** se copia **tal cual** de los PDF oficiales. No se parafrasea, resume, reordena ni «mejora».
2. **No se corrigen erratas del original** (p. ej. «lógicasu tilizando», «d e programación»). Se conservan en el modal literal; si se quiere señalar, se avisa al autor, no se edita.
3. Los campos **literales** del JSON son de solo lectura: `proposito`, `horas`, `cartaDescriptiva`, `tematicaLiteral`, `aprendizajesLiteral`, `aprendizajes[].texto`, `estrategiasSugeridas`. Solo se pueden cambiar con una versión nueva del PDF oficial o con indicación expresa del autor.
4. Los campos **editoriales** (`titulo` y `tituloDerivado` de cada temática, `slug`, `tematicaLatex`) sí los diseñamos nosotros. Un título editorial nunca sustituye al texto oficial en el modal de la carta.
5. Si un dato no está en los PDF, **se pide al autor**; no se inventa ni se completa de memoria.
6. Las fórmulas se transcriben como en el PDF (`tematicaLiteral` en texto lineal) y se muestran con KaTeX desde `tematicaLatex` (fracciones apiladas `\frac{a}{b}`, nunca `a/b`).
7. Cada página incluye un **botón que abre un modal** con la carta descriptiva literal de la unidad (propósito, aprendizajes, temática, estrategias).

## 2. Fuentes oficiales

| Asignatura | PDF fuente |
|---|---|
| Matemáticas I–IV | Matematicas_I_a_IV.pdf (184 págs., ago. 2024) |
| Estadística y Probabilidad I–II | ESTADISTICA_PROBABILIDAD_I_II.PDF (80 págs.) |
| Cibernética y Computación I–II | CIBERNETICA_COMPUTACION_I_y_II.PDF (98 págs.) |

Estado: 8 asignaturas, 30 unidades, 199 temáticas, 324 aprendizajes (Mat I 32, Mat II 48, Mat III 59 [5 unidades], Mat IV 50, Est I 45, Est II 29, Cib I 31, Cib II 30).
Pendiente: estrategias sugeridas de **Estadística** (el PDF mezcla figuras en esa columna; transcribir aparte).

## 3. Nomenclatura (claves internas)

Todas las claves son **internas**: viven en JSON, atributos `data-*` y documentación. **Nunca se muestran al alumnado.**

| Elemento | Clave | Ejemplo |
|---|---|---|
| Asignatura | `MAT1`…`MAT4`, `EST1`, `EST2`, `CIB1`, `CIB2` | `MAT3` |
| Unidad | `ASIG-U{n}` | `MAT3-U5` |
| Temática (= una página HTML) | `ASIG-U{n}-T{nn}` | `MAT3-U5-T02` |
| Aprendizaje | `ASIG-U{n}-A{nn}` | `MAT3-U5-A06` |
| Recurso de una temática | `ASIG-U{n}-T{nn}-{TIPO}{nn}` | `MAT4-U3-T07-EJ01` |

Tipos de recurso: `EJ` ejemplo, `PR` práctica/reactivo, `TB` tabla, `SVG` diagrama, `MOD` modal, `COD` código (en Cibernética: `COD-U{u}-{nn}`).

**Numeración consecutiva (en el JSON)**

- Asignatura: `orden` (1–8, en el orden MAT1-4, EST1-2, CIB1-2).
- Unidad: `numero` (en la asignatura), `numeroGlobal` (en todo el programa).
- Temática: `numeracion` visible `{unidad}.{consecutivo}` (p. ej. `5.2`).
- Aprendizaje: `numero` (dentro de la unidad), `numeroMateria` (dentro de la asignatura), `numeroGlobal` (en todo el programa). En Estadística, `numeroOficial` conserva el número impreso en el PDF (coincide con `numero`).
- «El alumnado:» no es un aprendizaje y no se numera. Cada celda de aprendizajes se divide en aprendizajes individuales (una frase o viñeta).
- Si cambia el orden o el número de asignaturas, **se recalcula** `numeroGlobal`; los códigos `ASIG-U#-A##` no cambian.

**Lo que sí ve el alumnado:** `{unidad}.{consecutivo}` de la temática y el título editorial. Los aprendizajes se pueden listar con su `numero` simple dentro de la unidad (p. ej. «Aprendizaje 3»), nunca con el código interno.

**Archivos HTML:** `materias/{asig}/u{unidad}-{consecutivo}-{slug}.html` con `{asig}` en minúsculas (`mat1`…`cib2`), p. ej. `materias/mat3/u5-02-ecuacion-general-de-la-circunferencia.html`, más `materias/{asig}/index.html`. El `slug` sale del título editorial (sin acentos, sin preposición final) y se guarda en el JSON (`slug`, `archivo`). Una temática = una página. Los archivos no se renombran a mano: se cambia el JSON y se corre `tools/generar.py`.

## 4. Estructura del proyecto (MVC sencillo)

```
proyecto-web/
├─ index.html                  página principal
├─ checklist.json              checklist único: páginas, tareas, verificaciones, infografías y bitácora (ver §12)
├─ README.md                   estas reglas
├─ css/main.css                estilos base con variables :root
├─ js/
│  ├─ config.js                datos generales (APP)
│  ├─ model/data.js            MODELO: lee JSON (fetch + caché)
│  ├─ views/                   VISTAS: header, footer, index, asignatura, tema (jsrender) y util (KaTeX, pasos, almacenamiento)
│  ├─ labs/                    un archivo por temática con sus ejemplos interactivos (p. ej. mat1-u1-t01.js)
│  └─ controllers/app.js       CONTROLADOR: arranque; lee data-codigo y arma la página
├─ data/                       JSON (catalogo, unificado, asignaturas/)
├─ materias/{mat1…cib2}/       index.html + una página por temática
├─ assets/img/                 escudos y recursos
└─ tools/                      generar.py, checklist.py (recalcula el resumen del checklist), solo desarrollo
```

Reglas: el HTML solo contiene estructura; los datos viven en JSON; el acceso a datos está en `model/`; todo lo que pinta HTML está en `views/`; `controllers/` decide qué vista usar. Las páginas de temática llevan en `<body>` `data-base` (ruta a la raíz) y `data-codigo` (clave interna; permitida porque no se ve).

## 5. Diseño responsivo (regla obligatoria)

- **Mobile-first:** se escribe primero para celular y se amplía con `@media (min-width: …)`. Breakpoints: 576, 768, 992, 1200 px.
- Siempre `<meta name="viewport" content="width=device-width, initial-scale=1">`; sin scroll horizontal; márgenes laterales de 16 px; áreas táctiles ≥ 44 px.
- **Index:** cada asignatura es una card de **ancho completo**; sus unidades van **en una sola fila** (una columna por unidad) desde 768 px. En **celular (< 768 px) las unidades pasan a cards en cuadrícula de 2 columnas (2×2)**.
- Tipografía y títulos fluidos (`clamp()`); imágenes y SVG con `max-width: 100%` y `viewBox` fluido; tablas anchas con contenedor `overflow-x: auto`.
- Toda página nueva se revisa en **390 px y 1280 px** antes de marcarla como `hecho`.
- Respetar `prefers-reduced-motion` y el foco visible (oro).

## 6. Header, footer, index y páginas vacías

- **Header compartido** (`js/views/header.js`): navbar fija azul UNAM con filete oro, selector de las 8 asignaturas y migas (Inicio › Asignatura › Unidad › Temática). Se inyecta en `#site-header` de todas las páginas.
- **Header en celular (G86, versión 1.0.0 · 1 de enero de 2027):** solo por debajo de 768 px. Al inicio de la página el header se ve completo; al desplazarse, la barra de título, el menú hamburguesa y las migas se ocultan por completo (suben con `transform` y `visibility:hidden`, sin mover el contenido) y vuelven a aparecer solo al regresar al inicio (pedido de Nekiz, 2027-01-01: «se oculta por completo al desplazarse, solo se mostrará cuando estés al inicio de la página»). No se oculta con el menú abierto ni con el foco de teclado dentro. `js/views/header.js` mantiene `--header-h` (alto real, o 0 mientras está oculto) en todas las páginas, así las barras pegajosas suben a `top:0`: barra de secciones (`.sec-nav`), chips del inicio, barra de controles de Estadística (`.ctl`) y barra «Volver» del anexo de Swing. Con el header oculto (`html.hdr-oculto`) esas barras reducen su texto (secciones 0.76 rem; en Estadística los grupos, «Manual» y «Animaciones» pasan a una sola línea deslizable). Es la excepción a las áreas táctiles de 44 px de §5: en ese estado miden de 32 a 36 px. Reglas en `css/main.css` (bloque «Celular (< 768 px): header que se oculta al desplazarse»); respeta `prefers-reduced-motion`. En escritorio y tableta no cambia nada.

  | Versión | Fecha | Cambios |
  |---|---|---|
  | 1.0.0 | 2027-01-01 | G86: header que se oculta al desplazarse en celular y barras de secciones, chips y controles compactos. |
- **Footer compartido** (`js/views/footer.js`): una sola línea pequeña, azul UNAM, en `#site-footer`.
- **Index** (estilo Aula Digital con colores UNAM): hero azul UNAM con filete oro, símbolos flotantes, buscador y cifras (asignaturas, unidades, temáticas); chips pegajosos para filtrar por área; un encabezado por área (insignia oro) y una card de ancho completo por asignatura (borde superior del color del área: Matemáticas `#1565C0`, Estadística `#1B7A3E`, Cibernética `#7B3FA0`, con sus pasteles), con sus unidades (número, título, horas, nº de temáticas) enlazadas a `materias/{asig}/index.html#u{n}`. La búsqueda ignora acentos, resalta coincidencias y lista las temáticas que coinciden con enlace directo.
- **Candado con contraseña** (`js/acceso.js` + `APP.accesoMd5` en `js/config.js`): el index muestra una tarjeta «Contenido protegido» en lugar de las asignaturas (oculta chips y buscador) y el menú «Asignaturas» del header aparece con candado en todas las páginas. Se compara el **MD5** de lo que se escribe con la huella guardada (la contraseña no está en el código); al acertar queda abierto durante la sesión de la pestaña (`sessionStorage`) y el menú ofrece «Bloquear de nuevo». Cambiar la contraseña: `py -3 -c "import hashlib; print(hashlib.md5('NUEVA'.encode()).hexdigest())"` y pegar el resultado en `accesoMd5` (`''` lo desactiva). **Límite:** es un candado de interfaz en un sitio estático; quien conozca la URL de una página puede abrirla directamente y el MD5 no es un cifrado.
- **Páginas de temática e índices de asignatura:** el `<main id="contenido">` empieza **vacío**; solo traen header y footer compartidos. Se construyen una por una, en el orden del `checklist.json`.
- **Página 404 (G27):** `404.html` en la raíz; GitHub Pages la sirve para cualquier ruta inexistente, a cualquier profundidad. Un script al inicio del `<head>` fija `<base>` en `/CCH-Programas/` (o `/` fuera de esa carpeta) para que estilos, datos y ligas funcionen. Trae header y footer compartidos, la ruta pedida, «Ir al inicio», «Volver a la página anterior» y la lista de asignaturas, que respeta el candado (con la sesión cerrada solo invita a escribir la contraseña en el inicio). Lleva `noindex`.
- **Ícono y descripción (G27):** `assets/icono.svg` (birrete de Bootstrap Icons, MIT, en los colores del sitio; se cambiará por el escudo cuando G09 tenga los archivos) y `assets/icono-512.png` para iPhone (`apple-touch-icon`). La `meta description` de cada página se arma solo con `data/catalogo.json` (asignatura, unidad, temática o anexo). Ambas las escribe `php tools/meta_paginas.php` (idempotente; `--prueba` solo informa): **correrlo después de cualquier generador**, porque los generadores escriben el `<head>` sin estas etiquetas. El anexo de Swing conserva sus íconos propios de app.
- **Impresión (G27):** `@media print` al final de `css/main.css` oculta navegación, barras de control y botones (no las opciones de respuesta), abre plegables, colapsos y pestañas, y conserva los colores del código de pasos y resultados; `js/controllers/app.js` abre los `<details>` al imprimir y los vuelve a cerrar después. Las respuestas de ejercicios que no se han abierto siguen ocultas y las secciones de Estadística respetan el filtro elegido. El 3D se imprime como su figura SVG (`css/c3d.css`).
- **Anexos de formulario (G39):** uno por asignatura, generados con `php tools/formularios.php && php tools/meta_paginas.php` desde `tools/formularios/<carpeta>.txt` (formato en el comentario inicial del generador); el generador también los da de alta en `data/catalogo.json`. Estilos en `css/formulario.css` y buscador en `js/views/formulario.js`. En Filosofía y Temas Selectos son de **conceptos**: renglones `txt` con la definición y su fuente, que salen de los glosarios de cada temática (`js/labs/fil/*.js`), y la unidad cuenta «conceptos». Si cambia un glosario, se vuelve a extraer con `php tools/formularios_fil.php <carpeta>` antes de generar.
- **Formulario Integral CCH (G90, versión 1.0.0 · 2 de enero de 2027):** anexo general `anexos/formulario-integral.html` con el formulario de todas las materias en una sola página (pedido de Nekiz, 2027-01-02: «un formulario completo de todas las materias, organizado, secciónalo para poder buscar por materia, mantén la estructura de colores»). Son 14 materias: las 12 asignaturas (mismas fuentes `tools/formularios/<carpeta>.txt` que sus anexos G39, así nunca se contradicen) más **Física** y **Química**, que no son asignaturas del sitio y tienen sus propias fuentes en `tools/formularios/integral/` (formato G39, pero «## Título» abre un bloque temático y un renglón puede ser `txt` para la nomenclatura). Física y Química salen de las imágenes que mandó Nekiz, corregidas y sin repetir fórmulas (correcciones en G90 del checklist). Cada materia es una sección con el color de su área (`[data-area]` de `css/main.css`; Física `#0369A1` y Química `#4D7C0F` en `css/formulario-integral.css`, elegidos para no chocar con los colores comunes de numeración y compuertas) y sus unidades o bloques en acordeones con las mismas tarjetas de color de G39. Barra pegajosa con buscador (sin acentos, en todas las materias o en la elegida) y chips por materia que filtran y quedan en la dirección (`#mat3`, `#fisica`; `#est1-u2` abre esa unidad). **Carga:** arranca en 2D sin pintar ninguna fórmula; cada acordeón pinta con KaTeX sus `data-tx` al abrirse, uno por cuadro de animación (`js/views/formulario-integral.js`), y antes de imprimir se pintan todas. Se genera con `php tools/formulario_integral.php && php tools/huellas.php`; correrlo otra vez cada vez que cambie un `tools/formularios/*.txt`. El inicio lo enlaza al final de la lista («Anexo general»); `huellas.php` y `meta_paginas.php` ya revisan `anexos/*.html`. Las migas «Inicio › Formulario Integral CCH» las agrega su propio script, sin tocar `js/views/header.js`.

  | Versión | Fecha | Cambios |
  |---|---|---|
  | 1.0.0 | 2027-01-02 | G90: 14 materias, 922 fórmulas y 567 conceptos; buscador y chips por materia; KaTeX bajo demanda. |

## 7. Datos desacoplados

Ubicación: `proyecto-web/data/`.

- `programa-2024-unificado.json`: las 8 asignaturas (fuente única de verdad; solo para consulta y para `tools/generar.py`).
- `catalogo.json`: versión ligera (asignaturas → unidades → temáticas con `archivo`); la usan el index, el header y las migas.
- `asignaturas/mat1.json … cib2.json`: una asignatura completa con sus cartas literales; cada página carga solo la suya.

Estructura: `asignaturas[] → unidades[] → temas[] → aprendizajes[]`.

- Unidad: `codigo, numero, numeroEnMateria, numeroGlobal, titulo, horas, proposito, cartaDescriptiva[], temas[], introAprendizajes`.
- Tema: `codigo, numeracion, titulo, bloque, filas, tematicaLiteral, tematicaLatex?, aprendizajesLiteral, aprendizajes[], estrategiasSugeridas?, aprendizajeCompartidoConTema?, tituloDerivado`.
- Aprendizaje: `codigo, numero, numeroMateria, numeroGlobal, texto, tema, numeroOficial?`.
- `bloque`: agrupa temas bajo un encabezado de la carta (Mat III U5, Mat IV U2–U4).
- `aprendizajeCompartidoConTema`: el aprendizaje de la fila anterior abarca también esta temática (celda combinada); su lista `aprendizajes` va vacía para no numerarlo dos veces.

Las páginas leen estos JSON con **jsrender**; no se copian textos a mano dentro del HTML.

## 8. Stack y reglas de desarrollo

- HTML5 semántico, CSS3 con variables `:root`, Vanilla JS (ES6+), CDN de **Bootstrap 5**, **jsrender** y **KaTeX**. **Sin** React, Vue, Angular, Tailwind ni bundlers.
- `localStorage` solo para: **ejemplos** (ver §11.1), sesión docente y tema del visor de código. Los **ejercicios no se guardan**.
- Backend opcional (Google Apps Script): `fetch()` desde `env.js`/`config.js`, sin credenciales en el código público.
- Accesibilidad WCAG 2.1 AA/AAA, teclado (`Tab`, `Escape`) y `@media (prefers-reduced-motion: reduce)`.

## 9. Identidad visual

**Carácter obligatorio:** Las convenciones de diseño de este README, incluidas las reglas 9.1, 9.2 y 10.1, son requisitos para todas las páginas nuevas y para toda página existente que se modifique. Deben aplicarse siempre que el contenido de la página corresponda; no son sugerencias ni deben omitirse por conveniencia. Al revisar o ampliar una página, comprobar su cumplimiento y corregir las desviaciones dentro del alcance del trabajo.

- Azul UNAM `#002663` (navbar, H1/H2, botones, footer) · Oro `#C9A227` (filetes, activos, foco) · Blanco `#FFFFFF` · Fondo `#F8FAFC` · Bordes `#E2E8F0`.
- Contenedores pastel: Azul cielo `#E8F1FA`/`#90CAF9` (definiciones, teoremas) · Crema `#FDF6E3`/`#F5D77F` (analogías, contexto) · Menta `#E8F6EF`/`#82E0AA` (ejemplos resueltos, salidas) · Lavanda `#F3E8FF`/`#C39BD3` (laboratorios, modales) · Coral `#FDECEC`/`#F5B7B1` (alertas, errores típicos).

### 9.1 Insignias reutilizables para coeficientes

Estilos globales en `css/main.css`: `a` azul `#1565C0` con `.mx-abc-badge--a`, `b` verde `#2E7D32` con `.mx-abc-badge--b` y `c` ocre `#B45309` con `.mx-abc-badge--c`. Estructura: `<span class="badge mx-abc-badge mx-abc-badge--a" aria-label="Coeficiente a: 2">2</span>`. El contenido visible de la insignia debe ser **solo el número**; la letra va en `aria-label` y se reconoce por su color y por el término junto al que se coloca.
- Cada insignia debe ir **dentro de la misma ecuación**, junto al término que representa; no agruparlas en una fila aparte. Usar `.mx-abc-equation` y `.mx-abc-term` para conservar la alineación.
- **Implementación compartida** (`js/labs/motor-mat.js`): `MX.insignia(tipo, valor, nombre)`, `MX.abcEq(partes, op)` (ecuación con cada insignia junto a su término), atajos `MX.cuadABC` (ax² + bx + c = 0), `MX.funABC` (f(x) = ax² + bx + c), `MX.linABC` (y = ax + b), `MX.ecABC` y `MX.sisABC` (ax + by = c y sistemas 2×2), `MX.rectaABC` (Ax + By + C = 0, con A, B, C en los colores de a, b, c), `MX.cabc(tipo, valor)` (valor sustituido dentro de una fórmula KaTeX con el color de su coeficiente), `MX.discABC` (discriminante sustituido) y `MX.abcCtl(raiz, {control: 'a'|'b'|'c'})` (colorea deslizadores `.mx-sl--x` y campos `.mx-campo--x`). En `X.ejemplo`, la opción `abc(v)` antepone las insignias al primer paso. Aplica a coeficientes de ecuaciones; no a lados de triángulos, semiejes ni a h, k, m.
- Al actualizar coeficientes dinámicamente, actualizar tanto el número visible como `aria-label`. Mantener la misma codificación en la ecuación, los controles, el diagrama y las sustituciones; no omitir el valor de la insignia cuando el coeficiente sea `1` aunque se omita el `1` en la notación algebraica.

### 9.2 Insignias para ángulos y magnitudes destacadas

Para resaltar un valor dinámico dentro de texto o junto a una expresión KaTeX, se debe usar un `<span class="badge mx-value-badge mx-value-badge--angle" aria-label="Ángulo A: 36.87 grados">36.87°</span>`. La apariencia reutiliza la insignia de Bootstrap y el azul de `A`; el contenido visible incluye el valor y su unidad, mientras `aria-label` explica qué representa. Actualizar ambos al cambiar el dato. No aplicar estilos a clases internas de KaTeX como `.mord`: envolver el valor con la clase semántica correspondiente. Para magnitudes similares, usar `.mx-value-badge` con modificadores por tipo y colores coherentes con su significado.

### 9.3 Actividades y ejercicios colapsados

Las actividades y ejercicios autocontenidos para que el estudiante los intente deben iniciar colapsados y abrirse al activar un botón accesible. Usar la leyenda **«Actividad: Inténtalo tú mismo»** para actividades y **«Ejercicio: Inténtalo tú mismo»** para ejercicios; el botón debe indicar su estado con `aria-expanded` y asociarse al contenido mediante `aria-controls`.

## 10. Reglas de contenido por asignatura

### 10.1 Fracciones siempre apiladas

Cuando una fracción represente una operación matemática, debe mostrarse con numerador arriba y denominador abajo, separados por una barra horizontal; está prohibido usar formato lineal con `/`. En expresiones HTML, se debe usar KaTeX con `\dfrac{numerador}{denominador}`. En SVG, dibujar numerador, barra y denominador en renglones separados, también en etiquetas como `.mx-lbl`. Si los valores son dinámicos, actualizar numerador y denominador conservando ese formato.

**Matemáticas y Estadística (`reglas-matematicas.md` v1.5):** procedimiento paso a paso con la propiedad aplicada a la izquierda; sustituciones entre paréntesis; fracciones apiladas; color por variable (`x`/dominio `#1565C0`, `y`/rango `#2E7D32`, parámetros `#EF6C00`, solución `#880E4F`, restricciones `#C62828`).

**Tablas de frecuencias (Estadística I y II):** 4 colores en negrita sobre blanco: negro `#000000` (clases, límites, marcas), azul `#1565C0` (`f_i`, `f_r`), verde `#1B7A3E` (`F_i`, `F_r`), rojo `#C62828` (sumatorias y totales).

**Cibernética:** consola (`Scanner`/`System.out`) con bloque de salida esperada en Cib I (U3) y Cib II (U1–U3); `javax.swing` solo en Cib II (U4). Índice superior con claves `COD-U{u}-{nn}` (`#cod-uX-YY`). Tema oscuro `#1E1E1E` / blanco `#FFFFFF` alternando solo clases CSS en `.code-card`, sin tocar `white-space: pre;` ni `tab-size: 4;`.

### 10.2 Dos decimales por defecto en los cálculos (Regla 10.2)

**Regla 10.2.** En Estadística y Probabilidad I y II, todo resultado calculado se muestra **a 2 decimales por defecto**: medias, medianas, varianzas, desviaciones, `f_r`/`F_r`, cuartiles, `r`, `m`, `b`, probabilidades, errores estándar, márgenes e intervalos.

1. **Un solo punto de cambio.** El generador (`tools/paginas_est.py`) escribe `<script>window.EST_DEC = 2;</script>` antes de los scripts de laboratorio. Cada formateador lee `window.EST_DEC ?? 2`:
   - `fR()` en `motor-est.js` y `normal.js`;
   - `EX.r()` en `extras.js`;
   - `DEC` en `amplitudes.js`, `frecuencias.js`, `correlacion.js`, `cuartiles.js`, `probabilidad.js` y `fdp.js`.
2. **Selector de precisión.** Donde la página tiene un selector de decimales (p. ej. `#dec` en `u1-02`), viene en «2 decimales» y el alumno puede cambiarlo.
3. **Solo se redondea lo que se muestra.** Los cálculos internos usan el valor completo; no se encadenan redondeos.
4. **Valores cercanos a cero.** Si un resultado no nulo saldría `0.00`, se muestran 2 cifras significativas (`0.0038`). Si es menor que 0.0001, se usa notación científica. Nunca se escribe `0.00` ni `0.0000`.

**Excepciones (no se fuerzan a 2 decimales):**

- **a) Datos y valores derivados de la precisión de los datos.** Límites, fronteras o límites reales, media unidad (`u/2`), marcas de clase, amplitud y rango conservan los decimales que necesitan. Por ejemplo, la frontera 7.225 con `u/2 = 0.005`. Por eso, cuando `u1-02` usa una hoja de datos, la precisión es la de los datos (`data.dec`): forzar 2 decimales en datos enteros daría fronteras falsas como 151.995.
- **b) Tabla Z y valor p.** Los valores leídos en la tabla (Φ(z), sus complementos `1 − Φ` y el área 0→z) y el valor p conservan **4 decimales**, como en la tabla impresa. El valor p se compara con α: a 2 decimales, 0.0495 y 0.0505 se verían iguales a 0.05. Los valores críticos `z` (1.645, 1.96, 2.576) se escriben como en la tabla.
- **c) Valor sin redondear.** Las filas «Valor sin redondear» y los intermediarios que explican un redondeo (p. ej. `R/k` exacto antes de subirlo) conservan 6 decimales, porque su propósito es mostrar de dónde sale el redondeo. La fila siguiente da el resultado a 2 decimales en rojo.
- **d) Fracciones exactas.** En probabilidad y FDP la vista por defecto sigue siendo la fracción. El botón a/b | 0.00 muestra su decimal según esta regla.
- **e) Productos exactos de parámetros.** Valores como `np`, `npq` o `p` se muestran sin ceros sobrantes, porque no son aproximaciones.

### 10.3 Clases cerradas por defecto; la última, cerrada a abierta (Regla 10.3)

**Regla 10.3.** En las tablas de datos agrupados de Estadística, las clases son **cerradas por defecto**, `[Li, Ls]`: incluyen sus dos límites. La **última clase** es **cerrada a abierta**, `[Li, Ls)`: incluye su límite inferior pero no el superior.

| Clase | Notación | Contiene (datos enteros) | Fronteras reales | Amplitud |
|---|---|---|---|---|
| 1 | `[55, 59]` | 55 … 59 | 54.5 – 59.5 | 5 |
| 2 | `[60, 64]` | 60 … 64 | 59.5 – 64.5 | 5 |
| … | … | … | … | … |
| última | `[95, 100)` | 95 … 99 | 94.5 – 99.5 | 5 |

1. **Encadenado.** La clase siguiente empieza una unidad después: `Li(siguiente) = Ls + u`. Por ejemplo, `[58, 65]` va seguida de `[66, 73]`. Así ningún dato queda en dos clases ni entre dos clases.
2. **Unidad `u`.** Es la precisión de los datos: 1 con enteros, 0.1 con un decimal, 0.01 con dos.
3. **Amplitud.**
   - Clase cerrada: `A = Ls − Li + u`. Con enteros, `[55, 59]` → 59 − 55 + 1 = 5; es la distancia de un `Li` al `Li` de la siguiente.
   - Última clase, cerrada a abierta: `A = Ls − Li`, porque `Ls` no se incluye.
4. **Fronteras reales.** Se usa la media unidad `u/2`, que vale **0.5** con datos enteros, 0.05 con un decimal y 0.005 con dos:
   - en cualquier clase, `F_inf = Li − u/2`;
   - en una clase cerrada, `F_sup = Ls + u/2`;
   - en la última, cerrada a abierta, `F_sup = Ls − u/2`.

   Con eso, las fronteras de clases vecinas coinciden (59.5, 64.5…) y la amplitud real `F_sup − F_inf` es igual a `A`.
5. **Marca de clase.** `x_i = (Li + Ls)/2` en clases cerradas, por ejemplo (55 + 59)/2 = 57; en la última se toma el mayor valor que cabe, `Ls − u`. Coincide con el punto medio de las fronteras reales.
6. **El dato mayor siempre queda dentro.** Si `A·k = R` (fracción pura), el dato mayor `X_sup` coincidiría con el límite abierto de la última clase y quedaría fuera. En ese caso la última clase se abre en `X_sup + u` y mide `A + u`. Ejemplo con datos de 55 a 100 y `k = 9`: la última clase es `[95, 101)`, que sí contiene al 100.
7. **Notación en la recta.** Un límite incluido se marca con corchete `[ ]` y círculo relleno ●; un límite excluido, con paréntesis `( )` y círculo vacío ○. Para la desigualdad: `Li ≤ x ≤ Ls` en las cerradas y `Li ≤ x < Ls` en la última.
8. **Implementación** (u1-02, `js/labs/est/amplitudes.js`, función `build()`). Cada fila guarda:
   - `closed`: `false` solo en la última clase;
   - `top`: el mayor valor que cabe en la clase;
   - `ext`: `true` cuando la última clase se abrió en `X_sup + u`.

   Las frecuencias no cambian respecto a la convención semiabierta `[Li, Ls)`, porque con datos de precisión `u` ambas contienen exactamente los mismos datos. Los ejercicios generados también usan esta convención (`20–24`, `25–29`, …, última `[45, 50)`).

## 11. Plantilla de 7 bloques por página

1. Encabezado institucional (`header.js`): texto provisional en lugar de los escudos (decisión del autor, 2026-12-31), selector de las 8 asignaturas y breadcrumbs.
2. Hero y carta descriptiva dinámica (`jsrender`): numeración `{unidad}.{consecutivo}`, título, horas y aprendizajes desde JSON, y botón del **modal literal**.
3. Desarrollo teórico-didáctico paso a paso (tarjetas pastel, demostraciones, tablas, código).
4. Elemento visual en SVG nativo interactivo (`viewBox` fluido, hover/focus, tooltips).
5. Laboratorio / mini-simulador en Vanilla JS + enlaces oficiales (GeoGebra, PhET, Seeing Theory, RossmanChance, Stapplet, OnlineStatBook, BlueJ).
6. Banco de actividades y autoevaluación con pistas y resolución (ver §11.1).
7. Pie institucional (`footer.js`). **Sin navegación al final**: las subpáginas no llevan botón de índice ni botones a la lección o aprendizaje anterior o siguiente (se navega con el header y la barra de secciones).

### Diseño de las páginas de temática (estilo Aula Digital con colores UNAM)

- **Hero** `.tema-hero[data-barras]`: degradado azul UNAM, filete oro de 5 px y barras que crecen (las pone `VistaTema.estructura()`).
- **Barra de secciones** `#sec-nav`: se arma sola con cada `<section id data-nav="Texto">`, se pega debajo del header y marca la sección visible.
- **Una tarjeta `.leccion` por aprendizaje** (`style="--c:color"`): cabecera de color con el símbolo o número y el aprendizaje literal (`data-aprendizaje`); su `--c` tiñe títulos, laboratorios y chips. Colores de conjuntos en Mat I: ℕ `#1565C0`, ℤ `#00838F`, ℚ `#2E7D32`, irracionales `#BF360C`, ℝ `#6A1B9A`.
- Componentes: `.setdef` (definición del conjunto en grande), `.chipx` (ejemplos; `.no` = no pertenece), `.mbtn` (botón píldora), `.panel`, aparición al hacer scroll con `.revela`.

### 11.0 Regla general: animado, dinámico e interactivo (todas las materias y unidades)

- **Toda página es animada, dinámica e interactiva, siempre**, en cualquier asignatura y unidad: nada de páginas de solo texto. Cada concepto clave tiene al menos una interacción (manipular, mover, calcular, revelar) y cada ejemplo se anima paso a paso.
- Animaciones con CSS y SVG nativo (transiciones, `stroke-dashoffset`, `requestAnimationFrame`); con `prefers-reduced-motion` se muestran los estados finales sin movimiento, pero la interacción se conserva.

**Orden obligatorio del contenido, por cada aprendizaje:**

1. **Título de la unidad** (literal, del JSON) y la temática `{unidad}.{consecutivo}`.
2. **El aprendizaje** (literal, del JSON) con su número en la unidad.
3. **Conceptos y descripciones formales.** **No se inventa nada:** cada definición o enunciado formal se cita de una fuente verificable (programa oficial, RAE, textos universitarios, libros de texto) y la fuente se enlaza al final de la página. Si las fuentes difieren (p. ej. si ℕ incluye o no al 0), se presentan las convenciones, no se elige una sin decirlo.
4. **Ejemplo interactivo con el paso a paso:** propone **datos iniciales**, acepta **otros datos** del alumnado (validados, con mensajes coral si no aplican), y muestra cada paso con la propiedad o regla aplicada a la izquierda. Controles: «Anterior», «Siguiente», «Reproducir» y «Restablecer propuesta».
5. (Después) ejercicios según §11.1.

Una temática con varios aprendizajes repite 2 → 4 para cada uno, en orden.

- **No se agrega una lista de «Siguientes aprendizajes de esta temática»** (ni avances de aprendizajes aún no construidos) en ninguna página, materia ni unidad: cada aprendizaje aparece solo cuando su sección está construida.

### 11.1 Ejemplos y ejercicios (todas las materias)

- **Ejemplos** (`EJ`): lo que el alumnado captura o modifica en un ejemplo **se guarda en `localStorage`** y se recupera al volver a la página. Clave: `nequiz:ej:{codigo-del-recurso}` (p. ej. `nequiz:ej:MAT4-U3-T07-EJ01`). Lecturas y escrituras siempre dentro de `try/catch`; si falla, la página funciona igual.
- **Ejercicios** (`PR`): **no se guardan**. Las respuestas se borran al recargar o salir de la página (sin `localStorage` ni `sessionStorage`), y cada ejercicio tiene un botón «Reiniciar».
- **Cada ejercicio muestra su respuesta con un ícono**: un botón de ícono junto al enunciado despliega y oculta el resultado (resolución paso a paso). Va cerrado por defecto, con `aria-expanded`, `aria-controls` y etiqueta accesible («Mostrar respuesta» / «Ocultar respuesta»), y se activa con teclado (`Enter`/`Espacio`).
- La regla es igual en Matemáticas, Estadística y Cibernética (en Cibernética la respuesta puede ser código con su salida esperada).

### 11.2 Motor compartido y plantilla de páginas (base para todas las materias)

Las páginas de Matemáticas I (1.1 ampliada y 1.3 a 4.6) se construyeron sobre la plantilla «Cuadernillos interactivos de Matemáticas I a IV» del autor, adaptada a estas reglas. Se reutiliza así:

- **`js/labs/motor-mat.js` (`window.MX`)**, se carga antes del archivo de laboratorios de cada temática:
  - `MX.ejemplo({ raiz, id, propuesta, validar, preparar, resumen, pasos, dibujar })`: ejemplo interactivo (EJ). Rellena la propuesta inicial, recupera lo guardado (`nequiz:ej:{id}`), valida con mensaje coral, arma los pasos con la regla a la izquierda y los controles Anterior / Siguiente / Reproducir; «Restablecer propuesta» borra lo guardado. Los botones `[data-carga]` cargan datos de ejemplo.
  - `MX.banco('#banco-ejercicios', [generadores])`: ejercicios (PR) que **no** se guardan, con botón de ícono (ojo) para la resolución, «Comprobar», «Reiniciar» y «↻ Otro ejercicio». Un generador devuelve `{ enun, campos:[{et, v, tol}] | opciones, correcta, resp:[[regla, html]] }`; `MX.opcion()` arma opción múltiple.
  - `MX.Q` (fracciones exactas `[n, d]`, `Q.parse` acepta 3/4, 0.75, 75 %, 1 1/2), `MX.lineal()` (expresiones de primer grado en x), `MX.cart()` / `MX.cartAuto()` (plano cartesiano con puntos arrastrables por ratón, táctil y flechas), `MX.recta()` (recta numérica), `MX.sliders()`, utilidades de sistemas 2×2 (`MX.resuelveSis`, `MX.grafSis`, `MX.sistema2Pasos`).
  - En los laboratorios, la figura se selecciona con `svg.mx-fig` (nunca `svg` a secas: KaTeX también dibuja SVG).
- **`tools/plantilla_tema.py`**: funciones para generar el HTML de una temática (hero, `leccion` por aprendizaje, tarjetas pastel, `ejemplo`, `explora`, `ejercicios`, `fuentes`). **`tools/paginas_mat1.py`** es el ejemplo completo: `python3 tools/paginas_mat1.py` regenera las páginas de Matemáticas I (la 1.2 se conserva a mano; la 1.1 solo recibe el bloque marcado `AMPLIACION-A4-A6`).
- Para otra asignatura: crear `tools/paginas_{asig}.py` con la misma plantilla y un `js/labs/{asig}-u{n}-t{nn}.js` por temática que use `MX`.
- **`js/labs/motor-mat2.js`** (Matemáticas II) amplía `MX`: `MX.raices(a,b,c)` (raíces exactas, simplificadas o complejas), `MX.estandar()` / `MX.estTex()` (forma a(x − h)² + k con fracciones), `MX.parabola()` (parábola animada con vértice, eje, ceros y ordenada), `MX.geo()` (lienzo geométrico: segmentos, arcos, ángulos, ángulo recto, marcas de congruencia, cotas), `MX.construccion()` (reproductor paso a paso de construcciones con regla y compás), `MX.anima()` (animación por cuadros que respeta `prefers-reduced-motion`), `MX.triDrag()` (triángulo con vértices arrastrables), `MX.figStr()` / `MX.cartStr()` (figuras dentro de los enunciados del banco) y `MX.porTipo()` (carga datos adecuados al cambiar la situación de un ejemplo). `pagina()` acepta una lista de scripts. **`tools/paginas_mat2.py`** regenera las 34 temáticas de Matemáticas II.

### 11.3 Libertad de refactorización y diseño interactivo obligatorio

- **Se puede refactorizar** con libertad el motor (`js/labs/motor-*.js`), la plantilla (`tools/plantilla_tema.py`), los generadores y los laboratorios cuando eso mejore la claridad, la reutilización o el rendimiento, siempre que se respeten las reglas de este README (texto literal, `localStorage` solo en ejemplos, accesibilidad, colores) y que las páginas ya construidas sigan funcionando (se regeneran y se prueban después del cambio).
- **Cada temática debe tener animaciones y diseños interactivos pensados para que el tema se comprenda**, no decorativos: al menos una animación que muestre el *porqué* (una deducción, una construcción, un movimiento que conserve una propiedad) y al menos un elemento manipulable (deslizadores, puntos arrastrables, selección de casos) cuyo efecto se vea en la figura y en las fórmulas al mismo tiempo.
- Antes de construir una asignatura se **investiga y se documenta** la propuesta de animaciones por temática en `docs/diseno-interactivo-{asig}.md`, partiendo de las estrategias sugeridas del programa y de fuentes verificables (no se inventan datos, fechas ni aplicaciones; los datos reales se citan, p. ej. NOAA o NASA). Ejemplos: [docs/diseno-interactivo-mat3.md](docs/diseno-interactivo-mat3.md), [docs/diseno-interactivo-mat4.md](docs/diseno-interactivo-mat4.md), [docs/diseno-interactivo-cib1.md](docs/diseno-interactivo-cib1.md) y [docs/diseno-interactivo-cib2.md](docs/diseno-interactivo-cib2.md).
- **Formulario:** si la temática usa fórmulas, `pagina(..., formulario=[(subtítulo, [(tex, descripción), ...]), ...])` agrega el botón «Formulario» junto a «Carta descriptiva» con un modal (`#modal-form`) que reúne las ecuaciones de la página.
- **`js/labs/motor-mat3.js`** (Matemáticas III) amplía `MX`: trigonometría en grados (`MX.T`, `MX.gms`), radicales exactos (`MX.rad`, `MX.radTex`, valores exactos `MX.EX`), resolución de triángulos por casos (`MX.resolver`, `MX.dibujaTri`), curvas paramétricas y recorte (`MX.curva`, `MX.plano`), parábola, circunferencia y elipse con sus elementos y ecuaciones (`MX.parDibuja`, `MX.circDibuja`, `MX.elDibuja`, `MX.parOrdTex`, `MX.elOrdTex`, `MX.genTex`), rectas (`MX.rectaGen`, `MX.genRectaTex`, `MX.incl`), completar cuadrados con fracciones exactas (`MX.completa`), ecuación general con coeficientes enteros (`MX.entera`), raíz exacta de un racional (`MX.raizQ`), línea de tiempo (`MX.lineaTiempo`) y fracciones apiladas en SVG (`MX.fracSvg`). **`tools/paginas_mat3.py`** regenera las 33 temáticas.
- **`js/labs/juegos-mat.js` (`window.JM`) y `css/juegos-mat.css` (G82):** laboratorio de juegos de Matemáticas I a IV (anexo A.4 de cada asignatura). Son 14 juegos propios con niveles, retos al azar, retroalimentación y «Mostrar respuesta»; se colocan con `<div class="jm" data-juego="…" data-op="…"></div>` y no guardan datos (§11.1). Las páginas se generan con `python tools/paginas_juegos.py && php tools/huellas.php`; no se editan a mano. El funcionamiento de las 51 simulaciones de PhET que sirvieron de referencia, la receta para agregar juegos y los siguientes recomendados están en `docs/simulaciones/README.md`.
- **`js/labs/motor-mat4.js`** (Matemáticas IV) amplía `MX`:
  - *Funciones y polinomios:* diagrama sagital (`MX.sagital`), conjuntos (`MX.conjTex`), sustitución con paréntesis (`MX.sustTex`), caja sin tapa (`MX.caja`); polinomios (`MX.horner`, `MX.polTex`, `MX.mulPol`, `MX.desdeRaices`, `MX.leePol`, `MX.leeLista`); división sintética y teoremas (`MX.sintetica`, `MX.sintTabla`, `MX.candidatos`, `MX.raicesRac`, `MX.factorTex`, `MX.factPol`); intervalos y rango (`MX.intTex`, `MX.unionTex`, `MX.rangoEst`).
  - *Racionales y radicales:* análisis completo de p/q con huecos y asíntotas (`MX.racional`, `MX.racDibuja`, `MX.racPasos`, `MX.racVentana`), gráfica por tramos (`MX.plotCortes`), punto vacío (`MX.hueco`), dominio en TeX (`MX.domTex`).
  - *Exponenciales y logaritmos:* `MX.qTex` (fracción sencilla), `MX.potTex`, `MX.expTex` (a·bˣ), `MX.logOp`, `MX.logb` y `MX.proyecta` (proyección animada de una gráfica sobre los ejes para dominio y rango).
  - *Trigonometría:* múltiplos de π (`MX.piTxt`, `MX.piTex`, `MX.radTex`, `MX.leePi` lee «7pi/4» o «-3π/2»), conversión (`MX.radDe`, `MX.degDe`), valores exactos (`MX.senExacto`, `MX.cosExacto`, `MX.tanExacto`), `MX.refAng`, `MX.cuadrante`, círculo unitario con giro en espiral y proyecciones (`MX.circulo`), `MX.trig` / `MX.trigTex` / `MX.SEN` (sen y cos) y `MX.anida` (plano anidado junto a otra figura).
  - *Regla 9.1 para senoidales:* colores `MX.PAR` (A azul, B verde, C ámbar, D morado), `MX.pc` (parámetro coloreado en TeX), `MX.senTex`, insignias `MX.insP` y controles coloreados `MX.ctlP`.
  - **`tools/paginas_mat4.py`** regenera las 29 temáticas (`py -3 tools/paginas_mat4.py p41 p42 …` para elegir algunas).

### 11.4 Estadística y Probabilidad I y II: diseño Aula Digital, motor y estilos

**Origen del diseño.** Las 21 temáticas conservan el diseño, los colores, los ejemplos y la distribución de las páginas Aula Digital del autor (frecuencias, amplitudes, cuartiles, correlación, probabilidad, FDP, normal; *variación proporcional* solo como referencia). `tools/separar_aula_est.py` parte cada página en `css/est/{app}.css`, `js/labs/est/{app}.js` y `tools/aula_est/cuerpo/{app}.html`. El código del autor no se reescribe; si tiene un error, se corrige y se anota en «Notas de revisión» (dice / debe decir / por qué).

**Dos tipos de página** (generador `tools/paginas_est.py`; contenido en `tools/paginas_est_datos.py` y `tools/paginas_est_nuevas.py`):

| Tipo | Cómo se arma | Ejemplos |
|---|---|---|
| **app** | La página Aula del autor dentro del esqueleto del sitio, más secciones propias de la temática (`js/labs/est{1,2}-u{n}-t{nn}.js`, IIFE con `window.EX` de `js/labs/est/extras.js`). Las apps con grupos (probabilidad, FDP, normal) usan `window.EST_TEMA` + `js/labs/est/tema.js`. | 1.2–1.4, 2.3 y 3.1–3.4 de Est I; 1.1, 1.3 y 1.4 de Est II |
| **nueva** | El mismo diseño con el motor común `js/labs/est/motor-est.js` (toma `normal.js` del autor) y CSS `normal.css` + `nuevas.css` + `extras.css`. La página define `MOTOR.clave`, `MOTOR.grupos`, `MOTOR.manual()` y `MOTOR.formCats`. | 1.1, 2.1 y 2.2 de Est I; 1.2, 2.1, 2.2 y 3.1–3.3 de Est II |

- Regenerar: `py -3 tools/paginas_est.py` (todas) o `py -3 tools/paginas_est.py n21 f33` (algunas). Las secciones son cadenas Python normales: en el archivo, TeX va con doble diagonal (`\\frac`).

**Esqueleto común**
- Header y footer del sitio, y hero `.hero-header` slate con filete naranja y símbolos flotantes a opacidad .1 (también con movimiento reducido).
- Recuadro del programa con los aprendizajes literales y la carta descriptiva.
- Barra `.ctl` con grupos, «Tabla Z», «Manual», «Formulario» e interruptor de animación, seguida de `#sec-nav` (se arma sola).
- Secciones `.sec-h` con insignia numerada, nivel (Básico / Intermedio / Avanzado) y botón del Manual. Al final de cada sección, barra «Siguiente: …».
- Al cierre: fuentes, notas de revisión y botón para volver arriba.

**Código de color**

| Elemento | Color |
|---|---|
| Resultados (`ans()`, valor de los KPI, fila Σ) | Rojo `#e03131` |
| Pasos `stk(n, k, título, cuerpo)` según `data-k` | `d` datos: azul · `f` fórmula: violeta · `c` cálculo: naranja · `v` comprobación: verde · `r` respuesta: rojo |
| Tablas de frecuencias (`--e-f`, `--e-F` y `--e-tot` en `extras.css`; clases `.est-ft td.cf` / `td.cF` / `tfoot`) | f y fr `#1565C0` · F y Fr `#1B7A3E` · totales `#C62828` |
| Datos bivariados (tablas y editores) | x azul `#1565C0` · y naranja `#e8590c` |
| Celda con dato inválido | Rojo pastel `#fdeaea` |

**Notación**
- Las fórmulas se escriben con el renderizador `fx` del autor (`fd` en bloque, `fi` en línea, `math(el)`). Acepta solo una parte de TeX: no reconoce, por ejemplo, `\underbrace`.
- Fracciones siempre apiladas.
- Las probabilidades muy pequeñas van en notación científica (`sci`), nunca como 0.0000.
- Decimales: se aplica la **Regla 10.2** (2 decimales por defecto con `fR`/`EX.r`/`DEC` y `window.EST_DEC`). La Tabla Z y el valor p usan `f4`.
- Clases de datos agrupados: se aplica la **Regla 10.3** (cerradas `[Li, Ls]`; la última, cerrada a abierta `[Li, Ls)`; fronteras con `u/2`).

**Funciones de `motor-est.js`**

| Grupo | Funciones |
|---|---|
| Distribuciones | `Phi`, `PhiT` (valor de tabla), `Phinv`, `pmf`, `comb` |
| Aleatorios | `rng(semilla)`, `gauss` |
| Gráficas | `CH` (lienzo SVG), `campana({mu, sd, reg, marcas: [[x, texto, color, 'end']]})` |
| Resultados y pasos | `kpi`, `stk`, `ans`, `datosIlus` |
| Formato | `nf`, `sci`, `f4`, `r4`, `escH` |
| Tabla Z | `openTable(zs)` |

- Eventos: botones con `data-a` → `ACT[nombre]`; campos con `data-in` → `INP[nombre]` (evento `input`). Cada sección registra su render con `RENDERS.push(fn)`.

**Datos**
- Solo se usan datos reales con fuente citada en la página: Titanic (Dawson, 1995), `faithful` y `mtcars` (paquete *datasets* de R), moneda de 1 peso (Banxico, 3.95 g), Censo 2020 (INEGI).
- Todo lo demás se marca como **ilustrativo** (`datosIlus`).

**Datos editables (regla de estilo para los ejemplos EJ de Estadística).** Toda tabla de datos con la que la página calcula o grafica se edita en la propia tabla. Referencia: EST1 2.1 (`js/labs/est1-u2-t01.js`, estilos al final de `css/est/nuevas.css`).

1. **Celdas:**
   - números: `<input class="ed-i" inputmode="decimal">` (acepta coma decimal);
   - categorías: `<select class="ed-i">`;
   - nombres: `.ed-i.txt`, alineados a la izquierda;
   - encabezados de una tabla de contingencia: `.ed-i.ed-h`;
   - color según el papel de la columna: `.ed-x` azul y `.ed-y` naranja.
2. **Primera vez y guardado:**
   - La primera vez se cargan los datos de la fuente. Se guardan en `ORIG` y nunca se modifican.
   - Cada cambio se guarda en `localStorage` en la clave `nequiz:ej:{CODIGO}-EJ01`, con todos los conjuntos de la página en un solo objeto. Si todo vuelve a coincidir con el original, la clave se borra.
   - Lecturas y escrituras van siempre en `try/catch`. Si no se puede guardar, la página lo avisa y sigue funcionando.
3. **Recalcular sin redibujar la tabla:** al escribir, el flujo es `INP` → actualizar los datos → `guarda()` → `deriva()` → KPI (n, x̄, ȳ, r, totales) y gráficas.
   - La tabla solo se reconstruye al agregar, quitar, pegar o restaurar; así el cursor no se sale de la celda.
   - Mientras se escribe, la gráfica lleva la clase `.still` (sin animación de entrada). La clase se quita al cambiar de pestaña.
4. **Controles:**
   - «Agregar fila» (enfoca la fila nueva).
   - «×» por fila, con `aria-label`; siempre queda al menos una fila.
   - «Pegar datos»: acepta lo copiado de Excel o Sheets (tabulador), `;` o espacios, e ignora los renglones de encabezado.
   - «Restaurar originales», con confirmación.
   - Indicador `aria-live`: «Cambios guardados en este navegador» o «Datos originales de la fuente».
5. **Validación:**
   - Una celda con texto donde va un número se marca `.bad` y su fila se omite; la página dice cuántas filas se omitieron.
   - En tablas de frecuencias, una celda vacía cuenta como 0.
   - Si faltan datos, se muestra un mensaje en lugar de la gráfica (por ejemplo, el diagrama de dispersión necesita al menos 2 parejas válidas).
   - Se cuidan los casos límite: variable constante (r no existe), grupos vacíos y frecuencias en 0.
6. **Totales:** los Σ y los totales usan `.ed-tot` o el `tfoot`, en `#C62828` sobre `#fdeaea`, sin salto de línea, y se actualizan en su lugar.
7. **Contenedor:** `.ed-wrap` mide como máximo 430 px de alto, con scroll interno y con encabezado y totales pegajosos. A 390 px es la única zona con scroll horizontal.
8. **Textos que dependen de los datos:**
   - Se calculan con los datos actuales: porcentajes, diferencias, sentido de la relación.
   - Los comentarios propios de la fuente (por ejemplo, «se ven dos grupos de erupciones») solo aparecen mientras los datos no se hayan editado.
   - Si hubo cambios, se muestra el aviso `.ed-flag`: «Editaste estos datos: ya no son los originales de la fuente».
9. Las tablas de **ejercicios** (PR) no se guardan (§11.1).

**Verificación antes de entregar**
- Sin errores en consola y sin `$` sueltos.
- Ningún comando TeX sin reconocer: la lista `UNK` del renderizador debe quedar vacía.
- Carta descriptiva y aprendizajes presentes.
- `scrollWidth === innerWidth` a 390 px y a 1280 px.
- Resultados comprobados a mano contra la salida del código.

- **Temáticas sin contenido repetido (G93, versión 1.0.0 · 2 de enero de 2027):** pedido de Nekiz: «No elimines las páginas de las temáticas; solo unifica o secciona el contenido de una mejor manera y, si se repite la información, crea nuevos ejercicios como de repaso». Con `EST_TEMA.solo` (`js/labs/est/tema.js`) una página que comparte app con otra muestra solo sus secciones: se ocultan los otros grupos y «Todo el material», la barra de secciones y el contador «Sección i de n» cuentan solo las suyas, y `EST_TEMA.ver` pone al final una tarjeta que lleva a la temática donde vive lo demás. Primer caso, Est II 1.3 y 1.4 (antes compartían diez secciones casi iguales): 1.3 se queda con «La probabilidad como área bajo la curva» y sus actividades, más un ejercicio nuevo de repaso «del histograma a la densidad»; 1.4 se queda con las diez secciones de la normal y estrena «Repaso y práctica» (`js/labs/est2-u1-t04-ej.js`, 4 ejercicios que repasan el área como probabilidad con la campana y la Regla empírica). Ninguna página ni sección se borró; los enlaces «Se trabaja en» de 1.3 ahora llevan a sus ejercicios.

  | Versión | Fecha | Cambios |
  |---|---|---|
  | 1.0.0 | 2027-01-02 | G93: `EST_TEMA.solo` y `EST_TEMA.ver`; Est II 1.3 y 1.4 sin repetir secciones, con ejercicios de repaso. |

### 11.5 Modelos 3D de Cibernética I con three.js (G29)

- **Regla:** cada figura se ve en 2D por defecto y el interruptor «2D | 3D» la cambia (verificación 120). `?vista=3d` en la dirección abre todas en 3D (pruebas y clase) y `?vista=2d`, todas en 2D con el interruptor.
- **Cibernética I (G34):** sus figuras abren solo en 3D, sin el interruptor (lo decide `c3d.js` por `data-codigo` «CIB1-…»; otra página puede pedirlo con `<body data-c3d="3d">`). La figura 2D sigue debajo, transparente, como fuente del modelo, para el lector de pantalla y el teclado, al imprimir y como respaldo: sin WebGL o sin descarga de three.js vuelve el 2D con el interruptor para reintentar. El botón «Ampliar diagrama» (copia 2D en un modal) se oculta mientras la figura está en 3D; el «Ampliar» de celular (mueve el bloque vivo a pantalla completa) se conserva. `js/3d/c3d-cib1.js` trae las piezas propias de Cib I: en la red de precursores de 1.2, cada persona es una esfera de su color sobre un pedestal y cada relación un tubo continuo, a trazos o punteado según su tipo; en celular los rótulos muestran solo el apellido, más grande. `<svg data-c3d-el="36" data-c3d-az="-12">` fija el giro inicial de una figura (grados).
- **Cibernética I, anexo A.3 «Componentes de una computadora en 3D» (G35):** lo genera `tools/cib/anexo_componentes.php` con `css/anexo-componentes.css` y `js/labs/cib1-anexo-componentes.js`. Usa `c3d.js` solo para descargar three.js r188 (`C3D.carga()`) y construye en la página, con figuras básicas, la PC de escritorio, la laptop y las unidades (HDD, SSD SATA y NVMe M.2). Cada escena usa dos lienzos: al enfocar una pieza, el de fondo se difumina por CSS y el de frente dibuja solo la pieza. Los recorridos de mantenimiento están en el objeto `MANT` (`esc-pre`, `esc-cor`, `lap-pre`, `lap-cor`): cada paso lleva título, texto, claves de fuente y su animación; ir a un paso rehace el modelo y repite los anteriores sin animar. Los sonidos se sintetizan con Web Audio (sin archivos) y la preferencia se guarda en `localStorage` (`nequiz:pc3d:sonido`). Sin WebGL quedan los botones de componentes con sus fichas.
- **`js/3d/c3d.js` (`window.C3D`)** se carga en las 36 páginas de Cib I (lo agregan `tools/cib/plantilla.php`, `anexo_circuitos.php` y `anexo_ascii.php`) junto con `css/c3d.css`. Descarga three.js r188 (npm `three@0.188.0`, licencia MIT, jsDelivr) con `import()` solo cuando alguien pide 3D; no usa mapa de importación ni complementos (la órbita de la cámara es propia) y comparte un solo `WebGLRenderer` por página.
- **Figuras SVG** (viewBox de 200 × 90 o más, dentro de `#contenido` o de un modal de consulta): la escena se arma desde cero leyendo la figura viva (rellenos extruidos, trazos como molduras, flechas y rótulos). La figura 2D es la fuente: lo que el laboratorio cambie se refleja en 3D y tocar una pieza 3D reenvía el clic a su elemento 2D. `data-c3d="no"` excluye una figura.
- **Piezas físicas:** `C3D.pieza(figura, parte, fn)` sustituye el relieve de una parte por un modelo propio (foco, palanca, resistencia…), siempre con la posición, el color y el estado del SVG.
- **Lienzos animados (canvas):** `C3D.lienzo(selector, {ancho, alto, titulo, construye, actualiza, anima})` registra una escena propia; la del anexo A.1 está en `js/3d/c3d-circuitos.js` y lee el mismo estado que el laboratorio (`canvas.__c3dEst`, `canvas.__c3dDatos`).
- **Estadística I, anexo A.2 «Todo Estadística I» (G30):** carga `css/c3d.css`, `js/3d/c3d.js` y `js/3d/c3d-est.js` con `?v=` (huella md5 de 8 caracteres, como el resto de Estadística). `c3d-est.js` convierte las barras en prismas, los puntos en esferas y los sectores de la gráfica circular (`path.ax-sector`, con sus ángulos en `data-a0` y `data-a1`) en rebanadas de cilindro, siempre con la posición, el tamaño y el color del SVG. Si el laboratorio rehace todo el contenedor (los pasos de cada problema), la figura nueva conserva el modo 2D o 3D elegido en ese lugar. En figuras altas (más de 1.25 veces su ancho), el giro inicial es de −6°.
- **Animación de llenado (G36):** una pieza de `C3D.pieza` pide su turno con `api.entra(objeto, orden, fn(t, objeto), {dur, paso, total})`; al encender el 3D las piezas aparecen en ese orden (si lo pidió quien usa la página o si el 2D se dibujó animado; nunca con «Animaciones» apagado, `.no-anim`, `.still` o `.noanim`) y el botón ▶ de la barra lo repite. El estado natural de la pieza es el final; `fn` dibuja cada instante. En 3D, las animaciones de entrada del 2D (`.est-grow`, `.est-drop`, `.sc-pt`, `.sc-line`…) quedan en su estado final (`css/c3d.css`). Lo usan Estadística I 2.1 (puntos que caen, barras que crecen) y 2.3 (cada punto coordenada por coordenada: x, luego y, luego el punto; la recta al final), con las piezas en `js/3d/c3d-est.js`. Al cambiar `c3d.js`, `c3d.css` o `c3d-est.js`, actualiza su `?v=` en las páginas de Estadística que los cargan (1.3, 2.1, 2.3 y anexo A.2).
- **Estadística II, anexo A.1 (G37):** carga el motor C3D (2D por defecto con interruptor). Sus modelos propios están en `js/3d/c3d-est.js`: huevos de la canasta (`#hv-fig`, cuerpo de revolución con el color del relleno), canicas de la VAD que saltan de un valor al siguiente (`#vd-fig`), esferas de `#vc-fig` y `#pl-fig` y flechas `.fl` (tubo con punta cónica que sube sobre el relieve de los conjuntos). Se anima en 3D solo lo que el 2D trae con `.nace` o `.dib`, con su mismo `--d`.
- **Estadística II 1.1 (G38):** el problema guiado y la V.A. son una sola sección: selector del problema (una sola numeración), enunciado con ícono e incisos en renglón aparte (`incisos()` en `js/labs/est/fdp.js`), recuadro a dos columnas (a la izquierda la V.A. con su regla y un ejemplo; a la derecha la FDP del enunciado en 3D) y plegables con el experimento, el árbol o la cuadrícula y el espacio muestral. Solo esa FDP usa three.js: la página lleva `<body data-c3d-raiz="#pg-fdp">` (limita el acople del motor) y su SVG `data-c3d-modo="3d"` (abre en 3D salvo que se elija 2D); las piezas (varillas que crecen hasta p(x) y esferas) están en `js/3d/c3d-est.js`.
- **Estadística I (G40):** todas sus figuras llevan el interruptor 2D | 3D (abren en 2D); piezas propias en `js/3d/c3d-est1.js`. `<svg data-c3d="si">` acopla también una miniatura y `data-c3d-raiz` incluye los modales.
- **Cibernética II (G41):** las temáticas con figuras cargan el motor con `<body data-c3d="abre">`: abren en 3D y conservan el interruptor 2D | 3D. `js/3d/c3d-cib2.js` trae las casillas, los rectángulos de Riemann y los componentes de Swing, y lleva el puntero del modelo 3D a los globos UML y al panel de clics de 4.2. `tools/cib/plantilla.php` ya lo agrega.
- **Temáticas en preparación (G24):** si `<main id="contenido">` de una temática está vacío, `js/views/tema-view.js` muestra el hero, el aviso «Página en preparación», los aprendizajes y la temática literales del programa (de `data/asignaturas/*.json`) y el enlace a la asignatura (estilos `.en-prep` en `css/main.css`). Al construir la página, el aviso desaparece solo.
- **Estilo realista de Cibernética I (G55):** `js/3d/realista.js` (`window.REAL`) no se carga al abrir: `C3D.carga()` lo pide junto con three.js solo en páginas `CIB1-…` (o con `<body data-c3d-real="si">`). `REAL.estudio()` pone mapeo de tonos ACES, sombras suaves y un entorno de estudio blanco generado en la página (sin texturas descargadas). En el motor C3D las caras de arriba conservan el color exacto del 2D (`toneMapped: false`) y los costados reflejan el entorno; el visor de `despiece.js` (protoboard, PC por dentro, interior del CI) y el anexo A.3 usan la misma luz. Piezas comunes con 1 unidad = 2.54 mm y eje Y hacia arriba: `REAL.dip`, `REAL.resistencia`, `REAL.led`, `REAL.puente` y `REAL.serigrafia`. El modal «Datasheets» (2.6, 2.8 y 2.12) dibuja la hoja del fabricante a escala real (1 paso = 70 unidades) para que `c3d-cib1.js` ponga encima un DIP-14 real; la protoboard del anexo A.1 tiene rayos X (`#pb-rx`). Los datasheets viven en `js/labs/datasheets.js` (G57): `cib1-u2.js` lo pide solo en las páginas con el modal y el anexo A.1 lo carga en su sección «Datasheets», junto a la protoboard, con el 74LS74 (flip-flop D, fuera del programa). `<svg data-c3d-modo="2d">` abre en 2D con el interruptor aunque la página sea 3D por naturaleza.
- **No correr `tools/cib/anexo_circuitos.php`:** regenera `css/anexo-circuitos.css` y `js/labs/cib1-anexo-circuitos.js` desde CCH-Docs y borraría los cambios posteriores; se editan la página y el laboratorio directamente.

### 11.6 Animaciones compartidas: Motion y piezas de affectUI (G68)

- **Motion 15.0.3** (MIT, `js/vendor/motion-15.0.3/`): un solo archivo con `animate` (versión mini), `stagger` e `inView`, 4.6 KB comprimido. Sin React ni bundler en el sitio: el archivo ya viene armado. Solo lo usan las infografías: `infografias/assets/ig.js` lo descarga en paralelo con las fuentes y, si llega, al abrir una infografía en el visor sus piezas (encabezado, tarjetas, gráfica y pie) aparecen una tras otra; en la galería, las miniaturas que aún no se ven entran escalonadas al llegar a ellas. Al exportar PNG o PDF la animación se termina antes. Si no carga, todo se ve igual, sin animar.
- **Cifras que ruedan** (`js/views/cifras.js`, idea de «Number Ticker» de affectUI, MIT): en Estadística I y II, los números de `.kpi .kv`, `.est-kpi .kv` y `.stat-pill b` ruedan como odómetro al cambiar (la primera vez cuentan desde 0 cuando llegan a la pantalla). Solo anima números simples (no fracciones de KaTeX ni «—») y deja al final el texto exacto del laboratorio (Regla 10.2). Va con `defer` después de `app.js`; `tools/paginas_est.py` ya lo agrega.
- **Interruptor 2D | 3D deslizante** (`css/c3d.css`, idea de «Segmented Control» de affectUI, MIT): una píldora azul se desliza bajo la opción elegida siguiendo `data-modo` del envoltorio. Solo CSS; `c3d.js` no cambia.
- Las tres respetan `prefers-reduced-motion` y no cargan React. Las piezas de affectUI se reescribieron; no se copió su código.

### 11.7 Laboratorio de mapas de Karnaugh (Cib I 2.11, G83 y G85)

**Versión 1.5.0 · 1 de enero de 2027.** Página `materias/cib1/u2-11-mapas-de-karnaugh.html`, código en `js/labs/cib1-karnaugh.js` y estilos en `css/cib-karnaugh.css`. Es la réplica del laboratorio de `CCH-Docs/Cibernetica/compuertas_logicas.html` (mismo autor), en 2D con CSS y KaTeX, sin three.js.

- **Un solo reloj para mapa y fórmula.** En cada paso la ecuación KaTeX va justo debajo del mapa y usa los mismos retrasos que las celdas: filas en 1 cada 140 ms, unos que caen cada 130 ms y celdas del grupo una tras otra (300 ms o menos, para no pasar de 2.4 s). «Reproducir» avanza cada 3.6 s.
- **Forma del grupo:** `forma(n, cov)` distingue fila, columna, cuadrícula o celda sola; el rótulo lo dice y la trama del recuadro lo muestra (rayas horizontales, verticales o cuadrícula).
- **Origen de cada variable:** en la extracción se recorre A, B, C, D (620 ms por variable). Su bit se ilumina en los encabezados; si no cambia, el literal viaja a la fórmula; si cambia, se tacha.
- **Elementos por grupo:** una columna por grupo, con los negados (valen 0) separados de los afirmados (valen 1), en el color del grupo.
- **Movimiento reducido:** se muestra el estado final, sin recorridos ni viajes.
- Los colores de grupo son los de `COL` en el código; el texto usa el mismo color oscurecido para conservar el contraste.
- **Un solo ejemplo en primera vista (G88, pedido de Nekiz el 1 de enero de 2027):** la «Guía paso a paso: cómo resolver un mapa de Karnaugh» va al inicio de la lección y absorbe al antiguo «Ejemplo interactivo» (se eliminó, con su `X.ejemplo` de `js/labs/cib1-u2.js`) y al laboratorio de 6 cuadros. Arriba se escribe la función (variables, mintérminos, indiferentes) o se elige uno de los cuatro ejemplos; se guarda en el navegador. Los pasos son ¿Qué es? · Tablero · Colocar 1s · Agrupar (uno por grupo) · Ecuación (uno por grupo) · Resultado, con Anterior, Siguiente y Reproducir, que espera lo que tarda cada animación. En computadora el mapa se queda fijo a la izquierda (con el diseño del ejemplo: m, valor y binario en cada celda) y el paso cambia a la derecha; en celular se apilan. Colocar 1s arma la tabla de verdad (G87) y cada 1 cae en su celda; Agrupar dibuja el recuadro y la suma de mintérminos; Ecuación marca de qué encabezado sale cada variable y la manda a la fórmula; Resultado arma la expresión mínima (se parte en renglones, no se corta en celular) y la tabla con la columna «F mínima». Los conceptos van después, en pestañas tipo pill: Definición, Reglas para agrupar, Casos permitidos y prohibidos y Recomendaciones, cada una con su fuente. La actividad «Inténtalo tú mismo» sigue igual y su botón azul lleva tu mapa a la guía. Se quitaron el explorador, el «pon los 1» y el laboratorio aparte, y sus estilos: la página carga unos 7 KB comprimidos menos.
- **Paso a paso en dos columnas (G91, pedido de Nekiz el 1 de enero de 2027):** en computadora, siempre dos columnas: a la izquierda el mapa animado y a la derecha la tabla de verdad **solo con las filas de ese paso**, que entran una por una al mismo tiempo que su celda se ilumina en el mapa. ¿Qué es? muestra las filas con F = 1 (y X); Tablero, todas las filas con su binario; Colocar 1s, la tabla completa que se arma; Agrupar, solo las filas del grupo, teñidas con su color; Ecuación, las filas del grupo con lo que cambia y lo que se queda; Resultado, la tabla completa con la comprobación. En celular, una sola columna por paso: primero el mapa y debajo su tabla de verdad; al avanzar, otra vez mapa y tabla del siguiente conjunto. El texto va después de la tabla y es corto. Es el patrón documentado en `docs/diseno-interactivo-cib1.md` («Patrón: paso a paso en dos columnas»), para adaptarlo a otros temas solo donde aplique.
- **Guardado por día (G89, pedido de Nekiz por voz el 1 de enero de 2027):** la función que escribes en la guía se guarda al momento en el `localStorage` del navegador (`nequiz:ej:CIB1-U2-T11-km`), aunque no presiones Resolver. Cada función que resuelves (o que llevas desde la actividad) entra en un registro por fecha (`nequiz:ej:CIB1-U2-T11-km-dias`): hasta 20 por día, sin repetir, y los últimos 60 días. Bajo el formulario, «Guardados por día» tiene un selector de fecha, un botón por función para volver a cargarla y un botón para borrar ese día (pide confirmación). El mapa de la actividad «Inténtalo tú mismo» también vuelve como lo dejaste (`nequiz:ej:CIB1-U2-T11-kmx`). Nada sale del navegador. Los ejemplos fijos (chips) no se registran.
- **Celular (G89):** por debajo de 576 px los controles van en una rejilla (el contador arriba; Anterior, Reproducir y Siguiente abajo), la tabla de verdad compacta reduce sus márgenes para caber en 360 px sin desplazamiento lateral, el rótulo del grupo y los chips se parten en renglones y la fórmula final se acomoda en varios renglones.
- **Tabla de verdad por pasos en computadora (G87):** desde 992 px, el ejemplo interactivo («Simplifica con el mapa») pone la tabla de verdad junto al mapa. En «Acomodar» se arma de forma asíncrona: primero entra el binario fila por fila, luego la ecuación de cada fila (bit × peso, p. ej. 0·8 + 1·4 + 0·2 + 1·1 = 5), después la salida F y al final el mintérmino de cada 1, que cae en su celda del mapa en ese mismo momento. Cada paso «Grupo» agrega la columna Grupo con el término en su color, y la «Expresión mínima» agrega la columna «F mínima» con la comprobación (✔). Las columnas que faltan ocupan su lugar sin verse, así el mapa no se mueve. Colores de la paleta común: binario en azul, pesos y decimal en morado, negados en rojo NOT. Solo retrasos de CSS, sin bibliotecas; «Reproducir» espera a que se arme la tabla (`KMAPA.pausa`). Pasar por una fila marca su celda y tocarla la selecciona. En celular la figura no cambia.

| Versión | Fecha | Cambios |
|---|---|---|
| 1.5.0 | 2027-01-01 | G91: patrón de dos columnas (mapa animado y tabla de verdad solo con las filas del paso, sincronizados); en celular una columna: mapa y luego su tabla en cada paso. |
| 1.4.0 | 2027-01-01 | G89: guardado por día en localStorage (registro por fecha, recarga con un toque, borrar día), la actividad guarda su mapa; auditoría de celular. |
| 1.3.0 | 2027-01-01 | G88: un solo ejemplo en primera vista con la estructura de la guía (6 pasos), mapa fijo a la izquierda y paso a paso a la derecha; se eliminó el ejemplo interactivo aparte; conceptos y reglas en pestañas tipo pill; fórmula final sin cortes en celular. |
| 1.2.0 | 2027-01-01 | G87: en computadora, el ejemplo interactivo arma la tabla de verdad por pasos junto al mapa (binario, ecuación por fila, F, mintérmino, grupos y comprobación). Celular sin cambios. |
| 1.1.0 | 2026-12-31 | G85: laboratorio igualado al original y ampliado (fórmula literal por literal sincronizada con el mapa, forma del grupo, origen de variables, columnas de negados y afirmados, controles junto al mapa en celular). |
| 1.0.0 | 2026-12-31 | G83: guía de 6 pasos, laboratorio animado, actividad con mapa propio e indiferentes (X). |

### 11.8 Pestañas tipo pill por aprendizaje en Cibernética I y II (G92)

**Versión 1.0.0 · 2 de enero de 2027.** Pedido de Nekiz (2 de enero de 2027): en la primera vista va el ejemplo, directo a la solución paso a paso con su animación, y en otra pestaña las reglas, «la parte textual», con los conceptos y descripciones. Lo arma `CIB.pills()` en `js/labs/motor-cib.js` al cargar la página, después de que los laboratorios se dibujaron; los estilos son `.pills-apr` y `.pill-apr` en `css/main.css` (mismos colores que las de Karnaugh). El HTML de las páginas y los generadores de `tools/cib/` no cambian.

- **Dónde:** en cada lección (`.leccion__body`) que tiene «Conceptos y descripciones formales». Hoy son 57 páginas y 68 aprendizajes de Cib I y Cib II. Cada aprendizaje de una misma página lleva sus propias pestañas.
- **Pestañas:** **Ejemplo** (abierta siempre al entrar): los bloques «Ejemplo interactivo…», con su formulario editable y su guardado de siempre. **Reglas:** el recuadro de definición, «Conceptos y descripciones formales» y los bloques sin controles (tablas, catálogos, jerarquías). **Explora:** simuladores, laboratorios y galerías que no son el ejemplo; solo aparece si hay. Si una lección no tiene «Ejemplo interactivo», sus bloques con controles toman el lugar del ejemplo.
- **Debajo de las pestañas**, siempre visibles: la actividad «Inténtalo tú mismo», los ejercicios y las fuentes.
- **Quedan fuera:** Cib I 2.11 Karnaugh (ya trae su guía y sus pestañas), Cib I 1.2 autoras y autores (fichas) y Cib I 2.1 sistemas de numeración (secuencia numerada 1 a 6 del laboratorio original), además de los anexos. Una página o lección se excluye con `data-sin-pills`.
- **Comportamiento:** al cambiar de pestaña se lanza `resize` para que figuras y 3D se reacomoden; un enlace o un `#` de la dirección que apunta a algo dentro de una pestaña cerrada la abre; flechas, Inicio y Fin mueven entre pestañas. En celular las pestañas van en una sola fila que se desliza de lado; al imprimir se muestran todas.

| Versión | Fecha | Cambios |
|---|---|---|
| 1.0.0 | 2027-01-02 | G92: pestañas Ejemplo, Reglas y Explora en 57 páginas de Cibernética; Karnaugh, autores y numeración quedan como estaban. |

## 12. Flujo de trabajo y checklist

1. Leer la temática en el JSON (`programa-2024-unificado.json`); el texto oficial manda.
2. Generar la página con la plantilla de 7 bloques y los datos por `jsrender`.
3. Verificar: texto literal intacto, claves internas no visibles, fórmulas en KaTeX, teclado y contraste.
4. Cambios en datos: solo contra PDF oficial; actualizar el JSON y recalcular numeraciones si cambia la estructura.

### Checklist (`checklist.json`)

Es el **único checklist** del repositorio (reemplaza a `CHECKLIST.md`, `checklist-aplicar.json`, `infografias/CHECKLIST.md` e `infografias/checklist.json`). Secciones:

- `estados`: vocabulario único para todo el archivo: `pendiente`, `en-progreso`, `hecho` (construido o verificado en local), `aplicado` (revisado por el autor y publicado), `revisar` (el registro no coincide con el repositorio) y `n/a`.
- `resumen`: conteos por sección y por asignatura, y la lista `por_revisar`. No se edita a mano: se recalcula con `python3 tools/checklist.py`, que además valida los estados.
- `reglas` y `procedimiento`: reglas de diseño y pasos para registrar un cambio.
- `tareas[]`: tareas generales del proyecto (`G01`…, grupo `construccion`) y de diseño (`D01`…, grupo `diseno`).
- `portal` y `asignaturas[]`: cada asignatura trae su `indice`, sus `tematicas[]` en orden de construcción, sus `anexos[]` y sus `recursos` (laboratorios, generador). Cada página tiene `estado`, el estado de sus 7 `bloques`, su `infografia` (estado, tarjetas y enlace), los números de `verificaciones` que la tocan y `cambios[]` con `fecha`, `descripcion` y `aplicado`.
- `infografias`: reglas generales de las infografías (estructura, nomenclatura, cómo pedirlas y regenerarlas).
- `verificaciones`: puntos de comprobación numerados con `regla`, `como`, `estado`, `resultado` y `correcciones`.
- `bitacora[]`: cambios generales por fecha.

**Cada cambio que se haga se anota ahí en el mismo momento** y después se corre `python3 tools/checklist.py`.

### Mantenimiento: generadores, huellas `?v=` y lo que no se publica (G26)

- **Generadores de Estadística desactualizados.** `tools/paginas_est.py`, `tools/paginas_est_nuevas.py` y `tools/paginas_est_datos.py` no conocen lo que se agregó a mano a las páginas después del 17 de diciembre: `css/ejercicios.css`, `js/labs/ejercicios.js`, los `*-ej.js` de 6 páginas de Estadística y los módulos de los anexos (`js/labs/est/axioma.js`, `js/labs/est/anexos.js`, `est1-anexo-02.js`, `est2-anexo-03.js`). **No se corren** sin integrar antes esos cambios en los `.py`: regenerar borraría esos módulos de las páginas. Lo mismo avisa el encabezado de cada uno de esos tres archivos.
- **Huellas `?v=` en todas las páginas.** Cada `<link>` y `<script>` local lleva `?v=` con los 8 primeros caracteres del md5 de su contenido, con los fines de línea normalizados a LF (la huella es la misma en Windows y en GitHub). Así un navegador no mezcla versiones después de publicar (GitHub Pages sirve con `max-age=600`). Después de cambiar cualquier `.css` o `.js`, o de correr un generador, se ejecuta `php tools/huellas.php`; `php tools/huellas.php --revisar` solo cuenta lo que cambiaría y sale con 1 si falta actualizar algo. Queda fuera a propósito el anexo de Swing (`materias/cib2/anexo-01-swing-en-tu-celular.html`), cuyo service worker trae primero la red. Sustituye a las huellas de fecha de Filosofía (`?v=20261224`).
- **Lo que no se publica.** `_config.yml` excluye `tools/`, `docs/` y `temporal/` de GitHub Pages (Jekyll), así no se publican los fragmentos de `tools/aula_est/` (sin `lang`, `title` ni `viewport` y con referencias rotas). Ninguna página enlaza a esas carpetas.

## 13. Ejecutar en local

Los JSON se cargan con `fetch`, así que no abre con doble clic: desde `proyecto-web/` ejecutar `python3 -m http.server 8000` y abrir `http://localhost:8000`. En GitHub Pages funciona tal cual.

**Carpeta `temporal/` (excluida en `.gitignore`):** pruebas, harness y archivos por borrar. Ahí están los harness que antes estaban sueltos en la raíz (`_haud.html`, `_hfig.html`, `_hfil.html`, `_hsw.html`, `_dbg12.html` y sus JSON) y `router404.php`, que emula GitHub Pages con la 404: `php -S 127.0.0.1:8765 -t . temporal/router404.php`. Los harness se abren en `/temporal/…`; los que leen listas de rutas relativas (como `_haud.html`) deben ajustarse a esa carpeta antes de volver a usarlos.
