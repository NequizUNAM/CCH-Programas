<?php
/* Cibernética y Computación II · Unidad 1. Fundamentos de programación orientada a objetos con Java (1.1 a 1.5).
   Programas de consola con salida esperada verificada a mano (JLS / API). */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00';
$T = 'https://docs.oracle.com/javase/tutorial/';
$tut = function ($ruta, $tit) use ($T) { return 'Oracle. ' . enlace($T . $ruta, "«{$tit}»") . ', <i>The Java Tutorials</i>.'; };
$fBooch = 'Booch, G. <i>et al.</i> (2007). <i>Object-Oriented Analysis and Design with Applications</i> (3.ª ed.), cap. 2 «The Object Model». Addison-Wesley.';
$fSRP = 'Martin, R. C. (2003). <i>Agile Software Development: Principles, Patterns, and Practices</i>, cap. 8 «The Single-Responsibility Principle». Prentice Hall.';
$fMVC = 'Krasner, G. E. y Pope, S. T. (1988). «A Cookbook for Using the Model-View-Controller User Interface Paradigm in Smalltalk-80». <i>Journal of Object-Oriented Programming</i>, 1(3), 26–49.';
$fGoF = 'Gamma, E., Helm, R., Johnson, R. y Vlissides, J. (1994). <i>Design Patterns: Elements of Reusable Object-Oriented Software</i>. Addison-Wesley.';

$jAlumno = <<<'J'
package escuela;

public class Alumno {
    private String nombre;
    private double promedio;

    public Alumno(String nombre, double promedio) {
        this.nombre = nombre;
        this.promedio = promedio;
    }

    public String getNombre() {
        return nombre;
    }

    public boolean esRegular() {
        return promedio >= 6;
    }
}
J;
$jPrincipal = <<<'J'
package escuela;

public class Principal {
    public static void main(String[] args) {
        Alumno a = new Alumno("Ana", 8.7);
        Alumno b = new Alumno("Luis", 5.4);
        System.out.println(a.getNombre() + " regular: " + a.esRegular());
        System.out.println(b.getNombre() + " regular: " + b.esRegular());
        System.out.println(a == b);
    }
}
J;
$jRect = <<<'J'
public class Rectangulo {
    private double base;
    private double altura;

    public Rectangulo() {
        this(1, 1);
    }

    public Rectangulo(double base, double altura) {
        setBase(base);
        setAltura(altura);
    }

    public double getBase() { return base; }
    public double getAltura() { return altura; }

    public void setBase(double base) {
        if (base > 0) this.base = base;
    }

    public void setAltura(double altura) {
        if (altura > 0) this.altura = altura;
    }

    public double area() { return base * altura; }
    public double perimetro() { return 2 * (base + altura); }
}
J;
$jPruebaRect = <<<'J'
public class PruebaRectangulo {
    public static void main(String[] args) {
        Rectangulo r1 = new Rectangulo();
        Rectangulo r2 = new Rectangulo(4, 2.5);
        System.out.println("r1: " + r1.getBase() + " x " + r1.getAltura());
        System.out.println("r2 área = " + r2.area());
        r2.setBase(-3);
        System.out.println("r2 base = " + r2.getBase());
        r2.setBase(6);
        System.out.println("r2 perímetro = " + r2.perimetro());
    }
}
J;
$jProducto = <<<'J'
public class Producto {
    private String nombre;
    private double precio;

    public Producto(String nombre, double precio) {
        this.nombre = nombre;
        this.precio = precio;
    }

    public String getNombre() { return nombre; }
    public double getPrecio() { return precio; }
}
J;
$jTicket = <<<'J'
public class Ticket {
    private double total;
    private int articulos;

    public void agregar(Producto p, int cantidad) {
        total += p.getPrecio() * cantidad;
        articulos += cantidad;
    }

    public double getTotal() { return total; }
    public int getArticulos() { return articulos; }
}
J;
$jTienda = <<<'J'
public class Tienda {
    public static void main(String[] args) {
        Producto cuaderno = new Producto("Cuaderno", 35.5);
        Producto lapiz = new Producto("Lápiz", 8);
        Ticket t = new Ticket();
        t.agregar(cuaderno, 2);
        t.agregar(lapiz, 3);
        System.out.println("Artículos: " + t.getArticulos());
        System.out.println("Total: " + t.getTotal() + " pesos");
    }
}
J;
$jConv = <<<'J'
public class Conversor {
    public static double aFahrenheit(double c) {
        return c * 9 / 5 + 32;
    }
}
J;
$jCont = <<<'J'
public class Contador {
    private static int creados = 0;
    private int valor;

