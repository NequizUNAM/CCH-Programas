<?php
/* Cibernética y Computación II · Unidad 2. Estructuras de control y estructuras de datos en los métodos de una clase (2.1 a 2.9).
   Programas de consola con salida esperada verificada a mano (JLS / API). */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00';
$T = 'https://docs.oracle.com/javase/tutorial/';
$API = 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/';
$tut = function ($ruta, $tit) use ($T) { return 'Oracle. ' . enlace($T . $ruta, "«{$tit}»") . ', <i>The Java Tutorials</i>.'; };
$api = function ($ruta, $tit) use ($API) { return 'Oracle. ' . enlace($API . $ruta, "<i>{$tit}</i>") . ', Java SE 21 API Specification.'; };
$fKnuth = 'Knuth, D. E. (1997). ' . enlace('https://www-cs-faculty.stanford.edu/~knuth/taocp.html', '<i>The Art of Computer Programming, Vol. 1</i>') . ' (3.ª ed.): §1.1 (algoritmo de Euclides) y cap. 2 «Information Structures». Addison-Wesley.';

$jClas = <<<'J'
public class Clasificador {
    public String paridad(int n) {
        return (n % 2 == 0) ? "par" : "impar";
    }

    public String calificacion(double c) {
        if (c >= 9) {
            return "MB";
        } else if (c >= 8) {
            return "B";
        } else if (c >= 6) {
            return "S";
        } else {
            return "NA";
        }
    }

    public String diaSemana(int d) {
        switch (d) {
            case 1: return "lunes";
            case 2: return "martes";
            case 3: return "miércoles";
            case 4: return "jueves";
            case 5: return "viernes";
            default: return "fin de semana";
        }
    }
}
J;
$jPruebaClas = <<<'J'
public class PruebaClasificador {
    public static void main(String[] args) {
        Clasificador c = new Clasificador();
        System.out.println(c.paridad(7));
        System.out.println(c.calificacion(8.5));
        System.out.println(c.diaSemana(3));
        System.out.println(c.diaSemana(7));
    }
}
J;
$jEdad = <<<'J'
import java.util.InputMismatchException;
import java.util.Scanner;

public class LeerEdad {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        try {
            System.out.print("Edad: ");
            int edad = sc.nextInt();
            System.out.println("En 5 años tendrás " + (edad + 5));
        } catch (InputMismatchException e) {
            System.out.println("Eso no es un número entero.");
        } finally {
            System.out.println("Fin de la lectura.");
        }
    }
}
J;
$jCuenta = <<<'J'
public class Cuenta {
    private double saldo;

    public void depositar(double monto) {
        if (monto <= 0) {
            throw new IllegalArgumentException("El monto debe ser positivo");
        }
        saldo += monto;
    }

    public void retirar(double monto) {
        if (monto <= 0) {
            throw new IllegalArgumentException("El monto debe ser positivo");
        }
        if (monto > saldo) {
            throw new IllegalStateException("Saldo insuficiente");
        }
        saldo -= monto;
    }

    public double getSaldo() { return saldo; }
}
J;
$jPruebaCuenta = <<<'J'
public class PruebaCuenta {
    public static void main(String[] args) {
        Cuenta c = new Cuenta();
        c.depositar(500);
        try {
            c.retirar(800);
        } catch (IllegalStateException e) {
            System.out.println("Error: " + e.getMessage());
        }
        try {
            int a = 10, b = 0;
            System.out.println(a / b);
        } catch (ArithmeticException e) {
            System.out.println("Error: " + e.getMessage());
        }
        System.out.println("Saldo: " + c.getSaldo());
    }
}
J;
$jSeries = <<<'J'
public class Series {
    public long factorial(int n) {
        long f = 1;
        for (int i = 2; i <= n; i++) {
            f *= i;
        }
        return f;
    }

    public int sumaDigitos(int n) {
        int s = 0;
        while (n > 0) {
            s += n % 10;
            n /= 10;
        }
        return s;
    }

    public int mcd(int a, int b) {
        int r;
        do {
            r = a % b;
            a = b;
            b = r;
        } while (r != 0);
        return a;
    }
}
J;
$jPruebaSeries = <<<'J'
public class PruebaSeries {
    public static void main(String[] args) {
        Series s = new Series();
        System.out.println(s.factorial(5));
        System.out.println(s.factorial(20));
        System.out.println(s.sumaDigitos(2026));
        System.out.println(s.mcd(48, 18));
    }
}
J;
$jEst = <<<'J'
import java.util.Arrays;

public class Estadistica {
    public static double promedio(double[] x) {
        double suma = 0;
        for (int i = 0; i < x.length; i++) {
            suma += x[i];
        }
        return suma / x.length;
    }

    public static double maximo(double[] x) {
        double m = x[0];
        for (int i = 1; i < x.length; i++) {
            if (x[i] > m) m = x[i];
        }
        return m;
    }

    public static void main(String[] args) {
        double[] cal = {8.5, 6.0, 9.5, 7.0, 10.0};
        System.out.println("Promedio: " + promedio(cal));
        System.out.println("Máximo: " + maximo(cal));
        Arrays.sort(cal);
        System.out.println(Arrays.toString(cal));
        int[] ceros = new int[4];
        System.out.println(Arrays.toString(ceros));
    }
}
J;
$jTemp = <<<'J'
public class Temperaturas {
    public static void main(String[] args) {
        int[] t = {14, 18, 22, 25, 19};
        int suma = 0, calurosos = 0;
        for (int x : t) {
            suma += x;
            if (x >= 20) calurosos++;
        }
        System.out.println("Suma: " + suma);
        System.out.println("Días de 20 °C o más: " + calurosos);
        for (int x : t) {
            x = 0;
        }
        System.out.println("t[0] sigue valiendo " + t[0]);
    }
}
J;
$jUmbral = <<<'J'
public class Umbral {
    public static int contarDesde(int[] datos, int umbral) {
        int n = 0;
        for (int x : datos) {
            if (x >= umbral) n++;
        }
        return n;
    }
}
J;
$jMatriz = <<<'J'
public class Matriz {
    public static void main(String[] args) {
        int[][] m = {
            {1, 2, 3},
            {4, 5, 6}
        };
        System.out.println("Filas: " + m.length + ", columnas: " + m[0].length);
        System.out.println("m[1][2] = " + m[1][2]);
        for (int f = 0; f < m.length; f++) {
            for (int c = 0; c < m[f].length; c++) {
                System.out.print(m[f][c] + " ");
            }
            System.out.println();
        }
    }
}
J;
$jVentas = <<<'J'
public class Ventas {
    public static int totalFila(int[][] v, int f) {
        int s = 0;
        for (int c = 0; c < v[f].length; c++) s += v[f][c];
        return s;
    }

    public static int totalColumna(int[][] v, int c) {
        int s = 0;
        for (int f = 0; f < v.length; f++) s += v[f][c];
        return s;
    }

    public static void main(String[] args) {
        int[][] v = {
            {12, 15, 9},
            {8, 11, 14},
            {20, 18, 16}
        };
        for (int f = 0; f < v.length; f++) {
            System.out.println("Sucursal " + (f + 1) + ": " + totalFila(v, f));
        }
        System.out.println("Mes 1: " + totalColumna(v, 0));
    }
}
J;
$jLista = <<<'J'
import java.util.ArrayList;

public class Lista {
    public static void main(String[] args) {
        ArrayList<String> nombres = new ArrayList<>();
        nombres.add("Ana");
        nombres.add("Luis");
        nombres.add("Sofía");
        nombres.add(1, "Iván");
        System.out.println(nombres);
        nombres.remove("Luis");
        nombres.set(0, "Andrea");
        System.out.println(nombres.get(1) + " · tamaño " + nombres.size());
        System.out.println(nombres.contains("Ana"));
        for (String n : nombres) {
            System.out.print(n.toUpperCase() + " ");
        }
        System.out.println();
    }
}
J;
$jPAlumno = <<<'J'
public class Alumno {
    private String nombre;
    private double[] calificaciones;

