# Checklist de paginas y modificaciones

Este documento registra cambios realizados, pendientes de revision y reglas generales de diseno para todas las paginas de `proyecto-web`.

## Convenciones

- `[x]` = modificada/revisada y aprobada.
- `[ ]` = pendiente de modificar o verificar.
- `[~]` = requiere seguimiento o prueba adicional.
- Toda modificacion debe indicar fecha, archivo, cambio realizado y validacion.
- No modificar mas de un comportamiento central sin documentarlo aqui.
- Mantener Bootstrap 5, `main.css`, encabezado global y pie global.
- Las cards de asignaturas e indices tematicos deben ocupar `100%` del ancho disponible.
- Los cambios visuales generales se implementan primero en `proyecto-web/css/main.css`.
- Las paginas individuales deben conservar etiquetas, enlaces, KaTeX, simuladores y contenido curricular.

## Diseno general

| Elemento | Regla vigente | Estado |
|---|---|---|
| Selector de asignaturas | Una card por fila, ancho completo | `[x]` |
| Cards de temas en los indices | Una card por fila, ancho completo | `[x]` |
| Coincidencias tematicas | Usar ancho completo disponible | `[x]` |
| Tematicas y aprendizajes | Agrupar en modal accesible con boton de apertura en lecciones e indices | `[x]` implementado mediante plantilla global |
| Contenedor general | Conservar `.container` y espaciado responsivo | `[x]` |
| Encabezado y pie | Reutilizar `header.js` y `footer.js` | `[ ]` |
| Responsividad | Verificar escritorio, tablet y movil | `[ ]` |
| Accesibilidad | Revisar foco, contraste y estructura semantica | `[ ]` |
| Navegacion | Revisar enlaces internos y consecutivos | `[ ]` |

## Registro de cambios

| Fecha | Archivo o alcance | Modificacion | Validacion |
|---|---|---|---|
| 2026-12-15 | `proyecto-web/index.html` | Las 8 cards principales cambian de `col-md-6` a `col-12` | Requiere revision visual |
| 2026-12-15 | `proyecto-web/css/main.css` | `.js-topic-item` y coincidencias tematicas ocupan `100%` | Requiere revision visual |
| 2026-12-15 | `proyecto-web/pages/matematicas-1/u1-01-significado-numeros-mcm-mcd.html` | Diagrama SVG interactivo y animado de conjuntos numéricos; laboratorio reemplaza el gráfico lineal genérico | Requiere revisión visual |
| 2026-12-15 | `proyecto-web/js/app.js` | Cambio global: botones con modal agrupan temáticas y aprendizajes en las 127 lecciones y las tarjetas de temas de los 8 índices de asignatura | Verificado en navegador en una lección de Matemáticas I, una de Estadística II y el índice de Matemáticas I; revisión visual de otras asignaturas pendiente |
| 2026-12-15 | `materias/mat1/*` | Matemáticas I completa: 1.1 ampliada (A4–A6 y ejercicios) y 1.3 a 4.6 con ejemplos interactivos guardados, exploraciones SVG y banco de ejercicios; motor `js/labs/motor-mat.js` y generador `tools/paginas_mat1.py` | Probado en navegador a 1280 y 390 px sin errores |
| 2026-12-15 | `materias/mat2/*` | Matemáticas II completa (34 temáticas): animaciones SVG, ejemplos interactivos paso a paso y banco de ejercicios; extensión `js/labs/motor-mat2.js` y generador `tools/paginas_mat2.py` | Probado en navegador a 1280 y 390 px sin errores |
| 2026-12-16 | `materias/mat3/*` | Matemáticas III completa (33 temáticas): animaciones SVG, ejemplos interactivos paso a paso, formularios modales y banco de ejercicios; extensión `js/labs/motor-mat3.js` y generador `tools/paginas_mat3.py` | Probado en navegador (Edge headless) sin errores de consola ni de KaTeX; capturas revisadas |
| 2026-12-16 | `js/labs/motor-mat.js`, `css/main.css`, 18 páginas de Mat I–III | Regla 9.1 aplicada: insignias de coeficientes a, b, c (y A, B, C de la recta) junto a su término, mismos colores en sustituciones, deslizadores y campos. Mat I 2.4, 2.6, 4.1–4.5; Mat II 1.3, 1.4, 2.3–2.6; Mat III 3.3–3.5, 4.6, 5.4 | Probado en navegador: 0 errores de consola y de KaTeX; insignias presentes en las 18 páginas |
| 2026-12-16 | `materias/mat4/*` | Matemáticas IV completa (29 temáticas): animaciones SVG, ejemplos interactivos paso a paso, formularios modales, insignias de coeficientes y parámetros (regla 9.1) y banco de ejercicios; extensión `js/labs/motor-mat4.js` y generador `tools/paginas_mat4.py` | Probado en navegador (Edge headless) sin errores de consola ni de KaTeX; prueba de estrés (deslizadores, ejemplos, animaciones y 25 ejercicios nuevos por tarjeta) en las 29 páginas; capturas revisadas |
| 2026-12-16 | `README.md`, `tools/paginas_est_nuevas.py`, `materias/est1/u1-01-nociones-basicas.html` | Se añade la regla 9.3 para iniciar actividades y ejercicios colapsados con leyendas estandarizadas; se aplica al cuestionario de 1.1 | Generación `n11` correcta; probado en navegador cerrado inicialmente, apertura y cierre correctos; `git diff --check` |
| 2026-12-16 | `tools/paginas_est_datos.py`, `materias/est1/u1-02-representacion-tabular.html` | El selector de la hoja de datos se mueve al panel de «Tabla de frecuencias para datos no agrupados» | Generación `e12` correcta; ubicación y carga de «Color» probadas en navegador; `git diff --check` |
| 2026-12-16 | `tools/aula_est/*amplitudes*`, `tools/paginas_est_datos.py`, `js/labs/est1-u1-t02.js`, `materias/est1/u1-02-representacion-tabular.html` | El selector pasa a la sección 3, que actualiza las secciones 4–6; la sección 2 queda independiente; un modal muestra las observaciones numéricas seleccionadas | Generación `e12`, `node --check` y `git diff --check`; navegador confirma independencia, modal con 47 valores y exclusión de «Color» |