    public Contador() {
        creados++;
    }

    public void incrementar() {
        valor++;
    }

    public int getValor() { return valor; }

    public static int getCreados() { return creados; }
}
J;
$jPruebaMet = <<<'J'
public class PruebaMetodos {
    public static void main(String[] args) {
        System.out.println(Conversor.aFahrenheit(25));
        Contador a = new Contador();
        Contador b = new Contador();
        a.incrementar();
        a.incrementar();
        b.incrementar();
        System.out.println("a = " + a.getValor() + ", b = " + b.getValor());
        System.out.println("Creados: " + Contador.getCreados());
    }
}
J;

return [

/* ===================== 1.1 ===================== */
'CIB2-U1-T01' => [
  'sub' => 'Clase → new → objeto', 'sub_aria' => 'De la clase, con new, al objeto',
  'cuerpo' => function () use ($C1, $C2, $tut, $fBooch, $jAlumno, $jPrincipal) {
    $a1 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Clase', '<p>Plantilla o «plano» que describe un tipo de objetos: qué <b>atributos</b> (datos, características) tiene y qué <b>métodos</b> (comportamiento) puede realizar.</p>', $tut('java/concepts/class.html', 'What Is a Class?')),
        tarjeta('def', 'Objeto', '<p>Ejemplar (instancia) concreto de una clase, creado con <code>new</code>. Tiene <b>identidad</b> (es distinto de cualquier otro aunque sus datos coincidan), <b>estado</b> (valores de sus atributos) y <b>comportamiento</b> (sus métodos).</p>', $tut('java/concepts/object.html', 'What Is an Object?')),
        tarjeta('def', 'Paquete', '<p>Espacio de nombres que agrupa clases relacionadas, como una carpeta: <code>package escuela;</code>. Las clases de la biblioteca están en paquetes como <code>java.util</code> o <code>javax.swing</code>.</p>', $tut('java/concepts/package.html', 'What Is a Package?')),
      ], 3) .
      st('Principios de la programación orientada a objetos') . tarjetas([
        tarjeta('def', 'Abstracción', '<p>Quedarse con las características <b>esenciales</b> de un objeto para el problema que se resuelve y omitir las demás. Para una escuela, un alumno es nombre, cuenta y promedio, no su color favorito.</p>', $fBooch),
        tarjeta('def', 'Encapsulamiento', '<p>Ocultar los detalles internos (atributos <code>private</code>) y ofrecer una interfaz pública (métodos) para usar el objeto. Protege el estado de cambios inválidos.</p>', $fBooch),
        tarjeta('def', 'Herencia', '<p>Una clase (<b>subclase</b>) se define a partir de otra (<b>superclase</b>) y recibe sus atributos y métodos para especializarlos (Unidad 3).</p>', $tut('java/concepts/inheritance.html', 'What Is Inheritance?')),
        tarjeta('def', 'Polimorfismo', '<p>Un mismo mensaje (llamada a método) produce comportamientos distintos según la clase del objeto que lo recibe (Unidad 3).</p>'),
      ], 2) .
      ejemplo('ej-obj', 'Ejemplo interactivo: de la clase al objeto', 'Escribe los datos de un alumno. Los pasos muestran qué hace <code>new</code>: reservar memoria, ejecutar el constructor y guardar la referencia. Tus datos se guardan en este navegador.',
        [campo('var', 'Variable', 'a', 'text', ['ancho' => '6ch']), campo('nombre', 'nombre', 'Ana', 'text', ['ancho' => '12ch']), campo('prom', 'promedio', '8.7', 'number', ['step' => 'any', 'ancho' => '8ch'])],
        '<figure class="mx-figura">' . svg('Diagrama de la clase Alumno y del objeto creado', '0 0 640 260') . '</figure>', '', '', [['Ana, 8.7', ['var' => 'a', 'nombre' => 'Ana', 'prom' => '8.7']], ['Luis, 5.4', ['var' => 'b', 'nombre' => 'Luis', 'prom' => '5.4']]], 'Instanciar') .
      actividad('act-princ', '<p>¿Qué principio se aplica en cada situación? Elige y revisa.</p><div id="princ-lista"></div><button type="button" class="btn-lab" id="princ-rev">Revisar</button><p class="lab-msg" id="princ-msg" role="alert"></p>');
    $a2 = conceptos('Organización de un programa en Java') .
      '<ol class="etapas"><li><b>Paquete</b><span><code>package escuela;</code> (opcional, primera línea).</span></li><li><b>Importaciones</b><span><code>import java.util.Scanner;</code> para usar clases de otros paquetes.</span></li><li><b>Declaración de la clase</b><span><code>public class Alumno { … }</code> en el archivo <code>Alumno.java</code>.</span></li><li><b>Atributos</b><span>Variables de instancia, normalmente <code>private</code>.</span></li><li><b>Constructores</b><span>Inicializan el objeto; se llaman igual que la clase.</span></li><li><b>Métodos</b><span>Comportamiento: getters, setters y operaciones.</span></li><li><b>Clase principal</b><span>Otra clase con <code>main</code> crea los objetos y les envía mensajes.</span></li></ol>' .
      codigo(1, 'Alumno.java (la clase)', $jAlumno) .
      codigo(1, 'Principal.java (crea y usa objetos)', $jPrincipal, "Ana regular: true\nLuis regular: false\nfalse") .
      '<p class="mx-nota">La última línea es <code>false</code>: <code>a</code> y <code>b</code> son objetos distintos (identidades diferentes). <code>==</code> compara referencias, no contenidos.</p>' .
      '<p class="cita">Fuente: ' . F('jls') . '</p>' .
      ejemplo('ej-org', 'Ejemplo interactivo: las partes de un programa', 'Elige un programa. Cada paso señala una parte de su organización (paquete, importaciones, clase, atributos, constructor, métodos y main) y muestra el código que le corresponde. Tu elección se guarda en este navegador.',
        [campo('p', 'Programa', [['alumno','Alumno y Principal (objetos]'],
  ['saludo','Saludo con Scanner'],
  ['cuenta','CuentaBancaria en el paquete banco']], 'select')],
        '<figure class="mx-figura">' . svg('Mapa de los pasos del ejemplo', '0 0 640 260') . '</figure>', '', '', null, 'Recorrer');
    return leccion('a1', '1. Conceptos', $C1, '1', $a1, 1, null, 'Paquete · clase · objeto · principios') .
      leccion('a2', '2. Organización', $C2, '2', $a2, 2, null, 'package · import · class · atributos · constructores · métodos · main') .
      ejercicios() . fuentes([F('prog'), $tut('java/concepts/', 'Object-Oriented Programming Concepts'), $fBooch, F('jls')]);
  },
],