    public Alumno(String nombre, double[] calificaciones) {
        this.nombre = nombre;
        this.calificaciones = calificaciones;
    }

    public String getNombre() { return nombre; }

    public double promedio() {
        double suma = 0;
        for (double c : calificaciones) {
            suma += c;
        }
        return suma / calificaciones.length;
    }
}
J;
$jPGrupo = <<<'J'
import java.util.ArrayList;

public class Grupo {
    private ArrayList<Alumno> alumnos = new ArrayList<>();

    public void inscribir(Alumno a) {
        alumnos.add(a);
    }

    public Alumno mejor() {
        Alumno m = alumnos.get(0);
        for (Alumno a : alumnos) {
            if (a.promedio() > m.promedio()) m = a;
        }
        return m;
    }

    public int aprobados() {
        int n = 0;
        for (Alumno a : alumnos) {
            if (a.promedio() >= 6) n++;
        }
        return n;
    }

    public int tamano() { return alumnos.size(); }
}
J;
$jPReg = <<<'J'
import java.util.InputMismatchException;
import java.util.Scanner;

public class Registro {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Grupo g = new Grupo();
        int op = -1;
        do {
            System.out.println("1. Inscribir  2. Reporte  0. Salir");
            System.out.print("Opción: ");
            try {
                op = sc.nextInt();
                switch (op) {
                    case 1:
                        System.out.print("Nombre: ");
                        String nombre = sc.next();
                        double[] cal = new double[3];
                        for (int i = 0; i < cal.length; i++) {
                            System.out.print("Calificación " + (i + 1) + ": ");
                            cal[i] = sc.nextDouble();
                        }
                        g.inscribir(new Alumno(nombre, cal));
                        break;
                    case 2:
                        if (g.tamano() == 0) {
                            System.out.println("Sin alumnos.");
                        } else {
                            System.out.println("Aprobados: " + g.aprobados() + " de " + g.tamano());
                            System.out.println("Mejor promedio: " + g.mejor().getNombre());
                        }
                        break;
                    case 0:
                        System.out.println("Hasta luego.");
                        break;
                    default:
                        System.out.println("Opción no válida.");
                }
            } catch (InputMismatchException e) {
                System.out.println("Escribe un número.");
                sc.next();
            }
        } while (op != 0);
    }
}
J;
$salReg = "1. Inscribir  2. Reporte  0. Salir\nOpción: 1\nNombre: Ana\nCalificación 1: 9\nCalificación 2: 8\nCalificación 3: 10\n1. Inscribir  2. Reporte  0. Salir\nOpción: 1\nNombre: Luis\nCalificación 1: 5\nCalificación 2: 6\nCalificación 3: 4\n1. Inscribir  2. Reporte  0. Salir\nOpción: 2\nAprobados: 1 de 2\nMejor promedio: Ana\n1. Inscribir  2. Reporte  0. Salir\nOpción: x\nEscribe un número.\n1. Inscribir  2. Reporte  0. Salir\nOpción: 0\nHasta luego.";

