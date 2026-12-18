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
- **Controles de los ejemplos (checklist-aplicar, punto 71):** en Cib II los botones de pasos son iconos de reproductor (⏮ anterior, ▶/⏸ reproducir o pausar, ⏭ siguiente) de 44 px con `aria-label`, en la misma fila que el botón principal (p. ej. «Ejecutar prueba de escritorio») y «Restablecer propuesta» (`.lab-acc` + `.lab-media`). Lo hace `ejemplo()` de `motor-mat.js` cuando `body[data-codigo]` empieza con `CIB2`; `Util.Pasos` acepta `ctl` (contenedor de botones) y `pausar` (la pausa conserva el paso actual).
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
