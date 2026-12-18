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
$fDijkstra = 'Dijkstra, E. W. (1968). «Go To Statement Considered Harmful». <i>Communications of the ACM</i>, 11(3), 147–148.';
$fBohm = 'Böhm, C. y Jacopini, G. (1966). «Flow Diagrams, Turing Machines and Languages with Only Two Formation Rules». <i>Communications of the ACM</i>, 9(5), 366–371.';
$fRoyce = 'Royce, W. W. (1970). «Managing the Development of Large Software Systems». <i>Proceedings of IEEE WESCON</i>, 1–9.';
/* Traza de Tienda (archivos: 0 Producto, 1 Ticket, 2 Tienda) para el modo depurar de la Ventana IDE */
$trTienda = [
  [2, 2, 'Inicia <code>main</code>: es lo primero que se ejecuta.', [], null],
  [2, 3, '<code>new Producto("Cuaderno", 35.5)</code>: se reserva el objeto y se llama a su constructor.', [], null],
  [0, 5, 'Constructor de Producto con los parámetros recibidos.', ['nombre' => '"Cuaderno"', 'precio' => '35.5'], null],
  [0, 6, '<code>this.nombre = nombre;</code> copia el parámetro al atributo.', ['this.nombre' => '"Cuaderno"'], null],
  [0, 7, '<code>this.precio = precio;</code> El objeto queda listo y su referencia se guarda en <code>cuaderno</code>.', ['this.nombre' => '"Cuaderno"', 'this.precio' => '35.5'], null],
  [2, 4, 'Segundo objeto: <code>new Producto("Lápiz", 8)</code>.', ['cuaderno' => 'Producto("Cuaderno", 35.5)'], null],
  [0, 7, 'El constructor guarda nombre y precio (el <code>int</code> 8 se convierte en <code>double</code> 8.0).', ['this.nombre' => '"Lápiz"', 'this.precio' => '8.0'], null],
  [2, 5, '<code>new Ticket()</code>: sin constructor escrito, los atributos toman su valor por omisión.', ['cuaderno' => 'Producto("Cuaderno", 35.5)', 'lapiz' => 'Producto("Lápiz", 8.0)', 't.total' => '0.0', 't.articulos' => '0'], null],
  [2, 6, 'Mensaje <code>t.agregar(cuaderno, 2)</code>: Tienda le pide al ticket que agregue.', ['t.total' => '0.0', 't.articulos' => '0'], null],
  [1, 5, 'Entra a <code>agregar</code> con p = cuaderno y cantidad = 2.', ['p' => 'cuaderno', 'cantidad' => '2', 'total' => '0.0', 'articulos' => '0'], null],
  [0, 11, 'Colaboración: Ticket le pide su precio al Producto con <code>p.getPrecio()</code> → 35.5.', ['p.getPrecio()' => '35.5'], null],
  [1, 6, '<code>total += 35.5 * 2</code> → 0.0 + 71.0 = 71.0.', ['p' => 'cuaderno', 'cantidad' => '2', 'total' => '71.0', 'articulos' => '0'], null],
  [1, 7, '<code>articulos += 2</code> → 2.', ['total' => '71.0', 'articulos' => '2'], null],
  [2, 7, 'Mensaje <code>t.agregar(lapiz, 3)</code>.', ['t.total' => '71.0', 't.articulos' => '2'], null],
  [0, 11, '<code>p.getPrecio()</code> del lápiz → 8.0.', ['p.getPrecio()' => '8.0'], null],
  [1, 6, '<code>total += 8.0 * 3</code> → 71.0 + 24.0 = 95.0.', ['p' => 'lapiz', 'cantidad' => '3', 'total' => '95.0', 'articulos' => '2'], null],
  [1, 7, '<code>articulos += 3</code> → 5.', ['total' => '95.0', 'articulos' => '5'], null],
  [2, 8, '<code>t.getArticulos()</code> devuelve 5 y se imprime.', ['t.total' => '95.0', 't.articulos' => '5'], 'Artículos: 5'],
  [2, 9, '<code>t.getTotal()</code> devuelve 95.0 y se imprime.', ['t.total' => '95.0', 't.articulos' => '5'], 'Total: 95.0 pesos'],
  [2, 10, 'Termina <code>main</code> y el programa.', ['t.total' => '95.0', 't.articulos' => '5'], null],
];
$jMvcProducto = <<<'J'
package modelo;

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
$jMvcVista = <<<'J'
package vista;