/* Trazas para la Ventana IDE (punto 76); la línea se busca por su texto */
$trClas = [
  [1, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [1, 'Clasificador c = new', 'Se crea el objeto con el constructor por omisión.', [], null],
  [0, 'return (n % 2 == 0)', '<code>paridad(7)</code>: 7 % 2 = 1; 1 == 0 es false → "impar".', ['n' => '7'], null],
  [1, 'c.paridad(7)', 'Se imprime lo que devolvió.', [], 'impar'],
  [0, 'if (c >= 9)', '<code>calificacion(8.5)</code>: ¿8.5 &gt;= 9? false.', ['c' => '8.5'], null],
  [0, '} else if (c >= 8)', '¿8.5 &gt;= 8? true.', ['c' => '8.5'], null],
  [0, 'return "B";', 'Devuelve "B" y sale del método: ya no revisa los demás casos.', ['c' => '8.5'], null],
  [1, 'c.calificacion(8.5)', 'Se imprime.', [], 'B'],
  [0, 'switch (d)', '<code>diaSemana(3)</code>: se busca el <code>case 3</code>.', ['d' => '3'], null],
  [0, 'case 3: return', 'Coincide: <code>return</code> sale del switch y del método.', ['d' => '3'], null],
  [1, 'c.diaSemana(3)', 'Se imprime.', [], 'miércoles'],
  [0, 'switch (d)', '<code>diaSemana(7)</code>: ningún case vale 7.', ['d' => '7'], null],
  [0, 'default: return', 'Se ejecuta <code>default</code>.', ['d' => '7'], null],
  [1, 'c.diaSemana(7)', 'Se imprime y termina el programa.', [], 'fin de semana'],
];
$trCuenta = [
  [1, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [1, 'Cuenta c = new', 'El saldo empieza en 0.0 (valor por omisión).', ['c.saldo' => '0.0'], null],
  [1, 'c.depositar(500);', 'Se depositan 500.', ['c.saldo' => '0.0'], null],
  [0, 'if (monto <= 0)', '¿500.0 &lt;= 0? false: no se lanza nada.', ['monto' => '500.0', 'saldo' => '0.0'], null],
  [0, 'saldo += monto;', 'saldo = 0.0 + 500.0 = 500.0.', ['monto' => '500.0', 'saldo' => '500.0'], null],
  [1, 'c.retirar(800);', 'Dentro del <code>try</code>: se intenta retirar 800.', ['c.saldo' => '500.0'], null],
  [0, 'if (monto <= 0)@2', '¿800.0 &lt;= 0? false.', ['monto' => '800.0', 'saldo' => '500.0'], null],
  [0, 'if (monto > saldo)', '¿800.0 &gt; 500.0? true.', ['monto' => '800.0', 'saldo' => '500.0'], null],
  [0, 'throw new IllegalStateException', '<code>throw</code> lanza la excepción: el método se interrumpe y el saldo no cambia.', ['saldo' => '500.0'], null],
  [1, 'catch (IllegalStateException e)', 'La excepción coincide con este <code>catch</code>.', ['e.getMessage()' => '"Saldo insuficiente"'], null],
  [1, 'System.out.println("Error: " + e.getMessage());', 'Se imprime el mensaje.', ['e.getMessage()' => '"Saldo insuficiente"'], 'Error: Saldo insuficiente'],
  [1, 'int a = 10, b = 0;', 'Segundo bloque <code>try</code>.', ['a' => '10', 'b' => '0'], null],
  [1, 'System.out.println(a / b);', 'División entera entre 0: la JVM lanza <code>ArithmeticException</code> y no se imprime nada aquí.', ['a' => '10', 'b' => '0'], null],
  [1, 'catch (ArithmeticException e)', 'La atrapa el segundo <code>catch</code>.', ['e.getMessage()' => '"/ by zero"'], null],
  [1, 'System.out.println("Error: " + e.getMessage());@2', 'Se imprime su mensaje.', ['e.getMessage()' => '"/ by zero"'], 'Error: / by zero'],
  [1, '"Saldo: "', 'El retiro fallido no cambió el saldo.', ['c.saldo' => '500.0'], 'Saldo: 500.0'],
];
$trSeries = [
  [1, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [1, 's.factorial(5)', 'Se llama a <code>factorial(5)</code>.', [], null],
  [0, 'long f = 1;', 'f empieza en 1.', ['n' => '5', 'f' => '1'], null],
  [0, 'f *= i;', 'i = 2: f = 1 × 2 = 2.', ['i' => '2', 'f' => '2'], null],
  [0, 'f *= i;', 'i = 3: f = 2 × 3 = 6.', ['i' => '3', 'f' => '6'], null],
  [0, 'f *= i;', 'i = 4: f = 6 × 4 = 24.', ['i' => '4', 'f' => '24'], null],
  [0, 'f *= i;', 'i = 5: f = 24 × 5 = 120. Luego i = 6 y la condición 6 &lt;= 5 es false.', ['i' => '5', 'f' => '120'], null],
  [0, 'return f;', 'Devuelve 120.', ['f' => '120'], null],
  [1, 's.factorial(5)', 'Se imprime.', [], '120'],
  [1, 's.factorial(20)', 'El mismo ciclo con n = 20 da 20! = 2 432 902 008 176 640 000 (cabe en <code>long</code>).', ['f' => '2432902008176640000'], '2432902008176640000'],
  [1, 's.sumaDigitos(2026)', 'Se llama a <code>sumaDigitos(2026)</code>.', [], null],
  [0, 's += n % 10;', 'n = 2026: s = 0 + 6 = 6; luego n = 202.', ['n' => '202', 's' => '6'], null],
  [0, 's += n % 10;', 'n = 202: s = 6 + 2 = 8; luego n = 20.', ['n' => '20', 's' => '8'], null],
  [0, 's += n % 10;', 'n = 20: s = 8 + 0 = 8; luego n = 2.', ['n' => '2', 's' => '8'], null],
  [0, 's += n % 10;', 'n = 2: s = 8 + 2 = 10; luego n = 0 y el while termina.', ['n' => '0', 's' => '10'], null],
  [1, 's.sumaDigitos(2026)', 'Se imprime.', [], '10'],
  [1, 's.mcd(48, 18)', 'Se llama a <code>mcd(48, 18)</code>.', ['a' => '48', 'b' => '18'], null],
  [0, 'r = a % b;', '48 % 18 = 12; a = 18, b = 12. ¿r != 0? sí: repite.', ['r' => '12', 'a' => '18', 'b' => '12'], null],
  [0, 'r = a % b;', '18 % 12 = 6; a = 12, b = 6. ¿r != 0? sí: repite.', ['r' => '6', 'a' => '12', 'b' => '6'], null],
  [0, 'r = a % b;', '12 % 6 = 0; a = 6, b = 0. ¿r != 0? no: sale del do-while.', ['r' => '0', 'a' => '6', 'b' => '0'], null],
  [0, 'return a;', 'Devuelve 6.', ['a' => '6'], null],
  [1, 's.mcd(48, 18)', 'Se imprime.', [], '6'],
];
$trReg = [
  [2, 'public static void main', 'Inicia <code>main</code>.', [], null],
  [2, 'Scanner sc = new', 'Se prepara la lectura del teclado.', [], null],
  [2, 'Grupo g = new Grupo();', 'El grupo empieza con su ArrayList vacío.', ['g.tamano()' => '0'], null],
  [2, 'int op = -1;', 'op empieza en -1.', ['op' => '-1'], null],
  [2, 'System.out.println("1. Inscribir', 'Se muestra el menú.', ['op' => '-1'], '1. Inscribir  2. Reporte  0. Salir'],
  [2, 'op = sc.nextInt();', 'Se teclea 1.', ['op' => '1'], 'Opción: 1'],
  [2, 'case 1:', 'Opción 1: inscribir.', ['op' => '1'], null],
  [2, 'String nombre = sc.next();', 'Se lee el nombre.', ['nombre' => '"Ana"'], 'Nombre: Ana'],
  [2, 'cal[i] = sc.nextDouble();', 'El <code>for</code> lee tres calificaciones.', ['nombre' => '"Ana"', 'cal' => '{9.0, 8.0, 10.0}'], "Calificación 1: 9\nCalificación 2: 8\nCalificación 3: 10"],
  [2, 'g.inscribir(new Alumno', 'Se crea el Alumno y se le pasa al grupo.', ['nombre' => '"Ana"', 'cal' => '{9.0, 8.0, 10.0}'], null],
  [0, 'this.calificaciones = calificaciones;', 'El constructor guarda nombre y arreglo.', ['this.nombre' => '"Ana"', 'this.calificaciones' => '{9.0, 8.0, 10.0}'], null],
  [1, 'alumnos.add(a);', 'El grupo lo agrega a su lista.', ['alumnos.size()' => '1'], null],
  [2, '} while (op != 0);', 'op = 1 ≠ 0: se repite el menú.', ['op' => '1'], null],
  [2, 'System.out.println("1. Inscribir', 'Menú otra vez.', ['op' => '1'], '1. Inscribir  2. Reporte  0. Salir'],
  [2, 'cal[i] = sc.nextDouble();', 'Mismo camino: se inscribe a Luis con 5, 6 y 4.', ['nombre' => '"Luis"', 'cal' => '{5.0, 6.0, 4.0}'], "Opción: 1\nNombre: Luis\nCalificación 1: 5\nCalificación 2: 6\nCalificación 3: 4"],
  [1, 'alumnos.add(a);', 'Ahora hay 2 alumnos.', ['alumnos.size()' => '2'], null],
  [2, 'System.out.println("1. Inscribir', 'Menú.', ['op' => '1'], '1. Inscribir  2. Reporte  0. Salir'],
  [2, 'case 2:', 'Se teclea 2: reporte.', ['op' => '2'], 'Opción: 2'],
  [0, 'return suma / calificaciones.length;', '<code>promedio()</code> con for-each: Ana (9 + 8 + 10) / 3 = 9.0; Luis (5 + 6 + 4) / 3 = 5.0.', ['Ana' => '9.0', 'Luis' => '5.0'], null],
  [1, 'if (a.promedio() >= 6) n++;', '<code>aprobados()</code>: Ana 9.0 ≥ 6 sí; Luis 5.0 ≥ 6 no → 1.', ['n' => '1'], null],
  [2, '"Aprobados: "', 'Se imprime el reporte.', ['g.aprobados()' => '1', 'g.tamano()' => '2'], 'Aprobados: 1 de 2'],
  [1, 'if (a.promedio() > m.promedio()) m = a;', '<code>mejor()</code>: empieza con Ana (9.0); Luis (5.0) no es mayor.', ['m' => 'Ana'], null],
  [2, '"Mejor promedio: "', 'Se imprime el nombre del mejor.', ['g.mejor()' => 'Ana'], 'Mejor promedio: Ana'],
  [2, 'System.out.println("1. Inscribir', 'Menú.', ['op' => '2'], '1. Inscribir  2. Reporte  0. Salir'],
  [2, 'op = sc.nextInt();', 'Se teclea «x»: <code>nextInt()</code> lanza <code>InputMismatchException</code>; op conserva 2.', ['op' => '2'], 'Opción: x'],
  [2, 'catch (InputMismatchException e)', 'El <code>catch</code> atiende la excepción.', ['op' => '2'], null],
  [2, 'System.out.println("Escribe un número.");', 'Aviso para la persona usuaria.', ['op' => '2'], 'Escribe un número.'],
  [2, 'sc.next();', 'Descarta la «x» para no repetir el error.', ['op' => '2'], null],
  [2, '} while (op != 0);', 'op = 2 ≠ 0: otra vuelta.', ['op' => '2'], null],
  [2, 'System.out.println("1. Inscribir', 'Menú.', ['op' => '2'], '1. Inscribir  2. Reporte  0. Salir'],
  [2, 'case 0:', 'Se teclea 0.', ['op' => '0'], 'Opción: 0'],
  [2, 'System.out.println("Hasta luego.");', 'Mensaje de despedida.', ['op' => '0'], 'Hasta luego.'],
  [2, '} while (op != 0);', 'op = 0: termina el ciclo y el programa.', ['op' => '0'], null],
];

$arrFig = '<div class="arr-vis" aria-live="polite"></div>';

return [

/* ===================== 2.1 ===================== */
'CIB2-U2-T01' => [
  'sub' => 'condición ? valor1 : valor2', 'sub_aria' => 'condición, signo de interrogación, valor 1, dos puntos, valor 2',
  'cuerpo' => function () use ($C1, $tut, $jClas, $jPruebaClas, $trClas) {
    $a = st('Conceptos y descripciones formales') .
      '<p class="cnd-lead">Elige una estructura en la fila de botones. Arriba escribes los datos <b>como los leería Scanner</b> (solo se aceptan datos válidos para el tipo declarado); a la izquierda ves solo la sintaxis y a la derecha la salida. Las líneas que se ejecutan se iluminan.</p><div class="cnd" id="cnd-lab"><div class="cnd-tabs" role="tablist" aria-label="Estructuras condicionales y comparaciones"></div><div class="cnd-panel" id="cnd-panel" role="tabpanel"><h4 class="cnd-tit"></h4><p class="cnd-desc"></p><div class="cnd-in"></div><div class="cnd-dos"><div class="cnd-izq"><span class="cnd-lbl"><i class="bi bi-code-slash" aria-hidden="true"></i> Sintaxis</span><ol class="cnd-cod"></ol></div><div class="cnd-der"><span class="cnd-lbl"><i class="bi bi-terminal" aria-hidden="true"></i> Salida</span><pre class="cnd-out" aria-live="polite"></pre><p class="cnd-exp" aria-live="polite"></p></div></div></div></div>' .
      tarjetas([
        tarjeta('def', 'Operador ternario', '<p><code>condición ? expr1 : expr2</code> vale <code>expr1</code> si la condición es verdadera y <code>expr2</code> si es falsa. Es una <b>expresión</b> (produce un valor), no una sentencia: <code>String p = (n % 2 == 0) ? "par" : "impar";</code></p>', $tut('java/nutsandbolts/op2.html', 'Equality, Relational, and Conditional Operators')),
        tarjeta('def', 'Condicionales dentro de métodos', '<p>En POO las decisiones viven dentro de los métodos de una clase. Un <code>return</code> dentro de un <code>if</code> termina el método en ese punto; por eso en <code>calificacion</code> no hace falta <code>break</code> ni variables extra.</p>', $tut('java/nutsandbolts/if.html', 'The if-then and if-then-else Statements')),
        tarjeta('ctx', 'switch con flecha (Java 14 en adelante)', '<p>Desde Java 14 existe la forma <code>case 1 -&gt; "lunes";</code> que no «cae» al siguiente caso y puede usarse como expresión. En el curso se usa la forma clásica con <code>break</code> o <code>return</code>, compatible con cualquier versión.</p>', $tut('java/nutsandbolts/switch.html', 'The switch Statement')),
      ], 3) .
      ide(2, 'Clasificador y su prueba', [['Clasificador.java', $jClas], ['PruebaClasificador.java (main)', $jPruebaClas]], "impar\nB\nmiércoles\nfin de semana", $trClas) .
      traza('ej-clas', 'Ejemplo interactivo: ¿qué devuelve cada método?', 'Escribe los argumentos. La prueba de escritorio llama a los tres métodos y resalta las líneas que se ejecutan; observa que el <code>return</code> termina el método.',
        [campo('n', 'paridad(n)', '7', 'number', ['ancho' => '8ch']), campo('c', 'calificacion(c)', '8.5', 'number', ['step' => 'any', 'ancho' => '8ch']), campo('d', 'diaSemana(d)', '3', 'number', ['ancho' => '8ch'])],
        codigo(2, 'Clasificador.java (prueba de escritorio)', $jClas), [['7, 8.5, 3', ['n' => '7', 'c' => '8.5', 'd' => '3']], ['10, 5.9, 6', ['n' => '10', 'c' => '5.9', 'd' => '6']], ['-3, 9, 1', ['n' => '-3', 'c' => '9', 'd' => '1']]]) .
      actividad('act-tern', '<p>Convierte el <code>if-else</code> en un operador ternario equivalente y compruébalo.</p><div id="tern-reto"></div><form class="lab-form" id="tern-form" novalidate><label for="tern-in">Expresión ternaria<input id="tern-in" autocomplete="off" spellcheck="false" class="mx-ancho" style="--w:30ch"></label><button type="submit" class="btn-lab">Probar</button><button type="button" class="btn-lab btn-lab--sec" id="tern-otro">Otro</button></form><p class="lab-msg" id="tern-msg" role="alert"></p><div id="tern-tabla"></div>');
    return leccion('a1', 'Condicionales', $C1, '1', $a, 1, null, 'if · if-else · anidadas · ternario · switch') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/if.html', 'The if-then and if-then-else Statements'), $tut('java/nutsandbolts/switch.html', 'The switch Statement'), $tut('java/nutsandbolts/op2.html', 'Equality, Relational, and Conditional Operators'), F('jls')]);
  },
],

/* ===================== 2.2 ===================== */
'CIB2-U2-T02' => [
  'sub' => 'try { … } catch (Excepción e) { … } finally { … }', 'sub_aria' => 'try, catch y finally',
  'cuerpo' => function () use ($C5, $tut, $api, $jEdad, $jCuenta, $jPruebaCuenta, $trCuenta) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Excepción', '<p>Evento que ocurre durante la ejecución e <b>interrumpe el flujo normal</b> del programa (dividir un entero entre cero, un índice fuera del arreglo, un dato con formato equivocado). Java crea un <b>objeto</b> excepción y lo «lanza»; si nadie lo atrapa, el programa termina con un mensaje de error.</p>', $tut('essential/exceptions/definition.html', 'What Is an Exception?')),
        tarjeta('def', 'try, catch y finally', lista(['<code>try</code>: bloque con el código que puede fallar.', '<code>catch (Tipo e)</code>: atrapa las excepciones de ese tipo (o subclases) y las maneja.', '<code>finally</code>: se ejecuta <b>siempre</b>, haya o no excepción (cerrar archivos, mensajes finales).']), $tut('essential/exceptions/handling.html', 'Catching and Handling Exceptions')),
        tarjeta('def', 'Lanzar una excepción formal: throw', '<p>Un método lanza una excepción cuando recibe datos con los que <b>no puede cumplir su tarea</b>: <code>throw new IllegalArgumentException("El monto debe ser positivo");</code>. Así el error no pasa desapercibido y quien llamó decide qué hacer.</p>', $tut('essential/exceptions/throwing.html', 'How to Throw Exceptions')),
      ], 3) .
      st('Tipos de excepciones') .
      '<figure class="mx-figura">' . svg('Jerarquía de excepciones de Java', '0 0 640 280', 'mx-fig', ' id="uml-exc"') . '</figure>' .
      tabla(['Excepción', 'Ocurre cuando…', 'Ejemplo'], [['<code>ArithmeticException</code>', 'división entera entre cero', '<code>10 / 0</code>'], ['<code>ArrayIndexOutOfBoundsException</code>', 'índice fuera del arreglo', '<code>a[5]</code> con <code>a.length == 3</code>'], ['<code>NullPointerException</code>', 'se usa una referencia nula', '<code>String s = null; s.length();</code>'], ['<code>NumberFormatException</code>', 'texto que no es número', '<code>Integer.parseInt("abc")</code>'], ['<code>InputMismatchException</code>', 'Scanner recibe un dato de otro tipo', '<code>nextInt()</code> con «hola»'], ['<code>IOException</code> (verificada)', 'falla de entrada/salida (archivos)', 'leer un archivo inexistente']]) .
      '<p class="mx-nota"><b>Verificadas</b> (checked): el compilador exige atraparlas o declararlas con <code>throws</code>. <b>No verificadas</b> (subclases de <code>RuntimeException</code>): suelen indicar errores de programación y no es obligatorio atraparlas.</p>' .
      codigo(2, 'LeerEdad.java (try-catch-finally)', $jEdad, "Edad: dieciséis\nEso no es un número entero.\nFin de la lectura.") .
      traza('ej-edad', 'Ejemplo interactivo: el camino de una excepción', 'Escribe lo que teclearía la persona usuaria. Si no es un entero, <code>nextInt()</code> lanza una excepción y la ejecución salta al <code>catch</code>; el <code>finally</code> se ejecuta en ambos casos.',
        [campo('x', 'Se teclea', '16', 'text', ['ancho' => '12ch'])], codigo(2, 'LeerEdad.java (prueba de escritorio)', $jEdad), [['16', ['x' => '16']], ['dieciséis', ['x' => 'dieciséis']], ['16.5', ['x' => '16.5']], ['-2', ['x' => '-2']]], 'Ejecutar') .
      ide(2, 'Cuenta: throw, try y catch', [['Cuenta.java (throw)', $jCuenta], ['PruebaCuenta.java (main)', $jPruebaCuenta]], "Error: Saldo insuficiente\nError: / by zero\nSaldo: 500.0", $trCuenta) .
      actividad('act-exc', '<p>¿Qué excepción lanza cada instrucción?</p><div id="exc-lista"></div><button type="button" class="btn-lab" id="exc-rev">Revisar</button><p class="lab-msg" id="exc-msg" role="alert"></p>');
    return leccion('a2', 'Excepciones', $C5, '2', $a, 2, null, 'try · catch · finally · throw · tipos') .
      ejercicios() . fuentes([F('prog'), $tut('essential/exceptions/', 'Lesson: Exceptions'), $tut('essential/exceptions/throwing.html', 'How to Throw Exceptions'), $tut('essential/exceptions/runtime.html', 'Unchecked Exceptions — The Controversy'), $api('java/lang/Throwable.html', 'Throwable'), F('jls')]);
  },
],

/* ===================== 2.3 ===================== */
'CIB2-U2-T03' => [
  'sub' => 'for · while · do-while dentro de métodos', 'sub_aria' => 'for, while y do while dentro de métodos',
  'cuerpo' => function () use ($C3, $tut, $fKnuth, $jSeries, $jPruebaSeries, $trSeries) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'for', '<p>Cuando se conoce el número de repeticiones: <code>for (int i = 2; i &lt;= n; i++)</code>. Ejemplo: factorial ' . tex('n!=1\\cdot 2\\cdots n') . '.</p>', $tut('java/nutsandbolts/for.html', 'The for Statement')),
        tarjeta('def', 'while', '<p>Cuando la repetición depende de una condición que se evalúa <b>antes</b>: separar los dígitos de un número mientras sea mayor que 0 (<code>n % 10</code> da el último dígito y <code>n /= 10</code> lo quita).</p>', $tut('java/nutsandbolts/while.html', 'The while and do-while Statements')),
        tarjeta('def', 'do-while', '<p>El cuerpo se ejecuta <b>al menos una vez</b>. El algoritmo de Euclides para el máximo común divisor repite «dividir y quedarse con el residuo» hasta que el residuo es 0.</p>', $fKnuth),
      ], 3) .
      '<div class="setdef">' . tex('\\text{mcd}(a,b)=\\text{mcd}(b,\\;a \\bmod b),\\qquad \\text{mcd}(a,0)=a', true) . '</div>' .
      ide(2, 'Series: for, while y do-while', [['Series.java (tres métodos con ciclos)', $jSeries], ['PruebaSeries.java (main)', $jPruebaSeries]], "120\n2432902008176640000\n10\n6", $trSeries) .
      '<p class="mx-nota"><code>factorial</code> devuelve <code>long</code> porque ' . tex('20!') . ' no cabe en un <code>int</code> (máximo 2 147 483 647); ' . tex('21!') . ' ya no cabe ni en <code>long</code>.</p>' .
      traza('ej-series', 'Ejemplo interactivo: prueba de escritorio de los métodos', 'Elige el método y sus argumentos. Observa la variable de control y el acumulador vuelta por vuelta.',
        [campo('m', 'Método', [['mcd', 'mcd(a, b) · do-while'], ['fact', 'factorial(n) · for'], ['dig', 'sumaDigitos(n) · while']], 'select'), campo('n', 'n', '5', 'number', ['ancho' => '8ch']), campo('a', 'a', '48', 'number', ['ancho' => '8ch']), campo('b', 'b', '18', 'number', ['ancho' => '8ch'])],
        codigo(2, 'Series.java (prueba de escritorio)', $jSeries), [['mcd(48, 18)', ['m' => 'mcd', 'a' => '48', 'b' => '18']], ['factorial(5)', ['m' => 'fact', 'n' => '5']], ['sumaDigitos(2026)', ['m' => 'dig', 'n' => '2026']], ['mcd(1071, 462)', ['m' => 'mcd', 'a' => '1071', 'b' => '462']]]);
    return leccion('a3', 'Ciclos', $C3, '3', $a, 3, null, 'for · while · do-while en métodos') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/for.html', 'The for Statement'), $tut('java/nutsandbolts/while.html', 'The while and do-while Statements'), $fKnuth, F('jls')]);
  },
],

