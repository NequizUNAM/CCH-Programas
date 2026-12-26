<?php
/* Genera el anexo «Ejercicios: Java desde cero» de Cibernética y Computación II (CIB2-AX02, checklist.json, verificación 106).
   40 ejercicios graduados para quien nunca ha programado: empiezan con «Hola mundo» y recorren los aprendizajes de las
   cuatro unidades del Programa de Estudio 2024. Cada ejercicio trae su planteamiento y la solución completa (plegada),
   con el código escrito completo y comentado, sin abreviaturas, y la salida esperada.
   Uso: php tools/cib/anexo_ejercicios_cib2.php  (desde la raíz del proyecto) */
$R = realpath(__DIR__ . '/../..');
function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); }

/* Salida del triángulo de Pascal (ejercicio 20) calculada aquí, igual que la imprime el programa en Java */
function pascalSalida($n) {
  $t = []; $o = '';
  for ($i = 0; $i < $n; $i++) {
    $t[$i] = [];
    for ($j = 0; $j <= $i; $j++) $t[$i][$j] = ($j === 0 || $j === $i) ? 1 : $t[$i - 1][$j - 1] + $t[$i - 1][$j];
    $o .= str_repeat(' ', ($n - 1 - $i) * 2);
    foreach ($t[$i] as $v) $o .= sprintf('%4d', $v);
    $o .= "\n";
  }
  return $o;
}

$E = [];   /* cada ejercicio: n, u (unidad), apr, tema, nivel, tit, plan (HTML), ejemplo, pistas, archivos [[nombre, código]], salida, como */

/* ======================= UNIDAD 1 · Fundamentos de POO con Java ======================= */
$E[] = ['u' => 1, 'apr' => 'U1 · A2', 'tema' => '1.1', 'nivel' => 1, 'tit' => 'Hola mundo',
  'plan' => '<p>Escribe tu primer programa en Java: debe mostrar en la consola el mensaje <b>¡Hola, mundo!</b> y, en el renglón siguiente, <b>Bienvenido a Java en el CCH Oriente</b>.</p>',
  'pistas' => ['El archivo se debe llamar igual que la clase: <code>HolaMundo.java</code>.', 'Todo programa empieza a ejecutarse en el método <code>main</code>.', '<code>System.out.println</code> escribe un texto y salta de renglón.'],
  'archivos' => [['HolaMundo.java', <<<'JAVA'
// Mi primer programa en Java
public class HolaMundo {

    // main es el punto de inicio: Java empieza a ejecutar aquí
    public static void main(String[] args) {
        System.out.println("¡Hola, mundo!");
        System.out.println("Bienvenido a Java en el CCH Oriente");
    }
}
JAVA]],
  'salida' => "¡Hola, mundo!\nBienvenido a Java en el CCH Oriente",
  'como' => 'Una <b>clase</b> (<code>public class HolaMundo</code>) contiene el método <b>main</b>. Cada instrucción termina en punto y coma. Para ejecutarlo en una terminal: <code>javac HolaMundo.java</code> (compila) y luego <code>java HolaMundo</code> (ejecuta).'];

$E[] = ['u' => 1, 'apr' => 'U1 · A2', 'tema' => '1.1', 'nivel' => 1, 'tit' => 'Ficha personal con variables',
  'plan' => '<p>Guarda en <b>variables</b> los datos de una alumna: nombre (Ana López), edad (16), estatura (1.62 m), grupo (A) y si está inscrita (sí). Muestra cada dato en un renglón y, al final, calcula cuántos años tendrá dentro de 5 años.</p>',
  'pistas' => ['Usa un tipo de dato para cada valor: <code>String</code> (texto), <code>int</code> (entero), <code>double</code> (decimal), <code>char</code> (un carácter) y <code>boolean</code> (verdadero o falso).', 'El operador <code>+</code> une textos con valores.'],
  'archivos' => [['FichaPersonal.java', <<<'JAVA'
public class FichaPersonal {

    public static void main(String[] args) {
        // Declarar variables: tipo, nombre y valor inicial
        String nombre = "Ana López";
        int edad = 16;
        double estatura = 1.62;
        char grupo = 'A';
        boolean inscrita = true;

        // Mostrar los datos
        System.out.println("Nombre: " + nombre);
        System.out.println("Edad: " + edad + " años");
        System.out.println("Estatura: " + estatura + " m");
        System.out.println("Grupo: " + grupo);
        System.out.println("¿Inscrita? " + inscrita);

        // Un cálculo: los paréntesis hacen que primero se sume
        System.out.println("En 5 años tendrá " + (edad + 5) + " años");
    }
}
JAVA]],
  'salida' => "Nombre: Ana López\nEdad: 16 años\nEstatura: 1.62 m\nGrupo: A\n¿Inscrita? true\nEn 5 años tendrá 21 años",
  'como' => 'Sin los paréntesis, <code>"…" + edad + 5</code> uniría los textos y mostraría «165». Con <code>(edad + 5)</code> primero se suma y luego se une al texto.'];

$E[] = ['u' => 1, 'apr' => 'U1 · A2', 'tema' => '1.1', 'nivel' => 1, 'tit' => 'Área y perímetro leyendo datos del teclado',
  'plan' => '<p>Pide al usuario la <b>base</b> y la <b>altura</b> de un rectángulo (en cm) y muestra su <b>área</b> (base × altura) y su <b>perímetro</b> (2 × (base + altura)).</p>',
  'ejemplo' => "Base (cm): 8\nAltura (cm): 3.5\nÁrea: 28.0 cm²\nPerímetro: 23.0 cm",
  'pistas' => ['Para leer del teclado se usa la clase <code>Scanner</code>, que se importa con <code>import java.util.Scanner;</code>.', '<code>nextDouble()</code> lee un número con decimales.', 'Si tu computadora está en español, Java espera la coma decimal; con <code>useLocale(Locale.US)</code> aceptará el punto.'],
  'archivos' => [['AreaRectangulo.java', <<<'JAVA'
import java.util.Locale;
import java.util.Scanner;

public class AreaRectangulo {

    public static void main(String[] args) {
        // Crear el lector del teclado
        Scanner entrada = new Scanner(System.in);
        entrada.useLocale(Locale.US); // para escribir los decimales con punto: 3.5

        System.out.print("Base (cm): ");
        double base = entrada.nextDouble();

        System.out.print("Altura (cm): ");
        double altura = entrada.nextDouble();

        // Procesar
        double area = base * altura;
        double perimetro = 2 * (base + altura);

        // Mostrar resultados
        System.out.println("Área: " + area + " cm²");
        System.out.println("Perímetro: " + perimetro + " cm");

        entrada.close();
    }
}
JAVA]],
  'salida' => "Base (cm): 8\nAltura (cm): 3.5\nÁrea: 28.0 cm²\nPerímetro: 23.0 cm",
  'como' => 'Todo programa sigue el esquema <b>entrada → proceso → salida</b>. <code>print</code> (sin «ln») deja el cursor en el mismo renglón para que el usuario escriba junto a la pregunta.'];

$E[] = ['u' => 1, 'apr' => 'U1 · A3, A4 y A5', 'tema' => '1.2 y 1.3', 'nivel' => 1, 'tit' => 'De un diagrama UML a la clase Alumno',
  'plan' => '<p>Codifica la clase que describe este <b>diagrama de clase UML</b> y pruébala creando un alumno, mostrando sus datos y cambiando su promedio:</p>'
    . '<table class="uml-mini"><tr><th>Alumno</th></tr><tr><td>- nombre : String<br>- numeroCuenta : String<br>- promedio : double</td></tr><tr><td>+ Alumno(nombre, numeroCuenta, promedio)<br>+ getNombre() : String<br>+ getNumeroCuenta() : String<br>+ getPromedio() : double<br>+ setNombre(nombre) : void<br>+ setPromedio(promedio) : void</td></tr></table>'
    . '<p class="small">El signo <b>−</b> significa privado y <b>+</b> público.</p>',
  'pistas' => ['Los atributos privados solo se leen y cambian con los métodos <b>get</b> y <b>set</b>.', '<code>this.nombre</code> es el atributo del objeto; <code>nombre</code> (sin this) es el parámetro.', 'Necesitas dos archivos: la clase y una clase con <code>main</code> para probarla.'],
  'archivos' => [['Alumno.java', <<<'JAVA'
public class Alumno {

    // Atributos: privados, solo la propia clase los toca
    private String nombre;
    private String numeroCuenta;
    private double promedio;

    // Constructor: da los valores iniciales al crear el objeto
    public Alumno(String nombre, String numeroCuenta, double promedio) {
        this.nombre = nombre;
        this.numeroCuenta = numeroCuenta;
        this.promedio = promedio;
    }

    // Getters: permiten leer los atributos
    public String getNombre() {
        return nombre;
    }

    public String getNumeroCuenta() {
        return numeroCuenta;
    }

    public double getPromedio() {
        return promedio;
    }

    // Setters: permiten cambiar los atributos
    public void setNombre(String nombre) {
        this.nombre = nombre;
    }

    public void setPromedio(double promedio) {
        this.promedio = promedio;
    }
}
JAVA], ['PruebaAlumno.java', <<<'JAVA'
public class PruebaAlumno {

    public static void main(String[] args) {
        // Crear (instanciar) un objeto de la clase Alumno
        Alumno alumno1 = new Alumno("Luis Pérez", "321045678", 8.4);

        System.out.println("Nombre: " + alumno1.getNombre());
        System.out.println("Cuenta: " + alumno1.getNumeroCuenta());
        System.out.println("Promedio: " + alumno1.getPromedio());

        // Cambiar el promedio con el setter
        alumno1.setPromedio(8.9);
        System.out.println("Promedio actualizado: " + alumno1.getPromedio());
    }
}
JAVA]],
  'salida' => "Nombre: Luis Pérez\nCuenta: 321045678\nPromedio: 8.4\nPromedio actualizado: 8.9",
  'como' => 'Cada renglón del diagrama se vuelve código: el primer compartimento es el nombre de la clase, el segundo los <b>atributos</b> y el tercero los <b>métodos</b>. Compila los dos archivos juntos: <code>javac Alumno.java PruebaAlumno.java</code>.'];

$E[] = ['u' => 1, 'apr' => 'U1 · A5', 'tema' => '1.3', 'nivel' => 1, 'tit' => 'Clase Rectangulo con métodos que calculan',
  'plan' => '<p>Crea la clase <b>Rectangulo</b> con los atributos base y altura, y los métodos <code>calcularArea()</code>, <code>calcularPerimetro()</code> y <code>esCuadrado()</code>. Prueba con un rectángulo de 4 × 6 y otro de 5 × 5.</p>',
  'pistas' => ['Un método que devuelve un valor indica su tipo (<code>double</code>, <code>boolean</code>) y usa <code>return</code>.', 'Un rectángulo es cuadrado si su base es igual a su altura.'],
  'archivos' => [['Rectangulo.java', <<<'JAVA'
public class Rectangulo {

    private double base;
    private double altura;

    public Rectangulo(double base, double altura) {
        this.base = base;
        this.altura = altura;
    }

    public double calcularArea() {
        return base * altura;
    }

    public double calcularPerimetro() {
        return 2 * (base + altura);
    }

    // Devuelve true si la base y la altura son iguales
    public boolean esCuadrado() {
        return base == altura;
    }
}
JAVA], ['PruebaRectangulo.java', <<<'JAVA'
public class PruebaRectangulo {

    public static void main(String[] args) {
        Rectangulo r1 = new Rectangulo(4, 6);
        Rectangulo r2 = new Rectangulo(5, 5);

        System.out.println("Rectángulo 1");
        System.out.println("  Área: " + r1.calcularArea());
        System.out.println("  Perímetro: " + r1.calcularPerimetro());
        System.out.println("  ¿Es cuadrado? " + r1.esCuadrado());

        System.out.println("Rectángulo 2");
        System.out.println("  Área: " + r2.calcularArea());
        System.out.println("  Perímetro: " + r2.calcularPerimetro());
        System.out.println("  ¿Es cuadrado? " + r2.esCuadrado());
    }
}
JAVA]],
  'salida' => "Rectángulo 1\n  Área: 24.0\n  Perímetro: 20.0\n  ¿Es cuadrado? false\nRectángulo 2\n  Área: 25.0\n  Perímetro: 20.0\n  ¿Es cuadrado? true",
  'como' => 'Los dos objetos son de la misma clase pero cada uno guarda <b>sus propios</b> atributos; por eso el mismo método da resultados distintos.'];

