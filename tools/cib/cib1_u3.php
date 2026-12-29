<?php
/* Cibernética y Computación I · Unidad 3. Metodología de solución de problemas e introducción a Java (3.1 a 3.12).
   Programas de consola (Scanner / System.out) con bloque de salida esperada; las salidas se verificaron a mano
   siguiendo la especificación del lenguaje (JLS) y la documentación de la API. */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00';
$T = 'https://docs.oracle.com/javase/tutorial/';
$API = 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/';
$tut = function ($ruta, $tit) use ($T) { return 'Oracle. ' . enlace($T . $ruta, "«{$tit}»") . ', <i>The Java Tutorials</i>.'; };
$api = function ($ruta, $tit) use ($API) { return 'Oracle. ' . enlace($API . $ruta, "<i>{$tit}</i>") . ', Java SE 21 API Specification.'; };
$fPolya = 'Pólya, G. (1945). ' . enlace('https://press.princeton.edu/books/paperback/9780691164076/how-to-solve-it', '<i>How to Solve It</i>') . '. Princeton University Press (en español: <i>Cómo plantear y resolver problemas</i>, Trillas).';
$fKnuth = 'Knuth, D. E. (1997). ' . enlace('https://www-cs-faculty.stanford.edu/~knuth/taocp.html', '<i>The Art of Computer Programming, Vol. 1: Fundamental Algorithms</i>') . ' (3.ª ed.), §1.1 «Algorithms». Addison-Wesley.';
$fISO = 'ISO. ' . enlace('https://www.iso.org/standard/11955.html', '<i>ISO 5807:1985 Information processing — Documentation symbols and conventions for data, program and system flowcharts</i>') . ' (confirmada en 2019).';
$fWP = 'Gosling, J. y McGilton, H. (1996). ' . enlace('https://www.oracle.com/java/technologies/language-environment.html', '<i>The Java Language Environment: A White Paper</i>') . '. Sun Microsystems.';
$fHist = 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Java_(lenguaje_de_programaci%C3%B3n)', '«Java (lenguaje de programación)»') . ' (sección Historia) y ' . enlace('https://en.wikipedia.org/wiki/Oak_(programming_language)', '«Oak (programming language)»') . '.';
$fAho = 'Aho, A. V., Lam, M. S., Sethi, R. y Ullman, J. D. (2008). <i>Compiladores: principios, técnicas y herramientas</i> (2.ª ed.), cap. 1. Pearson.';
$fSomm = 'Sommerville, I. (2011). <i>Ingeniería de software</i> (9.ª ed.), cap. 4 «Ingeniería de requerimientos». Pearson.';
$fTiobe = 'TIOBE Software. ' . enlace('https://www.tiobe.com/tiobe-index/', '<i>TIOBE Programming Community Index</i>') . ' (actualización mensual) y Stack Overflow, ' . enlace('https://survey.stackoverflow.co/', '<i>Developer Survey</i>') . ' (anual).';
$fJvm = 'Lindholm, T. <i>et al.</i> ' . enlace('https://docs.oracle.com/javase/specs/jvms/se21/html/index.html', '<i>The Java Virtual Machine Specification, Java SE 21 Edition</i>') . '. Oracle.';
$fJavac = 'Oracle. ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html', '<i>The javac Command</i>') . ' y ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html', '<i>The java Command</i>') . ', JDK 21 Tool Specifications.';
$fOMS = 'Organización Mundial de la Salud. ' . enlace('https://www.who.int/es/news-room/fact-sheets/detail/obesity-and-overweight', '«Obesidad y sobrepeso», nota descriptiva') . '.';
$fHNC = 'Gobierno de la Ciudad de México, Sedema. ' . enlace('https://www.sedema.cdmx.gob.mx/programas/programa/hoy-no-circula', '<i>Programa Hoy No Circula</i>') . ' (calendario por color de engomado y terminación de placa).';
$fMega = 'Newbould, J. ' . enlace('http://www.megaprocessor.com/', '<i>The Megaprocessor</i>') . ' (computadora construida con transistores discretos; videos explicativos).';

/* --- códigos de la unidad (verificados) --- */
$psArea = <<<'P'
Algoritmo AreaTriangulo
	Definir base, altura, area Como Real
	Escribir "Base:"
	Leer base
	Escribir "Altura:"
	Leer altura
	area <- base * altura / 2
	Escribir "Área = ", area
FinAlgoritmo
P;
$psImc = <<<'P'
Algoritmo IMC
	Definir peso, estatura, imc Como Real
	Escribir "Peso (kg):"
	Leer peso
	Escribir "Estatura (m):"
	Leer estatura
	imc <- peso / (estatura * estatura)
	Si imc < 18.5 Entonces
		Escribir "Bajo peso"
	SiNo
		Si imc < 25 Entonces
			Escribir "Peso normal"
		SiNo
			Si imc < 30 Entonces
				Escribir "Sobrepeso"
			SiNo
				Escribir "Obesidad"
			FinSi
		FinSi
	FinSi
FinAlgoritmo
P;
$psHnc = <<<'P'
Algoritmo HoyNoCircula
	Definir digito Como Entero
	Escribir "Último dígito de la placa:"
	Leer digito
	Segun digito Hacer
		5, 6:
			Escribir "No circula el lunes (engomado amarillo)"
		7, 8:
			Escribir "No circula el martes (engomado rosa)"
		3, 4:
			Escribir "No circula el miércoles (engomado rojo)"
		1, 2:
			Escribir "No circula el jueves (engomado verde)"
		9, 0:
			Escribir "No circula el viernes (engomado azul)"
		De Otro Modo:
			Escribir "Dígito no válido"
	FinSegun
FinAlgoritmo
P;
$psProm = <<<'P'
Algoritmo Promedio
	Definir n, i Como Entero
	Definir cal, suma Como Real
	Escribir "¿Cuántas calificaciones?"
	Leer n
	suma <- 0
	i <- 1
	Mientras i <= n Hacer
		Escribir "Calificación ", i, ":"
		Leer cal
		suma <- suma + cal
		i <- i + 1
	FinMientras
	Escribir "Promedio = ", suma / n
FinAlgoritmo
P;
$psPara = <<<'P'
Algoritmo TablaDel7
	Definir i Como Entero
	Para i <- 1 Hasta 5 Con Paso 1 Hacer
		Escribir "7 x ", i, " = ", 7 * i
	FinPara
FinAlgoritmo
P;
$psRep = <<<'P'
Algoritmo ValidarEdad
	Definir edad Como Entero
	Repetir
		Escribir "Edad (0 a 120):"
		Leer edad
	Hasta Que edad >= 0 Y edad <= 120
	Escribir "Edad registrada: ", edad
FinAlgoritmo
P;
$jHola = <<<'J'
public class HolaMundo {
    public static void main(String[] args) {
        System.out.println("¡Hola, mundo!");
    }
}
J;
$jCaratula = <<<'J'
public class Caratula {
    public static void main(String[] args) {
        System.out.println("Universidad Nacional Autónoma de México");
        System.out.println("Colegio de Ciencias y Humanidades");
        System.out.print("Materia: ");
        System.out.println("Cibernética y Computación I");
        System.out.print("Unidad ");
        System.out.print(3);
        System.out.println();
        System.out.println("Grupo: 301\tTurno: matutino");
    }
}
J;
$jPrint = <<<'J'
public class Salida {
    public static void main(String[] args) {
        System.out.println("Hola");
    }
}
J;
$jOper = <<<'J'
public class Operaciones {
    public static void main(String[] args) {
        int a = 17, b = 5;
        System.out.println(a + b);
        System.out.println(a / b);
        System.out.println(a % b);
        System.out.println(a / 2.0);
        System.out.println(2 + 3 * 4);
        System.out.println((2 + 3) * 4);
        System.out.println("a + b = " + a + b);
        System.out.println("a + b = " + (a + b));
    }
}
J;
$jMath = <<<'J'
public class Formulas {
    public static void main(String[] args) {
        double a = 1, b = -3, c = 2;
        double d = b * b - 4 * a * c;
        double x1 = (-b + Math.sqrt(d)) / (2 * a);
        double x2 = (-b - Math.sqrt(d)) / (2 * a);
        System.out.println("d = " + d);
        System.out.println("x1 = " + x1 + ", x2 = " + x2);
        System.out.println(Math.pow(2, 10));
        System.out.println(Math.abs(-7));
        System.out.println(Math.max(4, 9));
        System.out.println(Math.round(2.5));
        System.out.println(Math.round(-2.5));
        System.out.println(Math.PI);
    }
}
J;
$jArea = <<<'J'
import java.util.Scanner;

public class AreaTriangulo {
    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        System.out.print("Base: ");
        double base = entrada.nextDouble();
        System.out.print("Altura: ");
        double altura = entrada.nextDouble();
        double area = base * altura / 2;
        System.out.println("Área = " + area);
        entrada.close();
    }
}
J;
$jDatos = <<<'J'
import java.util.Scanner;

public class DatosAlumno {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Nombre: ");
        String nombre = sc.nextLine();
        System.out.print("Edad: ");
        byte edad = sc.nextByte();
        System.out.print("Promedio: ");
        double promedio = sc.nextDouble();
        System.out.print("¿Es regular? (true/false): ");
        boolean regular = sc.nextBoolean();
        System.out.print("Grupo (letra): ");
        char grupo = sc.next().charAt(0);
        System.out.println(nombre + ", " + edad + " años, promedio " + promedio);
        System.out.println("Regular: " + regular + " · Grupo " + grupo);
    }
}
J;
$jPar = <<<'J'
import java.util.Scanner;

public class ParImpar {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Número entero: ");
        int n = sc.nextInt();
        if (n % 2 == 0) {
            System.out.println(n + " es par");
        } else {
            System.out.println(n + " es impar");
        }
    }
}
J;
$jImc = <<<'J'
import java.util.Scanner;

public class Imc {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Peso (kg): ");
        double peso = sc.nextDouble();
        System.out.print("Estatura (m): ");
        double estatura = sc.nextDouble();
        double imc = peso / (estatura * estatura);
        if (imc < 18.5) {
            System.out.println("Bajo peso");
        } else if (imc < 25) {
            System.out.println("Peso normal");
        } else if (imc < 30) {
            System.out.println("Sobrepeso");
        } else {
            System.out.println("Obesidad");
        }
    }
}
J;
$jSwitch = <<<'J'
import java.util.Scanner;

public class NoCircula {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Último dígito de la placa: ");
        int d = sc.nextInt();
        switch (d) {
            case 5: case 6:
                System.out.println("Lunes · engomado amarillo");
                break;
            case 7: case 8:
                System.out.println("Martes · engomado rosa");
                break;
            case 3: case 4:
                System.out.println("Miércoles · engomado rojo");
                break;
            case 1: case 2:
                System.out.println("Jueves · engomado verde");
                break;
            case 9: case 0:
                System.out.println("Viernes · engomado azul");
                break;
            default:
                System.out.println("Dígito no válido");
        }
    }
}
J;
$jTabla = <<<'J'
public class Tabla {
    public static void main(String[] args) {
        int n = 7;
        for (int i = 1; i <= 5; i++) {
            System.out.println(n + " x " + i + " = " + (n * i));
        }
    }
}
J;
$jSuma = <<<'J'
import java.util.Scanner;

public class SumaWhile {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int suma = 0, cuenta = 0;
        System.out.print("Número (0 para terminar): ");
        int x = sc.nextInt();
        while (x != 0) {
            suma = suma + x;
            cuenta++;
            System.out.print("Número (0 para terminar): ");
            x = sc.nextInt();
        }
        System.out.println("Datos: " + cuenta + ", suma: " + suma);
    }
}
J;
$jMenu = <<<'J'
import java.util.Scanner;

public class Menu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int op;
        do {
            System.out.println("1. Saludar  2. Despedirse  0. Salir");
            System.out.print("Opción: ");
            op = sc.nextInt();
            if (op == 1) System.out.println("¡Hola!");
            else if (op == 2) System.out.println("¡Hasta luego!");
        } while (op != 0);
        System.out.println("Fin del programa");
    }
}
J;

