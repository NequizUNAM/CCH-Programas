# Diseño interactivo · Cibernética y Computación I (Programa 2024)

Propuesta de animaciones y diseños interactivos por temática. Cada propuesta parte de las **estrategias sugeridas del programa oficial** (carta descriptiva de Cibernética y Computación I) y de recursos verificables, que se citan en la sección «Fuentes» de cada página. Lo que el programa sugiere se marca con **(P)**.

**Implementación:**

| Parte | Archivos |
|---|---|
| Generador | `tools/cib/generar.php` + `tools/cib/plantilla.php` + `tools/cib/cib1_u{n}.php` |
| Motores | `js/labs/motor-mat.js` (MX) + `js/labs/motor-cib.js` (CIB) |
| Laboratorios | `js/labs/cib1-u{n}.js` |
| Evaluador de expresiones Java (solo U3) | `js/labs/java-eval.js` (EVJ) |
| Anexo de circuitos | `tools/cib/anexo_circuitos.php` + `js/labs/cib1-anexo-circuitos.js` |
| Retos «Inténtalo tú mismo» | `tools/cib/retos.php` (preguntas y generadores por temática) + `CIB.reto` en `js/labs/motor-cib.js`; `generar.php` los inserta al final de la última lección de las temáticas que no tenían actividad. Los ejercicios generados se resuelven con código y cambian con «Otro». |

**Uso:** `php tools/cib/generar.php cib1 [U]` regenera las páginas de la unidad.

## Convenciones de todas las propuestas

- **Animación (A):** se reproduce con un botón y respeta `prefers-reduced-motion`; en ese caso muestra el estado final.
- **Manipulable (M):** interruptores, focos, selectores o celdas que se tocan; la figura cambia al instante.
- **Ejemplo interactivo (EJ):** propuesta inicial más los datos del alumnado, y pasos Anterior / Siguiente / Reproducir. Se guarda en `localStorage` (`nequiz:ej:{id}`).
- **Prueba de escritorio:** variante del EJ para programas. Resalta la línea del código que se ejecuta y muestra la tabla de variables y la consola.
- **Banco (PR):** ejercicios generados al azar; la resolución se ve con el ícono del ojo. No se guardan.
- **Código:** cada programa es una tarjeta `COD-U{u}-{nn}`, con índice al inicio de la página.
  - El tema oscuro o claro se cambia con clases.
  - En la U3, la salida esperada en consola se verificó paso a paso (JLS y API).

## Patrón: paso a paso en dos columnas (versión 1.0 · 1 de enero de 2027)

Pedido de Nekiz (G91). Se aplicó primero en **2.11 Mapas de Karnaugh** (`js/labs/cib1-karnaugh.js`, `css/cib-karnaugh.css`); se adaptará a otras materias y unidades **solo donde aplique** (un tema con una figura que se anima y una tabla que la explica).

| Vista | Disposición |
|---|---|
| Computadora (≥ 992 px) | Siempre dos columnas. **Izquierda:** la figura animada (el mapa), fija al desplazarse. **Derecha:** la tabla de verdad **solo con los elementos del paso**, en asíncrono, y debajo un texto corto. |
| Celular (< 992 px) | Una sola columna por paso: primero la figura, debajo su tabla. Al avanzar se repite: figura y tabla del siguiente conjunto. Así cada paso cabe en una sola vista. |

Reglas:

