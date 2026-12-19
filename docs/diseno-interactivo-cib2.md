# Diseño interactivo · Cibernética y Computación II (Programa 2024)

Propuesta de animaciones y diseños interactivos por temática. Cada propuesta parte de las **estrategias sugeridas del programa oficial** (carta descriptiva de Cibernética y Computación II) y de recursos verificables, citados en la sección «Fuentes» de cada página. Lo que el programa sugiere se marca con **(P)**.

**Implementación:**

| Parte | Archivos |
|---|---|
| Generador | `tools/cib/generar.php` + `tools/cib/plantilla.php` + `tools/cib/cib2_u{n}.php` |
| Motores | `js/labs/motor-mat.js` (MX) + `js/labs/motor-cib.js` (CIB) |
| Laboratorios | `js/labs/cib2-u{n}.js` |
| Retos «Inténtalo tú mismo» | `tools/cib/retos.php` (preguntas y generadores por temática) + `CIB.reto` en `js/labs/motor-cib.js`; `generar.php` los inserta al final de la última lección de las temáticas que no tenían actividad. Los ejercicios generados se resuelven con código y cambian con «Otro». |
| Evaluador de expresiones Java (solo U2) | `js/labs/java-eval.js` |

**Uso:** `php tools/cib/generar.php cib2 [U]`.

## Convenciones

- **(A) animación, (M) manipulable, (EJ) ejemplo interactivo y PR banco:** igual que en `diseno-interactivo-cib1.md`.
- **Prueba de escritorio:** resalta la línea del código que se ejecuta y muestra las variables y la consola.
- **Controles de los ejemplos (checklist.json, verificación 71):** en Cib II los botones de pasos son iconos de reproductor (⏮ anterior, ▶/⏸ reproducir o pausar, ⏭ siguiente) de 44 px con `aria-label`, en la misma fila que el botón principal (p. ej. «Ejecutar prueba de escritorio») y «Restablecer propuesta» (`.lab-acc` + `.lab-media`). Lo hace `ejemplo()` de `motor-mat.js` cuando `body[data-codigo]` empieza con `CIB2`; `Util.Pasos` acepta `ctl` (contenedor de botones) y `pausar` (la pausa conserva el paso actual).
- **Interfaz por unidad (README):**
  - U1–U3: programas de consola (`Scanner`/`System.out`) con su bloque de salida esperada, verificada paso a paso con la JLS y la API.
  - U4: es la única unidad con `javax.swing`. Cada ventana se muestra además como **simulación HTML** (`CIB.ventana`) con un registro de eventos.
- **Diagramas UML:** de clases (`CIB.uml`) y de secuencia (`CIB.secuencia`), generados en SVG.

## Unidad 1. Fundamentos de programación orientada a objetos con Java

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 1.1 Conceptos básicos | (EJ) De la clase al objeto con `new`: memoria, constructor y referencia, con su diagrama UML de clase y de objeto. (EJ) Las partes de un programa: paquete, importaciones, clase, atributos, constructor, métodos y main (A2). (M) ¿Qué principio se aplica? | Oracle Java Tutorials; Booch (2007) |
| 1.2 Diagramas UML | (EJ) De la clase al diagrama de objetos: identificación subrayada, atributo = valor y código Java (A3). (EJ) Dibuja tu diagrama de clase a partir de texto. (M) Visibilidad: de Java a UML. | UML 2.5.1 |
| 1.3 Codificación del modelo | (EJ) Del diagrama al código: atributos, constructor, getters y setters. (M) Setter frente a acceso directo a un atributo `private`. | Oracle Java Tutorials (constructores, this) |
| 1.4 Colaboración e instanciación | (EJ) Diagrama de secuencia de una compra, con el estado del ticket. (M) Clasificación MVC **(P)**. | Martin (2003); Krasner y Pope (1988) |
| 1.5 Métodos de clase y de instancia | (EJ) Anatomía y firma de un método. (A) Diagrama de relaciones entre clases. (M) Uso, herencia, implementación o agregación. | Oracle Java Tutorials (classvars, methods) |