/* ===================== 2.4 ===================== */
'CIB2-U2-T04' => [
  'sub' => 'double[] cal = new double[5];', 'sub_aria' => 'double corchetes cal igual a new double de 5',
  'cuerpo' => function () use ($C1, $C2, $C4, $tut, $api, $fKnuth, $jEst, $arrFig) {
    $a4 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Estructura de datos', '<p>Forma de <b>organizar</b> varios datos en memoria para usarlos de manera eficiente: arreglos, listas, pilas, colas, árboles… Cada una define cómo se guardan los elementos y qué operaciones son rápidas (acceder, insertar, buscar).</p>', $fKnuth),
        tarjeta('ctx', 'Estructuras de datos en Java', '<p>Java ofrece <b>arreglos</b> como parte del lenguaje y, en el paquete <code>java.util</code>, colecciones como <code>ArrayList</code>, <code>LinkedList</code> o <code>HashMap</code> (Collections Framework).</p>', $tut('collections/intro/index.html', 'Introduction to Collections')),
      ]) .
      ejemplo('ej-estr', 'Ejemplo interactivo: cómo organiza los datos cada estructura', 'Elige una estructura. Los pasos muestran cómo guarda los elementos en memoria, qué operación es rápida, cuál es costosa y cómo se declara en Java. Tu elección se guarda en este navegador.',
        [campo('e', 'Estructura', [['arr','Arreglo'],
  ['al','ArrayList'],
  ['ll','LinkedList'],
  ['hm','HashMap']], 'select')],
        '<figure class="mx-figura">' . svg('Dibujo de la estructura de datos elegida', '0 0 640 200') . '</figure>', '', '', null, 'Explorar');
    $a5 = conceptos('Estructura de datos estática') . tarjetas([
        tarjeta('def', 'Estática', '<p>Su <b>tamaño se fija al crearla</b> y no cambia durante la ejecución. Un arreglo de Java es estático: <code>new double[5]</code> siempre tendrá 5 casillas (<code>length</code>).</p>', $tut('java/nutsandbolts/arrays.html', 'Arrays')),
        tarjeta('def', 'Dinámica', '<p>Crece o se reduce mientras el programa se ejecuta (por ejemplo <code>ArrayList</code>, temática 2.8).</p>'),
      ]) .
      ejemplo('ej-estat', 'Ejemplo interactivo: ¿estática o dinámica?', 'Elige una situación. Los pasos deciden si conviene un arreglo (tamaño fijo) o un ArrayList (tamaño variable) y muestran qué pasa cuando llega un elemento más. Tu elección se guarda en este navegador.',
        [campo('s', 'Situación', [['dias','Los 7 días de la semana'],
  ['cal','5 calificaciones de un alumno'],
  ['asis','Asistentes a una feria (no se sabe cuántos]'],
  ['carrito','Carrito de compras']], 'select')],
        '<figure class="mx-figura">' . svg('Casillas de la estructura elegida', '0 0 640 170') . '</figure>', '', '', null, 'Decidir');
    $a6 = conceptos('Arreglos unidimensionales') . tarjetas([
        tarjeta('def', 'Concepto y declaración', '<p>Un <b>arreglo</b> es un objeto que guarda un número fijo de valores <b>del mismo tipo</b> en casillas consecutivas, numeradas desde el <b>índice 0</b> hasta <code>length - 1</code>.</p>' . lista(['<code>int[] a = new int[4];</code> → 4 ceros.', '<code>double[] cal = {8.5, 6.0, 9.5};</code> → con valores iniciales.', 'Acceso: <code>cal[0]</code>; tamaño: <code>cal.length</code>.', 'Valores por omisión: 0, 0.0, <code>false</code>, <code>null</code>.'])),
        tarjeta('def', 'Clase Arrays', tabla(['Método', 'Hace'], [['<code>Arrays.toString(a)</code>', 'texto <code>[1, 2, 3]</code>'], ['<code>Arrays.sort(a)</code>', 'ordena ascendentemente'], ['<code>Arrays.fill(a, v)</code>', 'llena con v'], ['<code>Arrays.copyOf(a, n)</code>', 'copia con n casillas'], ['<code>Arrays.equals(a, b)</code>', 'compara contenido']]), $api('java/util/Arrays.html', 'Arrays')),
        tarjeta('def', 'Recorrido', '<p>Visitar cada casilla con un ciclo: <code>for (int i = 0; i &lt; a.length; i++)</code>. Usar <code>i &lt;= a.length</code> provoca <code>ArrayIndexOutOfBoundsException</code> en la última vuelta.</p>'),
      ], 3) .
      codigo(2, 'Estadistica.java (arreglos en métodos)', $jEst, "Promedio: 8.2\nMáximo: 10.0\n[6.0, 7.0, 8.5, 9.5, 10.0]\n[0, 0, 0, 0]") .
      traza('ej-arr', 'Ejemplo interactivo: recorrido de un arreglo', 'Escribe los valores del arreglo y elige el método. La casilla dorada es la que visita el índice <code>i</code>.',
        [campo('xs', 'Arreglo', '8.5, 6.0, 9.5, 7.0, 10.0', 'text', ['ancho' => '24ch']), campo('m', 'Método', [['prom', 'promedio(x)'], ['max', 'maximo(x)']], 'select')],
        codigo(2, 'Estadistica.java (prueba de escritorio)', $jEst), [['Calificaciones', ['xs' => '8.5, 6.0, 9.5, 7.0, 10.0', 'm' => 'prom']], ['Máximo', ['xs' => '3, 12, 7, 15, 4', 'm' => 'max']]], 'Ejecutar', $arrFig) .
      actividad('act-idx', '<p>Toca una casilla o escribe un índice para leer <code>cal[i]</code>.</p><div id="idx-arr"></div><form class="lab-form" id="idx-form" novalidate>' . campo('i', 'i', '2', 'number', ['fid' => 'idx-i', 'ancho' => '6ch']) . '<button type="submit" class="btn-lab">Leer cal[i]</button></form><pre class="traza-consola" id="idx-out" aria-live="polite"></pre>');
    return leccion('a4', '4. Estructuras', $C1, '4', $a4, 4, null, 'Organización de datos en memoria') .
      leccion('a5', '5. Estática', $C2, '5', $a5, 5, null, 'Tamaño fijo frente a dinámico') .
      leccion('a6', '6. Arreglos', $C4, '6', $a6, 6, null, 'Declaración · Arrays · uso · recorrido') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/arrays.html', 'Arrays'), $api('java/util/Arrays.html', 'Arrays'), $fKnuth, F('jls')]);
  },
],