$flujoFig = function ($id, $aria) { return '<figure class="mx-figura flujo-fig"><figcaption>Diagrama de flujo (se resalta el símbolo que se ejecuta)</figcaption>' . svg($aria, '0 0 400 600', 'mx-fig fl-svg', " id=\"$id\"") . ampliar() . '</figure>'; };

return [

/* ===================== 3.1 ===================== */
'CIB1-U3-T01' => [
  'sub' => 'Entrada → Proceso → Salida', 'sub_aria' => 'Entrada, proceso y salida',
  'cuerpo' => function () use ($C1, $C2, $C3, $fPolya) {
    $a1 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', '¿Qué es un problema?', '<p>Un <b>problema</b> es una situación en la que se conoce un <b>estado inicial</b> (lo que se tiene), se desea alcanzar un <b>estado final</b> o meta (lo que se quiere obtener) y el camino entre ambos <b>no es evidente</b>: hay que encontrarlo mediante un proceso de razonamiento.</p><p class="mb-0">Pólya distingue la <b>incógnita</b> (lo que se busca), los <b>datos</b> (lo que se conoce) y la <b>condición</b> que los relaciona.</p>', $fPolya),
        tarjeta('ctx', 'Problemas que resuelve una computadora', '<p>En computación interesan los problemas cuya solución puede describirse como una secuencia finita de instrucciones precisas (un algoritmo) que una máquina ejecuta: calcular, clasificar, buscar, decidir o repetir.</p><p class="mb-0">No todo problema cotidiano es «computable» tal como se plantea: primero hay que <b>delimitarlo</b> y expresar con claridad sus datos y su resultado.</p>', F('portal1')),
      ]) .
      ejemplo('ej-prob', 'Ejemplo interactivo: del estado inicial a la meta', 'Elige una situación. Los pasos la analizan como problema: datos (estado inicial), incógnita (meta), condiciones y camino de solución. Tu elección se guarda en este navegador.',
        [campo('p', 'Situación', [['pasto','Pasto para un terreno de 12 m × 8 m'],
  ['cambio','Cambio de un billete de 200 pesos por una compra de 135 pesos'],
  ['promedio','¿Mi promedio alcanza 8?'],
  ['ruta','Llegar de casa al plantel a tiempo']], 'select', ['fid' => 'ej-prob-p'])],
        '<figure class="mx-figura">' . svg('Mapa de los pasos del ejemplo', '0 0 640 260') . '</figure>', '', '', null, 'Analizar');
    $a2 = '<div class="setdef">' . tex('\\text{Entrada}\\;\\longrightarrow\\;\\text{Proceso}\\;\\longrightarrow\\;\\text{Salida}', true) . '</div>' .
      st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Entrada', '<p>Datos, insumos o causas que el problema recibe y que son necesarios para resolverlo. Ejemplo: la base y la altura de un triángulo.</p>'),
        tarjeta('def', 'Proceso', '<p>Operaciones o tratamiento que transforma las entradas en el resultado: cálculos, comparaciones, decisiones, repeticiones. Ejemplo: ' . tex('A=\\dfrac{b\\,h}{2}') . '.</p>'),
        tarjeta('def', 'Salida', '<p>Efectos, productos o resultados que se obtienen. Ejemplo: el área del triángulo.</p>'),
      ], 3) .
      '<p>El <b>diagrama EPS</b> (Entrada–Proceso–Salida) organiza estos elementos; es la misma idea del enfoque de sistemas de la Unidad 1.</p>' .
      tarjetas([
        tarjeta('def', 'La computadora como sistema EPS', '<p>En 1945, John von Neumann describió, en el <i>Primer borrador de un informe sobre el EDVAC</i>, una computadora formada por <b>unidad de entrada</b>, <b>memoria</b>, <b>unidad de control</b>, <b>unidad aritmético-lógica</b> (ALU) y <b>unidad de salida</b>. La memoria guarda tanto los <b>datos</b> como las <b>instrucciones</b> del programa (programa almacenado).</p>', enlace('https://es.wikipedia.org/wiki/Arquitectura_de_Von_Neumann', 'Wikipedia: Arquitectura de Von Neumann')),
        tarjeta('ctx', 'Dónde queda cada parte del EPS', lista(['<b>E</b>ntrada: teclado, sensores, archivos.', '<b>P</b>roceso: la unidad de control trae cada instrucción de la memoria y ordena a la ALU calcular o comparar; los resultados vuelven a la memoria.', '<b>S</b>alida: pantalla, impresora, bocina.'])),
      ]) .
      ejemplo('ej-vn', 'Ejemplo interactivo: un programa dentro de la computadora', 'Elige un problema y avanza paso a paso: verás viajar los datos de la entrada a la memoria, de la memoria a la unidad de control y a la ALU, y de regreso hasta la salida. Tu elección se guarda en este navegador.',
        [campo('p', 'Problema', [['area', 'Área de un triángulo (b = 6, h = 4)'], ['aprueba', '¿Aprueba? (calificación 7.5)'], ['ventas', 'Total de 3 ventas (120, 85 y 240)']], 'select', ['fid' => 'ej-vn-p'])],
        '<figure class="mx-figura">' . svg('Computadora de Von Neumann: entrada, memoria, unidad de control, ALU y salida', '0 0 720 390', 'mx-fig vn-svg') . ampliar() . '</figure>', '', '', null, 'Ejecutar') .
      ejemplo('ej-eps', 'Ejemplo interactivo: diagrama EPS de un problema', 'Elige un problema. Los pasos identifican sus entradas, su proceso, su salida y su tipo. Tu elección se guarda en este navegador.',
        [campo('p', 'Problema', [['area', 'Área de un terreno rectangular'], ['aprueba', '¿Aprueba el alumno?'], ['ventas', 'Total de ventas del mes'], ['dado', 'Juego de dados'], ['lluvia', '¿Lloverá mañana?'], ['pasaje', 'Cobro de pasaje con descuento']], 'select', ['fid' => 'ej-eps-p'])],
        '<figure class="mx-figura">' . svg('Diagrama entrada, proceso y salida del problema elegido', '0 0 640 300') . '</figure>', '', '', null, 'Analizar');
    $a3 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Según la certeza del resultado', lista(['<b>Determinístico:</b> con las mismas entradas siempre se obtiene la misma salida (calcular un área, convertir unidades).', '<b>Probabilístico</b> (o estocástico): interviene el azar o la incertidumbre; con las mismas entradas la salida puede variar y se describe con probabilidades (lanzar un dado, pronóstico del clima).'])),
        tarjeta('def', 'Según la estructura de la solución', lista(['<b>Secuencial:</b> los pasos se ejecutan uno tras otro, sin decisiones (área de un triángulo).', '<b>Condicional:</b> el camino depende de que se cumpla una condición (aprobar si la calificación es ≥ 6).', '<b>Cíclico</b> (repetitivo): un grupo de pasos se repite mientras se cumpla una condición o un número de veces (sumar las calificaciones de un grupo).'])),
      ]) .
      ejemplo('ej-tipo', 'Ejemplo interactivo: clasifica un problema', 'Elige un problema. Los pasos responden tres preguntas: ¿con las mismas entradas sale siempre lo mismo?, ¿hay decisiones?, ¿hay pasos que se repiten? Tu elección se guarda en este navegador.',
        [campo('p', 'Problema', [['iva','Calcular el IVA de un precio'],
  ['clientes','Estimar los clientes de mañana'],
  ['boleto','Precio del boleto según la edad'],
  ['promedio','Promedio de las 40 calificaciones de un grupo'],
  ['moneda','Simular el lanzamiento de una moneda'],
  ['clave','Pedir la contraseña hasta que sea correcta']], 'select', ['fid' => 'ej-tipo-p'])],
        '<figure class="mx-figura">' . svg('Mapa de los pasos del ejemplo', '0 0 640 260') . '</figure>', '', '', null, 'Clasificar') .
      actividad('act-azar', '<p>Ejecuta cada proceso cinco veces con la misma entrada. ¿Cuál da siempre el mismo resultado?</p><div class="tarjetas tarjetas--2"><div class="tarjeta"><h4>Determinístico</h4><p>Área de un rectángulo de 4 × 3</p><button type="button" class="btn-lab" data-azar="det">Ejecutar 5 veces</button><div class="mx-resumen" id="azar-det" aria-live="polite"></div></div><div class="tarjeta"><h4>Probabilístico</h4><p>Lanzar un dado de 6 caras</p><button type="button" class="btn-lab" data-azar="pro">Ejecutar 5 veces</button><div class="mx-resumen" id="azar-pro" aria-live="polite"></div></div></div>');
    return leccion('a1', '1. Problema', $C1, '1', $a1, 1, null, 'Estado inicial · meta · camino') .
      leccion('a2', '2. Elementos', $C2, '2', $a2, 2, null, 'Entrada · Proceso · Salida') .
      leccion('a3', '3. Tipos', $C3, '3', $a3, 3, null, 'Determinísticos · probabilísticos · secuenciales · condicionales · cíclicos') .
      ejercicios() . fuentes([F('prog'), $fPolya, 'von Neumann, J. (1945). ' . enlace('https://web.mit.edu/sts.035/www/PDFs/edvac.pdf', '<i>First Draft of a Report on the EDVAC</i>') . '. Moore School of Electrical Engineering, University of Pennsylvania.', 'Wikipedia. ' . enlace('https://es.wikipedia.org/wiki/Arquitectura_de_Von_Neumann', 'Arquitectura de Von Neumann') . '.', F('portal1')]);
  },
],

/* ===================== 3.2 ===================== */
'CIB1-U3-T02' => [
  'sub' => 'Plantear → Analizar → Diseñar → Algoritmo → Representar → Probar', 'sub_aria' => 'Etapas de la metodología de solución de problemas',
  'cuerpo' => function () use ($C2, $fPolya, $fKnuth) {
    $etapas = [['Planteamiento del problema', 'Enunciar con claridad qué se quiere resolver y en qué contexto.'], ['Análisis del problema', 'Identificar entradas, salidas, restricciones y las relaciones (fórmulas) entre ellas.'], ['Diseño de la solución', 'Elegir la estrategia: dividir el problema en partes y decidir qué estructuras se necesitan (secuencia, decisión, repetición).'], ['Elaboración del algoritmo', 'Escribir la lista finita y ordenada de pasos precisos.'], ['Representación del algoritmo', 'Expresarlo como pseudocódigo y como diagrama de flujo.'], ['Prueba de escritorio', 'Ejecutar el algoritmo «a mano» con datos de prueba, anotando el valor de cada variable, para comprobar que da el resultado correcto.']];
    $a = st('Conceptos y descripciones formales') .
      '<ol class="etapas" id="etapas">' . implode('', array_map(function ($e, $i) { return '<li data-e="' . $i . '"><b>' . $e[0] . '</b><span>' . $e[1] . '</span></li>'; }, $etapas, array_keys($etapas))) . '</ol>' .
      tarjetas([
        tarjeta('ctx', 'Antecedente: las cuatro fases de Pólya', '<p>El matemático George Pólya propuso cuatro fases para resolver problemas: <b>1)</b> comprender el problema, <b>2)</b> concebir un plan, <b>3)</b> ejecutar el plan y <b>4)</b> examinar la solución obtenida. La metodología de la computación las adapta: comprender = planteamiento y análisis; plan = diseño y algoritmo; ejecutar = representación y codificación; examinar = prueba de escritorio.</p>', $fPolya),
        tarjeta('def', 'Prueba de escritorio', '<p>Es una <b>ejecución manual</b> del algoritmo: se elige un juego de datos de entrada cuyo resultado se conoce, se recorre cada instrucción en orden y se registra en una tabla el valor que toma cada variable y lo que se muestra en pantalla. Si el resultado final no coincide con el esperado, hay un error de lógica.</p>', $fKnuth),
      ]) .
      ejemplo('ej-metodo', 'Ejemplo interactivo: la metodología paso a paso', 'Elige un problema. Cada paso corresponde a una etapa y muestra lo que se produce en ella. Tu elección se guarda en este navegador.',
        [campo('p', 'Problema', [['tri', 'Área de un triángulo'], ['prom', 'Promedio de tres calificaciones'], ['temp', 'Grados Celsius a Fahrenheit']], 'select')],
        '<div class="lab-dos__fig"><div class="etapas-mini" id="etapas-mini" aria-hidden="true"></div><figure class="mx-figura flujo-fig">' . svg('Diagrama de flujo del algoritmo', '0 0 400 500', 'mx-fig fl-svg', ' id="fl-metodo"') . ampliar() . '</figure></div>', '', '', null, 'Aplicar la metodología') .
      actividad('act-orden', '<p>Toca las etapas en el orden correcto.</p><div class="mx-chips" id="orden-chips" role="group" aria-label="Etapas desordenadas"></div><ol class="orden-res" id="orden-res"></ol><p class="lab-msg" id="orden-msg" role="alert"></p><button type="button" class="btn-lab btn-lab--sec" id="orden-otra">Revolver de nuevo</button>');
    return leccion('a4', 'Metodología', $C2, '4', $a, 4, null, '6 etapas · prueba de escritorio') .
      ejercicios() . fuentes([F('prog'), $fPolya, $fKnuth, F('pseint'), F('portal1')]);
  },
],