$E[] = ['u' => 1, 'apr' => 'U1 · A7', 'tema' => '1.4', 'nivel' => 1, 'tit' => 'Dos alcancías: varios objetos de una clase',
  'plan' => '<p>Crea la clase <b>Alcancia</b> (dueño y saldo, que empieza en 0) con los métodos <code>depositar</code> y <code>sacar</code>. En el programa principal crea la alcancía de Ana (deposita 50 y luego 20) y la de Beto (deposita 100 y saca 35). Muestra el saldo de cada una.</p>',
  'pistas' => ['El constructor puede recibir solo el dueño y poner el saldo en 0.', '<code>saldo = saldo + cantidad;</code> aumenta el saldo.'],
  'archivos' => [['Alcancia.java', <<<'JAVA'
public class Alcancia {

    private String duenio;
    private double saldo;

    public Alcancia(String duenio) {
        this.duenio = duenio;
        this.saldo = 0;
    }

    public void depositar(double cantidad) {
        saldo = saldo + cantidad;
    }

    public void sacar(double cantidad) {
        saldo = saldo - cantidad;
    }

    public String getDuenio() {
        return duenio;
    }

    public double getSaldo() {
        return saldo;
    }
}
JAVA], ['PruebaAlcancia.java', <<<'JAVA'
public class PruebaAlcancia {

    public static void main(String[] args) {
        Alcancia deAna = new Alcancia("Ana");
        Alcancia deBeto = new Alcancia("Beto");

        deAna.depositar(50);
        deAna.depositar(20);

        deBeto.depositar(100);
        deBeto.sacar(35);

        System.out.println(deAna.getDuenio() + " tiene $" + deAna.getSaldo());
        System.out.println(deBeto.getDuenio() + " tiene $" + deBeto.getSaldo());
    }
}
JAVA]],
  'salida' => "Ana tiene $70.0\nBeto tiene $65.0",
  'como' => '<code>new</code> crea un objeto nuevo cada vez. Lo que se deposita en la alcancía de Ana no cambia la de Beto: cada objeto tiene su propio <b>estado</b>.'];

$E[] = ['u' => 1, 'apr' => 'U1 · A6', 'tema' => '1.4', 'nivel' => 2, 'tit' => 'Colaboración de clases: el Auto usa un Motor',
  'plan' => '<p>Crea la clase <b>Motor</b> (caballos de fuerza y si está encendido) y la clase <b>Auto</b> (modelo y <b>un objeto Motor</b>). El auto debe poder <code>arrancar()</code>, <code>detener()</code> y mostrar su <code>estado()</code>, pidiéndole a su motor que se encienda o se apague.</p>',
  'pistas' => ['Un atributo puede ser un objeto de otra clase: <code>private Motor motor;</code>.', 'El Auto no enciende nada por sí mismo: <b>le pide</b> al motor que lo haga (<code>motor.encender()</code>). Eso es colaboración.'],
  'archivos' => [['Motor.java', <<<'JAVA'
public class Motor {

    private int caballos;
    private boolean encendido;

    public Motor(int caballos) {
        this.caballos = caballos;
        this.encendido = false;
    }

    public void encender() {
        encendido = true;
    }

    public void apagar() {
        encendido = false;
    }

    public boolean estaEncendido() {
        return encendido;
    }

    public int getCaballos() {
        return caballos;
    }
}
JAVA], ['Auto.java', <<<'JAVA'
public class Auto {

    private String modelo;
    private Motor motor; // el Auto TIENE un Motor

    public Auto(String modelo, int caballos) {
        this.modelo = modelo;
        this.motor = new Motor(caballos);
    }

    public void arrancar() {
        motor.encender();
        System.out.println(modelo + " arrancó (motor de " + motor.getCaballos() + " hp)");
    }

    public void detener() {
        motor.apagar();
        System.out.println(modelo + " se detuvo");
    }

    public void estado() {
        System.out.println("¿Motor encendido? " + motor.estaEncendido());
    }
}
JAVA], ['PruebaAuto.java', <<<'JAVA'
public class PruebaAuto {

    public static void main(String[] args) {
        Auto miAuto = new Auto("Tsuru", 105);

        miAuto.estado();
        miAuto.arrancar();
        miAuto.estado();
        miAuto.detener();
        miAuto.estado();
    }
}
JAVA]],
  'salida' => "¿Motor encendido? false\nTsuru arrancó (motor de 105 hp)\n¿Motor encendido? true\nTsuru se detuvo\n¿Motor encendido? false",
  'como' => 'En UML esta relación se dibuja con una línea del Auto al Motor (asociación «tiene un»). Cada clase hace solo su trabajo y se comunican llamando a sus métodos.'];

$E[] = ['u' => 1, 'apr' => 'U1 · A7', 'tema' => '1.5', 'nivel' => 2, 'tit' => 'Métodos de clase (static) y de instancia',
  'plan' => '<p>Crea la clase <b>Termometro</b> (lugar y temperatura en °C). Debe tener:</p><ul><li>un <b>método de clase</b> <code>aFahrenheit(c)</code> que convierta cualquier temperatura: F = C × 9 / 5 + 32;</li><li>un <b>método de instancia</b> <code>getFahrenheit()</code> que convierta la temperatura de <b>ese</b> termómetro;</li><li>un contador <code>static</code> de cuántos termómetros se han creado.</li></ul><p>Convierte 25 °C sin crear objetos; luego crea los termómetros «Salón 1» (20 °C) y «Patio» (30 °C).</p>',
  'pistas' => ['Un método <code>static</code> se llama con el nombre de la clase: <code>Termometro.aFahrenheit(25)</code>.', 'Un atributo <code>static</code> es uno solo, compartido por todos los objetos.'],
  'archivos' => [['Termometro.java', <<<'JAVA'
public class Termometro {

    // Atributo de clase: uno solo para todos los objetos
    private static int creados = 0;

    // Atributos de instancia: cada objeto tiene los suyos
    private String lugar;
    private double celsius;

    public Termometro(String lugar, double celsius) {
        this.lugar = lugar;
        this.celsius = celsius;
        creados = creados + 1;
    }

    // Método de clase: no necesita un objeto
    public static double aFahrenheit(double c) {
        return c * 9 / 5 + 32;
    }

    public static int getCreados() {
        return creados;
    }

    // Método de instancia: usa los datos de ESTE objeto
    public double getFahrenheit() {
        return aFahrenheit(celsius);
    }

    public String getLugar() {
        return lugar;
    }
}
JAVA], ['PruebaTermometro.java', <<<'JAVA'
public class PruebaTermometro {

    public static void main(String[] args) {
        // Se usa el método de clase sin crear ningún objeto
        System.out.println("25 °C = " + Termometro.aFahrenheit(25) + " °F");
        System.out.println("Termómetros creados: " + Termometro.getCreados());

        Termometro t1 = new Termometro("Salón 1", 20);
        Termometro t2 = new Termometro("Patio", 30);

        System.out.println(t1.getLugar() + ": " + t1.getFahrenheit() + " °F");
        System.out.println(t2.getLugar() + ": " + t2.getFahrenheit() + " °F");
        System.out.println("Termómetros creados: " + Termometro.getCreados());
    }
}
JAVA]],
  'salida' => "25 °C = 77.0 °F\nTermómetros creados: 0\nSalón 1: 68.0 °F\nPatio: 86.0 °F\nTermómetros creados: 2",
  'como' => '<code>main</code> también es <code>static</code>: por eso Java puede ejecutarlo sin crear antes un objeto. Comprobación: 20 × 9 / 5 + 32 = 68 y 30 × 9 / 5 + 32 = 86.'];

