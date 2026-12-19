<?php
/* Actividades «Inténtalo tú mismo» de las temáticas que no tenían una (checklist.json, verificación 56).
   Código de temática → [introducción, elementos]. Cada elemento es una pregunta de opción múltiple
   ['p','ok','no','r'] tomada del contenido de la propia página, o ['g' => generador], un ejercicio
   que motor-cib.js (CIB.reto) genera y resuelve con código; con «Otro» cambia los datos.
   generar.php lo inserta al final de la última lección de la temática, antes de «Ejercicios». */
$g = function ($n) { return ['g' => $n]; };
$q = function ($p, $ok, $no, $r) { return ['p' => $p, 'ok' => $ok, 'no' => $no, 'r' => $r]; };
return [
'CIB1-U1-T04' => ['Responde con lo que viste en la lección. Cada respuesta se revisa al momento.', [
  $q('Un tostador que funciona por tiempo, ¿qué tipo de control tiene?', 'Lazo abierto', ['Lazo cerrado', 'Retroalimentación positiva'], 'No mide si el pan ya está dorado: actúa según un plan fijo (el tiempo) y no comprueba el resultado.'),
  $q('Un termostato mide y = 19 °C y la referencia es r = 22 °C. ¿Cuánto vale el error e = r − y?', '3 °C', ['−3 °C', '41 °C', '19 °C'], 'e = 22 − 19 = 3 °C. Como el error es positivo, el controlador enciende el calefactor.'),
  $q('¿Qué retroalimentación lleva al sistema hacia la referencia y lo estabiliza?', 'Negativa', ['Positiva', 'Ninguna: basta el lazo abierto'], 'En la retroalimentación negativa la corrección se opone al error; es la de los controles automáticos y la homeostasis.'),
  $q('El chillido de un micrófono que capta su propia bocina es un ejemplo de…', 'Retroalimentación positiva', ['Retroalimentación negativa', 'Control de lazo abierto'], 'La salida refuerza el cambio y lo amplifica en cada vuelta.'),
  $q('En la máquina de chocolates con sensor de caída, ¿qué mide el sensor?', 'Si un producto cruza el haz infrarrojo de la bandeja', ['El dinero que se pagó', 'La temperatura de los chocolates'], 'Si el producto no cruza el haz, la máquina gira otra vez el espiral o devuelve el dinero: es un lazo cerrado.'),
  $q('El regulador centrífugo de Watt (1788) es…', 'Un control de lazo cerrado mecánico', ['Un control de lazo abierto', 'Un sensor electrónico'], 'Mide la velocidad de la máquina y corrige la entrada de vapor; Maxwell lo analizó matemáticamente en 1868.'),
]],
'CIB1-U1-T05' => ['Comprueba los conceptos de la lección.', [
  $q('¿Qué informe definió en 1987 el desarrollo sostenible?', '<i>Nuestro futuro común</i> (Informe Brundtland)', ['La Agenda 2030', '<i>Los límites del crecimiento</i>'], 'La Comisión presidida por Gro Harlem Brundtland publicó <i>Nuestro futuro común</i> en 1987.'),
  $q('¿Cuáles son las tres dimensiones de la sustentabilidad?', 'Ambiental, social y económica', ['Política, cultural y tecnológica', 'Local, nacional y mundial'], 'Las tres dimensiones deben equilibrarse: medio ambiente, bienestar social y sistemas de producción.'),
  $q('¿Cuántos Objetivos de Desarrollo Sostenible adoptó la ONU en 2015?', '17', ['8', '12', '30'], 'La Agenda 2030 tiene 17 ODS.'),
  $q('¿De qué trata el ODS 13?', 'Acción por el clima', ['Agua limpia y saneamiento', 'Producción y consumo responsables'], 'El ODS 6 es agua limpia y saneamiento; el ODS 12, producción y consumo responsables; el ODS 13, acción por el clima.'),
  $q('En un diagrama de ciclos causales, un ciclo con <b>un</b> signo − es…', 'De balance (B): contrarresta el cambio', ['De refuerzo (R): amplifica el cambio', 'Un retraso'], 'Con un número impar de signos − el ciclo es de balance.'),
  $q('Un ciclo con <b>dos</b> signos − es…', 'De refuerzo (R): amplifica el cambio', ['De balance (B): contrarresta el cambio', 'Imposible de clasificar'], 'Con un número par de signos − (cero, dos, cuatro…) el ciclo es de refuerzo.'),
]],
'CIB1-U2-T03' => ['Resuelve en tu cuaderno y escribe el resultado en binario. Con «Otro» cambian los números.', [$g('binSuma'), $g('binSuma'), $g('binResta'), $g('binMult')]],
'CIB1-U2-T04' => ['Resuelve en tu cuaderno; escribe el resultado en la misma base (letras A–F en hexadecimal).', [
  $g('octSuma'), $g('hexSuma'), $g('hexResta'),
  $q('¿Cuántos bits representa cada dígito hexadecimal?', '4', ['2', '3', '8'], '16 = 2<sup>4</sup>: cada dígito hexadecimal equivale a un grupo de 4 bits.'),
  $q('¿Cuántos bits representa cada dígito octal?', '3', ['2', '4', '8'], '8 = 2<sup>3</sup>: cada dígito octal equivale a un grupo de 3 bits.'),
]],
'CIB1-U2-T05' => ['Responde y evalúa. Con «Otro» cambian los valores.', [
  $q('¿Cuántos valores puede tomar una variable booleana?', 'Dos: 0 y 1', ['Diez: del 0 al 9', 'Cualquier número real'], 'Una variable booleana solo puede valer 0 o 1 (falso o verdadero).'),
  $q('¿Quién propuso en 1854 un álgebra para el razonamiento lógico?', 'George Boole', ['Claude Shannon', 'Alan Turing'], 'La variable booleana lleva el nombre de George Boole.'),
  $q('¿Quién mostró en 1937 que un interruptor cerrado o abierto se comporta como 1 o 0?', 'Claude Shannon', ['George Boole', 'Norbert Wiener'], 'Shannon aplicó el álgebra de Boole a los circuitos de conmutación.'),
  $g('bool1'), $g('nfilas'),
]],
'CIB1-U2-T06' => ['Evalúa cada operación. Con «Otro» cambian los valores de A y B.', [
  $q('¿Qué operación da 1 solo cuando todas sus entradas valen 1?', 'AND (·)', ['OR (+)', 'NOT (′)'], 'El producto lógico A·B vale 1 únicamente si A = 1 y B = 1.'),
  $q('¿Qué operación da 0 solo cuando todas sus entradas valen 0?', 'OR (+)', ['AND (·)', 'NOT (′)'], 'La suma lógica A + B vale 0 únicamente si A = 0 y B = 0.'),
  $g('bool1'), $g('bool1'), $g('bool1'),
]],
'CIB1-U2-T07' => ['Construye mentalmente la tabla de verdad y responde. Con «Otro» cambian la función o la fila.', [$g('nfilas'), $g('fila'), $g('fila'), $g('fila')]],
'CIB1-U2-T08' => ['Observa el comportamiento de la caja negra (sin ver su interior) y deduce qué hay dentro.', [
  $q('En el modelo de caja negra, el sistema se estudia por…', 'Su comportamiento: qué salida produce para cada entrada', ['Su circuito interno', 'El precio de sus componentes'], 'Se registra el comportamiento en una tabla de verdad y de ella se obtiene la función booleana.'),
  $g('cajaNegra'), $g('cajaNegra'), $g('cajaNegra'),
]],
'CIB1-U2-T09' => ['Escribe los mintérminos separados por comas, por ejemplo <span class="mono">1,4,6</span>.', [
  $q('¿Qué mintérmino corresponde a la fila A = 1, B = 0, C = 1 (m5)?', 'A·B′·C', ['A′·B·C′', 'A + B′ + C', 'A·B·C'], 'En un mintérmino la variable va sin negar si vale 1 y negada si vale 0: A·B′·C.'),
  $g('mins'), $g('mins'), $g('mins'),
]],
'CIB1-U2-T10' => ['Elige la forma simplificada. Cada simplificación se comprueba con la tabla de verdad.', [$g('simp'), $g('simp'), $g('simp'), $g('simp')]],
'CIB1-U2-T12' => ['Comprueba lo necesario para implementar un circuito en la protoboard.', [
  $q('¿Qué circuito integrado tiene 4 compuertas AND de 2 entradas?', '74LS08', ['74LS32', '74LS04', '74LS86'], '74LS08: AND; 74LS32: OR; 74LS04: 6 inversores NOT; 74LS86: XOR.'),
  $q('¿Qué circuito integrado tiene 6 inversores NOT?', '74LS04', ['74LS00', '74LS08', '74LS32'], 'El 74LS04 es un séxtuple inversor.'),
  $q('¿Qué circuito integrado tiene 4 compuertas OR de 2 entradas?', '74LS32', ['74LS08', '74LS86', '74LS00'], 'El 74LS32 es un cuádruple OR.'),
  $q('Al armar en la protoboard, ¿qué se conecta primero?', 'La alimentación (V<sub>cc</sub> y GND)', ['Los LED de salida', 'Los interruptores de entrada'], 'Según la metodología: alimentación primero, luego compuertas, entradas y salida.'),
  $q('Con fuente de 5 V, un LED de 2 V e I = 0.01 A, ¿qué resistencia se necesita? (R = (5 − 2) / I)', '300 Ω', ['200 Ω', '500 Ω', '0.3 Ω'], 'R = (5 − 2) / 0.01 = 3 / 0.01 = 300 Ω.'),
]],
'CIB1-U2-T13' => ['Simula el circuito: decide si el LED enciende. Con «Otro» cambian el circuito y los interruptores.', [$g('circ'), $g('circ'), $g('circ'), $g('fila')]],
'CIB1-U2-T14' => ['Un sumador completo se arma con compuertas simples. Calcula sus salidas; con «Otro» cambian las entradas.', [
  $q('Un semisumador (medio sumador) se construye con…', 'Una XOR (suma) y una AND (acarreo)', ['Dos OR', 'Una NOT y una NAND'], 'S = A ⊕ B y C = A·B.'),
  $g('sumador'), $g('sumador'), $g('sumador'),
]],
'CIB1-U2-T15' => ['Evalúa las proposiciones (V verdadera, F falsa). Con «Otro» cambian los valores.', [
  $q('¿Cuál de estos enunciados es una proposición lógica?', '«18 es mayor que 15»', ['«¿Qué hora es?»', '«Cierra la puerta»'], 'Una proposición es verdadera o falsa; las preguntas y las órdenes no lo son.'),
  $q('«Puede votar si tiene 18 años o más <b>y</b> tiene credencial» usa el conectivo…', 'Conjunción (∧, AND)', ['Disyunción (∨, OR)', 'Negación (¬, NOT)'], 'Deben cumplirse ambas condiciones: conjunción.'),
  $g('prop'), $g('prop'), $g('prop'),
]],
'CIB1-U3-T07' => ['Comprueba los conceptos de la lección.', [
  $q('Las reglas para combinar los tokens de un lenguaje se llaman…', 'Sintaxis', ['Léxico', 'Semántica'], 'Léxico: palabras válidas; sintaxis: reglas para combinarlas; semántica: su significado.'),
  $q('¿Qué hace un compilador?', 'Traduce todo el programa antes de ejecutarlo e informa los errores', ['Ejecuta las instrucciones una a una sin traducirlas', 'Diseña la interfaz del programa'], 'El intérprete es el que ejecuta las instrucciones una a una.'),
  $q('¿A qué compila Java el código fuente?', 'A bytecode, que ejecuta la máquina virtual (JVM)', ['Directamente a código máquina de un solo procesador', 'A HTML'], 'Java combina compilación (a bytecode) e interpretación en la JVM, con compilación «justo a tiempo».'),
  $q('¿Cuál es un requerimiento <b>no funcional</b>?', '«Responder en menos de un segundo»', ['«Calcular el promedio de un grupo»', '«Registrar la calificación de cada alumno»'], 'Los no funcionales describen cualidades de cómo lo hace (rendimiento, portabilidad, seguridad).'),
]],
'CIB1-U3-T12' => ['Sigue el ciclo a mano (prueba de escritorio) y escribe el resultado. Con «Otro» cambia el código.', [$g('forSuma'), $g('forSuma'), $g('veces'), $g('veces')]],
'CIB2-U2-T03' => ['Haz la prueba de escritorio de cada ciclo. Con «Otro» cambia el código.', [
  $q('¿Qué ciclo ejecuta su cuerpo al menos una vez aunque la condición sea falsa desde el inicio?', '<code>do-while</code>', ['<code>while</code>', '<code>for</code>'], '<code>do-while</code> evalúa la condición al final de cada vuelta.'),
  $g('veces'), $g('veces'), $g('veces'), $g('forSuma'),
]],
'CIB2-U4-T07' => ['Comprueba cómo se arma un menú con Swing.', [
  $q('¿Cómo se coloca la barra de menús en un <code>JFrame</code>?', '<code>frame.setJMenuBar(barra)</code>', ['<code>frame.add(barra)</code>', '<code>barra.setVisible(true)</code>'], 'Con <code>add</code> la barra quedaría dentro del panel de contenido.'),
  $q('¿Qué clase representa una opción de menú que genera un <code>ActionEvent</code>?', '<code>JMenuItem</code>', ['<code>JMenuBar</code>', '<code>JFrame</code>'], 'Es un <code>AbstractButton</code>: se atiende con <code>addActionListener</code>, como un botón.'),
  $q('¿Cómo se crea un submenú?', 'Agregando un <code>JMenu</code> dentro de otro <code>JMenu</code>', ['Agregando un <code>JMenuBar</code> dentro de un <code>JMenu</code>', 'Con <code>setAccelerator</code>'], '<code>JMenu</code> hereda de <code>JMenuItem</code>, por eso puede ir dentro de otro menú.'),
  $q('¿Qué método asigna un atajo de teclado a un <code>JMenuItem</code>?', '<code>setAccelerator</code>', ['<code>addSeparator</code>', '<code>setJMenuBar</code>'], '<code>addSeparator</code> agrega una línea divisoria en un <code>JMenu</code>.'),
]],
];
