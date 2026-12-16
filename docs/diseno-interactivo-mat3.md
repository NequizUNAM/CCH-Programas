# Diseño interactivo · Matemáticas III (Programa 2024)

Propuesta de animaciones y diseños interactivos por temática. Cada propuesta parte de las **estrategias sugeridas del programa oficial** (carta descriptiva de Matemáticas III) y de recursos verificables; lo que el programa sugiere se marca con **(P)**. Implementación: `tools/paginas_mat3.py` + `js/labs/motor-mat3.js` + `js/labs/mat3-u{n}-t{nn}.js`.

Convenciones de todas las propuestas:

- **Animación** (A): se reproduce con un botón «⏵» y respeta `prefers-reduced-motion` (muestra el estado final).
- **Manipulable** (M): deslizadores, puntos arrastrables (ratón, táctil y flechas) o selectores; la figura y las fórmulas cambian al instante.
- **Ejemplo interactivo** (EJ): propuesta inicial + datos del alumnado + pasos con la regla a la izquierda; se guarda en `localStorage`.
- **Banco** (PR): ejercicios generados al azar, con resolución tras el ícono del ojo; no se guardan.
- **Formulario**: botón junto a «Carta descriptiva» con las fórmulas que usa la temática.
- Fracciones apiladas siempre, también en SVG (`MX.fracSvg`).

## Unidad 1. Elementos de trigonometría

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 1.1 Bosquejo histórico y razones | (M) Línea de tiempo navegable con teclado: Rhind, Eratóstenes, Hiparco, Ptolomeo, **Hipatia**, Aryabhata, al-Battani, al-Tusi, Regiomontano, Pitiscus, Euler, **Wang Zhenyi** (mujeres resaltadas) **(P)**. (M) Triángulo rectángulo con ángulo e hipotenusa movibles y tabla de las seis razones. (A) Tres triángulos semejantes que crecen con razones constantes **(P)**. (EJ) Seis razones + factor de escala. | MacTutor «The trigonometric functions»; OpenStax Precálculo 5.4 |
| 1.2 Triángulos especiales | (A) Equilátero de lado 2 cortado por su altura → 30°-60°-90°; cuadrado cortado por su diagonal → 45° **(P)**. (EJ) Resolver un triángulo especial con radicales exactos. (EJ) El mismo número en DEG, RAD y GRAD **(P)**. | OpenStax 5.1 y 5.4 |
| 1.3 Problemas de aplicación | (A) Línea de visión que se traza en elevación y en depresión. (M) Experimento de Eratóstenes (ángulo y distancia) **(P: perímetro de la Tierra)**. (EJ) Elevación, depresión, distancia inaccesible con dos observaciones, polígono regular, componentes de una fuerza **(P)**, sombra. | MacTutor Eratosthenes; APS News |
| 1.4 Identidades | (A) Círculo unitario que gira: barra sen² + cos² siempre llena. (EJ) Deducción de las 8 identidades del programa con comprobación numérica **(P)**. (EJ) Equivalencia de expresiones (un lado hasta el otro). | OpenStax 7.1 |
| 1.5 Oblicuángulos | (M) Ley de senos: triángulo con altura y circunferencia circunscrita (2R). (M) Ley de cosenos: barras a², b², −2ab cos C y c². (EJ) Resolución por casos LLL, LAL, ALA, AAL y LLA (ambiguo con 0, 1 o 2 soluciones); distancia a través de un río **(P)**. | OpenStax 8.1 y 8.2 |