/* ===================== 2.5 ===================== */
'CIB2-U2-T05' => [
  'sub' => 'for (int x : datos)', 'sub_aria' => 'for int x dos puntos datos',
  'cuerpo' => function () use ($C3, $tut, $jTemp, $jUmbral, $arrFig) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'for-each (for mejorado)', '<p><code>for (Tipo x : arreglo) { … }</code> recorre <b>todos</b> los elementos, del primero al último; en cada vuelta <code>x</code> toma una <b>copia</b> del elemento. Se lee «para cada x en arreglo».</p>', $tut('java/nutsandbolts/for.html', 'The for Statement')),
        tarjeta('def', 'Cuándo usarlo', lista(['✔ Leer todos los elementos (sumar, contar, buscar el mayor).', '✘ Cuando se necesita el <b>índice</b> (posición).', '✘ Para <b>modificar</b> el arreglo: asignar a <code>x</code> no cambia la casilla.', '✘ Para recorrer en reversa o solo una parte.'])),
      ]) .
      tabla(['for clásico', 'for-each'], [['<code>for (int i = 0; i &lt; t.length; i++) suma += t[i];</code>', '<code>for (int x : t) suma += x;</code>']]) .
      codigo(2, 'Temperaturas.java', $jTemp, "Suma: 98\nDías de 20 °C o más: 2\nt[0] sigue valiendo 14") .
      traza('ej-fe', 'Ejemplo interactivo: contar con for-each', 'Escribe los datos y el umbral. En cada vuelta, <code>x</code> toma el siguiente elemento.',
        [campo('xs', 'datos', '14, 18, 22, 25, 19', 'text', ['ancho' => '22ch']), campo('u', 'umbral', '20', 'number', ['ancho' => '7ch'])],
        codigo(2, 'Umbral.java (método con for-each)', $jUmbral), [['Temperaturas', ['xs' => '14, 18, 22, 25, 19', 'u' => '20']], ['Aprobados', ['xs' => '5, 9, 6, 8, 4, 10', 'u' => '6']]], 'Ejecutar', $arrFig) .
      actividad('act-fe', '<p>¿Sirve un for-each para cada tarea?</p><div id="fe-lista"></div><button type="button" class="btn-lab" id="fe-rev">Revisar</button><p class="lab-msg" id="fe-msg" role="alert"></p>');
    return leccion('a7', 'for-each', $C3, '7', $a, 7, null, 'Recorrido de arreglos sin índice') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/for.html', 'The for Statement'), $tut('java/nutsandbolts/arrays.html', 'Arrays'), F('jls')]);
  },
],