/* ===================== 3.3 ===================== */
'CIB1-U3-T03' => [
  'sub' => 'Algoritmo · Diagrama de flujo · Pseudocódigo', 'sub_aria' => 'Algoritmo, diagrama de flujo y pseudocódigo',
  'cuerpo' => function () use ($C1, $C3, $fKnuth, $fISO, $psArea, $flujoFig) {
    $a5 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Algoritmo', '<p>Conjunto <b>finito</b> y <b>ordenado</b> de instrucciones <b>precisas</b> que, a partir de unas entradas, producen una salida y resuelven un problema. Knuth le pide cinco propiedades:</p>' . lista(['<b>Finitud:</b> termina después de un número finito de pasos.', '<b>Definición:</b> cada paso es preciso, sin ambigüedad.', '<b>Entrada:</b> cero o más datos iniciales.', '<b>Salida:</b> uno o más resultados.', '<b>Efectividad:</b> cada operación es lo bastante básica para hacerse de forma exacta y en tiempo finito.']), $fKnuth),
        tarjeta('def', 'Diagrama de flujo', '<p>Representación gráfica del algoritmo con símbolos normalizados unidos por <b>líneas de flujo</b> (flechas) que indican el orden de ejecución. La norma ISO 5807 define los símbolos.</p>', $fISO),
        tarjeta('def', 'Pseudocódigo', '<p>Descripción del algoritmo en un lenguaje intermedio entre el lenguaje natural y un lenguaje de programación, con palabras reservadas (<code>Algoritmo</code>, <code>Definir</code>, <code>Leer</code>, <code>Escribir</code>, <code>&lt;-</code>, <code>FinAlgoritmo</code>). PSeInt lo interpreta en español.</p>', F('pseint')),
      ], 3) .
      st('Símbolos del diagrama de flujo') .
      tabla(['Símbolo', 'Nombre', 'Uso', 'Pseudocódigo (PSeInt)'], [
        ['<span class="sim sim--ter" aria-hidden="true"></span>', 'Terminal', 'Inicio o fin', '<code>Algoritmo</code> / <code>FinAlgoritmo</code>'],
        ['<span class="sim sim--io" aria-hidden="true"></span>', 'Datos (entrada/salida)', 'Leer o mostrar datos', '<code>Leer x</code> · <code>Escribir x</code>'],
        ['<span class="sim sim--pro" aria-hidden="true"></span>', 'Proceso', 'Asignación o cálculo', '<code>a &lt;- b * h / 2</code>'],
        ['<span class="sim sim--dec" aria-hidden="true"></span>', 'Decisión', 'Condición con dos salidas (Sí / No)', '<code>Si … Entonces</code>'],
        ['<span class="sim sim--fl" aria-hidden="true"></span>', 'Línea de flujo', 'Orden de ejecución', '(orden de las líneas)'],
      ]) .
      '<p class="mx-nota">ISO 5807 usa el paralelogramo para cualquier dato de entrada o salida; algunos libros y programas usan además un símbolo de «documento» o «pantalla» para la salida.</p>' .
      ejemplo('ej-tres', 'Ejemplo interactivo: un problema, tres representaciones', 'Elige un problema. Los pasos escriben su algoritmo, revisan las propiedades de Knuth, dibujan el diagrama de flujo, lo traducen a pseudocódigo y lo prueban con datos. Tu elección se guarda en este navegador.',
        [campo('p', 'Problema', [['cf','Convertir °C a °F'],
  ['prom','Promedio de tres calificaciones'],
  ['iva','Precio con IVA (16 %]']], 'select')],
        '<div class="lab-dos__fig">' . $flujoFig('fl-tres', 'Diagrama de flujo del problema elegido') . '</div>', '', '', null, 'Representar');
    $a6 = conceptos('De algoritmo a diagrama y a pseudocódigo') .
      tarjetas([
        tarjeta('ej', 'Algoritmo (lenguaje natural)', '<ol class="mb-0"><li>Inicio.</li><li>Pedir y leer la base.</li><li>Pedir y leer la altura.</li><li>Calcular área = base × altura ÷ 2.</li><li>Mostrar el área.</li><li>Fin.</li></ol>'),
        tarjeta('ej', 'Reglas de transformación', lista(['Cada paso «leer» → paralelogramo con <code>Leer</code>.', 'Cada cálculo → rectángulo con la asignación <code>&lt;-</code>.', 'Cada «mostrar» → paralelogramo con <code>Escribir</code>.', 'Las variables se declaran con <code>Definir … Como Real/Entero</code>.'])),
      ]) .
      '<p class="cita">Fuentes: ' . $fISO . ' ' . $fKnuth . '</p>' .
      codigo(3, 'AreaTriangulo.psc (problema secuencial)', $psArea, "Base:\n> 6\nAltura:\n> 4\nÁrea = 12", 'pseudo') .
      traza('ej-tri', 'Ejemplo interactivo: prueba de escritorio con diagrama', 'Escribe los datos de entrada. La prueba de escritorio recorre el pseudocódigo línea por línea, resalta el símbolo del diagrama y muestra la memoria y la consola.',
        [campo('base', 'base', '6', 'number', ['step' => 'any', 'ancho' => '8ch']), campo('altura', 'altura', '4', 'number', ['step' => 'any', 'ancho' => '8ch'])],
        codigo(3, 'AreaTriangulo.psc (prueba de escritorio)', $psArea, null, 'pseudo'), [['6 y 4', ['base' => '6', 'altura' => '4']], ['10 y 7', ['base' => '10', 'altura' => '7']], ['2.5 y 3', ['base' => '2.5', 'altura' => '3']]], 'Ejecutar prueba de escritorio', $flujoFig('fl-tri', 'Diagrama de flujo del área del triángulo')) .
      actividad('act-simb', '<p>Algoritmo «Celsius a Fahrenheit». Elige el símbolo que corresponde a cada paso y revisa.</p><div id="simb-lista"></div><button type="button" class="btn-lab" id="simb-rev">Revisar</button><p class="lab-msg" id="simb-msg" role="alert"></p><figure class="mx-figura flujo-fig">' . svg('Diagrama de flujo de Celsius a Fahrenheit', '0 0 400 400', 'mx-fig fl-svg', ' id="fl-simb" hidden') . '</figure>');
    return leccion('a5', '5. Conceptos', $C1, '5', $a5, 5, null, 'Algoritmo · símbolos ISO 5807 · pseudocódigo') .
      leccion('a6', '6. Secuenciales', $C3, '6', $a6, 6, null, 'Transformación algoritmo → diagrama → pseudocódigo') .
      ejercicios() . fuentes([F('prog'), $fKnuth, $fISO, F('pseint'), F('portal1')]);
  },
],

/* ===================== 3.4 ===================== */
'CIB1-U3-T04' => [
  'sub' => 'edad >= 18 && credencial', 'sub_aria' => 'edad mayor o igual que 18 y credencial',
  'cuerpo' => function () use ($C1, $tut) {
    $a = '<div class="setdef">' . tex('\\text{expresión lógica} \\;\\longrightarrow\\; \\text{verdadero (true) o falso (false)}', true) . '</div>' .
      st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Operadores relacionales', '<p>Comparan dos valores y producen un valor <b>lógico</b> (booleano).</p>' . tabla(['Matemáticas', 'PSeInt y Excel', 'Java', 'Significado'], [[tex('='), '<code>=</code>', '<code>==</code>', 'igual a'], [tex('\\ne'), '<code>&lt;&gt;</code>', '<code>!=</code>', 'distinto de'], [tex('<'), '<code>&lt;</code>', '<code>&lt;</code>', 'menor que'], [tex('>'), '<code>&gt;</code>', '<code>&gt;</code>', 'mayor que'], [tex('\\le'), '<code>&lt;=</code>', '<code>&lt;=</code>', 'menor o igual'], [tex('\\ge'), '<code>&gt;=</code>', '<code>&gt;=</code>', 'mayor o igual']]), $tut('java/nutsandbolts/op2.html', 'Equality, Relational, and Conditional Operators')),
        tarjeta('def', 'Operadores lógicos', '<p>Combinan valores lógicos; son las operaciones del álgebra de Boole de la Unidad 2.</p>' . tabla(['Boole', 'PSeInt', 'Java', 'Excel', 'Es verdadero cuando…'], [['<b class="op-not">NOT</b> ' . tex('\\overline{p}'), '<code>NO p</code>', '<code>!p</code>', '<code>NO(p)</code>', 'p es falso'], ['<b class="op-and">AND</b> ' . tex('p\\cdot q'), '<code>p Y q</code>', '<code>p &amp;&amp; q</code>', '<code>Y(p, q)</code>', 'ambos son verdaderos'], ['<b class="op-or">OR</b> ' . tex('p+q'), '<code>p O q</code>', '<code>p || q</code>', '<code>O(p, q)</code>', 'al menos uno es verdadero']]) . '<p class="mb-0 mt-2">En Java, <code>&amp;&amp;</code> y <code>||</code> son de <b>cortocircuito</b>: si el lado izquierdo ya decide el resultado, el derecho no se evalúa.</p>', $tut('java/nutsandbolts/op2.html', 'Equality, Relational, and Conditional Operators')),
      ]) .
      st('Jerarquía (precedencia) en Java') .
      tabla(['Prioridad', 'Operadores', 'Asociatividad'], [['1 (mayor)', '<code>( )</code> agrupación', '—'], ['2', '<code>!</code> &nbsp; <code>-</code> (unario)', 'derecha a izquierda'], ['3', '<code>*</code> &nbsp; <code>/</code> &nbsp; <code>%</code>', 'izquierda a derecha'], ['4', '<code>+</code> &nbsp; <code>-</code>', 'izquierda a derecha'], ['5', '<code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>', 'izquierda a derecha'], ['6', '<code>==</code> &nbsp; <code>!=</code>', 'izquierda a derecha'], ['7', '<code>&amp;&amp;</code>', 'izquierda a derecha'], ['8 (menor)', '<code>||</code>', 'izquierda a derecha']]) .
      '<p class="mx-nota">Tabla resumida de la precedencia de operadores del tutorial de Oracle. Como en el álgebra de Boole: primero NO, luego Y, al final O. Usa paréntesis cuando dudes.</p>' .
      ejemplo('ej-eval', 'Ejemplo interactivo: evaluar una expresión paso a paso', 'Escribe una expresión de Java y el valor de sus variables (por ejemplo <code>edad=17, credencial=true</code>). Cada paso resuelve la operación de mayor prioridad y el árbol muestra el orden. Tus datos se guardan en este navegador.',
        [campo('e', 'Expresión', 'edad >= 18 && credencial || acompañado', 'text', ['ancho' => '30ch']), campo('vars', 'Variables', 'edad=16, credencial=true, acompañado=true', 'text', ['ancho' => '30ch'])],
        '<div class="ev-linea" aria-live="polite"></div><figure class="mx-figura">' . svg('Árbol de la expresión en orden de evaluación', '0 0 640 300', 'mx-fig ev-arbol') . '</figure>', '', '',
        [['¿Puede votar?', ['e' => 'edad >= 18 && credencial', 'vars' => 'edad=17, credencial=true']], ['Adolescente', ['e' => 'edad >= 13 && edad <= 19', 'vars' => 'edad=15']], ['Con NO', ['e' => '!(x > 5) || y == 3', 'vars' => 'x=8, y=3']], ['Cortocircuito', ['e' => 'n != 0 && 10 / n > 2', 'vars' => 'n=0']]], 'Evaluar') .
      actividad('act-cond', '<p>Escribe en Java la condición que se pide. Se prueba con varios valores y se compara con la respuesta correcta.</p><div id="cond-reto"></div><form class="lab-form" id="cond-form" novalidate><label for="cond-in">Tu expresión<input id="cond-in" autocomplete="off" spellcheck="false" class="mx-ancho" style="--w:28ch"></label><button type="submit" class="btn-lab">Probar</button><button type="button" class="btn-lab btn-lab--sec" id="cond-otro">Otro reto</button></form><p class="lab-msg" id="cond-msg" role="alert"></p><div id="cond-tabla"></div>');
    return leccion('a7', 'Operadores', $C1, '7', $a, 7, null, 'Relacionales · lógicos · jerarquía · evaluación') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/operators.html', 'Operators'), $tut('java/nutsandbolts/op2.html', 'Equality, Relational, and Conditional Operators'), F('jls'), F('pseint')]);
  },
],

