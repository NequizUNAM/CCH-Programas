<?php
/* Cibernética y Computación II · Unidad 3. Herencia y polimorfismo (3.1 a 3.5).
   Programas de consola con salida esperada verificada a mano (JLS / API). javax.swing se reserva para la Unidad 4 (README). */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00';
$T = 'https://docs.oracle.com/javase/tutorial/';
$tut = function ($ruta, $tit) use ($T) { return 'Oracle. ' . enlace($T . $ruta, "«{$tit}»") . ', <i>The Java Tutorials</i>.'; };
$fObj = 'Oracle. ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html', '«Class Object»') . ', <i>Java SE 21 API</i>.';
$fBooch = 'Booch, G. <i>et al.</i> (2007). <i>Object-Oriented Analysis and Design with Applications</i> (3.ª ed.), cap. 3 «Classes and Objects». Addison-Wesley.';
$fOMS = 'Organización Mundial de la Salud. ' . enlace('https://www.who.int/es/news-room/fact-sheets/detail/obesity-and-overweight', '«Obesidad y sobrepeso»') . ' (nota descriptiva).';
$fMVC = 'Krasner, G. E. y Pope, S. T. (1988). «A Cookbook for Using the Model-View-Controller User Interface Paradigm in Smalltalk-80». <i>Journal of Object-Oriented Programming</i>, 1(3), 26–49.';

/* ---------- 3.1 ---------- */
$jPersona = <<<'J'
public class Persona {
    protected String nombre;
    protected int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    public String presentarse() {
        return "Soy " + nombre + ", tengo " + edad + " años";
    }
}
J;
$jEst = <<<'J'
public class Estudiante extends Persona {
    private String cuenta;

    public Estudiante(String nombre, int edad, String cuenta) {
        super(nombre, edad);       // constructor de Persona
        this.cuenta = cuenta;      // atributo nuevo
    }

    public String getCuenta() {    // método nuevo
        return cuenta;
    }
}
J;
$jProf = <<<'J'
public class Profesor extends Persona {
    private String materia;

    public Profesor(String nombre, int edad, String materia) {
        super(nombre, edad);
        this.materia = materia;
    }

    @Override
    public String presentarse() {
        return super.presentarse() + " y doy " + materia;
    }
}
J;
$jEscuela = <<<'J'
public class Escuela {
    public static void main(String[] args) {
        Estudiante e = new Estudiante("Ana", 16, "323001234");
        Profesor p = new Profesor("Elena", 41, "Cibernética");
        System.out.println(e.presentarse());
        System.out.println("Cuenta: " + e.getCuenta());
        System.out.println(p.presentarse());
    }
}
J;
$jCadena = <<<'J'
class Persona {
    protected String nombre;
    protected int edad;

    Persona(String nombre, int edad) {
        super();                   // Object()
        this.nombre = nombre;
        this.edad = edad;
    }
}

class Estudiante extends Persona {
    private String cuenta;

    Estudiante(String nombre, int edad, String cuenta) {
        super(nombre, edad);
        this.cuenta = cuenta;
    }
}

public class Cadena {
    public static void main(String[] args) {
        Estudiante e = new Estudiante("Ana", 16, "323001234");
        System.out.println(e.nombre + " (" + e.edad + ")");
    }
}
J;
$jEnv = <<<'J'
public class Envolturas {
    public static void main(String[] args) {
        Integer a = Integer.valueOf(5);
        Double d = 2.5;                 // autoboxing: double → Double
        int b = a + 1;                  // unboxing: Integer → int
        Object[] cosas = {a, d, "hola", Boolean.TRUE};
        for (Object o : cosas) {
            System.out.println(o.getClass().getName() + " " + o);
        }
        System.out.println(b);
    }
}
J;

/* ---------- 3.2 ---------- */
$jFigura = <<<'J'
public class Figura {
    public double getArea() {
        return 0;
    }

    @Override
    public String toString() {
        return getClass().getSimpleName() + " de área " + getArea();
    }
}
J;
$jRect = <<<'J'
public class Rectangulo extends Figura {
    private double base, altura;

    public Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    @Override
    public double getArea() {
        return base * altura;
    }
}
J;
$jCirc = <<<'J'
public class Circulo extends Figura {
    private double radio;

    public Circulo(double radio) {
        this.radio = radio;
    }

    @Override
    public double getArea() {
        return Math.PI * radio * radio;
    }
}
J;
$jPruebaFig = <<<'J'
public class PruebaFiguras {
    public static void main(String[] args) {
        Figura[] figs = { new Rectangulo(3, 4), new Circulo(1), new Rectangulo(2, 2.5) };
        double total = 0;
        for (Figura f : figs) {
            System.out.println(f);          // llama a f.toString()
            total += f.getArea();
        }
        System.out.println("Área total: " + total);
    }
}
J;
$jPunto = <<<'J'
public class Punto {
    private int x, y;

    public Punto(int x, int y) {
        this.x = x;
        this.y = y;
    }
}
J;

/* ---------- 3.3 ---------- */
$jFuncion = <<<'J'
public abstract class Funcion {
    public abstract double f(double x);      // cada subclase la define

    public void tabular(double a, double b, int n) {
        double h = (b - a) / n;
        for (int i = 0; i <= n; i++) {
            double x = a + i * h;
            System.out.println(x + "\t" + f(x));
        }
    }

    public double riemann(double a, double b, int n) {
        double h = (b - a) / n, suma = 0;
        for (int i = 0; i < n; i++) {
            suma += f(a + i * h);            // extremo izquierdo
        }
        return suma * h;
    }
}
J;
$jCuadrado = <<<'J'
public class Cuadrado extends Funcion {
    @Override
    public double f(double x) {
        return x * x;
    }
}
J;
$jPruebaFun = <<<'J'
public class PruebaFuncion {
    public static void main(String[] args) {
        Funcion q = new Cuadrado();              // clase aparte
        q.tabular(0, 2, 4);
        System.out.println("x² en [0, 2], n = 4: " + q.riemann(0, 2, 4));

        Funcion lin = new Funcion() {            // clase anónima
            @Override
            public double f(double x) {
                return 2 * x + 1;
            }
        };
        System.out.println("2x + 1 en [0, 1], n = 4: " + lin.riemann(0, 1, 4));
    }
}
J;
$jAnidada = <<<'J'
public class Principal {
    static class Cubo extends Funcion {          // clase anidada (contenida)
        @Override
        public double f(double x) {
            return x * x * x;
        }
    }

    public static void main(String[] args) {
        Funcion c = new Cubo();
        System.out.println(c.riemann(0, 1, 2));
    }
}
J;
$jEvaluable = <<<'J'
public interface Evaluable {
    double f(double x);                          // public y abstract implícitos
}

public class Recta implements Evaluable {        // clase de implementación
    private double m, b;

    public Recta(double m, double b) {
        this.m = m;
        this.b = b;
    }

    @Override
    public double f(double x) {
        return m * x + b;
    }
}
J;
$jImc = <<<'J'
public abstract class Imc {
    protected double peso, estatura;