/* ===================== 2.6 ===================== */
'CIB2-U2-T06' => [
  'sub' => 'm[fila][columna]', 'sub_aria' => 'm, fila, columna',
  'cuerpo' => function () use ($C2, $tut, $jMatriz) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Concepto', '<p>Un arreglo bidimensional (matriz) es un <b>arreglo de arreglos</b>: cada fila es un arreglo. Se usa para tablas: calificaciones por alumno y materia, un tablero de juego, una imagen en píxeles.</p>', $tut('java/nutsandbolts/arrays.html', 'Arrays')),
        tarjeta('def', 'Declaración', lista(['<code>int[][] m = new int[3][4];</code> → 3 filas, 4 columnas, todo en 0.', '<code>int[][] m = {{1, 2, 3}, {4, 5, 6}};</code> → con valores.', '<code>m.length</code> = número de filas; <code>m[f].length</code> = columnas de la fila f.'])),
        tarjeta('def', 'Acceso y recorrido', '<p><code>m[f][c]</code>: primero la <b>fila</b>, luego la <b>columna</b>, ambas desde 0. Para recorrer se usan <b>dos ciclos anidados</b>: el externo por filas y el interno por columnas (recorrido por filas).</p>'),
      ], 3) .
      codigo(2, 'Matriz.java', $jMatriz, "Filas: 2, columnas: 3\nm[1][2] = 6\n1 2 3 \n4 5 6 ") .
      ejemplo('ej-rec', 'Ejemplo interactivo: recorrido de una matriz', 'Elige el tamaño y el orden. Cada paso visita una casilla; observa cómo cambian <code>f</code> y <code>c</code>. Tus datos se guardan en este navegador.',
        [campo('f', 'Filas', '3', 'number', ['min' => '1', 'max' => '5', 'ancho' => '6ch']), campo('c', 'Columnas', '4', 'number', ['min' => '1', 'max' => '6', 'ancho' => '6ch']), campo('o', 'Orden', [['f', 'Por filas'], ['c', 'Por columnas']], 'select')],
        '<pre class="mini-pre" id="rec-code"></pre><div id="rec-mat"></div>', '', '', [['3 × 4 por filas', ['f' => '3', 'c' => '4', 'o' => 'f']], ['3 × 4 por columnas', ['f' => '3', 'c' => '4', 'o' => 'c']], ['2 × 2', ['f' => '2', 'c' => '2', 'o' => 'f']]], 'Recorrer') .
      actividad('act-celda', '<p>Toca una casilla: verás cómo se escribe su acceso en Java.</p><div id="celda-mat"></div><p class="mx-resumen" id="celda-res" aria-live="polite"></p>');
    return leccion('a8', 'Matrices', $C2, '8', $a, 8, null, 'Concepto · declaración · acceso · recorrido') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/arrays.html', 'Arrays'), F('jls')]);
  },
],