1. **Una tabla por paso, solo con sus filas.** En Karnaugh: ¿Qué es? → filas con F = 1 (y X); Tablero → todas con su binario; Colocar 1s → la tabla completa que se arma (binario, ecuación bit × peso, F, mintérmino); Agrupar → solo las filas del grupo, con su color; Ecuación → las filas del grupo con lo que cambia y lo que se queda; Resultado → la tabla completa con la columna de comprobación.
2. **Mismo reloj.** Cada fila entra (retraso de CSS `--d`) al mismo tiempo que su celda se ilumina en la figura; «Reproducir» espera lo que tarda la animación del paso.
3. **La tabla va primero** en la columna derecha (o debajo de la figura en celular); el texto, después y en una o dos frases.
4. **Colores de la paleta común:** binario en azul (`--nb2t`), pesos y decimal en morado (`--nb10t`), negación en rojo NOT (`--op-not`), cada grupo con su color.
5. **Ligero:** 2D con CSS, sin bibliotecas nuevas; en celular la tabla es compacta (sin columnas de ecuación ni mintérmino) para caber en 360 px; con movimiento reducido se muestra el estado final.
6. **Pasos arriba, conceptos después:** los pasos van en primera vista; definiciones, reglas y recomendaciones en pestañas tipo pill, cada una con su fuente.

| Versión | Fecha | Cambios |
|---|---|---|
| 1.0 | 2027-01-01 | Patrón creado en Karnaugh (G91). |

## Unidad 1. La cibernética

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 1.1 Concepto, antecedentes y transdisciplina | (M) Línea de tiempo interactiva de antecedentes (c. 270 a. C.–1948): 4 épocas de color, ilustración SVG animada por hito, teclado, botones, Recorrer y barra; tabla plegada como alternativa. (EJ) Analiza un caso con la mirada cibernética: sistema, información, control y retroalimentación. (M) Aplicaciones y las disciplinas que las estudian **(P)**. | Wiener (1948); Rosenblueth, Wiener y Bigelow (1943) |
| 1.2 Obra de autores y autoras | (M) Línea de tiempo navegable. (M) «Conceptos y descripciones formales» unificada con la red de relaciones (una sola sección, punto 64): al tocar una persona se muestra su concepto clave con descripción formal; SVG con 7 personas y 6 relaciones documentadas (trabajo conjunto, cita o trabajos paralelos), operable con teclado y con botones de persona y de relación de 44 px (alternativa táctil en móvil); panel con cuándo, qué hizo cada quien, influencia y fuentes. (EJ) Ficha de una persona, con panel visual final por persona (puntos 65–68, js/labs/cib1-precursores.js): Babbage (tarjeta perforada y lector de agujas), Lovelace (primeras operaciones de la Nota G), Turing (máquina de Turing, Bombe con crib sobre Enigma I sin clavijero, cifrado César/Vigenère/transposición/RSA mínimo, esteganografía LSB), Shannon (ratón Teseo 5 × 5 con memoria de relevadores; relevadores y Boole), Rosenblueth (conducta con propósito y oscilación), Wiener (por qué «padre de la cibernética», timonel con retroalimentación, predictor antiaéreo), Bartik (cuarto de la ENIAC: diseño, construcción, programación y ejecución), Booth (ensamblado a mano y ejecución); pestaña Historia y guerra con fuentes. Babbage se añadió a la red, la línea de tiempo y el selector. (M) Conexiones entre las obras **(P)**. | MacTutor; Wiener (1948); Shannon (1948); Turing (1950); Hodges (1992) |
| 1.3 Sistemas | (EJ) Identifica entradas, proceso, salidas, ambiente y frontera. (M) Clasificación de sistemas (abierto/cerrado, natural/artificial…) **(P)**. | Bertalanffy (1968) |
| 1.4 Funcionamiento y control | (A) Diagrama de bloques animado de lazo abierto y lazo cerrado. (M) Máquinas cotidianas: expendedora con y sin sensor de caída; instalación de casa a 127 V con interruptor de 15 A, apagador y fotocelda. (EJ) Calefactor de una habitación con retroalimentación; «La habitación paso a paso» (punto 69): dos cuartos animados sincronizados con la gráfica negativa. | Åström y Murray; Ogata (2010) |
| 1.5 Sustentabilidad | (A) Diagrama de ciclos causales (CLD) paso a paso: un ciclo de refuerzo y dos de balance, con signos, retrasos y regla de paridad. (EJ) ¿Qué dimensión atiende una práctica?, con escena animada por práctica (punto 70) que resalta entrada, proceso, salida, ciclo y cada dimensión según el paso **(P)** | Informe Brundtland; ODS; Meadows (2008) |
| 1.6 Modelos de sistemas | (M) Seis tarjetas con SVG animado por tipo de modelo (natural, artificial, analógico, digital, matemático y conceptual). (EJ) Cuatro modelos del mismo tanque (verbal, gráfico, matemático y de simulación). (M) ¿Qué tipo de modelo es? | Rosenblueth y Wiener (1945) |
| 1.7 Desarrollo de un modelo | (M) Simulador del tinaco con flotador, consumo, vaciado y falla del flotador. (EJ) Modelo del tinaco con su regla de control. (M) Arma tu propio modelo **(P)**. | Rosenblueth y Wiener (1945); Åström y Murray |