public class VistaTicket {
    public void mostrar(String nombre, double precio) {
        System.out.println(nombre + ": $" + precio);
    }
}
J;
$jMvcControl = <<<'J'
package controlador;

import modelo.Producto;
import vista.VistaTicket;

public class ControladorTienda {
    private Producto modelo;
    private VistaTicket vista;

    public ControladorTienda(Producto modelo, VistaTicket vista) {
        this.modelo = modelo;
        this.vista = vista;
    }

    public void actualizarVista() {
        vista.mostrar(modelo.getNombre(), modelo.getPrecio());
    }
}
J;
$jMvcMain = <<<'J'
import modelo.Producto;
import vista.VistaTicket;
import controlador.ControladorTienda;

public class Main {
    public static void main(String[] args) {
        Producto p = new Producto("Cuaderno", 35.5);
        VistaTicket v = new VistaTicket();
        ControladorTienda c = new ControladorTienda(p, v);
        c.actualizarVista();
    }
}
J;
/* Traza MVC (archivos: 0 modelo, 1 vista, 2 controlador, 3 Main) */
$trMvc = [
  [3, 6, 'Inicia <code>main</code> en Main.java (fuera de las tres carpetas).', [], null],
  [3, 7, '<b>Modelo</b>: se crea el Producto con sus datos.', [], null],
  [0, 8, 'Constructor del modelo: guarda nombre y precio.', ['this.nombre' => '"Cuaderno"', 'this.precio' => '35.5'], null],
  [3, 8, '<b>Vista</b>: se crea el objeto que sabe mostrar.', ['p' => 'Producto("Cuaderno", 35.5)'], null],
  [3, 9, '<b>Controlador</b>: recibe el modelo y la vista.', ['p' => 'Producto("Cuaderno", 35.5)', 'v' => 'VistaTicket'], null],
  [2, 11, 'El controlador guarda la referencia al modelo…', ['this.modelo' => 'p'], null],
  [2, 12, '…y a la vista. Ahora puede coordinarlos.', ['this.modelo' => 'p', 'this.vista' => 'v'], null],
  [3, 10, 'Se le pide al controlador que actualice la vista.', ['c' => 'ControladorTienda'], null],
  [2, 16, 'El controlador lee los datos del <b>modelo</b> (getNombre, getPrecio) y se los pasa a la <b>vista</b>.', ['modelo.getNombre()' => '"Cuaderno"', 'modelo.getPrecio()' => '35.5'], null],
  [1, 5, 'La <b>vista</b> solo muestra: no calcula ni guarda datos.', ['nombre' => '"Cuaderno"', 'precio' => '35.5'], 'Cuaderno: $35.5'],
  [3, 11, 'Termina el programa. Cada carpeta hizo solo su parte.', [], null],
];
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