## Unidad 2. Estructuras de control de secuencia en Java

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 2.1 Condicionales | (EJ) Traza de paridad (ternario), calificación (if anidado) y día (switch). (M) Retos: de if-else a ternario, comprobados con el evaluador. | JLS §15.25, §14.11 |
| 2.2 Excepciones | (A) Jerarquía de Throwable en UML. (EJ) El camino de una excepción con try, catch y finally. (M) ¿Qué excepción lanza cada línea? | Oracle Java Tutorials (exceptions) |
| 2.3 for, while y do-while | (EJ) Traza de factorial, suma de dígitos y mcd de Euclides. | JLS §14.12–14.14 |
| 2.4 Arreglos unidimensionales | (EJ) Cómo organiza los datos cada estructura: arreglo, ArrayList, LinkedList y HashMap (A4). (EJ) ¿Estática o dinámica? Qué pasa cuando llega un elemento más (A5). (EJ) Promedio o máximo, con el arreglo dibujado y la casilla `i` resaltada. (M) Leer `cal[i]` hasta provocar ArrayIndexOutOfBounds. | Oracle Java Tutorials (arrays); API Arrays |
| 2.5 for-each | (EJ) Contar los valores que superan un umbral, con los elementos que cumplen marcados. (M) ¿Sirve el for-each? | JLS §14.14.2 |
| 2.6 Matriz: recorrido | (EJ) Recorrido por filas o por columnas, celda por celda. (M) Toca una celda para ver `m[f][c]`. | Oracle Java Tutorials |
| 2.7 Matriz: implementación | (EJ) Totales por fila o columna, diagonal y transpuesta. (M) Gato con `char[3][3]`: cada jugada muestra su asignación en Java. | Programa |
| 2.8 ArrayList | (EJ) El ArrayList crece solo: capacidad 10 y crecimiento de 50 % en OpenJDK (A10). (EJ) Secuencia de operaciones add, set, remove y get, con la lista dibujada y las excepciones. (M) Lista en vivo. | API ArrayList |
| 2.9 Integración | (A) UML del proyecto. (EJ) Simulador del menú Registro con la semántica de Scanner (InputMismatch y NoSuchElement). (M) Lista de cotejo. | Programa |

## Unidad 3. Herencia y polimorfismo

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 3.1 Herencia y jerarquía | (A) UML de Object → Persona → Estudiante y Profesor. (EJ) Cadena de constructores `Object() → Persona(…) → Estudiante(…)`. (EJ) ¿Dónde está el método? Búsqueda hacia arriba en la jerarquía. Arreglo de Object con `getClass().getName()` y clases envolventes **(P)**. (M) ¿«Es un» o «tiene un»? | Oracle Java Tutorials (subclasses, super, objectclass, autoboxing) |
| 3.2 Polimorfismo | (EJ) Ciclo polimórfico sobre un arreglo de Figura: tipo estático y dinámico, y búsqueda de `toString()` y `getArea()` **(P)**. (M) Punto con y sin `toString()` **(P)**. (M) ¿Sobrecarga o sobrescritura? | Oracle Java Tutorials (polymorphism, override); API Object |
| 3.3 Sobrescritura y clases abstractas | (EJ) f(x) abstracta: la misma suma de Riemann para distintas subclases, con rectángulos animados **(P)**. Clase aparte, anidada y anónima **(P)**. Interfaz Evaluable. IMC para adultos y adolescentes con la puntuación z de la OMS **(P, extra clase)**. (M) ¿Compila? | Oracle Java Tutorials (abstract, interfaces, nested, anonymous); Stewart (2012); OMS |
| 3.4 Modelado de una jerarquía | (EJ) Árbol de las clases del curso desde Object; detecta ciclos y superclases faltantes **(P)**. (M) ¿Qué se ejecuta?: sobrecarga, sobrescritura, `this` y `super`, e `instanceof`. | Booch (2007); Oracle Java Tutorials |
| 3.5 Proyecto: lógica y presentación | (EJ) Diagrama de secuencia entre la vista de consola y CalculadoraImc, con la excepción. (M) Formulario simulado que usa la misma lógica; el código Swing se construye en la U4. Lista de cotejo, con el uso documentado de IA **(P)**. | Krasner y Pope (1988); OMS |