/* ======================= UNIDAD 2 · Estructuras de control y de datos ======================= */
$E[] = ['u' => 2, 'apr' => 'U2 · A1', 'tema' => '2.1', 'nivel' => 1, 'tit' => '¿Par o impar? (if-else)',
  'plan' => '<p>Pide un número entero y muestra si es <b>par</b> o <b>impar</b>.</p>',
  'ejemplo' => "Escribe un número entero: 7\n7 es impar",
  'pistas' => ['El operador <code>%</code> da el residuo de una división: <code>7 % 2</code> vale 1.', 'Un número es par si su residuo entre 2 es 0.'],
  'archivos' => [['ParImpar.java', <<<'JAVA'
import java.util.Scanner;

public class ParImpar {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);

        System.out.print("Escribe un número entero: ");
        int numero = entrada.nextInt();

        if (numero % 2 == 0) {
            System.out.println(numero + " es par");
        } else {
            System.out.println(numero + " es impar");
        }

        entrada.close();
    }
}
JAVA]],
  'salida' => "Escribe un número entero: 7\n7 es impar",
  'como' => '<code>==</code> compara (¿son iguales?) y <code>=</code> asigna. La condición va entre paréntesis y cada bloque entre llaves.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A1', 'tema' => '2.1', 'nivel' => 1, 'tit' => 'Mensaje según la calificación (else if)',
  'plan' => '<p>Escribe un método <code>mensaje(calificacion)</code> que devuelva:</p><ul><li><b>Calificación no válida</b> si es menor que 0 o mayor que 10;</li><li><b>Excelente</b> de 9 a 10; <b>Bien</b> de 8 a menos de 9; <b>Suficiente</b> de 6 a menos de 8;</li><li><b>No acreditada</b> si es menor que 6.</li></ul><p>Pide una calificación y muestra su mensaje.</p>',
  'ejemplo' => "Calificación: 8.5\nBien",
  'pistas' => ['Revisa primero el caso no válido y luego de mayor a menor.', '<code>||</code> significa «o»: basta que una condición se cumpla.'],
  'archivos' => [['Calificacion.java', <<<'JAVA'
import java.util.Locale;
import java.util.Scanner;

public class Calificacion {

    // Método de la clase que decide el mensaje
    public static String mensaje(double calificacion) {
        if (calificacion < 0 || calificacion > 10) {
            return "Calificación no válida";
        } else if (calificacion >= 9) {
            return "Excelente";
        } else if (calificacion >= 8) {
            return "Bien";
        } else if (calificacion >= 6) {
            return "Suficiente";
        } else {
            return "No acreditada";
        }
    }

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        entrada.useLocale(Locale.US);

        System.out.print("Calificación: ");
        double calificacion = entrada.nextDouble();

        System.out.println(mensaje(calificacion));
        entrada.close();
    }
}
JAVA]],
  'salida' => "Calificación: 8.5\nBien",
  'como' => 'Java revisa las condiciones en orden y se detiene en la primera verdadera. Por eso con 8.5 no llega a «Suficiente», aunque 8.5 también es mayor o igual que 6.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A1', 'tema' => '2.1', 'nivel' => 1, 'tit' => 'Calculadora con menú (switch)',
  'plan' => '<p>Pide dos números y una opción: 1 sumar, 2 restar, 3 multiplicar, 4 dividir. Con <code>switch</code> realiza la operación elegida; si la opción no existe, avisa.</p>',
  'ejemplo' => "Primer número: 12\nSegundo número: 4\n1) Sumar  2) Restar  3) Multiplicar  4) Dividir\nOpción: 4\nResultado: 3.0",
  'pistas' => ['Cada <code>case</code> termina con <code>break</code>; si lo olvidas, se ejecuta también el caso siguiente.', '<code>default</code> atiende cualquier otra opción.'],
  'archivos' => [['CalculadoraMenu.java', <<<'JAVA'
import java.util.Locale;
import java.util.Scanner;

public class CalculadoraMenu {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        entrada.useLocale(Locale.US);

        System.out.print("Primer número: ");
        double a = entrada.nextDouble();
        System.out.print("Segundo número: ");
        double b = entrada.nextDouble();

        System.out.println("1) Sumar  2) Restar  3) Multiplicar  4) Dividir");
        System.out.print("Opción: ");
        int opcion = entrada.nextInt();

        switch (opcion) {
            case 1:
                System.out.println("Resultado: " + (a + b));
                break;
            case 2:
                System.out.println("Resultado: " + (a - b));
                break;
            case 3:
                System.out.println("Resultado: " + (a * b));
                break;
            case 4:
                System.out.println("Resultado: " + (a / b));
                break;
            default:
                System.out.println("Esa opción no existe");
        }

        entrada.close();
    }
}
JAVA]],
  'salida' => "Primer número: 12\nSegundo número: 4\n1) Sumar  2) Restar  3) Multiplicar  4) Dividir\nOpción: 4\nResultado: 3.0",
  'como' => '<code>switch</code> compara una variable con varios valores fijos; es más claro que muchos <code>else if</code> cuando se elige entre opciones de un menú.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A2', 'tema' => '2.2', 'nivel' => 2, 'tit' => 'División segura con try y catch',
  'plan' => '<p>Pide dos números enteros y muestra la división entera. El programa <b>no debe terminar con error</b>: si el usuario escribe letras, avisa «Escribe solo números enteros»; si el divisor es 0, avisa «No se puede dividir entre cero». Al final, siempre muestra «Fin del programa».</p>',
  'ejemplo' => "Dividendo: 10\nDivisor: 0\nError: no se puede dividir entre cero.\nFin del programa",
  'pistas' => ['Al dividir enteros entre 0, Java lanza <code>ArithmeticException</code>.', 'Si <code>nextInt()</code> recibe letras, lanza <code>InputMismatchException</code>.', 'El bloque <code>finally</code> se ejecuta siempre, haya error o no.'],
  'archivos' => [['DivisionSegura.java', <<<'JAVA'
import java.util.InputMismatchException;
import java.util.Scanner;

public class DivisionSegura {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);

        try {
            System.out.print("Dividendo: ");
            int dividendo = entrada.nextInt();
            System.out.print("Divisor: ");
            int divisor = entrada.nextInt();

            int cociente = dividendo / divisor;   // aquí puede ocurrir el error
            System.out.println("Cociente: " + cociente);
        } catch (InputMismatchException e) {
            System.out.println("Error: escribe solo números enteros.");
        } catch (ArithmeticException e) {
            System.out.println("Error: no se puede dividir entre cero.");
        } finally {
            System.out.println("Fin del programa");
            entrada.close();
        }
    }
}
JAVA]],
  'salida' => "Dividendo: 10\nDivisor: 0\nError: no se puede dividir entre cero.\nFin del programa",
  'como' => 'Si una instrucción del <code>try</code> falla, Java salta al <code>catch</code> del tipo de error y el programa sigue en lugar de cerrarse. Prueba también escribiendo «diez» en el dividendo.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A3', 'tema' => '2.3', 'nivel' => 1, 'tit' => 'Tabla de multiplicar (for)',
  'plan' => '<p>Pide un número y muestra su tabla de multiplicar del 1 al 10.</p>',
  'ejemplo' => "¿Qué tabla quieres? 7\n7 x 1 = 7\n7 x 2 = 14\n…\n7 x 10 = 70",
  'pistas' => ['<code>for (int i = 1; i <= 10; i++)</code> repite 10 veces con i = 1, 2, …, 10.'],
  'archivos' => [['TablaMultiplicar.java', <<<'JAVA'
import java.util.Scanner;

public class TablaMultiplicar {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);

        System.out.print("¿Qué tabla quieres? ");
        int numero = entrada.nextInt();

        // inicio; condición para seguir; cambio en cada vuelta
        for (int i = 1; i <= 10; i++) {
            System.out.println(numero + " x " + i + " = " + (numero * i));
        }

        entrada.close();
    }
}
JAVA]],
  'salida' => "¿Qué tabla quieres? 7\n7 x 1 = 7\n7 x 2 = 14\n7 x 3 = 21\n7 x 4 = 28\n7 x 5 = 35\n7 x 6 = 42\n7 x 7 = 49\n7 x 8 = 56\n7 x 9 = 63\n7 x 10 = 70",
  'como' => '<code>for</code> conviene cuando se sabe <b>cuántas veces</b> se repetirá algo. <code>i++</code> suma 1 a i al final de cada vuelta.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A3', 'tema' => '2.3', 'nivel' => 1, 'tit' => 'Sumar hasta que escriba 0 (while)',
  'plan' => '<p>Pide números enteros uno por uno hasta que el usuario escriba <b>0</b>. Muestra cuántos números escribió (sin contar el 0), su suma y su promedio.</p>',
  'ejemplo' => "Número (0 para terminar): 5\nNúmero (0 para terminar): 8\nNúmero (0 para terminar): 2\nNúmero (0 para terminar): 0\nCantidad: 3\nSuma: 15\nPromedio: 5.0",
  'pistas' => ['<code>while</code> repite mientras la condición sea verdadera; aquí, mientras el número no sea 0.', 'Para que el promedio tenga decimales, convierte la suma a <code>double</code>.'],
  'archivos' => [['SumaHastaCero.java', <<<'JAVA'
import java.util.Scanner;

public class SumaHastaCero {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        int suma = 0;
        int cantidad = 0;

        System.out.print("Número (0 para terminar): ");
        int numero = entrada.nextInt();

        while (numero != 0) {
            suma = suma + numero;
            cantidad = cantidad + 1;
            System.out.print("Número (0 para terminar): ");
            numero = entrada.nextInt();
        }

        System.out.println("Cantidad: " + cantidad);
        System.out.println("Suma: " + suma);
        if (cantidad > 0) {
            double promedio = (double) suma / cantidad;
            System.out.println("Promedio: " + promedio);
        }

        entrada.close();
    }
}
JAVA]],
  'salida' => "Número (0 para terminar): 5\nNúmero (0 para terminar): 8\nNúmero (0 para terminar): 2\nNúmero (0 para terminar): 0\nCantidad: 3\nSuma: 15\nPromedio: 5.0",
  'como' => '<code>while</code> conviene cuando <b>no se sabe</b> cuántas veces se repetirá. Sin <code>(double)</code>, 15 / 3 sería una división entera; con 16 / 3 daría 5 en lugar de 5.33.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A3', 'tema' => '2.3', 'nivel' => 2, 'tit' => 'Adivina el número (do-while)',
  'plan' => '<p>La computadora piensa un número al azar del 1 al 20. El usuario intenta adivinarlo; en cada intento el programa le dice «Es mayor» o «Es menor». Cuando acierta, muestra en cuántos intentos lo logró.</p>',
  'ejemplo' => "Adivina el número (1 a 20): 10\nEs mayor\nAdivina el número (1 a 20): 15\nEs menor\nAdivina el número (1 a 20): 13\n¡Correcto! Lo lograste en 3 intentos",
  'pistas' => ['<code>do { … } while (condición);</code> ejecuta el bloque al menos una vez: siempre hay un primer intento.', '<code>random.nextInt(20)</code> da un entero de 0 a 19; súmale 1.'],
  'archivos' => [['AdivinaNumero.java', <<<'JAVA'
import java.util.Random;
import java.util.Scanner;

public class AdivinaNumero {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        Random random = new Random();

        int secreto = random.nextInt(20) + 1;   // de 1 a 20
        int intento;
        int intentos = 0;

        do {
            System.out.print("Adivina el número (1 a 20): ");
            intento = entrada.nextInt();
            intentos = intentos + 1;

            if (intento < secreto) {
                System.out.println("Es mayor");
            } else if (intento > secreto) {
                System.out.println("Es menor");
            }
        } while (intento != secreto);

        System.out.println("¡Correcto! Lo lograste en " + intentos + " intentos");
        entrada.close();
    }
}
JAVA]],
  'salida' => "Adivina el número (1 a 20): 10\nEs mayor\nAdivina el número (1 a 20): 15\nEs menor\nAdivina el número (1 a 20): 13\n¡Correcto! Lo lograste en 3 intentos\n(el número secreto cambia en cada ejecución)",
  'como' => 'La diferencia con <code>while</code>: en <code>do-while</code> la condición se revisa <b>al final</b>, así que el bloque se ejecuta al menos una vez. Fíjate en el punto y coma después de <code>while (…)</code>.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A3', 'tema' => '2.3', 'nivel' => 2, 'tit' => 'Factorial con un método y un ciclo',
  'plan' => '<p>Escribe el método <code>factorial(n)</code> que calcule n! = 1 × 2 × 3 × … × n (con 0! = 1). Pide n y muestra el resultado; si n es negativo, avisa que no existe.</p>',
  'ejemplo' => "n = 10\n10! = 3628800",
  'pistas' => ['Empieza con <code>resultado = 1</code> y multiplica por 2, 3, …, n.', 'Usa <code>long</code>: los factoriales crecen muy rápido (13! ya no cabe en un <code>int</code>).'],
  'archivos' => [['Factorial.java', <<<'JAVA'
import java.util.Scanner;

public class Factorial {

    public static long factorial(int n) {
        long resultado = 1;
        for (int i = 2; i <= n; i++) {
            resultado = resultado * i;
        }
        return resultado;
    }

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);

        System.out.print("n = ");
        int n = entrada.nextInt();

        if (n < 0) {
            System.out.println("El factorial de un número negativo no existe");
        } else {
            System.out.println(n + "! = " + factorial(n));
        }

        entrada.close();
    }
}
JAVA]],
  'salida' => "n = 10\n10! = 3628800",
  'como' => 'Con n = 0 o n = 1 el <code>for</code> no da ninguna vuelta y el método devuelve 1, que es correcto. Un <code>long</code> alcanza hasta 20! = 2432902008176640000.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A4, A5 y A6', 'tema' => '2.4', 'nivel' => 1, 'tit' => 'Calificaciones en un arreglo',
  'plan' => '<p>Guarda en un <b>arreglo</b> las calificaciones 8.5, 9.0, 6.5, 10.0 y 7.0. Recórrelo con un <code>for</code> usando los índices para mostrar cada calificación con su posición, su promedio, la mayor y la menor.</p>',
  'pistas' => ['Los índices empiezan en 0: el primer elemento es <code>cal[0]</code>.', '<code>cal.length</code> es el tamaño del arreglo (5).', 'Empieza suponiendo que la mayor y la menor son <code>cal[0]</code> y compara con las demás.'],
  'archivos' => [['ArregloCalificaciones.java', <<<'JAVA'
public class ArregloCalificaciones {

    public static void main(String[] args) {
        double[] cal = {8.5, 9.0, 6.5, 10.0, 7.0};

        double suma = 0;
        double mayor = cal[0];
        double menor = cal[0];

        for (int i = 0; i < cal.length; i++) {
            System.out.println("Posición " + i + ": " + cal[i]);
            suma = suma + cal[i];
            if (cal[i] > mayor) {
                mayor = cal[i];
            }
            if (cal[i] < menor) {
                menor = cal[i];
            }
        }

        System.out.println("Promedio: " + (suma / cal.length));
        System.out.println("Mayor: " + mayor);
        System.out.println("Menor: " + menor);
    }
}
JAVA]],
  'salida' => "Posición 0: 8.5\nPosición 1: 9.0\nPosición 2: 6.5\nPosición 3: 10.0\nPosición 4: 7.0\nPromedio: 8.2\nMayor: 10.0\nMenor: 6.5",
  'como' => 'Un arreglo es una estructura de datos <b>estática</b>: su tamaño se fija al crearlo y no cambia. Comprobación: (8.5 + 9 + 6.5 + 10 + 7) / 5 = 41 / 5 = 8.2.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A7', 'tema' => '2.5', 'nivel' => 1, 'tit' => 'Contar aprobados con for-each',
  'plan' => '<p>Dado el arreglo de calificaciones enteras {7, 5, 9, 6, 4, 10, 8}, usa un ciclo <b>for-each</b> para contar cuántos alumnos aprobaron (6 o más) y cuántos no.</p>',
  'pistas' => ['<code>for (int c : calificaciones)</code> se lee «para cada c en calificaciones».', 'En for-each no se usan índices: c toma directamente cada valor.'],
  'archivos' => [['ContarAprobados.java', <<<'JAVA'
public class ContarAprobados {

    public static void main(String[] args) {
        int[] calificaciones = {7, 5, 9, 6, 4, 10, 8};
        int aprobados = 0;
        int reprobados = 0;

        for (int c : calificaciones) {
            if (c >= 6) {
                aprobados = aprobados + 1;
            } else {
                reprobados = reprobados + 1;
            }
        }

        System.out.println("Aprobados: " + aprobados);
        System.out.println("No aprobados: " + reprobados);
    }
}
JAVA]],
  'salida' => "Aprobados: 5\nNo aprobados: 2",
  'como' => 'for-each es más corto y evita errores de índice, pero solo sirve para <b>leer</b> cada elemento en orden; si necesitas la posición o cambiar el arreglo, usa el for con índices.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A8 y A9', 'tema' => '2.6 y 2.7', 'nivel' => 2, 'tit' => 'Tortas vendidas: arreglo bidimensional',
  'plan' => '<p>Tres puestos de tortas registran sus ventas de lunes a jueves en una <b>matriz</b> de 3 renglones (puestos) por 4 columnas (días):</p><table class="uml-mini"><tr><th></th><th>Lun</th><th>Mar</th><th>Mié</th><th>Jue</th></tr><tr><th>Puesto 1</th><td>12</td><td>15</td><td>9</td><td>20</td></tr><tr><th>Puesto 2</th><td>8</td><td>10</td><td>14</td><td>11</td></tr><tr><th>Puesto 3</th><td>20</td><td>18</td><td>16</td><td>22</td></tr></table><p>Muestra la tabla, el total de cada puesto, el total de cada día y el total general.</p>',
  'pistas' => ['<code>int[][] ventas = new int[3][4];</code> o con llaves dentro de llaves.', 'Recorre con dos <code>for</code> anidados: el de afuera para renglones, el de adentro para columnas.', '<code>"\t"</code> escribe un tabulador para alinear columnas.'],
  'archivos' => [['VentasTortas.java', <<<'JAVA'
public class VentasTortas {

    public static void main(String[] args) {
        int[][] ventas = {
            {12, 15, 9, 20},
            {8, 10, 14, 11},
            {20, 18, 16, 22}
        };
        String[] dias = {"Lun", "Mar", "Mié", "Jue"};

        // Encabezado
        System.out.print("Puesto");
        for (int d = 0; d < dias.length; d++) {
            System.out.print("\t" + dias[d]);
        }
        System.out.println("\tTotal");

        // Renglones: un puesto por renglón
        int totalGeneral = 0;
        for (int p = 0; p < ventas.length; p++) {
            int totalPuesto = 0;
            System.out.print((p + 1));
            for (int d = 0; d < ventas[p].length; d++) {
                System.out.print("\t" + ventas[p][d]);
                totalPuesto = totalPuesto + ventas[p][d];
            }
            System.out.println("\t" + totalPuesto);
            totalGeneral = totalGeneral + totalPuesto;
        }

        // Totales por día: ahora se recorre por columnas
        System.out.print("Día");
        for (int d = 0; d < dias.length; d++) {
            int totalDia = 0;
            for (int p = 0; p < ventas.length; p++) {
                totalDia = totalDia + ventas[p][d];
            }
            System.out.print("\t" + totalDia);
        }
        System.out.println("\t" + totalGeneral);
    }
}
JAVA]],
  'salida' => "Puesto\tLun\tMar\tMié\tJue\tTotal\n1\t12\t15\t9\t20\t56\n2\t8\t10\t14\t11\t43\n3\t20\t18\t16\t22\t76\nDía\t40\t43\t39\t53\t175",
  'como' => '<code>ventas[p][d]</code> es el valor del renglón p y la columna d. Para sumar un renglón, el ciclo de adentro recorre columnas; para sumar una columna, se invierten los ciclos. Comprobación: 56 + 43 + 76 = 40 + 43 + 39 + 53 = 175.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A9', 'tema' => '2.7', 'nivel' => 3, 'tit' => 'El triángulo de Pascal en Java',
  'plan' => '<p>Calcula y dibuja el <b>triángulo de Pascal</b> con el número de renglones que indique el usuario. Cada renglón empieza y termina en 1, y cada número interior es la <b>suma de los dos que tiene encima</b>. Guarda el triángulo en un arreglo bidimensional y muéstralo centrado.</p><p class="small">Es el mismo triángulo que se usa en Estadística II para la distribución binomial: el renglón n da los coeficientes de (q + p)<sup>n</sup>.</p>',
  'ejemplo' => "¿Cuántos renglones? 6\n" . rtrim(pascalSalida(6), "\n"),
  'pistas' => ['Un arreglo bidimensional puede tener renglones de distinto tamaño: <code>triangulo[i] = new int[i + 1];</code>.', 'Regla: <code>triangulo[i][j] = triangulo[i - 1][j - 1] + triangulo[i - 1][j];</code>.', 'Para centrar, imprime espacios antes de cada renglón: menos espacios conforme baja.', '<code>System.out.printf("%4d", valor)</code> escribe el número en un espacio de 4 caracteres.'],
  'archivos' => [['TrianguloPascal.java', <<<'JAVA'
import java.util.Scanner;

public class TrianguloPascal {

    // Construye el triángulo con n renglones
    public static int[][] construir(int n) {
        int[][] triangulo = new int[n][];

        for (int i = 0; i < n; i++) {
            triangulo[i] = new int[i + 1];        // el renglón i tiene i + 1 números
            triangulo[i][0] = 1;                  // primer número del renglón
            triangulo[i][i] = 1;                  // último número del renglón

            // números interiores: suma de los dos de arriba
            for (int j = 1; j < i; j++) {
                triangulo[i][j] = triangulo[i - 1][j - 1] + triangulo[i - 1][j];
            }
        }
        return triangulo;
    }

    // Muestra el triángulo centrado
    public static void mostrar(int[][] triangulo) {
        int n = triangulo.length;
        for (int i = 0; i < n; i++) {
            // espacios a la izquierda: menos espacios en cada renglón
            for (int e = 0; e < (n - 1 - i) * 2; e++) {
                System.out.print(" ");
            }
            for (int j = 0; j < triangulo[i].length; j++) {
                System.out.printf("%4d", triangulo[i][j]);
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);

        System.out.print("¿Cuántos renglones? ");
        int n = entrada.nextInt();

        int[][] triangulo = construir(n);
        mostrar(triangulo);

        entrada.close();
    }
}
JAVA]],
  'salida' => "¿Cuántos renglones? 6\n" . rtrim(pascalSalida(6), "\n"),
  'como' => 'Cada renglón se calcula a partir del anterior, por eso se recorren en orden (i = 0, 1, 2, …). Reto extra: suma los números de cada renglón y comprueba que dan 1, 2, 4, 8, 16, 32 (potencias de 2). Con más de 34 renglones los números ya no caben en un <code>int</code>; cambia a <code>long</code>.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A10 y A11', 'tema' => '2.8', 'nivel' => 2, 'tit' => 'Lista de tareas con ArrayList',
  'plan' => '<p>Con un <b>ArrayList</b> de textos: agrega tres tareas («Estudiar Java», «Hacer la tarea de Estadística», «Leer un capítulo»), muéstralas numeradas, marca como terminada la segunda (quítala de la lista) y muestra las que quedan y si «Leer un capítulo» sigue en la lista.</p>',
  'pistas' => ['A diferencia de un arreglo, un ArrayList <b>crece y se encoge</b>: es una estructura de datos dinámica.', 'Métodos útiles: <code>add</code>, <code>get</code>, <code>remove</code>, <code>size</code> y <code>contains</code>.'],
  'archivos' => [['ListaTareas.java', <<<'JAVA'
import java.util.ArrayList;

public class ListaTareas {

    public static void main(String[] args) {
        ArrayList<String> tareas = new ArrayList<>();

        tareas.add("Estudiar Java");
        tareas.add("Hacer la tarea de Estadística");
        tareas.add("Leer un capítulo");

        System.out.println("Hay " + tareas.size() + " tareas:");
        for (int i = 0; i < tareas.size(); i++) {
            System.out.println((i + 1) + ". " + tareas.get(i));
        }

        // remove(1) quita la del índice 1 (la segunda) y la devuelve
        String terminada = tareas.remove(1);
        System.out.println("Terminé: " + terminada);

        System.out.println("Quedan: " + tareas);
        System.out.println("¿Sigue \"Leer un capítulo\"? " + tareas.contains("Leer un capítulo"));
    }
}
JAVA]],
  'salida' => "Hay 3 tareas:\n1. Estudiar Java\n2. Hacer la tarea de Estadística\n3. Leer un capítulo\nTerminé: Hacer la tarea de Estadística\nQuedan: [Estudiar Java, Leer un capítulo]\n¿Sigue \"Leer un capítulo\"? true",
  'como' => '<code>ArrayList&lt;String&gt;</code> indica que la lista guarda textos. Al quitar un elemento, los siguientes se recorren: «Leer un capítulo» pasa del índice 2 al 1.'];