    public Imc(double peso, double estatura) {
        this.peso = peso;
        this.estatura = estatura;
    }

    public double calcular() {
        return peso / (estatura * estatura);
    }

    public abstract String interpretar();
}

public class ImcAdulto extends Imc {
    public ImcAdulto(double peso, double estatura) {
        super(peso, estatura);
    }

    @Override
    public String interpretar() {
        double imc = calcular();
        if (imc < 18.5) return "Bajo peso";
        else if (imc < 25) return "Peso normal";
        else if (imc < 30) return "Sobrepeso";
        else return "Obesidad";
    }
}

public class ImcAdolescente extends Imc {
    private double z;    // puntuación z del IMC para la edad (OMS, 5 a 19 años)

    public ImcAdolescente(double peso, double estatura, double z) {
        super(peso, estatura);
        this.z = z;
    }

    @Override
    public String interpretar() {
        if (z < -2) return "Delgadez";
        else if (z <= 1) return "Normal";
        else if (z <= 2) return "Sobrepeso";
        else return "Obesidad";
    }
}
J;
$jPruebaImc = <<<'J'
public class PruebaImc {
    public static void main(String[] args) {
        Imc[] casos = { new ImcAdulto(70, 1.75), new ImcAdolescente(60, 1.65, 1.4) };
        for (Imc c : casos) {
            System.out.println(c.getClass().getSimpleName() + ": " + c.interpretar());
        }
    }
}
J;

/* ---------- 3.4 ---------- */
$jVeh = <<<'J'
public class Vehiculo {
    protected String marca;

    public Vehiculo(String marca) {
        this.marca = marca;
    }

    public String mover() {
        return marca + " se mueve";
    }

    public String mover(int km) {                 // sobrecarga: otra firma
        return this.mover() + " " + km + " km";
    }

    @Override
    public String toString() {                    // sobrescribe Object.toString()
        return "Vehículo " + marca;
    }
}

public class Auto extends Vehiculo {
    public Auto(String marca) {
        super(marca);
    }

    @Override
    public String mover() {                       // sobrescritura
        return marca + " avanza con motor";
    }
}

public class Bicicleta extends Vehiculo {
    public Bicicleta(String marca) {
        super(marca);
    }

    @Override
    public String mover() {
        return super.mover() + " con pedales";    // reutiliza la versión de la superclase
    }
}
J;
$jPruebaVeh = <<<'J'
public class PruebaVehiculos {
    public static void main(String[] args) {
        Vehiculo[] vs = { new Auto("Sol"), new Bicicleta("Luna") };
        for (Vehiculo v : vs) {
            System.out.println(v + ": " + v.mover(5));
            if (v instanceof Auto) {
                System.out.println("  es un Auto");
            }
        }
    }
}
J;

/* ---------- 3.5 ---------- */
$jCalc = <<<'J'
public class CalculadoraImc {                     // LÓGICA: no lee ni escribe
    public double calcular(double peso, double estatura) {
        if (peso <= 0 || estatura <= 0) {
            throw new IllegalArgumentException("Peso y estatura deben ser positivos");
        }
        return peso / (estatura * estatura);
    }

    public String interpretar(double imc) {
        if (imc < 18.5) return "Bajo peso";
        else if (imc < 25) return "Peso normal";
        else if (imc < 30) return "Sobrepeso";
        else return "Obesidad";
    }
}
J;
$jVista = <<<'J'
import java.util.Scanner;