## Unidad 4. Interfaz gráfica de usuario

| Temática | Animaciones e interacciones | Base |
|---|---|---|
| 4.1 Consola y formularios | (M) Ventana Conversor simulada con registro de eventos. (EJ) Dos diagramas de secuencia para la misma lógica, consola frente a formulario **(P)**. (M) ¿Interacción usuario ⇄ principal o principal ⇄ lógica? **(P)** | UML 2.5.1; Oracle Swing Tutorial (events) |
| 4.2 Mecanismos de interacción | Tabla comparativa. (EJ) `setBounds` en el sistema de coordenadas, con el origen arriba a la izquierda y y hacia abajo **(P)**. (M) Clic → `getX()` y `getY()`. (M) Conversiones con parseInt, parseDouble y parseBoolean, y NumberFormatException **(P)**. (M) ¿Qué tipo entrega cada componente? **(P)** | Oracle Java Tutorials (converting, absolute positioning) |
| 4.3 Jerarquía de Swing | (A) UML Object → Component → Container → Window → Frame → JFrame / JComponent → … **(P)**. Programa Ancestros con `getSuperclass()`. (EJ) Qué hereda cada componente nivel por nivel. (M) `instanceof`. | API java.awt y javax.swing |
| 4.4 Contenedores y texto | Ventana FormularioDatos simulada. (EJ) Diseña tu formulario: el código se genera y la ventana se dibuja con coordenadas **(P)**. (M) setText, append y getText sobre un JTextArea. | Oracle Swing Tutorial (frame, panel, label, textfield, textarea) |
| 4.5 JButton y eventos | (M) CambiaColor simulada: cambio de color del fondo del JPanel **(P)**. (EJ) Prueba de escritorio de cada clic hasta `actionPerformed`. Tres formas de escribir el escuchador. (M) Calculadora con escuchadores. | Oracle Swing Tutorial (actionlistener, initial threads) |
| 4.6 JCheckBox y JRadioButton | (M) Ventana de talleres con tres secciones: casillas, opciones y confirmación **(P)**. (EJ) Lo que hace el botón Confirmar con `isSelected()` **(P)**. (M) ChangeListener frente a ActionListener frente a ItemListener **(P)**. (M) ¿Casilla o botón de opción? (EJ) Lo que provoca un clic en un botón de opción: ButtonGroup, ItemEvent y ActionEvent en orden (A6). | Oracle Swing Tutorial (button, changelistener, itemlistener) |
| 4.7 Menús | (M) Ventana Notas con menús funcionales. (EJ) Construye una barra de menús: el código se genera y la barra se puede usar. | Oracle Swing Tutorial (menu); API JMenu |

### Diagramas UML con popovers (punto 72)