## Unidad 2. Representación de información en sistema binario y álgebra de Boole

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 2.1 Numeración y conversiones | (EJ) Convertidor con divisiones sucesivas y tabla de pesos. (M) Focos (bits) que se encienden y apagan **(P)**. | All About Circuits, vol. IV, cap. 1 |
| 2.2 Tipos de datos primitivos | (EJ) Un entero en n bits, con complemento a dos y desbordamiento. (M) Palabra → código Unicode → binario. | JLS §4.2; IEEE 754; Unicode |
| 2.3 Aritmética binaria | (EJ) Suma, resta, multiplicación y división en columna, con acarreos y préstamos. | All About Circuits, cap. 2 |
| 2.4 Octal y hexadecimal | (A) Reloj contador de una base. (EJ) Suma y resta en octal o hexadecimal. | All About Circuits, caps. 1 y 2 |
| 2.5 Variable booleana | (M) Una variable con seis representaciones (interruptor, foco, nivel TTL…). (EJ) De una situación a variables booleanas **(P)**. | Boole (1854); Shannon (1938); hoja de datos SN74LS08 |
| 2.6 Operaciones de Boole | (M) Interruptores en serie (AND) y en paralelo (OR). (EJ) Demuestra una ley con la tabla de verdad. | All About Circuits, caps. 3 y 7 |
| 2.7 Función y tabla de verdad | (EJ) De la expresión a la tabla y al circuito. | All About Circuits, cap. 7 |
| 2.8 Caja negra | (M) Datasheets: compuertas 7400, 7402, 7404, 7408, 7432 y 7486 con distribución de terminales e interruptores. (M) La caja negra misteriosa: deducir la función probando entradas **(P)**. (EJ) Del problema a la función. | All About Circuits, cap. 7 |
| 2.9 Suma de productos | (EJ) De la tabla de verdad a los mintérminos. | All About Circuits, cap. 7 |
| 2.10 Simplificación | (EJ) Simplificación paso a paso con la ley aplicada. (M) Comprobador de equivalencia. | All About Circuits, cap. 7 |
| 2.11 Mapas de Karnaugh | (EJ) Guía paso a paso en dos columnas (mapa animado y tabla de verdad del paso; ver «Patrón: paso a paso en dos columnas»), con guardado por día. (M) Celdas 0 → 1 → X con agrupación automática. | Karnaugh (1953); All About Circuits, cap. 8 |
| 2.12 Implementación | (EJ) De la expresión a la lista de material: circuitos 74LS08, 74LS32 y 74LS04. | Hojas de datos de TI |
| 2.13 Construcción o simulación | (M) Simulador de semisumador, sumador completo y restadores. (EJ) Guía de armado en la protoboard **(P)**. | All About Circuits, cap. 9; Tinkercad |
| 2.14 Circuitos complejos | (EJ) Sumador y restador de 4 bits con acarreo en cascada. | All About Circuits, cap. 9; hoja de datos SN74LS283 |
| 2.15 Expresiones y proposiciones | (EJ) Evalúa una proposición compuesta con su tabla y su equivalente en Java. | Boole (1854); PSeInt; Oracle Java Tutorials |