public class VistaConsola {                        // PRESENTACIÓN: solo entrada y salida
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        CalculadoraImc calc = new CalculadoraImc();
        System.out.print("Peso (kg): ");
        double peso = sc.nextDouble();
        System.out.print("Estatura (m): ");
        double est = sc.nextDouble();
        try {
            double imc = calc.calcular(peso, est);
            System.out.println("IMC: " + Math.round(imc * 10) / 10.0);
            System.out.println(calc.interpretar(imc));
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
J;

/* Ventana IDE (punto 76): los archivos que traían varias clases se separan en pestañas, una por clase */
$sep = function ($j) { return preg_split('/\n\n(?=public class )/', str_replace("\r\n", "\n", $j)); };
$jImcP = $sep($jImc); $jVehP = $sep($jVeh); $jEvalP = $sep($jEvaluable);
$trEscuela = [
  [3, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [3, 'Estudiante e = new', '<code>new Estudiante("Ana", 16, "323001234")</code>.', [], null],
  [1, 'super(nombre, edad);', 'Lo primero del constructor: <code>super(…)</code> llama al constructor de Persona.', ['nombre' => '"Ana"', 'edad' => '16', 'cuenta' => '"323001234"'], null],
  [0, 'this.nombre = nombre;', 'Persona inicializa los atributos heredados.', ['this.nombre' => '"Ana"', 'this.edad' => '16'], null],
  [1, 'this.cuenta = cuenta;', 'Después Estudiante guarda su atributo nuevo.', ['this.nombre' => '"Ana"', 'this.edad' => '16', 'this.cuenta' => '"323001234"'], null],
  [3, 'Profesor p = new', '<code>new Profesor("Elena", 41, "Cibernética")</code>.', ['e' => 'Estudiante("Ana")'], null],
  [2, 'super(nombre, edad);', '<code>super</code> → constructor de Persona con "Elena" y 41.', ['this.nombre' => '"Elena"', 'this.edad' => '41'], null],
  [2, 'this.materia = materia;', 'Profesor guarda su atributo nuevo.', ['this.nombre' => '"Elena"', 'this.edad' => '41', 'this.materia' => '"Cibernética"'], null],
  [3, 'e.presentarse()', 'Estudiante no redefine <code>presentarse</code>: se usa el heredado de Persona.', ['e' => 'Estudiante("Ana")', 'p' => 'Profesor("Elena")'], null],
  [0, 'return "Soy "', '"Soy " + "Ana" + ", tengo " + 16 + " años".', ['nombre' => '"Ana"', 'edad' => '16'], null],
  [3, 'e.presentarse()', 'Se imprime.', [], 'Soy Ana, tengo 16 años'],
  [1, 'return cuenta;', '<code>getCuenta()</code>: método nuevo de Estudiante.', ['cuenta' => '"323001234"'], null],
  [3, '"Cuenta: "', 'Se imprime.', [], 'Cuenta: 323001234'],
  [3, 'p.presentarse()', 'Profesor sí redefine <code>presentarse</code> (<code>@Override</code>).', [], null],
  [2, 'return super.presentarse()', '<code>super.presentarse()</code> usa la versión de Persona y le agrega la materia.', ['materia' => '"Cibernética"'], null],
  [0, 'return "Soy "', 'Persona arma "Soy Elena, tengo 41 años".', ['nombre' => '"Elena"', 'edad' => '41'], null],
  [3, 'p.presentarse()', 'Se imprime la versión completa.', [], 'Soy Elena, tengo 41 años y doy Cibernética'],
];
$trFig = [
  [3, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [3, 'Figura[] figs', 'Arreglo de tipo Figura con tres objetos de sus subclases.', ['figs' => '{Rectangulo(3, 4), Circulo(1), Rectangulo(2, 2.5)}'], null],
  [3, 'double total = 0;', 'El acumulador empieza en 0.0.', ['total' => '0.0'], null],
  [3, 'System.out.println(f);', 'f = figs[0], un Rectangulo: <code>println</code> llama a <code>f.toString()</code>.', ['f' => 'Rectangulo(3.0, 4.0)', 'total' => '0.0'], null],
  [0, 'return getClass().getSimpleName()', '<code>toString()</code> está en Figura; <code>getClass().getSimpleName()</code> da "Rectangulo".', [], null],
  [1, 'return base * altura;', '<code>getArea()</code> por enlace dinámico: la versión de Rectangulo → 3.0 × 4.0 = 12.0.', ['base' => '3.0', 'altura' => '4.0'], null],
  [3, 'System.out.println(f);', 'Se imprime.', ['f' => 'Rectangulo(3.0, 4.0)', 'total' => '0.0'], 'Rectangulo de área 12.0'],
  [3, 'total += f.getArea();', 'total = 0.0 + 12.0 = 12.0.', ['total' => '12.0'], null],
  [2, 'return Math.PI * radio * radio;', 'f = figs[1], un Circulo: π × 1 × 1 = 3.141592653589793.', ['radio' => '1.0'], null],
  [3, 'System.out.println(f);', 'Se imprime.', ['f' => 'Circulo(1.0)', 'total' => '12.0'], 'Circulo de área 3.141592653589793'],
  [3, 'total += f.getArea();', 'total = 12.0 + 3.141592653589793 = 15.141592653589793.', ['total' => '15.141592653589793'], null],
  [1, 'return base * altura;', 'f = figs[2]: 2.0 × 2.5 = 5.0.', ['base' => '2.0', 'altura' => '2.5'], null],
  [3, 'System.out.println(f);', 'Se imprime.', ['f' => 'Rectangulo(2.0, 2.5)', 'total' => '15.141592653589793'], 'Rectangulo de área 5.0'],
  [3, 'total += f.getArea();', 'total = 15.141592653589793 + 5.0 = 20.141592653589793.', ['total' => '20.141592653589793'], null],
  [3, '"Área total: "', 'Se imprime el total.', ['total' => '20.141592653589793'], 'Área total: 20.141592653589793'],
];
$trFun = [
  [2, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [2, 'Funcion q = new Cuadrado();', 'Variable del tipo abstracto; el objeto es de la subclase Cuadrado.', ['q' => 'Cuadrado'], null],
  [2, 'q.tabular(0, 2, 4);', '<code>tabular</code> se hereda de Funcion.', ['q' => 'Cuadrado'], null],
  [0, 'double h = (b - a) / n;', 'h = (2.0 − 0.0) / 4 = 0.5.', ['a' => '0.0', 'b' => '2.0', 'n' => '4', 'h' => '0.5'], null],
  [0, 'System.out.println(x + "\t" + f(x));', 'i = 0: x = 0.0 y <code>f(x)</code> se resuelve en Cuadrado.', ['i' => '0', 'x' => '0.0'], null],
  [1, 'return x * x;', 'Cuadrado: f(0.0) = 0.0 × 0.0 = 0.0.', ['x' => '0.0'], null],
  [0, 'System.out.println(x + "\t" + f(x));', 'Se imprime x, un tabulador y f(x).', ['i' => '0', 'x' => '0.0'], "0.0\t0.0"],
  [0, 'System.out.println(x + "\t" + f(x));', 'i = 1 a 4: x = 0.5, 1.0, 1.5 y 2.0.', ['i' => '4', 'x' => '2.0'], "0.5\t0.25\n1.0\t1.0\n1.5\t2.25\n2.0\t4.0"],
  [0, 'suma += f(a + i * h);', '<code>riemann(0, 2, 4)</code>: suma = f(0) + f(0.5) + f(1) + f(1.5) = 0 + 0.25 + 1 + 2.25 = 3.5.', ['h' => '0.5', 'suma' => '3.5'], null],
  [0, 'return suma * h;', '3.5 × 0.5 = 1.75.', ['suma' => '3.5', 'h' => '0.5'], null],
  [2, '"x² en [0, 2], n = 4: "', 'Se imprime.', [], 'x² en [0, 2], n = 4: 1.75'],
  [2, 'Funcion lin = new Funcion()', 'Clase anónima: se define f(x) = 2x + 1 en el mismo lugar donde se crea el objeto.', [], null],
  [2, 'return 2 * x + 1;', 'Esta <code>f</code> es la que usará <code>riemann</code>.', [], null],
  [0, 'suma += f(a + i * h);', '<code>riemann(0, 1, 4)</code>: h = 0.25; suma = 1 + 1.5 + 2 + 2.5 = 7.0.', ['h' => '0.25', 'suma' => '7.0'], null],
  [0, 'return suma * h;', '7.0 × 0.25 = 1.75.', ['suma' => '7.0', 'h' => '0.25'], null],
  [2, '"2x + 1 en [0, 1], n = 4: "', 'Se imprime.', [], '2x + 1 en [0, 1], n = 4: 1.75'],
];
$trImc = [
  [3, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [3, 'Imc[] casos', 'Arreglo del tipo abstracto Imc con un objeto de cada subclase.', [], null],
  [1, 'super(peso, estatura);', 'ImcAdulto pasa peso y estatura al constructor de Imc.', ['peso' => '70.0', 'estatura' => '1.75'], null],
  [0, 'this.estatura = estatura;', 'Imc guarda los datos comunes.', ['this.peso' => '70.0', 'this.estatura' => '1.75'], null],
  [2, 'this.z = z;', 'ImcAdolescente también llama a <code>super</code> y además guarda z = 1.4.', ['this.peso' => '60.0', 'this.estatura' => '1.65', 'this.z' => '1.4'], null],
  [3, 'c.getClass().getSimpleName()', 'c = casos[0]: <code>c.interpretar()</code> se resuelve en ImcAdulto.', ['c' => 'ImcAdulto'], null],
  [0, 'return peso / (estatura * estatura);', '<code>calcular()</code> heredado: 70.0 / 1.75² = 22.857142857142858.', ['imc' => '22.857142857142858'], null],
  [1, 'else if (imc < 25)', '¿22.86 &lt; 18.5? no; ¿22.86 &lt; 25? sí → "Peso normal".', ['imc' => '22.857142857142858'], null],
  [3, 'c.getClass().getSimpleName()', 'Se imprime el nombre de la clase y la interpretación.', ['c' => 'ImcAdulto'], 'ImcAdulto: Peso normal'],
  [2, 'if (z < -2)', 'c = casos[1]: la versión de ImcAdolescente usa z = 1.4. ¿1.4 &lt; −2? no.', ['z' => '1.4'], null],
  [2, 'else if (z <= 1)', '¿1.4 &lt;= 1? no.', ['z' => '1.4'], null],
  [2, 'else if (z <= 2)', '¿1.4 &lt;= 2? sí → "Sobrepeso".', ['z' => '1.4'], null],
  [3, 'c.getClass().getSimpleName()', 'Se imprime.', ['c' => 'ImcAdolescente'], 'ImcAdolescente: Sobrepeso'],
];
$trVeh = [
  [3, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [3, 'Vehiculo[] vs', 'Arreglo de Vehiculo con un Auto y una Bicicleta: se ejecutan sus dos constructores.', [], null],
  [1, 'super(marca);', 'Auto pasa la marca al constructor de Vehiculo.', ['marca' => '"Sol"'], null],
  [0, 'this.marca = marca;', 'Vehiculo guarda la marca (lo mismo ocurre con la Bicicleta "Luna").', ['this.marca' => '"Sol"'], null],
  [3, 'System.out.println(v + ": " + v.mover(5));', 'v = Auto("Sol"): se concatena <code>v</code> (llama a <code>toString()</code>) con <code>v.mover(5)</code>.', ['v' => 'Auto("Sol")'], null],
  [0, 'return "Vehículo " + marca;', '<code>toString()</code> de Vehiculo (sobrescribe el de Object) → "Vehículo Sol".', ['marca' => '"Sol"'], null],
  [0, 'return this.mover() + " " + km + " km";', '<code>mover(int)</code> solo existe en Vehiculo (sobrecarga); dentro llama a <code>this.mover()</code>.', ['km' => '5'], null],
  [1, 'return marca + " avanza con motor";', 'Enlace dinámico: <code>this</code> es un Auto → "Sol avanza con motor".', ['marca' => '"Sol"'], null],
  [3, 'System.out.println(v + ": " + v.mover(5));', 'Se imprime.', ['v' => 'Auto("Sol")'], 'Vehículo Sol: Sol avanza con motor 5 km'],
  [3, 'if (v instanceof Auto)', '¿v es un Auto? sí.', ['v' => 'Auto("Sol")'], null],
  [3, 'System.out.println("  es un Auto");', 'Se imprime.', ['v' => 'Auto("Sol")'], '  es un Auto'],
  [3, 'System.out.println(v + ": " + v.mover(5));', 'v = Bicicleta("Luna").', ['v' => 'Bicicleta("Luna")'], null],
  [2, 'return super.mover() + " con pedales";', 'La bicicleta reutiliza la versión de la superclase…', ['marca' => '"Luna"'], null],
  [0, 'return marca + " se mueve";', '…que devuelve "Luna se mueve"; se le agrega " con pedales".', ['marca' => '"Luna"'], null],
  [3, 'System.out.println(v + ": " + v.mover(5));', 'Se imprime.', ['v' => 'Bicicleta("Luna")'], 'Vehículo Luna: Luna se mueve con pedales 5 km'],
  [3, 'if (v instanceof Auto)', '¿Una Bicicleta es un Auto? no: no se imprime nada y termina el ciclo.', ['v' => 'Bicicleta("Luna")'], null],
];
$trCalc = [
  [1, 'public static void main', 'Inicia <code>main</code> en la vista.', [], null],
  [1, 'CalculadoraImc calc = new', 'La vista crea el objeto de la lógica.', [], null],
  [1, 'double peso = sc.nextDouble();', 'Se teclea 70.', ['peso' => '70.0'], 'Peso (kg): 70'],
  [1, 'double est = sc.nextDouble();', 'Se teclea 1.75.', ['peso' => '70.0', 'est' => '1.75'], 'Estatura (m): 1.75'],
  [1, 'double imc = calc.calcular(peso, est);', 'La vista le pide el cálculo a la lógica.', ['peso' => '70.0', 'est' => '1.75'], null],
  [0, 'if (peso <= 0 || estatura <= 0)', 'Datos válidos: no se lanza la excepción.', ['peso' => '70.0', 'estatura' => '1.75'], null],
  [0, 'return peso / (estatura * estatura);', '70.0 / 3.0625 = 22.857142857142858.', ['imc' => '22.857142857142858'], null],
  [1, 'Math.round(imc * 10) / 10.0', 'Un decimal: Math.round(228.57…) = 229; 229 / 10.0 = 22.9.', ['imc' => '22.857142857142858'], 'IMC: 22.9'],
  [0, 'else if (imc < 25) return "Peso normal";', '<code>interpretar(22.86)</code>: no es &lt; 18.5; sí es &lt; 25.', ['imc' => '22.857142857142858'], null],
  [1, 'System.out.println(calc.interpretar(imc));', 'La vista solo muestra lo que devolvió la lógica.', [], 'Peso normal'],
];

$cadena = function () { return '<div class="cadena" aria-live="polite"></div>'; };

return [

/* ===================== 3.1 ===================== */
'CIB2-U3-T01' => [
  'sub' => 'Superclase → subclase', 'sub_aria' => 'De la superclase a la subclase',
  'cuerpo' => function () use ($C1, $C2, $C3, $tut, $fObj, $fBooch, $jPersona, $jEst, $jProf, $jEscuela, $jCadena, $jEnv, $trEscuela) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Herencia', '<p>Mecanismo por el que una clase (<b>subclase</b>, clase derivada o hija) se define a partir de otra (<b>superclase</b>, clase base o padre) con <code>extends</code>: recibe sus atributos y métodos y puede <b>agregar</b> nuevos o <b>redefinir</b> los heredados. Así se <b>reutiliza</b> código y se <b>especializa</b> el comportamiento.</p>', $tut('java/IandI/subclasses.html', 'Inheritance')),
        tarjeta('def', 'Jerarquía de clases', '<p>Árbol que forman las clases relacionadas por herencia. En Java cada clase tiene <b>una sola</b> superclase directa (herencia simple) y todas descienden, directa o indirectamente, de <code>java.lang.Object</code>.</p>', $tut('java/IandI/subclasses.html', 'Inheritance')),
        tarjeta('def', 'Relación «es un»', '<p>La herencia modela la relación <b>es un</b>: un <code>Estudiante</code> <i>es una</i> <code>Persona</code>. Si la relación es <b>tiene un</b> (un grupo <i>tiene</i> alumnos), se usa composición o agregación, no herencia.</p>', $fBooch),
      ], 3) . tarjetas([
        tarjeta('def', '<code>this</code>', '<p>Referencia al <b>objeto actual</b>. <code>this.nombre</code> distingue el atributo del parámetro con el mismo nombre; <code>this(…)</code> llama a otro constructor de la misma clase.</p>', $tut('java/javaOO/thiskey.html', 'Using the this Keyword')),
        tarjeta('def', '<code>super</code>', '<p>Referencia a la parte heredada. <code>super(…)</code> llama al constructor de la superclase y debe ser la <b>primera</b> instrucción del constructor; si se omite, Java inserta <code>super()</code>. <code>super.metodo()</code> llama a la versión de la superclase.</p>', $tut('java/IandI/super.html', 'Using the Keyword super')),
        tarjeta('def', 'Lo que no se hereda', '<p>Los <b>constructores</b> no se heredan (por eso cada subclase define los suyos). Los miembros <code>private</code> existen en el objeto, pero la subclase no puede usarlos directamente; <code>protected</code> sí permite el acceso desde subclases.</p>', $tut('java/IandI/subclasses.html', 'Inheritance')),
      ], 3) .
      st('Jerarquía en UML') .
      '<figure class="mx-figura uml-sm">' . svg('Diagrama de clases: Object, Persona, Estudiante y Profesor', '0 0 640 360', 'mx-fig', ' id="uml-her"') . '<figcaption class="mx-nota">La flecha con triángulo hueco apunta a la superclase. <code>#</code> indica <code>protected</code>.</figcaption></figure>' .
      ide(3, 'Escuela: herencia en cuatro archivos', [['Persona.java (superclase)', $jPersona], ['Estudiante.java (agrega atributo y método)', $jEst], ['Profesor.java (redefine presentarse)', $jProf], ['Escuela.java (main)', $jEscuela]], "Soy Ana, tengo 16 años\nCuenta: 323001234\nSoy Elena, tengo 41 años y doy Cibernética", $trEscuela) .
      traza('ej-ctor', 'Ejemplo interactivo: la cadena de constructores', 'Cambia los datos del estudiante. La prueba de escritorio muestra que <code>new Estudiante(…)</code> ejecuta primero el constructor de <code>Persona</code> (y antes el de <code>Object</code>) y después el suyo.',
        [campo('n', 'nombre', 'Ana', 'text', ['ancho' => '10ch']), campo('e', 'edad', '16', 'number', ['ancho' => '6ch']), campo('c', 'cuenta', '323001234', 'text', ['ancho' => '12ch'])],
        codigo(3, 'Cadena.java (prueba de escritorio)', $jCadena), [['Ana', ['n' => 'Ana', 'e' => '16', 'c' => '323001234']], ['Luis', ['n' => 'Luis', 'e' => '17', 'c' => '323004567']]]) .
      ejemplo('ej-busca', 'Ejemplo interactivo: ¿dónde está el método?', 'Elige un objeto y un mensaje. Java busca el método en la clase del objeto y, si no lo encuentra, sube por la jerarquía hasta <code>Object</code>. Tus datos se guardan en este navegador.',
        [campo('o', 'Objeto', [['e', 'e : Estudiante'], ['p', 'p : Profesor'], ['q', 'q : Persona']], 'select'), campo('m', 'Mensaje', [['presentarse()', 'presentarse()'], ['getCuenta()', 'getCuenta()'], ['toString()', 'toString()'], ['getClass()', 'getClass()']], 'select')],
        '<div class="dm"></div><div class="cadena" aria-live="polite"></div>', '', '', [['e.presentarse()', ['o' => 'e', 'm' => 'presentarse()']], ['p.presentarse()', ['o' => 'p', 'm' => 'presentarse()']], ['p.getCuenta()', ['o' => 'p', 'm' => 'getCuenta()']], ['e.getClass()', ['o' => 'e', 'm' => 'getClass()']]], 'Buscar') .
      st('Object y las clases envolventes') . tarjetas([
        tarjeta('def', 'La clase <code>Object</code>', '<p>Raíz de la jerarquía. Todos los objetos heredan sus métodos, entre ellos <code>toString()</code>, <code>equals(Object)</code>, <code>hashCode()</code> y <code>getClass()</code>. Por eso cualquier objeto puede imprimirse o preguntar su clase.</p>', $tut('java/IandI/objectclass.html', 'Object as a Superclass') . ' ' . $fObj),
        tarjeta('def', 'Clases envolventes (wrappers)', '<p>Cada tipo primitivo tiene una clase que lo «envuelve» como objeto: <code>Integer</code> (int), <code>Double</code> (double), <code>Float</code> (float), <code>Boolean</code> (boolean), <code>Character</code> (char), etc. Los primitivos guardan el valor directamente; las envolventes son objetos y descienden de <code>Object</code>.</p>', $tut('java/data/numberclasses.html', 'The Numbers Classes')),
        tarjeta('def', 'Autoboxing y unboxing', '<p>Java convierte automáticamente <code>int → Integer</code> (autoboxing) e <code>Integer → int</code> (unboxing). El constructor <code>new Integer(5)</code> que aparece en textos antiguos está <b>obsoleto</b> desde Java 9; se usa <code>Integer.valueOf(5)</code>.</p>', $tut('java/data/autoboxing.html', 'Autoboxing and Unboxing')),
      ], 3) .
      codigo(3, 'Envolturas.java (arreglo de Object)', $jEnv, "java.lang.Integer 5\njava.lang.Double 2.5\njava.lang.String hola\njava.lang.Boolean true\n6") .
      '<p class="mx-nota">Un arreglo de <code>Object</code> puede guardar <b>cualquier</b> objeto, porque todos «son un» <code>Object</code>. <code>getClass().getName()</code> revela la clase real de cada elemento.</p>' .
      tarjeta('ctx', 'Extiende tus clases (sugerencia del programa)', '<p>A partir de clases del semestre: crea <code>Figura3D</code> a partir de una figura 2D agregando la altura y el cálculo del volumen; agrega a <code>Estadistica</code> una subclase con la desviación estándar que aproveche el promedio ya calculado.</p>') .
      actividad('act-esun', '<p>¿Herencia («es un») o composición («tiene un»)?</p><div id="esun-lista"></div><button type="button" class="btn-lab" id="esun-rev">Revisar</button><p class="lab-msg" id="esun-msg" role="alert"></p>');
    return leccion('a1', 'Herencia', $C1, '1', $a, 1, null, 'Clase · subclase · this y super · atributos y métodos nuevos') .
      ejercicios() . fuentes([F('prog'), $tut('java/IandI/subclasses.html', 'Inheritance'), $tut('java/IandI/super.html', 'Using the Keyword super'), $tut('java/IandI/objectclass.html', 'Object as a Superclass'), $tut('java/data/autoboxing.html', 'Autoboxing and Unboxing'), $fObj, $fBooch, F('uml')]);
  },
],

/* ===================== 3.2 ===================== */
'CIB2-U3-T02' => [
  'sub' => 'Un mensaje, muchas formas', 'sub_aria' => 'Un mismo mensaje con distintas formas',
  'cuerpo' => function () use ($C1, $C2, $tut, $fObj, $fBooch, $jFigura, $jRect, $jCirc, $jPruebaFig, $jPunto, $trFig) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Polimorfismo', '<p>Capacidad de que un <b>mismo mensaje</b> (llamada a método) produzca comportamientos distintos según la clase real del objeto que lo recibe. Una variable de tipo <code>Figura</code> puede referirse a un <code>Rectangulo</code> o a un <code>Circulo</code>.</p>', $tut('java/IandI/polymorphism.html', 'Polymorphism')),
        tarjeta('def', 'Sobrescritura (override)', '<p>Una subclase define un método con la <b>misma firma</b> (nombre y parámetros) y tipo de retorno compatible que uno heredado. La anotación <code>@Override</code> pide al compilador comprobarlo.</p>', $tut('java/IandI/override.html', 'Overriding and Hiding Methods')),
        tarjeta('def', 'Enlace dinámico', '<p>La versión que se ejecuta se decide <b>en tiempo de ejecución</b> por la clase real del objeto (tipo dinámico), no por el tipo de la variable (tipo estático). La JVM empieza a buscar en la clase real y sube por la jerarquía.</p>', $tut('java/IandI/polymorphism.html', 'Polymorphism')),
      ], 3) . tarjetas([
        tarjeta('def', 'Especialización', '<p>Cada subclase redefine solo lo que la distingue (<code>getArea()</code>) y conserva lo común (<code>toString()</code> de <code>Figura</code>).</p>', $fBooch),
        tarjeta('def', 'Automatización', '<p>El código cliente escribe <b>un solo ciclo</b> que funciona con cualquier figura, incluso con clases que se creen después, sin <code>if</code> por tipo.</p>', $fBooch),
        tarjeta('def', '<code>toString()</code> de Object', '<p>Por omisión devuelve <code>getClass().getName() + "@" + Integer.toHexString(hashCode())</code>. <code>System.out.println(obj)</code> llama a <code>obj.toString()</code>; al sobrescribirlo, la impresión cambia.</p>', $fObj),
      ], 3) .
      ide(3, 'Figuras: polimorfismo', [['Figura.java', $jFigura], ['Rectangulo.java', $jRect], ['Circulo.java', $jCirc], ['PruebaFiguras.java (main)', $jPruebaFig]], "Rectangulo de área 12.0\nCirculo de área 3.141592653589793\nRectangulo de área 5.0\nÁrea total: 20.141592653589793", $trFig) .
      '<p class="mx-nota"><code>toString()</code> está escrito una sola vez, en <code>Figura</code>; pero dentro de él, <code>getArea()</code> se resuelve por enlace dinámico y llama a la versión de cada subclase.</p>' .
      ejemplo('ej-poli', 'Ejemplo interactivo: el ciclo polimórfico', 'Escribe las figuras del arreglo: <code>R base altura</code> o <code>C radio</code>, separadas por <b>;</b>. Cada paso muestra el tipo estático, el tipo dinámico y en qué clase se encuentra cada método. Tus datos se guardan en este navegador.',
        [campo('figs', 'Figuras', 'R 3 4; C 1; R 2 2.5', 'text', ['ancho' => '28ch'])],
        '<div class="poli-vis" aria-live="polite"></div><pre class="traza-consola" id="poli-out" aria-live="polite"></pre>', '', '', [['Del código', ['figs' => 'R 3 4; C 1; R 2 2.5']], ['Solo círculos', ['figs' => 'C 1; C 2; C 0.5']], ['Mezcla', ['figs' => 'C 3; R 1 1; R 10 0.5; C 2']]], 'Recorrer') .
      actividad('act-ts', '<p>Imprime un objeto <code>Punto</code> con y sin sobrescribir <code>toString()</code>.</p>' . codigo(3, 'Punto.java (sin toString)', $jPunto) . '<div class="lab-form"><button type="button" class="btn-lab" id="ts-btn" aria-pressed="false">Agregar toString()</button></div><pre class="mini-pre" id="ts-code"></pre><pre class="traza-consola" id="ts-out" aria-live="polite"></pre>') .
      actividad('act-sob', '<p>¿Sobrecarga (misma clase, distinta firma) o sobrescritura (subclase, misma firma)?</p><div id="sob-lista"></div><button type="button" class="btn-lab" id="sob-rev">Revisar</button><p class="lab-msg" id="sob-msg" role="alert"></p>');
    return leccion('a2', 'Polimorfismo', $C2, '2', $a, 2, null, 'Especialización · automatización · toString · enlace dinámico') .
      ejercicios() . fuentes([F('prog'), $tut('java/IandI/polymorphism.html', 'Polymorphism'), $tut('java/IandI/override.html', 'Overriding and Hiding Methods'), $fObj, $fBooch]);
  },
],

/* ===================== 3.3 ===================== */
'CIB2-U3-T03' => [
  'sub' => 'abstract · interface · @Override', 'sub_aria' => 'Clases abstractas, interfaces y sobrescritura',
  'cuerpo' => function () use ($C1, $C3, $tut, $fOMS, $jFuncion, $jCuadrado, $jPruebaFun, $jAnidada, $jEvaluable, $jImc, $jPruebaImc, $trFun, $trImc, $jImcP, $jEvalP) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Método y clase abstractos', '<p>Un método <code>abstract</code> se declara <b>sin cuerpo</b>; obliga a las subclases a implementarlo. Una clase con algún método abstracto debe declararse <code>abstract</code> y <b>no puede instanciarse</b> con <code>new</code>, aunque sí tener atributos, constructores y métodos completos.</p>', $tut('java/IandI/abstract.html', 'Abstract Methods and Classes')),
        tarjeta('def', 'Interfaz', '<p>Tipo que declara un <b>contrato</b>: métodos que una clase promete tener (por omisión <code>public abstract</code>). Se declara con <code>interface</code> y una clase la cumple con <code>implements</code>. Una clase puede implementar <b>varias</b> interfaces, pero heredar de una sola clase.</p>', $tut('java/IandI/createinterface.html', 'Defining an Interface')),
        tarjeta('def', 'Clase de implementación', '<p>Clase concreta que da cuerpo a los métodos abstractos de su superclase o de la interfaz que implementa. Puede escribirse como clase aparte, como clase <b>anidada</b> dentro de otra o como clase <b>anónima</b> en el punto donde se usa.</p>', $tut('java/javaOO/nested.html', 'Nested Classes') . ' ' . $tut('java/javaOO/anonymousclasses.html', 'Anonymous Classes')),
      ], 3) .
      tarjeta('ctx', 'Una idea del programa: f(x) intercambiable', '<p>El algoritmo para <b>tabular</b> una función o aproximar su integral con una <b>suma de Riemann</b> es el mismo para cualquier f(x); lo único que cambia es f(x). Por eso f(x) se declara abstracta y cada subclase la define.</p><p>Suma de Riemann por la izquierda con n rectángulos de ancho ' . tex('h=\\frac{b-a}{n}') . ':</p>' . tex('\\int_a^b f(x)\\,dx\\approx h\\sum_{i=0}^{n-1} f(a+ih)', true), 'Stewart, J. (2012). <i>Cálculo de una variable: trascendentes tempranas</i> (7.ª ed.), sec. 5.1 «Áreas y distancias». Cengage.') .
      ide(3, 'Funcion: clase abstracta, subclase y clase anónima', [['Funcion.java (clase abstracta)', $jFuncion], ['Cuadrado.java (clase de implementación)', $jCuadrado], ['PruebaFuncion.java (main)', $jPruebaFun]], "0.0\t0.0\n0.5\t0.25\n1.0\t1.0\n1.5\t2.25\n2.0\t4.0\nx² en [0, 2], n = 4: 1.75\n2x + 1 en [0, 1], n = 4: 1.75", $trFun) .
      '<p class="mx-nota">Las integrales exactas son ' . tex('\\int_0^2 x^2\\,dx=\\frac{8}{3}') . ' y ' . tex('\\int_0^1 (2x+1)\\,dx=2') . ': con extremos izquierdos en funciones crecientes la suma queda <b>por debajo</b>; al aumentar n se acerca al valor exacto.</p>' .
      codigo(3, 'Principal.java (clase anidada)', $jAnidada, "0.0625") .
      ejemplo('ej-rie', 'Ejemplo interactivo: la misma suma de Riemann para otra f(x)', 'Elige la subclase (la f(x)), el intervalo y el número de rectángulos. El método <code>riemann</code> heredado no cambia; los pasos acumulan cada ' . tex('f(a+ih)') . '. Tus datos se guardan en este navegador.',
        [campo('f', 'Subclase', [['cuad', 'Cuadrado: x * x'], ['lin', 'anónima: 2 * x + 1'], ['cubo', 'Cubo: x * x * x'], ['inv', 'Inversa: 1 / x']], 'select'), campo('a', 'a', '0', 'number', ['step' => 'any', 'ancho' => '6ch']), campo('b', 'b', '2', 'number', ['step' => 'any', 'ancho' => '6ch']), campo('n', 'n', '4', 'number', ['ancho' => '6ch'])],
        '<figure class="mx-figura">' . svg('Gráfica de f(x) con los rectángulos de la suma de Riemann', '0 0 640 320', 'mx-fig', ' id="rie-svg"') . '</figure><pre class="traza-consola" id="rie-out" aria-live="polite"></pre>', '', '',
        [['x², n = 4', ['f' => 'cuad', 'a' => '0', 'b' => '2', 'n' => '4']], ['x², n = 20', ['f' => 'cuad', 'a' => '0', 'b' => '2', 'n' => '20']], ['2x + 1', ['f' => 'lin', 'a' => '0', 'b' => '1', 'n' => '4']], ['1/x en [1, 2]', ['f' => 'inv', 'a' => '1', 'b' => '2', 'n' => '8']]], 'Calcular') .
      st('Interfaz y clase de implementación') .
      ide(3, 'Interfaz y clase de implementación', [['Evaluable.java (interfaz)', $jEvalP[0]], ['Recta.java (implementa Evaluable)', $jEvalP[1]]], null) .
      '<p class="mx-nota">Con <code>Evaluable r = new Recta(2, 1);</code>, la llamada <code>r.f(3)</code> devuelve <code>7.0</code>. La variable tiene el tipo de la interfaz; el objeto es de la clase que la implementa.</p>' .
      st('Especializar la interpretación del IMC (extra clase del programa)') .
      '<p>La fórmula del IMC es común; la interpretación cambia según la población. La OMS clasifica a los adultos con puntos de corte fijos y a las personas de 5 a 19 años con la <b>puntuación z del IMC para la edad</b> (sobrepeso: más de 1 desviación estándar sobre la mediana; obesidad: más de 2; delgadez: menos de −2).</p>' .
      ide(3, 'IMC especializado', [['Imc.java (abstracta)', $jImcP[0]], ['ImcAdulto.java', $jImcP[1]], ['ImcAdolescente.java', $jImcP[2]], ['PruebaImc.java (main)', $jPruebaImc]], "ImcAdulto: Peso normal\nImcAdolescente: Sobrepeso", $trImc) .
      actividad('act-comp', '<p>¿Compila o no compila?</p><div id="comp-lista"></div><button type="button" class="btn-lab" id="comp-rev">Revisar</button><p class="lab-msg" id="comp-msg" role="alert"></p>');
    return leccion('a3', 'Abstracción', $C3, '3', $a, 3, null, 'Sobrescritura · super y this · clases abstractas · interfaces · implementación') .
      ejercicios() . fuentes([F('prog'), $tut('java/IandI/abstract.html', 'Abstract Methods and Classes'), $tut('java/IandI/createinterface.html', 'Defining an Interface'), $tut('java/javaOO/nested.html', 'Nested Classes'), $tut('java/javaOO/anonymousclasses.html', 'Anonymous Classes'), $tut('java/IandI/override.html', 'Overriding and Hiding Methods'), $fOMS, 'Stewart, J. (2012). <i>Cálculo de una variable: trascendentes tempranas</i> (7.ª ed.). Cengage.']);
  },
],

