<?php
/* Cibernética y Computación II · Unidad 4. Interfaz gráfica de usuario (4.1 a 4.7).
   Única unidad con javax.swing (README). Las ventanas se muestran con una simulación HTML (CIB.ventana). */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00'; $C6 = '#AD1457';
$T = 'https://docs.oracle.com/javase/tutorial/';
$tut = function ($ruta, $tit) use ($T) { return 'Oracle. ' . enlace($T . $ruta, "«{$tit}»") . ', <i>The Java Tutorials</i>.'; };
$api = function ($pkg, $cls) { return 'Oracle. ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/' . $pkg . '/' . str_replace('.', '/', $cls) . '.html', '«' . substr(strrchr('.' . $cls, '.'), 1) . '»') . ', <i>Java SE 21 API</i>.'; };
$fShn = 'Shneiderman, B. <i>et al.</i> (2016). <i>Designing the User Interface: Strategies for Effective Human-Computer Interaction</i> (6.ª ed.). Pearson.';
$fUmlSeq = 'Object Management Group (2017). <i>UML 2.5.1</i>, cap. 17 «Interactions» (diagramas de secuencia).';
$vista = function ($id, $aria) { return '<div class="vista-jf" id="' . $id . '" role="group" aria-label="' . h($aria) . '"></div>'; };

/* ---------- 4.1 ---------- */
$jConsola = <<<'J'
import java.util.Scanner;

public class ConversorConsola {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Grados Celsius: ");
        double c = sc.nextDouble();
        System.out.println(Conversor.aFahrenheit(c) + " °F");
    }
}
J;
$jVentConv = <<<'J'
import javax.swing.*;

public class VentanaConversor extends JFrame {
    private JTextField campo = new JTextField(6);
    private JLabel resultado = new JLabel("—");

    public VentanaConversor() {
        super("Conversor");
        JPanel panel = new JPanel();
        JButton boton = new JButton("Convertir");
        panel.add(new JLabel("°C:"));
        panel.add(campo);
        panel.add(boton);
        panel.add(resultado);
        boton.addActionListener(e -> {
            double c = Double.parseDouble(campo.getText());
            resultado.setText(Conversor.aFahrenheit(c) + " °F");
        });
        add(panel);
        setSize(360, 120);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new VentanaConversor().setVisible(true));
    }
}
J;

/* ---------- 4.2 ---------- */
$jConvTipos = <<<'J'
public class Conversiones {
    public static void main(String[] args) {
        String texto = "42";                       // lo que devuelve getText()
        int n = Integer.parseInt(texto);           // String → int
        double d = Double.parseDouble("3.5");      // String → double
        String s1 = String.valueOf(n + 1);         // int → String
        String s2 = Integer.toString(7) + d;       // int → String, luego concatena
        boolean b = Boolean.parseBoolean("true");  // String → boolean
        System.out.println(n + 1);
        System.out.println(s1 + 1);
        System.out.println(s2);
        System.out.println(!b);
        try {
            int x = Integer.parseInt("4.5");
        } catch (NumberFormatException e) {
            System.out.println("Error: " + e.getMessage());
        }
    }
}
J;

/* ---------- 4.3 ---------- */
$jAnc = <<<'J'
import javax.swing.JCheckBox;

public class Ancestros {
    public static void main(String[] args) {
        Class<?> c = JCheckBox.class;
        while (c != null) {
            System.out.println(c.getName());
            c = c.getSuperclass();
        }
    }
}
J;

/* ---------- 4.4 ---------- */
$jForm = <<<'J'
import javax.swing.*;

public class FormularioDatos extends JFrame {
    public FormularioDatos() {
        super("Datos del alumno");
        JPanel panel = new JPanel(null);          // sin administrador: coordenadas
        JLabel etNombre = new JLabel("Nombre:");
        JTextField txtNombre = new JTextField();
        JLabel etNotas = new JLabel("Comentarios:");
        JTextArea areaNotas = new JTextArea("Escribe aquí...");
        etNombre.setBounds(20, 20, 100, 25);
        txtNombre.setBounds(130, 20, 220, 25);
        etNotas.setBounds(20, 60, 100, 25);
        areaNotas.setBounds(130, 60, 220, 100);
        areaNotas.setLineWrap(true);
        panel.add(etNombre);
        panel.add(txtNombre);
        panel.add(etNotas);
        panel.add(areaNotas);
        setContentPane(panel);
        setSize(400, 230);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new FormularioDatos().setVisible(true));
    }
}
J;

/* ---------- 4.5 ---------- */
$jColor = <<<'J'
import java.awt.Color;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;
import javax.swing.*;

public class CambiaColor extends JFrame implements ActionListener {
    private JPanel panel = new JPanel();
    private JButton rojo = new JButton("Rojo");
    private JButton azul = new JButton("Azul");
    private JLabel clics = new JLabel("Clics: 0");
    private int n = 0;

    public CambiaColor() {
        super("Eventos");
        rojo.addActionListener(this);
        azul.addActionListener(this);
        panel.add(rojo);
        panel.add(azul);
        panel.add(clics);
        add(panel);
        setSize(320, 140);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        n++;
        clics.setText("Clics: " + n);
        if (e.getSource() == rojo) {
            panel.setBackground(Color.RED);
        } else {
            panel.setBackground(Color.BLUE);
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new CambiaColor().setVisible(true));
    }
}
J;
$jFormas = <<<'J'
// 1) La propia ventana es el escuchador (implements ActionListener)
rojo.addActionListener(this);

// 2) Clase anónima
rojo.addActionListener(new ActionListener() {
    @Override
    public void actionPerformed(ActionEvent e) {
        panel.setBackground(Color.RED);
    }
});

// 3) Expresión lambda (ActionListener tiene un solo método)
rojo.addActionListener(e -> panel.setBackground(Color.RED));
J;

/* ---------- 4.6 ---------- */
$jTalleres = <<<'J'
import javax.swing.*;