/* Trazas para la Ventana IDE (punto 76); la línea se busca por su texto */
$trAlumno = [
  [1, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [1, 'Alumno a = new', '<code>new Alumno("Ana", 8.7)</code>: se llama al constructor.', [], null],
  [0, 'this.nombre = nombre;', 'El constructor guarda nombre y promedio en el objeto <code>a</code>.', ['this.nombre' => '"Ana"', 'this.promedio' => '8.7'], null],
  [1, 'Alumno b = new', 'Segundo objeto, con sus propios atributos.', ['a' => 'Alumno("Ana", 8.7)'], null],
  [0, 'this.promedio = promedio;', 'Se guardan "Luis" y 5.4 en el objeto <code>b</code>.', ['this.nombre' => '"Luis"', 'this.promedio' => '5.4'], null],
  [0, 'return promedio >= 6;', '<code>a.esRegular()</code>: 8.7 &gt;= 6 → true.', ['promedio' => '8.7'], null],
  [1, 'a.getNombre()', 'Se concatena el nombre con el resultado y se imprime.', ['a' => 'Alumno("Ana", 8.7)', 'b' => 'Alumno("Luis", 5.4)'], 'Ana regular: true'],
  [0, 'return promedio >= 6;', '<code>b.esRegular()</code>: 5.4 &gt;= 6 → false.', ['promedio' => '5.4'], null],
  [1, 'b.getNombre()', 'Se imprime la segunda línea.', ['a' => 'Alumno("Ana", 8.7)', 'b' => 'Alumno("Luis", 5.4)'], 'Luis regular: false'],
  [1, 'a == b', '<code>==</code> compara referencias: <code>a</code> y <code>b</code> son objetos distintos → false.', ['a == b' => 'false'], 'false'],
];
$trRect = [
  [1, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [1, 'Rectangulo r1 = new Rectangulo();', 'Constructor sin parámetros.', [], null],
  [0, 'this(1, 1);', '<code>this(1, 1)</code> llama al otro constructor con base 1 y altura 1.', [], null],
  [0, 'setBase(base);', 'El constructor usa los setters: <code>setBase(1.0)</code>.', ['base' => '1.0'], null],
  [0, 'if (base > 0) this.base = base;', '1.0 &gt; 0: se guarda.', ['this.base' => '1.0'], null],
  [0, 'if (altura > 0) this.altura', '<code>setAltura(1.0)</code>: también se guarda.', ['this.base' => '1.0', 'this.altura' => '1.0'], null],
  [1, 'Rectangulo r2 = new Rectangulo(4, 2.5);', 'Constructor con parámetros: base 4.0 y altura 2.5 pasan por los setters.', ['r1' => '1.0 × 1.0', 'r2' => '4.0 × 2.5'], null],
  [1, '"r1: "', 'Se imprimen los getters de <code>r1</code>.', ['r1' => '1.0 × 1.0', 'r2' => '4.0 × 2.5'], 'r1: 1.0 x 1.0'],
  [0, 'public double area()', '<code>r2.area()</code>: 4.0 × 2.5 = 10.0.', ['base' => '4.0', 'altura' => '2.5'], null],
  [1, '"r2 área = "', 'Se imprime el área.', ['r2' => '4.0 × 2.5'], 'r2 área = 10.0'],
  [1, 'r2.setBase(-3);', 'Se intenta poner una base negativa.', ['r2' => '4.0 × 2.5'], null],
  [0, 'if (base > 0) this.base = base;', '-3.0 &gt; 0 es false: el setter <b>no</b> cambia la base.', ['base' => '-3.0', 'this.base' => '4.0'], null],
  [1, '"r2 base = "', '<code>getBase()</code> sigue devolviendo 4.0.', ['r2' => '4.0 × 2.5'], 'r2 base = 4.0'],
  [1, 'r2.setBase(6);', '6.0 &gt; 0: ahora la base es 6.0.', ['r2' => '6.0 × 2.5'], null],
  [0, 'public double perimetro()', '<code>perimetro()</code>: 2 × (6.0 + 2.5) = 17.0.', ['base' => '6.0', 'altura' => '2.5'], null],
  [1, '"r2 perímetro = "', 'Se imprime el perímetro.', ['r2' => '6.0 × 2.5'], 'r2 perímetro = 17.0'],
];
$trMetodos = [
  [2, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [2, 'Conversor.aFahrenheit(25)', 'Método de clase: se llama con el nombre de la clase, sin <code>new</code>.', [], null],
  [0, 'return c * 9 / 5 + 32;', '25.0 × 9 / 5 + 32 = 45.0 + 32 = 77.0.', ['c' => '25.0'], null],
  [2, 'Conversor.aFahrenheit(25)', 'Se imprime el resultado (double).', [], '77.0'],
  [2, 'Contador a = new Contador();', 'Primer objeto Contador.', [], null],
  [1, 'creados++;', '<code>creados</code> es static (uno solo para toda la clase): 0 → 1.', ['Contador.creados' => '1', 'a.valor' => '0'], null],
  [2, 'Contador b = new Contador();', 'Segundo objeto.', ['Contador.creados' => '1', 'a.valor' => '0'], null],
  [1, 'creados++;', '<code>creados</code>: 1 → 2. <code>b.valor</code> empieza en 0.', ['Contador.creados' => '2', 'a.valor' => '0', 'b.valor' => '0'], null],
  [2, 'a.incrementar();', 'Mensaje al objeto <code>a</code>.', ['Contador.creados' => '2', 'a.valor' => '0', 'b.valor' => '0'], null],
  [1, 'valor++;', '<code>a.valor</code>: 0 → 1 (cada objeto tiene su propio valor).', ['a.valor' => '1', 'b.valor' => '0'], null],
  [2, 'a.incrementar();@2', 'Otra vez a <code>a</code>.', ['a.valor' => '1', 'b.valor' => '0'], null],
  [1, 'valor++;', '<code>a.valor</code>: 1 → 2.', ['a.valor' => '2', 'b.valor' => '0'], null],
  [2, 'b.incrementar();', 'Ahora al objeto <code>b</code>.', ['a.valor' => '2', 'b.valor' => '0'], null],
  [1, 'valor++;', '<code>b.valor</code>: 0 → 1.', ['a.valor' => '2', 'b.valor' => '1'], null],
  [2, '"a = "', 'Se imprimen los dos valores.', ['a.valor' => '2', 'b.valor' => '1'], 'a = 2, b = 1'],
  [1, 'public static int getCreados()', '<code>getCreados()</code> es static: devuelve 2.', ['Contador.creados' => '2'], null],
  [2, '"Creados: "', 'Se imprime el total de objetos creados.', ['Contador.creados' => '2'], 'Creados: 2'],
];

return [

/* ===================== 1.1 ===================== */
'CIB2-U1-T01' => [
  'sub' => 'Clase → new → objeto', 'sub_aria' => 'De la clase, con new, al objeto',
  'cuerpo' => function () use ($C1, $C2, $tut, $fBooch, $jAlumno, $jPrincipal, $trAlumno) {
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
      ide(1, 'Paquete escuela: Alumno y Principal', [['Alumno.java (la clase)', $jAlumno], ['Principal.java (main)', $jPrincipal]], "Ana regular: true\nLuis regular: false\nfalse", $trAlumno) .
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
  'cuerpo' => function () use ($C2, $tut, $jRect, $jPruebaRect, $trRect) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Declaración de la clase y de atributos', '<p><code>public class Rectangulo { private double base; … }</code>. Cada atributo tiene modificador, tipo y nombre. Si no se inicializa, toma un valor por omisión: 0 en números, <code>false</code> en boolean y <code>null</code> en objetos.</p>', $tut('java/javaOO/variables.html', 'Declaring Member Variables')),
        tarjeta('def', 'Constructores', '<p>Método especial con el <b>mismo nombre que la clase</b> y <b>sin tipo de retorno</b>; se ejecuta con <code>new</code>. Puede haber varios (sobrecarga). <code>this(…)</code> llama a otro constructor de la misma clase.</p>', $tut('java/javaOO/constructors.html', 'Providing Constructors for Your Classes')),
        tarjeta('def', 'Getters y setters', '<p><b>get</b>: devuelve el valor de un atributo privado (<code>getBase()</code>; para boolean se usa <code>isX()</code>). <b>set</b>: lo modifica (<code>setBase(double b)</code>) y es el lugar para <b>validar</b> el dato.</p>'),
        tarjeta('def', 'this', '<p>Referencia al objeto actual. <code>this.base = base;</code> distingue el atributo del parámetro que se llama igual.</p>', $tut('java/javaOO/thiskey.html', 'Using the this Keyword')),
      ]) .
      explora('gs-sec', 'Get y set en acción: envío y recepción', '<p class="gs-lead">Imagina una página web donde alguien escribe la base de un rectángulo. El navegador <b>envía</b> el dato al programa en Java (en la práctica, a través de un servidor), que lo guarda con <code>setBase</code>; cuando la página lo <b>pide</b>, el programa lo devuelve con <code>getBase</code>. Mira las dos líneas de flujo: arriba viaja lo que se <b>envía</b>, abajo lo que se <b>recibe</b>.</p><div class="gs" id="gs-lab"><div class="gs-win gs-nav" role="group" aria-label="Ventana de navegador simulada"><div class="gs-bar"><span class="gs-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="gs-url"><i class="bi bi-lock-fill" aria-hidden="true"></i> mitienda.mx/rectangulo</span></div><div class="gs-cuerpo"><label for="gs-v" class="gs-et">Base del rectángulo</label><input id="gs-v" type="number" step="any" value="7" inputmode="decimal"><div class="gs-btns"><button type="button" class="btn-lab" id="gs-set"><i class="bi bi-upload" aria-hidden="true"></i> Enviar (set)</button><button type="button" class="btn-lab btn-lab--sec" id="gs-get"><i class="bi bi-download" aria-hidden="true"></i> Consultar (get)</button></div><div class="gs-pant" id="gs-pant" aria-live="polite">Base guardada: <b>?</b></div></div></div><div class="gs-flujo" aria-hidden="true"><div class="gs-via gs-via--env"><span class="gs-et-via">envío →</span><span class="gs-pkt" id="gs-p1"></span></div><div class="gs-via gs-via--rec"><span class="gs-et-via">← recepción</span><span class="gs-pkt" id="gs-p2"></span></div></div><div class="gs-win gs-ide" role="group" aria-label="Ventana del IDE simulada con la clase Rectangulo"><div class="gs-bar gs-bar--ide"><span class="gs-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="gs-url"><i class="bi bi-filetype-java" aria-hidden="true"></i> Rectangulo.java — IDE</span></div><ol class="gs-cod" id="gs-cod"></ol><div class="gs-obj"><span class="gs-obj__t">objeto <code>r</code> en memoria</span><span class="gs-obj__a"><i class="bi bi-lock-fill" aria-hidden="true"></i> private double base = <b id="gs-base">4</b></span></div></div></div><p class="gs-msg" id="gs-msg" aria-live="polite">Escribe un valor y pulsa <b>Enviar (set)</b> o <b>Consultar (get)</b>. Prueba también con un número negativo.</p>') .
      '<figure class="mx-figura uml-sm">' . svg('Diagrama de clase de Rectangulo', '0 0 640 260', 'mx-fig', ' id="uml-rect"') . '</figure>' .
      ide(1, 'Rectangulo y su prueba', [['Rectangulo.java', $jRect], ['PruebaRectangulo.java (main)', $jPruebaRect]], "r1: 1.0 x 1.0\nr2 área = 10.0\nr2 base = 4.0\nr2 perímetro = 17.0", $trRect) .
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
  'cuerpo' => function () use ($C3, $tut, $fSRP, $fMVC, $fGoF, $jProducto, $jTicket, $jTienda, $fDijkstra, $fBohm, $fRoyce, $trTienda, $jMvcProducto, $jMvcVista, $jMvcControl, $jMvcMain, $trMvc) {
    $a = explora('ep-sec', 'Antes y ahora: de la programación estructurada a la POO', '<p class="ep-lead">Antes de la POO, la forma más común de programar era la <b>programación estructurada</b>: un programa principal que baja <b>en cascada</b> de arriba hacia abajo, llamando funciones que comparten los mismos datos. Usa solo tres estructuras de control: secuencia, selección e iteración (Böhm y Jacopini, 1966), y evita los saltos <code>goto</code> (Dijkstra, 1968). La <b>POO</b> agrupa datos y comportamiento en objetos que colaboran enviándose mensajes.</p><div class="ep" id="ep-lab"><div class="ep-col ep-antes"><h4><i class="bi bi-arrow-down-circle" aria-hidden="true"></i> Antes: estructurada</h4><div class="ep-cas"><div class="ep-glob" data-ep="g"><i class="bi bi-database" aria-hidden="true"></i> Datos globales<br><code>nombre · precio · cantidad · total</code></div><ol class="ep-pasos"><li data-ep="1"><code>leerDatos()</code></li><li data-ep="2"><code>calcularTotal()</code></li><li data-ep="3"><code>aplicarDescuento()</code></li><li data-ep="4"><code>imprimirTicket()</code></li></ol></div></div><div class="ep-col ep-ahora"><h4><i class="bi bi-diagram-3" aria-hidden="true"></i> Ahora: POO</h4><div class="ep-obj"><div class="ep-o" data-ep="p"><b>Producto</b><small>nombre, precio<br>getPrecio()</small></div><div class="ep-o" data-ep="t"><b>Ticket</b><small>total, artículos<br>agregar()</small></div><div class="ep-o" data-ep="m"><b>Tienda</b><small>main<br>imprime</small></div></div><p class="ep-men"><span>Tienda → <code>t.agregar(p, 2)</code> → Ticket</span><span>Ticket → <code>p.getPrecio()</code> → Producto</span></p></div></div><div class="ep-ctl"><button type="button" class="btn-lab" id="ep-cambio"><i class="bi bi-lightning-charge" aria-hidden="true"></i> Simular un cambio: el precio ahora incluye IVA</button><button type="button" class="btn-lab btn-lab--sec" id="ep-rei"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Reiniciar</button></div><p class="ep-msg" id="ep-msg" aria-live="polite">Pulsa el botón y observa cuántas partes de cada programa hay que revisar cuando cambia la forma de guardar el precio.</p><div class="tabla-wrap"><table class="tabla-eq ep-tabla"><caption>Comparativa: antes y ahora</caption><thead><tr><th scope="col">Aspecto</th><th scope="col">Programación estructurada</th><th scope="col">POO</th></tr></thead><tbody><tr><th scope="row">Organización</th><td>Programa principal dividido en funciones que se ejecutan de arriba hacia abajo.</td><td>Clases que agrupan datos y métodos; los objetos colaboran con mensajes.</td></tr><tr><th scope="row">Datos</th><td>Suelen compartirse entre varias funciones.</td><td>Encapsulados (<code>private</code>); solo se usan a través de métodos.</td></tr><tr><th scope="row">Un cambio</th><td>Puede obligar a revisar todas las funciones que usan ese dato.</td><td>Se concentra en la clase responsable.</td></tr><tr><th scope="row">Reutilizar</th><td>Copiar y adaptar funciones.</td><td>Reutilizar clases completas (composición, herencia).</td></tr><tr><th scope="row">Trabajo en equipo</th><td>Un archivo grande que varios editan.</td><td>Cada clase en su archivo y cada responsabilidad en su carpeta.</td></tr><tr><th scope="row">Lenguajes típicos</th><td>C, Pascal</td><td>Java, C#, Python</td></tr></tbody></table></div><p class="mx-nota">La POO no elimina lo estructurado: <b>dentro de cada método</b> se siguen usando secuencia, <code>if</code> y ciclos. Ojo: el «modelo en cascada» (Royce, 1970) es otra cosa, una forma de organizar las <b>etapas</b> de un proyecto, no una forma de escribir código.</p><h4 class="ep-h">Introducción a MVC: cada responsabilidad en su carpeta</h4><p>El patrón <b>Modelo-Vista-Controlador</b> lleva la idea más lejos: separa el programa en tres carpetas (en Java, <b>paquetes</b>). Toca un archivo del árbol para abrirlo en la ventana del IDE.</p><div class="ep-mvc"><div class="ep-arbol" role="group" aria-label="Carpetas del proyecto MVC"><div class="ep-f"><i class="bi bi-folder2-open" aria-hidden="true"></i> TiendaMVC/src</div><div class="ep-f ep-f--m"><i class="bi bi-folder-fill" aria-hidden="true"></i> modelo/ <small>datos y reglas</small></div><button type="button" class="ep-a" data-tab="0"><i class="bi bi-filetype-java" aria-hidden="true"></i> Producto.java</button><div class="ep-f ep-f--v"><i class="bi bi-folder-fill" aria-hidden="true"></i> vista/ <small>lo que ve el usuario</small></div><button type="button" class="ep-a" data-tab="1"><i class="bi bi-filetype-java" aria-hidden="true"></i> VistaTicket.java</button><div class="ep-f ep-f--c"><i class="bi bi-folder-fill" aria-hidden="true"></i> controlador/ <small>coordina</small></div><button type="button" class="ep-a" data-tab="2"><i class="bi bi-filetype-java" aria-hidden="true"></i> ControladorTienda.java</button><button type="button" class="ep-a ep-a--main" data-tab="3"><i class="bi bi-filetype-java" aria-hidden="true"></i> Main.java <small>(arranca)</small></button></div><div class="ep-ide">' . ide(1, 'TiendaMVC', [['modelo/Producto.java', $jMvcProducto], ['vista/VistaTicket.java', $jMvcVista], ['controlador/ControladorTienda.java', $jMvcControl], ['Main.java (main)', $jMvcMain]], 'Cuaderno: $35.5', $trMvc) . '</div></div>') . st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Instanciación y notación punto', '<p><code>Ticket t = new Ticket();</code> crea un objeto y guarda su <b>referencia</b>. Con la notación punto se usan sus miembros: <code>t.agregar(p, 2)</code> envía un <b>mensaje</b> (llama a un método); <code>t.total</code> accedería a un atributo si fuera visible.</p>', $tut('java/javaOO/usingobject.html', 'Using Objects')),
        tarjeta('def', 'Colaboración de clases', '<p>Un programa orientado a objetos es un conjunto de objetos que <b>colaboran</b> enviándose mensajes: <code>Ticket</code> pide su precio a cada <code>Producto</code>. El diagrama clase-objeto muestra las clases, las instancias y sus relaciones.</p>'),
        tarjeta('def', 'Principio de responsabilidad única', '<p>«Una clase debe tener una sola razón para cambiar». <code>Producto</code> guarda datos de un artículo; <code>Ticket</code> acumula la compra; <code>Tienda</code> (main) muestra resultados. Si cambia el formato de impresión, solo cambia <code>Tienda</code>.</p>', $fSRP),
        tarjeta('def', 'Diagrama de secuencia', '<p>Diagrama UML de interacción: los participantes van en columnas con su <b>línea de vida</b> (vertical) y los mensajes son flechas en el orden en que ocurren (de arriba hacia abajo); la flecha punteada es un retorno.</p>', F('uml')),
        tarjeta('ctx', 'Patrón Modelo-Vista-Controlador (MVC)', '<p>Patrón de diseño que separa tres responsabilidades: <b>Modelo</b> (datos y reglas del problema), <b>Vista</b> (presentación al usuario) y <b>Controlador</b> (recibe las acciones del usuario y coordina modelo y vista). Se describió para Smalltalk-80 y se usa en Swing y en la web.</p>', $fMVC . ' ' . $fGoF),
      ]) .
      ide(1, 'Tienda: tres clases, un programa', [['Producto.java', $jProducto], ['Ticket.java', $jTicket], ['Tienda.java (main)', $jTienda]], "Artículos: 5\nTotal: 95.0 pesos", $trTienda) .
      ejemplo('ej-seq', 'Ejemplo interactivo: diagrama de secuencia de la compra', 'Cambia las cantidades. Cada paso es un mensaje entre objetos; el diagrama resalta el mensaje actual y la tabla muestra el estado del ticket.',
        [campo('nc', 'Cuadernos', '2', 'number', ['min' => '0', 'max' => '20', 'ancho' => '6ch']), campo('nl', 'Lápices', '3', 'number', ['min' => '0', 'max' => '20', 'ancho' => '6ch'])],
        '<figure class="mx-figura seq-fig">' . svg('Diagrama de secuencia de Tienda, Producto y Ticket', '0 0 680 400') . '</figure><div id="seq-estado" aria-live="polite"></div>', '', '', [['2 y 3', ['nc' => '2', 'nl' => '3']], ['5 y 0', ['nc' => '5', 'nl' => '0']]], 'Simular') .
      actividad('act-mvc', '<p>¿A qué parte del patrón MVC pertenece cada responsabilidad?</p><div id="mvc-lista"></div><button type="button" class="btn-lab" id="mvc-rev">Revisar</button><p class="lab-msg" id="mvc-msg" role="alert"></p>');
    return leccion('a6', 'Colaboración', $C3, '6', $a, 6, null, 'Instanciación · notación punto · responsabilidad única · secuencia · MVC') .
      ejercicios() . fuentes([F('prog'), $tut('java/javaOO/usingobject.html', 'Using Objects'), $fSRP, F('uml'), $fMVC, $fGoF, $fBohm, $fDijkstra, $fRoyce, $tut('java/package/index.html', 'Packages')]);
  },
],

/* ===================== 1.5 ===================== */
'CIB2-U1-T05' => [
  'sub' => 'Clase.metodo() · objeto.metodo()', 'sub_aria' => 'Clase punto método, objeto punto método',
  'cuerpo' => function () use ($C4, $tut, $jConv, $jCont, $jPruebaMet, $trMetodos) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Método de instancia', '<p>Opera sobre el estado de <b>un objeto</b>; se invoca con una referencia: <code>a.incrementar()</code>. Cada objeto tiene sus propios atributos de instancia.</p>'),
        tarjeta('def', 'Método de clase (static)', '<p>Pertenece a la <b>clase</b>, no a un objeto; se invoca con el nombre de la clase: <code>Conversor.aFahrenheit(25)</code>, <code>Math.sqrt(2)</code>. No puede usar atributos de instancia. Un atributo <code>static</code> es compartido por todos los objetos.</p>', $tut('java/javaOO/classvars.html', 'Understanding Class Members')),
        tarjeta('def', 'Componentes de un método', '<pre class="mini-pre">public static double promedio(double a, double b) {\n    return (a + b) / 2;\n}</pre>' . lista(['<b>Modificador de acceso</b> (public, private…).', '<b>Otros modificadores</b> (static, final, abstract).', '<b>Tipo de retorno</b> (void si no devuelve nada).', '<b>Identificador</b> (nombre, en minúscula y verbo).', '<b>Parámetros</b> entre paréntesis.', '<b>Cuerpo</b> entre llaves.']), $tut('java/javaOO/methods.html', 'Defining Methods')),
        tarjeta('def', 'Declaración (encabezado) y firma', '<p>La <b>declaración</b> es el encabezado completo. La <b>firma</b> solo incluye el <b>nombre y los tipos de los parámetros</b>: <code>promedio(double, double)</code>. Dos métodos de una clase no pueden tener la misma firma; con firmas distintas y el mismo nombre hay <b>sobrecarga</b>.</p>', F('jls')),
      ]) .
      st('Tipos de colaboración entre clases') .
      '<figure class="mx-figura">' . svg('Cuatro tipos de relación en UML', '0 0 640 300', 'mx-fig', ' id="uml-rel"') . '</figure>' .
      tabla(['Relación', 'Significado', 'UML', 'Java'], [['Uso (dependencia)', 'una clase usa a otra temporalmente (parámetro o variable local)', 'flecha punteada abierta', '<code>void agregar(Producto p)</code>'], ['Herencia', '«es un»', 'línea con triángulo hueco', '<code>class Estudiante extends Persona</code>'], ['Implementación', 'cumple el contrato de una interfaz', 'punteada con triángulo hueco', '<code>class Fijo implements Imprimible</code>'], ['Agregación', '«tiene un»: parte que puede existir sin el todo', 'línea con rombo (hueco en agregación; relleno en composición)', 'un atributo <code>ArrayList&lt;Alumno&gt;</code> en <code>Grupo</code>']]) .
      ide(1, 'Métodos de clase y de instancia', [['Conversor.java (método de clase)', $jConv], ['Contador.java (static e instancia)', $jCont], ['PruebaMetodos.java (main)', $jPruebaMet]], "77.0\na = 2, b = 1\nCreados: 2", $trMetodos) .
      ejemplo('ej-firma', 'Ejemplo interactivo: anatomía de un método', 'Escribe el encabezado de un método. Los pasos identifican cada componente y obtienen su firma. Tus datos se guardan en este navegador.',
        [campo('h', 'Encabezado', 'public static double promedio(double a, double b)', 'text', ['ancho' => '40ch'])], '<div id="firma-vis" class="lex-tokens" aria-live="polite"></div>', '', '',
        [['promedio', ['h' => 'public static double promedio(double a, double b)']], ['setNombre', ['h' => 'public void setNombre(String nombre)']], ['privado', ['h' => 'private boolean esValido(int edad, String curp)']], ['main', ['h' => 'public static void main(String[] args)']]], 'Analizar') .
      actividad('act-rel', '<p>¿Qué tipo de colaboración describe cada caso?</p><div id="rel-lista"></div><button type="button" class="btn-lab" id="rel-rev">Revisar</button><p class="lab-msg" id="rel-msg" role="alert"></p>');
    return leccion('a7', 'Métodos', $C4, '7', $a, 7, null, 'Clase e instancia · componentes · firma · uso, herencia, implementación, agregación') .
      ejercicios() . fuentes([F('prog'), $tut('java/javaOO/methods.html', 'Defining Methods'), $tut('java/javaOO/classvars.html', 'Understanding Class Members'), F('jls'), F('uml')]);
  },
],

];