/* ===================== 3.5 ===================== */
'CIB1-U3-T05' => [
  'css' => ['cafe-excel.css'], 'js' => ['java-eval.js', 'cib1-u3.js', 'cafe-excel.js'],
  'sub' => 'Si … Entonces … SiNo … FinSi', 'sub_aria' => 'Si, entonces, si no, fin si',
  'cuerpo' => function () use ($C5, $psImc, $psHnc, $flujoFig, $fOMS, $fHNC, $fISO) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Condicional simple', '<p>Si la condición es verdadera se ejecuta un bloque; si es falsa no se hace nada y se continúa.</p><pre class="mini-pre">Si cal >= 6 Entonces\n\tEscribir "Aprobado"\nFinSi</pre><svg class="mx-fig fl-mini" data-mini="simple" role="img" aria-label="Diagrama de una condicional simple"></svg>'),
        tarjeta('def', 'Condicional doble', '<p>Dos caminos excluyentes: uno si la condición es verdadera y otro si es falsa.</p><pre class="mini-pre">Si n MOD 2 = 0 Entonces\n\tEscribir "Par"\nSiNo\n\tEscribir "Impar"\nFinSi</pre><svg class="mx-fig fl-mini" data-mini="doble" role="img" aria-label="Diagrama de una condicional doble"></svg>'),
        tarjeta('def', 'Condicionales anidadas', '<p>Una decisión dentro de otra; sirve para elegir entre <b>rangos</b> (interpretar tablas). La <b>sangría</b> muestra qué está dentro de qué.</p><pre class="mini-pre">Si d < 0 Entonces\n\tEscribir "Sin raíces reales"\nSiNo\n\tSi d = 0 Entonces\n\t\tEscribir "Una raíz"\n\tSiNo\n\t\tEscribir "Dos raíces"\n\tFinSi\nFinSi</pre>'),
        tarjeta('def', 'Condicional múltiple', '<p>Cuando la variable toma valores <b>atómicos</b> (un dígito, una opción de menú, una tecla), se elige el caso que coincide; <code>De Otro Modo</code> atiende los demás.</p><pre class="mini-pre">Segun opcion Hacer\n\t1: Escribir "Alta"\n\t2: Escribir "Baja"\n\tDe Otro Modo:\n\t\tEscribir "Inválida"\nFinSegun</pre>'),
      ]) .
      '<p>En el diagrama de flujo, la decisión es el <b>rombo</b> con dos salidas (Sí / No); en pseudocódigo, <code>Si … Entonces … SiNo … FinSi</code>.</p>' .
      st('La misma decisión en Excel') .
      '<div class="xl" id="xl-mini"><p>En Excel, «Si… Entonces… SiNo…» se escribe con una función: <code><b class="op-si">SI</b>(condición, si es verdadera, si es falsa)</code>. Las condiciones se unen con <b class="op-and">Y</b> (conjunción) o con <b class="op-or">O</b> (disyunción), y <b class="op-not">NO</b> invierte una.</p><p>Cambia los datos y compara: ¿cuándo dan resultados distintos?</p><div class="xl-in"><label>A2 · Calificación<input name="cal" type="number" min="0" max="10" step="0.1" value="7"></label><label>B2 · Asistencia (%)<input name="asi" type="number" min="0" max="100" value="70"></label></div><div class="xl-sal" aria-live="polite"></div><p class="mt-3 mb-0"><button type="button" class="btn-lab btn-lab--sec" data-gl-abre="conectivos">AND, OR y NOT en el glosario</button> El ejercicio final está en la <a href="u3-11-sentencias-condicionales-en-java.html#excel">3.11</a>.</p></div>' .
      st('Condicional anidada: índice de masa corporal') .
      '<p>El IMC es ' . tex('\\text{IMC}=\\dfrac{\\text{peso (kg)}}{\\text{estatura}^2\\ (\\text{m}^2)}') . '. Para personas adultas, la OMS considera sobrepeso un IMC ≥ 25 y obesidad un IMC ≥ 30; el intervalo 18.5 a 24.9 se considera normal y menos de 18.5, bajo peso. Es un indicador de población, no un diagnóstico individual.</p>' .
      codigo(3, 'IMC.psc (condicionales anidadas)', $psImc, "Peso (kg):\n> 70\nEstatura (m):\n> 1.75\nPeso normal", 'pseudo') .
      traza('ej-imc', 'Ejemplo interactivo: ruta de las decisiones', 'Cambia el peso y la estatura. La prueba de escritorio muestra qué condiciones se evalúan y qué rama del diagrama se recorre.',
        [campo('peso', 'peso (kg)', '70', 'number', ['step' => 'any', 'ancho' => '8ch']), campo('est', 'estatura (m)', '1.75', 'number', ['step' => 'any', 'ancho' => '8ch'])],
        codigo(3, 'IMC.psc (prueba de escritorio)', $psImc, null, 'pseudo'), [['70 kg, 1.75 m', ['peso' => '70', 'est' => '1.75']], ['50 kg, 1.70 m', ['peso' => '50', 'est' => '1.70']], ['85 kg, 1.68 m', ['peso' => '85', 'est' => '1.68']], ['98 kg, 1.65 m', ['peso' => '98', 'est' => '1.65']]], 'Ejecutar prueba de escritorio', $flujoFig('fl-imc', 'Diagrama de flujo del IMC con decisiones anidadas')) .
      st('Condicional múltiple: Hoy No Circula') .
      '<p>En la Ciudad de México y el Estado de México, los autos con holograma 1 o 2 descansan un día entre semana según el último dígito de la placa: 5 y 6 el lunes, 7 y 8 el martes, 3 y 4 el miércoles, 1 y 2 el jueves, 9 y 0 el viernes.</p>' .
      codigo(3, 'HoyNoCircula.psc (condicional múltiple)', $psHnc, "Último dígito de la placa:\n> 8\nNo circula el martes (engomado rosa)", 'pseudo') .
      actividad('act-disc', '<p>Ecuación ' . tex('ax^2+bx+c=0') . ': escribe los coeficientes y observa qué camino toma el algoritmo según el discriminante ' . tex('d=b^2-4ac') . '.</p><form class="lab-form" id="disc-form" novalidate>' . campo('a', 'a', '1', 'number', ['fid' => 'disc-a', 'step' => 'any', 'ancho' => '7ch']) . campo('b', 'b', '-3', 'number', ['fid' => 'disc-b', 'step' => 'any', 'ancho' => '7ch']) . campo('c', 'c', '2', 'number', ['fid' => 'disc-c', 'step' => 'any', 'ancho' => '7ch']) . '<button type="submit" class="btn-lab">Recorrer</button></form><div class="mx-resumen" id="disc-res" aria-live="polite"></div><figure class="mx-figura flujo-fig">' . svg('Diagrama de flujo del discriminante con la ruta recorrida', '0 0 400 500', 'mx-fig fl-svg', ' id="fl-disc"') . '</figure>');
    return leccion('a8', 'Condicionales', $C5, '8', $a, 8, null, 'Simple · doble · anidada · múltiple') .
      ejercicios() . fuentes([F('prog'), F('pseint'), $fISO, $fOMS, $fHNC, F('portal1')]);
  },
],

/* ===================== 3.6 ===================== */
'CIB1-U3-T06' => [
  'sub' => 'Mientras … Hacer · Repetir … Hasta Que · Para', 'sub_aria' => 'Mientras hacer, repetir hasta que, para',
  'cuerpo' => function () use ($C3, $psProm, $psPara, $psRep, $flujoFig) {
    $a = st('Conceptos y descripciones formales') .
      '<div class="ciclo-partes">' . tarjetas([
        tarjeta('def', '1. Valor inicial', '<p>Asignación que prepara la <b>variable de control</b> antes del ciclo: <code>i &lt;- 1</code>.</p>'),
        tarjeta('def', '2. Condición', '<p>Expresión booleana que se evalúa para decidir si se repite: <code>i &lt;= n</code>.</p>'),
        tarjeta('def', '3. Cuerpo', '<p>Sentencias que se repiten en cada <b>iteración</b>.</p>'),
        tarjeta('def', '4. Modificación de estado', '<p>Cambio de la variable de control para que algún día la condición sea falsa: <code>i &lt;- i + 1</code>. Sin ella el ciclo es <b>infinito</b>.</p>'),
      ], 2) . '</div>' .
      tarjetas([
        tarjeta('def', 'Contador', '<p>Variable que aumenta (o disminuye) una cantidad <b>fija</b> en cada iteración; cuenta cuántas veces ocurre algo. ' . tex('c\\leftarrow c+1') . '</p>'),
        tarjeta('def', 'Acumulador', '<p>Variable que suma (o multiplica) cantidades <b>variables</b>; se inicia en 0 para sumas o en 1 para productos. ' . tex('s\\leftarrow s+x') . '</p>'),
        tarjeta('def', 'Bandera (switch)', '<p>Variable <b>lógica</b> que recuerda si algo ocurrió; se inicia en Falso y cambia a Verdadero cuando sucede el evento (por ejemplo, «hay un reprobado»).</p>'),
      ], 3) .
      st('Los tres ciclos de PSeInt') .
      tabla(['Estructura', 'Se evalúa la condición…', 'Mínimo de repeticiones', 'Uso típico'], [['<code>Mientras c Hacer … FinMientras</code>', 'antes del cuerpo', '0', 'no se sabe cuántas veces'], ['<code>Repetir … Hasta Que c</code>', 'después del cuerpo (repite hasta que c sea verdadera)', '1', 'validar datos, menús'], ['<code>Para i &lt;- a Hasta b Con Paso p Hacer … FinPara</code>', 'antes de cada vuelta (control automático)', '0', 'número conocido de veces']]) .
      codigo(3, 'Promedio.psc (Mientras, contador y acumulador)', $psProm, "¿Cuántas calificaciones?\n> 3\nCalificación 1:\n> 8\nCalificación 2:\n> 9\nCalificación 3:\n> 10\nPromedio = 9", 'pseudo') .
      traza('ej-prom', 'Ejemplo interactivo: prueba de escritorio de un ciclo', 'Escribe las calificaciones separadas por comas. Observa cómo cambian el contador <code>i</code> y el acumulador <code>suma</code> en cada vuelta y cómo el diagrama regresa al rombo.',
        [campo('cals', 'Calificaciones', '8, 9, 10', 'text', ['ancho' => '18ch'])],
        codigo(3, 'Promedio.psc (prueba de escritorio)', $psProm, null, 'pseudo'), [['8, 9, 10', ['cals' => '8, 9, 10']], ['6, 7.5, 9, 10', ['cals' => '6, 7.5, 9, 10']], ['5', ['cals' => '5']]], 'Ejecutar prueba de escritorio', $flujoFig('fl-prom', 'Diagrama de flujo con ciclo Mientras')) .
      tarjetas([
        tarjeta('ej', 'Ciclo Para', codigo(3, 'TablaDel7.psc', $psPara, "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35", 'pseudo')),
        tarjeta('ej', 'Ciclo Repetir (validación)', codigo(3, 'ValidarEdad.psc', $psRep, "Edad (0 a 120):\n> -4\nEdad (0 a 120):\n> 16\nEdad registrada: 16", 'pseudo')),
      ]) .
      actividad('act-ccb', '<p>Escribe calificaciones separadas por comas. La tabla muestra, vuelta por vuelta, un <b>contador</b> de aprobados, un <b>acumulador</b> de la suma y una <b>bandera</b> que se enciende si hay algún reprobado (calificación menor que 6).</p><form class="lab-form" id="ccb-form" novalidate><label for="ccb-in">Calificaciones<input id="ccb-in" value="9, 5, 7, 10" autocomplete="off" class="mx-ancho" style="--w:20ch"></label><button type="submit" class="btn-lab">Recorrer</button></form><div id="ccb-res" aria-live="polite"></div>');
    return leccion('a9', 'Ciclos', $C3, '9', $a, 9, null, 'Inicio · condición · cuerpo · cambio · contador · acumulador · bandera') .
      ejercicios() . fuentes([F('prog'), F('pseint'), F('portal1')]);
  },
],