public class Talleres extends JFrame {
    private JCheckBox robotica = new JCheckBox("Robótica");
    private JCheckBox ajedrez = new JCheckBox("Ajedrez");
    private JCheckBox musica = new JCheckBox("Música");
    private JRadioButton matutino = new JRadioButton("Matutino", true);
    private JRadioButton vespertino = new JRadioButton("Vespertino");
    private JLabel resumen = new JLabel("Elige tus talleres");

    public Talleres() {
        super("Inscripción a talleres");
        ButtonGroup turno = new ButtonGroup();     // solo uno seleccionado a la vez
        turno.add(matutino);
        turno.add(vespertino);
        JButton confirmar = new JButton("Confirmar");
        confirmar.addActionListener(e -> {
            String t = "";
            if (robotica.isSelected()) t += "Robótica ";
            if (ajedrez.isSelected()) t += "Ajedrez ";
            if (musica.isSelected()) t += "Música ";
            String elegido = matutino.isSelected() ? "matutino" : "vespertino";
            resumen.setText(t.isEmpty() ? "Sin talleres" : t + "(" + elegido + ")");
        });
        vespertino.addChangeListener(e ->
            System.out.println("ChangeEvent en Vespertino; seleccionado: " + vespertino.isSelected()));
        JPanel p = new JPanel();
        p.add(robotica);
        p.add(ajedrez);
        p.add(musica);
        p.add(matutino);
        p.add(vespertino);
        p.add(confirmar);
        p.add(resumen);
        add(p);
        setSize(420, 160);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new Talleres().setVisible(true));
    }
}
J;

/* ---------- 4.7 ---------- */
$jNotas = <<<'J'
import javax.swing.*;

public class Notas extends JFrame {
    private JTextArea area = new JTextArea();

    public Notas() {
        super("Notas");
        JMenuBar barra = new JMenuBar();
        JMenu archivo = new JMenu("Archivo");
        JMenu edicion = new JMenu("Edición");
        JMenuItem nuevo = new JMenuItem("Nuevo");
        JMenuItem salir = new JMenuItem("Salir");
        JMenuItem mayus = new JMenuItem("Mayúsculas");
        JMenuItem contar = new JMenuItem("Contar palabras");

        nuevo.addActionListener(e -> area.setText(""));
        salir.addActionListener(e -> dispose());
        mayus.addActionListener(e -> area.setText(area.getText().toUpperCase()));
        contar.addActionListener(e -> {
            String t = area.getText().trim();
            int n = t.isEmpty() ? 0 : t.split("\\s+").length;
            setTitle("Notas · " + n + " palabras");
        });

        archivo.add(nuevo);
        archivo.addSeparator();
        archivo.add(salir);
        edicion.add(mayus);
        edicion.add(contar);
        barra.add(archivo);
        barra.add(edicion);
        setJMenuBar(barra);
        add(new JScrollPane(area));
        setSize(400, 260);
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(() -> new Notas().setVisible(true));
    }
}
J;

$lista = function ($pre) { return '<div id="' . $pre . '-lista"></div><button type="button" class="btn-lab" id="' . $pre . '-rev">Revisar</button><p class="lab-msg" id="' . $pre . '-msg" role="alert"></p>'; };

return [

/* ===================== 4.1 ===================== */
'CIB2-U4-T01' => [
  'sub' => 'Consola ⇄ formulario', 'sub_aria' => 'Interfaz de consola frente a formulario',
  'cuerpo' => function () use ($C1, $tut, $fShn, $fUmlSeq, $jConsola, $jVentConv, $vista, $lista) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Interfaz de usuario', '<p>Parte del programa con la que la persona usuaria se comunica: cómo se le presentan los datos y cómo introduce los suyos. Corresponde a la capa de <b>presentación</b>; los cálculos quedan en las clases de la <b>lógica</b>.</p>', $fShn),
        tarjeta('def', 'Interfaz de consola', '<p>Texto en una terminal. El <b>programa dirige</b> la conversación en un orden fijo: escribe una pregunta (<code>System.out</code>), espera y lee la respuesta (<code>Scanner</code>), calcula y escribe el resultado.</p>', $tut('essential/io/cl.html', 'I/O from the Command Line')),
        tarjeta('def', 'Interfaz de formulario (GUI)', '<p>Ventana con componentes gráficos (etiquetas, campos, botones). La <b>persona usuaria decide</b> el orden: escribe en cualquier campo y el programa reacciona a <b>eventos</b> (un clic en un botón). Se dice que el programa está <b>dirigido por eventos</b>.</p>', $tut('uiswing/learn/index.html', 'Learning Swing with the NetBeans IDE') . ' ' . $tut('uiswing/events/intro.html', 'Introduction to Event Listeners')),
      ], 3) . tarjetas([
        tarjeta('def', 'Diagrama de secuencia', '<p>Diagrama UML de interacción: los <b>participantes</b> van arriba con su <b>línea de vida</b> (vertical, punteada) y los <b>mensajes</b> son flechas horizontales numeradas en orden temporal, de arriba abajo. Los <b>retornos</b> se dibujan punteados.</p>', $fUmlSeq),
        tarjeta('def', 'Tres participantes', '<p><b>Usuario</b> (actor) ⇄ <b>programa principal</b> o ventana (presentación) ⇄ <b>clases de la lógica</b> (modelo). Las lecturas y escrituras ocurren entre el usuario y el programa principal; los cálculos, entre el programa principal y la lógica.</p>', $fUmlSeq),
      ], 2) .
      '<p>La misma lógica, <code>Conversor.aFahrenheit</code> (página 1.5), con dos presentaciones:</p>' .
      codigo(4, 'ConversorConsola.java', $jConsola, "Grados Celsius: 25\n77.0 °F") .
      codigo(4, 'VentanaConversor.java (formulario Swing)', $jVentConv) .
      '<p class="mx-nota">Ventana simulada (escribe y pulsa el botón). El registro muestra los eventos y mensajes en el orden en que ocurren.</p>' . $vista('vc-win', 'Simulación de la ventana Conversor') . '<pre class="eventos" id="vc-log" aria-live="polite"></pre>' .
      ejemplo('ej-dos', 'Ejemplo interactivo: dos diagramas de secuencia', 'Elige el tipo de interfaz y la temperatura. Los pasos recorren cada mensaje; compara cuántos mensajes y quién toma la iniciativa en cada caso. Tus datos se guardan en este navegador.',
        [campo('t', 'Interfaz', [['con', 'Consola'], ['gui', 'Formulario (Swing)']], 'select'), campo('c', '°C', '25', 'number', ['step' => 'any', 'ancho' => '7ch'])],
        '<figure class="mx-figura seq-fig">' . svg('Diagrama de secuencia de la interfaz elegida', '0 0 640 360', 'mx-fig', ' id="seq-dos"') . '</figure>', '', '',
        [['Consola, 25 °C', ['t' => 'con', 'c' => '25']], ['Formulario, 25 °C', ['t' => 'gui', 'c' => '25']], ['Formulario, −40 °C', ['t' => 'gui', 'c' => '-40']]], 'Dibujar') .
      explora('gx-lab', 'Laboratorio: figuras de Graphics en Swing', '<p>En un formulario Swing se dibuja dentro de un <code>JPanel</code> sobrescribiendo <code>paintComponent(Graphics g)</code>. Elige una figura y mueve los deslizadores: el panel de 400 × 260 píxeles y el código se actualizan en tiempo real. Pasa el cursor o enfoca un argumento para ver su guía en el dibujo. El origen (0, 0) es la esquina superior izquierda y <b>y crece hacia abajo</b>.</p><p class="mx-nota">Firmas tomadas de ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/java/awt/Graphics.html', 'java.awt.Graphics (Java SE 21)') . ' y ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/JComponent.html', 'JComponent.paintComponent') . '.</p>') .
      actividad('act-int', '<p>¿Entre quiénes ocurre cada instrucción?</p>' . $lista('int'));
    return leccion('a1', 'Interfaces', $C1, '1', $a, 1, null, 'Consola · formularios · diagramas de secuencia') .
      ejercicios() . fuentes([F('prog'), $fShn, $fUmlSeq, $tut('uiswing/events/intro.html', 'Introduction to Event Listeners'), $tut('uiswing/concurrency/initial.html', 'Initial Threads'), F('swing')]);
  },
],

