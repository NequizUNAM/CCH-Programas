# Simulaciones de matemáticas: cómo funcionan y cómo hacer las nuestras

Guía para diseñar laboratorios propios a partir de las 51 simulaciones HTML5 de «Matemáticas y estadística» de [PhET](https://phet.colorado.edu/es/simulations/filter?subjects=math-and-statistics&type=html), consultadas el 31 de diciembre de 2026.

**Qué contiene:** [reglas de uso](#1-qué-se-puede-replicar) · [patrón común](#2-patrón-común-de-una-simulación) · [resumen](#3-resumen) · [fichas](#4-fichas-de-las-51-simulaciones) · [arquitectura propia](#5-cómo-están-hechos-nuestros-juegos) · [receta para agregar uno](#6-receta-para-agregar-un-juego) · [pruebas](#7-lista-de-pruebas) · [siguientes](#8-siguientes-recomendados)

**De dónde sale cada dato**
- *Pantallas* y *Se manipula*: de los textos en español que carga cada simulación y de sus objetivos de aprendizaje publicados.
- *Cómo hacer la nuestra* y *Clase*: propuesta de este proyecto, no de PhET.
- No se jugaron completos todos los niveles. Antes de programar una propuesta, abre la simulación y confirma los detalles.

## 1. Qué se puede replicar

| Sí | No |
|---|---|
| La idea didáctica: mover algo y ver varias representaciones a la vez | Código fuente, imágenes, sonidos o íconos de PhET |
| La mecánica general: arrastrar, comparar, predecir, niveles | Sus textos, nombres comerciales o logotipo |
| Las matemáticas y las fórmulas | Dar a entender que PhET hizo o avala nuestra página |

- Las versiones actuales se publican con licencia [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/deed.es): piden atribución y uso no comercial. Las anteriores al 29 de marzo de 2026 usaban CC BY 4.0. PhET-iO tiene otra licencia.
- Si se **enlaza o incrusta** una simulación original, se cita: «Simulación de PhET Interactive Simulations, Universidad de Colorado Boulder, licencia CC BY-NC 4.0, https://phet.colorado.edu».
- Nuestros juegos citan a PhET como referencia didáctica y aclaran que son propios.

## 2. Patrón común de una simulación

1. **Explorar.** Sin calificación. Un control cambia y se actualizan dibujo, número y expresión.
2. **Laboratorio.** Todos los controles, para plantear preguntas propias.
3. **Juego.** Niveles, retos al azar, retroalimentación y posibilidad de reintentar.

Lo que hace que funcionen, y que conviene conservar:
- Una sola idea por pantalla y pocas palabras.
- El estado vive en **un solo lugar**; cada representación se dibuja a partir de él. Nunca se corrige un dibujo leyendo otro.
- Todo es posible de mover, incluso hacia un error; el error enseña.
- El mensaje dice **qué** está mal («sobra 1/12») y no solo «incorrecto».
- Botón para regresar al inicio siempre visible.

## 3. Resumen

De las 51: **19 cubiertas** con laboratorios propios, **26 propuestas** y **6 no prioritarias** para bachillerato.

| Simulación | Clase | Estado |
|---|---|---|
| **Fracciones y números** | | |
| [Fracciones: Intro](#fractions-intro) | Mat I 1.1, 1.2 | ✅ Cubierta |
| [Fracciones: números mixtos](#fractions-mixed-numbers) | Mat I 1.2 | ✅ Cubierta |
| [Construye una fracción](#build-a-fraction) | Mat I 1.4, 1.7 | ✅ Cubierta |
| [Igualdad de fracciones](#fractions-equality) | Mat I 1.2 | ✅ Cubierta |
| [Parejas de fracciones](#fraction-matcher) | Mat I 1.2; Mat II 1.3; Mat III 1.2; Mat IV 3.6, 4.3 | ✅ Cubierta |
| [Recta numérica: enteros](#number-line-integers) | Mat I 1.1, 1.3 | ✅ Cubierta |
| [Recta numérica: operaciones](#number-line-operations) | Mat I 1.4 | ✅ Cubierta |
| [Recta numérica: distancia](#number-line-distance) | Mat I 1.3; Mat III 2.3 | 🟡 Propuesta |
| [Comparar números](#number-compare) | — | ⚪ No prioritaria |
| [Jugar con números](#number-play) | — | ⚪ No prioritaria |
| [Parejas de números](#number-pairs) | — | ⚪ No prioritaria |
| [Haz un diez](#make-a-ten) | — | ⚪ No prioritaria |
| [Aritmética](#arithmetic) | Mat II 1.3 (repaso) | ⚪ No prioritaria |
| **Razones y proporciones** | | |
| [Proporciones](#proportion-playground) | Mat I 2.1, 2.5 | ✅ Cubierta |
| [Razón y proporción](#ratio-and-proportion) | Mat I 2.5 | 🟡 Propuesta |
| [Razones unitarias](#unit-rates) | Mat I 2.3, 2.5 | 🟡 Propuesta |
| **Álgebra y ecuaciones** | | |
| [Cambio de expresiones](#expression-exchange) | Mat I 3.1, 3.3 | ✅ Cubierta |
| [Explorador de igualdades: básico](#equality-explorer-basics) | Mat I 3.3 | ✅ Cubierta |
| [Explorador de igualdades](#equality-explorer) | Mat I 3.3, 4.5 | 🟡 Propuesta |
| [Explorador de igualdades: dos variables](#equality-explorer-two-variables) | Mat I 4.1, 4.5 | 🟡 Propuesta |
| [Modelo de áreas: introducción](#area-model-introduction) | Mat I 1.4 | ✅ Cubierta |
| [Modelo de áreas: multiplicación](#area-model-multiplication) | Mat I 1.4 | 🟡 Propuesta |
| [Modelo de áreas: decimales](#area-model-decimals) | Mat I 1.4 | 🟡 Propuesta |
| [Modelo de áreas: álgebra](#area-model-algebra) | Mat II 1.3 | ✅ Cubierta |
| **Funciones y gráficas** | | |
| [Generador de funciones](#function-builder) | Mat I 2.2, 2.6; Mat IV 1.1, 3.9 | ✅ Cubierta |
| [Generador de funciones: básico](#function-builder-basics) | Mat II 4.1, 4.5 | 🟡 Propuesta |
| [Graficando rectas](#graphing-lines) | Mat I 2.6, 4.1; Mat III 3.4 | ✅ Cubierta |
| [Pendiente e intersección](#graphing-slope-intercept) | Mat I 2.6; Mat III 2.4, 3.4 | ✅ Cubierta |
| [Graficando cuadráticas](#graphing-quadratics) | Mat II 2.3, 2.4, 2.6; Mat III 4.2, 4.3 | ✅ Cubierta |
| [Graficador de cálculo](#calculus-grapher) | Mat I 2.3; Mat IV 1.4 (extensión) | 🟡 Propuesta |
| [Ajustando la curva](#curve-fitting) | Mat I 2.4; Mat II 2.2; Estadística | 🟡 Propuesta |
| [Regresión de mínimos cuadrados](#least-squares-regression) | Estadística (correlación y regresión) | 🟡 Propuesta |
| **Geometría y vectores** | | |
| [Cuadrilátero](#quadrilateral) | Mat II 3.10 | ✅ Cubierta |
| [Constructor de áreas](#area-builder) | Mat II 3.10, 4.12 | ✅ Cubierta |
| [Suma de vectores](#vector-addition) | Mat III 2.3, 2.4 (extensión) | 🟡 Propuesta |
| [Suma de vectores: ecuaciones](#vector-addition-equations) | Mat III (extensión) | ⚪ No prioritaria |
| [Leyes de Kepler](#keplers-laws) | Mat III 5.5 a 5.9 | 🟡 Propuesta |
| **Trigonometría y ondas** | | |
| [Tour trigonométrico](#trig-tour) | Mat IV 4.2, 4.3, 4.4 | ✅ Cubierta |
| [Fourier: creando ondas](#fourier-making-waves) | Mat IV 4.5, 4.6 | 🟡 Propuesta |
| [Onda en una cuerda](#wave-on-a-string) | Mat IV 4.1, 4.7 | 🟡 Propuesta |
| [Laboratorio de péndulo](#pendulum-lab) | Mat IV 2.7, 4.7 | 🟡 Propuesta |
| [Masas y resortes](#masses-and-springs) | Mat IV 4.7 | 🟡 Propuesta |
| **Estadística y probabilidad** | | |
| [Media: repartir y equilibrar](#mean-share-and-balance) | Estadística (medidas de tendencia central) | 🟡 Propuesta |
| [Centro y variabilidad](#center-and-variability) | Estadística (centro y dispersión) | 🟡 Propuesta |
| [Laboratorio de datos de proyectiles](#projectile-data-lab) | Estadística (variabilidad y muestreo) | 🟡 Propuesta |
| [Distribuciones muestrales](#projectile-sampling-distributions) | Estadística (teorema del límite central) | 🟡 Propuesta |
| [Probabilidad Plinko](#plinko-probability) | Estadística (binomial y normal) | 🟡 Propuesta |
| **Física con uso matemático** | | |
| [Movimiento de proyectiles](#projectile-motion) | Mat II 2.1, 2.7; Mat III 4.7 | 🟡 Propuesta |
| [Acto de equilibrio](#balancing-act) | Mat I 3.4 | 🟡 Propuesta |
| [Ley de Ohm](#ohms-law) | Mat I 2.5; Mat IV 2.1, 2.4 | 🟡 Propuesta |
| [Resistencia en un alambre](#resistance-in-a-wire) | Mat IV 2.4 | 🟡 Propuesta |

«Cubierta» significa que ya hay una actividad propia para la idea principal, no una copia de todas sus pantallas.

## 4. Fichas de las 51 simulaciones

### Fracciones y números

<a id="fractions-intro"></a>
#### Fracciones: Intro · ✅ Cubierta

- **Original:** [fractions-intro](https://phet.colorado.edu/es/simulations/fractions-intro)
- **Pantallas:** Introducción · Juego · Laboratorio
- **Se manipula:** Numerador, denominador, figura (círculo, barra, rectángulo, recta numérica, entre otras) y número máximo de enteros. Las porciones se sacan de un recipiente.
- **Respuesta y retos:** La fracción y la figura cambian juntas. El juego tiene niveles.
- **Cómo hacer la nuestra:** `JUEGOS.taller`: conjunto de partes coloreadas `Set`, `d` y número de enteros. `figura()` dibuja círculo, barra o recta; cada parte es un botón SVG. «Partir en 2 o 3» multiplica `n` y `d` sin cambiar el área.
- **Clase:** Mat I 1.1, 1.2

<a id="fractions-mixed-numbers"></a>
#### Fracciones: números mixtos · ✅ Cubierta

- **Original:** [fractions-mixed-numbers](https://phet.colorado.edu/es/simulations/fractions-mixed-numbers)
- **Pantallas:** Introducción · Juego · Laboratorio
- **Se manipula:** Lo mismo que la anterior, con valores mayores que 1.
- **Respuesta y retos:** Muestra la fracción impropia y el número mixto.
- **Cómo hacer la nuestra:** `JUEGOS.construye`, nivel 3: hasta 3 enteros; se comparan `[a,b]` y `[n,d]` con `Q.eq`, sin decimales.
- **Clase:** Mat I 1.2

<a id="build-a-fraction"></a>
#### Construye una fracción · ✅ Cubierta

- **Original:** [build-a-fraction](https://phet.colorado.edu/es/simulations/build-a-fraction)
- **Pantallas:** Construye una fracción · Números mixtos · Laboratorio
- **Se manipula:** Piezas de fracción y tarjetas con números que se arrastran a un espacio.
- **Respuesta y retos:** Niveles con estrellas; hay varias soluciones válidas.
- **Cómo hacer la nuestra:** `JUEGOS.piezas`: fracciones unitarias 1/2 a 1/12; se genera primero una solución y su suma es la meta, así todo reto tiene respuesta. Pide un número exacto de piezas.
- **Clase:** Mat I 1.4, 1.7

<a id="fractions-equality"></a>
#### Igualdad de fracciones · ✅ Cubierta

- **Original:** [fractions-equality](https://phet.colorado.edu/es/simulations/fractions-equality)
- **Pantallas:** Laboratorio de Igualdades · Juego
- **Se manipula:** Número de partes de una segunda figura con el mismo valor.
- **Respuesta y retos:** Compara dos figuras y una recta numérica.
- **Cómo hacer la nuestra:** Botones de partir y simplificar en `JUEGOS.taller`; nivel 2 de `JUEGOS.construye` exige otro denominador.
- **Clase:** Mat I 1.2

<a id="fraction-matcher"></a>
#### Parejas de fracciones · ✅ Cubierta

- **Original:** [fraction-matcher](https://phet.colorado.edu/es/simulations/fraction-matcher)
- **Pantallas:** Fracciones · Números mixtos
- **Se manipula:** Tarjetas con figuras o números que se llevan a una balanza.
- **Respuesta y retos:** Niveles, puntos y tiempo opcional.
- **Cómo hacer la nuestra:** `JUEGOS.parejas` + `MAZOS`: cada pareja es `[clave, cartaA, cartaB, textoA, textoB]`. El mismo motor sirve para cinco temas con solo cambiar el mazo. Se quitó el tiempo para no presionar.
- **Clase:** Mat I 1.2; Mat II 1.3; Mat III 1.2; Mat IV 3.6, 4.3

<a id="number-line-integers"></a>
#### Recta numérica: enteros · ✅ Cubierta

- **Original:** [number-line-integers](https://phet.colorado.edu/es/simulations/number-line-integers)
- **Pantallas:** Explorar · Genérico
- **Se manipula:** Puntos sobre una recta; contextos de elevación, temperatura y cuenta de dinero.
- **Respuesta y retos:** Muestra opuesto y valor absoluto.
- **Cómo hacer la nuestra:** `JUEGOS.enteros` cubre la recta. Se puede añadir un selector de contexto que solo cambie etiquetas y unidades.
- **Clase:** Mat I 1.1, 1.3

<a id="number-line-operations"></a>
#### Recta numérica: operaciones · ✅ Cubierta

- **Original:** [number-line-operations](https://phet.colorado.edu/es/simulations/number-line-operations)
- **Pantallas:** Fichas · Valor Neto · Operaciones · Genérico
- **Se manipula:** Valor inicial y cantidades que se suman o restan (bienes y deudas).
- **Respuesta y retos:** La operación se dibuja como flecha sobre la recta.
- **Cómo hacer la nuestra:** `JUEGOS.enteros`: punto con `C.drag(…,{only:"x",snap:1})`; al acertar se dibujan los arcos, verde a la derecha y rojo a la izquierda.
- **Clase:** Mat I 1.4

<a id="number-line-distance"></a>
#### Recta numérica: distancia · 🟡 Propuesta

- **Original:** [number-line-distance](https://phet.colorado.edu/es/simulations/number-line-distance)
- **Pantallas:** Explora · Genérico
- **Se manipula:** Dos objetos sobre una recta.
- **Respuesta y retos:** Distingue distancia dirigida y valor absoluto.
- **Cómo hacer la nuestra:** Dos puntos `C.drag` y una etiqueta con `b − a` y `|b − a|`. Retos: «coloca B a distancia 7 de A, hacia la izquierda».
- **Clase:** Mat I 1.3; Mat III 2.3

<a id="number-compare"></a>
#### Comparar números · ⚪ No prioritaria

- **Original:** [number-compare](https://phet.colorado.edu/es/simulations/number-compare)
- **Pantallas:** Compara · Lab
- **Se manipula:** Dos cantidades pequeñas.
- **Respuesta y retos:** Cuál es mayor, con figuras y recta.
- **Cómo hacer la nuestra:** Nivel elemental.
- **Clase:** —

<a id="number-play"></a>
#### Jugar con números · ⚪ No prioritaria

- **Original:** [number-play](https://phet.colorado.edu/es/simulations/number-play)
- **Pantallas:** Diez · Veinte · Juego · Lab
- **Se manipula:** Cantidades de 1 a 20.
- **Respuesta y retos:** Representa el número con palabra, cifra y objetos.
- **Cómo hacer la nuestra:** Nivel elemental.
- **Clase:** —

<a id="number-pairs"></a>
#### Parejas de números · ⚪ No prioritaria

- **Original:** [number-pairs](https://phet.colorado.edu/es/simulations/number-pairs)
- **Pantallas:** Intro · Suma · Diez · Veinte · Juego
- **Se manipula:** Descomposición de un número en dos partes.
- **Respuesta y retos:** Barra, ecuación y cuentas sincronizadas.
- **Cómo hacer la nuestra:** Nivel elemental; la idea de «barra partida» sirve para plantear ecuaciones.
- **Clase:** —

<a id="make-a-ten"></a>
#### Haz un diez · ⚪ No prioritaria

- **Original:** [make-a-ten](https://phet.colorado.edu/es/simulations/make-a-ten)
- **Pantallas:** Sumar · Explorar · Modo Juego
- **Se manipula:** Piezas de unidades, decenas y centenas que se separan y juntan.
- **Respuesta y retos:** Niveles.
- **Cómo hacer la nuestra:** Nivel elemental.
- **Clase:** —

<a id="arithmetic"></a>
#### Aritmética · ⚪ No prioritaria

- **Original:** [arithmetic](https://phet.colorado.edu/es/simulations/arithmetic)
- **Pantallas:** Multiplicaciones · Factores · Divisiones
- **Se manipula:** Casillas de una tabla de multiplicar.
- **Respuesta y retos:** Niveles y revisión inmediata.
- **Cómo hacer la nuestra:** Nivel elemental. Útil solo como repaso de factores para factorizar.
- **Clase:** Mat II 1.3 (repaso)

### Razones y proporciones

<a id="proportion-playground"></a>
#### Proporciones · ✅ Cubierta

- **Original:** [proportion-playground](https://phet.colorado.edu/es/simulations/proportion-playground)
- **Pantallas:** Explorar · Predecir
- **Se manipula:** Cantidad de cada parte en varias escenas (collar, pintura, billar, manzanas).
- **Respuesta y retos:** Compara dos mezclas al mismo tiempo.
- **Cómo hacer la nuestra:** `JUEGOS.mezcla`: razón reducida `a:b` por un factor. El color se interpola con `b/(a+b)`, así razones iguales dan exactamente el mismo color.
- **Clase:** Mat I 2.1, 2.5

<a id="ratio-and-proportion"></a>
#### Razón y proporción · 🟡 Propuesta

- **Original:** [ratio-and-proportion](https://phet.colorado.edu/es/simulations/ratio-and-proportion)
- **Pantallas:** Descubrir · Crear
- **Se manipula:** Altura de dos manos; se puede bloquear la razón.
- **Respuesta y retos:** El fondo cambia al acercarse a la razón buscada. Rangos 10, 20 y 30.
- **Cómo hacer la nuestra:** Dos `C.drag` verticales; fondo con opacidad según `|y₁/y₂ − r|`. Retos con razón oculta.
- **Clase:** Mat I 2.5

<a id="unit-rates"></a>
#### Razones unitarias · 🟡 Propuesta

- **Original:** [unit-rates](https://phet.colorado.edu/es/simulations/unit-rates)
- **Pantallas:** De compras · Laboratorio de compras · Laboratorio de carreras
- **Se manipula:** Cantidad y costo de productos; tiempo y distancia de autos.
- **Respuesta y retos:** Doble recta numérica y preguntas.
- **Cómo hacer la nuestra:** Dos rectas `MX.recta` alineadas; al tocar una marca se escribe el valor de abajo. Un solo `k` por reto.
- **Clase:** Mat I 2.3, 2.5

### Álgebra y ecuaciones

<a id="expression-exchange"></a>
#### Cambio de expresiones · ✅ Cubierta

- **Original:** [expression-exchange](https://phet.colorado.edu/es/simulations/expression-exchange)
- **Pantallas:** Básico · Explorar · Negativos · Juego
- **Se manipula:** Monedas con valor o variable que se juntan.
- **Respuesta y retos:** Simplifica al unir términos semejantes; niveles.
- **Cómo hacer la nuestra:** `JUEGOS.terminos`: fichas `{c, t}`; se unen si `t` coincide. El generador evita que un coeficiente final sea 0.
- **Clase:** Mat I 3.1, 3.3

<a id="equality-explorer-basics"></a>
#### Explorador de igualdades: básico · ✅ Cubierta

- **Original:** [equality-explorer-basics](https://phet.colorado.edu/es/simulations/equality-explorer-basics)
- **Pantallas:** Básico · Laboratorio
- **Se manipula:** Objetos en los dos platos de una balanza.
- **Respuesta y retos:** La balanza se inclina.
- **Cómo hacer la nuestra:** Ya existe la balanza en Mat I 3.3; no duplicar.
- **Clase:** Mat I 3.3

<a id="equality-explorer"></a>
#### Explorador de igualdades · 🟡 Propuesta

- **Original:** [equality-explorer](https://phet.colorado.edu/es/simulations/equality-explorer)
- **Pantallas:** Básico · Números · Operaciones · ¡Resuélvelo! · Variables
- **Se manipula:** Objetos y operaciones aplicadas a ambos lados; se guardan «fotos».
- **Respuesta y retos:** ¡Resuélvelo! tiene niveles con ecuaciones para despejar.
- **Cómo hacer la nuestra:** Añadir a la balanza de Mat I 3.3 un modo de reto: estado `{a,b,c,d}` para `ax+b=cx+d`; cada botón aplica la misma operación a los dos lados y termina en `x = n`.
- **Clase:** Mat I 3.3, 4.5

<a id="equality-explorer-two-variables"></a>
#### Explorador de igualdades: dos variables · 🟡 Propuesta

- **Original:** [equality-explorer-two-variables](https://phet.colorado.edu/es/simulations/equality-explorer-two-variables)
- **Pantallas:** Una pantalla
- **Se manipula:** Objetos x, y y sus valores.
- **Respuesta y retos:** Guarda igualdades para comparar.
- **Cómo hacer la nuestra:** Balanza doble con la misma pareja `(x, y)`: solo queda equilibrada con la solución del sistema.
- **Clase:** Mat I 4.1, 4.5

<a id="area-model-introduction"></a>
#### Modelo de áreas: introducción · ✅ Cubierta

- **Original:** [area-model-introduction](https://phet.colorado.edu/es/simulations/area-model-introduction)
- **Pantallas:** Multiplicación · Partición
- **Se manipula:** Lados de un rectángulo y línea de corte.
- **Respuesta y retos:** Muestra factores, área total y productos parciales.
- **Cómo hacer la nuestra:** Ya existe el modelo de área en Mat I 1.4.
- **Clase:** Mat I 1.4

<a id="area-model-multiplication"></a>
#### Modelo de áreas: multiplicación · 🟡 Propuesta

- **Original:** [area-model-multiplication](https://phet.colorado.edu/es/simulations/area-model-multiplication)
- **Pantallas:** Explorar · Genérico · Juego
- **Se manipula:** Lados y varias particiones.
- **Respuesta y retos:** El juego pide productos parciales y área total.
- **Cómo hacer la nuestra:** Mismo dibujo que `JUEGOS.area`, con números en vez de x.
- **Clase:** Mat I 1.4

<a id="area-model-decimals"></a>
#### Modelo de áreas: decimales · 🟡 Propuesta

- **Original:** [area-model-decimals](https://phet.colorado.edu/es/simulations/area-model-decimals)
- **Pantallas:** Decimales
- **Se manipula:** Lados con decimales.
- **Respuesta y retos:** Productos parciales.
- **Cómo hacer la nuestra:** Rejilla de 10 × 10 donde cada cuadro vale 0.01.
- **Clase:** Mat I 1.4

<a id="area-model-algebra"></a>
#### Modelo de áreas: álgebra · ✅ Cubierta

- **Original:** [area-model-algebra](https://phet.colorado.edu/es/simulations/area-model-algebra)
- **Pantallas:** Explorar · Genérico · Variables · Juego
- **Se manipula:** Términos de cada lado, incluso negativos.
- **Respuesta y retos:** El juego deja huecos en lados o áreas.
- **Cómo hacer la nuestra:** `JUEGOS.area`: `(px+a)(qx+b)` en cuatro rectángulos; el nivel 3 da el trinomio y pide `m` y `n` (acepta los dos órdenes).
- **Clase:** Mat II 1.3

### Funciones y gráficas

<a id="function-builder"></a>
#### Generador de funciones · ✅ Cubierta

- **Original:** [function-builder](https://phet.colorado.edu/es/simulations/function-builder)
- **Pantallas:** Patrones · Números · Ecuación · Misterio
- **Se manipula:** Tarjetas de entrada y operaciones que se colocan en una máquina.
- **Respuesta y retos:** Tabla, gráfica y ecuación; Misterio oculta la operación.
- **Cómo hacer la nuestra:** `JUEGOS.maquina`: lista de operaciones evaluada con fracciones exactas `Q`. Se compara con seis entradas y no con el orden de las fichas, por eso acepta soluciones equivalentes. Variante `inversa`.
- **Clase:** Mat I 2.2, 2.6; Mat IV 1.1, 3.9

<a id="function-builder-basics"></a>
#### Generador de funciones: básico · 🟡 Propuesta

- **Original:** [function-builder-basics](https://phet.colorado.edu/es/simulations/function-builder-basics)
- **Pantallas:** Patrones · Misterio
- **Se manipula:** Figuras que entran a una máquina y se transforman.
- **Respuesta y retos:** Adivinar la transformación.
- **Cómo hacer la nuestra:** Misma máquina con operaciones geométricas (girar, reflejar, escalar) sobre un polígono.
- **Clase:** Mat II 4.1, 4.5

<a id="graphing-lines"></a>
#### Graficando rectas · ✅ Cubierta

- **Original:** [graphing-lines](https://phet.colorado.edu/es/simulations/graphing-lines)
- **Pantallas:** Pendiente · Pendiente-Intersección · Punto-Pendiente · Juego de Rectas
- **Se manipula:** Puntos, pendiente y ordenada.
- **Respuesta y retos:** El juego alterna: graficar la ecuación o escribirla; niveles.
- **Cómo hacer la nuestra:** `JUEGOS.traza`: dos `C.drag`; cada punto se comprueba por separado en la ecuación con fracciones exactas, y así el mensaje dice cuál falla.
- **Clase:** Mat I 2.6, 4.1; Mat III 3.4

<a id="graphing-slope-intercept"></a>
#### Pendiente e intersección · ✅ Cubierta

- **Original:** [graphing-slope-intercept](https://phet.colorado.edu/es/simulations/graphing-slope-intercept)
- **Pantallas:** Pendiente-Intersección · Juego de Rectas
- **Se manipula:** Pendiente y ordenada.
- **Respuesta y retos:** Mismo juego de la anterior, más corto.
- **Cómo hacer la nuestra:** `JUEGOS.curva` con `CURVAS.recta`.
- **Clase:** Mat I 2.6; Mat III 2.4, 3.4

<a id="graphing-quadratics"></a>
#### Graficando cuadráticas · ✅ Cubierta

- **Original:** [graphing-quadratics](https://phet.colorado.edu/es/simulations/graphing-quadratics)
- **Pantallas:** Explorar · Forma Estándar · Forma Vértice · Foco y Directriz
- **Se manipula:** Coeficientes a, b, c; vértice; foco.
- **Respuesta y retos:** Se guardan curvas para comparar.
- **Cómo hacer la nuestra:** `CURVAS.parabola` (vértice) y `CURVAS.parabola3` (foco y directriz).
- **Clase:** Mat II 2.3, 2.4, 2.6; Mat III 4.2, 4.3

<a id="calculus-grapher"></a>
#### Graficador de cálculo · 🟡 Propuesta

- **Original:** [calculus-grapher](https://phet.colorado.edu/es/simulations/calculus-grapher)
- **Pantallas:** Derivada · Integral · Avanzado · Lab
- **Se manipula:** Se deforma una curva a mano.
- **Respuesta y retos:** Dibuja al momento la derivada y la integral.
- **Cómo hacer la nuestra:** Arreglo de alturas `y[i]`; la derivada es `(y[i+1]−y[i−1])/2h`. Fuera del programa de Mat I a IV; puede servir para mostrar «razón de cambio».
- **Clase:** Mat I 2.3; Mat IV 1.4 (extensión)

<a id="curve-fitting"></a>
#### Ajustando la curva · 🟡 Propuesta

- **Original:** [curve-fitting](https://phet.colorado.edu/es/simulations/curve-fitting)
- **Pantallas:** Una pantalla
- **Se manipula:** Puntos con incertidumbre; grado lineal, cuadrático o cúbico.
- **Respuesta y retos:** Ajuste manual o mejor ajuste, residuales, desviación y r.
- **Cómo hacer la nuestra:** Mínimos cuadrados con ecuaciones normales; deslizadores para el ajuste manual.
- **Clase:** Mat I 2.4; Mat II 2.2; Estadística

<a id="least-squares-regression"></a>
#### Regresión de mínimos cuadrados · 🟡 Propuesta

- **Original:** [least-squares-regression](https://phet.colorado.edu/es/simulations/least-squares-regression)
- **Pantallas:** Una pantalla
- **Se manipula:** Puntos propios o datos reales; recta a mano.
- **Respuesta y retos:** Cuadrados de los residuales, su suma y r.
- **Cómo hacer la nuestra:** Un `C.drag` por punto; cuadrado SVG de lado `|yᵢ−ŷᵢ|`. Reto: lograr una suma a menos de 5 % de la mínima.
- **Clase:** Estadística (correlación y regresión)

### Geometría y vectores

<a id="quadrilateral"></a>
#### Cuadrilátero · ✅ Cubierta

- **Original:** [quadrilateral](https://phet.colorado.edu/es/simulations/quadrilateral)
- **Pantallas:** Una pantalla
- **Se manipula:** Vértices y lados que se arrastran.
- **Respuesta y retos:** Nombre de la figura, marcas de lados y ángulos, diagonales, cuadrícula.
- **Cómo hacer la nuestra:** `JUEGOS.cuadrilatero` + `JM.cuad(P)`: vértices enteros, así paralelismo y ángulo recto se comprueban con producto cruz y punto igual a 0, sin tolerancias.
- **Clase:** Mat II 3.10

<a id="area-builder"></a>
#### Constructor de áreas · ✅ Cubierta

- **Original:** [area-builder](https://phet.colorado.edu/es/simulations/area-builder)
- **Pantallas:** Explorar · Juego
- **Se manipula:** Cuadros que se arrastran a una cuadrícula.
- **Respuesta y retos:** Muestra área y perímetro; el juego pide construir o calcular.
- **Cómo hacer la nuestra:** `JUEGOS.cuadricula`: `Set` de casillas. El perímetro cuenta lados sin vecino; `unida()` comprueba que sea una sola pieza.
- **Clase:** Mat II 3.10, 4.12

<a id="vector-addition"></a>
#### Suma de vectores · 🟡 Propuesta

- **Original:** [vector-addition](https://phet.colorado.edu/es/simulations/vector-addition)
- **Pantallas:** Explorar 1D · Explorar 2D · Laboratorio · Ecuaciones
- **Se manipula:** Vectores que se arrastran desde la punta o el cuerpo.
- **Respuesta y retos:** Suma, componentes, ángulo y magnitud.
- **Cómo hacer la nuestra:** Vector `{x,y,dx,dy}` con dos `C.drag`. Sirve como apoyo de segmentos y ángulo de inclinación.
- **Clase:** Mat III 2.3, 2.4 (extensión)

<a id="vector-addition-equations"></a>
#### Suma de vectores: ecuaciones · ⚪ No prioritaria

- **Original:** [vector-addition-equations](https://phet.colorado.edu/es/simulations/vector-addition-equations)
- **Pantallas:** Ecuaciones
- **Se manipula:** Coeficientes de una ecuación de vectores.
- **Respuesta y retos:** Resultado gráfico y numérico.
- **Cómo hacer la nuestra:** Igual que la anterior, con deslizadores de coeficientes.
- **Clase:** Mat III (extensión)

<a id="keplers-laws"></a>
#### Leyes de Kepler · 🟡 Propuesta

- **Original:** [keplers-laws](https://phet.colorado.edu/es/simulations/keplers-laws)
- **Pantallas:** 1.ª Ley · 2.ª Ley · 3.ª Ley · Todas
- **Se manipula:** Posición y velocidad inicial de un planeta.
- **Respuesta y retos:** Excentricidad, focos, áreas barridas y periodo.
- **Cómo hacer la nuestra:** `CURVAS.elipse` cubre los semiejes. Falta una versión con cuerda: dos focos `F₁, F₂` y un punto que mantiene `d₁ + d₂ = 2a`.
- **Clase:** Mat III 5.5 a 5.9

### Trigonometría y ondas

<a id="trig-tour"></a>
#### Tour trigonométrico · ✅ Cubierta

- **Original:** [trig-tour](https://phet.colorado.edu/es/simulations/trig-tour)
- **Pantallas:** Una pantalla
- **Se manipula:** Punto sobre el círculo unitario.
- **Respuesta y retos:** Sincroniza ángulo, triángulo, valores y gráfica; grados o radianes.
- **Cómo hacer la nuestra:** `JUEGOS.circulo`: el ángulo se guarda en múltiplos de 15° y el punto se ajusta al círculo. Retos de radianes, signos, tangente y coterminales.
- **Clase:** Mat IV 4.2, 4.3, 4.4

<a id="fourier-making-waves"></a>
#### Fourier: creando ondas · 🟡 Propuesta

- **Original:** [fourier-making-waves](https://phet.colorado.edu/es/simulations/fourier-making-waves)
- **Pantallas:** Discreto · Juego de Ondas · Paquete de Ondas
- **Se manipula:** Amplitud de cada armónico.
- **Respuesta y retos:** La suma se dibuja; el juego pide igualar una onda.
- **Cómo hacer la nuestra:** `CURVAS.seno` cubre una onda. Extensión: sumar 2 o 3 senos con un deslizador cada uno.
- **Clase:** Mat IV 4.5, 4.6

<a id="wave-on-a-string"></a>
#### Onda en una cuerda · 🟡 Propuesta

- **Original:** [wave-on-a-string](https://phet.colorado.edu/es/simulations/wave-on-a-string)
- **Pantallas:** Una pantalla
- **Se manipula:** Amplitud, frecuencia, amortiguación, tensión y extremo.
- **Respuesta y retos:** Onda animada, con pausa y reglas.
- **Cómo hacer la nuestra:** Cadena de puntos con la ecuación de onda discreta en `canvas`. Contexto para fenómenos periódicos.
- **Clase:** Mat IV 4.1, 4.7

<a id="pendulum-lab"></a>
#### Laboratorio de péndulo · 🟡 Propuesta

- **Original:** [pendulum-lab](https://phet.colorado.edu/es/simulations/pendulum-lab)
- **Pantallas:** Introducción · Energía · Lab
- **Se manipula:** Longitud, masa, gravedad, fricción y ángulo.
- **Respuesta y retos:** Cronómetro, periodo y energía.
- **Cómo hacer la nuestra:** `T = 2π√(L/g)` para ángulos pequeños. Une función con radical y fenómeno periódico: medir T, graficar contra L.
- **Clase:** Mat IV 2.7, 4.7

<a id="masses-and-springs"></a>
#### Masas y resortes · 🟡 Propuesta

- **Original:** [masses-and-springs](https://phet.colorado.edu/es/simulations/masses-and-springs)
- **Pantallas:** Introducción · Vectores · Energía · Lab
- **Se manipula:** Masa, constante del resorte, amortiguación y gravedad.
- **Respuesta y retos:** Oscilación, periodo y vectores.
- **Cómo hacer la nuestra:** `y = A cos(ωt)`, `ω = √(k/m)`: el alumno ajusta A y B con `CURVAS.seno` a datos simulados.
- **Clase:** Mat IV 4.7

### Estadística y probabilidad

<a id="mean-share-and-balance"></a>
#### Media: repartir y equilibrar · 🟡 Propuesta

- **Original:** [mean-share-and-balance](https://phet.colorado.edu/es/simulations/mean-share-and-balance)
- **Pantallas:** Nivelar · Distribuir · Partes Iguales · Punto de Equilibrio
- **Se manipula:** Valores de cada vaso, plato o persona.
- **Respuesta y retos:** Predicción de la media antes de verla.
- **Cómo hacer la nuestra:** Barras con `C.drag` vertical y botón «Nivelar»; barra de equilibrio con apoyo en la media.
- **Clase:** Estadística (medidas de tendencia central)

<a id="center-and-variability"></a>
#### Centro y variabilidad · 🟡 Propuesta

- **Original:** [center-and-variability](https://phet.colorado.edu/es/simulations/center-and-variability)
- **Pantallas:** Mediana · Media y Mediana · Variabilidad
- **Se manipula:** Datos obtenidos al patear balones; se pueden mover.
- **Respuesta y retos:** Predictor de media y mediana, rango intercuartil y desviación media.
- **Cómo hacer la nuestra:** Gráfica de puntos con `C.drag`; al mover uno se recalculan mediana, media, cuartiles y desviación.
- **Clase:** Estadística (centro y dispersión)

<a id="projectile-data-lab"></a>
#### Laboratorio de datos de proyectiles · 🟡 Propuesta

- **Original:** [projectile-data-lab](https://phet.colorado.edu/es/simulations/projectile-data-lab)
- **Pantallas:** Variabilidad · Fuentes · Muestreo · Mediciones
- **Se manipula:** Ángulo, estabilidad del lanzador y tamaño de muestra.
- **Respuesta y retos:** Histograma en tiempo real e intervalo.
- **Cómo hacer la nuestra:** Alcance `v² sen(2θ)/g` con ruido normal en v y θ. Requiere decir en pantalla que los datos son simulados.
- **Clase:** Estadística (variabilidad y muestreo)

<a id="projectile-sampling-distributions"></a>
#### Distribuciones muestrales · 🟡 Propuesta

- **Original:** [projectile-sampling-distributions](https://phet.colorado.edu/es/simulations/projectile-sampling-distributions)
- **Pantallas:** Muestreo
- **Se manipula:** Tamaño de muestra n y lanzador misterioso.
- **Respuesta y retos:** Histograma de medias.
- **Cómo hacer la nuestra:** `JM` con población fija, botón «sacar 1, 10 o 100 muestras» e histograma de medias contra la curva normal.
- **Clase:** Estadística (teorema del límite central)

<a id="plinko-probability"></a>
#### Probabilidad Plinko · 🟡 Propuesta

- **Original:** [plinko-probability](https://phet.colorado.edu/es/simulations/plinko-probability)
- **Pantallas:** Intro · Lab
- **Se manipula:** Filas de clavos y probabilidad de ir a la derecha.
- **Respuesta y retos:** Compara histograma con la curva ideal; media y desviación.
- **Cómo hacer la nuestra:** Cada bola es una suma de `n` ensayos de Bernoulli; animar la ruta en SVG y comparar con la binomial exacta.
- **Clase:** Estadística (binomial y normal)

### Física con uso matemático

<a id="projectile-motion"></a>
#### Movimiento de proyectiles · 🟡 Propuesta

- **Original:** [projectile-motion](https://phet.colorado.edu/es/simulations/projectile-motion)
- **Pantallas:** Introducción · Vectores · Arrastre · Lab
- **Se manipula:** Altura, ángulo, rapidez y objeto.
- **Respuesta y retos:** Trayectoria, blanco y mediciones.
- **Cómo hacer la nuestra:** `y = h + x tan θ − g x²/(2v² cos² θ)`. Reto: dar en el blanco con una parábola. Buen problema de vértice y ceros.
- **Clase:** Mat II 2.1, 2.7; Mat III 4.7

<a id="balancing-act"></a>
#### Acto de equilibrio · 🟡 Propuesta

- **Original:** [balancing-act](https://phet.colorado.edu/es/simulations/balancing-act)
- **Pantallas:** Introducción · Laboratorio de equilibrio · Juego
- **Se manipula:** Masa y posición de objetos en una tabla.
- **Respuesta y retos:** ¿Cuál es la masa?, ¿qué pasará?, ¡equilíbrame!; niveles.
- **Cómo hacer la nuestra:** `m₁d₁ = m₂d₂`: ecuación de primer grado y proporción inversa. Tabla SVG que gira según la diferencia.
- **Clase:** Mat I 3.4

<a id="ohms-law"></a>
#### Ley de Ohm · 🟡 Propuesta

- **Original:** [ohms-law](https://phet.colorado.edu/es/simulations/ohms-law)
- **Pantallas:** Una pantalla
- **Se manipula:** Voltaje y resistencia.
- **Respuesta y retos:** El tamaño de las letras cambia con el valor.
- **Cómo hacer la nuestra:** `I = V/R`: directa en V e inversa en R. Dos deslizadores y dos gráficas.
- **Clase:** Mat I 2.5; Mat IV 2.1, 2.4

<a id="resistance-in-a-wire"></a>
#### Resistencia en un alambre · 🟡 Propuesta

- **Original:** [resistance-in-a-wire](https://phet.colorado.edu/es/simulations/resistance-in-a-wire)
- **Pantallas:** Una pantalla
- **Se manipula:** Resistividad, longitud y área.
- **Respuesta y retos:** Tamaño de letras y dibujo del alambre.
- **Cómo hacer la nuestra:** `R = ρL/A`: distinguir variación directa e inversa.
- **Clase:** Mat IV 2.4

## 5. Cómo están hechos nuestros juegos

| Archivo | Para qué |
|---|---|
| `js/labs/juegos-mat.js` | Biblioteca `window.JM`: 14 juegos y sus variantes |
| `css/juegos-mat.css` | Estilos; todo empieza con `.jm` |
| `js/labs/motor-mat.js` | Motor `window.MX`: fracciones exactas, plano, arrastre, deslizadores, fórmulas |
| `tools/paginas_juegos.py` | Genera las cuatro páginas y las registra en el catálogo |
| `materias/mat{1..4}/anexo-04-laboratorio-de-juegos.html` | Páginas generadas: no editar a mano |

Sin librerías nuevas: JavaScript, SVG y los CDN que el sitio ya usa (Bootstrap, Bootstrap Icons, KaTeX y JsRender).

**Colocar un juego en cualquier página**

```html
<link href="../../css/juegos-mat.css" rel="stylesheet">
<div class="jm" data-juego="curva" data-op="parabola"></div>
<script src="../../js/labs/motor-mat.js"></script>
<script src="../../js/labs/juegos-mat.js"></script>
```

| `data-juego` | `data-op` | Actividad |
|---|---|---|
| `taller` | | Exploración libre de fracciones |
| `construye` | | Colorear una fracción, una equivalente o un número mixto |
| `piezas` | | Sumar fracciones unitarias hasta la meta |
| `parejas` | `fracciones`, `cuadraticas`, `trig`, `logs`, `angulos` | Unir equivalentes; el nivel 3 es de memoria |
| `enteros` | | Sumas y restas en la recta |
| `mezcla` | | Proporciones con color |
| `terminos` | | Reducir términos semejantes |
| `maquina` | vacío o `inversa` | Descubrir o invertir una función |
| `traza` | | Trazar una recta con dos puntos |
| `curva` | `recta`, `parabola`, `parabola3`, `circulo`, `elipse`, `expo`, `seno` | Igualar una gráfica |
| `area` | | Multiplicar y factorizar con rectángulos |
| `cuadrilatero` | | Formar cuadriláteros |
| `cuadricula` | | Área y perímetro |
| `circulo` | | Ángulos en el círculo unitario |

**El marco común.** `marco(raiz, juego)` pone niveles, 5 retos por ronda, marcador, «Comprobar», «Siguiente», «Mostrar respuesta» y «Reiniciar». Cada juego solo define:

```js
JUEGOS.doble = (raiz) => marco(raiz, {
  niveles: ['Enteros', 'Decimales'],
  crear(nivel, area) {
    const n = nivel ? R.int(1, 99) / 10 : R.int(2, 20);
    area.append(h('<label>Resultado <input class="jm-campo" inputmode="decimal"></label>'));
    return {
      enun: `¿Cuál es el doble de ${M(X.fmt(n))}?`,
      revisa() {
        const v = Q.parse(area.querySelector('input').value);
        if (!v) return { falta: 1, msg: 'Escribe un número.' };          // no cuenta como intento
        return Q.eq(v, Q.parse(X.fmt(2 * n))) ? { ok: true, msg: '' } : { ok: false, msg: 'Multiplica por 2.' };
      },
      resp: pasos([M(`2 \\cdot ${X.fmt(n)} = ${X.fmt(2 * n)}`)])
    };
  }
});
```

**Tres formas de crecer sin programar un juego nuevo**
- *Otro mazo de parejas:* agrega una función a `MAZOS` que devuelva `[clave, cartaA, cartaB, textoA, textoB]` sin claves repetidas.
- *Otra curva:* agrega un objeto a `CURVAS` con vista `V`, parámetros `S`, `gen`, `dibuja`, `igual`, `tex`, `datos`, `txt` y `resp`.
- *Otro reto de cuadriláteros:* agrega `[enunciado, condición, ejemplo, pista]` a la lista del nivel.

## 6. Receta para agregar un juego

1. **Escribe la meta en una frase:** «el alumno podrá ___». Si salen dos, son dos juegos.
2. **Elige qué se mueve** y qué representaciones cambian con ello.
3. **Genera la solución primero y el enunciado después.** Así ningún reto queda sin respuesta.
4. **Compara con exactitud.** Usa `Q` para fracciones y enteros para coordenadas; evita comparar decimales.
5. **Acepta respuestas equivalentes.** Compara valores, no la forma en que se armaron.
6. **Tres niveles:** idea básica, dos ideas juntas y sin ayuda visual (o con una condición más).
7. **Escribe mensajes que orienten** y la solución por pasos.
8. **Regístralo** en `J` de `tools/paginas_juegos.py` y ejecuta:

```
python tools/paginas_juegos.py
php tools/huellas.php
```

Reglas del sitio que aplican: los ejercicios empiezan cerrados (§9.3), las fracciones van en vertical (§10.1), a, b y c conservan su color (§9.1) y los ejercicios no se guardan (§11.1).

## 7. Lista de pruebas

- [ ] Resolver por código al menos 100 retos por juego; todos deben aceptar su respuesta correcta.
- [ ] Una respuesta equivalente también se acepta y una incorrecta se rechaza.
- [ ] Sin errores en consola, sin `katex-error`, sin `NaN` ni `undefined`.
- [ ] A 390 px no hay desborde y los botones miden 44 px o más.
- [ ] Se puede jugar con teclado: Tab, Enter, Espacio y flechas.
- [ ] El color no es la única pista (hay texto, forma o posición).
- [ ] Con `prefers-reduced-motion` no hay animaciones necesarias para entender.

`raiz._reto` guarda el reto actual de cada juego y permite automatizar la primera prueba.

## 8. Siguientes recomendados

| Orden | Juego | Por qué |
|---|---|---|
| 1 | Balanza con retos (`equality-explorer`) | Despejar es la base de Mat I a IV; ya existe el dibujo en Mat I 3.3 |
| 2 | Proyectiles (`projectile-motion`) | Une vértice, ceros y un contexto real |
| 3 | Elipse con cuerda (`keplers-laws`) | Muestra la definición como lugar geométrico |
| 4 | Plinko y muestreo (`plinko-probability`, `projectile-sampling-distributions`) | Primer laboratorio de juegos de Estadística |
| 5 | Media y equilibrio (`mean-share-and-balance`) | Explica la media sin fórmula |

## Fuentes

- PhET Interactive Simulations, Universidad de Colorado Boulder. [Simulaciones de matemáticas y estadística](https://phet.colorado.edu/es/simulations/filter?subjects=math-and-statistics&type=html).
- PhET. [Licencias](https://phet.colorado.edu/es/licensing).
- Escuela Nacional Colegio de Ciencias y Humanidades, UNAM. *Programas de Estudio 2024, Área de Matemáticas, Matemáticas I a IV*.