/* ===================== 3.7 ===================== */
'CIB1-U3-T07' => [
  'sub' => 'Escribe una vez, ejecútalo en cualquier lugar', 'sub_aria' => 'Escribe una vez, ejecútalo en cualquier lugar',
  'cuerpo' => function () use ($C1, $C2, $C4, $fWP, $fHist, $fAho, $fSomm, $fTiobe, $fJvm, $tut) {
    $a10 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Lenguaje de programación', '<p>Notación formal para escribir programas: tiene un <b>léxico</b> (las palabras o <i>tokens</i> válidos: palabras reservadas, identificadores, literales, operadores y separadores), una <b>sintaxis</b> (reglas para combinarlos) y una <b>semántica</b> (el significado de cada construcción).</p>', F('jls')),
        tarjeta('def', 'Código fuente, objeto y máquina', lista(['<b>Código fuente:</b> el texto que escribe la persona programadora (<code>Hola.java</code>).', '<b>Código objeto:</b> resultado de traducir el fuente; aún no es un programa completo listo para ejecutarse (en Java: el <i>bytecode</i> <code>Hola.class</code>).', '<b>Código máquina:</b> instrucciones binarias que ejecuta directamente el procesador.']), $fAho),
        tarjeta('def', 'Compilador e intérprete', '<p>Un <b>compilador</b> traduce todo el programa fuente a otro lenguaje (objeto o máquina) <i>antes</i> de ejecutarlo e informa los errores encontrados. Un <b>intérprete</b> ejecuta las instrucciones del programa directamente, una a una, sin producir un archivo traducido. Java combina ambos: compila a bytecode y la máquina virtual lo interpreta (y compila «justo a tiempo» las partes más usadas).</p>', $fAho . ' ' . $fJvm),
        tarjeta('def', 'Paradigmas de programación', tabla(['Paradigma', 'Idea', 'Lenguajes'], [['Imperativo / estructurado', 'secuencia de órdenes que cambian variables; secuencia, decisión y repetición', 'C, Pascal'], ['Orientado a objetos', 'objetos con atributos y métodos que colaboran', 'Java, C#, Python'], ['Funcional', 'composición de funciones sin cambiar el estado', 'Haskell, Lisp'], ['Lógico', 'hechos y reglas; la máquina deduce', 'Prolog']])),
        tarjeta('def', 'Requerimientos funcionales y no funcionales', '<p><b>Funcionales:</b> lo que el sistema debe <b>hacer</b> («calcular el promedio de un grupo»). <b>No funcionales:</b> restricciones o cualidades de <b>cómo</b> lo hace: rendimiento, seguridad, portabilidad, facilidad de uso («responder en menos de un segundo», «funcionar en Windows y Linux»).</p>', $fSomm),
        tarjeta('ctx', 'Lenguajes más utilizados', '<p>Su popularidad se mide con índices públicos que se actualizan periódicamente, como el índice TIOBE (búsquedas en la web) o la encuesta anual de Stack Overflow. En los años recientes aparecen en los primeros lugares Python, C, C++, Java, C# y JavaScript; consulta las fuentes para ver la clasificación vigente.</p>', $fTiobe),
      ]) .
      st('Línea del tiempo de los lenguajes de programación') .
      '<p>Toca un lenguaje para conocer su historia y ver su programa «Hola mundo» ejecutándose en una consola simulada. Las insignias son marcas tipográficas propias de esta página (no son los logotipos oficiales).</p>' .
      '<div class="lgt" id="lgt"><div class="lgt__fondo" aria-hidden="true"><i></i><i></i><i></i><i></i></div><ol class="lgt__riel" id="lgt-riel" aria-label="Lenguajes de programación en orden cronológico"></ol></div>' .
      '<p class="cita">Fechas: ' . enlace('https://es.wikipedia.org/wiki/Anexo:Cronolog%C3%ADa_de_los_lenguajes_de_programaci%C3%B3n', 'Wikipedia: Cronología de los lenguajes de programación') . ' y ' . enlace('https://en.wikipedia.org/wiki/History_of_programming_languages', '«History of programming languages»') . '; programas: ' . enlace('https://en.wikipedia.org/wiki/%22Hello,_World!%22_program', '«"Hello, World!" program»') . '.</p>' .
      ejemplo('ej-lex', 'Ejemplo interactivo: análisis léxico de una línea de Java', 'Escribe una línea de código. El primer paso de un compilador la separa en <i>tokens</i> y clasifica cada uno según la especificación del lenguaje (JLS, capítulo 3).',
        [campo('l', 'Línea de Java', 'int total = precio * 2 + 15;', 'text', ['ancho' => '32ch'])], '<div id="lex-tokens" class="lex-tokens" aria-live="polite"></div>', '', '',
        [['Declaración', ['l' => 'int total = precio * 2 + 15;']], ['Impresión', ['l' => 'System.out.println("Hola");']], ['Condición', ['l' => 'if (edad >= 18 && credencial) votar = true;']]], 'Analizar');
    $a11 = conceptos('Historia de Java') .
      '<div class="ltiempo" id="ltiempo" role="group" aria-label="Momentos de la historia de Java"></div><div id="hito" class="mx-resumen" aria-live="polite"></div>' .
      tarjeta('ctx', null, '<p>Java nació en <b>Sun Microsystems</b> dentro del «Green Project» (1991), cuyo equipo encabezaba <b>James Gosling</b>. El lenguaje se llamó primero <b>Oak</b> y cambió a <b>Java</b> porque el nombre ya estaba registrado. Sun lo presentó públicamente en mayo de 1995 y liberó el <b>JDK 1.0</b> en enero de 1996. Oracle adquirió Sun en 2010 y desde entonces mantiene Java; el desarrollo del JDK es abierto en el proyecto OpenJDK.</p>', $fHist) .
      '<p class="cita">Fuente: ' . $fHist . '</p>' .
      ejemplo('ej-jver', 'Ejemplo interactivo: Java en el tiempo', 'Elige una versión de Java. Los pasos muestran cuándo apareció, su novedad principal, un ejemplo de código y por qué importa. Tu elección se guarda en este navegador.',
        [campo('v', 'Versión', [['j10','JDK 1.0 (1996]'],
  ['j5','J2SE 5.0 (2004]'],
  ['j8','Java SE 8 (2014]'],
  ['j11','Java SE 11 (2018, LTS]'],
  ['j17','Java SE 17 (2021, LTS]'],
  ['j21','Java SE 21 (2023, LTS]']], 'select')],
        '<figure class="mx-figura">' . svg('Línea de versiones de Java con la elegida resaltada', '0 0 640 170') . '</figure>', '', '', null, 'Mostrar');
    $a12 = conceptos('Características (libro blanco de Java, 1996)') .
      '<p>Gosling y McGilton describieron Java como un lenguaje <i>simple, orientado a objetos y familiar; robusto y seguro; de arquitectura neutral y portable; de alto rendimiento; interpretado, con hilos (multitarea) y dinámico</i>. El programa de la asignatura destaca las siguientes:</p>' .
      '<div class="gate-cat" id="carac">' . implode('', array_map(function ($c) { return '<article class="gate-card carac" tabindex="0"><h4>' . $c[0] . '</h4><p>' . $c[1] . '</p></article>'; }, [
        ['Arquitectura neutral', 'El compilador genera <i>bytecode</i>, un formato que no depende del procesador; cualquier máquina con JVM lo ejecuta («escribe una vez, ejecuta en cualquier lugar»).'],
        ['Orientado a objetos', 'Los programas se organizan en clases y objetos (tema de Cibernética II).'],
        ['Amplio conjunto de bibliotecas', 'La API estándar trae miles de clases listas: <code>Scanner</code>, <code>Math</code>, <code>String</code>, colecciones, red, interfaces gráficas.'],
        ['Interpretado', 'La JVM ejecuta el bytecode; con compilación «justo a tiempo» (JIT) logra buen rendimiento.'],
        ['Robusto', 'Verificación de tipos estricta al compilar, sin aritmética de apuntadores y con recolección automática de basura (memoria).'],
        ['Distribuido', 'Incluye bibliotecas para trabajar en red (URL, sockets) como si fueran archivos locales.'],
      ])) . '</div>' .
      st('Tipos de aplicaciones') . lista(['<b>De consola:</b> leen y escriben texto (esta unidad).', '<b>De escritorio con interfaz gráfica:</b> Swing o JavaFX (Cibernética II, Unidad 4).', '<b>Web y de servidor:</b> servicios y aplicaciones empresariales.', '<b>Móviles:</b> Android usa Java (y Kotlin) para sus aplicaciones.', '<b>Embebidas:</b> tarjetas inteligentes y dispositivos.']) .
      explora('lab-jvm', 'Animación: de Hola.java a cualquier computadora', '<p>Pulsa los botones para seguir el camino del programa.</p><div class="mx-chips" role="group" aria-label="Etapas"><button type="button" class="chipx" data-jvm="0">1. Escribir</button><button type="button" class="chipx" data-jvm="1">2. Compilar (javac)</button><button type="button" class="chipx" data-jvm="2">3. Ejecutar (java)</button></div>' . svg('Camino de Hola.java a bytecode y a tres sistemas operativos', '0 0 640 260', 'mx-fig', ' id="jvm-svg"') . '<p class="mx-resumen" id="jvm-txt" aria-live="polite"></p>') .
      '<p class="cita">Fuente: ' . $fWP . '</p>' .
      ejemplo('ej-carac', 'Ejemplo interactivo: ¿qué característica de Java se aplica?', 'Elige una situación. Los pasos muestran el código, identifican la característica del libro blanco y explican por qué. Tu elección se guarda en este navegador.',
        [campo('s', 'Situación', [['neutral','El mismo Hola.class corre en Windows y en Linux'],
  ['robusto','Asignar un texto a una variable int'],
  ['biblio','Leer un número del teclado y sacar su raíz'],
  ['objetos','Crear dos alumnos con nombre y promedio'],
  ['interp','La JVM ejecuta el bytecode'],
  ['distrib','Leer una página web desde un programa']], 'select')],
        '<figure class="mx-figura">' . svg('Mapa de los pasos del ejemplo', '0 0 640 260') . '</figure>', '', '', null, 'Identificar');
    return leccion('a10', '10. Lenguajes', $C1, '10', $a10, 10, null, 'Léxico · sintaxis · fuente · objeto · máquina · compilador · intérprete') .
      leccion('a11', '11. Historia', $C2, '11', $a11, 11, null, 'Green Project · Oak · Sun · Oracle') .
      leccion('a12', '12. Características', $C4, '12', $a12, 12, null, 'Arquitectura neutral · objetos · bibliotecas · interpretado · robusto · distribuido') .
      ejercicios() . fuentes([F('prog'), $fWP, $fHist, F('jls'), $fJvm, $fAho, $fSomm, $fTiobe, $tut('getStarted/intro/definition.html', 'About the Java Technology')]);
  },
],