## Unidad 2. Elementos básicos de geometría analítica

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 2.1 Puntos en el plano | (A) «Ir al punto»: recorrido horizontal (abscisa) y luego vertical (ordenada) con flechas de distancia dirigida y signo **(P)**. (M) Punto arrastrable con cuadrante y coordenadas. (M) Batalla naval: adivinar un punto oculto con pistas **(P)**. (EJ) Conjuntos de puntos: abscisa doble de la ordenada, ordenada cuadrado de la abscisa **(P)**. | LibreTexts (OpenStax Álgebra y Trigonometría 2.1) |
| 2.2 Determinar un segmento | (M) Dos modos: extremos arrastrables / extremo + longitud + ángulo con transportador animado; el punto inicial es el de menor ordenada **(P)**. (EJ) «Dicta tu segmento»: de los extremos a la descripción (punto inicial, longitud, ángulo). | Programa (temática literal) |
| 2.3 Distancia entre dos puntos | (A) Triángulo rectángulo que se forma con Δx y Δy; primero segmentos paralelos a los ejes **(P)**. (EJ) Distancia exacta (radical simplificado). (EJ) Perímetro y área de un triángulo con Herón **(P)**. | LibreTexts 2.1 |
| 2.4 Inclinación y pendiente | (M) Dos puntos arrastrables: ángulo α, tan α = m, «escalón» Δy/Δx. (EJ) Pendiente y ángulo de un segmento. (EJ) Rampas: pendiente en % frente a la norma 1:12 (ADA 2010, §405.2) **(P)**. | OpenStax 2.1; ADA Standards |
| 2.5 Condiciones analíticas | (A) Desde el punto inicial se gira el transportador hasta α y se mide la longitud: aparece el extremo con L cos α, L sen α. (EJ) Extremo final con (punto, L, α) o (punto, L, m). | Programa |
| 2.6 Punto que divide en una razón | (M) Deslizador de r: el punto recorre interiores, punto medio y exteriores **(P)**. (EJ) Punto dada la razón; extremo dado el punto y la razón; vértices de un triángulo con los puntos medios de sus lados **(P)**. | Programa; LibreTexts 11.2 |
| 2.7 Lugares geométricos | (A) Un punto se mueve cumpliendo la condición y deja rastro: y = 2x, mediatriz (distancias iguales a A y B), equidistantes del origen **(P)**. (EJ) Deducción algebraica de la mediatriz. | Programa |

## Unidad 3. La recta y su ecuación cartesiana

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 3.1 Historia de las cónicas y la recta | (M) Línea de tiempo: Menecmo, Apolonio, Hipatia, Kepler, Fermat, Descartes, Euler, Gauss **(P)**. (M) Cono doble cortado por un plano: según el ángulo del plano aparece circunferencia, elipse, parábola o hipérbola (e = cos φ / cos θ). (M) La recta como lugar geométrico: un punto P se mueve y la pendiente P₁P no cambia **(P)**. (M) Papel de m y b **(P)**. (EJ) Ecuación de la recta con dos condiciones (dos puntos, punto-pendiente, pendiente-ordenada, punto-ángulo). | MacTutor; PhET «Graphing Lines» |
| 3.2 Ángulo entre rectas | (M) Dos rectas con sus ángulos de inclinación α₁, α₂ y θ = α₂ − α₁, trasladando el origen al punto de corte **(P)**. (EJ) θ a partir de m₁ y m₂. | Programa |
| 3.3 Paralelas y perpendiculares | (A) Una recta gira 90°: m₁·m₂ = −1. (M) Recta dada y punto P: paralela y perpendicular por P. (EJ) Clasificar dos rectas; ecuación de la paralela, la perpendicular y la mediatriz **(P)**. | OpenStax 2.2 |
| 3.4 Formas de la ecuación | (M) Deslizadores A, B, C: las tres formas a la vez y las intersecciones a, b sobre la gráfica. (EJ) Transitar entre ordinaria, general y simétrica **(P)**. | OpenStax 2.1 |
| 3.5 Distancia punto-recta y problemas | (A) Desde P baja la perpendicular hasta la recta. (EJ) Distancia de un punto a una recta y entre paralelas **(P)**. (EJ) Rectas notables del triángulo (mediatrices, medianas, alturas) y sus puntos de corte **(P)**. (EJ) Modelo lineal con CO₂ de Mauna Loa (NOAA) y predicción **(P)**. | NOAA GML; OpenStax 2.3 |