$E[] = ['u' => 2, 'apr' => 'U2 · A12', 'tema' => '2.9', 'nivel' => 3, 'tit' => 'Proyecto: control de calificaciones del grupo',
  'plan' => '<p>Integra lo de la unidad en un programa con menú que se repite hasta elegir «Salir»:</p><ol><li><b>Agregar alumno</b>: pide nombre y calificación (de 0 a 10; si no es un número o está fuera de rango, avisa y no lo agrega).</li><li><b>Ver lista</b> con todos los alumnos.</li><li><b>Estadísticas</b>: promedio del grupo y alumno con la mejor calificación.</li><li><b>Salir</b>.</li></ol><p>Usa una clase <b>Estudiante</b> y un <b>ArrayList</b> de estudiantes.</p>',
  'pistas' => ['Lee los textos con <code>nextLine()</code> y conviértelos con <code>Double.parseDouble</code> dentro de un <code>try</code>: así un error de escritura no termina el programa.', 'El menú es un <code>do-while</code> con un <code>switch</code> adentro.'],
  'archivos' => [['Estudiante.java', <<<'JAVA'
public class Estudiante {

    private String nombre;
    private double calificacion;

    public Estudiante(String nombre, double calificacion) {
        this.nombre = nombre;
        this.calificacion = calificacion;
    }

    public String getNombre() {
        return nombre;
    }

    public double getCalificacion() {
        return calificacion;
    }
}
JAVA], ['ControlGrupo.java', <<<'JAVA'
import java.util.ArrayList;
import java.util.Scanner;

public class ControlGrupo {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        ArrayList<Estudiante> grupo = new ArrayList<>();
        String opcion;

        do {
            System.out.println();
            System.out.println("1) Agregar alumno  2) Ver lista  3) Estadísticas  4) Salir");
            System.out.print("Opción: ");
            opcion = entrada.nextLine();

            switch (opcion) {
                case "1":
                    System.out.print("Nombre: ");
                    String nombre = entrada.nextLine();
                    System.out.print("Calificación: ");
                    try {
                        double cal = Double.parseDouble(entrada.nextLine());
                        if (cal < 0 || cal > 10) {
                            System.out.println("La calificación debe estar entre 0 y 10");
                        } else {
                            grupo.add(new Estudiante(nombre, cal));
                            System.out.println("Agregado");
                        }
                    } catch (NumberFormatException e) {
                        System.out.println("Eso no es un número; no se agregó");
                    }
                    break;

                case "2":
                    if (grupo.isEmpty()) {
                        System.out.println("Todavía no hay alumnos");
                    }
                    for (Estudiante e : grupo) {
                        System.out.println(e.getNombre() + ": " + e.getCalificacion());
                    }
                    break;

                case "3":
                    if (grupo.isEmpty()) {
                        System.out.println("Todavía no hay alumnos");
                    } else {
                        double suma = 0;
                        Estudiante mejor = grupo.get(0);
                        for (Estudiante e : grupo) {
                            suma = suma + e.getCalificacion();
                            if (e.getCalificacion() > mejor.getCalificacion()) {
                                mejor = e;
                            }
                        }
                        System.out.println("Promedio del grupo: " + (suma / grupo.size()));
                        System.out.println("Mejor calificación: " + mejor.getNombre() + " (" + mejor.getCalificacion() + ")");
                    }
                    break;

                case "4":
                    System.out.println("¡Hasta luego!");
                    break;

                default:
                    System.out.println("Opción no válida");
            }
        } while (!opcion.equals("4"));

        entrada.close();
    }
}
JAVA]],
  'salida' => "1) Agregar alumno  2) Ver lista  3) Estadísticas  4) Salir\nOpción: 1\nNombre: Sofía\nCalificación: 9\nAgregado\n\n1) Agregar alumno  2) Ver lista  3) Estadísticas  4) Salir\nOpción: 1\nNombre: Diego\nCalificación: ocho\nEso no es un número; no se agregó\n\n1) Agregar alumno  2) Ver lista  3) Estadísticas  4) Salir\nOpción: 1\nNombre: Diego\nCalificación: 7\nAgregado\n\n1) Agregar alumno  2) Ver lista  3) Estadísticas  4) Salir\nOpción: 3\nPromedio del grupo: 8.0\nMejor calificación: Sofía (9.0)\n\n1) Agregar alumno  2) Ver lista  3) Estadísticas  4) Salir\nOpción: 4\n¡Hasta luego!",
  'como' => 'Se lee todo con <code>nextLine()</code> para no mezclarlo con <code>nextInt()</code>, que deja el salto de línea pendiente y provoca lecturas «vacías». Los textos se comparan con <code>equals</code>, no con <code>==</code>.'];

/* ======================= UNIDAD 3 · Herencia y polimorfismo ======================= */
$E[] = ['u' => 3, 'apr' => 'U3 · A1', 'tema' => '3.1', 'nivel' => 2, 'tit' => 'Herencia: Persona, Alumno y Profesor',
  'plan' => '<p>Crea la clase <b>Persona</b> (nombre y edad, método <code>presentarse()</code>) y dos clases que <b>heredan</b> de ella: <b>Alumno</b> (agrega número de cuenta y el método <code>estudiar()</code>) y <b>Profesor</b> (agrega materia y el método <code>darClase()</code>).</p>',
  'pistas' => ['<code>class Alumno extends Persona</code>: el alumno <b>es una</b> persona y hereda sus atributos y métodos.', 'El constructor del hijo llama al del padre con <code>super(nombre, edad)</code>.', 'Usa <code>protected</code> para que las clases hijas puedan usar los atributos del padre.'],
  'archivos' => [['Persona.java', <<<'JAVA'
public class Persona {

    protected String nombre;
    protected int edad;

    public Persona(String nombre, int edad) {
        this.nombre = nombre;
        this.edad = edad;
    }

    public void presentarse() {
        System.out.println("Hola, soy " + nombre + " y tengo " + edad + " años");
    }
}
JAVA], ['Alumno.java', <<<'JAVA'
public class Alumno extends Persona {

    private String numeroCuenta;

    public Alumno(String nombre, int edad, String numeroCuenta) {
        super(nombre, edad);   // primero se construye la parte de Persona
        this.numeroCuenta = numeroCuenta;
    }

    public void estudiar() {
        System.out.println(nombre + " (cuenta " + numeroCuenta + ") está estudiando");
    }
}
JAVA], ['Profesor.java', <<<'JAVA'
public class Profesor extends Persona {

    private String materia;

    public Profesor(String nombre, int edad, String materia) {
        super(nombre, edad);
        this.materia = materia;
    }

    public void darClase() {
        System.out.println(nombre + " da la clase de " + materia);
    }
}
JAVA], ['PruebaHerencia.java', <<<'JAVA'
public class PruebaHerencia {

    public static void main(String[] args) {
        Alumno alumno = new Alumno("Mariana", 17, "322001122");
        Profesor profesor = new Profesor("Jorge", 45, "Cibernética");

        alumno.presentarse();   // método heredado de Persona
        alumno.estudiar();      // método propio de Alumno

        profesor.presentarse(); // método heredado de Persona
        profesor.darClase();    // método propio de Profesor
    }
}
JAVA]],
  'salida' => "Hola, soy Mariana y tengo 17 años\nMariana (cuenta 322001122) está estudiando\nHola, soy Jorge y tengo 45 años\nJorge da la clase de Cibernética",
  'como' => '<code>presentarse()</code> se escribió una sola vez en Persona y lo usan las dos clases hijas: la herencia <b>reutiliza</b> código. En UML se dibuja con una flecha de punta triangular hacia Persona.'];