/* ===================== 3.8 ===================== */
'CIB1-U3-T08' => [
  'sub' => 'javac Hola.java → java Hola', 'sub_aria' => 'javac Hola punto java, luego java Hola',
  'cuerpo' => function () use ($C2, $jHola, $jCaratula, $jPrint, $fJavac, $fJvm, $tut, $api) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'JDK (Java Development Kit)', '<p>Kit de desarrollo: incluye el compilador <code>javac</code>, el lanzador <code>java</code>, el generador de documentación <code>javadoc</code>, otras herramientas, la biblioteca estándar y la máquina virtual. Es lo que se instala para <b>programar</b>.</p>', $fJavac),
        tarjeta('def', 'JVM (Java Virtual Machine)', '<p>Máquina abstracta que carga, verifica y ejecuta el <i>bytecode</i> de los archivos <code>.class</code>. Hay una JVM para cada sistema operativo; por eso el mismo <code>.class</code> funciona en Windows, macOS o Linux.</p>', $fJvm),
        tarjeta('def', 'IDE (entorno de desarrollo integrado)', '<p>Programa que reúne editor con resaltado, compilación, ejecución y depuración en una sola ventana: BlueJ, NetBeans, Eclipse, Visual Studio Code, JCreator o Replit (en línea). En tableta o teléfono: Jvdroid o Dcoder.</p>'),
      ], 3) .
      '<figure class="mx-figura"><svg class="mx-fig" id="jdk-svg" viewBox="0 0 640 230" role="img" aria-label="El JDK contiene herramientas como javac y la JVM con la biblioteca estándar"></svg></figure>' .
      st('Pasos para implementar un programa') .
      '<ol class="etapas"><li><b>Crear un proyecto</b><span>En el IDE: Archivo → Nuevo proyecto (Java). El IDE crea la carpeta del proyecto.</span></li><li><b>Declarar la clase</b><span><code>public class HolaMundo { … }</code>. El archivo debe llamarse igual que la clase pública: <code>HolaMundo.java</code>.</span></li><li><b>Escribir el método main</b><span><code>public static void main(String[] args)</code> es el punto donde inicia la ejecución.</span></li><li><b>Compilar</b><span><code>javac HolaMundo.java</code> genera <code>HolaMundo.class</code> (bytecode).</span></li><li><b>Ejecutar</b><span><code>java HolaMundo</code> hace que la JVM ejecute el bytecode.</span></li></ol>' .
      codigo(3, 'HolaMundo.java', $jHola, '¡Hola, mundo!') .
      tarjetas([
        tarjeta('def', '<code>System.out.println</code>', '<p>Muestra su argumento en la consola y después <b>salta de línea</b>. Sin argumento, solo salta de línea.</p>', $api('java/io/PrintStream.html', 'PrintStream')),
        tarjeta('def', '<code>System.out.print</code>', '<p>Muestra su argumento y <b>deja el cursor en la misma línea</b>; lo siguiente se escribe a continuación. <code>\\n</code> dentro de un texto es un salto de línea y <code>\\t</code> un tabulador.</p>'),
      ]) .
      codigo(3, 'Caratula.java (print y println)', $jCaratula, "Universidad Nacional Autónoma de México\nColegio de Ciencias y Humanidades\nMateria: Cibernética y Computación I\nUnidad 3\nGrupo: 301\tTurno: matutino") .
      traza('ej-print', 'Ejemplo interactivo: ¿print o println?', 'Escribe hasta tres textos y elige el método de cada uno. El código se actualiza y la ejecución muestra dónde queda el cursor.',
        [campo('t1', 'Texto 1', 'Nombre: ', 'text', ['ancho' => '14ch']), campo('m1', 'Método 1', [['print', 'print'], ['println', 'println']], 'select'), campo('t2', 'Texto 2', 'Ana', 'text', ['ancho' => '14ch']), campo('m2', 'Método 2', [['println', 'println'], ['print', 'print']], 'select'), campo('t3', 'Texto 3', 'Grupo 301', 'text', ['ancho' => '14ch']), campo('m3', 'Método 3', [['println', 'println'], ['print', 'print']], 'select')],
        codigo(3, 'Salida.java (lo construyes tú)', $jPrint), null, 'Ejecutar') .
      st('Errores sintácticos y lógicos') . tarjetas([
        tarjeta('alerta', 'Error sintáctico', '<p>Viola las reglas del lenguaje; el <b>compilador lo detecta</b> y no genera el <code>.class</code>. Ejemplo: falta el punto y coma.</p><pre class="mini-pre">Errores.java:3: error: \';\' expected\n        System.out.println("Hola")\n                                  ^\n1 error</pre>'),
        tarjeta('alerta', 'Error lógico', '<p>El programa compila y se ejecuta, pero el <b>resultado es incorrecto</b> porque el algoritmo está mal. Ejemplo: promedio <code>a + b / 2</code> en lugar de <code>(a + b) / 2</code>. Se descubre con la <b>prueba de escritorio</b>.</p>'),
      ]) .
      actividad('act-err', '<p>¿Qué tipo de error tiene cada fragmento? Elige y revisa.</p><div id="err-lista"></div><button type="button" class="btn-lab" id="err-rev">Revisar</button><p class="lab-msg" id="err-msg" role="alert"></p>');
    return leccion('a13', 'Entorno', $C2, '13', $a, 13, null, 'JDK · JVM · IDE · clase · main · print/println · errores') .
      ejercicios() . fuentes([F('prog'), $fJavac, $fJvm, $tut('getStarted/application/index.html', 'The "Hello World!" Application'), $api('java/io/PrintStream.html', 'PrintStream'), F('jls')]);
  },
],

/* ===================== 3.9 ===================== */
'CIB1-U3-T09' => [
  'sub' => '17 / 5 = 3 · 17 % 5 = 2 · 17 / 2.0 = 8.5', 'sub_aria' => '17 entre 5 es 3, 17 módulo 5 es 2, 17 entre 2.0 es 8.5',
  'cuerpo' => function () use ($C4, $jOper, $jMath, $tut, $api) {
    $a = '<div class="setdef">' . tex('\\underbrace{\\texttt{area}}_{\\text{variable}} \\;\\texttt{=}\\; \\underbrace{\\texttt{base * altura / 2}}_{\\text{expresión}}', true) . '</div>' .
      st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Asignación', '<p>El operador <code>=</code> evalúa primero la expresión de la derecha y guarda el resultado en la variable de la izquierda. No es una igualdad matemática: <code>x = x + 1;</code> significa «el nuevo valor de x es el anterior más 1». Formas abreviadas: <code>x += 3;</code> <code>x++;</code> <code>x--;</code></p>', $tut('java/nutsandbolts/op1.html', 'Assignment, Arithmetic, and Unary Operators')),
        tarjeta('def', 'Operadores aritméticos', tabla(['Java', 'Operación', 'Ejemplo', 'Resultado'], [['<code>+</code>', 'suma (y concatenación con texto)', '<code>7 + 2</code>', '9'], ['<code>-</code>', 'resta', '<code>7 - 2</code>', '5'], ['<code>*</code>', 'multiplicación', '<code>7 * 2</code>', '14'], ['<code>/</code>', 'división', '<code>7 / 2</code> · <code>7 / 2.0</code>', '3 · 3.5'], ['<code>%</code>', 'residuo (módulo)', '<code>7 % 2</code>', '1']])),
        tarjeta('alerta', 'División entera', '<p>Si los <b>dos</b> operandos son enteros, <code>/</code> descarta la parte decimal (trunca hacia cero): <code>17 / 5</code> vale <code>3</code>. Si al menos uno es <code>double</code>, el resultado es <code>double</code>: <code>17 / 5.0</code> vale <code>3.4</code>. Dividir un entero entre 0 lanza <code>ArithmeticException</code>.</p>', F('jls')),
        tarjeta('def', 'Jerarquía y evaluación', '<p>Primero paréntesis; luego <code>*</code>, <code>/</code>, <code>%</code>; al final <code>+</code> y <code>-</code>. Con la misma prioridad se evalúa de <b>izquierda a derecha</b>. Así, ' . tex('\\dfrac{a+b}{2}') . ' se escribe <code>(a + b) / 2</code>.</p>', $tut('java/nutsandbolts/operators.html', 'Operators')),
      ]) .
      st('Funciones de la clase Math') .
      tabla(['Método', 'Calcula', 'Ejemplo', 'Resultado'], [['<code>Math.sqrt(x)</code>', tex('\\sqrt{x}'), '<code>Math.sqrt(16)</code>', '4.0'], ['<code>Math.pow(a, b)</code>', tex('a^b'), '<code>Math.pow(2, 10)</code>', '1024.0'], ['<code>Math.abs(x)</code>', tex('|x|'), '<code>Math.abs(-7)</code>', '7'], ['<code>Math.max(a, b)</code> / <code>min</code>', 'mayor / menor', '<code>Math.max(4, 9)</code>', '9'], ['<code>Math.round(x)</code>', 'redondeo al entero más cercano', '<code>Math.round(2.5)</code>', '3'], ['<code>Math.ceil(x)</code> / <code>floor</code>', 'techo / piso', '<code>Math.ceil(2.1)</code>', '3.0'], ['<code>Math.PI</code>', tex('\\pi'), '<code>Math.PI</code>', '3.141592653589793']]) .
      '<p class="mx-nota">Valores tomados de la especificación de <code>java.lang.Math</code>: <code>sqrt</code>, <code>pow</code>, <code>ceil</code> y <code>floor</code> devuelven <code>double</code>; <code>Math.round(double)</code> devuelve <code>long</code>.</p>' .
      codigo(3, 'Operaciones.java', $jOper, "22\n3\n2\n8.5\n14\n20\na + b = 175\na + b = 22") .
      '<p class="mx-nota">La penúltima línea muestra «175» porque <code>"a + b = " + a</code> ya es texto y después se le pega <code>b</code>. Con paréntesis se suma primero.</p>' .
      codigo(3, 'Formulas.java (clase Math)', $jMath, "d = 1.0\nx1 = 2.0, x2 = 1.0\n1024.0\n7\n9\n3\n-2\n3.141592653589793") .
      ejemplo('ej-eval', 'Ejemplo interactivo: evaluar una expresión aritmética', 'Escribe una expresión de Java (puedes usar <code>Math</code>) y el valor de las variables. Cada paso resuelve la operación de mayor prioridad, indica el tipo del resultado y el árbol muestra el orden.',
        [campo('e', 'Expresión', '(a + b) / 2 + a % 3 * 2', 'text', ['ancho' => '30ch']), campo('vars', 'Variables', 'a=7, b=4', 'text', ['ancho' => '30ch'])],
        '<div class="ev-linea" aria-live="polite"></div><figure class="mx-figura">' . svg('Árbol de la expresión en orden de evaluación', '0 0 640 300', 'mx-fig ev-arbol') . '</figure>', '', '',
        [['Promedio entero', ['e' => '(a + b) / 2', 'vars' => 'a=7, b=4']], ['Promedio real', ['e' => '(a + b) / 2.0', 'vars' => 'a=7, b=4']], ['Hipotenusa', ['e' => 'Math.sqrt(Math.pow(x, 2) + Math.pow(y, 2))', 'vars' => 'x=3, y=4']], ['Sin paréntesis', ['e' => 'a + b / 2', 'vars' => 'a=7, b=4']], ['Área del círculo', ['e' => 'Math.PI * r * r', 'vars' => 'r=2.5']]], 'Evaluar') .
      actividad('act-form', '<p>Traduce la fórmula a una expresión de Java. Se prueba con varios valores de las variables.</p><div id="form-reto"></div><form class="lab-form" id="form-form" novalidate><label for="form-in">Expresión en Java<input id="form-in" autocomplete="off" spellcheck="false" class="mx-ancho" style="--w:30ch"></label><button type="submit" class="btn-lab">Probar</button><button type="button" class="btn-lab btn-lab--sec" id="form-otro">Otra fórmula</button></form><p class="lab-msg" id="form-msg" role="alert"></p><div id="form-tabla"></div>');
    return leccion('a14', 'Aritmética', $C4, '14', $a, 14, null, 'Asignación · operadores · jerarquía · Math') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/op1.html', 'Assignment, Arithmetic, and Unary Operators'), $tut('java/nutsandbolts/operators.html', 'Operators'), $api('java/lang/Math.html', 'Math'), F('jls')]);
  },
],