## Unidad 3. Metodología de solución de problemas e introducción a la programación en Java

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 3.1 El problema | (EJ) La computadora como sistema EPS: arquitectura de von Neumann animada con tres programas. (EJ) Del estado inicial a la meta: datos, incógnita, condición y camino (A1). (EJ) Clasifica un problema: determinístico o probabilístico; secuencial, condicional o cíclico (A3). (A) Diagrama entrada–proceso–salida. (M) ¿Determinista o aleatorio? **(P)** | Pólya (1945); Knuth, TAOCP §1.1 |
| 3.2 Etapas de la metodología | (A) Etapas en orden, con su diagrama de flujo. (M) Ordena las etapas **(P)**. | Pólya (1945); Sommerville |
| 3.3 Algoritmos secuenciales | (EJ) Un problema en tres representaciones: algoritmo, propiedades de Knuth, diagrama de flujo, pseudocódigo y prueba (A5). (EJ) Prueba de escritorio del área del triángulo con el diagrama de flujo resaltado. (M) Símbolos de la norma ISO 5807. | ISO 5807:1985; PSeInt |
| 3.4 Operadores relacionales y lógicos | (EJ) Evaluador de expresiones: árbol, reducción paso a paso y cortocircuito. Banco de retos de condiciones. | JLS §15; Oracle Java Tutorials |
| 3.5 Algoritmos condicionales | (EJ) IMC con decisiones anidadas y diagrama de flujo. (M) Minidiagramas Si, Si-Sino y Según (Hoy No Circula) **(P)**. | OMS (IMC); Sedema |
| 3.6 Estructuras repetitivas | (EJ) Promedio con Mientras: contador, acumulador y bandera. Para y Repetir con su traza. | PSeInt; Knuth |
| 3.7 Lenguajes y Java | (M) Línea del tiempo de 10 lenguajes con consola simulada (Hola mundo, comandos y salida). (EJ) Analizador léxico (palabras clave, identificadores, literales…). (EJ) Java en el tiempo: versiones 1.0, 5, 8, 11, 17 y 21 con su novedad y un ejemplo de código (A11). (EJ) ¿Qué característica del libro blanco se aplica? (A12). (A) Línea de tiempo de Oak a Java. (A) Compilación a bytecode y ejecución en la JVM. | Gosling y McGilton (1996); JVM Spec; TIOBE |
| 3.8 Entorno de desarrollo | (A) JDK, JRE y JVM. (EJ) print frente a println, con traza dinámica. (M) ¿Error de compilación o de ejecución? | Manual de javac y java; Oracle Java Tutorials |
| 3.9 Operadores aritméticos | (EJ) Evaluador con división entera, módulo, promoción a double, desbordamiento y Math. Banco de retos de fórmulas. | JLS §15.17; API Math |
| 3.10 Scanner | (EJ) Prueba de escritorio de DatosAlumno. (M) ¿Qué método de Scanner corresponde a cada tipo? | API Scanner |
| 3.11 Condicionales en Java | (EJ) Traza de Imc.java. (M) switch con o sin break (efecto cascada). | JLS §14.11; Oracle Java Tutorials |
| 3.12 Ciclos en Java | (EJ) Anatomía del for. (EJ) Traza de SumaWhile; do-while con menú. | JLS §14.12–14.14 |

## Anexo complementario (no forma parte del programa)

| Página | Animaciones e interacciones | Base |
|---|---|---|
| A.1 Circuitos eléctricos básicos | (M) Analogía del agua con voltaje y resistencia ajustables. (A) Corriente directa frente a corriente alterna. (M) Ley de Ohm. (M) Código de colores de resistencias. (EJ) Resistencia para un LED. (M) Circuitos en serie y en paralelo. Reglas de seguridad y quiz. Sirve de apoyo a 2.12–2.14. | OpenStax, Física universitaria 2, cap. 9; IEC 60062:2016 |