$E[] = ['u' => 3, 'apr' => 'U3 · A2', 'tema' => '3.2', 'nivel' => 2, 'tit' => 'Polimorfismo: cada animal hace su sonido',
  'plan' => '<p>Crea la clase <b>Animal</b> con el método <code>hacerSonido()</code> y tres clases hijas (<b>Perro</b>, <b>Gato</b> y <b>Vaca</b>) que lo <b>sobrescriben</b>. Guarda los tres animales en un arreglo de tipo <code>Animal</code> y, con un solo ciclo, pide a cada uno que haga su sonido.</p>',
  'pistas' => ['<code>@Override</code> indica que el método reemplaza al del padre.', 'Una variable de tipo Animal puede guardar un Perro, un Gato o una Vaca.'],
  'archivos' => [['Animal.java', <<<'JAVA'
public class Animal {

    protected String nombre;

    public Animal(String nombre) {
        this.nombre = nombre;
    }

    public void hacerSonido() {
        System.out.println(nombre + " hace un sonido");
    }
}
JAVA], ['Perro.java', <<<'JAVA'
public class Perro extends Animal {

    public Perro(String nombre) {
        super(nombre);
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " dice: ¡Guau!");
    }
}
JAVA], ['Gato.java', <<<'JAVA'
public class Gato extends Animal {

    public Gato(String nombre) {
        super(nombre);
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " dice: ¡Miau!");
    }
}
JAVA], ['Vaca.java', <<<'JAVA'
public class Vaca extends Animal {

    public Vaca(String nombre) {
        super(nombre);
    }

    @Override
    public void hacerSonido() {
        System.out.println(nombre + " dice: ¡Muu!");
    }
}
JAVA], ['Granja.java', <<<'JAVA'
public class Granja {

    public static void main(String[] args) {
        Animal[] animales = new Animal[3];
        animales[0] = new Perro("Firulais");
        animales[1] = new Gato("Michi");
        animales[2] = new Vaca("Lola");

        // La misma instrucción hace cosas distintas según el objeto
        for (Animal a : animales) {
            a.hacerSonido();
        }
    }
}
JAVA]],
  'salida' => "Firulais dice: ¡Guau!\nMichi dice: ¡Miau!\nLola dice: ¡Muu!",
  'como' => '<b>Polimorfismo</b> = «muchas formas»: la llamada <code>a.hacerSonido()</code> es la misma, pero Java ejecuta el método del objeto real (Perro, Gato o Vaca). Para agregar un animal nuevo no hay que tocar el ciclo.'];

$E[] = ['u' => 3, 'apr' => 'U3 · A3', 'tema' => '3.3 y 3.4', 'nivel' => 3, 'tit' => 'Clase abstracta Figura y sus áreas',
  'plan' => '<p>Crea la clase <b>abstracta</b> <code>Figura</code> con el método abstracto <code>calcularArea()</code> y tres figuras concretas: <b>Circulo</b> (radio 2), <b>Rectangulo</b> (3 × 4) y <b>Triangulo</b> (base 6, altura 5). Guárdalas en un arreglo, muestra el área de cada una redondeada a 2 decimales y el área total.</p>',
  'pistas' => ['Una clase abstracta no se puede instanciar (<code>new Figura()</code> da error); solo sirve de molde.', 'Cada hija <b>debe</b> escribir <code>calcularArea()</code>.', 'Para redondear a 2 decimales: <code>Math.round(x * 100) / 100.0</code>.'],
  'archivos' => [['Figura.java', <<<'JAVA'
public abstract class Figura {

    protected String nombre;

    public Figura(String nombre) {
        this.nombre = nombre;
    }

    // Método abstracto: sin cuerpo, cada figura dice cómo se calcula
    public abstract double calcularArea();

    public String getNombre() {
        return nombre;
    }
}
JAVA], ['Circulo.java', <<<'JAVA'
public class Circulo extends Figura {

    private double radio;

    public Circulo(double radio) {
        super("Círculo");
        this.radio = radio;
    }

    @Override
    public double calcularArea() {
        return Math.PI * radio * radio;
    }
}
JAVA], ['Rectangulo.java', <<<'JAVA'
public class Rectangulo extends Figura {

    private double base;
    private double altura;

    public Rectangulo(double base, double altura) {
        super("Rectángulo");
        this.base = base;
        this.altura = altura;
    }

    @Override
    public double calcularArea() {
        return base * altura;
    }
}
JAVA], ['Triangulo.java', <<<'JAVA'
public class Triangulo extends Figura {

    private double base;
    private double altura;

    public Triangulo(double base, double altura) {
        super("Triángulo");
        this.base = base;
        this.altura = altura;
    }

    @Override
    public double calcularArea() {
        return base * altura / 2;
    }
}
JAVA], ['PruebaFiguras.java', <<<'JAVA'
public class PruebaFiguras {

    public static double redondear(double x) {
        return Math.round(x * 100) / 100.0;
    }

    public static void main(String[] args) {
        Figura[] figuras = {
            new Circulo(2),
            new Rectangulo(3, 4),
            new Triangulo(6, 5)
        };

        double total = 0;
        for (Figura f : figuras) {
            double area = f.calcularArea();
            System.out.println(f.getNombre() + ": " + redondear(area));
            total = total + area;
        }
        System.out.println("Área total: " + redondear(total));
    }
}
JAVA]],
  'salida' => "Círculo: 12.57\nRectángulo: 12.0\nTriángulo: 15.0\nÁrea total: 39.57",
  'como' => 'Comprobación: π × 2² ≈ 12.566 → 12.57; 3 × 4 = 12; 6 × 5 / 2 = 15; total ≈ 39.566 → 39.57. La clase abstracta obliga a que toda figura nueva sepa calcular su área.'];

$E[] = ['u' => 3, 'apr' => 'U3 · A4', 'tema' => '3.5', 'nivel' => 2, 'tit' => 'Lógica y presentación: calculadora de IMC con ventanas',
  'plan' => '<p>Separa el programa en dos partes: la <b>lógica</b> (clase <code>Persona</code> que calcula el índice de masa corporal, IMC = peso / estatura², y lo clasifica) y la <b>presentación</b> (ventanas de diálogo con <code>JOptionPane</code> que piden los datos y muestran el resultado).</p><p class="small">Clasificación de la OMS para adultos: menos de 18.5 bajo peso; de 18.5 a menos de 25 normal; de 25 a menos de 30 sobrepeso; 30 o más obesidad.</p>',
  'ejemplo' => "Peso: 60   Estatura: 1.65\n→ «Tu IMC es 22.04: peso normal»",
  'pistas' => ['<code>JOptionPane.showInputDialog</code> devuelve el texto escrito; conviértelo con <code>Double.parseDouble</code>.', 'La clase Persona no debe saber nada de ventanas: así la misma lógica serviría para un programa de consola.'],
  'archivos' => [['Persona.java', <<<'JAVA'
// LÓGICA: no usa ventanas ni consola
public class Persona {

    private double peso;      // en kilogramos
    private double estatura;  // en metros

    public Persona(double peso, double estatura) {
        this.peso = peso;
        this.estatura = estatura;
    }

    public double calcularIMC() {
        return peso / (estatura * estatura);
    }

    public String clasificar() {
        double imc = calcularIMC();
        if (imc < 18.5) {
            return "bajo peso";
        } else if (imc < 25) {
            return "peso normal";
        } else if (imc < 30) {
            return "sobrepeso";
        } else {
            return "obesidad";
        }
    }
}
JAVA], ['VentanaIMC.java', <<<'JAVA'
import javax.swing.JOptionPane;

// PRESENTACIÓN: pide datos y muestra resultados
public class VentanaIMC {

    public static void main(String[] args) {
        try {
            String textoPeso = JOptionPane.showInputDialog("Peso en kg:");
            String textoEstatura = JOptionPane.showInputDialog("Estatura en metros (por ejemplo 1.65):");

            double peso = Double.parseDouble(textoPeso);
            double estatura = Double.parseDouble(textoEstatura);

            Persona persona = new Persona(peso, estatura);
            double imc = Math.round(persona.calcularIMC() * 100) / 100.0;

            JOptionPane.showMessageDialog(null, "Tu IMC es " + imc + ": " + persona.clasificar());
        } catch (NumberFormatException e) {
            JOptionPane.showMessageDialog(null, "Escribe números, por ejemplo 60 o 1.65");
        } catch (NullPointerException e) {
            JOptionPane.showMessageDialog(null, "Cancelaste la captura");
        }
    }
}
JAVA]],
  'salida' => "(ventana) Peso en kg: 60\n(ventana) Estatura en metros: 1.65\n(ventana) Tu IMC es 22.04: peso normal",
  'como' => 'Comprobación: 60 / 1.65² = 60 / 2.7225 ≈ 22.04. Si el usuario pulsa «Cancelar», <code>showInputDialog</code> devuelve <code>null</code> y <code>parseDouble(null)</code> lanza <code>NullPointerException</code>; por eso se atiende ese caso.'];

/* ======================= UNIDAD 4 · Interfaz gráfica de usuario ======================= */
$E[] = ['u' => 4, 'apr' => 'U4 · A2 y A3', 'tema' => '4.3 y 4.4', 'nivel' => 1, 'tit' => 'Primera ventana: JLabel, JTextField y JTextArea',
  'plan' => '<p>Crea una ventana (<b>JFrame</b>) con una etiqueta «Tu nombre:», un campo de texto y un área de texto. Cuando el usuario escriba su nombre y presione <b>Enter</b>, agrega al área el renglón «¡Hola, nombre!» y limpia el campo.</p>',
  'pistas' => ['Hereda de <code>JFrame</code>: tu ventana <b>es un</b> JFrame (herencia, como en la Unidad 3).', '<code>FlowLayout</code> acomoda los componentes uno tras otro.', 'Presionar Enter en un JTextField genera un <code>ActionEvent</code>.'],
  'archivos' => [['VentanaSaludo.java', <<<'JAVA'
import java.awt.FlowLayout;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JScrollPane;
import javax.swing.JTextArea;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

public class VentanaSaludo extends JFrame {

    private JLabel etiqueta;
    private JTextField campoNombre;
    private JTextArea areaSaludos;

    public VentanaSaludo() {
        super("Saludos");                      // título de la ventana
        setLayout(new FlowLayout());

        etiqueta = new JLabel("Tu nombre:");
        campoNombre = new JTextField(15);      // 15 columnas de ancho
        areaSaludos = new JTextArea(8, 25);    // 8 renglones, 25 columnas
        areaSaludos.setEditable(false);

        add(etiqueta);
        add(campoNombre);
        add(new JScrollPane(areaSaludos));     // barra de desplazamiento

        // Al presionar Enter en el campo
        campoNombre.addActionListener(e -> {
            String nombre = campoNombre.getText();
            areaSaludos.append("¡Hola, " + nombre + "!\n");
            campoNombre.setText("");
        });

        setSize(330, 230);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);           // centrada en la pantalla
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> {
            VentanaSaludo ventana = new VentanaSaludo();
            ventana.setVisible(true);
        });
    }
}
JAVA]],
  'salida' => "(ventana «Saludos»)\nTu nombre: [Ana] + Enter → el área muestra «¡Hola, Ana!»\nTu nombre: [Beto] + Enter → el área agrega «¡Hola, Beto!»",
  'como' => '<b>JLabel</b> presenta texto fijo, <b>JTextField</b> captura un renglón y <b>JTextArea</b> muestra varios renglones. <code>e -&gt; { … }</code> es una forma corta de escribir el código que responde al evento.'];

$E[] = ['u' => 4, 'apr' => 'U4 · A1 y A4', 'tema' => '4.5', 'nivel' => 2, 'tit' => 'Botones: convertidor de temperatura',
  'plan' => '<p>Haz una ventana con un campo de texto y dos botones, <b>°C → °F</b> y <b>°F → °C</b>, que muestren el resultado en una etiqueta. La conversión debe hacerla una clase de lógica aparte (<code>Convertidor</code>). Si el texto no es un número, muestra «Escribe un número».</p>',
  'ejemplo' => "Escribe 100 y pulsa «°C → °F» → Resultado: 212.0 °F\nEscribe 212 y pulsa «°F → °C» → Resultado: 100.0 °C",
  'pistas' => ['Fórmulas: F = C × 9 / 5 + 32 y C = (F − 32) × 5 / 9.', 'A cada <code>JButton</code> se le agrega su propio <code>ActionListener</code>.'],
  'archivos' => [['Convertidor.java', <<<'JAVA'
// LÓGICA
public class Convertidor {

    public static double celsiusAFahrenheit(double c) {
        return c * 9 / 5 + 32;
    }

    public static double fahrenheitACelsius(double f) {
        return (f - 32) * 5 / 9;
    }
}
JAVA], ['VentanaConvertidor.java', <<<'JAVA'
import java.awt.FlowLayout;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JTextField;
import javax.swing.SwingUtilities;

// PRESENTACIÓN
public class VentanaConvertidor extends JFrame {

    private JTextField campo;
    private JLabel resultado;

    public VentanaConvertidor() {
        super("Convertidor de temperatura");
        setLayout(new FlowLayout());

        campo = new JTextField(8);
        JButton botonAF = new JButton("°C → °F");
        JButton botonAC = new JButton("°F → °C");
        resultado = new JLabel("Resultado:");

        add(new JLabel("Temperatura:"));
        add(campo);
        add(botonAF);
        add(botonAC);
        add(resultado);

        botonAF.addActionListener(e -> {
            try {
                double c = Double.parseDouble(campo.getText());
                resultado.setText("Resultado: " + Convertidor.celsiusAFahrenheit(c) + " °F");
            } catch (NumberFormatException ex) {
                resultado.setText("Escribe un número");
            }
        });

        botonAC.addActionListener(e -> {
            try {
                double f = Double.parseDouble(campo.getText());
                resultado.setText("Resultado: " + Convertidor.fahrenheitACelsius(f) + " °C");
            } catch (NumberFormatException ex) {
                resultado.setText("Escribe un número");
            }
        });

        setSize(420, 120);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new VentanaConvertidor().setVisible(true));
    }
}
JAVA]],
  'salida' => "100 + «°C → °F» → Resultado: 212.0 °F\n212 + «°F → °C» → Resultado: 100.0 °C\nhola + cualquier botón → Escribe un número",
  'como' => 'La ventana (presentación) <b>colabora</b> con Convertidor (lógica): si mañana se hace la versión de celular o de consola, la clase Convertidor se reutiliza sin cambios.'];