/* ===================== 3.10 ===================== */
'CIB1-U3-T10' => [
  'sub' => 'Scanner sc = new Scanner(System.in);', 'sub_aria' => 'Scanner sc igual a new Scanner de System punto in',
  'cuerpo' => function () use ($C5, $jArea, $jDatos, $tut, $api) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Entrada estándar y la clase Scanner', '<p><code>System.in</code> es la <b>entrada estándar</b> (el teclado en la consola). La clase <code>java.util.Scanner</code> la divide en <i>tokens</i> separados por espacios o saltos de línea y los convierte al tipo pedido.</p>' . lista(['<b>Importar:</b> <code>import java.util.Scanner;</code> (antes de la clase).', '<b>Instanciar</b> (crear el objeto): <code>Scanner sc = new Scanner(System.in);</code>', '<b>Leer:</b> <code>int n = sc.nextInt();</code>']), $api('java/util/Scanner.html', 'Scanner')),
        tarjeta('def', 'Métodos principales', tabla(['Método', 'Lee', 'Devuelve'], [['<code>nextByte()</code> · <code>nextShort()</code>', 'entero', '<code>byte</code> · <code>short</code>'], ['<code>nextInt()</code> · <code>nextLong()</code>', 'entero', '<code>int</code> · <code>long</code>'], ['<code>nextFloat()</code> · <code>nextDouble()</code>', 'número real', '<code>float</code> · <code>double</code>'], ['<code>nextBoolean()</code>', '<code>true</code>/<code>false</code>', '<code>boolean</code>'], ['<code>next()</code>', 'una palabra', '<code>String</code>'], ['<code>nextLine()</code>', 'el resto de la línea', '<code>String</code>']]) . '<p class="mb-0 mt-2">No existe <code>nextChar()</code>: se usa <code>sc.next().charAt(0)</code>.</p>', $api('java/util/Scanner.html', 'Scanner')),
      ]) .
      st('Tipos de datos primitivos') .
      tabla(['Tipo', 'Bits', 'Rango o valores', 'Ejemplo de uso'], [['<code>byte</code>', '8', '−128 a 127', 'edad'], ['<code>short</code>', '16', '−32 768 a 32 767', 'año'], ['<code>int</code>', '32', '−2 147 483 648 a 2 147 483 647', 'población de una ciudad'], ['<code>long</code>', '64', tex('-2^{63}') . ' a ' . tex('2^{63}-1'), 'población mundial'], ['<code>float</code>', '32', 'real, unos 7 dígitos significativos', 'temperatura'], ['<code>double</code>', '64', 'real, unos 15 a 16 dígitos significativos', 'promedio, distancia'], ['<code>boolean</code>', '—', '<code>true</code> o <code>false</code>', '¿es regular?'], ['<code>char</code>', '16', 'un carácter Unicode', 'grupo «B»']]) .
      '<p class="mx-nota">Java siempre usa enteros <b>con signo</b>. Elegir el tipo más pequeño que alcanza (por ejemplo <code>byte</code> para una edad) ahorra memoria cuando hay muchos datos.</p>' .
      codigo(3, 'AreaTriangulo.java', $jArea, "Base: 6\nAltura: 4\nÁrea = 12.0") .
      '<p class="mx-nota">En la salida esperada, lo que escribe la persona usuaria aparece después de cada mensaje (6 y 4). <code>nextDouble()</code> usa la configuración regional del equipo: en español de México el separador decimal es el punto (<code>2.5</code>).</p>' .
      traza('ej-area', 'Ejemplo interactivo: lectura con Scanner paso a paso', 'Escribe lo que teclearía la persona usuaria. La prueba de escritorio muestra cómo cada <code>nextDouble()</code> espera un dato y lo guarda en la memoria.',
        [campo('base', 'Teclea la base', '6', 'number', ['step' => 'any', 'ancho' => '8ch']), campo('altura', 'Teclea la altura', '4', 'number', ['step' => 'any', 'ancho' => '8ch'])],
        codigo(3, 'AreaTriangulo.java (prueba de escritorio)', $jArea), [['6 y 4', ['base' => '6', 'altura' => '4']], ['5 y 3', ['base' => '5', 'altura' => '3']], ['2.5 y 8', ['base' => '2.5', 'altura' => '8']]]) .
      codigo(3, 'DatosAlumno.java (varios tipos)', $jDatos, "Nombre: Ana López\nEdad: 16\nPromedio: 9.2\n¿Es regular? (true/false): true\nGrupo (letra): B\nAna López, 16 años, promedio 9.2\nRegular: true · Grupo B") .
      tarjeta('alerta', 'Cuidado: nextInt() seguido de nextLine()', '<p><code>nextInt()</code> lee el número pero <b>deja el salto de línea</b> en la entrada; un <code>nextLine()</code> inmediato devuelve una cadena vacía. Por eso en <code>DatosAlumno</code> el nombre se lee <b>primero</b>. Otra solución es llamar un <code>sc.nextLine();</code> extra para «limpiar» la línea.</p>', $api('java/util/Scanner.html', 'Scanner')) .
      actividad('act-tipo', '<p>Elige el tipo primitivo <b>más pequeño</b> que sirve para cada dato y revisa.</p><div id="tipo-lista"></div><button type="button" class="btn-lab" id="tipo-rev">Revisar</button><p class="lab-msg" id="tipo-msg" role="alert"></p>');
    return leccion('a15', 'Scanner', $C5, '15', $a, 15, null, 'System.in · Scanner · next… · tipos primitivos') .
      ejercicios() . fuentes([F('prog'), $api('java/util/Scanner.html', 'Scanner'), $tut('essential/io/scanning.html', 'Scanning'), $tut('java/nutsandbolts/datatypes.html', 'Primitive Data Types'), F('jls')]);
  },
],

/* ===================== 3.11 ===================== */
'CIB1-U3-T11' => [
  'css' => ['cafe-excel.css'], 'js' => ['java-eval.js', 'cib1-u3.js', 'cafe-excel.js'],
  'sub' => 'if · if-else · if-else-if · switch', 'sub_aria' => 'if, if else, if else if, switch',
  'cuerpo' => function () use ($C1, $jPar, $jImc, $jSwitch, $tut, $fOMS, $fHNC) {
    $a = st('Conceptos y descripciones formales') .
      tabla(['Pseudocódigo (PSeInt)', 'Java', 'Excel', 'Uso'], [
        ['<code>Si c Entonces … FinSi</code>', '<code>if (c) { … }</code>', '<code>=SI(c, a, "")</code>', 'simple'],
        ['<code>Si c Entonces … SiNo … FinSi</code>', '<code>if (c) { … } else { … }</code>', '<code>=SI(c, a, b)</code>', 'doble'],
        ['<code>Si … SiNo Si … FinSi FinSi</code>', '<code>if (c1) { … } else if (c2) { … } else { … }</code>', '<code>=SI(c1, a, SI(c2, b, d))</code>', 'anidada / rangos'],
        ['<code>Segun x Hacer … FinSegun</code>', '<code>switch (x) { case v: … break; default: … }</code>', '—', 'múltiple (valores atómicos)'],
      ]) .
      tarjetas([
        tarjeta('def', 'Sentencias y bloques', '<p>Una <b>sentencia simple</b> termina en <code>;</code>. Un <b>bloque</b> <code>{ … }</code> agrupa varias sentencias y cuenta como una sola. La condición del <code>if</code> va entre paréntesis y debe ser <code>boolean</code>.</p>', $tut('java/nutsandbolts/if.html', 'The if-then and if-then-else Statements')),
        tarjeta('alerta', 'La sentencia nula', '<p>Un <code>;</code> solo es una <b>sentencia vacía</b>. En <code>if (n &gt; 0); System.out.println("positivo");</code> el <code>if</code> controla la sentencia vacía y el mensaje se imprime <b>siempre</b>. Usa llaves y no pongas <code>;</code> después del paréntesis.</p>', F('jls')),
        tarjeta('def', 'switch y break', '<p><code>switch</code> compara la expresión con cada <code>case</code> (enteros, <code>char</code>, <code>String</code> o enumeraciones). Al encontrar coincidencia ejecuta desde ahí <b>hasta un <code>break</code></b>; si falta, «se cae» al siguiente caso. <code>default</code> atiende cualquier otro valor.</p>', $tut('java/nutsandbolts/switch.html', 'The switch Statement')),
      ], 3) .
      codigo(3, 'ParImpar.java (if-else)', $jPar, "Número entero: 7\n7 es impar") .
      codigo(3, 'Imc.java (if-else-if)', $jImc, "Peso (kg): 70\nEstatura (m): 1.75\nPeso normal") .
      traza('ej-imcj', 'Ejemplo interactivo: ¿qué rama se ejecuta?', 'Cambia los datos. La prueba de escritorio recorre el programa y muestra qué condiciones se evalúan y cuáles se saltan.',
        [campo('peso', 'Teclea el peso', '70', 'number', ['step' => 'any', 'ancho' => '8ch']), campo('est', 'Teclea la estatura', '1.75', 'number', ['step' => 'any', 'ancho' => '8ch'])],
        codigo(3, 'Imc.java (prueba de escritorio)', $jImc), [['70 y 1.75', ['peso' => '70', 'est' => '1.75']], ['50 y 1.70', ['peso' => '50', 'est' => '1.70']], ['85 y 1.68', ['peso' => '85', 'est' => '1.68']], ['98 y 1.65', ['peso' => '98', 'est' => '1.65']]]) .
      codigo(3, 'NoCircula.java (switch)', $jSwitch, "Último dígito de la placa: 8\nMartes · engomado rosa") .
      actividad('act-break', '<p>Escribe un dígito y activa o desactiva los <code>break</code> del programa <code>NoCircula</code> para ver el efecto «cascada».</p><form class="lab-form" id="brk-form" novalidate>' . campo('d', 'Dígito', '5', 'number', ['fid' => 'brk-d', 'min' => '0', 'max' => '9', 'ancho' => '6ch']) . '<label class="mx-check"><input type="checkbox" id="brk-sin"> Quitar todos los <code>break</code></label><button type="submit" class="btn-lab">Ejecutar</button></form><pre class="traza-consola" id="brk-out" aria-live="polite"></pre>');
    $cafe = '<p>Antes de escribir una fórmula conviene ver el camino. Toca una pregunta del diagrama, o su celda en la hoja, para cambiar entre Sí y No.</p><div class="xl" id="cafe"><div class="xl-dos"><figure class="m-0">' . svg('Diagrama de flujo: quieres café, tienes azúcar, tienes taza, tienes cuchara', '0 0 460 660', 'mx-fig', ' id="cafe-flujo"') . '</figure>' .
      '<div><div class="xl-pasos" role="group" aria-label="Pasos en Excel"></div><h4 class="xl-tit" aria-live="polite"></h4><p class="xl-exp"></p><div class="xl-barra"></div><table class="xl-hoja"></table><div class="xl-sal" aria-live="polite"></div><div class="xl-ir"><button type="button" data-ir="-1">Anterior</button><button type="button" data-ir="1">Siguiente</button></div></div></div></div>';
    $excel = leccion('excel', 'Ejercicio en Excel', '#1D6F42', '▦', st('Primero: ¿ya puedo preparar un café?') . $cafe . st('Después: las calificaciones de un grupo') . '<p><b>Problema.</b> Un profesor registra en Excel la calificación final, el porcentaje de asistencia y si cada alumno entregó el proyecto. Con <b>operadores relacionales</b> (<code>&gt;=</code>, <code>&lt;</code>, <code>=</code>, <code>&lt;&gt;</code>) y las funciones <b>lógicas</b> <code>Y</code>, <code>O</code>, <code>NO</code> y <code>SI</code>, calcula para cada alumno:</p>' . lista(['<b>E · ¿Aprueba?</b> Verdadero si la calificación es al menos 6 <b>y</b> la asistencia es al menos 80 %.', '<b>F · ¿Tiene extraordinario?</b> Verdadero si <b>no</b> aprueba <b>y</b> su asistencia es al menos 50 %.', '<b>G · ¿Mención?</b> Verdadero si la calificación es al menos 9, <b>o</b> si es al menos 8.5 <b>y</b> entregó el proyecto.', '<b>H · Estado:</b> «Aprobado», «Extraordinario» o «Recursa».']) . '<p class="mb-1">Captura estos datos a partir de la celda A1 (la fila 1 lleva los encabezados):</p>' . tabla(['Fila', 'A · Alumno', 'B · Calificación', 'C · Asistencia (%)', 'D · Proyecto'], array (
  0 => 
  array (
    0 => '<b>2</b>',
    1 => 'Ana',
    2 => '9.2',
    3 => 95,
    4 => 'SI',
  ),
  1 => 
  array (
    0 => '<b>3</b>',
    1 => 'Luis',
    2 => '5.5',
    3 => 90,
    4 => 'SI',
  ),
  2 => 
  array (
    0 => '<b>4</b>',
    1 => 'Sofía',
    2 => '8.7',
    3 => 85,
    4 => 'SI',
  ),
  3 => 
  array (
    0 => '<b>5</b>',
    1 => 'Iván',
    2 => '7.0',
    3 => 40,
    4 => 'NO',
  ),
  4 => 
  array (
    0 => '<b>6</b>',
    1 => 'Mar',
    2 => '8.6',
    3 => 82,
    4 => 'NO',
  ),
)) . actividad('excel-pasos', '<ol class="mb-0"><li>Escribe en E1 a H1 los encabezados: <code>Aprueba</code>, <code>Extraordinario</code>, <code>Mención</code>, <code>Estado</code>.</li><li>En <b>E2</b> escribe <code>=Y(B2&gt;=6, C2&gt;=80)</code>. <code>Y</code> devuelve VERDADERO solo si las dos comparaciones son verdaderas.</li><li>En <b>F2</b> escribe <code>=Y(NO(E2), C2&gt;=50)</code>. <code>NO</code> invierte el valor de E2.</li><li>En <b>G2</b> escribe <code>=O(B2&gt;=9, Y(B2&gt;=8.5, D2="SI"))</code>. <code>O</code> devuelve VERDADERO si al menos una condición lo es; el texto se compara entre comillas.</li><li>En <b>H2</b> escribe <code>=SI(E2, "Aprobado", SI(F2, "Extraordinario", "Recursa"))</code>: un <code>SI</code> anidado elige entre tres textos.</li><li>Selecciona E2:H2 y arrastra el controlador de relleno (el cuadrito de la esquina) hasta la fila 6: Excel ajusta las referencias (B3, C3…).</li><li>Opcional: <i>Inicio → Formato condicional → Resaltar reglas de celdas → Es igual a…</i> «Recursa» en rojo.</li></ol><p class="mx-nota mb-0">Si tu Excel usa coma decimal (configuración de España), separa los argumentos con punto y coma: <code>=Y(B2&gt;=6; C2&gt;=80)</code>. En inglés las funciones se llaman AND, OR, NOT e IF.</p>', 'Ejercicio: Inténtalo tú mismo · pasos en Excel') . actividad('excel-sol', '<p>Resultados que debe mostrar tu hoja:</p>' . tabla(['Fila', 'Alumno', 'E · Aprueba', 'F · Extraordinario', 'G · Mención', 'H · Estado'], array (
  0 => 
  array (
    0 => '<b>2</b>',
    1 => 'Ana',
    2 => 'VERDADERO',
    3 => 'FALSO',
    4 => 'VERDADERO',
    5 => '<b>Aprobado</b>',
  ),
  1 => 
  array (
    0 => '<b>3</b>',
    1 => 'Luis',
    2 => 'FALSO',
    3 => 'VERDADERO',
    4 => 'FALSO',
    5 => '<b>Extraordinario</b>',
  ),
  2 => 
  array (
    0 => '<b>4</b>',
    1 => 'Sofía',
    2 => 'VERDADERO',
    3 => 'FALSO',
    4 => 'VERDADERO',
    5 => '<b>Aprobado</b>',
  ),
  3 => 
  array (
    0 => '<b>5</b>',
    1 => 'Iván',
    2 => 'FALSO',
    3 => 'FALSO',
    4 => 'FALSO',
    5 => '<b>Recursa</b>',
  ),
  4 => 
  array (
    0 => '<b>6</b>',
    1 => 'Mar',
    2 => 'VERDADERO',
    3 => 'FALSO',
    4 => 'FALSO',
    5 => '<b>Aprobado</b>',
  ),
)) . '<p class="mb-1"><b>Por qué:</b> Sofía tiene 8.7 (menos de 9) pero entregó el proyecto, así que la segunda parte del <code>O</code> es verdadera. Iván tiene 7, pero con 40 % de asistencia no aprueba y tampoco alcanza el 50 % para el extraordinario. Mar tiene 8.6 sin proyecto: no obtiene mención.</p>', 'Ver la solución'), null, 'Ejercicio final en Excel: SI, Y, O y NO', 'Del diagrama de flujo a la fórmula');
    return leccion('a16', 'if / switch', $C1, '16', $a, 16, null, 'if · if-else · if-else-if · switch · bloques · sentencia nula') .
      ejercicios() . $excel . fuentes([F('prog'), 'Microsoft. ' . enlace('https://support.microsoft.com/es-es/office/funci%C3%B3n-y-5f19b2e8-e1df-4408-897a-ce285a19e9d9', '«Función Y»') . ', ' . enlace('https://support.microsoft.com/es-es/office/funci%C3%B3n-o-7d17ad14-8700-4281-b308-00b131e22af0', '«Función O»') . ', ' . enlace('https://support.microsoft.com/es-es/office/funci%C3%B3n-no-9cfc6011-a054-40c7-a140-cd4ba2d87d77', '«Función NO»') . ' y ' . enlace('https://support.microsoft.com/es-es/office/funci%C3%B3n-si-69aed7c9-4e8a-4755-a9bc-aa8bbff73be2', '«Función SI»') . ', Soporte técnico de Microsoft.', $tut('java/nutsandbolts/if.html', 'The if-then and if-then-else Statements'), $tut('java/nutsandbolts/switch.html', 'The switch Statement'), F('jls'), $fOMS, $fHNC]);
  },
],