## Unidad 4. La parábola y su ecuación cartesiana

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 4.1 Lugar geométrico | (A) Doblado de papel: cada pliegue lleva un punto de la directriz al foco y las rectas envuelven la parábola **(P)**. (M) Punto P sobre la curva con PF = Pd y su simétrico **(P)**. (EJ) ¿P pertenece? comparando PF y Pd. | Programa; OpenStax 10.3 |
| 4.2 Ecuación ordinaria | (A) Deducción animada desde PF = Pd. (EJ) Ecuación con vértice en el origen o fuera de él; pertenencia de puntos **(P)**. | OpenStax 10.3 |
| 4.3 Elementos | (M) h, k, p y orientación: vértice, foco, directriz, eje y lado recto con las ecuaciones ordinaria y general. (EJ) De dos datos (foco-vértice, vértice-directriz, foco-directriz, lado recto-vértice) a las ecuaciones **(P)**. | Programa |
| 4.4 Representación algebraica y gráfica | (M) Arrastrar V y F: la ecuación se actualiza (de la gráfica a la ecuación) **(P)**. (EJ) De la ecuación a la gráfica paso a paso. (PR) Leer la ecuación de una gráfica. | PhET «Graphing Quadratics» |
| 4.5 General → ordinaria | (A) Completar el cuadrado con piezas que se reacomodan. (EJ) Transformación con fracciones exactas y elementos **(P)**. | Programa |
| 4.6 Sistemas recta-parábola y parábola-parábola | (M) Recta que se desliza: 2, 1 (tangente) o 0 cortes según el discriminante. (EJ) Ambos sistemas con verificación **(P)**. | OpenStax Precálculo cap. 9 |
| 4.7 Problemas | (A) Rayos paralelos que se reflejan en el foco (antena, estufa solar) **(P)**. (EJ) Antena, arco o puente, reflector, tiro parabólico, estufa solar **(P)**. | Programa |

## Unidad 5. La circunferencia, la elipse y sus ecuaciones cartesianas

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 5.1 Circunferencia | (A) Compás que traza: todos los puntos a distancia r del centro. (M) Centro arrastrable y radio. (EJ) Ecuación ordinaria; ¿pertenece P? **(P)** | LibreTexts 11.2 |
| 5.2 Ecuación general | (A) Desarrollo de los binomios hacia x² + y² + Dx + Ey + F = 0. (EJ) Desde la ordinaria, desde centro y radio, desde la gráfica **(P)**. | Programa |
| 5.3 General → ordinaria | (M) D, E, F: circunferencia real, punto o sin gráfica según D² + E² − 4F. (EJ) Completar cuadrados y graficar **(P)**. | Programa |
| 5.4 Problemas | (A) Rueda de la fortuna con coordenadas de una canastilla **(P)**. (EJ) Tangente, tangente a una recta, por tres puntos, intersección con una recta **(P)**. (EJ) Llantas (205/55 R16), onda sísmica **(P)**. | Programa |
| 5.5 Elipse: elementos | (A) Método del jardinero: cuerda de longitud 2a alrededor de dos focos **(P)**. (M) a y b: elementos y simetrías. (EJ) Todos los elementos a partir de a y b (o a y c). | Programa; OpenStax 10.1 |
| 5.6 Ecuación ordinaria | (EJ) Ecuación con centro en el origen y fuera de él; pertenencia de puntos **(P)**. (M) h, k, a, b, orientación. | OpenStax 10.1 |
| 5.7 Parámetros y excentricidad | (M) e de 0 a 1: de circunferencia a elipse alargada; órbitas de Mercurio, Tierra y Marte (NASA) **(P)**. (EJ) Bosquejo con a, b, c y lado recto **(P)**. | NASA Planetary Fact Sheet |
| 5.8 Ecuación general | (EJ) Completar cuadrados para pasar a la ordinaria y graficar **(P)**. (M) Ambas formas a la vez. | Programa |
| 5.9 Problemas | (A) Galería de los susurros: un rayo que sale de un foco se refleja al otro **(P)**. (EJ) Órbita (perihelio y afelio), arco de túnel, reflector, galería **(P)**. | NASA; OpenStax 10.1 |