/* ===================== 3.4 ===================== */
'CIB2-U3-T04' => [
  'sub' => 'Árbol de clases desde Object', 'sub_aria' => 'Árbol de clases que parte de Object',
  'cuerpo' => function () use ($C1, $C4, $tut, $fBooch, $jVeh, $jPruebaVeh, $jVehP, $trVeh) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Modelar una jerarquía', '<p>Se buscan atributos y métodos <b>comunes</b> a varias clases y se «suben» a una superclase (<b>generalización</b>); lo particular queda en las subclases (<b>especialización</b>). Se comprueba con la prueba «es un».</p>', $fBooch),
        tarjeta('def', 'Sobrecarga y sobrescritura', '<p><b>Sobrecarga</b>: mismo nombre, <b>distinta firma</b>, normalmente en la misma clase; se elige al compilar según los argumentos. <b>Sobrescritura</b>: <b>misma firma</b> en una subclase; se elige al ejecutar según el objeto.</p>', $tut('java/IandI/override.html', 'Overriding and Hiding Methods') . ' ' . $tut('java/javaOO/methods.html', 'Defining Methods')),
        tarjeta('def', '<code>this.m()</code> frente a <code>super.m()</code>', '<p><code>this.mover()</code> aplica enlace dinámico: ejecuta la versión de la clase <b>real</b> del objeto. <code>super.mover()</code> ejecuta la versión de la <b>superclase</b> inmediata, sin importar el objeto.</p>', $tut('java/IandI/super.html', 'Using the Keyword super')),
        tarjeta('def', '<code>instanceof</code>', '<p><code>obj instanceof Clase</code> es <code>true</code> si el objeto es de esa clase o de una subclase suya. Útil para comprobar la jerarquía, aunque el polimorfismo suele evitar preguntar el tipo.</p>', F('jls')),
      ], 2) .
      ide(3, 'Vehículos: sobrecarga y sobrescritura', [['Vehiculo.java', $jVehP[0]], ['Auto.java', $jVehP[1]], ['Bicicleta.java', $jVehP[2]], ['PruebaVehiculos.java (main)', $jPruebaVeh]], "Vehículo Sol: Sol avanza con motor 5 km\n  es un Auto\nVehículo Luna: Luna se mueve con pedales 5 km", $trVeh) .
      '<p class="mx-nota"><code>mover(5)</code> solo existe en <code>Vehiculo</code>, pero dentro llama a <code>this.mover()</code>, que por enlace dinámico ejecuta la versión de <code>Auto</code> o de <code>Bicicleta</code>. En la bicicleta, <code>super.mover()</code> regresa a la versión de <code>Vehiculo</code>.</p>' .
      ejemplo('ej-jer', 'Ejemplo interactivo: la jerarquía de las clases del curso', 'Escribe una clase por renglón con la forma <code>Clase: Superclase</code> (omite la superclase si es <code>Object</code>). Se dibuja el árbol desde <code>Object</code> y los pasos recorren la cadena de cada clase. Tus datos se guardan en este navegador.',
        ['<label class="mx-ancho" style="--w:100%">Clases<textarea name="cls" rows="7" spellcheck="false" class="form-control font-monospace"></textarea></label>'],
        '<figure class="mx-figura">' . svg('Árbol de clases desde Object', '0 0 640 320', 'mx-fig', ' id="jer-svg"') . '</figure>', '', '',
        [['Clases del curso', ['cls' => "Persona\nEstudiante: Persona\nProfesor: Persona\nFigura\nRectangulo: Figura\nCirculo: Figura\nVehiculo\nAuto: Vehiculo\nBicicleta: Vehiculo"]], ['Funciones', ['cls' => "Funcion\nCuadrado: Funcion\nCubo: Funcion\nRecta: Funcion"]], ['IMC', ['cls' => "Imc\nImcAdulto: Imc\nImcAdolescente: Imc"]], ['Error: ciclo', ['cls' => "A: B\nB: A"]]], 'Dibujar') .
      actividad('act-qm', '<p>¿Qué se ejecuta? Elige el objeto y la llamada; se muestra el resultado y la ruta de búsqueda.</p><form class="lab-form" id="qm-form" novalidate>' .
        campo('o', 'Objeto', [['veh', 'new Vehiculo("Río")'], ['auto', 'new Auto("Sol")'], ['bici', 'new Bicicleta("Luna")']], 'select', ['fid' => 'qm-o']) .
        campo('m', 'Llamada', [['mover()', 'v.mover()'], ['mover(5)', 'v.mover(5)'], ['toString()', 'v.toString()'], ['instanceof', 'v instanceof Auto']], 'select', ['fid' => 'qm-m']) .
        '<button type="submit" class="btn-lab">Ejecutar</button></form><div class="cadena" id="qm-cad" aria-live="polite"></div><pre class="traza-consola" id="qm-out" aria-live="polite"></pre>');
    return leccion('a4', 'Modelado', $C4, '4', $a, 3, null, 'Generalización · especialización · sobrecarga · sobrescritura · this y super') .
      ejercicios() . fuentes([F('prog'), $tut('java/IandI/subclasses.html', 'Inheritance'), $tut('java/IandI/override.html', 'Overriding and Hiding Methods'), $tut('java/IandI/super.html', 'Using the Keyword super'), $fBooch, F('uml'), F('jls')]);
  },
],