$E[] = ['u' => 4, 'apr' => 'U4 · A5 y A6', 'tema' => '4.6', 'nivel' => 2, 'tit' => 'Pedido en la cafetería: JRadioButton y JCheckBox',
  'plan' => '<p>Arma una ventana para pedir en la cafetería. Con <b>JRadioButton</b> (solo uno a la vez) se elige el platillo: torta de jamón $35, torta de milanesa $45 o ensalada $40. Con <b>JCheckBox</b> (varios a la vez) se agregan extras: refresco $18, agua $12, papas $15. El botón «Calcular» muestra el total.</p>',
  'ejemplo' => "Torta de milanesa + refresco → Total: $63",
  'pistas' => ['Los radio buttons se agrupan en un <code>ButtonGroup</code> para que solo uno quede marcado.', '<code>isSelected()</code> dice si un botón está marcado.', '<code>GridLayout(0, 1)</code> acomoda los componentes en una columna.'],
  'archivos' => [['VentanaPedido.java', <<<'JAVA'
import java.awt.GridLayout;
import javax.swing.ButtonGroup;
import javax.swing.JButton;
import javax.swing.JCheckBox;
import javax.swing.JFrame;
import javax.swing.JLabel;
import javax.swing.JRadioButton;
import javax.swing.SwingUtilities;

public class VentanaPedido extends JFrame {

    private JRadioButton tortaJamon;
    private JRadioButton tortaMilanesa;
    private JRadioButton ensalada;
    private JCheckBox refresco;
    private JCheckBox agua;
    private JCheckBox papas;
    private JLabel total;

    public VentanaPedido() {
        super("Cafetería");
        setLayout(new GridLayout(0, 1));   // una columna

        tortaJamon = new JRadioButton("Torta de jamón ($35)", true);
        tortaMilanesa = new JRadioButton("Torta de milanesa ($45)");
        ensalada = new JRadioButton("Ensalada ($40)");

        // El grupo hace que solo un platillo quede elegido
        ButtonGroup platillos = new ButtonGroup();
        platillos.add(tortaJamon);
        platillos.add(tortaMilanesa);
        platillos.add(ensalada);

        refresco = new JCheckBox("Refresco (+$18)");
        agua = new JCheckBox("Agua (+$12)");
        papas = new JCheckBox("Papas (+$15)");

        JButton calcular = new JButton("Calcular");
        total = new JLabel("Total: $0");

        add(new JLabel("Platillo:"));
        add(tortaJamon);
        add(tortaMilanesa);
        add(ensalada);
        add(new JLabel("Extras:"));
        add(refresco);
        add(agua);
        add(papas);
        add(calcular);
        add(total);

        calcular.addActionListener(e -> total.setText("Total: $" + calcularTotal()));

        setSize(260, 360);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
    }

    private int calcularTotal() {
        int suma = 0;
        if (tortaJamon.isSelected()) {
            suma = suma + 35;
        } else if (tortaMilanesa.isSelected()) {
            suma = suma + 45;
        } else if (ensalada.isSelected()) {
            suma = suma + 40;
        }
        if (refresco.isSelected()) {
            suma = suma + 18;
        }
        if (agua.isSelected()) {
            suma = suma + 12;
        }
        if (papas.isSelected()) {
            suma = suma + 15;
        }
        return suma;
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new VentanaPedido().setVisible(true));
    }
}
JAVA]],
  'salida' => "Torta de milanesa + Refresco → Total: $63\nEnsalada + Agua + Papas → Total: $67\nTorta de jamón sin extras → Total: $35",
  'como' => '<b>JRadioButton</b> en un ButtonGroup = una sola opción; <b>JCheckBox</b> = cualquier combinación. Por eso los platillos se revisan con <code>else if</code> y los extras con <code>if</code> separados. Comprobación: 45 + 18 = 63; 40 + 12 + 15 = 67.'];

$E[] = ['u' => 4, 'apr' => 'U4 · A7', 'tema' => '4.7', 'nivel' => 3, 'tit' => 'Bloc de notas con menús',
  'plan' => '<p>Haz un pequeño bloc de notas: una ventana con un área de texto y una <b>barra de menús</b>:</p><ul><li><b>Archivo</b>: «Nuevo» (borra el texto) y «Salir» (cierra el programa);</li><li><b>Editar</b>: «Mayúsculas» (convierte todo el texto a mayúsculas) y «Contar palabras»;</li><li><b>Ayuda</b>: «Acerca de» (muestra un mensaje con el nombre del programa).</li></ul>',
  'pistas' => ['Jerarquía: <code>JMenuBar</code> contiene <code>JMenu</code>, y cada JMenu contiene <code>JMenuItem</code>.', 'La barra se coloca con <code>setJMenuBar(barra)</code>.', 'Para contar palabras: <code>texto.trim().split("\\\\s+")</code> separa por espacios.'],
  'archivos' => [['BlocDeNotas.java', <<<'JAVA'
import javax.swing.JFrame;
import javax.swing.JMenu;
import javax.swing.JMenuBar;
import javax.swing.JMenuItem;
import javax.swing.JOptionPane;
import javax.swing.JScrollPane;
import javax.swing.JTextArea;
import javax.swing.SwingUtilities;

public class BlocDeNotas extends JFrame {

    private JTextArea area;

    public BlocDeNotas() {
        super("Bloc de notas");
        area = new JTextArea();
        add(new JScrollPane(area));

        // 1. La barra de menús
        JMenuBar barra = new JMenuBar();

        // 2. Los menús
        JMenu menuArchivo = new JMenu("Archivo");
        JMenu menuEditar = new JMenu("Editar");
        JMenu menuAyuda = new JMenu("Ayuda");

        // 3. Las opciones de cada menú
        JMenuItem nuevo = new JMenuItem("Nuevo");
        JMenuItem salir = new JMenuItem("Salir");
        JMenuItem mayusculas = new JMenuItem("Mayúsculas");
        JMenuItem contar = new JMenuItem("Contar palabras");
        JMenuItem acercaDe = new JMenuItem("Acerca de");

        menuArchivo.add(nuevo);
        menuArchivo.addSeparator();
        menuArchivo.add(salir);
        menuEditar.add(mayusculas);
        menuEditar.add(contar);
        menuAyuda.add(acercaDe);

        barra.add(menuArchivo);
        barra.add(menuEditar);
        barra.add(menuAyuda);
        setJMenuBar(barra);

        // 4. Qué hace cada opción
        nuevo.addActionListener(e -> area.setText(""));

        salir.addActionListener(e -> System.exit(0));

        mayusculas.addActionListener(e -> area.setText(area.getText().toUpperCase()));

        contar.addActionListener(e -> {
            String texto = area.getText().trim();
            int palabras = 0;
            if (!texto.isEmpty()) {
                palabras = texto.split("\\s+").length;
            }
            JOptionPane.showMessageDialog(this, "Palabras: " + palabras);
        });

        acercaDe.addActionListener(e ->
            JOptionPane.showMessageDialog(this, "Bloc de notas\nCibernética y Computación II · CCH Oriente"));

        setSize(450, 300);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new BlocDeNotas().setVisible(true));
    }
}
JAVA]],
  'salida' => "Escribe «hola mundo java» → Editar › Contar palabras → «Palabras: 3»\nEditar › Mayúsculas → el texto queda «HOLA MUNDO JAVA»\nArchivo › Nuevo → el área queda vacía",
  'como' => 'Los menús siguen una jerarquía de contenedores (barra → menú → opción), igual que la jerarquía de clases de Swing que se estudia en 4.3. Cada <code>JMenuItem</code> funciona como un botón: responde con un <code>ActionListener</code>.'];


/* ======================= Práctica extra (31 a 40): del básico al intermedio, con el carro como hilo conductor ======================= */
$E[] = ['u' => 5, 'apr' => 'U1 · A2 y A5', 'tema' => '1.1 y 1.3', 'nivel' => 1, 'tit' => 'Mi primera clase: Carro',
  'plan' => '<p>Crea la clase <b>Carro</b> con los atributos <b>marca</b>, <b>modelo</b> (año) y <b>velocidad</b> (empieza en 0) y un método <code>mostrar()</code> que escriba sus datos. En otra clase con <code>main</code> crea un carro Nissan 2020 y muéstralo.</p>',
  'pistas' => ['Una clase es el molde; el objeto se crea con <code>new</code>.', 'El constructor se llama igual que la clase y no lleva tipo de retorno.'],
  'archivos' => [['Carro.java', <<<'JAVA'
public class Carro {

    // Atributos: lo que el carro "tiene"
    private String marca;
    private int modelo;
    private int velocidad;

    // Constructor: da valores iniciales al crear el objeto
    public Carro(String marca, int modelo) {
        this.marca = marca;
        this.modelo = modelo;
        this.velocidad = 0;
    }

    // Método: lo que el carro "hace"
    public void mostrar() {
        System.out.println("Marca: " + marca);
        System.out.println("Modelo: " + modelo);
        System.out.println("Velocidad: " + velocidad + " km/h");
    }
}
JAVA], ['PruebaCarro.java', <<<'JAVA'
public class PruebaCarro {

    public static void main(String[] args) {
        Carro miCarro = new Carro("Nissan", 2020);
        miCarro.mostrar();
    }
}
JAVA]],
  'salida' => "Marca: Nissan\nModelo: 2020\nVelocidad: 0 km/h",
  'como' => '<code>this.marca</code> es el atributo del objeto y <code>marca</code> (sin this) el parámetro del constructor. Los atributos son <b>privados</b> para que solo los métodos de la clase los cambien.'];

$E[] = ['u' => 5, 'apr' => 'U1 · A5 y A7', 'tema' => '1.3 y 1.5', 'nivel' => 1, 'tit' => 'Acelerar y frenar con límites',
  'plan' => '<p>Agrega a la clase <b>Carro</b> los métodos <code>acelerar(int cuanto)</code> y <code>frenar(int cuanto)</code>. La velocidad nunca debe pasar de 180 km/h ni bajar de 0. Prueba: acelera 50, acelera 150, frena 200.</p>',
  'pistas' => ['Dentro del método, revisa con <code>if</code> antes de cambiar el atributo.', 'Un método <code>getVelocidad()</code> permite leer el atributo privado desde fuera.'],
  'archivos' => [['Carro.java', <<<'JAVA'
public class Carro {

    private String marca;
    private int velocidad;
    private final int VELOCIDAD_MAXIMA = 180;

    public Carro(String marca) {
        this.marca = marca;
        this.velocidad = 0;
    }

    public void acelerar(int cuanto) {
        velocidad = velocidad + cuanto;
        if (velocidad > VELOCIDAD_MAXIMA) {
            velocidad = VELOCIDAD_MAXIMA;
        }
    }

    public void frenar(int cuanto) {
        velocidad = velocidad - cuanto;
        if (velocidad < 0) {
            velocidad = 0;
        }
    }

    public int getVelocidad() {
        return velocidad;
    }

    public String getMarca() {
        return marca;
    }
}
JAVA], ['PruebaVelocidad.java', <<<'JAVA'
public class PruebaVelocidad {

    public static void main(String[] args) {
        Carro carro = new Carro("Mazda");
        carro.acelerar(50);
        System.out.println("Después de acelerar 50: " + carro.getVelocidad() + " km/h");
        carro.acelerar(150);
        System.out.println("Después de acelerar 150: " + carro.getVelocidad() + " km/h");
        carro.frenar(200);
        System.out.println("Después de frenar 200: " + carro.getVelocidad() + " km/h");
    }
}
JAVA]],
  'salida' => "Después de acelerar 50: 50 km/h\nDespués de acelerar 150: 180 km/h\nDespués de frenar 200: 0 km/h",
  'como' => 'Así se protege el estado del objeto: nadie puede poner la velocidad en 250 o en −20, porque el único camino para cambiarla pasa por los métodos que la revisan (<b>encapsulamiento</b>).'];