/* ===================== 3.12 ===================== */
'CIB1-U3-T12' => [
  'sub' => 'for · while · do-while', 'sub_aria' => 'for, while, do while',
  'cuerpo' => function () use ($C3, $jTabla, $jSuma, $jMenu, $tut, $fMega) {
    $a = st('Conceptos y descripciones formales') .
      tabla(['PSeInt', 'Java', 'Condición', 'Mínimo de vueltas'], [
        ['<code>Para i &lt;- 1 Hasta n Con Paso 1 Hacer</code>', '<code>for (int i = 1; i &lt;= n; i++) { … }</code>', 'antes', '0'],
        ['<code>Mientras c Hacer</code>', '<code>while (c) { … }</code>', 'antes', '0'],
        ['<code>Repetir … Hasta Que c</code>', '<code>do { … } while (!c);</code>', 'después', '1'],
      ]) .
      '<p class="mx-nota">Ojo: <code>Repetir … Hasta Que</code> termina cuando la condición es <b>verdadera</b>, mientras que <code>do … while</code> repite mientras es verdadera; por eso la condición se niega al traducir.</p>' .
      /* G25 (2026-12-29): los ciclos como diagrama de flujo, con el mismo conteo de 1 a 5. for y while dan el mismo
         diagrama (la condición se revisa antes de cada vuelta); do-while la revisa al final */
      '<div class="fl-ciclos">' . implode('', array_map(function ($c) { return '<figure class="mx-figura flujo-fig"><figcaption>' . $c[1] . '</figcaption><svg class="mx-fig fl-mini fl-ciclo-fig" data-ciclo="' . $c[0] . '" role="img" aria-label="' . $c[2] . '"></svg></figure>'; }, [
        ['antes', '<code>for</code> y <code>while</code>: la condición va antes', 'Diagrama de flujo de un for o un while que cuenta de 1 a 5: i empieza en 1; si i es menor o igual que 5 se imprime i, se le suma 1 y se vuelve a preguntar; si no, el ciclo termina'],
        ['despues', '<code>do … while</code>: la condición va después', 'Diagrama de flujo de un do while que cuenta de 1 a 5: primero se imprime i y se le suma 1, y después se pregunta si i es menor o igual que 5; si es verdadero se regresa al inicio del cuerpo'],
      ])) . '</div>' .
      tarjetas([
        tarjeta('def', 'Sentencia for', '<p><code>for (inicialización; condición; actualización) sentencia</code>. Reúne en una línea los tres lugares de la variable de control: valor inicial, evaluación para continuar y modificación del estado.</p>', $tut('java/nutsandbolts/for.html', 'The for Statement')),
        tarjeta('def', 'Sentencias while y do-while', '<p><code>while</code> evalúa la condición antes de cada vuelta. <code>do { … } while (c);</code> la evalúa al final, de modo que el cuerpo se ejecuta al menos una vez (útil en menús). Nota el <code>;</code> final del <code>do-while</code>.</p>', $tut('java/nutsandbolts/while.html', 'The while and do-while Statements')),
      ]) .
      codigo(3, 'Tabla.java (for)', $jTabla, "7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35") .
      ejemplo('ej-for', 'Ejemplo interactivo: anatomía de un for', 'Cambia el inicio, la condición y el incremento. La tabla muestra cada vuelta: el valor de la variable de control, si la condición se cumple y lo que se imprime. Tus datos se guardan en este navegador.',
        [campo('ini', 'int i =', '1', 'number', ['ancho' => '7ch']), campo('op', 'condición i', [['<=', '<='], ['<', '<'], ['>=', '>='], ['>', '>'], ['!=', '!=']], 'select'), campo('lim', 'límite', '10', 'number', ['ancho' => '7ch']), campo('inc', 'i +=', '3', 'number', ['ancho' => '7ch'])],
        '<pre class="mini-pre" id="for-code"></pre>', '', '', [['1 a 10 de 3 en 3', ['ini' => '1', 'op' => '<=', 'lim' => '10', 'inc' => '3']], ['Cuenta regresiva', ['ini' => '5', 'op' => '>', 'lim' => '0', 'inc' => '-1']], ['Ninguna vuelta', ['ini' => '10', 'op' => '<', 'lim' => '5', 'inc' => '1']], ['¿Infinito?', ['ini' => '1', 'op' => '!=', 'lim' => '10', 'inc' => '2']]], 'Recorrer') .
      codigo(3, 'SumaWhile.java (while con centinela)', $jSuma, "Número (0 para terminar): 4\nNúmero (0 para terminar): 6\nNúmero (0 para terminar): 5\nNúmero (0 para terminar): 0\nDatos: 3, suma: 15") .
      traza('ej-suma', 'Ejemplo interactivo: contador y acumulador en un while', 'Escribe los números que teclearía la persona usuaria (el 0 final es el <b>centinela</b> que detiene el ciclo).',
        [campo('xs', 'Datos tecleados', '4, 6, 5, 0', 'text', ['ancho' => '18ch'])],
        codigo(3, 'SumaWhile.java (prueba de escritorio)', $jSuma), [['4, 6, 5, 0', ['xs' => '4, 6, 5, 0']], ['Solo 0', ['xs' => '0']], ['10, -3, 8, 1, 0', ['xs' => '10, -3, 8, 1, 0']]]) .
      codigo(3, 'Menu.java (do-while)', $jMenu, "1. Saludar  2. Despedirse  0. Salir\nOpción: 1\n¡Hola!\n1. Saludar  2. Despedirse  0. Salir\nOpción: 2\n¡Hasta luego!\n1. Saludar  2. Despedirse  0. Salir\nOpción: 0\nFin del programa") .
      tarjeta('ctx', 'Extra clase: el Megaprocesador', '<p>El programa sugiere revisar de nuevo el video del <b>Megaprocesador</b> (visto en la Unidad 2), entre los minutos 3:20 y 5:35, e identificar las estructuras de control que se plantean: cómo una computadora real repite instrucciones y toma decisiones con saltos condicionales.</p>', $fMega);
    return leccion('a17', 'Ciclos en Java', $C3, '17', $a, 17, null, 'for · while · do-while · variable de control') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/for.html', 'The for Statement'), $tut('java/nutsandbolts/while.html', 'The while and do-while Statements'), F('jls'), F('pseint'), $fMega]);
  },
],

];