/* ===================== 2.7 ===================== */
'CIB2-U2-T07' => [
  'sub' => 'Totales por fila y por columna', 'sub_aria' => 'Totales por fila y por columna',
  'cuerpo' => function () use ($C4, $tut, $jVentas) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Métodos que reciben matrices', '<p>Una matriz se pasa a un método como cualquier objeto: <code>static int totalFila(int[][] v, int f)</code>. El método recibe la <b>referencia</b>, así que puede leer (y modificar) las casillas originales.</p>'),
        tarjeta('def', 'Operaciones típicas', lista(['Total de una fila: fija <code>f</code>, recorre <code>c</code>.', 'Total de una columna: fija <code>c</code>, recorre <code>f</code>.', 'Diagonal principal (matriz cuadrada): casillas <code>v[i][i]</code>.', 'Transpuesta: <code>t[c][f] = v[f][c]</code>.'])),
      ]) .
      codigo(2, 'Ventas.java', $jVentas, "Sucursal 1: 36\nSucursal 2: 33\nSucursal 3: 54\nMes 1: 40") .
      ejemplo('ej-mat', 'Ejemplo interactivo: operaciones con una matriz', 'Escribe la matriz (filas separadas por <b>;</b> y valores por espacios o comas) y elige la operación. Los pasos resaltan las casillas que se suman o se mueven. Tus datos se guardan en este navegador.',
        [campo('m', 'Matriz', '12 15 9; 8 11 14; 20 18 16', 'text', ['ancho' => '28ch']), campo('op', 'Operación', [['filas', 'Total de cada fila'], ['cols', 'Total de cada columna'], ['diag', 'Suma de la diagonal'], ['tr', 'Transpuesta']], 'select')],
        '<div id="mat-vis"></div>', '', '', [['Ventas 3 × 3', ['m' => '12 15 9; 8 11 14; 20 18 16', 'op' => 'filas']], ['Columnas', ['m' => '12 15 9; 8 11 14; 20 18 16', 'op' => 'cols']], ['Transpuesta 2 × 3', ['m' => '1 2 3; 4 5 6', 'op' => 'tr']]], 'Calcular') .
      actividad('act-gato', '<p>Tablero de «gato» como <code>char[][] t = new char[3][3]</code>. Juega por turnos: cada jugada muestra la asignación en Java y el método revisa filas, columnas y diagonales.</p><div class="gato" id="gato" role="grid" aria-label="Tablero de 3 por 3"></div><pre class="traza-consola" id="gato-log" aria-live="polite"></pre><button type="button" class="btn-lab btn-lab--sec" id="gato-reini">Nuevo juego</button>');
    return leccion('a9', 'Implementación', $C4, '9', $a, 9, null, 'Métodos con matrices · filas · columnas · diagonal · transpuesta') .
      ejercicios() . fuentes([F('prog'), $tut('java/nutsandbolts/arrays.html', 'Arrays'), F('jls')]);
  },
],

/* ===================== 2.8 ===================== */
'CIB2-U2-T08' => [
  'sub' => 'ArrayList<String> lista = new ArrayList<>();', 'sub_aria' => 'ArrayList de String',
  'cuerpo' => function () use ($C1, $C5, $tut, $api, $jLista) {
    $a10 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Estructuras dinámicas', '<p>Su tamaño <b>cambia durante la ejecución</b>: se agregan y eliminan elementos sin declarar un tamaño fijo. Internamente, <code>ArrayList</code> usa un arreglo que se reemplaza por uno más grande cuando se llena.</p>', $api('java/util/ArrayList.html', 'ArrayList')),
        tarjeta('def', 'Arreglo frente a ArrayList', tabla(['', 'Arreglo', 'ArrayList'], [['Tamaño', 'fijo (<code>length</code>)', 'variable (<code>size()</code>)'], ['Tipos', 'primitivos u objetos', 'solo objetos (<code>Integer</code>, <code>Double</code>…)'], ['Acceso', '<code>a[i]</code>', '<code>lista.get(i)</code>'], ['Insertar en medio', 'manual', '<code>add(i, x)</code> recorre los demás']])),
      ]) .
      ejemplo('ej-cap', 'Ejemplo interactivo: el ArrayList crece solo', 'Elige cuántos elementos agregar. Los pasos siguen la política de crecimiento de OpenJDK: capacidad inicial 10 y, al llenarse, un arreglo nuevo 50 % más grande al que se copian los elementos. Tu elección se guarda en este navegador.',
        [campo('n', 'Elementos que se agregan', [['5','5 elementos'],
  ['10','10 elementos'],
  ['11','11 elementos'],
  ['16','16 elementos'],
  ['23','23 elementos'],
  ['34','34 elementos']], 'select')],
        '<figure class="mx-figura">' . svg('Capacidad y tamaño del ArrayList', '0 0 640 200') . '</figure>', '', '', null, 'Agregar');
    $a11 = conceptos('Uso de ArrayList') .
      tabla(['Método', 'Hace', 'Ejemplo'], [['<code>add(x)</code>', 'agrega al final', '<code>l.add("Ana")</code>'], ['<code>add(i, x)</code>', 'inserta en la posición i', '<code>l.add(1, "Iván")</code>'], ['<code>get(i)</code>', 'devuelve el elemento i', '<code>l.get(0)</code>'], ['<code>set(i, x)</code>', 'reemplaza el elemento i', '<code>l.set(0, "Andrea")</code>'], ['<code>remove(i)</code> / <code>remove(x)</code>', 'elimina por posición / por valor', '<code>l.remove("Luis")</code>'], ['<code>size()</code>', 'número de elementos', '<code>l.size()</code>'], ['<code>contains(x)</code> / <code>indexOf(x)</code>', '¿está? / ¿en qué posición? (−1 si no)', '<code>l.contains("Ana")</code>'], ['<code>clear()</code> / <code>isEmpty()</code>', 'vacía / ¿está vacía?', '']]) .
      tarjetas([
        tarjeta('def', 'Declaración con tipo genérico', '<p><code>ArrayList&lt;Integer&gt; nums = new ArrayList&lt;&gt;();</code>. Entre <code>&lt; &gt;</code> va el tipo de los elementos (una clase). Java convierte automáticamente <code>int</code> ↔ <code>Integer</code> (<i>autoboxing</i>).</p>', $tut('java/data/autoboxing.html', 'Autoboxing and Unboxing')),
        tarjeta('alerta', 'Cuidado con remove en listas de Integer', '<p>En <code>ArrayList&lt;Integer&gt;</code>, <code>nums.remove(3)</code> elimina la <b>posición</b> 3; para eliminar el <b>valor</b> 3 se escribe <code>nums.remove(Integer.valueOf(3))</code>.</p>', $api('java/util/ArrayList.html', 'ArrayList')),
      ]) .
      codigo(2, 'Lista.java', $jLista, "[Ana, Iván, Luis, Sofía]\nIván · tamaño 3\nfalse\nANDREA IVÁN SOFÍA ") .
      ejemplo('ej-al', 'Ejemplo interactivo: operaciones sobre un ArrayList', 'Escribe operaciones separadas por <b>;</b>: <code>add Ana</code>, <code>add 1 Iván</code>, <code>get 0</code>, <code>set 0 Andrea</code>, <code>remove Luis</code>, <code>remove 2</code>, <code>size</code>, <code>contains Ana</code>, <code>indexOf Ana</code>, <code>clear</code>. Tus datos se guardan en este navegador.',
        [campo('ops', 'Operaciones', 'add Ana; add Luis; add Sofía; add 1 Iván; remove Luis; set 0 Andrea; get 1; size', 'text', ['ancho' => '44ch'])], '<div class="arr-vis" aria-live="polite"></div>', '', '',
        [['Lista.java', ['ops' => 'add Ana; add Luis; add Sofía; add 1 Iván; remove Luis; set 0 Andrea; get 1; size']], ['Fila de turnos', ['ops' => 'add A1; add A2; add A3; remove 0; add A4; get 0; size']], ['Error de índice', ['ops' => 'add X; add Y; get 2']]], 'Ejecutar') .
      actividad('act-viva', '<p>Manipula una lista en vivo.</p><form class="lab-form" id="viva-form" novalidate>' . campo('v', 'Valor', 'Ana', 'text', ['fid' => 'viva-v', 'ancho' => '12ch']) . campo('i', 'Índice', '0', 'number', ['fid' => 'viva-i', 'ancho' => '6ch']) . '<button type="button" class="btn-lab" data-al="add">add(valor)</button><button type="button" class="btn-lab" data-al="addi">add(índice, valor)</button><button type="button" class="btn-lab btn-lab--sec" data-al="remi">remove(índice)</button><button type="button" class="btn-lab btn-lab--sec" data-al="get">get(índice)</button></form><div id="viva-arr"></div><pre class="traza-consola" id="viva-log" aria-live="polite"></pre>');
    return leccion('a10', '10. Dinámicas', $C1, '10', $a10, 10, null, 'Tamaño variable') .
      leccion('a11', '11. ArrayList', $C5, '11', $a11, 11, null, 'add · get · set · remove · size · recorrido') .
      ejercicios() . fuentes([F('prog'), $api('java/util/ArrayList.html', 'ArrayList'), $tut('collections/interfaces/list.html', 'The List Interface'), $tut('java/data/autoboxing.html', 'Autoboxing and Unboxing')]);
  },
],