$E[] = ['u' => 5, 'apr' => 'U1 · A7', 'tema' => '1.5', 'nivel' => 2, 'tit' => 'Contar cuántos carros se han creado (static)',
  'plan' => '<p>Agrega a <b>Carro</b> un atributo de clase <code>static int totalCarros</code> que aumente cada vez que se crea un carro, y un método de clase <code>getTotalCarros()</code>. Crea tres carros y muestra el total.</p>',
  'pistas' => ['Un atributo <code>static</code> es uno solo para toda la clase, no uno por objeto.', 'Un método <code>static</code> se llama con el nombre de la clase: <code>Carro.getTotalCarros()</code>.'],
  'archivos' => [['Carro.java', <<<'JAVA'
public class Carro {

    private static int totalCarros = 0;   // de la clase: lo comparten todos
    private String placa;                 // de instancia: uno por carro

    public Carro(String placa) {
        this.placa = placa;
        totalCarros = totalCarros + 1;
    }

    public static int getTotalCarros() {
        return totalCarros;
    }

    public String getPlaca() {
        return placa;
    }
}
JAVA], ['PruebaContador.java', <<<'JAVA'
public class PruebaContador {

    public static void main(String[] args) {
        System.out.println("Carros al inicio: " + Carro.getTotalCarros());
        Carro a = new Carro("ABC-123");
        Carro b = new Carro("XYZ-987");
        Carro c = new Carro("MEX-2026");
        System.out.println("Placas: " + a.getPlaca() + ", " + b.getPlaca() + ", " + c.getPlaca());
        System.out.println("Carros creados: " + Carro.getTotalCarros());
    }
}
JAVA]],
  'salida' => "Carros al inicio: 0\nPlacas: ABC-123, XYZ-987, MEX-2026\nCarros creados: 3",
  'como' => 'Cada objeto tiene su propia placa, pero <code>totalCarros</code> es uno solo. Por eso, aunque se crean tres objetos, el contador acumula: 0, 1, 2, 3.'];

$E[] = ['u' => 5, 'apr' => 'U2 · A1', 'tema' => '2.1', 'nivel' => 1, 'tit' => '¿Hay multa? (if, else if, else)',
  'plan' => '<p>Pide la velocidad de un carro en una vía de 80 km/h. Muestra «Sin multa» si va a 80 o menos, «Advertencia» si va a más de 80 y hasta 100, y «Multa» si va a más de 100.</p>',
  'ejemplo' => "Velocidad (km/h): 95\nAdvertencia: vas 15 km/h arriba del límite",
  'pistas' => ['Revisa las condiciones de la más estricta a la más general.', 'Con <code>else if</code> solo se ejecuta la primera condición verdadera.'],
  'archivos' => [['Multa.java', <<<'JAVA'
import java.util.Scanner;

public class Multa {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        final int LIMITE = 80;

        System.out.print("Velocidad (km/h): ");
        int velocidad = entrada.nextInt();

        if (velocidad <= LIMITE) {
            System.out.println("Sin multa");
        } else if (velocidad <= 100) {
            System.out.println("Advertencia: vas " + (velocidad - LIMITE) + " km/h arriba del límite");
        } else {
            System.out.println("Multa: vas " + (velocidad - LIMITE) + " km/h arriba del límite");
        }
        entrada.close();
    }
}
JAVA]],
  'salida' => "Velocidad (km/h): 95\nAdvertencia: vas 15 km/h arriba del límite",
  'como' => 'Si la velocidad es 95, la primera condición (95 ≤ 80) es falsa y la segunda (95 ≤ 100) es verdadera: se muestra la advertencia y ya no se revisa el <code>else</code>.'];

$E[] = ['u' => 5, 'apr' => 'U2 · A3', 'tema' => '2.3', 'nivel' => 1, 'tit' => 'Cuenta regresiva del semáforo (for)',
  'plan' => '<p>Un semáforo peatonal cuenta de 10 a 1 antes de cambiar a rojo. Muestra la cuenta en un renglón y al final «¡Alto!».</p>',
  'pistas' => ['El contador puede ir hacia atrás: <code>for (int i = 10; i >= 1; i--)</code>.', '<code>print</code> deja todo en el mismo renglón.'],
  'archivos' => [['Semaforo.java', <<<'JAVA'
public class Semaforo {

    public static void main(String[] args) {
        for (int segundos = 10; segundos >= 1; segundos--) {
            System.out.print(segundos + " ");
        }
        System.out.println();
        System.out.println("¡Alto!");
    }
}
JAVA]],
  'salida' => "10 9 8 7 6 5 4 3 2 1 \n¡Alto!",
  'como' => 'El <code>for</code> tiene tres partes: inicio (10), condición (mientras sea ≥ 1) y cambio (restar 1). Se repite 10 veces.'];

$E[] = ['u' => 5, 'apr' => 'U2 · A4 y A5', 'tema' => '2.4', 'nivel' => 2, 'tit' => 'Velocidades registradas en un arreglo',
  'plan' => '<p>Un radar registró estas velocidades: 72, 95, 64, 110, 88, 79. Guárdalas en un arreglo y muestra el promedio, la velocidad máxima y cuántos carros pasaron de 80 km/h.</p>',
  'pistas' => ['Recorre el arreglo con un <code>for</code> de 0 a <code>length - 1</code>.', 'Para la máxima, empieza suponiendo que la primera es la mayor.'],
  'archivos' => [['Radar.java', <<<'JAVA'
public class Radar {

    public static void main(String[] args) {
        int[] velocidades = {72, 95, 64, 110, 88, 79};
        int suma = 0;
        int maxima = velocidades[0];
        int excedidos = 0;

        for (int i = 0; i < velocidades.length; i++) {
            suma = suma + velocidades[i];
            if (velocidades[i] > maxima) {
                maxima = velocidades[i];
            }
            if (velocidades[i] > 80) {
                excedidos = excedidos + 1;
            }
        }

        double promedio = (double) suma / velocidades.length;
        System.out.println("Promedio: " + promedio + " km/h");
        System.out.println("Máxima: " + maxima + " km/h");
        System.out.println("Pasaron de 80 km/h: " + excedidos);
    }
}
JAVA]],
  'salida' => "Promedio: 84.66666666666667 km/h\nMáxima: 110 km/h\nPasaron de 80 km/h: 3",
  'como' => '<code>(double) suma</code> convierte la suma a decimal antes de dividir; sin él, 508 / 6 daría 84 (división entera). Comprobación: 508 / 6 ≈ 84.67.'];

$E[] = ['u' => 5, 'apr' => 'U2 · A2', 'tema' => '2.2', 'nivel' => 2, 'tit' => 'Pedir el kilometraje hasta que sea un número',
  'plan' => '<p>Pide el kilometraje de un carro. Si el usuario escribe letras, muestra «Escribe solo números» y vuelve a preguntar; si escribe un número negativo, también vuelve a preguntar. Al final muestra el kilometraje válido.</p>',
  'ejemplo' => "Kilometraje: mucho\nEscribe solo números\nKilometraje: -5\nNo puede ser negativo\nKilometraje: 45000\nKilometraje registrado: 45000 km",
  'pistas' => ['<code>Integer.parseInt(texto)</code> lanza <code>NumberFormatException</code> si el texto no es un número.', 'Repite con un <code>while</code> mientras no tengas un dato válido.'],
  'archivos' => [['Kilometraje.java', <<<'JAVA'
import java.util.Scanner;

public class Kilometraje {

    public static void main(String[] args) {
        Scanner entrada = new Scanner(System.in);
        int km = -1;
        boolean valido = false;

        while (!valido) {
            System.out.print("Kilometraje: ");
            String texto = entrada.nextLine();
            try {
                km = Integer.parseInt(texto);
                if (km < 0) {
                    System.out.println("No puede ser negativo");
                } else {
                    valido = true;
                }
            } catch (NumberFormatException e) {
                System.out.println("Escribe solo números");
            }
        }
        System.out.println("Kilometraje registrado: " + km + " km");
        entrada.close();
    }
}
JAVA]],
  'salida' => "Kilometraje: mucho\nEscribe solo números\nKilometraje: -5\nNo puede ser negativo\nKilometraje: 45000\nKilometraje registrado: 45000 km",
  'como' => 'El <code>try</code> intenta convertir el texto; si falla, el programa no se detiene: salta al <code>catch</code>, avisa y el <code>while</code> vuelve a preguntar.'];

$E[] = ['u' => 5, 'apr' => 'U3 · A1', 'tema' => '3.1', 'nivel' => 1, 'tit' => 'Herencia: Vehiculo, Carro y Moto',
  'plan' => '<p>Crea la clase <b>Vehiculo</b> (marca y número de ruedas, método <code>describir()</code>) y las clases hijas <b>Carro</b> y <b>Moto</b>, que usan <code>super</code> para dar las ruedas (4 y 2). Crea un carro y una moto y descríbelos.</p>',
  'pistas' => ['<code>class Carro extends Vehiculo</code> hereda atributos y métodos.', 'El constructor de la hija llama al del padre con <code>super(...)</code>.'],
  'archivos' => [['Vehiculo.java', <<<'JAVA'
public class Vehiculo {

    protected String marca;
    protected int ruedas;

    public Vehiculo(String marca, int ruedas) {
        this.marca = marca;
        this.ruedas = ruedas;
    }

    public void describir() {
        System.out.println(marca + " con " + ruedas + " ruedas");
    }
}
JAVA], ['Carro.java', <<<'JAVA'
public class Carro extends Vehiculo {

    public Carro(String marca) {
        super(marca, 4);
    }
}
JAVA], ['Moto.java', <<<'JAVA'
public class Moto extends Vehiculo {

    public Moto(String marca) {
        super(marca, 2);
    }
}
JAVA], ['PruebaVehiculos.java', <<<'JAVA'
public class PruebaVehiculos {

    public static void main(String[] args) {
        Carro carro = new Carro("Toyota");
        Moto moto = new Moto("Italika");
        carro.describir();
        moto.describir();
    }
}
JAVA]],
  'salida' => "Toyota con 4 ruedas\nItalika con 2 ruedas",
  'como' => 'Carro y Moto no escriben <code>describir()</code>: lo heredan de Vehiculo. Solo cambian el número de ruedas que mandan con <code>super</code>.'];

$E[] = ['u' => 5, 'apr' => 'U3 · A2 y A3', 'tema' => '3.2 y 3.3', 'nivel' => 3, 'tit' => 'Polimorfismo: la tenencia de cada vehículo',
  'plan' => '<p>Haz <b>Vehiculo</b> una clase <b>abstracta</b> con el método abstracto <code>double tenencia()</code>. El carro paga 3 % de su valor y la moto 1.5 %. Guarda en un arreglo de <b>Vehiculo</b> un carro de $250 000 y una moto de $40 000, y muestra la tenencia de cada uno y el total.</p>',
  'pistas' => ['Una clase abstracta no se puede instanciar; sus hijas deben escribir los métodos abstractos.', 'Un arreglo <code>Vehiculo[]</code> puede guardar carros y motos.'],
  'archivos' => [['Vehiculo.java', <<<'JAVA'
public abstract class Vehiculo {

    protected String nombre;
    protected double valor;

    public Vehiculo(String nombre, double valor) {
        this.nombre = nombre;
        this.valor = valor;
    }

    public abstract double tenencia();

    public String getNombre() {
        return nombre;
    }
}
JAVA], ['Carro.java', <<<'JAVA'
public class Carro extends Vehiculo {

    public Carro(String nombre, double valor) {
        super(nombre, valor);
    }

    @Override
    public double tenencia() {
        return valor * 0.03;
    }
}
JAVA], ['Moto.java', <<<'JAVA'
public class Moto extends Vehiculo {

    public Moto(String nombre, double valor) {
        super(nombre, valor);
    }

    @Override
    public double tenencia() {
        return valor * 0.015;
    }
}
JAVA], ['PruebaTenencia.java', <<<'JAVA'
public class PruebaTenencia {

    public static void main(String[] args) {
        Vehiculo[] flotilla = new Vehiculo[2];
        flotilla[0] = new Carro("Carro", 250000);
        flotilla[1] = new Moto("Moto", 40000);

        double total = 0;
        for (int i = 0; i < flotilla.length; i++) {
            double pago = flotilla[i].tenencia();
            System.out.println(flotilla[i].getNombre() + ": $" + pago);
            total = total + pago;
        }
        System.out.println("Total: $" + total);
    }
}
JAVA]],
  'salida' => "Carro: \$7500.0\nMoto: \$600.0\nTotal: \$8100.0",
  'como' => 'La misma instrucción <code>flotilla[i].tenencia()</code> hace cosas distintas según el objeto: eso es <b>polimorfismo</b>. Comprobación: 250 000 × 0.03 = 7 500 y 40 000 × 0.015 = 600. (Para valores con decimales, Java puede mostrar dígitos de redondeo de <code>double</code>.)'];