/* ===================== 3.5 ===================== */
'CIB2-U3-T05' => [
  'sub' => 'Lógica | presentación', 'sub_aria' => 'Lógica separada de la presentación',
  'cuerpo' => function () use ($C1, $C5, $tut, $fOMS, $fMVC, $jCalc, $jVista, $trCalc) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Separar lógica y presentación', '<p>La <b>lógica</b> (modelo) calcula y valida; la <b>presentación</b> (vista) solo pide datos y muestra resultados. Así la misma lógica sirve para la consola, un formulario o una página, y cada parte se prueba y cambia por separado.</p>', $fMVC),
        tarjeta('def', 'Colaboración de clases', '<p>La vista <b>usa</b> un objeto de la lógica y le envía mensajes (<code>calc.calcular(…)</code>). La lógica no sabe quién la llama: no contiene <code>Scanner</code>, <code>System.out</code> ni componentes gráficos.</p>', $tut('java/javaOO/usingobject.html', 'Using Objects')),
        tarjeta('def', 'Errores como excepciones', '<p>La lógica <b>lanza</b> una excepción si los datos son inválidos y la vista la <b>atrapa</b> para mostrar el mensaje como corresponda (texto en consola o aviso en la ventana).</p>', $tut('essential/exceptions/throwing.html', 'How to Throw Exceptions')),
      ], 3) .
      ide(3, 'IMC en capas: lógica y vista', [['CalculadoraImc.java (lógica)', $jCalc], ['VistaConsola.java (main, presentación)', $jVista]], "Peso (kg): 70\nEstatura (m): 1.75\nIMC: 22.9\nPeso normal", $trCalc) .
      '<p class="mx-nota">Interpretación para adultos según la OMS: bajo peso &lt; 18.5; normal de 18.5 a menos de 25; sobrepeso de 25 a menos de 30; obesidad de 30 en adelante. Para menores de 19 años se usa la versión especializada de la página 3.3.</p>' .
      ejemplo('ej-capas', 'Ejemplo interactivo: los mensajes entre las capas', 'Escribe peso y estatura. El diagrama de secuencia resalta cada mensaje entre la vista y la lógica; con datos inválidos aparece la excepción. Tus datos se guardan en este navegador.',
        [campo('p', 'Peso (kg)', '70', 'number', ['step' => 'any', 'ancho' => '8ch']), campo('e', 'Estatura (m)', '1.75', 'number', ['step' => 'any', 'ancho' => '8ch'])],
        '<figure class="mx-figura seq-fig">' . svg('Diagrama de secuencia entre la vista y la calculadora', '0 0 640 360', 'mx-fig', ' id="seq-imc"') . '</figure><pre class="traza-consola" id="capas-out" aria-live="polite"></pre>', '', '',
        [['70 kg, 1.75 m', ['p' => '70', 'e' => '1.75']], ['48 kg, 1.70 m', ['p' => '48', 'e' => '1.70']], ['95 kg, 1.68 m', ['p' => '95', 'e' => '1.68']], ['Estatura 0', ['p' => '60', 'e' => '0']]], 'Ejecutar') .
      actividad('act-form', '<p>La <b>misma</b> clase <code>CalculadoraImc</code> con otra presentación: un formulario. Escribe los datos y pulsa el botón; el registro muestra qué método de la lógica se llamó. El código Swing de una ventana así se construye en la Unidad 4 (componentes y eventos); aquí la ventana es una simulación para centrarse en la separación de capas.</p><div id="form-imc"></div><pre class="traza-consola" id="form-log" aria-live="polite"></pre>') .
      tarjeta('ctx', 'Proyecto', '<p>Integra una interfaz gráfica con Swing que aproveche clases desarrolladas durante el semestre (estadística, figuras, IMC, registro de calificaciones). El programa permite usar una herramienta de IA generativa <b>siempre y cuando</b> se documente y explique adecuadamente el producto desarrollado: qué se pidió, qué se obtuvo, qué se modificó y por qué funciona.</p>') .
      actividad('act-rub3', '<p>Lista de cotejo del proyecto (se guarda solo mientras la página esté abierta).</p><div id="rub3"></div><p class="mx-resumen" id="rub3-res" aria-live="polite"></p>');
    return leccion('a5', 'Proyecto', $C5, '5', $a, 4, null, 'Lógica · presentación · colaboración · excepciones · GUI') .
      ejercicios() . fuentes([F('prog'), $fMVC, $tut('java/javaOO/usingobject.html', 'Using Objects'), $tut('essential/exceptions/throwing.html', 'How to Throw Exceptions'), F('swing'), $fOMS]);
  },
],
];