/* ===================== 1.2 ===================== */
'CIB2-U1-T02' => [
  'sub' => '+ público · − privado · # protegido · ~ paquete', 'sub_aria' => 'Más público, menos privado, gato protegido, tilde paquete',
  'cuerpo' => function () use ($C1, $C3, $tut) {
    $a3 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'UML', '<p>El <b>Lenguaje Unificado de Modelado</b> es una notación gráfica estándar (Object Management Group, versión 2.5.1) para especificar y documentar sistemas de software.</p>', F('uml')),
        tarjeta('def', 'Diagrama de clase', '<p>Rectángulo con tres compartimentos: <b>nombre</b> de la clase; <b>atributos</b> <code>visibilidad nombre: Tipo</code>; <b>métodos</b> <code>visibilidad nombre(parámetros): TipoRetorno</code>. Lo <b>estático</b> se subraya y lo <b>abstracto</b> va en cursiva.</p>'),
        tarjeta('def', 'Diagrama de objetos', '<p>Muestra instancias en un momento dado: <b>identificación</b> subrayada <code>a : Alumno</code> y los <b>datos</b> con su valor <code>nombre = "Ana"</code>. Los métodos no se repiten: son los de su clase.</p>'),
      ], 3) .
      ejemplo('ej-objuml', 'Ejemplo interactivo: de la clase al diagrama de objetos', 'Elige un objeto. Los pasos dibujan su clase y su diagrama de objeto según UML 2.5.1: identificación subrayada, datos con su valor y el código Java que lo crea. Tu elección se guarda en este navegador.',
        [campo('o', 'Objeto', [['alumno','a : Alumno'],
  ['libro','l : Libro'],
  ['celular','c : Celular']], 'select')],
        '<figure class="mx-figura">' . svg('Diagrama de clase y diagrama de objeto del ejemplo', '0 0 640 260') . '</figure>', '', '', null, 'Dibujar');
    $a4 = conceptos('Modificadores de acceso (visibilidad)') .
      tabla(['UML', 'Java', 'Accesible desde…'], [['<code>+</code>', '<code>public</code>', 'cualquier clase'], ['<code>#</code>', '<code>protected</code>', 'el mismo paquete y las subclases'], ['<code>~</code>', '(sin modificador)', 'solo el mismo paquete'], ['<code>-</code>', '<code>private</code>', 'solo la propia clase']]) . '<p class="cita">Fuente: ' . $tut('java/javaOO/accesscontrol.html', 'Controlling Access to Members of a Class') . ' ' . F('uml') . '</p>' .
      tarjetas([
        tarjeta('def', 'Otros modificadores', lista(['<code>static</code>: pertenece a la clase, no a cada objeto (subrayado en UML).', '<code>abstract</code>: método sin cuerpo que las subclases deben implementar (cursiva en UML).', '<code>final</code>: atributo que no cambia (constante) o método que no se puede sobrescribir.']), $tut('java/javaOO/accesscontrol.html', 'Controlling Access to Members of a Class')),
        tarjeta('ctx', 'Regla práctica', '<p>Atributos <b>privados</b> y métodos <b>públicos</b>: así se aplica el encapsulamiento. Los métodos auxiliares que solo usa la clase también pueden ser privados.</p>'),
      ]) .
      ejemplo('ej-uml', 'Ejemplo interactivo: dibuja tu diagrama de clase', 'Escribe la clase en notación UML (un atributo o método por renglón, separados por <b>;</b>). El diagrama se dibuja y los pasos explican cada elemento. Tus datos se guardan en este navegador.',
        [campo('nom', 'Clase', 'Libro', 'text', ['ancho' => '12ch']), campo('at', 'Atributos', '-titulo: String; -paginas: int; -prestado: boolean', 'text', ['ancho' => '34ch']), campo('me', 'Métodos', '+Libro(titulo: String, paginas: int); +getTitulo(): String; +prestar(): void; +estaPrestado(): boolean; +contarLibros(): int_', 'text', ['ancho' => '34ch'])],
        '<figure class="mx-figura">' . svg('Diagrama de clase dibujado', '0 0 640 300') . '</figure>', '<p class="mx-nota">Termina un método con <code>_</code> para marcarlo como estático (subrayado).</p>', '',
        [['Libro', ['nom' => 'Libro', 'at' => '-titulo: String; -paginas: int; -prestado: boolean', 'me' => '+Libro(titulo: String, paginas: int); +getTitulo(): String; +prestar(): void; +estaPrestado(): boolean; +contarLibros(): int_']], ['Celular', ['nom' => 'Celular', 'at' => '-marca: String; -bateria: int; #encendido: boolean', 'me' => '+encender(): void; +cargar(minutos: int): void; +getBateria(): int']]], 'Dibujar') .
      actividad('act-vis', '<p>Relaciona cada declaración de Java con su notación UML.</p><div id="vis-lista"></div><button type="button" class="btn-lab" id="vis-rev">Revisar</button><p class="lab-msg" id="vis-msg" role="alert"></p>');
    return leccion('a3', '3. UML', $C1, '3', $a3, 3, null, 'Diagrama de clase · diagrama de objetos') .
      leccion('a4', '4. Visibilidad', $C3, '4', $a4, 4, null, 'public · private · protected · static · abstract') .
      ejercicios() . fuentes([F('prog'), F('uml'), $tut('java/javaOO/accesscontrol.html', 'Controlling Access to Members of a Class'), F('jls')]);
  },
],