/* ===================== 4.2 ===================== */
'CIB2-U4-T02' => [
  'sub' => 'Coordenadas · cadenas · conversiones', 'sub_aria' => 'Coordenadas, cadenas y conversiones',
  'cuerpo' => function () use ($C2, $tut, $api, $jConvTipos, $lista) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Consola: escribir y leer', '<p>Cada dato pedido en consola requiere <b>dos acciones</b>: escribir la pregunta en <code>System.out</code> y leer la respuesta con un objeto <code>Scanner</code> asociado a <code>System.in</code> (declararlo, instanciarlo y llamar a <code>nextInt()</code>, <code>nextDouble()</code>, <code>nextLine()</code>…).</p>', $api('java.base', 'java.util.Scanner')),
        tarjeta('def', 'Formulario: componentes', '<p>Los datos están en componentes que el usuario llena cuando quiere. Un campo de texto entrega una <b>cadena</b> (<code>getText()</code>); una casilla o un botón de opción entregan un <b>booleano</b> (<code>isSelected()</code>). Para calcular, la cadena se <b>convierte</b> al tipo necesario.</p>', $tut('uiswing/components/componentlist.html', 'A Visual Guide to Swing Components')),
        tarjeta('def', 'Sistema de coordenadas', '<p>En pantalla el origen (0, 0) está en la esquina <b>superior izquierda</b> del contenedor; <b>x</b> crece hacia la derecha y <b>y</b> hacia <b>abajo</b>, en píxeles. <code>setBounds(x, y, ancho, alto)</code> coloca un componente cuando el contenedor no usa administrador de diseño.</p>', $tut('uiswing/layout/none.html', 'Doing Without a Layout Manager (Absolute Positioning)')),
      ], 3) .
      st('Mecanismos de interacción') .
      tabla(['', 'Consola', 'Formulario'], [
        ['Quién decide el orden', 'El programa (secuencial)', 'La persona usuaria (eventos)'],
        ['Entrada', '<code>sc.nextInt()</code>, <code>sc.nextLine()</code>', '<code>campo.getText()</code>, <code>casilla.isSelected()</code>'],
        ['Salida', '<code>System.out.println(…)</code>', '<code>etiqueta.setText(…)</code>, <code>area.append(…)</code>'],
        ['Tipo que se obtiene', 'El que pide el método (int, double…)', '<code>String</code> o <code>boolean</code>: hay que convertir'],
        ['Ubicación', 'Renglón tras renglón', 'Coordenadas (x, y) o administrador de diseño'],
        ['Relación con la lógica', 'Lectura → <i>setter</i> o parámetro', '<code>getText()</code> → <i>setter</i>; <i>getter</i> → <code>setText()</code>'],
      ]) .
      st('Conversiones entre cadenas y tipos primitivos') . tarjetas([
        tarjeta('def', 'De cadena a número', '<p><code>Integer.parseInt(s)</code>, <code>Double.parseDouble(s)</code>, <code>Boolean.parseBoolean(s)</code>. Si la cadena no tiene el formato correcto, los dos primeros lanzan <code>NumberFormatException</code>.</p>', $tut('java/data/converting.html', 'Converting Between Numbers and Strings')),
        tarjeta('def', 'De número a cadena', '<p><code>String.valueOf(x)</code>, <code>Integer.toString(n)</code>, <code>Double.toString(d)</code> o concatenar con una cadena: <code>"" + x</code>.</p>', $tut('java/data/converting.html', 'Converting Between Numbers and Strings')),
      ], 2) .
      codigo(4, 'Conversiones.java', $jConvTipos, "43\n431\n73.5\nfalse\nError: For input string: \"4.5\"") .
      ejemplo('ej-coord', 'Ejemplo interactivo: setBounds en el sistema de coordenadas', 'Escribe la posición y el tamaño de un botón dentro de un panel de 400 × 260 píxeles. Los pasos ubican el origen, avanzan en x hacia la derecha y en y hacia abajo. Tus datos se guardan en este navegador.',
        [campo('x', 'x', '120', 'number', ['ancho' => '6ch']), campo('y', 'y', '80', 'number', ['ancho' => '6ch']), campo('w', 'ancho', '140', 'number', ['ancho' => '6ch']), campo('h', 'alto', '40', 'number', ['ancho' => '6ch'])],
        '<figure class="mx-figura">' . svg('Panel de 400 por 260 píxeles con el componente ubicado', '0 0 480 330', 'mx-fig', ' id="coord-svg"') . '</figure>', '', '',
        [['Centro', ['x' => '130', 'y' => '110', 'w' => '140', 'h' => '40']], ['Esquina', ['x' => '0', 'y' => '0', 'w' => '100', 'h' => '30']], ['Se sale', ['x' => '320', 'y' => '230', 'w' => '120', 'h' => '50']]], 'Ubicar') .
      actividad('act-clic', '<p>Haz clic (o toca) dentro del panel: se muestran las coordenadas que entregaría <code>e.getX()</code> y <code>e.getY()</code> de un <code>MouseEvent</code>.</p><figure class="mx-figura">' . svg('Panel en el que se registran clics', '0 0 400 260', 'mx-fig clic-svg', ' id="clic-svg" tabindex="0"') . '</figure><p class="mx-resumen" id="clic-out" aria-live="polite">Aún no hay clics.</p>') .
      actividad('act-conv', '<p>Prueba una conversión como lo haría el programa con lo que devuelve <code>getText()</code>.</p><form class="lab-form" id="conv-form" novalidate>' . campo('s', 'Texto del campo', '42', 'text', ['fid' => 'conv-s', 'ancho' => '12ch']) . campo('m', 'Conversión', [['int', 'Integer.parseInt'], ['double', 'Double.parseDouble'], ['bool', 'Boolean.parseBoolean']], 'select', ['fid' => 'conv-m']) . '<button type="submit" class="btn-lab">Convertir</button></form><pre class="traza-consola" id="conv-out" aria-live="polite"></pre>') .
      actividad('act-comp', '<p>¿Qué tipo de dato entrega cada componente o método?</p>' . $lista('tipo'));
    return leccion('a2', 'Interacción', $C2, '1', $a, 1, null, 'Scanner · componentes · coordenadas · conversiones') .
      ejercicios() . fuentes([F('prog'), $api('java.base', 'java.util.Scanner'), $tut('java/data/converting.html', 'Converting Between Numbers and Strings'), $tut('uiswing/layout/none.html', 'Doing Without a Layout Manager (Absolute Positioning)'), $tut('uiswing/components/componentlist.html', 'A Visual Guide to Swing Components'), $api('java.desktop', 'java.awt.event.MouseEvent')]);
  },
],