/* ===================== 2.9 ===================== */
'CIB2-U2-T09' => [
  'sub' => 'Clases + ArrayList + arreglos + do-while + switch + try-catch', 'sub_aria' => 'Integración de clases, ArrayList, arreglos, ciclos, switch y excepciones',
  'cuerpo' => function () use ($C5, $tut, $api, $jPAlumno, $jPGrupo, $jPReg, $salReg, $trReg) {
    $a = conceptos('Proyecto integrador: registro de calificaciones de un grupo') .
      '<p>El proyecto reúne lo visto en la unidad. Se sigue la metodología de solución de problemas de Cibernética I.</p>' .
      '<ol class="etapas"><li><b>Planteamiento</b><span>Registrar alumnos con tres calificaciones, informar cuántos aprueban (promedio ≥ 6) y quién tiene el mejor promedio.</span></li><li><b>Análisis</b><span>Entradas: nombre y tres calificaciones por alumno; salidas: aprobados y mejor promedio; restricciones: opciones válidas del menú.</span></li><li><b>Diseño (clases)</b><span><code>Alumno</code> (datos y promedio), <code>Grupo</code> (lista de alumnos y reportes), <code>Registro</code> (menú: presentación).</span></li><li><b>Codificación</b><span>Arreglo <code>double[3]</code>, <code>ArrayList&lt;Alumno&gt;</code>, for, for-each, do-while, switch, if y try-catch.</span></li><li><b>Pruebas</b><span>Sesión de prueba con datos válidos, una opción inválida y un texto donde se espera un número.</span></li></ol>' .
      '<figure class="mx-figura">' . svg('Diagrama de clases del proyecto', '0 0 640 280', 'mx-fig', ' id="uml-proy"') . '</figure>' .
      tabla(['Aprendizaje de la unidad', 'Dónde aparece'], [['Condicionales (2.1)', '<code>switch (op)</code>, <code>if (g.tamano() == 0)</code>'], ['Excepciones (2.2)', '<code>try … catch (InputMismatchException e)</code>'], ['Ciclos (2.3)', '<code>do … while (op != 0)</code>, <code>for</code> de las calificaciones'], ['Arreglos (2.4)', '<code>double[] cal = new double[3]</code>'], ['for-each (2.5)', 'promedio, aprobados y mejor'], ['ArrayList (2.8)', '<code>ArrayList&lt;Alumno&gt; alumnos</code>']]) .
      ide(2, 'Proyecto: registro de un grupo', [['Alumno.java', $jPAlumno], ['Grupo.java', $jPGrupo], ['Registro.java (main, menú en consola)', $jPReg]], $salReg, $trReg) .
      '<p class="mx-nota">En la sesión de prueba se tecleó: <code>1 Ana 9 8 10 · 1 Luis 5 6 4 · 2 · x · 0</code>. Ante «x», <code>nextInt()</code> lanza la excepción, el <code>catch</code> la atiende y <code>sc.next()</code> descarta el texto para no repetir el error.</p>' .
      ejemplo('ej-proy', 'Ejemplo interactivo: ejecuta el proyecto con tus datos', 'Escribe lo que teclearías, separado por espacios (opción, nombre, tres calificaciones…). El simulador sigue el código de <code>Registro</code> y muestra la consola. Tus datos se guardan en este navegador.',
        [campo('in', 'Entrada', '1 Ana 9 8 10 1 Luis 5 6 4 2 x 0', 'text', ['ancho' => '40ch'])], '<pre class="traza-consola" id="proy-out" aria-live="polite"></pre>', '', '',
        [['Sesión de prueba', ['in' => '1 Ana 9 8 10 1 Luis 5 6 4 2 x 0']], ['Reporte vacío', ['in' => '2 0']], ['Opción inválida', ['in' => '7 1 Sofía 10 9 9.5 2 0']], ['Calificación con texto', ['in' => '1 Iván 8 ocho 0']]], 'Ejecutar') .
      actividad('act-rub', '<p>Lista de cotejo de tu propio proyecto. Marca lo que ya cumple (se guarda solo en esta sesión de la página).</p><div id="rub"></div><p class="mx-resumen" id="rub-res" aria-live="polite"></p>');
    return leccion('a12', 'Proyecto', $C5, '12', $a, 12, null, 'Estructuras de control y de datos en un proyecto') .
      ejercicios() . fuentes([F('prog'), $api('java/util/ArrayList.html', 'ArrayList'), $api('java/util/Scanner.html', 'Scanner'), $tut('essential/exceptions/handling.html', 'Catching and Handling Exceptions'), F('jls')]);
  },
],

];