## Checklist por pagina

La agrupacion de tematicas y aprendizajes se genera con las plantillas compartidas de `proyecto-web/js/app.js`; por ello aplica a las 127 lecciones y a los indices de las 8 asignaturas. Las casillas por pagina siguen disponibles para registrar revisiones particulares de contenido, enlaces y apariencia.

### Portal

| Pagina | Diseno de card | Contenido | Enlaces | Revision visual |
|---|---|---|---|---|
| [index.html](proyecto-web/index.html) | `[x]` | `[x]` | `[ ]` | `[ ]` |

### Matematicas I

Ruta: [materias/mat1](materias/mat1)

| Pagina | Estado general |
|---|---|
| [index.html](materias/mat1/index.html) | `[x]` cards completas |
| [1.1 u1-01-significado-de-los-numeros.html](materias/mat1/u1-01-significado-de-los-numeros.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.2 u1-02-representaciones-de-un-numero-racional-y-conversion.html](materias/mat1/u1-02-representaciones-de-un-numero-racional-y-conversion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.3 u1-03-relacion-de-orden.html](materias/mat1/u1-03-relacion-de-orden.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.4 u1-04-operaciones-de-suma-resta-multiplicacion-y-division.html](materias/mat1/u1-04-operaciones-de-suma-resta-multiplicacion-y-division.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.5 u1-05-operaciones-con-potencias-exponentes-positivos-negativos.html](materias/mat1/u1-05-operaciones-con-potencias-exponentes-positivos-negativos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.6 u1-06-significado-contextual-de-las-operaciones.html](materias/mat1/u1-06-significado-contextual-de-las-operaciones.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.7 u1-07-problemas-de-aplicacion.html](materias/mat1/u1-07-problemas-de-aplicacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.1 u2-01-variacion-entre-dos-magnitudes.html](materias/mat1/u2-01-variacion-entre-dos-magnitudes.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.2 u2-02-variables-independiente-y-dependiente.html](materias/mat1/u2-02-variables-independiente-y-dependiente.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.3 u2-03-razon-de-cambio.html](materias/mat1/u2-03-razon-de-cambio.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.4 u2-04-variacion-lineal-y-ax-b-variacion-directamente-proporcional.html](materias/mat1/u2-04-variacion-lineal-y-ax-b-variacion-directamente-proporcional.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.5 u2-05-variacion-directamente-proporcional.html](materias/mat1/u2-05-variacion-directamente-proporcional.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.6 u2-06-funcion-lineal.html](materias/mat1/u2-06-funcion-lineal.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.1 u3-01-lenguaje-algebraico.html](materias/mat1/u3-01-lenguaje-algebraico.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.2 u3-02-la-ecuacion-como-expresion-simbolica-de-un-estado.html](materias/mat1/u3-02-la-ecuacion-como-expresion-simbolica-de-un-estado.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.3 u3-03-resolucion-de-una-ecuacion-de-primer-grado-con-una-incognita.html](materias/mat1/u3-03-resolucion-de-una-ecuacion-de-primer-grado-con-una-incognita.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.4 u3-04-aplicacion-de-ecuaciones-de-primer-grado-en-la-resolucion.html](materias/mat1/u3-04-aplicacion-de-ecuaciones-de-primer-grado-en-la-resolucion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.1 u4-01-soluciones-de-una-ecuacion-lineal-con-dos-incognitas.html](materias/mat1/u4-01-soluciones-de-una-ecuacion-lineal-con-dos-incognitas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.2 u4-02-metodo-grafico.html](materias/mat1/u4-02-metodo-grafico.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.3 u4-03-sistemas-consistentes-e-inconsistentes.html](materias/mat1/u4-03-sistemas-consistentes-e-inconsistentes.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.4 u4-04-sistemas-equivalentes-de-ecuaciones-lineales.html](materias/mat1/u4-04-sistemas-equivalentes-de-ecuaciones-lineales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.5 u4-05-metodos-algebraicos-de-resolucion.html](materias/mat1/u4-05-metodos-algebraicos-de-resolucion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.6 u4-06-sistemas-de-ecuaciones-lineales-3-3.html](materias/mat1/u4-06-sistemas-de-ecuaciones-lineales-3-3.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |

Laboratorios: `js/labs/motor-mat.js` (compartido) + `js/labs/mat1-u{n}-t{nn}.js`. Generador: `tools/paginas_mat1.py`.

### Matematicas II

Ruta: [materias/mat2](materias/mat2)

| Pagina | Estado general |
|---|---|
| [index.html](materias/mat2/index.html) | `[x]` cards completas |
| [1.1 u1-01-problemas-que-dan-lugar-a-ecuaciones-cuadraticas.html](materias/mat2/u1-01-problemas-que-dan-lugar-a-ecuaciones-cuadraticas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.2 u1-02-resolucion-de-ecuaciones-cuadraticas-por-transposicion.html](materias/mat2/u1-02-resolucion-de-ecuaciones-cuadraticas-por-transposicion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.3 u1-03-metodos-algebraicos-para-resolver-ecuaciones-cuadraticas.html](materias/mat2/u1-03-metodos-algebraicos-para-resolver-ecuaciones-cuadraticas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.4 u1-04-discriminante-y-naturaleza-de-las-soluciones.html](materias/mat2/u1-04-discriminante-y-naturaleza-de-las-soluciones.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.1 u2-01-modelo-de-funcion-cuadratica.html](materias/mat2/u2-01-modelo-de-funcion-cuadratica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.2 u2-02-variacion-lineal-y-cuadratica.html](materias/mat2/u2-02-variacion-lineal-y-cuadratica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.3 u2-03-definicion-de-funcion-cuadratica-y-elementos-de-su-grafica.html](materias/mat2/u2-03-definicion-de-funcion-cuadratica-y-elementos-de-su-grafica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.4 u2-04-representacion-analitica-y-grafica-de-la-funcion-cuadratica.html](materias/mat2/u2-04-representacion-analitica-y-grafica-de-la-funcion-cuadratica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.5 u2-05-ceros-de-la-funcion-soluciones-reales-o-complejas.html](materias/mat2/u2-05-ceros-de-la-funcion-soluciones-reales-o-complejas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.6 u2-06-forma-estandar-de-la-funcion-cuadratica.html](materias/mat2/u2-06-forma-estandar-de-la-funcion-cuadratica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.7 u2-07-aplicacion-de-funciones-cuadraticas.html](materias/mat2/u2-07-aplicacion-de-funciones-cuadraticas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.1 u3-01-historia-de-la-geometria.html](materias/mat2/u3-01-historia-de-la-geometria.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.2 u3-02-elementos-basicos-de-geometria-plana.html](materias/mat2/u3-02-elementos-basicos-de-geometria-plana.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.3 u3-03-construcciones-con-regla-y-compas.html](materias/mat2/u3-03-construcciones-con-regla-y-compas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.4 u3-04-angulos-clasificacion.html](materias/mat2/u3-04-angulos-clasificacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.5 u3-05-angulos-entre-rectas-paralelas-cortadas-por-una-transversal.html](materias/mat2/u3-05-angulos-entre-rectas-paralelas-cortadas-por-una-transversal.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.6 u3-06-clasificacion-de-los-triangulos.html](materias/mat2/u3-06-clasificacion-de-los-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.7 u3-07-desigualdad-del-triangulo.html](materias/mat2/u3-07-desigualdad-del-triangulo.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.8 u3-08-propiedades-del-triangulo.html](materias/mat2/u3-08-propiedades-del-triangulo.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.9 u3-09-rectas-notables-del-triangulo.html](materias/mat2/u3-09-rectas-notables-del-triangulo.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.10 u3-10-poligonos.html](materias/mat2/u3-10-poligonos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.11 u3-11-circulo-y-circunferencia.html](materias/mat2/u3-11-circulo-y-circunferencia.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.1 u4-01-congruencia-de-triangulos.html](materias/mat2/u4-01-congruencia-de-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.2 u4-02-criterios-de-congruencia-de-triangulos.html](materias/mat2/u4-02-criterios-de-congruencia-de-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.3 u4-03-construcciones-geometricas-y-triangulo-isosceles.html](materias/mat2/u4-03-construcciones-geometricas-y-triangulo-isosceles.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.4 u4-04-problemas-que-involucran-congruencia-de-triangulos.html](materias/mat2/u4-04-problemas-que-involucran-congruencia-de-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.5 u4-05-semejanza.html](materias/mat2/u4-05-semejanza.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.6 u4-06-semejanza-de-triangulos.html](materias/mat2/u4-06-semejanza-de-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.7 u4-07-criterios-de-semejanza-de-triangulos.html](materias/mat2/u4-07-criterios-de-semejanza-de-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.8 u4-08-razon-entre-perimetros-y-entre-areas-de-triangulos.html](materias/mat2/u4-08-razon-entre-perimetros-y-entre-areas-de-triangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.9 u4-09-problemas-de-aplicacion-que-involucran-semejanza.html](materias/mat2/u4-09-problemas-de-aplicacion-que-involucran-semejanza.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.10 u4-10-teorema-de-tales.html](materias/mat2/u4-10-teorema-de-tales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.11 u4-11-teorema-de-pitagoras-y-su-reciproco.html](materias/mat2/u4-11-teorema-de-pitagoras-y-su-reciproco.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.12 u4-12-problemas-de-longitudes-y-areas-congruencia-semejanza-tales.html](materias/mat2/u4-12-problemas-de-longitudes-y-areas-congruencia-semejanza-tales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |

### Matematicas III

Ruta: [materias/mat3](materias/mat3)

| Pagina | Estado general |
|---|---|
| [index.html](materias/mat3/index.html) | `[x]` cards completas |
| [1.1 u1-01-bosquejo-historico-de-la-trigonometria.html](materias/mat3/u1-01-bosquejo-historico-de-la-trigonometria.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.2 u1-02-solucion-de-triangulos-rectangulos-especiales.html](materias/mat3/u1-02-solucion-de-triangulos-rectangulos-especiales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.3 u1-03-solucion-de-problemas-de-aplicacion.html](materias/mat3/u1-03-solucion-de-problemas-de-aplicacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.4 u1-04-identidades-trigonometricas-fundamentales.html](materias/mat3/u1-04-identidades-trigonometricas-fundamentales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.5 u1-05-resolucion-de-triangulos-oblicuangulos.html](materias/mat3/u1-05-resolucion-de-triangulos-oblicuangulos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.1 u2-01-representacion-de-puntos-en-el-plano-cartesiano.html](materias/mat3/u2-01-representacion-de-puntos-en-el-plano-cartesiano.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.2 u2-02-condiciones-necesarias-y-suficientes-para-determinar.html](materias/mat3/u2-02-condiciones-necesarias-y-suficientes-para-determinar.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.3 u2-03-distancia-entre-dos-puntos-longitud-de-un-segmento.html](materias/mat3/u2-03-distancia-entre-dos-puntos-longitud-de-un-segmento.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.4 u2-04-angulo-de-inclinacion-y-pendiente.html](materias/mat3/u2-04-angulo-de-inclinacion-y-pendiente.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.5 u2-05-condiciones-analiticas-necesarias-y-suficientes.html](materias/mat3/u2-05-condiciones-analiticas-necesarias-y-suficientes.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.6 u2-06-punto-que-divide-al-segmento-en-una-razon-dada.html](materias/mat3/u2-06-punto-que-divide-al-segmento-en-una-razon-dada.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.7 u2-07-lugares-geometricos-en-el-plano-cartesiano.html](materias/mat3/u2-07-lugares-geometricos-en-el-plano-cartesiano.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.1 u3-01-bosquejo-historico-del-estudio-de-las-secciones-conicas.html](materias/mat3/u3-01-bosquejo-historico-del-estudio-de-las-secciones-conicas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.2 u3-02-angulo-entre-dos-rectas-en-terminos-de-sus-pendientes.html](materias/mat3/u3-02-angulo-entre-dos-rectas-en-terminos-de-sus-pendientes.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.3 u3-03-condiciones-y-relaciones-de-paralelismo-y-perpendicularidad.html](materias/mat3/u3-03-condiciones-y-relaciones-de-paralelismo-y-perpendicularidad.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.4 u3-04-ecuacion-de-la-recta.html](materias/mat3/u3-04-ecuacion-de-la-recta.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.5 u3-05-distancia-de-una-recta-a-un-punto.html](materias/mat3/u3-05-distancia-de-una-recta-a-un-punto.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.1 u4-01-la-parabola-como-lugar-geometrico.html](materias/mat3/u4-01-la-parabola-como-lugar-geometrico.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.2 u4-02-ecuacion-ordinaria-de-la-parabola.html](materias/mat3/u4-02-ecuacion-ordinaria-de-la-parabola.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.3 u4-03-vertice-eje-de-simetria-foco-directriz-y-lado-recto.html](materias/mat3/u4-03-vertice-eje-de-simetria-foco-directriz-y-lado-recto.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.4 u4-04-representacion-algebraica-y-grafica-de-la-parabola.html](materias/mat3/u4-04-representacion-algebraica-y-grafica-de-la-parabola.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.5 u4-05-transformacion-de-la-ecuacion-general-a-la-ordinaria.html](materias/mat3/u4-05-transformacion-de-la-ecuacion-general-a-la-ordinaria.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.6 u4-06-sistemas-2-2-recta-parabola-y-parabola-parabola.html](materias/mat3/u4-06-sistemas-2-2-recta-parabola-y-parabola-parabola.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.7 u4-07-resolucion-de-problemas-en-diversos-contextos.html](materias/mat3/u4-07-resolucion-de-problemas-en-diversos-contextos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.1 u5-01-la-circunferencia-como-lugar-geometrico-y-su-ecuacion.html](materias/mat3/u5-01-la-circunferencia-como-lugar-geometrico-y-su-ecuacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.2 u5-02-ecuacion-general-de-la-circunferencia.html](materias/mat3/u5-02-ecuacion-general-de-la-circunferencia.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.3 u5-03-relacion-entre-ecuacion-ordinaria-y-ecuacion-general.html](materias/mat3/u5-03-relacion-entre-ecuacion-ordinaria-y-ecuacion-general.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.4 u5-04-problemas-de-aplicacion-de-la-circunferencia.html](materias/mat3/u5-04-problemas-de-aplicacion-de-la-circunferencia.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.5 u5-05-elementos-y-definicion-de-la-elipse.html](materias/mat3/u5-05-elementos-y-definicion-de-la-elipse.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.6 u5-06-ecuacion-ordinaria-de-la-elipse.html](materias/mat3/u5-06-ecuacion-ordinaria-de-la-elipse.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.7 u5-07-la-elipse-y-los-parametros-de-su-representacion-algebraica.html](materias/mat3/u5-07-la-elipse-y-los-parametros-de-su-representacion-algebraica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.8 u5-08-ecuacion-general-de-la-elipse.html](materias/mat3/u5-08-ecuacion-general-de-la-elipse.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [5.9 u5-09-problemas-de-aplicacion-de-la-elipse.html](materias/mat3/u5-09-problemas-de-aplicacion-de-la-elipse.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |

Laboratorios: `js/labs/motor-mat.js` + `js/labs/motor-mat2.js` + `js/labs/motor-mat3.js` (cónicas) + `js/labs/mat3-u{n}-t{nn}.js`. Generador: `tools/paginas_mat3.py`. Propuestas de diseño: `docs/diseno-interactivo-mat3.md`.

### Matematicas IV

Ruta: [materias/mat4](materias/mat4)

| Pagina | Estado general |
|---|---|
| [index.html](materias/mat4/index.html) | `[x]` cards completas |
| [1.1 u1-01-relacion-funcion-dominio-codominio-y-rango.html](materias/mat4/u1-01-relacion-funcion-dominio-codominio-y-rango.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.2 u1-02-funcion-polinomial-notacion-funcional-e-intervalos.html](materias/mat4/u1-02-funcion-polinomial-notacion-funcional-e-intervalos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.3 u1-03-division-sintetica-teorema-del-residuo-teorema-del-factor.html](materias/mat4/u1-03-division-sintetica-teorema-del-residuo-teorema-del-factor.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.4 u1-04-representacion-algebraica-y-grafica-de-una-funcion.html](materias/mat4/u1-04-representacion-algebraica-y-grafica-de-una-funcion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.5 u1-05-problemas-de-aplicacion.html](materias/mat4/u1-05-problemas-de-aplicacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.1 u2-01-funciones-racionales-forma-general.html](materias/mat4/u2-01-funciones-racionales-forma-general.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.2 u2-02-elementos-de-las-funciones-racionales.html](materias/mat4/u2-02-elementos-de-las-funciones-racionales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.3 u2-03-grafica-de-funciones-racionales.html](materias/mat4/u2-03-grafica-de-funciones-racionales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.4 u2-04-problemas-de-aplicacion.html](materias/mat4/u2-04-problemas-de-aplicacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.5 u2-05-funciones-con-radicales-forma-general.html](materias/mat4/u2-05-funciones-con-radicales-forma-general.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.6 u2-06-elementos-de-las-funciones-con-radicales.html](materias/mat4/u2-06-elementos-de-las-funciones-con-radicales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.7 u2-07-problemas-de-aplicacion.html](materias/mat4/u2-07-problemas-de-aplicacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.1 u3-01-situaciones-de-crecimiento-o-decaimiento-exponencial.html](materias/mat4/u3-01-situaciones-de-crecimiento-o-decaimiento-exponencial.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.2 u3-02-funciones-exponenciales-estudio-analitico-y-grafico.html](materias/mat4/u3-02-funciones-exponenciales-estudio-analitico-y-grafico.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.3 u3-03-dominio-rango-y-grafica-de-funciones-exponenciales.html](materias/mat4/u3-03-dominio-rango-y-grafica-de-funciones-exponenciales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.4 u3-04-funcion-exponencial-de-base.html](materias/mat4/u3-04-funcion-exponencial-de-base.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.5 u3-05-uso-de-funciones-exponenciales-para-modelar-y-resolver.html](materias/mat4/u3-05-uso-de-funciones-exponenciales-para-modelar-y-resolver.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.6 u3-06-logaritmo-base-b-de-un-numero.html](materias/mat4/u3-06-logaritmo-base-b-de-un-numero.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.7 u3-07-propiedades-basicas-de-los-logaritmos.html](materias/mat4/u3-07-propiedades-basicas-de-los-logaritmos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.8 u3-08-la-funcion-f-x-k-logb-x.html](materias/mat4/u3-08-la-funcion-f-x-k-logb-x.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.9 u3-09-el-logaritmo-como-funcion-inversa-de-la-exponencial.html](materias/mat4/u3-09-el-logaritmo-como-funcion-inversa-de-la-exponencial.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.10 u3-10-situaciones-de-variacion-de-tipo-logaritmico.html](materias/mat4/u3-10-situaciones-de-variacion-de-tipo-logaritmico.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.1 u4-01-situaciones-o-fenomenos-de-variacion-periodica.html](materias/mat4/u4-01-situaciones-o-fenomenos-de-variacion-periodica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.2 u4-02-circulo-unitario.html](materias/mat4/u4-02-circulo-unitario.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.3 u4-03-medidas-angulares-en-grados-y-radianes-conversiones.html](materias/mat4/u4-03-medidas-angulares-en-grados-y-radianes-conversiones.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.4 u4-04-razones-trigonometricas-para-cualquier-angulo.html](materias/mat4/u4-04-razones-trigonometricas-para-cualquier-angulo.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.5 u4-05-funciones-seno-y-coseno.html](materias/mat4/u4-05-funciones-seno-y-coseno.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.6 u4-06-funciones-a-sen-bx-c-d-y-a-cos-bx-c-d.html](materias/mat4/u4-06-funciones-a-sen-bx-c-d-y-a-cos-bx-c-d.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.7 u4-07-problemas-de-aplicacion.html](materias/mat4/u4-07-problemas-de-aplicacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |

Laboratorios: `js/labs/motor-mat.js` + `js/labs/motor-mat2.js` + `js/labs/motor-mat3.js` + `js/labs/motor-mat4.js` (polinomios, racionales, radicales, exponenciales, logaritmos y trigonometría) + `js/labs/mat4-u{n}-t{nn}.js`. Generador: `tools/paginas_mat4.py`. Propuestas de diseño: `docs/diseno-interactivo-mat4.md`.

### Estadistica y Probabilidad I

Ruta: [proyecto-web/pages/estadistica-1](proyecto-web/pages/estadistica-1)

| Pagina | Estado general |
|---|---|
| [index.html](proyecto-web/pages/estadistica-1/index.html) | `[x]` cards completas |
| [u1-01-nociones-basicas.html](proyecto-web/pages/estadistica-1/u1-01-nociones-basicas.html) | `[ ]` |
| [u1-02-representacion-tabular.html](proyecto-web/pages/estadistica-1/u1-02-representacion-tabular.html) | `[ ]` |
| [u1-03-representacion-grafica.html](proyecto-web/pages/estadistica-1/u1-03-representacion-grafica.html) | `[ ]` |
| [u1-04-medidas-estadisticas.html](proyecto-web/pages/estadistica-1/u1-04-medidas-estadisticas.html) | `[ ]` |
| [u2-01-correlacion-dos-variables.html](proyecto-web/pages/estadistica-1/u2-01-correlacion-dos-variables.html) | `[ ]` |
| [u2-02-relacion-variables-cualitativas.html](proyecto-web/pages/estadistica-1/u2-02-relacion-variables-cualitativas.html) | `[ ]` |
| [u2-03-relacion-variables-cuantitativas.html](proyecto-web/pages/estadistica-1/u2-03-relacion-variables-cuantitativas.html) | `[ ]` |
| [u3-01-probabilidad-objeto-estudio.html](proyecto-web/pages/estadistica-1/u3-01-probabilidad-objeto-estudio.html) | `[ ]` |
| [u3-02-enfoques-probabilidad.html](proyecto-web/pages/estadistica-1/u3-02-enfoques-probabilidad.html) | `[ ]` |
| [u3-03-calculo-eventos-simples-compuestos.html](proyecto-web/pages/estadistica-1/u3-03-calculo-eventos-simples-compuestos.html) | `[ ]` |
| [u3-04-probabilidad-condicional-independencia.html](proyecto-web/pages/estadistica-1/u3-04-probabilidad-condicional-independencia.html) | `[ ]` |

### Estadistica y Probabilidad II

Ruta: [proyecto-web/pages/estadistica-2](proyecto-web/pages/estadistica-2)

| Pagina | Estado general |
|---|---|
| [index.html](proyecto-web/pages/estadistica-2/index.html) | `[x]` cards completas |
| [u1-01-variables-aleatorias-discretas.html](proyecto-web/pages/estadistica-2/u1-01-variables-aleatorias-discretas.html) | `[ ]` |
| [u1-02-distribucion-binomial.html](proyecto-web/pages/estadistica-2/u1-02-distribucion-binomial.html) | `[ ]` |
| [u1-03-variables-aleatorias-continuas.html](proyecto-web/pages/estadistica-2/u1-03-variables-aleatorias-continuas.html) | `[ ]` |
| [u1-04-distribucion-normal.html](proyecto-web/pages/estadistica-2/u1-04-distribucion-normal.html) | `[ ]` |
| [u2-01-poblacion-y-muestra.html](proyecto-web/pages/estadistica-2/u2-01-poblacion-y-muestra.html) | `[ ]` |
| [u2-02-media-proporcion-muestrales-tlc.html](proyecto-web/pages/estadistica-2/u2-02-media-proporcion-muestrales-tlc.html) | `[ ]` |
| [u3-01-tipos-inferencias-estadisticas.html](proyecto-web/pages/estadistica-2/u3-01-tipos-inferencias-estadisticas.html) | `[ ]` |
| [u3-02-intervalos-confianza.html](proyecto-web/pages/estadistica-2/u3-02-intervalos-confianza.html) | `[ ]` |
| [u3-03-contraste-hipotesis.html](proyecto-web/pages/estadistica-2/u3-03-contraste-hipotesis.html) | `[ ]` |

### Cibernetica y Computacion I

Ruta: [materias/cib1](materias/cib1)

| Pagina | Estado general |
|---|---|
| [index.html](materias/cib1/index.html) | `[x]` cards completas + sección Anexos |
| [1.1 u1-01-cibernetica-concepto-antecedentes-y-transdisciplina.html](materias/cib1/u1-01-cibernetica-concepto-antecedentes-y-transdisciplina.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.2 u1-02-obra-de-autores-y-autoras-de-la-cibernetica.html](materias/cib1/u1-02-obra-de-autores-y-autoras-de-la-cibernetica.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.3 u1-03-sistemas-concepto-elementos-ambiente-y-clasificacion.html](materias/cib1/u1-03-sistemas-concepto-elementos-ambiente-y-clasificacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.4 u1-04-funcionamiento-y-control-de-un-sistema.html](materias/cib1/u1-04-funcionamiento-y-control-de-un-sistema.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.5 u1-05-sustentabilidad.html](materias/cib1/u1-05-sustentabilidad.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.6 u1-06-modelos-de-sistemas.html](materias/cib1/u1-06-modelos-de-sistemas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.7 u1-07-desarrollo-de-un-modelo-de-un-sistema.html](materias/cib1/u1-07-desarrollo-de-un-modelo-de-un-sistema.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.1 u2-01-sistemas-de-numeracion-y-conversiones.html](materias/cib1/u2-01-sistemas-de-numeracion-y-conversiones.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.2 u2-02-tipos-de-datos-primitivos.html](materias/cib1/u2-02-tipos-de-datos-primitivos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.3 u2-03-aritmetica-del-sistema-binario.html](materias/cib1/u2-03-aritmetica-del-sistema-binario.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.4 u2-04-operaciones-en-octal-y-hexadecimal.html](materias/cib1/u2-04-operaciones-en-octal-y-hexadecimal.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.5 u2-05-variable-booleana.html](materias/cib1/u2-05-variable-booleana.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.6 u2-06-operaciones-basicas-del-algebra-de-boole.html](materias/cib1/u2-06-operaciones-basicas-del-algebra-de-boole.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.7 u2-07-funcion-booleana-y-tablas-de-verdad.html](materias/cib1/u2-07-funcion-booleana-y-tablas-de-verdad.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.8 u2-08-modelo-de-caja-negra.html](materias/cib1/u2-08-modelo-de-caja-negra.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.9 u2-09-suma-de-productos-minterminos.html](materias/cib1/u2-09-suma-de-productos-minterminos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.10 u2-10-simplificacion-de-funciones-booleanas.html](materias/cib1/u2-10-simplificacion-de-funciones-booleanas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.11 u2-11-mapas-de-karnaugh.html](materias/cib1/u2-11-mapas-de-karnaugh.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.12 u2-12-implementacion-de-circuitos-digitales.html](materias/cib1/u2-12-implementacion-de-circuitos-digitales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.13 u2-13-construccion-o-simulacion-del-circuito-logico.html](materias/cib1/u2-13-construccion-o-simulacion-del-circuito-logico.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.14 u2-14-circuitos-complejos-a-partir-de-circuitos-simples.html](materias/cib1/u2-14-circuitos-complejos-a-partir-de-circuitos-simples.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.15 u2-15-expresiones-booleanas-y-proposiciones-logicas.html](materias/cib1/u2-15-expresiones-booleanas-y-proposiciones-logicas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.1 u3-01-el-problema-elementos-y-tipos.html](materias/cib1/u3-01-el-problema-elementos-y-tipos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.2 u3-02-etapas-de-la-metodologia-de-solucion-de-problemas.html](materias/cib1/u3-02-etapas-de-la-metodologia-de-solucion-de-problemas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.3 u3-03-algoritmo-diagrama-de-flujo-y-pseudocodigo-secuenciales.html](materias/cib1/u3-03-algoritmo-diagrama-de-flujo-y-pseudocodigo-secuenciales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.4 u3-04-expresiones-y-operadores-relacionales-y-logicos.html](materias/cib1/u3-04-expresiones-y-operadores-relacionales-y-logicos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.5 u3-05-algoritmos-para-problemas-condicionales.html](materias/cib1/u3-05-algoritmos-para-problemas-condicionales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.6 u3-06-estructuras-de-control-repetitivas-algoritmos-ciclicos.html](materias/cib1/u3-06-estructuras-de-control-repetitivas-algoritmos-ciclicos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.7 u3-07-lenguajes-de-programacion-y-lenguaje-java.html](materias/cib1/u3-07-lenguajes-de-programacion-y-lenguaje-java.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.8 u3-08-entorno-de-desarrollo-de-java.html](materias/cib1/u3-08-entorno-de-desarrollo-de-java.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.9 u3-09-expresiones-y-operadores-aritmeticos.html](materias/cib1/u3-09-expresiones-y-operadores-aritmeticos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.10 u3-10-entrada-de-datos-con-scanner.html](materias/cib1/u3-10-entrada-de-datos-con-scanner.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.11 u3-11-sentencias-condicionales-en-java.html](materias/cib1/u3-11-sentencias-condicionales-en-java.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.12 u3-12-estructuras-de-control-de-ciclo-en-java.html](materias/cib1/u3-12-estructuras-de-control-de-ciclo-en-java.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [A.1 anexo-01-circuitos-electricos.html](materias/cib1/anexo-01-circuitos-electricos.html) | `[x]` anexo complementario (no está en el programa; pendiente revisión del autor) |

Laboratorios: `js/labs/motor-mat.js` + `js/labs/motor-cib.js` (códigos COD, prueba de escritorio, flujo, circuitos, UML, secuencia, ventanas Swing simuladas) + `js/labs/java-eval.js` (U3) + `js/labs/cib1-anexo-circuitos.js` + `js/labs/cib1-u{n}.js`. Generador: `php tools/cib/generar.php cib1 [U]` con `tools/cib/cib1_u{n}.php` y `tools/cib/anexo_circuitos.php`. Propuestas de diseño: `docs/diseno-interactivo-cib1.md`.

### Cibernetica y Computacion II

Ruta: [materias/cib2](materias/cib2)

| Pagina | Estado general |
|---|---|
| [index.html](materias/cib2/index.html) | `[x]` cards completas |
| [1.1 u1-01-conceptos-basicos-de-la-programacion-orientada-a-objetos.html](materias/cib2/u1-01-conceptos-basicos-de-la-programacion-orientada-a-objetos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.2 u1-02-diagramas-de-clase-y-de-objetos-uml.html](materias/cib2/u1-02-diagramas-de-clase-y-de-objetos-uml.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.3 u1-03-codificacion-del-modelo-de-clase.html](materias/cib2/u1-03-codificacion-del-modelo-de-clase.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.4 u1-04-colaboracion-de-clases-e-instanciacion.html](materias/cib2/u1-04-colaboracion-de-clases-e-instanciacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [1.5 u1-05-metodos-de-clase-y-de-instancia.html](materias/cib2/u1-05-metodos-de-clase-y-de-instancia.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.1 u2-01-estructuras-condicionales.html](materias/cib2/u2-01-estructuras-condicionales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.2 u2-02-excepciones-try-y-catch.html](materias/cib2/u2-02-excepciones-try-y-catch.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.3 u2-03-estructuras-repetitivas-for-while-y-do-while.html](materias/cib2/u2-03-estructuras-repetitivas-for-while-y-do-while.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.4 u2-04-arreglos-unidimensionales.html](materias/cib2/u2-04-arreglos-unidimensionales.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.5 u2-05-estructura-repetitiva-for-each.html](materias/cib2/u2-05-estructura-repetitiva-for-each.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.6 u2-06-arreglos-bidimensionales-concepto-y-recorrido.html](materias/cib2/u2-06-arreglos-bidimensionales-concepto-y-recorrido.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.7 u2-07-arreglos-bidimensionales-implementacion.html](materias/cib2/u2-07-arreglos-bidimensionales-implementacion.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.8 u2-08-arraylist.html](materias/cib2/u2-08-arraylist.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [2.9 u2-09-integracion-de-los-aprendizajes-previos.html](materias/cib2/u2-09-integracion-de-los-aprendizajes-previos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.1 u3-01-herencia-y-jerarquia-de-objetos.html](materias/cib2/u3-01-herencia-y-jerarquia-de-objetos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.2 u3-02-concepto-de-polimorfismo.html](materias/cib2/u3-02-concepto-de-polimorfismo.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.3 u3-03-polimorfismo-sobreescritura-y-clases-abstractas.html](materias/cib2/u3-03-polimorfismo-sobreescritura-y-clases-abstractas.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.4 u3-04-interpretacion-y-modelado-de-una-jerarquia-de-objetos.html](materias/cib2/u3-04-interpretacion-y-modelado-de-una-jerarquia-de-objetos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [3.5 u3-05-proyecto-logica-y-presentacion-en-un-formulario-swing.html](materias/cib2/u3-05-proyecto-logica-y-presentacion-en-un-formulario-swing.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.1 u4-01-interfaces-de-usuario-consola-y-formularios.html](materias/cib2/u4-01-interfaces-de-usuario-consola-y-formularios.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.2 u4-02-mecanismos-de-interaccion-consola-y-formularios.html](materias/cib2/u4-02-mecanismos-de-interaccion-consola-y-formularios.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.3 u4-03-jerarquia-de-clases-de-swing.html](materias/cib2/u4-03-jerarquia-de-clases-de-swing.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.4 u4-04-contenedores-y-captura-de-texto-jlabel-jtextfield-jtextarea.html](materias/cib2/u4-04-contenedores-y-captura-de-texto-jlabel-jtextfield-jtextarea.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.5 u4-05-acciones-con-jbutton-y-eventos.html](materias/cib2/u4-05-acciones-con-jbutton-y-eventos.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.6 u4-06-seleccion-de-datos-jcheckbox-y-jradiobutton.html](materias/cib2/u4-06-seleccion-de-datos-jcheckbox-y-jradiobutton.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |
| [4.7 u4-07-menus-jmenubar-jmenu-y-jmenuitem.html](materias/cib2/u4-07-menus-jmenubar-jmenu-y-jmenuitem.html) | `[x]` 7 bloques construidos (pendiente revisión del autor) |

Laboratorios: `js/labs/motor-mat.js` + `js/labs/motor-cib.js` (códigos COD, prueba de escritorio, flujo, circuitos, UML, secuencia, ventanas Swing simuladas) + `js/labs/java-eval.js` (U2) + `js/labs/cib2-u{n}.js`. Generador: `php tools/cib/generar.php cib2 [U]` con `tools/cib/cib2_u{n}.php`. Propuestas de diseño: `docs/diseno-interactivo-cib2.md`.

## Procedimiento para cambios nuevos

1. Seleccionar la pagina o alcance.
2. Registrar el cambio previsto en este archivo.
3. Modificar el codigo con cambios minimos y consistentes.
4. Actualizar el estado de la pagina.
5. Verificar desktop y movil.
6. Ejecutar una revision de enlaces y consola del navegador.
7. Registrar la validacion en la tabla de cambios.

## Plantilla para modificaciones futuras

```markdown
| Fecha | Archivo | Modificacion | Validacion |
|---|---|---|---|
| YYYY-MM-DD | `ruta/archivo.html` | Descripcion breve | Aprobado / Pendiente |
```