/* ===================== 4.3 ===================== */
'CIB2-U4-T03' => [
  'sub' => 'Object → Component → … → JButton', 'sub_aria' => 'Jerarquía desde Object hasta los componentes Swing',
  'cuerpo' => function () use ($C3, $tut, $api, $jAnc, $lista) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'AWT y Swing', '<p><b>AWT</b> (<code>java.awt</code>) es la biblioteca gráfica original de Java; <b>Swing</b> (<code>javax.swing</code>) se construye sobre ella: sus componentes heredan de clases de AWT y se nombran con <b>J</b> (<code>JButton</code>, <code>JLabel</code>…).</p>', $tut('uiswing/start/about.html', 'About the JFC and Swing')),
        tarjeta('def', 'Component y Container', '<p><code>Component</code> es todo lo que se dibuja y recibe eventos (tamaño, posición, color, visibilidad). <code>Container</code> es un componente que <b>contiene</b> a otros (<code>add</code>, <code>setLayout</code>).</p>', $api('java.desktop', 'java.awt.Container')),
        tarjeta('def', 'JComponent', '<p>Superclase de casi todos los componentes Swing (excepto las ventanas de nivel superior como <code>JFrame</code>). Agrega bordes, <i>tooltips</i>, doble búfer, etc.</p>', $tut('uiswing/components/jcomponent.html', 'The JComponent Class')),
        tarjeta('def', 'AbstractButton', '<p>Comportamiento común de todo lo que se «presiona»: botones, casillas, botones de opción y elementos de menú. Ahí viven <code>setText</code>, <code>addActionListener</code> e <code>isSelected</code>.</p>', $api('java.desktop', 'javax.swing.AbstractButton')),
      ], 2) .
      st('Diagrama de la jerarquía') .
      '<figure class="mx-figura">' . svg('Jerarquía de clases de AWT y Swing', '0 0 1100 560', 'mx-fig', ' id="uml-swing"') . '<figcaption class="mx-nota">Clases de <code>java.lang</code> y <code>java.awt</code> arriba; las de <code>javax.swing</code> empiezan con J (más <code>AbstractButton</code>). Se omiten clases intermedias no usadas en el curso.</figcaption></figure>' .
      codigo(4, 'Ancestros.java (recorre la jerarquía con getSuperclass)', $jAnc, "javax.swing.JCheckBox\njavax.swing.JToggleButton\njavax.swing.AbstractButton\njavax.swing.JComponent\njava.awt.Container\njava.awt.Component\njava.lang.Object") .
      ejemplo('ej-swh', 'Ejemplo interactivo: qué hereda cada componente', 'Elige una clase. Los pasos suben por la jerarquía y muestran algunos métodos que aporta cada nivel (todos disponibles en la clase elegida). Tus datos se guardan en este navegador.',
        [campo('c', 'Clase', [['JButton', 'JButton'], ['JCheckBox', 'JCheckBox'], ['JRadioButton', 'JRadioButton'], ['JTextField', 'JTextField'], ['JTextArea', 'JTextArea'], ['JLabel', 'JLabel'], ['JPanel', 'JPanel'], ['JFrame', 'JFrame'], ['JMenu', 'JMenu'], ['JMenuItem', 'JMenuItem'], ['JMenuBar', 'JMenuBar']], 'select')],
        '<div class="cadena" aria-live="polite"></div>', '', '', [['JButton', ['c' => 'JButton']], ['JFrame', ['c' => 'JFrame']], ['JMenu', ['c' => 'JMenu']], ['JTextArea', ['c' => 'JTextArea']]], 'Recorrer') .
      actividad('act-inst', '<p>¿Qué valor tiene cada expresión <code>instanceof</code>?</p>' . $lista('inst'));
    return leccion('a3', 'Jerarquía', $C3, '2', $a, 2, null, 'AWT · Swing · Component · Container · JComponent · AbstractButton') .
      ejercicios() . fuentes([F('prog'), $tut('uiswing/start/about.html', 'About the JFC and Swing'), $tut('uiswing/components/jcomponent.html', 'The JComponent Class'), $api('java.desktop', 'java.awt.Component'), $api('java.desktop', 'java.awt.Container'), $api('java.desktop', 'javax.swing.AbstractButton'), $api('java.desktop', 'javax.swing.JFrame'), F('uml')]);
  },
],