$E[] = ['u' => 5, 'apr' => 'U4 · A3 y A4', 'tema' => '4.4 y 4.5', 'nivel' => 2, 'tit' => 'Tablero del carro: botones acelerar y frenar',
  'plan' => '<p>Haz una ventana con una etiqueta que muestre «Velocidad: 0 km/h» y dos botones, <b>Acelerar</b> y <b>Frenar</b>, que cambien la velocidad de 10 en 10 sin pasar de 180 ni bajar de 0. Usa la clase <b>Carro</b> del ejercicio 32 para la lógica.</p>',
  'pistas' => ['La ventana hereda de <code>JFrame</code>; los componentes se agregan a un panel.', 'Cada botón necesita un <code>ActionListener</code> que llame al método del carro y actualice la etiqueta.'],
  'archivos' => [['VentanaCarro.java', <<<'JAVA'
import java.awt.FlowLayout;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import javax.swing.JButton;
import javax.swing.JFrame;
import javax.swing.JLabel;

public class VentanaCarro extends JFrame implements ActionListener {

    private Carro carro = new Carro("Mazda");      // la lógica (ejercicio 32)
    private JLabel etiqueta = new JLabel("Velocidad: 0 km/h");
    private JButton acelerar = new JButton("Acelerar");
    private JButton frenar = new JButton("Frenar");

    public VentanaCarro() {
        super("Tablero del carro");
        setLayout(new FlowLayout());
        add(etiqueta);
        add(acelerar);
        add(frenar);
        acelerar.addActionListener(this);
        frenar.addActionListener(this);
        setSize(320, 110);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
    }

    @Override
    public void actionPerformed(ActionEvent evento) {
        if (evento.getSource() == acelerar) {
            carro.acelerar(10);
        } else {
            carro.frenar(10);
        }
        etiqueta.setText("Velocidad: " + carro.getVelocidad() + " km/h");
    }

    public static void main(String[] args) {
        new VentanaCarro().setVisible(true);
    }
}
JAVA]],
  'salida' => "Al abrir: «Velocidad: 0 km/h»\nAcelerar × 3 → «Velocidad: 30 km/h»\nFrenar × 5 → «Velocidad: 0 km/h» (no baja de 0)",
  'como' => 'La ventana solo <b>presenta</b>; los límites de velocidad están en la clase Carro (la <b>lógica</b>). Si mañana cambian a consola o a otra ventana, Carro no se toca.'];

/* ======================= Página ======================= */
$UN = [
  1 => ['Unidad 1 · Fundamentos de programación orientada a objetos con Java', '#0d6efd', 'De «Hola mundo» a clases, objetos, UML, colaboración y métodos static'],
  2 => ['Unidad 2 · Estructuras de control y estructuras de datos', '#198754', 'if, switch, try-catch, for, while, do-while, arreglos, for-each, matrices y ArrayList'],
  3 => ['Unidad 3 · Herencia y polimorfismo', '#6f42c1', 'extends, super, sobrescritura, clases abstractas y lógica separada de la presentación'],
  4 => ['Unidad 4 · Interfaz gráfica de usuario (Swing)', '#d63384', 'JFrame, JLabel, JTextField, JTextArea, JButton, JCheckBox, JRadioButton y menús'],
  5 => ['Práctica extra · El carro, del básico al intermedio', '#fd7e14', 'Diez ejercicios más de las cuatro unidades con un mismo ejemplo: la clase Carro'],
];
$NIV = [1 => ['Básico', 'bas'], 2 => ['Intermedio', 'int'], 3 => ['Reto', 'ret']];

function tarjeta($n, $e) {
  global $NIV;
  $id = sprintf('ej-%02d', $n);
  $pist = !empty($e['pistas']) ? '<div class="ej-java__pistas"><h4><i class="bi bi-lightbulb" aria-hidden="true"></i> Pistas</h4><ul>' . implode('', array_map(function ($p) { return "<li>$p</li>"; }, $e['pistas'])) . '</ul></div>' : '';
  $ejem = !empty($e['ejemplo']) ? '<div class="ej-java__ejemplo"><h4><i class="bi bi-terminal" aria-hidden="true"></i> Ejemplo de ejecución</h4><pre>' . h($e['ejemplo']) . '</pre></div>' : '';
  $cods = '';
  foreach ($e['archivos'] as $k => $a) {
    $cods .= '<figure class="code-card code-card--oscuro" id="' . $id . '-c' . ($k + 1) . '" data-lang="java"><figcaption class="code-card__cab"><span class="code-card__clave"><i class="bi bi-filetype-java" aria-hidden="true"></i></span><span class="code-card__tit">' . h($a[0]) . '</span></figcaption><pre class="code-card__pre" tabindex="0"><code>' . h(rtrim(str_replace("\r\n", "\n", $a[1]))) . '</code></pre></figure>';
  }
  $sal = '<div class="code-card__salida ej-java__salida"><span>Salida esperada</span><pre>' . h(rtrim($e['salida'])) . '</pre></div>';
  $varios = count($e['archivos']) > 1 ? '<p class="small mb-2"><i class="bi bi-files" aria-hidden="true"></i> Esta solución tiene <b>' . count($e['archivos']) . ' archivos</b>; guarda cada clase en su propio archivo con el mismo nombre y compílalos juntos: <code>javac *.java</code>.</p>' : '';
  return '<article class="ej-java" id="' . $id . '" data-u="' . $e['u'] . '" data-niv="' . $e['nivel'] . '">'
    . '<header class="ej-java__cab"><span class="ej-java__n" aria-hidden="true">' . $n . '</span><div class="ej-java__tit"><h3>' . h($e['tit']) . '</h3><div class="ej-java__tags"><span class="ej-tag ej-tag--' . $NIV[$e['nivel']][1] . '">' . $NIV[$e['nivel']][0] . '</span><span class="ej-tag">Aprendizaje ' . h($e['apr']) . '</span><span class="ej-tag">Temática ' . h($e['tema']) . '</span></div></div>'
    . '<label class="ej-java__hecho"><input type="checkbox" data-hecho="' . $id . '"> Lo resolví</label></header>'
    . '<div class="ej-java__plan"><h4><i class="bi bi-clipboard-check" aria-hidden="true"></i> Planteamiento del problema</h4>' . $e['plan'] . '</div>' . $ejem . $pist
    . '<details class="ej-java__sol"><summary><i class="bi bi-eye" aria-hidden="true"></i> Ver la solución <small>(intenta resolverlo antes)</small></summary><div class="ej-java__solbody">' . $varios . $cods . $sal . '<div class="ej-java__como"><h4><i class="bi bi-info-circle" aria-hidden="true"></i> Cómo funciona</h4><p>' . $e['como'] . '</p></div></div></details>'
    . '</article>';
}

$secs = ''; $n = 0; $porU = [];
foreach ($E as $e) $porU[$e['u']][] = $e;
foreach ($UN as $u => $info) {
  $cards = '';
  foreach ($porU[$u] as $e) { $n++; $cards .= tarjeta($n, $e); }
  $desde = $n - count($porU[$u]) + 1;
  $secs .= '<section class="leccion revela" id="u' . $u . '" data-nav="U' . $u . ' (' . $desde . '–' . $n . ')" style="--c:' . $info[1] . '" aria-labelledby="u' . $u . '-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">' . $u . '</span><div><h2 class="leccion__tit" id="u' . $u . '-t">' . h($info[0]) . '</h2><small>Ejercicios ' . $desde . ' a ' . $n . ' · ' . h($info[2]) . '</small></div></div><div class="leccion__body">' . $cards . '</div></section>' . "\n";
}
if ($n !== 40) { fwrite(STDERR, "Se esperaban 40 ejercicios y hay $n\n"); exit(1); }

$indice = '<ol class="ej-indice">';
$k = 0; foreach ($UN as $u => $info) foreach ($porU[$u] as $e) { $k++; $indice .= '<li><a href="#' . sprintf('ej-%02d', $k) . '"><span class="ej-indice__n" style="--c:' . $info[1] . '">' . $k . '</span> ' . h($e['tit']) . '</a></li>'; }
$indice .= '</ol>';

$intro = <<<HTML
<section class="leccion revela" id="x0" data-nav="Cómo empezar" style="--c:#0f172a" aria-labelledby="x0-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">0</span><div><h2 class="leccion__tit" id="x0-t">Cómo usar estos ejercicios</h2><small>40 ejercicios para practicar Java desde cero, del más sencillo al más completo</small></div></div><div class="leccion__body">
<div class="tarjetas tarjetas--3">
<article class="tarjeta tarjeta--def"><h3>1. Lee el planteamiento</h3><p class="mb-0">Cada ejercicio dice qué problema resolver, un ejemplo de lo que debe mostrar el programa y algunas pistas. Escribe tu propio código antes de mirar la solución.</p></article>
<article class="tarjeta tarjeta--def"><h3>2. Escribe y ejecuta</h3><p class="mb-0">Puedes usar NetBeans, IntelliJ, VS Code o la terminal: guarda el archivo con el <b>mismo nombre que la clase</b> (<code>HolaMundo.java</code>), compílalo con <code>javac HolaMundo.java</code> y ejecútalo con <code>java HolaMundo</code>. Usa una <b>carpeta por ejercicio</b>: varios ejercicios tienen clases con el mismo nombre (por ejemplo, Persona).</p></article>
<article class="tarjeta tarjeta--ctx"><h3>3. Compara con la solución</h3><p class="mb-0">La solución está plegada: ábrela con «Ver la solución». Tu programa puede ser distinto y estar bien si da la misma salida. Marca «Lo resolví» para llevar tu avance (se guarda en este navegador).</p></article>
</div>
<div class="ej-progreso" aria-live="polite"><div class="ej-progreso__barra"><span id="ej-barra"></span></div><span id="ej-cuenta">0 de 40 resueltos</span><button type="button" class="btn-lab btn-lab--sec" id="ej-abrir"><i class="bi bi-arrows-expand" aria-hidden="true"></i> Abrir todas las soluciones</button></div>
<details class="ej-lista"><summary>Ver la lista de los 40 ejercicios</summary>$indice</details>
</div></section>
HTML;

$fuentes = [
  'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM. <a href="https://dgire.unam.mx/images/planes/cch25/CIBERNETICA_COMPUTACION_I_II.pdf" target="_blank" rel="noopener"><i>Programa de Estudio. Cibernética y Computación I–II</i></a>, julio de 2024 (Cibernética y Computación II, unidades 1 a 4 y sus aprendizajes).',
  'Oracle. <a href="https://docs.oracle.com/javase/tutorial/" target="_blank" rel="noopener"><i>The Java Tutorials</i></a> (Getting Started, Learning the Java Language y Creating a GUI with Swing).',
  'Oracle. <a href="https://docs.oracle.com/en/java/javase/21/docs/api/" target="_blank" rel="noopener"><i>Java SE 21 API Specification</i></a> (Scanner, ArrayList, Math, JFrame, JOptionPane, JMenuBar).',
  'Deitel, P. y Deitel, H. (2016). <i>Cómo programar en Java</i> (10.ª ed.). Pearson.',
  'Organización Mundial de la Salud. <a href="https://www.who.int/europe/news-room/fact-sheets/item/a-healthy-lifestyle---who-recommendations" target="_blank" rel="noopener">Clasificación del índice de masa corporal en adultos</a> (ejercicio 26).',
];
$fhtml = '<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t"><h3 class="seccion-titulo" id="fuentes-t">Fuentes</h3><ol class="fuentes">' . implode('', array_map(function ($x) { return "<li>$x</li>"; }, $fuentes)) . '</ol></section>';

$page = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>A.2 Ejercicios: Java desde cero · Cibernética y Computación II · NEQUIZ</title>
  <meta name="description" content="Cibernética y Computación II · Anexo A.2: Ejercicios: Java desde cero (complementario). Material de apoyo del sitio Programas de Estudio 2024 del CCH-UNAM, Plantel Oriente." data-g27>
  <link rel="icon" href="../../assets/icono.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../../assets/icono-512.png">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
  <link href="../../css/anexo-ejercicios.css" rel="stylesheet">
</head>
<body data-base="../../" data-codigo="CIB2-AX02">
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad">Anexo complementario · Cibernética y Computación II</h1>
        <p class="tema-hero__tema">A.2 Ejercicios: Java desde cero</p>
        <p class="tema-hero__sub">System.out.println("¡Hola, mundo!");</p>
        <div class="tema-hero__acciones"><span class="tema-hero__horas">40 ejercicios · 4 unidades y práctica extra · planteamiento y solución paso a paso</span></div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina anexo-ejercicios">
      <article class="tarjeta tarjeta--ctx my-3"><h2 class="h5">¿Por qué este anexo?</h2><p class="mb-0">Para practicar Java <b>desde cero</b>, sin experiencia previa. Los ejercicios van en el orden del programa de Cibernética y Computación II: cada uno indica el aprendizaje y la temática que practica, así que también sirven para repasar antes de un examen. Las soluciones están escritas completas y comentadas, sin atajos.</p></article>
$intro
$secs
$fhtml
    </div>
  </main>
  <div id="site-footer"></div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="../../js/config.js"></script>
  <script src="../../js/model/data.js"></script>
  <script src="../../js/views/header.js"></script>
  <script src="../../js/views/footer.js"></script>
  <script src="../../js/views/util.js"></script>
  <script src="../../js/views/asignatura-view.js"></script>
  <script src="../../js/views/tema-view.js"></script>
  <script src="../../js/controllers/app.js"></script>
  <script src="../../js/labs/motor-mat.js"></script>
  <script src="../../js/labs/motor-cib.js"></script>
  <script src="../../js/labs/cib2-anexo-ejercicios.js"></script>
</body>
</html>

HTML;
file_put_contents("$R/materias/cib2/anexo-02-ejercicios.html", $page);
echo "ok: $n ejercicios\n";