/* ===================== 1.3 ===================== */
'CIB2-U1-T03' => [
  'sub' => 'constructor · get · set', 'sub_aria' => 'Constructor, get y set',
  'cuerpo' => function () use ($C2, $tut, $jRect, $jPruebaRect) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Declaración de la clase y de atributos', '<p><code>public class Rectangulo { private double base; … }</code>. Cada atributo tiene modificador, tipo y nombre. Si no se inicializa, toma un valor por omisión: 0 en números, <code>false</code> en boolean y <code>null</code> en objetos.</p>', $tut('java/javaOO/variables.html', 'Declaring Member Variables')),
        tarjeta('def', 'Constructores', '<p>Método especial con el <b>mismo nombre que la clase</b> y <b>sin tipo de retorno</b>; se ejecuta con <code>new</code>. Puede haber varios (sobrecarga). <code>this(…)</code> llama a otro constructor de la misma clase.</p>', $tut('java/javaOO/constructors.html', 'Providing Constructors for Your Classes')),
        tarjeta('def', 'Getters y setters', '<p><b>get</b>: devuelve el valor de un atributo privado (<code>getBase()</code>; para boolean se usa <code>isX()</code>). <b>set</b>: lo modifica (<code>setBase(double b)</code>) y es el lugar para <b>validar</b> el dato.</p>'),
        tarjeta('def', 'this', '<p>Referencia al objeto actual. <code>this.base = base;</code> distingue el atributo del parámetro que se llama igual.</p>', $tut('java/javaOO/thiskey.html', 'Using the this Keyword')),
      ]) .
      '<figure class="mx-figura">' . svg('Diagrama de clase de Rectangulo', '0 0 640 260', 'mx-fig', ' id="uml-rect"') . '</figure>' .
      codigo(1, 'Rectangulo.java', $jRect) .
      codigo(1, 'PruebaRectangulo.java', $jPruebaRect, "r1: 1.0 x 1.0\nr2 área = 10.0\nr2 base = 4.0\nr2 perímetro = 17.0") .
      '<p class="mx-nota"><code>setBase(-3)</code> no cambia el objeto porque el setter valida: así el encapsulamiento evita estados inválidos.</p>' .
      ejemplo('ej-gen', 'Ejemplo interactivo: del diagrama al código', 'Escribe el nombre de la clase y sus atributos (<code>nombre: Tipo</code>, separados por <b>;</b>). Los pasos generan el código: declaración, atributos, constructor, getters y setters.',
        [campo('nom', 'Clase', 'Mascota', 'text', ['ancho' => '12ch']), campo('at', 'Atributos', 'nombre: String; edad: int; vacunada: boolean', 'text', ['ancho' => '34ch'])],
        '<div class="code-card code-card--oscuro" data-lang="java" id="gen-card"><div class="code-card__cab"><span class="code-card__clave">Generado</span><span class="code-card__tit">Código de la clase</span></div><pre class="code-card__pre" tabindex="0"><code></code></pre></div>', '', '',
        [['Mascota', ['nom' => 'Mascota', 'at' => 'nombre: String; edad: int; vacunada: boolean']], ['Producto', ['nom' => 'Producto', 'at' => 'clave: String; precio: double; existencia: int']]], 'Generar') .
      actividad('act-set', '<p>Prueba el encapsulamiento: escribe un valor para la base y envíalo por el setter o directamente al atributo (lo que <code>private</code> impide).</p><form class="lab-form" id="set-form" novalidate>' . campo('v', 'Nuevo valor', '-3', 'number', ['fid' => 'set-v', 'step' => 'any', 'ancho' => '8ch']) . '<button type="submit" class="btn-lab" data-modo="set">r.setBase(valor)</button><button type="button" class="btn-lab btn-lab--sec" id="set-dir">r.base = valor</button></form><div id="set-res" class="mx-resumen" aria-live="polite"></div>');
    return leccion('a5', 'Codificación', $C2, '5', $a, 5, null, 'Clase · atributos · constructores · getters · setters') .
      ejercicios() . fuentes([F('prog'), $tut('java/javaOO/classdecl.html', 'Declaring Classes'), $tut('java/javaOO/constructors.html', 'Providing Constructors for Your Classes'), $tut('java/javaOO/thiskey.html', 'Using the this Keyword'), F('uml')]);
  },
],