/* ===================== 4.4 ===================== */
'CIB2-U4-T04' => [
  'sub' => 'JFrame · JPanel · JLabel · JTextField · JTextArea', 'sub_aria' => 'Contenedores y componentes de texto',
  'cuerpo' => function () use ($C4, $tut, $api, $jForm, $vista) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'JFrame', '<p>Ventana principal (contenedor de nivel superior) con barra de título y bordes. Se configura con <code>setSize</code>, <code>setTitle</code>, <code>setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE)</code> y se muestra con <code>setVisible(true)</code>. Su panel de contenido usa <code>BorderLayout</code> por omisión.</p>', $tut('uiswing/components/frame.html', 'How to Make Frames (Main Windows)')),
        tarjeta('def', 'JPanel', '<p>Subcontenedor ligero que agrupa componentes. Usa <code>FlowLayout</code> por omisión (en fila, uno tras otro); con <code>new JPanel(null)</code> no hay administrador de diseño y se usan coordenadas con <code>setBounds</code>.</p>', $tut('uiswing/components/panel.html', 'How to Use Panels')),
        tarjeta('def', 'Layout (administrador de diseño)', '<p>Objeto que decide posición y tamaño de los componentes de un contenedor y los reacomoda si la ventana cambia de tamaño. El posicionamiento absoluto es más sencillo de entender, pero no se adapta.</p>', $tut('uiswing/layout/using.html', 'Using Layout Managers')),
      ], 3) . tarjetas([
        tarjeta('def', 'JLabel', '<p>Muestra texto o una imagen <b>estáticos</b> (el usuario no lo edita). El programa lo cambia con <code>setText</code>.</p>', $tut('uiswing/components/label.html', 'How to Use Labels')),
        tarjeta('def', 'JTextField', '<p>Campo de <b>una línea</b> editable. <code>getText()</code> devuelve lo escrito como <code>String</code>; <code>setText</code> lo reemplaza.</p>', $tut('uiswing/components/textfield.html', 'How to Use Text Fields')),
        tarjeta('def', 'JTextArea', '<p>Texto <b>multirrenglón</b> editable. Además de <code>getText</code>/<code>setText</code>, <code>append</code> agrega al final y <code>setLineWrap(true)</code> parte los renglones largos. Suele colocarse dentro de un <code>JScrollPane</code>.</p>', $tut('uiswing/components/textarea.html', 'How to Use Text Areas')),
      ], 3) .
      /* Card animada (pedida por Pedro Nequiz, 2026-12-22): JFrame en tres capas tipo emparedado; al terminar, componentes con popover y clic de muestra */
      '<article class="card jf-card my-4" id="jf-capas" aria-labelledby="jf-capas-t"><div class="card-header jf-card__cab"><h3 class="h6 mb-0" id="jf-capas-t"><i class="bi bi-layers" aria-hidden="true"></i> ¿Cómo se arma una ventana? JFrame en tres capas</h3>' .
      '<button type="button" class="btn-lab btn-lab--sec jf-repetir"><i class="bi bi-arrow-repeat" aria-hidden="true"></i> Repetir</button></div>' .
      '<div class="card-body"><div class="jf-escena" aria-hidden="true">' .
        '<div class="jf-capa jf-capa--frame"><span class="jf-et"><b>1</b> JFrame · la ventana</span><div class="jf-barra"><span>Mi ventana</span><i></i><i></i><i></i></div><div class="jf-hueco"></div></div>' .
        '<div class="jf-capa jf-capa--panel"><span class="jf-et"><b>2</b> Content pane · JPanel</span></div>' .
        '<div class="jf-capa jf-capa--comp"><span class="jf-et"><b>3</b> Componentes</span></div>' .
      '</div>' .
      '<div class="jf-comps" hidden><span class="jf-jl">Lenguaje:</span>' .
        '<button type="button" class="jf-jc" data-bs-toggle="popover" data-bs-placement="top" data-bs-title="JComboBox" data-bs-content="Lista desplegable: muestra una opción y al tocarla se abren las demás. Se lee con getSelectedItem().">Java ▾</button>' .
        '<button type="button" class="jf-jb" data-bs-toggle="popover" data-bs-placement="top" data-bs-title="JButton" data-bs-content="Botón: al presionarlo genera un ActionEvent que atiende un ActionListener.">Aceptar</button>' .
        '<button type="button" class="jf-lab" data-bs-toggle="popover" data-bs-placement="bottom" data-bs-title="JLabel" data-bs-content="Etiqueta: muestra texto que el usuario no edita; el programa lo cambia con setText.">JLabel: Hola</button></div>' .
      '<p class="jf-estado mx-nota" aria-live="polite">Las tres capas aparecen separadas y se van uniendo como un emparedado.</p>' .
      '<ol class="jf-leyenda"><li><span class="cbadge jf-b1">JFrame</span> la ventana de nivel superior: título, bordes y botones de cerrar. <code>JFrame v = new JFrame("Mi ventana");</code></li>' .
        '<li><span class="cbadge jf-b2">Content pane</span> el contenedor que trae la ventana (un <code>JPanel</code>); ahí se colocan los componentes. <code>Container c = v.getContentPane();</code></li>' .
        '<li><span class="cbadge jf-b3">Componentes</span> lo que el usuario ve y usa: <code>JButton</code>, <code>JComboBox</code>, <code>JLabel</code>… <code>c.add(new JButton("Aceptar"));</code></li></ol>' .
      '<p class="mx-nota mb-0">Cuando termine la animación, toca cada componente: verás qué es y su efecto de pulsado (aquí no ejecutan ninguna acción).</p></div></article>' .
      codigo(4, 'FormularioDatos.java', $jForm) .
      '<p class="mx-nota">Así se vería la ventana (simulada; puedes escribir en los campos). <code>setSize(400, 230)</code> incluye la barra de título y los bordes, por eso el área útil es un poco menor.</p>' . $vista('fd-win', 'Simulación de la ventana Datos del alumno') .
      ejemplo('ej-form', 'Ejemplo interactivo: diseña tu formulario', 'Escribe un componente por renglón: <code>Tipo x y ancho alto texto</code> con Tipo = JLabel, JTextField o JTextArea. Se genera el código y la ventana simulada de 400 × 260; los pasos agregan los componentes uno por uno. Tus datos se guardan en este navegador.',
        ['<label class="mx-ancho" style="--w:100%">Componentes<textarea name="spec" rows="6" spellcheck="false" class="form-control font-monospace"></textarea></label>'],
        '<div class="form-gen"><pre class="mini-pre" id="form-code"></pre><div id="form-win"></div></div>', '', '',
        [['Datos del alumno', ['spec' => "JLabel 20 20 100 25 Nombre:\nJTextField 130 20 220 25\nJLabel 20 60 100 25 Comentarios:\nJTextArea 130 60 220 100 Escribe aquí..."]], ['Encuesta', ['spec' => "JLabel 20 15 360 25 ¿Qué te gustó del curso?\nJTextArea 20 45 360 120\nJLabel 20 180 80 25 Grupo:\nJTextField 100 180 80 25 401"]], ['Fuera del panel', ['spec' => "JLabel 300 20 200 25 Muy a la derecha\nJTextField 20 240 100 40"]]], 'Generar') .
      explora('cp-lab', 'Laboratorio: paneles y componentes de texto', '<p>Elige un componente y ajusta sus argumentos: el contenedor gris de 400 × 260 píxeles (sin layout) y el código se actualizan en tiempo real. Pasa el cursor o enfoca un argumento para ver dónde actúa.</p><p class="mx-nota">Métodos verificados en la API de Java SE 21: ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/JLabel.html', 'JLabel') . ', ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/JTextField.html', 'JTextField') . ', ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/JTextArea.html', 'JTextArea') . ', ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/java.desktop/javax/swing/BorderFactory.html', 'BorderFactory') . '.</p>') .
      actividad('act-ta', '<p>Practica los métodos de texto sobre un <code>JTextArea</code> simulado.</p><form class="lab-form" id="ta-form" novalidate>' . campo('t', 'Texto', 'Hola', 'text', ['fid' => 'ta-t', 'ancho' => '14ch']) . '<button type="button" class="btn-lab" data-ta="set">area.setText(texto)</button><button type="button" class="btn-lab" data-ta="append">area.append(texto)</button><button type="button" class="btn-lab btn-lab--sec" data-ta="nl">area.append("\n")</button><button type="button" class="btn-lab btn-lab--sec" data-ta="get">area.getText()</button></form><textarea class="jtext" id="ta-area" rows="4" aria-label="JTextArea simulado"></textarea><pre class="eventos" id="ta-log" aria-live="polite"></pre>');
    return leccion('a4', 'Formularios', $C4, '3', $a, 3, null, 'Coordenadas · JFrame · JPanel · JLabel · JTextField · JTextArea') .
      ejercicios() . fuentes([F('prog'), $tut('uiswing/components/frame.html', 'How to Make Frames (Main Windows)'), $tut('uiswing/components/panel.html', 'How to Use Panels'), $tut('uiswing/layout/using.html', 'Using Layout Managers'), $tut('uiswing/components/label.html', 'How to Use Labels'), $tut('uiswing/components/textfield.html', 'How to Use Text Fields'), $tut('uiswing/components/textarea.html', 'How to Use Text Areas'), $tut('uiswing/layout/none.html', 'Doing Without a Layout Manager (Absolute Positioning)')]);
  },
],