Todo diagrama dibujado con `CIB.uml` se vuelve explicable: cada símbolo de visibilidad (− + # ~), nombre de clase, atributo, método (constructor, getter, setter, `main`), paréntesis, parámetro, tipo, tipo de retorno, compartimento y flecha de relación es un elemento con `data-pop`. Al pasar el cursor, enfocarlo con Tab o tocarlo se ilumina y aparece un popover con su significado; Esc lo cierra. Se desactiva con `op.pop === false`. Para un diagrama más pequeño, la figura lleva la clase `uml-sm` (máximo 440 px).

### Get y set en acción (punto 73)

En 1.3, una ventana de navegador y una ventana del IDE unidas por dos líneas de flujo: arriba el **envío** (valor o solicitud `getBase()`) y abajo la **recepción** (respuesta o valor). El IDE resalta la línea que se ejecuta y el objeto en memoria muestra el atributo privado. En móvil las ventanas se apilan y las líneas son verticales.

### Ventana IDE (punto 75 · REGLA)

Todo programa formado por varias clases o archivos se presenta con `ide($u, $titulo, [[archivo, código], …], $salida, $traza)` de `tools/cib/plantilla.php`: una sola ventana con pestañas Bootstrap `nav nav-tabs` (cada archivo conserva su clave COD en el índice de códigos y el enlace abre su pestaña), barra de IDE con ▶ **ejecutar** (verde: escribe la salida en la consola), ↺ **reiniciar**, 🐞 **depurar** (paso a paso: cambia a la pestaña del archivo, resalta la línea, muestra variables y nota; ⏭ siguiente paso) y copiar. La traza es `[[índiceArchivo, línea, nota, {variables}, salida|null], …]`; el JS es `CIB.ide` en `motor-cib.js`.

### Antes y ahora: estructurada vs. POO e introducción a MVC (punto 74)

En 1.4: cascada de funciones con datos globales frente a objetos que colaboran; botón «Simular un cambio» que ilumina en rojo todo lo que hay que revisar en cada paradigma; tabla comparativa; árbol de carpetas `modelo/ vista/ controlador/` + `Main.java` que abre cada archivo en una Ventana IDE con traza propia.

Aplicada (punto 76) en: 1.1 Alumno y Principal; 1.3 Rectangulo; 1.4 Tienda y TiendaMVC; 1.5 Conversor, Contador y PruebaMetodos; 2.1 Clasificador; 2.2 Cuenta; 2.3 Series; 2.9 proyecto Registro; 3.1 Escuela; 3.2 Figuras; 3.3 Funcion, Evaluable/Recta (sin main: ▶ deshabilitado) e IMC; 3.4 Vehículos; 3.5 IMC en capas. Los archivos que traían varias clases juntas se separan en una pestaña por clase. La unidad 4 solo tiene programas de una clase. La línea de cada paso de la traza puede darse como texto (`"texto@2"` = 2.ª aparición) y se resuelve al generar; si no existe, la generación se detiene.

### Bloques de variables (punto 79 · REGLA)

`CIB.traza({ …, bloques: true })` agrega sobre la prueba de escritorio una fila de cajas, una por variable. `Traza.set` registra qué variables se asignan en cada paso; la caja que recibe un valor se ilumina (naranja), el valor cae con animación, se muestra tachado el valor anterior y una insignia con el **número de orden de la asignación** (1, 2, 3… en todo el recorrido). En el paso siguiente se apaga hasta que vuelva a asignarse. Activo en 2.3 (factorial, sumaDigitos, mcd).

## Puntos 80 a 82 · Diagramas por paso y regla «Casillero» (arreglos)

**Regla:** todo arreglo o lista que se recorra en un ejemplo de Cibernética II se dibuja con `CIB.casillero(cont, op)` (motor-cib.js), arriba del código y debajo de los botones.

- **Casillas:** cada casilla es una caja con su índice debajo (`[i]`). Al crear el arreglo, las casillas aparecen una tras otra.
- **Llenado:** `llenar(i, v)` deja caer el valor, llena la caja con un efecto de agua y abre un popover «antes → ahora».
- **Recorrido:** `visitar(i)` marca la casilla actual en dorado con el puntero `i`; las ya visitadas quedan en verde.
- **Acumuladores:** `acc(nombre, v)` (suma, m, cont…) van en cajas moradas aparte, con popover cuando cambian. Se borran en los pasos anteriores a su primera asignación.
- **Fuera de rango y listas:** `fuera(i)` dibuja la casilla inexistente (✗ con `ArrayIndexOutOfBoundsException`). `agregar(v)` hace crecer una lista (`size()`).
- **Botones:**
  - «Avanzar» (`op.avanzar`) da el siguiente paso de la traza.
  - 🔊 activa o silencia el sonido (`localStorage cib-sonido`).
- **Sonido:** suena solo al avanzar y después de un clic o una tecla del alumno (`navigator.userActivation`); nunca al cargar la página.
- **Movimiento reducido:** con `prefers-reduced-motion`, todo es inmediato y sin animaciones.

**Dónde se aplica en 2.4:**
- **Recorrido** (`#ej-arr`): reemplaza la fila `.arr-vis`. Al ejecutar, las casillas se llenan con los valores recibidos.
- **¿Estática o dinámica?** (`#ej-estat`): botones para declarar con `new T[n]` y asignar, con llaves `{…}`, `new ArrayList` + `add`, y para recorrer con `for`. El último paso muestra el elemento que no cabe (arreglo) o la lista que crece.

**Diagramas de estructuras** (`#ej-estr`, punto 80):
- Son SVG más grandes (viewBox 640×255) y van en la columna ancha (`lab-dos--ancho`).
- Cada paso anima su idea:
  - arreglo: casillas contiguas;
  - ArrayList: copiar al crecer;
  - LinkedList: nodos y enlaces;
  - HashMap: clave → cubeta.
- Usan las clases `.ef-*` de main.css.

## Punto 83 · Casillero en for-each, matrices y ArrayList

- **2.5 for-each** (`#ej-fe`): usa `casTraza(op)` (cib2-u2.js), la versión reutilizable del Casillero para trazas.
  - Las casillas se llenan al ejecutar y el puntero marca cada elemento.
  - La copia `x` y el contador `n` van como acumuladores con popover.
  - Los elementos que cumplen el umbral llevan la marca ✓ (`cas--cuenta`).
- **Matrices:** se dibujan con `CIB.casMatriz(cont, op)` (motor-cib.js).
  - Tiene encabezados `[f]` y `[c]`, que se iluminan con la fila y la columna actuales.
  - La banda (`cas--banda`) marca la fila o columna del ciclo externo; la casilla actual va en dorado y las visitadas en verde.
  - `llenar(f, c, v)` incluye popover, y los acumuladores funcionan igual que en el Casillero.
  - **2.6** (`#ej-rec`): recorrido por filas o por columnas.
  - **2.7** (`#ej-mat`):
    - totales por fila o columna, como cajas `fila j` o `col j` con popover;
    - diagonal, con marca violeta y `suma` acumulada;
    - transpuesta, con una segunda matriz `t` que se llena casilla por casilla.
- **2.8 ArrayList** (`#ej-al` y la demostración en vivo):
  - `add` hace crecer la lista;
  - `add(i, v)` inserta y recorre a la derecha;
  - `remove` desvanece la casilla y recorre a la izquierda;
  - `set` muestra un popover antes → ahora;
  - `get` visita la casilla;
  - un índice inválido dibuja la casilla ✗ con `IndexOutOfBoundsException`.
- **Textos largos:** la casilla se ensancha (ancho mínimo de 76 px, o 52 px en móvil).

## Puntos 84 y 85 · 3.1 Jerarquía UML y «¿dónde está el método?»

- **Diagrama «Jerarquía en UML»:** usa `mx-figura uml-sm` (440 px) y conserva los popovers de la regla 72: `+ − #`, clases, atributos, métodos, parámetros, tipos y flecha de herencia (`extends`).
- **«¿Dónde está el método?»** (`#ej-busca`): el ejemplo incluye cajas `.dm`, una por clase (Object, Persona, Estudiante y Profesor). Cada caja muestra sus miembros **propios** y **heredados**, con la clase de origen de cada uno; los constructores se marcan como «no se hereda» y `@Override` se marca como redefinición.
- **Sincronía con los pasos de la búsqueda:**
  - la clase del objeto va en azul;
  - cada clase sin el método va en gris («✗ no define → sube») y se ilumina la flecha `extends` recorrida;
  - la clase que lo define va en verde, con la línea del método resaltada;
  - una vez encontrado el método, en la caja del objeto se marca en naranja la línea heredada;
  - las clases fuera del camino se atenúan.

## Punto 86 · REGLA «Laboratorio de parámetros»

Se construye con `CIB.labParam(raiz, { etiqueta, items, dibujar, codigo })` (motor-cib.js), y lo usan 4.1 (`#gx-lab`) y 4.4.

**Controles:**
- lista desplegable para elegir el método o componente;
- un control por argumento, que redibuja en tiempo real: deslizador con su valor, texto o lista;
- botón «Valores iniciales».

**Contenido debajo de los controles:**
- el código, con cada argumento en un `<span class="lp-a" data-a="nombre">` que cambia en vivo;
- una nota;
- una tarjeta de descripción por argumento.

**Resaltado:** al enfocar un argumento o pasar el cursor sobre él, se iluminan a la vez su control, su valor en el código, su descripción y su guía en el dibujo. Para lograrlo, todo elemento lleva `data-a` con el nombre del argumento, o con varios nombres separados por espacios.

**4.1 · figuras de `java.awt.Graphics`:**
- Métodos: `drawLine`, `drawRect`/`fillRect`, `drawRoundRect`/`fillRoundRect`, `drawOval`/`fillOval`, `drawArc`/`fillArc`, `drawString` y `setColor`.
- Firmas y comportamiento verificados en la API de Java SE 21:
  - `arcWidth` y `arcHeight` son **diámetros** de las esquinas;
  - en los arcos, 0° está a las 3 en punto y los ángulos positivos van en sentido antihorario;
  - en `drawString`, `(x, y)` marca la **línea base**;
  - `drawRect` ocupa `width + 1` píxeles.
- El panel mide 400 × 260 píxeles, con cuadrícula de 20 px, ejes x→ y y↓, y guías para la esquina (x, y), las dimensiones, el rectángulo que encierra al óvalo, 0° y el ángulo inicial.

## Punto 87 · Laboratorio de parámetros en 4.4 (`#cp-lab`)

- **Escenario:** un contenedor sin layout (`setLayout(null)`) de 400 × 260 píxeles.
- **Componentes:**
  - **JPanel:** `setBounds`, `setBackground` y `setBorder`, con `BorderFactory.createLineBorder(Color, int)` o `createTitledBorder(String)`.
  - **JLabel:** `setText`, `setBounds`, `setFont(new Font(…, estilo, tamaño))`, `setForeground`, `setHorizontalAlignment` y `setOpaque`. Un JLabel es transparente por omisión, así que su fondo solo se ve con `setOpaque(true)`.
  - **JTextField:** `setText`, `setBounds`, `setHorizontalAlignment` y `setEditable`.
  - **JTextArea:** `setText`, `setBounds`, `setLineWrap`, `setWrapStyleWord` y `setEditable`.
- **Dibujo:** cada componente se dibuja con HTML dentro de un `foreignObject`, así escala junto con el SVG. Si una parte queda fuera del contenedor, aparece un aviso en rojo.

## Punto 88 · 4.5 Eventos en tiempo real (`#ev-lab`)

Es una ventana simulada con cinco componentes reales: JButton, JTextField, JCheckBox, JComboBox y JPanel. Cada acción de la persona usuaria muestra:
- el **nombre del evento en Java**;
- la interfaz escuchadora y la clase del evento;
- el equivalente web: `focusLost` ≈ `blur`/onblur, `mouseEntered` ≈ `mouseenter`, `itemStateChanged` ≈ `change`, `insertUpdate` ≈ `input`…;
- un popover sobre el componente con lo que hizo;
- un registro de los últimos 8 eventos;
- el código del escuchador generado, con el método y los valores reales en comentarios.

**Eventos que cubre:**

| Escuchador | Eventos y detalles |
|---|---|
| MouseListener | `mouseEntered`, `mouseExited`, `mousePressed`, `mouseReleased`, `mouseClicked` con `getClickCount` |
| MouseMotionListener | `mouseMoved`, `mouseDragged`; es opcional y está limitado a uno cada 120 ms |
| KeyListener | `keyPressed` con `KeyEvent.VK_*`, `keyTyped` solo para teclas que producen carácter, `keyReleased` |
| FocusListener | `focusGained`, `focusLost` |
| ActionListener | clic o barra espaciadora en JButton, Enter en JTextField, selección en JComboBox |
| ItemListener | JCheckBox con `SELECTED`/`DESELECTED`; JComboBox con dos eventos, DESELECTED y luego SELECTED |
| DocumentListener | `insertUpdate`, `removeUpdate` |