/* ===================== 1.4 ===================== */
'CIB2-U1-T04' => [
  'sub' => 'objeto.mensaje(argumentos)', 'sub_aria' => 'objeto punto mensaje con argumentos',
  'cuerpo' => function () use ($C3, $tut, $fSRP, $fMVC, $fGoF, $jProducto, $jTicket, $jTienda) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Instanciación y notación punto', '<p><code>Ticket t = new Ticket();</code> crea un objeto y guarda su <b>referencia</b>. Con la notación punto se usan sus miembros: <code>t.agregar(p, 2)</code> envía un <b>mensaje</b> (llama a un método); <code>t.total</code> accedería a un atributo si fuera visible.</p>', $tut('java/javaOO/usingobject.html', 'Using Objects')),
        tarjeta('def', 'Colaboración de clases', '<p>Un programa orientado a objetos es un conjunto de objetos que <b>colaboran</b> enviándose mensajes: <code>Ticket</code> pide su precio a cada <code>Producto</code>. El diagrama clase-objeto muestra las clases, las instancias y sus relaciones.</p>'),
        tarjeta('def', 'Principio de responsabilidad única', '<p>«Una clase debe tener una sola razón para cambiar». <code>Producto</code> guarda datos de un artículo; <code>Ticket</code> acumula la compra; <code>Tienda</code> (main) muestra resultados. Si cambia el formato de impresión, solo cambia <code>Tienda</code>.</p>', $fSRP),
        tarjeta('def', 'Diagrama de secuencia', '<p>Diagrama UML de interacción: los participantes van en columnas con su <b>línea de vida</b> (vertical) y los mensajes son flechas en el orden en que ocurren (de arriba hacia abajo); la flecha punteada es un retorno.</p>', F('uml')),
        tarjeta('ctx', 'Patrón Modelo-Vista-Controlador (MVC)', '<p>Patrón de diseño que separa tres responsabilidades: <b>Modelo</b> (datos y reglas del problema), <b>Vista</b> (presentación al usuario) y <b>Controlador</b> (recibe las acciones del usuario y coordina modelo y vista). Se describió para Smalltalk-80 y se usa en Swing y en la web.</p>', $fMVC . ' ' . $fGoF),
      ]) .
      codigo(1, 'Producto.java', $jProducto) . codigo(1, 'Ticket.java', $jTicket) .
      codigo(1, 'Tienda.java (main)', $jTienda, "Artículos: 5\nTotal: 95.0 pesos") .
      ejemplo('ej-seq', 'Ejemplo interactivo: diagrama de secuencia de la compra', 'Cambia las cantidades. Cada paso es un mensaje entre objetos; el diagrama resalta el mensaje actual y la tabla muestra el estado del ticket.',
        [campo('nc', 'Cuadernos', '2', 'number', ['min' => '0', 'max' => '20', 'ancho' => '6ch']), campo('nl', 'Lápices', '3', 'number', ['min' => '0', 'max' => '20', 'ancho' => '6ch'])],
        '<figure class="mx-figura seq-fig">' . svg('Diagrama de secuencia de Tienda, Producto y Ticket', '0 0 680 400') . '</figure><div id="seq-estado" aria-live="polite"></div>', '', '', [['2 y 3', ['nc' => '2', 'nl' => '3']], ['5 y 0', ['nc' => '5', 'nl' => '0']]], 'Simular') .
      actividad('act-mvc', '<p>¿A qué parte del patrón MVC pertenece cada responsabilidad?</p><div id="mvc-lista"></div><button type="button" class="btn-lab" id="mvc-rev">Revisar</button><p class="lab-msg" id="mvc-msg" role="alert"></p>');
    return leccion('a6', 'Colaboración', $C3, '6', $a, 6, null, 'Instanciación · notación punto · responsabilidad única · secuencia · MVC') .
      ejercicios() . fuentes([F('prog'), $tut('java/javaOO/usingobject.html', 'Using Objects'), $fSRP, F('uml'), $fMVC, $fGoF]);
  },
],