/* ===================== 4.5 ===================== */
'CIB2-U4-T05' => [
  'sub' => 'Clic → ActionEvent → actionPerformed', 'sub_aria' => 'Del clic al método actionPerformed',
  'cuerpo' => function () use ($C5, $tut, $api, $jColor, $jFormas, $vista) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'Evento', '<p>Objeto que describe algo que ocurrió en la interfaz (un clic, una tecla, un cambio de selección). Lo crea la <b>fuente</b> del evento (por ejemplo, el <code>JButton</code>). Un clic en un botón produce un <code>ActionEvent</code>.</p>', $tut('uiswing/events/intro.html', 'Introduction to Event Listeners')),
        tarjeta('def', 'Escuchador (listener)', '<p>Objeto que implementa una interfaz de escucha y se <b>registra</b> en la fuente: <code>boton.addActionListener(escuchador)</code>. Cuando ocurre el evento, la fuente llama a su método <code>actionPerformed(ActionEvent e)</code>.</p>', $tut('uiswing/events/actionlistener.html', 'How to Write an Action Listener')),
        tarjeta('def', 'JButton', '<p>Botón que la persona usuaria presiona para pedir una acción. <code>e.getSource()</code> indica qué botón lo generó y <code>e.getActionCommand()</code> devuelve su texto, útil cuando un escuchador atiende varios botones.</p>', $tut('uiswing/components/button.html', 'How to Use Buttons, Check Boxes, and Radio Buttons')),
      ], 3) .
      tarjeta('alerta', 'El hilo de eventos', '<p>Los eventos se atienden en el <b>hilo de despacho de eventos</b> (EDT). Por eso la ventana se crea con <code>SwingUtilities.invokeLater(…)</code> y el código de <code>actionPerformed</code> debe ser breve: mientras se ejecuta, la ventana no responde.</p>', $tut('uiswing/concurrency/initial.html', 'Initial Threads')) .
      codigo(4, 'CambiaColor.java (sugerencia del programa: cambiar el fondo del JPanel)', $jColor) .
      $vista('cc-win', 'Simulación de la ventana Eventos') . '<pre class="eventos" id="cc-log" aria-live="polite"></pre>' .
      traza('ej-evt', 'Ejemplo interactivo: el recorrido de cada clic', 'Escribe una secuencia de clics (<b>R</b> = Rojo, <b>A</b> = Azul). La prueba de escritorio sigue cada clic desde el botón hasta <code>actionPerformed</code> y muestra el estado de la ventana.',
        [campo('s', 'Clics', 'R A R', 'text', ['ancho' => '14ch'])], codigo(4, 'CambiaColor.java (prueba de escritorio)', $jColor), [['R A R', ['s' => 'R A R']], ['A A', ['s' => 'A A']], ['R R R A', ['s' => 'R R R A']]], 'Simular clics') .
      st('Tres formas de escribir el escuchador') .
      codigo(4, 'Formas de registrar un ActionListener', $jFormas) .
      explora('ev-lab', 'Laboratorio: eventos en tiempo real', '<p>Cada acción sobre la ventana genera eventos. Pasa el cursor, haz clic, escribe en el campo, cambia de componente con Tab, marca la casilla o elige otro grupo: verás el <b>nombre del evento en Java</b>, su escuchador, a qué evento web se parece, un popover con lo que hiciste y el código del escuchador.</p><p class="mx-nota">Interfaces del paquete <code>java.awt.event</code> (MouseListener, MouseMotionListener, KeyListener, FocusListener, ActionListener, ItemListener) y <code>javax.swing.event.DocumentListener</code>. ' . $tut('uiswing/events/api.html', 'Listener API Table') . '</p>') .
      actividad('act-calc', '<p>Calculadora con un escuchador por botón. Escribe números (o texto, para provocar la excepción) y presiona una operación.</p>' . $vista('calc-win', 'Simulación de una calculadora') . '<pre class="eventos" id="calc-log" aria-live="polite"></pre>');
    return leccion('a5', 'Eventos', $C5, '4', $a, 4, null, 'JButton · ActionEvent · ActionListener · addActionListener') .
      ejercicios() . fuentes([F('prog'), $tut('uiswing/events/intro.html', 'Introduction to Event Listeners'), $tut('uiswing/events/actionlistener.html', 'How to Write an Action Listener'), $tut('uiswing/components/button.html', 'How to Use Buttons, Check Boxes, and Radio Buttons'), $tut('uiswing/concurrency/initial.html', 'Initial Threads'), $api('java.desktop', 'java.awt.event.ActionEvent')]);
  },
],