/* ===================== 1.5 ===================== */
'CIB2-U1-T05' => [
  'sub' => 'Clase.metodo() · objeto.metodo()', 'sub_aria' => 'Clase punto método, objeto punto método',
  'cuerpo' => function () use ($C4, $tut, $jConv, $jCont, $jPruebaMet) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Método de instancia', '<p>Opera sobre el estado de <b>un objeto</b>; se invoca con una referencia: <code>a.incrementar()</code>. Cada objeto tiene sus propios atributos de instancia.</p>'),
        tarjeta('def', 'Método de clase (static)', '<p>Pertenece a la <b>clase</b>, no a un objeto; se invoca con el nombre de la clase: <code>Conversor.aFahrenheit(25)</code>, <code>Math.sqrt(2)</code>. No puede usar atributos de instancia. Un atributo <code>static</code> es compartido por todos los objetos.</p>', $tut('java/javaOO/classvars.html', 'Understanding Class Members')),
        tarjeta('def', 'Componentes de un método', '<pre class="mini-pre">public static double promedio(double a, double b) {\n    return (a + b) / 2;\n}</pre>' . lista(['<b>Modificador de acceso</b> (public, private…).', '<b>Otros modificadores</b> (static, final, abstract).', '<b>Tipo de retorno</b> (void si no devuelve nada).', '<b>Identificador</b> (nombre, en minúscula y verbo).', '<b>Parámetros</b> entre paréntesis.', '<b>Cuerpo</b> entre llaves.']), $tut('java/javaOO/methods.html', 'Defining Methods')),
        tarjeta('def', 'Declaración (encabezado) y firma', '<p>La <b>declaración</b> es el encabezado completo. La <b>firma</b> solo incluye el <b>nombre y los tipos de los parámetros</b>: <code>promedio(double, double)</code>. Dos métodos de una clase no pueden tener la misma firma; con firmas distintas y el mismo nombre hay <b>sobrecarga</b>.</p>', F('jls')),
      ]) .
      st('Tipos de colaboración entre clases') .
      '<figure class="mx-figura">' . svg('Cuatro tipos de relación en UML', '0 0 640 300', 'mx-fig', ' id="uml-rel"') . '</figure>' .
      tabla(['Relación', 'Significado', 'UML', 'Java'], [['Uso (dependencia)', 'una clase usa a otra temporalmente (parámetro o variable local)', 'flecha punteada abierta', '<code>void agregar(Producto p)</code>'], ['Herencia', '«es un»', 'línea con triángulo hueco', '<code>class Estudiante extends Persona</code>'], ['Implementación', 'cumple el contrato de una interfaz', 'punteada con triángulo hueco', '<code>class Fijo implements Imprimible</code>'], ['Agregación', '«tiene un»: parte que puede existir sin el todo', 'línea con rombo (hueco en agregación; relleno en composición)', 'un atributo <code>ArrayList&lt;Alumno&gt;</code> en <code>Grupo</code>']]) .
      codigo(1, 'Conversor.java (método de clase)', $jConv) . codigo(1, 'Contador.java (atributo static e instancia)', $jCont) .
      codigo(1, 'PruebaMetodos.java', $jPruebaMet, "77.0\na = 2, b = 1\nCreados: 2") .
      ejemplo('ej-firma', 'Ejemplo interactivo: anatomía de un método', 'Escribe el encabezado de un método. Los pasos identifican cada componente y obtienen su firma. Tus datos se guardan en este navegador.',
        [campo('h', 'Encabezado', 'public static double promedio(double a, double b)', 'text', ['ancho' => '40ch'])], '<div id="firma-vis" class="lex-tokens" aria-live="polite"></div>', '', '',
        [['promedio', ['h' => 'public static double promedio(double a, double b)']], ['setNombre', ['h' => 'public void setNombre(String nombre)']], ['privado', ['h' => 'private boolean esValido(int edad, String curp)']], ['main', ['h' => 'public static void main(String[] args)']]], 'Analizar') .
      actividad('act-rel', '<p>¿Qué tipo de colaboración describe cada caso?</p><div id="rel-lista"></div><button type="button" class="btn-lab" id="rel-rev">Revisar</button><p class="lab-msg" id="rel-msg" role="alert"></p>');
    return leccion('a7', 'Métodos', $C4, '7', $a, 7, null, 'Clase e instancia · componentes · firma · uso, herencia, implementación, agregación') .
      ejercicios() . fuentes([F('prog'), $tut('java/javaOO/methods.html', 'Defining Methods'), $tut('java/javaOO/classvars.html', 'Understanding Class Members'), F('jls'), F('uml')]);
  },
],

];