/* ===================== 4.6 ===================== */
'CIB2-U4-T06' => [
  'sub' => 'Varias opciones · una opción', 'sub_aria' => 'Selección de varias opciones o de una sola',
  'cuerpo' => function () use ($C2, $C6, $tut, $api, $jTalleres, $vista, $lista) {
    $a5 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'JCheckBox', '<p>Casilla de verificación: cada una se marca o desmarca <b>independientemente</b>; sirve para elegir <b>varias</b> opciones (o ninguna). <code>isSelected()</code> devuelve <code>true</code> si está marcada; <code>setSelected(b)</code> la cambia desde el programa.</p>', $tut('uiswing/components/button.html', 'How to Use Buttons, Check Boxes, and Radio Buttons')),
        tarjeta('def', 'Tres secciones (sugerencia del programa)', '<p>1) Alternativas con <code>JCheckBox</code>; 2) una alternativa entre varias con <code>JRadioButton</code>; 3) un <code>JButton</code> que procesa o confirma con <code>addActionListener()</code> e <code>isSelected()</code>.</p>'),
      ], 2) .
      codigo(4, 'Talleres.java', $jTalleres) .
      '<p class="mx-nota">Ventana simulada: marca casillas, cambia el turno y confirma. El registro muestra los eventos que recibe cada escuchador.</p>' . $vista('tal-win', 'Simulación de la ventana Inscripción a talleres') . '<pre class="eventos" id="tal-log" aria-live="polite"></pre>' .
      ejemplo('ej-chk', 'Ejemplo interactivo: lo que hace el botón Confirmar', 'Elige qué casillas están marcadas y el turno. Los pasos siguen la expresión lambda del botón: cada <code>if</code> con <code>isSelected()</code> y el ternario del turno. Tus datos se guardan en este navegador.',
        [campo('r', 'Robótica', [['1', 'marcada'], ['0', 'sin marcar']], 'select'), campo('a', 'Ajedrez', [['0', 'sin marcar'], ['1', 'marcada']], 'select'), campo('m', 'Música', [['1', 'marcada'], ['0', 'sin marcar']], 'select'), campo('t', 'Turno', [['mat', 'Matutino'], ['ves', 'Vespertino']], 'select')],
        '<pre class="traza-consola" id="chk-out" aria-live="polite"></pre>', '', '',
        [['Robótica y Música', ['r' => '1', 'a' => '0', 'm' => '1', 't' => 'mat']], ['Ninguno', ['r' => '0', 'a' => '0', 'm' => '0', 't' => 'ves']], ['Los tres, vespertino', ['r' => '1', 'a' => '1', 'm' => '1', 't' => 'ves']]], 'Confirmar') .
      actividad('act-cr', '<p>¿Casillas (varias opciones) o botones de opción (una sola)?</p>' . $lista('cr'));
    $a6 = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'JRadioButton y ButtonGroup', '<p>Botón de opción: se agrupan en un <code>ButtonGroup</code> para que <b>solo uno</b> esté seleccionado; al elegir otro, el anterior se desmarca solo. El grupo no es un componente visual: los botones se agregan aparte al panel.</p>', $tut('uiswing/components/button.html', 'How to Use Buttons, Check Boxes, and Radio Buttons')),
        tarjeta('def', 'ChangeListener', '<p>Escuchador con un método, <code>stateChanged(ChangeEvent e)</code>. En un botón se notifica ante <b>cualquier</b> cambio de su modelo: al presionarlo, al soltarlo, al seleccionarlo e incluso al pasar el puntero encima. Por eso un solo clic produce varios avisos.</p>', $tut('uiswing/events/changelistener.html', 'How to Write a Change Listener')),
        tarjeta('def', 'ActionListener o ItemListener', '<p>Para saber solo si se seleccionó, conviene <code>ActionListener</code> (un aviso por clic) o <code>ItemListener</code> (avisa <code>SELECTED</code> / <code>DESELECTED</code>), o consultar <code>isSelected()</code> al confirmar.</p>', $tut('uiswing/events/itemlistener.html', 'How to Write an Item Listener')),
      ], 3) .
      explora('ex-cl', 'Ejemplo interactivo: ChangeListener frente a ActionListener', '<p>Pasa el puntero, presiona y suelta cada botón de opción. Cada escuchador escribe en su columna cuándo recibe un evento.</p>' . $vista('cl-win', 'Simulación de botones de opción con escuchadores') . '<div class="ev-cols"><div><h4>ChangeListener</h4><pre class="eventos" id="cl-change" aria-live="polite"></pre></div><div><h4>ActionListener</h4><pre class="eventos" id="cl-action" aria-live="polite"></pre></div><div><h4>ItemListener</h4><pre class="eventos" id="cl-item" aria-live="polite"></pre></div></div><button type="button" class="btn-lab btn-lab--sec" id="cl-limpia">Limpiar registros</button>') .
      ejemplo('ej-radio', 'Ejemplo interactivo: lo que provoca un clic en un botón de opción', 'Elige qué botón estaba seleccionado y cuál se presiona. Los pasos siguen a ButtonGroup y muestran, en orden, los eventos ItemEvent y ActionEvent que se generan. Tu elección se guarda en este navegador.',
        [campo('c', 'Caso', [['mv','Seleccionado: Matutino · clic en Vespertino'],
  ['vv','Seleccionado: Vespertino · clic en Vespertino'],
  ['nm','Ninguno seleccionado · clic en Matutino']], 'select')],
        '<figure class="mx-figura">' . svg('Botones de opción del grupo y eventos generados', '0 0 640 220') . '</figure>', '', '', null, 'Simular');
    return leccion('a6', 'JCheckBox', $C2, '5', $a5, 5, null, 'JCheckBox · isSelected · confirmar con JButton') .
      leccion('a7', 'JRadioButton', $C6, '6', $a6, 6, null, 'JRadioButton · ButtonGroup · ChangeListener') .
      ejercicios() . fuentes([F('prog'), $tut('uiswing/components/button.html', 'How to Use Buttons, Check Boxes, and Radio Buttons'), $tut('uiswing/events/changelistener.html', 'How to Write a Change Listener'), $tut('uiswing/events/itemlistener.html', 'How to Write an Item Listener'), $api('java.desktop', 'javax.swing.ButtonGroup')]);
  },
],

/* ===================== 4.7 ===================== */
'CIB2-U4-T07' => [
  'sub' => 'Barra → menú → elemento', 'sub_aria' => 'Barra de menús, menús y elementos',
  'cuerpo' => function () use ($C1, $tut, $api, $jNotas, $vista) {
    $a = st('Conceptos y descripciones formales') . tarjetas([
        tarjeta('def', 'JMenuBar', '<p>Barra de menús de la ventana. Se agregan menús con <code>barra.add(menu)</code> y se coloca con <code>frame.setJMenuBar(barra)</code> (no con <code>add</code>, que la pondría dentro del panel de contenido).</p>', $tut('uiswing/components/menu.html', 'How to Use Menus')),
        tarjeta('def', 'JMenu', '<p>Menú desplegable con un título («Archivo»). Contiene elementos (<code>add</code>), separadores (<code>addSeparator</code>) y otros <code>JMenu</code> como submenús. <code>JMenu</code> hereda de <code>JMenuItem</code>.</p>', $api('java.desktop', 'javax.swing.JMenu')),
        tarjeta('def', 'JMenuItem', '<p>Opción de un menú. Es un <code>AbstractButton</code>: al elegirlo genera un <code>ActionEvent</code>, así que se atiende con <code>addActionListener</code> como un botón. Puede tener atajo de teclado con <code>setAccelerator</code>.</p>', $api('java.desktop', 'javax.swing.JMenuItem')),
      ], 3) .
      codigo(4, 'Notas.java', $jNotas) .
      '<p class="mx-nota">Ventana simulada: abre los menús, escribe en el área y elige opciones. El registro muestra qué escuchador se ejecuta.</p>' . $vista('no-win', 'Simulación de la ventana Notas') . '<pre class="eventos" id="no-log" aria-live="polite"></pre>' .
      ejemplo('ej-menu', 'Ejemplo interactivo: construye una barra de menús', 'Escribe un menú por renglón: <code>Menú: elemento, elemento, -, elemento</code> (el guion es un separador). Se genera el código y la barra simulada; los pasos crean cada objeto en orden. Tus datos se guardan en este navegador.',
        ['<label class="mx-ancho" style="--w:100%">Menús<textarea name="spec" rows="4" spellcheck="false" class="form-control font-monospace"></textarea></label>'],
        '<div class="form-gen"><pre class="mini-pre" id="menu-code"></pre><div id="menu-win"></div></div><pre class="eventos" id="menu-log" aria-live="polite"></pre>', '', '',
        [['Notas', ['spec' => "Archivo: Nuevo, -, Salir\nEdición: Mayúsculas, Contar palabras"]], ['Juego', ['spec' => "Juego: Nuevo, Pausa, -, Salir\nNivel: Fácil, Medio, Difícil\nAyuda: Instrucciones, Acerca de"]], ['Calculadora', ['spec' => "Operación: Sumar, Restar, Multiplicar, Dividir\nVer: Historial"]]], 'Construir');
    return leccion('a8', 'Menús', $C1, '7', $a, 7, null, 'JMenuBar · JMenu · JMenuItem · ActionListener') .
      ejercicios() . fuentes([F('prog'), $tut('uiswing/components/menu.html', 'How to Use Menus'), $api('java.desktop', 'javax.swing.JMenuBar'), $api('java.desktop', 'javax.swing.JMenu'), $api('java.desktop', 'javax.swing.JMenuItem'), $tut('uiswing/events/actionlistener.html', 'How to Write an Action Listener')]);
  },
],
];
