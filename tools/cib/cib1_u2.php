<?php
/* Cibernética y Computación I · Unidad 2. Representación de información en sistema binario y álgebra de Boole (2.1 a 2.15). */
$C1 = '#7B3FA0'; $C2 = '#1565C0'; $C3 = '#00838F'; $C4 = '#2E7D32'; $C5 = '#EF6C00';
$A = 'https://www.allaboutcircuits.com/textbook/digital/';
$aac = function ($ruta, $tit) use ($A) { return 'Kuphaldt, T. R. <i>Lessons in Electric Circuits, Vol. IV — Digital</i>, ' . enlace($A . $ruta, "«{$tit}»") . ' (libro abierto).'; };
$fBoole = 'Boole, G. (1854). ' . enlace('https://www.gutenberg.org/ebooks/15114', '<i>An Investigation of the Laws of Thought</i>') . '. Londres: Walton and Maberly (Proyecto Gutenberg).';
$fShannon = 'Shannon, C. E. (1938). ' . enlace('https://dspace.mit.edu/handle/1721.1/11173', '«A Symbolic Analysis of Relay and Switching Circuits»') . '. Tesis de maestría, MIT (1937); <i>Trans. AIEE</i>, 57, 713–723.';
$fKarn = 'Karnaugh, M. (1953). ' . enlace('https://doi.org/10.1109/TCE.1953.6371932', '«The Map Method for Synthesis of Combinational Logic Circuits»') . '. <i>Trans. AIEE, Part I</i>, 72(5), 593–599.';
$fTI = function ($cl, $tit) { return 'Texas Instruments. ' . enlace("https://www.ti.com/lit/ds/symlink/$cl.pdf", "Hoja de datos {$tit}") . '.'; };
$fTypes = 'Oracle. ' . enlace('https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html', '«Primitive Data Types»') . ', <i>The Java Tutorials</i>.';
$fIEEE = 'IEEE. ' . enlace('https://standards.ieee.org/ieee/754/6210/', '<i>IEEE 754-2019, Standard for Floating-Point Arithmetic</i>') . '.';
$fUni = 'The Unicode Consortium. ' . enlace('https://www.unicode.org/charts/PDF/U0000.pdf', '<i>C0 Controls and Basic Latin</i> (tabla de códigos U+0000–U+007F)') . '.';
$fTink = 'Autodesk. ' . enlace('https://www.tinkercad.com/circuits', '<i>Tinkercad Circuits</i>') . ' (simulador gratuito en línea).';

/* Tabla de conversiones 0–15 en modal de consulta (2.4). Colores por base (homologados con 2.1, punto 38): binario azul, octal verde, decimal violeta, hexadecimal naranja */
$consConv = function () {
  $filas = '';
  for ($n = 0; $n <= 15; $n++) $filas .= '<tr><td class="b10">' . $n . '</td><td class="b2">' . str_pad(decbin($n), 4, '0', STR_PAD_LEFT) . '</td><td class="b8">' . decoct($n) . '</td><td class="b16">' . strtoupper(dechex($n)) . '</td></tr>';
  return consulta('conv', 'Tabla de conversiones', 'bi-table',
    '<p>Equivalencias de 0 a 15. Pasa el puntero (o toca) una fila para resaltarla.</p>' .
    '<div class="tabla-wrap"><table class="tabla-eq tabla-conv"><thead><tr><th scope="col" class="b10">Decimal</th><th scope="col" class="b2">Binario (4 bits)</th><th scope="col" class="b8">Octal</th><th scope="col" class="b16">Hexadecimal</th></tr></thead><tbody>' . $filas . '</tbody></table></div>' .
    '<ul class="mb-0"><li><b class="b8">Octal ↔ binario:</b> cada dígito octal equivale a <b>3 bits</b> (8 = 2<sup>3</sup>).</li><li><b class="b16">Hexadecimal ↔ binario:</b> cada dígito hexadecimal equivale a <b>4 bits</b> (16 = 2<sup>4</sup>).</li><li>Para convertir, agrupa los bits desde la derecha y completa con ceros a la izquierda.</li></ul>');
};
/* figura de compuerta para los catálogos (la dibuja motor-cib) */
$gate = function ($t) { return '<svg class="mx-fig gate-mini" viewBox="0 0 120 70" role="img" aria-label="Símbolo de la compuerta ' . $t . '" data-gate="' . $t . '"></svg>'; };

return [

/* ===================== 2.1 ===================== */
'CIB1-U2-T01' => [
  'sub' => '13₁₀ = 1101₂ = 15₈ = D₁₆', 'sub_aria' => 'Trece en decimal es uno uno cero uno en binario, quince en octal y D en hexadecimal',
  'cuerpo' => function () use ($C1, $C2, $aac) {
    $nbCards = function () {
      $B = [
        [2, 'Binario', 'bi-toggles', '0 y 1', 'Es el idioma del hardware: cada bit es un interruptor apagado (0) o encendido (1).', '2<sup>7</sup>=128 · 64 · 32 · 16 · 8 · 4 · 2 · 2<sup>0</sup>=1', 'Procesadores, memoria, redes (máscaras de subred).', 'Memoriza los pesos 128-64-32-16-8-4-2-1 y suma solo donde haya un 1.', '11011010'],
        [8, 'Octal', 'bi-hash', '0 al 7', 'Cada dígito octal equivale exactamente a 3 bits, por eso abrevia el binario.', '8<sup>3</sup>=512 · 8<sup>2</sup>=64 · 8<sup>1</sup>=8 · 8<sup>0</sup>=1', 'Permisos de archivos en Linux (<code>chmod 755</code>).', 'Un dígito = 3 bits con pesos 4-2-1. Ejemplo: 5 = 4 + 1 = 101.', '345'],
        [10, 'Decimal', 'bi-123', '0 al 9', 'El sistema de todos los días, con diez dígitos. Cada posición vale 10 veces la anterior.', '10<sup>3</sup>=1000 · 10<sup>2</sup>=100 · 10<sup>1</sup>=10 · 10<sup>0</sup>=1', 'Cantidades cotidianas, dinero, medidas.', 'Para salir del decimal: divide entre la base destino y lee los residuos de abajo hacia arriba.', '187'],
        [16, 'Hexadecimal', 'bi-type', '0-9 y A-F (A=10 … F=15)', 'Cada dígito hexadecimal equivale exactamente a 4 bits. Usa letras para 10 a 15.', '16<sup>3</sup>=4096 · 16<sup>2</sup>=256 · 16<sup>1</sup>=16 · 16<sup>0</sup>=1', 'Colores web (#FF5733), direcciones de memoria, MAC.', 'Un dígito = 4 bits con pesos 8-4-2-1. A=10, B=11, C=12, D=13, E=14, F=15.', 'B7'],
      ];
      $o = '<div class="nb-cards">';
      foreach ($B as $x) {
        list($b, $nom, $ic, $dig, $que, $pes, $uso, $tip, $ej) = $x;
        $o .= "<div class=\"nb-col\"><article class=\"card base-card b$b nb-c$b h-100\"><header class=\"card-top d-flex align-items-center gap-3\"><div class=\"icon-circle\"><i class=\"bi $ic\" aria-hidden=\"true\"></i></div><div><h4 class=\"fw-bold fs-5 mb-0\">$nom</h4><small>Base $b · dígitos $dig</small></div></header>" .
          "<div class=\"card-body d-flex flex-column\"><p class=\"small\">$que</p><p class=\"small mb-2\"><i class=\"bi bi-gear-fill me-1\" aria-hidden=\"true\"></i><strong>Uso:</strong> $uso</p><p class=\"small mb-2\"><button type=\"button\" class=\"nb-pesos\" data-bs-toggle=\"popover\" data-bs-trigger=\"hover focus\" data-bs-placement=\"top\" data-bs-html=\"true\" data-bs-title=\"Pesos de cada posición\" data-bs-content=\"" . htmlspecialchars($pes) . "\"><i class=\"bi bi-bar-chart-steps me-1\" aria-hidden=\"true\"></i><strong>Pesos</strong> <i class=\"bi bi-info-circle text-muted\" aria-hidden=\"true\"></i></button></p><div class=\"tip-box soft-b$b mb-3\"><i class=\"bi bi-lightbulb-fill me-1\" aria-hidden=\"true\"></i>$tip</div>" .
          "<p class=\"small nb-card__ej\">Ejemplo: <span class=\"nbx b$b\"><code>$ej</code><sub>$b</sub></span> <span class=\"nb-card__eq\" data-nb-eq=\"$b|$ej\"></span></p>" .
          "<button type=\"button\" class=\"btn mt-auto bg-b$b shadow-sm fw-bold\" data-nb-abrir=\"$b\" data-nb-ej=\"$ej\"><i class=\"bi bi-window-stack me-1\" aria-hidden=\"true\"></i>Ver ejemplo: $nom → los otros 3</button></div></article></div>";
      }
      return $o . '</div>' .
        '<div class="modal fade" id="nb-modal" tabindex="-1" aria-labelledby="nb-modal-t" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-scrollable modal-fullscreen-md-down"><div class="modal-content">' .
        '<div class="modal-header nb-mh" id="nb-mh"><h2 class="modal-title h5" id="nb-modal-t">Conversión</h2><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>' .
        '<div class="modal-body" id="nb-mb"></div>' .
        '<div class="modal-footer"><button type="button" class="btn btn-dark" data-bs-dismiss="modal">Entendido</button></div></div></div></div>';
    };
    $a = '<div class="setdef">' . tex('N_b = d_{n-1}\\,b^{n-1}+\\dots+d_1\\,b^{1}+d_0\\,b^{0},\\qquad 0\\le d_i<b', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Sistema de numeración posicional', '<p>Un número se escribe con dígitos cuyo valor depende de su <b>posición</b>: cada posición vale una potencia de la <b>base</b> ' . tex('b') . '. El dígito de la derecha es el <b>menos significativo</b> (LSB en binario) y el de la izquierda el <b>más significativo</b> (MSB).</p>', $aac('chpt-1/systems-of-numeration/', 'Systems of Numeration')),
        tarjeta('def', 'Las cuatro bases', tabla(['Sistema', 'Base', 'Dígitos'], [['Binario', '2', '0, 1'], ['Octal', '8', '0 a 7'], ['Decimal', '10', '0 a 9'], ['Hexadecimal', '16', '0 a 9, A=10, B=11, C=12, D=13, E=14, F=15']]) . '<p class="mb-0 mt-2">La computadora trabaja en <b>binario</b> porque sus circuitos distinguen dos estados (apagado/encendido).</p>'),
        tarjeta('ctx', 'Octal y hexadecimal: abreviaturas del binario', '<p>Como ' . tex('8=2^3') . ' y ' . tex('16=2^4') . ', cada dígito octal equivale exactamente a <b>3 bits</b> y cada dígito hexadecimal a <b>4 bits</b>. Por eso se usan para escribir números binarios largos de forma corta (colores web #FF8800, direcciones de memoria, permisos 755).</p>', $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration')),
        tarjeta('def', 'Métodos de conversión', lista(['<b>Base b → decimal:</b> suma de cada dígito por su peso ' . tex('b^k') . ' (valor posicional).', '<b>Decimal → base b:</b> divisiones sucesivas entre ' . tex('b') . '; los residuos, leídos <b>de abajo hacia arriba</b>, son los dígitos (escalera).', '<b>Binario ↔ octal/hex:</b> agrupar de 3 o de 4 bits desde la derecha.', '<b>Octal ↔ hexadecimal:</b> pasar por binario.']), $aac('chpt-1/decimal-versus-binary-numeration/', 'Decimal versus Binary Numeration') . ' ' . $aac('chpt-1/conversion-from-decimal-numeration/', 'Conversion From Decimal Numeration')),
      ]) .
      st('Conoce cada sistema', 'nb-conoce') . '<p>Cada sistema tiene su <b>color</b>, el mismo en toda la página: <span class="nb-chip nb-c2">binario</span> <span class="nb-chip nb-c8">octal</span> <span class="nb-chip nb-c10">decimal</span> <span class="nb-chip nb-c16">hexadecimal</span>. Pulsa el botón de una tarjeta para ver su número de ejemplo convertido a los otros tres sistemas, paso a paso; puedes cambiar el número.</p>' .
      $nbCards() .
      st('Tabla de equivalencias interactiva') .
      '<div class="nb-eq-ctl"><span class="nb-eq-ctl__l"><i class="bi bi-sliders" aria-hidden="true"></i> Rango:</span><div class="nb-rango" role="group" aria-label="Rango de la tabla"><button type="button" class="on" data-max="15" aria-pressed="true">0 – 15</button><button type="button" data-max="31" aria-pressed="false">0 – 31</button><button type="button" data-max="63" aria-pressed="false">0 – 63</button></div><small>Pasa el puntero (o toca) una fila: se colorea y abajo se explica. Pulsa una fila para dejarla marcada.</small></div>' .
      '<div id="tabla-eq16"></div><p class="nb-lee" id="nb-lee" aria-live="polite"></p>' .
      ejemplo('ej-conv', 'Ejemplo interactivo: convertidor con pasos', 'Escribe un número, su base y la base a la que quieres convertir. Los pasos muestran el método adecuado (escalera, valor posicional o agrupación). Tus datos se guardan en este navegador.',
        [campo('n', 'Número', '173', 'text', ['ancho' => '10ch']), campo('de', 'Base de origen', [['10', 'Decimal (10)'], ['2', 'Binario (2)'], ['8', 'Octal (8)'], ['16', 'Hexadecimal (16)']], 'select'), campo('a', 'Convertir a', [['2', 'Binario (2)'], ['8', 'Octal (8)'], ['16', 'Hexadecimal (16)'], ['10', 'Decimal (10)']], 'select')],
        '<div id="conv-fig"></div>', '', '', [['173₁₀ → binario', ['n' => '173', 'de' => '10', 'a' => '2']], ['10110111₂ → hex', ['n' => '10110111', 'de' => '2', 'a' => '16']], ['7F₁₆ → decimal', ['n' => '7F', 'de' => '16', 'a' => '10']], ['345₈ → hex', ['n' => '345', 'de' => '8', 'a' => '16']]], 'Convertir') .
      st('Tabla de focos binarios') . '<p>Cada foco es una <b>posición</b> en base 2. Pulsa un foco para encenderlo (1) o apagarlo (0): si está encendido, su <b>peso</b> ' . tex('2^k') . ' se suma. Abajo ves el número en binario, la suma de los pesos y su valor en los otros sistemas.</p>' .
      '<div class="switch-card nb-panel" id="nb-focos"><div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4"><div class="d-flex align-items-center gap-2"><i class="bi bi-lightbulb-fill fs-3 text-warning" aria-hidden="true"></i><h4 class="h5 fw-bold mb-0 text-white">Panel de 8 bits (1 byte)</h4></div><div class="d-flex flex-wrap gap-2 nb-panel__btns"><button type="button" class="btn btn-sm btn-outline-light" data-f="cero"><i class="bi bi-power me-1" aria-hidden="true"></i>Apagar todo</button><button type="button" class="btn btn-sm btn-outline-warning" data-f="todo"><i class="bi bi-brightness-high me-1" aria-hidden="true"></i>Encender todo</button><button type="button" class="btn btn-sm btn-outline-info" data-f="alt"><i class="bi bi-arrow-repeat me-1" aria-hidden="true"></i>Alternar (10101010)</button><button type="button" class="btn btn-sm btn-outline-success" data-f="azar"><i class="bi bi-shuffle me-1" aria-hidden="true"></i>Aleatorio</button><button type="button" class="btn btn-sm btn-primary" id="sw-animate" data-f="cont" aria-pressed="false"><i class="bi bi-play-fill me-1" aria-hidden="true"></i><span>Contador +1</span></button><button type="button" class="btn btn-sm btn-outline-danger" data-f="reto"><i class="bi bi-bullseye me-1" aria-hidden="true"></i>Reto</button></div></div>' .
      '<div class="bulb-row mb-4" id="focos" role="group" aria-label="Ocho focos: un bit por posición"></div>' .
      '<p class="nb-reto" id="nb-reto" aria-live="polite" hidden></p>' .
      '<div class="row g-3" aria-live="polite">' . implode('', array_map(function ($p) { return '<div class="col-6 col-md-3"><div class="calc-pill text-center h-100"><small class="d-block fw-bold mb-1"><span class="nb-badge bg-b' . $p[0] . '"><i class="bi ' . $p[2] . ' me-1" aria-hidden="true"></i>' . $p[1] . ' (base ' . $p[0] . ')</span></small><span class="fs-4 fw-bold mono nb-v' . $p[0] . '" id="sw-res-' . $p[3] . '">0</span></div></div>'; }, [[2, 'BINARIO', 'bi-toggles', 'bin'], [10, 'DECIMAL', 'bi-123', 'dec'], [16, 'HEXADECIMAL', 'bi-type', 'hex'], [8, 'OCTAL', 'bi-hash', 'oct']])) . '</div>' .
      '<div class="calc-pill mt-3"><small class="text-secondary d-block fw-bold mb-1"><i class="bi bi-calculator me-1" aria-hidden="true"></i>DESGLOSE POSICIONAL DE PESOS SUMADOS:</small><div class="text-light small text-wrap mono" id="sw-res-math"></div></div></div>';
    return leccion('a1', '1. Numeración', $C1, '1', $a, 1, null, 'Binario · Octal · Decimal · Hexadecimal · Conversiones') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-1/systems-of-numeration/', 'Systems of Numeration'), $aac('chpt-1/decimal-versus-binary-numeration/', 'Decimal versus Binary Numeration'), $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration'), $aac('chpt-1/conversion-from-decimal-numeration/', 'Conversion From Decimal Numeration'), F('portal1'), F('nequiz')]);
  },
],

/* ===================== 2.2 ===================== */
'CIB1-U2-T02' => [
  'sub' => '8 bits = 1 byte · 2⁸ = 256 valores', 'sub_aria' => 'Ocho bits forman un byte; con ocho bits hay 256 valores',
  'cuerpo' => function () use ($C2, $aac, $fTypes, $fIEEE, $fUni) {
    $a = '<div class="setdef">' . tex('\\text{sin signo: } 0 \\le x \\le 2^{n}-1 \\qquad \\text{con signo (complemento a 2): } -2^{n-1} \\le x \\le 2^{n-1}-1', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Bit, byte y representación en memoria', '<p>Un <b>bit</b> es un dígito binario. Un <b>byte</b> son 8 bits. Con ' . tex('n') . ' bits se forman ' . tex('2^n') . ' combinaciones distintas. Un <b>tipo de dato primitivo</b> fija cuántos bits ocupa un valor y cómo se interpretan.</p>'),
        tarjeta('def', 'Enteros sin signo y con signo', '<p><b>Sin signo:</b> todos los bits son magnitud; rango ' . tex('0') . ' a ' . tex('2^n-1') . '.</p><p class="mb-0"><b>Con signo:</b> se usa el <b>complemento a dos</b>: el bit más significativo vale ' . tex('-2^{n-1}') . '. Para obtener ' . tex('-x') . ': se invierten los bits de ' . tex('x') . ' y se suma 1.</p>', $aac('chpt-2/negative-binary-numbers/', 'Negative Binary Numbers')),
        tarjeta('def', 'Punto flotante, caracteres y booleanos', '<p><b>Punto flotante</b> (IEEE 754): signo, exponente y mantisa; <code>float</code> usa 32 bits (precisión simple, unos 7 dígitos decimales) y <code>double</code> 64 bits (precisión doble, unos 15 a 16 dígitos). No son exactos: <code>0.1</code> no tiene representación binaria finita.</p><p class="mb-0"><b>Carácter</b> (<code>char</code>): código Unicode de 16 bits, de <code>\'\\u0000\'</code> a <code>\'\\uffff\'</code>; la «A» es 65. <b>Booleano</b> (<code>boolean</code>): solo <code>true</code> o <code>false</code>.</p>', $fIEEE . ' ' . $fUni),
      ], 3) .
      /* Un mismo binario, muchos significados (checklist.json, verificación 97): js/labs/cib1-u2.js, C.pagina('CIB1-U2-T02') */
      st('Un mismo binario, muchos significados', 'bm-sec') .
      tarjetas([
        tarjeta('def', '¿Qué es un binario?', '<p>Un <b>número binario</b> es una cadena de <b>bits</b> (0 y 1). Por sí solo no «es» nada: <b>el tipo de dato</b> dice cómo leerlo. Los mismos 24 bits pueden ser un número, tres letras, un color, un píxel de una foto o tres notas musicales. La computadora solo guarda bits; el programa decide su significado.</p>'),
        tarjeta('ctx', 'Decimal y binario, lado a lado', '<div class="tabla-wrap"><table class="tabla-eq bm-comp"><thead><tr><th scope="col">Característica</th><th scope="col" class="b10">Decimal</th><th scope="col" class="b2">Binario</th></tr></thead><tbody>' .
          '<tr><th scope="row">Base</th><td>10</td><td>2</td></tr><tr><th scope="row">Dígitos</th><td>0 a 9</td><td>0 y 1</td></tr>' .
          '<tr><th scope="row">Pesos</th><td>1, 10, 100, 1000…</td><td>1, 2, 4, 8, 16…</td></tr><tr><th scope="row">Ejemplo</th><td class="b10">13</td><td class="b2">1101</td></tr>' .
          '<tr><th scope="row">Quién lo usa</th><td>Las personas</td><td>Los circuitos (encendido/apagado)</td></tr><tr><th scope="row">Ventaja</th><td>Corto de escribir</td><td>Fácil de construir con dos estados y resistente al ruido</td></tr></tbody></table></div>'),
      ]) .
      '<article class="tarjeta tarjeta--lab bm-lab" id="bm-lab"><h3 class="h5">Mapa mental: coloca tu binario de 24 bits</h3><p>Pulsa los bits para cambiarlos, elige un ejemplo, escribe 3 letras o escoge un color. Todas las ramas se recalculan con el <b>mismo</b> binario.</p>' .
      '<div class="mx-chips" role="group" aria-label="Ejemplos"><button type="button" class="chipx" data-bm="txt:Sol">«Sol»</button><button type="button" class="chipx" data-bm="txt:Hi!">«Hi!»</button><button type="button" class="chipx" data-bm="txt:CCH">«CCH»</button><button type="button" class="chipx" data-bm="hex:FF0000">Rojo puro</button><button type="button" class="chipx" data-bm="hex:FD7E14">Naranja</button><button type="button" class="chipx" data-bm="hex:000000">Todo en 0</button></div>' .
      '<div class="bm-in"><label>3 letras <input id="bm-txt" maxlength="3" autocomplete="off" spellcheck="false"></label><label>Color <input id="bm-col" type="color"></label><button type="button" class="btn-lab btn-lab--sec" id="bm-play"><i class="bi bi-music-note-beamed" aria-hidden="true"></i> Escuchar las notas</button></div>' .
      '<div class="bm" id="bm"><svg class="bm__lines" id="bm-lines" aria-hidden="true"></svg>' .
      '<div class="bm__c" id="bm-c"><div class="bm__ct">Tu binario · 24 bits = 3 bytes</div><div class="bm-bits" id="bm-bits" role="group" aria-label="24 bits"></div><div class="bm__hex" id="bm-hex"></div></div>' .
      '<section class="bm__n" data-k="num" style="--bc:#6f42c1"><h4><i class="bi bi-123" aria-hidden="true"></i> Es un número</h4><div id="bm-num"></div></section>' .
      '<section class="bm__n" data-k="txt" style="--bc:#0d6efd"><h4><i class="bi bi-fonts" aria-hidden="true"></i> Es texto ASCII</h4><div id="bm-txt-o"></div></section>' .
      '<section class="bm__n" data-k="col" id="bm-n-col"><h4><i class="bi bi-palette-fill" aria-hidden="true"></i> Es un color</h4><div id="bm-col-o"></div></section>' .
      '<section class="bm__n" data-k="pix" style="--bc:#198754"><h4><i class="bi bi-image" aria-hidden="true"></i> Es un píxel de una imagen</h4><div id="bm-pix"></div></section>' .
      '<section class="bm__n" data-k="mus" style="--bc:#fd7e14"><h4><i class="bi bi-music-note-beamed" aria-hidden="true"></i> Es música</h4><div id="bm-mus"></div></section>' .
      '</div><p class="mx-nota mt-2 mb-0">Consulta la tabla ASCII completa en el <a href="anexo-02-codigo-ascii.html">anexo A.2 Código ASCII</a>, que incluye el reto de la palabra secreta.</p></article>' .
      st('Tipos primitivos de Java') .
      tabla(['Tipo', 'Bits', 'Tipo de dato', 'Rango o valores'], [
        ['<code>byte</code>', '8', 'entero con signo', '−128 a 127'],
        ['<code>short</code>', '16', 'entero con signo', '−32 768 a 32 767'],
        ['<code>int</code>', '32', 'entero con signo', '−2 147 483 648 a 2 147 483 647'],
        ['<code>long</code>', '64', 'entero con signo', tex('-2^{63}') . ' a ' . tex('2^{63}-1')],
        ['<code>float</code>', '32', 'punto flotante (IEEE 754 simple)', 'aprox. ±3.4 × 10<sup>38</sup>'],
        ['<code>double</code>', '64', 'punto flotante (IEEE 754 doble)', 'aprox. ±1.8 × 10<sup>308</sup>'],
        ['<code>char</code>', '16', 'carácter Unicode (entero sin signo)', '0 a 65 535'],
        ['<code>boolean</code>', '—', 'lógico', '<code>true</code>, <code>false</code>'],
      ]) . '<p class="cita">' . $fTypes . ' Java no tiene enteros sin signo como tipos primitivos (salvo <code>char</code>).</p>' .
      codigo(2, 'Rangos.java — límites de los tipos enteros', 'public class Rangos {
	public static void main(String[] args) {
		System.out.println("byte:  " + Byte.MIN_VALUE + " a " + Byte.MAX_VALUE);
		System.out.println("short: " + Short.MIN_VALUE + " a " + Short.MAX_VALUE);
		System.out.println("int:   " + Integer.MIN_VALUE + " a " + Integer.MAX_VALUE);
		System.out.println("long:  " + Long.MIN_VALUE + " a " + Long.MAX_VALUE);
		System.out.println("char \'A\' = " + (int) \'A\');
		byte b = (byte) 130;   // 130 no cabe en un byte: se desborda
		System.out.println("(byte) 130 = " + b);
	}
}', 'byte:  -128 a 127
short: -32768 a 32767
int:   -2147483648 a 2147483647
long:  -9223372036854775808 a 9223372036854775807
char \'A\' = 65
(byte) 130 = -126') .
      ejemplo('ej-c2', 'Ejemplo interactivo: un entero en n bits', 'Escribe un entero y el número de bits. Los pasos obtienen su representación sin signo o en complemento a dos e indican si cabe (desbordamiento). Tus datos se guardan.',
        [campo('x', 'Entero', '-75', 'number'), campo('n', 'Bits', [['8', '8 (byte)'], ['16', '16 (short)'], ['4', '4']], 'select'), campo('modo', 'Representación', [['con', 'Con signo (complemento a 2)'], ['sin', 'Sin signo']], 'select')],
        '<div id="c2-fig"></div>', '', '', null, 'Representar') .
      actividad('act-char', '<p>Escribe una palabra: verás el código Unicode (decimal) de cada carácter y su binario de 8 bits (letras básicas sin acento).</p><label class="lab-form d-block">Palabra <input id="char-in" type="text" value="CCH" maxlength="12" autocomplete="off" spellcheck="false"></label><div id="char-out" aria-live="polite"></div>');
    return leccion('a1', '1. Tipos de datos', $C2, '1', $a, 1, null, 'Enteros con y sin signo · Punto flotante · Caracteres · Booleanos · Rango y precisión') .
      ejercicios() . fuentes([F('prog'), $fTypes, $aac('chpt-2/negative-binary-numbers/', 'Negative Binary Numbers'), $fIEEE, $fUni, F('jls'), F('nequiz')]);
  },
],

/* ===================== 2.3 ===================== */
'CIB1-U2-T03' => [
  'sub' => '1 + 1 = 10₂', 'sub_aria' => 'Uno más uno es igual a uno cero en binario',
  'cuerpo' => function () use ($C1, $aac) {
    $a = '<div class="setdef">' . tex('0+0=0\\quad 0+1=1\\quad 1+0=1\\quad 1+1=10_2\\;(\\text{escribe }0,\\text{ lleva }1)\\quad 1+1+1=11_2', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Adición', '<p>Se suma columna por columna de derecha a izquierda. Si la suma de la columna es 2 o 3, se escribe 0 o 1 y se <b>lleva 1</b> (acarreo) a la siguiente columna.</p>', $aac('chpt-2/binary-addition/', 'Binary Addition')),
        tarjeta('def', 'Sustracción', '<p><b>Con préstamos:</b> si en una columna ' . tex('0-1') . ', se pide prestado 1 a la columna de la izquierda, que vale ' . tex('2') . ' en esta: ' . tex('10_2-1=1') . '.</p><p class="mb-0"><b>Con complemento a dos:</b> ' . tex('A-B=A+(\\overline{B}+1)') . ' y se descarta el acarreo final. Así la computadora resta usando solo sumadores.</p>', $aac('chpt-2/binary-subtraction/', 'Binary Subtraction')),
        tarjeta('def', 'Multiplicación', '<p>Es como en decimal, pero cada producto parcial es <b>0</b> (si el bit del multiplicador es 0) o una <b>copia del multiplicando</b> desplazada (si es 1). Después se suman los productos parciales.</p>'),
        tarjeta('def', 'División', '<p>División larga: se «baja» un bit a la vez; si el divisor <b>cabe</b> en el residuo parcial, el bit del cociente es 1 y se resta; si no, es 0. Se cumple ' . tex('D=d\\cdot c+r') . ' con ' . tex('0\\le r<d') . '.</p>'),
      ]) .
      ejemplo('ej-arit', 'Ejemplo interactivo: operaciones en columna', 'Elige la operación y escribe dos números binarios. Los pasos recorren cada columna (o cada producto parcial) y al final se comprueba en decimal. Tus datos se guardan.',
        [campo('op', 'Operación', [['+', 'Suma'], ['-', 'Resta (préstamos)'], ['c2', 'Resta (complemento a dos)'], ['x', 'Multiplicación'], ['/', 'División']], 'select'), campo('a', 'Primer número (binario)', '101101', 'text', ['ancho' => '14ch']), campo('b', 'Segundo número (binario)', '11011', 'text', ['ancho' => '14ch'])],
        '<div id="arit-fig"></div>', '', '', [['101101 + 11011', ['op' => '+', 'a' => '101101', 'b' => '11011']], ['11000 − 101', ['op' => '-', 'a' => '11000', 'b' => '101']], ['1011 × 101', ['op' => 'x', 'a' => '1011', 'b' => '101']], ['110101 ÷ 101', ['op' => '/', 'a' => '110101', 'b' => '101']]], 'Operar');
    return leccion('a2', '2. Aritmética binaria', $C1, '2', $a, 2, null, 'Adición · Sustracción · Multiplicación · División') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-2/binary-addition/', 'Binary Addition'), $aac('chpt-2/negative-binary-numbers/', 'Negative Binary Numbers'), $aac('chpt-2/binary-subtraction/', 'Binary Subtraction'), F('nequiz')]);
  },
],

/* ===================== 2.4 ===================== */
'CIB1-U2-T04' => [
  'sub' => '7₈ + 1₈ = 10₈ · F₁₆ + 1₁₆ = 10₁₆', 'sub_aria' => 'Siete más uno en octal es uno cero; F más uno en hexadecimal es uno cero',
  'cuerpo' => function () use ($C3, $aac, $consConv) {
    $a = $consConv() . '<div class="setdef">' . tex('\\text{si } d_a+d_b+c \\ge b:\\quad \\text{escribe } (d_a+d_b+c)-b,\\ \\text{lleva } 1', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'La misma regla en cualquier base', '<p>En toda base ' . tex('b') . ', al sumar una columna: si el resultado es menor que ' . tex('b') . ' se escribe tal cual; si llega a ' . tex('b') . ' o más, se escribe el resultado menos ' . tex('b') . ' y se lleva 1. En la resta, el préstamo vale ' . tex('b') . ' (8 en octal, 16 en hexadecimal).</p>', $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration')),
        tarjeta('ctx', 'La analogía del reloj', '<p>Un reloj de 12 horas «da la vuelta» al llegar a 12: ' . tex('10+5') . ' da 3 y avanza un día. Un contador octal da la vuelta al llegar a 8 y uno hexadecimal al llegar a 16: el «día» que avanza es el acarreo.</p>'),
        tarjeta('def', 'Simplificaciones del binario', '<p>Sumar en hexadecimal equivale a sumar en binario de 4 en 4 bits; en octal, de 3 en 3. Por eso las operaciones en octal y hexadecimal son una <b>forma abreviada</b> de las binarias, y el resultado se comprueba convirtiendo.</p>'),
      ], 3) .
      explora('lab-reloj', 'Reloj contador de una base', '<p>Elige la base y avanza el contador. Cuando la manecilla da la vuelta, la columna de la izquierda aumenta 1 (acarreo).</p><div class="mx-chips" role="group" aria-label="Base"><button type="button" class="mbtn on" data-base="8" style="--c:#00838F">Octal</button><button type="button" class="mbtn" data-base="16" style="--c:#7B3FA0">Hexadecimal</button><button type="button" class="mbtn" data-base="2" style="--c:#1565C0">Binario</button></div>' . svg('Reloj de la base elegida', '0 0 640 260', 'mx-fig', ' id="reloj-svg"') . '<div class="d-flex flex-wrap gap-2"><button type="button" class="btn-lab" id="reloj-mas">+1</button><button type="button" class="btn-lab btn-lab--sec" id="reloj-mas5">+5</button><button type="button" class="btn-lab btn-lab--sec" id="reloj-cero">Reiniciar</button></div>') .
      ejemplo('ej-ohx', 'Ejemplo interactivo: suma y resta en octal o hexadecimal', 'Elige la base, la operación y los números. Los pasos van columna por columna y al final se comprueba en decimal y en binario. Tus datos se guardan.',
        [campo('b', 'Base', [['16', 'Hexadecimal'], ['8', 'Octal']], 'select'), campo('op', 'Operación', [['+', 'Suma'], ['-', 'Resta']], 'select'), campo('x', 'Primer número', '3AF', 'text', ['ancho' => '10ch']), campo('y', 'Segundo número', '1B8', 'text', ['ancho' => '10ch'])],
        '<div id="ohx-fig"></div>', '', '', [['3AF + 1B8 (hex)', ['b' => '16', 'op' => '+', 'x' => '3AF', 'y' => '1B8']], ['756 + 47 (oct)', ['b' => '8', 'op' => '+', 'x' => '756', 'y' => '47']], ['A03 − 2F5 (hex)', ['b' => '16', 'op' => '-', 'x' => 'A03', 'y' => '2F5']], ['620 − 175 (oct)', ['b' => '8', 'op' => '-', 'x' => '620', 'y' => '175']]], 'Operar');
    return leccion('a3', '3. Octal y hexadecimal', $C3, '3', $a, 3, null, 'Operaciones como simplificaciones del binario') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration'), $aac('chpt-2/binary-addition/', 'Binary Addition'), F('nequiz')]);
  },
],

/* ===================== 2.5 ===================== */
'CIB1-U2-T05' => [
  'sub' => 'A ∈ {0, 1}', 'sub_aria' => 'La variable A toma los valores cero o uno',
  'cuerpo' => function () use ($C1, $fBoole, $fShannon, $fTI) {
    $a = '<div class="setdef">' . tex('A\\in\\{0,1\\}\\qquad 0=\\text{falso}=\\text{apagado}\\qquad 1=\\text{verdadero}=\\text{encendido}', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Variable booleana', '<p>Es una variable que solo puede tomar <b>dos valores</b>, que se escriben 0 y 1. Recibe su nombre de George Boole, quien en 1854 propuso un álgebra para el razonamiento lógico con proposiciones verdaderas o falsas.</p>', $fBoole),
        tarjeta('def', 'Características', lista(['Tiene exactamente dos estados, mutuamente excluyentes.', 'Se representa con una letra (A, B, x…).', 'Se combina con las operaciones NOT, AND y OR.', 'Con ' . tex('n') . ' variables hay ' . tex('2^n') . ' combinaciones posibles.'])),
        tarjeta('ctx', 'Una idea, muchas disciplinas', '<p>Claude Shannon (1937) mostró que un interruptor cerrado/abierto se comporta como 1/0 y que el álgebra de Boole describe circuitos. Desde entonces la misma variable aparece en lógica, electrónica, programación y matemáticas.</p>', $fShannon),
      ], 3) .
      st('Representaciones de una variable booleana') .
      tabla(['Disciplina', 'Valor 0', 'Valor 1'], [['Lógica', 'Falso (F)', 'Verdadero (V)'], ['Interruptor', 'Abierto (no pasa corriente)', 'Cerrado (pasa corriente)'], ['LED', 'Apagado', 'Encendido'], ['Electrónica TTL (entrada)', 'Nivel bajo: 0 V a 0.8 V', 'Nivel alto: 2 V a 5 V'], ['Java', '<code>false</code>', '<code>true</code>'], ['PSeInt', '<code>Falso</code>', '<code>Verdadero</code>']]) .
      '<p class="cita">Niveles TTL: ' . $fTI('sn74ls08', 'SN74LS08') . ' (' . tex('V_{IL}\\le 0.8\\text{ V}') . ', ' . tex('V_{IH}\\ge 2\\text{ V}') . ').</p>' .
      explora('lab-rep', 'Una variable, seis representaciones', '<p>Cambia el valor de la variable y observa cómo se ve en cada disciplina. En el <i>Megaprocessor</i> (una computadora gigante construida con transistores y LED en el Reino Unido) se puede ver cada bit como un LED encendido o apagado.</p><div class="entradas-bool"><button type="button" class="sw" id="rep-sw" aria-pressed="false">A = 0</button></div>' . svg('Representaciones del valor de A', '0 0 640 230', 'mx-fig', ' id="rep-svg"')) .
      explora('lab-circ-a', 'Circuito: la corriente sigue el valor de A', '<p>El mismo bit controla un circuito real: con <b>A = 0</b> el interruptor está abierto y no circula corriente; con <b>A = 1</b> se cierra, la corriente fluye y el foco enciende. Este botón y el de arriba cambian la misma variable.</p><div class="entradas-bool"><button type="button" class="sw" id="circ-sw" aria-pressed="false">A = 0</button></div>' . svg('Circuito con pila, interruptor A y foco', '0 0 640 260', 'mx-fig', ' id="circ-svg"') . '<p class="lab-msg" id="circ-msg" aria-live="polite"></p>') .
      ejemplo('ej-vb', 'Ejemplo interactivo: de una situación a variables booleanas', 'Elige una situación. Los pasos identifican las variables booleanas, qué significa 0 y 1 en cada una y cuántas combinaciones hay. Tu elección se guarda.',
        [campo('s', 'Situación', [['alarma', 'Alarma de una casa'], ['riego', 'Riego automático'], ['puerta', 'Puerta automática de una tienda'], ['voto', 'Una persona puede votar']], 'select')], '', '', '', null, 'Identificar variables');
    return leccion('a4', '4. Variable booleana', $C1, '4', $a, 4, null, 'Características · Representaciones en distintas disciplinas') .
      ejercicios() . fuentes([F('prog'), $fBoole, $fShannon, $fTI('sn74ls08', 'SN74LS08 (niveles lógicos TTL)'), 'Newman, J. ' . enlace('http://www.megaprocessor.com/', '<i>The Megaprocessor</i>') . ' (sitio del proyecto; el programa recomienda el video de Computerphile sobre esta máquina).', F('nequiz')]);
  },
],

/* ===================== 2.6 ===================== */
'CIB1-U2-T06' => [
  'sub' => 'NOT · AND · OR', 'sub_aria' => 'Operaciones NOT, AND y OR',
  'cuerpo' => function () use ($C1, $C2, $aac, $fShannon, $gate) {
    $cat = '<div class="gate-cat" id="gate-cat">' . implode('', array_map(function ($g) use ($gate) { return '<article class="tarjeta gate-card" data-g="' . $g[0] . '"><h3>' . $g[0] . '</h3>' . $gate($g[0]) . '<p class="mb-1">' . $g[1] . '</p><div class="gate-tex">' . tex($g[2], true) . '</div><div class="gate-tv"></div></article>'; }, [
      ['NOT', 'Negación: invierte el valor.', 'F=\\overline{A}'], ['AND', 'Producto lógico: vale 1 solo si todas las entradas valen 1.', 'F=A\\cdot B'], ['OR', 'Suma lógica: vale 1 si al menos una entrada vale 1.', 'F=A+B'],
      ['NAND', 'AND negada.', 'F=\\overline{A\\cdot B}'], ['NOR', 'OR negada.', 'F=\\overline{A+B}'], ['XOR', 'OR exclusiva: vale 1 si las entradas son distintas.', 'F=A\\oplus B=\\overline{A}B+A\\overline{B}'], ['XNOR', 'XOR negada: vale 1 si las entradas son iguales.', 'F=\\overline{A\\oplus B}']])) . '</div>';
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Las tres operaciones básicas', '<p><b>NOT</b> (complemento): ' . tex('\\overline{0}=1,\\;\\overline{1}=0') . '. <b>AND</b> (producto): ' . tex('A\\cdot B=1') . ' solo si ' . tex('A=B=1') . '. <b>OR</b> (suma): ' . tex('A+B=0') . ' solo si ' . tex('A=B=0') . '. Con estas tres se construye cualquier función booleana.</p>', $aac('chpt-7/introduction-boolean-algebra/', 'Introduction to Boolean Algebra')),
        tarjeta('ctx', 'Interruptores: serie y paralelo', '<p>Shannon mostró que dos interruptores <b>en serie</b> se comportan como <b>AND</b> (el foco enciende solo si ambos están cerrados) y <b>en paralelo</b> como <b>OR</b> (basta uno cerrado).</p>', $fShannon),
      ]) .
      explora('lab-serie', 'Interruptores en serie y en paralelo', '<p>Toca los interruptores A y B.</p><div class="entradas-bool"><button type="button" class="sw" data-sw="A" aria-pressed="false">A = 0</button><button type="button" class="sw" data-sw="B" aria-pressed="false">B = 0</button></div>' . svg('Circuito con interruptores en serie (AND) y en paralelo (OR)', '0 0 640 220', 'mx-fig', ' id="serie-svg"')) .
      consulta('tv', 'Tablas de verdad', 'bi-grid-3x3', '<p>Salida de cada compuerta para todas las combinaciones de las entradas A y B (NOT usa solo A).</p><div class="tabla-wrap"><table class="tabla-eq tabla-conv tabla-tv"><thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col">NOT A<br>' . tex('\\overline{A}') . '</th><th scope="col">AND<br>' . tex('A\\cdot B') . '</th><th scope="col">OR<br>' . tex('A+B') . '</th><th scope="col">NAND<br>' . tex('\\overline{A\\cdot B}') . '</th><th scope="col">NOR<br>' . tex('\\overline{A+B}') . '</th><th scope="col">XOR<br>' . tex('A\\oplus B') . '</th><th scope="col">XNOR<br>' . tex('\\overline{A\\oplus B}') . '</th></tr></thead><tbody><tr><td>0</td><td>0</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td></tr><tr><td>0</td><td>1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-0">0</td></tr><tr><td>1</td><td>0</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-0">0</td></tr><tr><td>1</td><td>1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-1">1</td></tr></tbody></table></div><p class="mx-nota mb-0">Los 1 se marcan en verde. AND y OR son duales; NAND, NOR y XNOR son las negaciones de AND, OR y XOR.</p>') .
      st('Catálogo de compuertas (toca las entradas de cada símbolo)') .
      '<p class="mb-2"><button type="button" class="btn-lab btn-lab--sec" id="gate-reset"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Reiniciar compuertas</button> <span class="mx-nota">Cada toque avanza a la siguiente combinación; el botón regresa todas a la primera (entradas en 0).</span></p>' . $cat .
      st('Postulados y teoremas del álgebra de Boole') .
      tabla(['Ley', 'Forma con OR', 'Forma con AND (dual)'], [
        ['Identidad', tex('A+0=A'), tex('A\\cdot 1=A')], ['Elemento nulo', tex('A+1=1'), tex('A\\cdot 0=0')], ['Complemento', tex('A+\\overline{A}=1'), tex('A\\cdot\\overline{A}=0')],
        ['Idempotencia', tex('A+A=A'), tex('A\\cdot A=A')], ['Involución', tex('\\overline{\\overline{A}}=A'), '—'], ['Conmutativa', tex('A+B=B+A'), tex('AB=BA')],
        ['Asociativa', tex('A+(B+C)=(A+B)+C'), tex('A(BC)=(AB)C')], ['Distributiva', tex('A(B+C)=AB+AC'), tex('A+BC=(A+B)(A+C)')],
        ['Absorción', tex('A+AB=A'), tex('A(A+B)=A')], ['De Morgan', tex('\\overline{A+B}=\\overline{A}\\cdot\\overline{B}'), tex('\\overline{A\\cdot B}=\\overline{A}+\\overline{B}')],
      ]) . '<p class="cita">' . $aac('chpt-7/boolean-rules-for-simplification/', 'Boolean Rules for Simplification') . ' ' . $aac('chpt-7/demorgans-theorems/', 'DeMorgan\'s Theorems') . '</p>' .
      ejemplo('ej-ley', 'Ejemplo interactivo: demuestra una ley con la tabla de verdad', 'Elige una ley. Los pasos construyen la tabla de verdad de cada lado: si las columnas finales son iguales en todas las filas, la ley se cumple (método de inducción perfecta). Tu elección se guarda.',
        [campo('ley', 'Ley', [['dm1', 'De Morgan (OR)'], ['dm2', 'De Morgan (AND)'], ['abs', 'Absorción'], ['dis', 'Distributiva de la suma'], ['com', 'Complemento']], 'select')], '<div id="ley-fig"></div>', '', '', null, 'Demostrar');
    return leccion('a4', '4. Operaciones básicas', $C2, '4', $a, 4, null, 'NOT · AND · OR · Compuertas derivadas · Leyes') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-3/digital-signals-gates/', 'Digital Signals and Gates'), $aac('chpt-7/introduction-boolean-algebra/', 'Introduction to Boolean Algebra'), $aac('chpt-7/boolean-rules-for-simplification/', 'Boolean Rules for Simplification'), $aac('chpt-7/demorgans-theorems/', 'DeMorgan\'s Theorems'), $fShannon, F('nequiz')]);
  },
],

/* ===================== 2.7 ===================== */
'CIB1-U2-T07' => [
  'sub' => 'F : {0,1}ⁿ → {0,1}', 'sub_aria' => 'Una función booleana asigna cero o uno a cada combinación de n variables',
  'cuerpo' => function () use ($C2, $aac) {
    $a = '<div class="setdef">' . tex('F:\\{0,1\\}^n\\to\\{0,1\\}\\qquad \\text{la tabla de verdad tiene } 2^n \\text{ filas}', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Función booleana', '<p>Es una regla que asigna un valor 0 o 1 a cada combinación de valores de sus variables de entrada. Se puede representar como <b>expresión algebraica</b> (con NOT, AND y OR), como <b>tabla de verdad</b> o como <b>diagrama de compuertas</b>.</p>', $aac('chpt-7/converting-truth-tables-boolean-expressions/', 'Converting Truth Tables into Boolean Expressions')),
        tarjeta('def', 'Tabla de verdad', '<p>Lista las ' . tex('2^n') . ' combinaciones en orden binario (000, 001, 010…). El número de la fila en decimal se llama índice ' . tex('m') . '. Para evaluar una expresión se respeta la jerarquía: paréntesis, NOT, AND y al final OR.</p>'),
        tarjeta('ctx', 'Cómo escribir expresiones en esta página', lista(['NOT: apóstrofo <code>A\'</code> o <code>!A</code>', 'AND: <code>A·B</code>, <code>A*B</code> o <code>AB</code>', 'OR: <code>A+B</code>', 'XOR: <code>A^B</code>', 'Paréntesis: <code>(A+B)\'</code>'])),
      ], 3) .
      ejemplo('ej-tv', 'Ejemplo interactivo: de la expresión a la tabla y al circuito', 'Escribe una expresión. Los pasos calculan las columnas intermedias de la tabla de verdad y dibujan el circuito. Después usa los interruptores para probarlo. Tu expresión se guarda.',
        [campo('f', 'F =', "A'B + AC'", 'text', ['ancho' => '22ch'])], '<div id="tv-fig"></div><div class="entradas-bool" id="tv-sw"></div>' . svg('Circuito de la expresión', '0 0 640 260', 'mx-fig', ' id="tv-circ"'), consulta('ayuda-f', 'Ayuda: cómo escribir una expresión', 'bi-question-circle', '<p>Escribe la función con letras y operadores del teclado. Los espacios no importan. Se admiten <b>hasta 4 variables</b> (16 filas).</p>' . tabla(['Para', 'Escribe', 'Ejemplo', 'Se lee'], [['Variable', 'una letra de A a Z (las minúsculas se convierten en mayúsculas)', '<code>A</code>, <code>b</code>', 'A, B'], ['NOT (negación)', 'apóstrofo <b>después</b> de la variable o del paréntesis; también <code>!</code>, <code>~</code> o <code>¬</code> <b>antes</b>', '<code>A\'</code>, <code>(A+B)\'</code>, <code>!A</code>', tex('\\overline{A}') . ', ' . tex('\\overline{A+B}')], ['AND (producto)', 'escribe las letras juntas o usa <code>·</code> <code>*</code> <code>&amp;</code> <code>.</code>', '<code>AB</code>, <code>A*B</code>', tex('A\\cdot B')], ['OR (suma)', '<code>+</code> o <code>|</code>', '<code>A+B</code>', tex('A+B')], ['XOR', '<code>^</code> o <code>⊕</code>', '<code>A^B</code>', tex('A\\oplus B')], ['Constantes', '<code>0</code> y <code>1</code>', '<code>A+1</code>', tex('A+1')], ['Agrupar', 'paréntesis', '<code>(A+B)C</code>', tex('(A+B)\\cdot C')]]) . '<p><b>Orden de las operaciones:</b> primero NOT, luego AND, después XOR y al final OR. Así, <code>A+BC</code> significa ' . tex('A+(B\\cdot C)') . '; si quieres sumar primero, escribe <code>(A+B)C</code>.</p>' . '<p class="mb-1"><b>Expresiones válidas:</b> <code>A\'B + AC\'</code> · <code>(A+B)C</code> · <code>(AB)\'</code> · <code>A^B^C</code> · <code>!A + B</code></p>' . tabla(['Si escribes', 'La página responde', 'Corrígelo así'], [['<code>A+</code>', 'La expresión está incompleta', 'agrega lo que falta: <code>A+B</code>'], ['<code>(A+B</code>', 'Falta cerrar un paréntesis', '<code>(A+B)</code>'], ['<code>A=B</code>', 'Sobra un símbolo (cerca de «=B»)', 'el signo = no es un operador; escribe solo el lado derecho de F'], ['<code>A2</code>', 'Sobra un símbolo (cerca de «2»)', 'solo se admiten las constantes 0 y 1'], ['<code>A..B</code>', 'Símbolo no válido (cerca de «.B»)', 'un solo operador: <code>A.B</code>'], ['<code>ABCDE</code>', 'Usa a lo más 4 variables', 'quita variables']]), 'Ayuda para escribir') . '<p class="mb-2"><button type="button" class="btn-lab btn-lab--sec" data-bs-toggle="modal" data-bs-target="#cons-ayuda-f" aria-haspopup="dialog"><i class="bi bi-question-circle" aria-hidden="true"></i> ¿Cómo escribo la expresión?</button></p>', '',
        [["A'B + AC'", ['f' => "A'B + AC'"]], ['(A+B)·C', ['f' => '(A+B)C']], ["(AB)'", ['f' => "(AB)'"]], ['A ⊕ B ⊕ C', ['f' => 'A^B^C']]], 'Construir tabla');
    return leccion('a4', '4. Función booleana', $C2, '4', $a, 4, null, 'Concepto · Expresión algebraica · Tabla de verdad') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-7/converting-truth-tables-boolean-expressions/', 'Converting Truth Tables into Boolean Expressions'), $aac('chpt-7/boolean-arithmetic/', 'Boolean Arithmetic'), F('nequiz')]);
  },
],

/* ===================== 2.8 ===================== */
'CIB1-U2-T08' => [
  'sub' => 'Entradas → ▇ → Salida', 'sub_aria' => 'Entradas, caja negra y salida',
  'cuerpo' => function () use ($C1, $aac, $fTI) {
    /* Modal de consulta: hojas de datos de los CI de compuertas (pines verificados en TI) */
    $chips = [['00', 'NAND'], ['02', 'NOR'], ['04', 'NOT'], ['08', 'AND'], ['32', 'OR'], ['86', 'XOR']];
    $ds = consulta('ds', 'Datasheets: compuertas en circuitos integrados', 'bi-cpu',
      '<p>Una caja negra digital se construye con <b>circuitos integrados</b> (CI). Cada CI de la familia TTL 74LS trae varias compuertas iguales en un encapsulado <b>DIP de 14 pines</b>, vistos desde arriba con la muesca hacia arriba: los pines se cuentan del 1 al 7 bajando por la izquierda y del 8 al 14 subiendo por la derecha.</p>' .
      '<div class="ds-chips" role="group" aria-label="Elige el circuito integrado">' . implode('', array_map(function ($c) { return '<button type="button" class="btn-lab btn-lab--sec ds-chip" data-ds="' . $c[0] . '" aria-pressed="false">74LS' . $c[0] . ' · ' . $c[1] . '</button>'; }, $chips)) . '</div>' .
      '<p class="mx-nota">Toca un pin de <b>entrada</b> (A o B) en el dibujo, o su botón debajo, para cambiarlo entre 0 y 1; las salidas (Y) se calculan solas. Verde = 1 (alto), gris = 0 (bajo).</p>' .
      svg('Vista superior del circuito integrado con sus pines y compuertas internas', '0 0 640 410', 'mx-fig ds-svg', ' id="ds-svg"') . '<div class="entradas-bool" id="ds-sw" role="group" aria-label="Entradas del circuito integrado"></div>' .
      '<p class="lab-msg" id="ds-info" aria-live="polite"></p>' .
      tabla(['Dato', 'Valor (SN74LS)', 'Qué significa'], [
        ['Alimentación ' . tex('V_{CC}'), 'pin 14 · 5 V nominal (4.75 a 5.25 V)', 'fuera de ese rango el fabricante no garantiza el funcionamiento'],
        ['Tierra GND', 'pin 7', 'referencia de 0 V; se conecta al negativo de la fuente'],
        ['Entrada en alto ' . tex('V_{IH}'), 'mínimo 2 V', 'el CI lo lee como 1'],
        ['Entrada en bajo ' . tex('V_{IL}'), 'máximo 0.8 V', 'el CI lo lee como 0'],
      ]) .
      '<p class="cita">Distribución de pines tomada de las hojas de datos de Texas Instruments: ' . $fTI('sn74ls00', 'SN74LS00') . ' ' . $fTI('sn74ls02', 'SN74LS02') . ' ' . $fTI('sn74ls04', 'SN74LS04') . ' ' . $fTI('sn74ls08', 'SN74LS08') . ' ' . $fTI('sn74ls32', 'SN74LS32') . ' ' . $fTI('sn74ls86a', 'SN74LS86A') . '</p>', 'Datasheets');
    $a = $ds . st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Modelo de caja negra', '<p>Se estudia un sistema solo por su <b>comportamiento</b>: qué salida produce para cada entrada, sin conocer (todavía) su interior. En un sistema digital, ese comportamiento se registra en una <b>tabla de verdad</b> y de ella se obtiene la <b>función booleana</b>.</p>'),
        tarjeta('def', 'Metodología de solución', '<ol class="mb-0"><li>Leer el problema e identificar <b>entradas</b> y <b>salidas</b>.</li><li>Asignar una <b>variable booleana</b> a cada una y decir qué significa 0 y 1.</li><li>Llenar la <b>tabla de verdad</b> con todas las combinaciones.</li><li>Obtener la <b>función</b> (suma de productos) y <b>simplificarla</b>.</li><li>Dibujar el <b>circuito</b> y comprobarlo.</li></ol>'),
        tarjeta('ctx', 'Funciones equivalentes', '<p class="mb-0">Dos expresiones son <b>equivalentes</b> si tienen la misma tabla de verdad. La reducción busca la expresión equivalente con menos compuertas: el circuito es más barato y sencillo.</p>', $aac('chpt-7/boolean-algebraic-identities/', 'Boolean Algebraic Identities')),
      ], 3) .
      '<p class="mb-3"><button type="button" class="btn-lab btn-lab--sec" data-bs-toggle="modal" data-bs-target="#cons-ds" aria-haspopup="dialog"><i class="bi bi-cpu" aria-hidden="true"></i> ¿Qué hay dentro de un chip? Ver datasheets</button></p>' .
      explora('lab-caja', 'La caja negra misteriosa', '<p>Hay una función escondida. Cambia las entradas, observa la salida y completa la tabla. Cuando creas saber cuál es, escribe la expresión y compruébala.</p><div class="entradas-bool" id="caja-sw"></div>' . svg('Caja negra con sus entradas y su salida', '0 0 640 220', 'mx-fig', ' id="caja-svg"') . '<div id="caja-tabla"></div><form class="lab-form" id="caja-form" novalidate><label for="caja-f">Tu expresión F =<input id="caja-f" type="text" autocomplete="off" spellcheck="false" placeholder="por ejemplo AB + C"></label><button type="submit" class="btn-lab">Comprobar</button><button type="button" class="btn-lab btn-lab--sec" id="caja-nueva">Otra caja</button></form><p class="lab-msg" id="caja-msg" role="alert"></p>') .
      ejemplo('ej-cn', 'Ejemplo interactivo: del problema a la función', 'Elige un problema. Los pasos aplican la metodología de caja negra hasta obtener la función y su simplificación. Tu elección se guarda.',
        [campo('p', 'Problema', [['alarma', 'Alarma: suena si está armada y (puerta abierta o movimiento)'], ['votacion', 'Votación de 3 jueces: se aprueba con mayoría'], ['lampara', 'Lámpara solar: enciende si es de noche y la batería tiene carga'], ['bomba', 'Bomba de agua: funciona si la cisterna tiene agua y el tinaco no está lleno']], 'select')],
        '<div id="cn-fig"></div>', '', '', null, 'Resolver');
    return leccion('a5', '5. Caja negra', $C1, '5', $a, 5, null, 'Metodología de solución de problemas') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-7/converting-truth-tables-boolean-expressions/', 'Converting Truth Tables into Boolean Expressions'), $aac('chpt-7/boolean-algebraic-identities/', 'Boolean Algebraic Identities'), $fTI('sn74ls00', 'SN74LS00 (distribución de pines DIP-14)'), F('nequiz')]);
  },
],

/* ===================== 2.9 ===================== */
'CIB1-U2-T09' => [
  'sub' => 'F = Σm(…)', 'sub_aria' => 'F es la suma de mintérminos',
  'cuerpo' => function () use ($C3, $aac) {
    $a = '<div class="setdef">' . tex('F(A,B,C)=\\sum m(1,3,6)=\\overline{A}\\,\\overline{B}C+\\overline{A}BC+AB\\overline{C}', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Mintérmino', '<p>Es un <b>producto</b> (AND) en el que aparecen <b>todas</b> las variables, cada una una sola vez, normal o negada. Cada fila de la tabla tiene un mintérmino: la variable va <b>sin negar si vale 1</b> y <b>negada si vale 0</b>. Ese producto vale 1 solo en esa fila. Se nombra ' . tex('m_k') . ', con ' . tex('k') . ' el número de la fila.</p>', $aac('chpt-7/converting-truth-tables-boolean-expressions/', 'Converting Truth Tables into Boolean Expressions')),
        tarjeta('def', 'Suma de productos (forma canónica)', '<p>La función es la <b>suma</b> (OR) de los mintérminos de las filas donde ' . tex('F=1') . '. Se abrevia ' . tex('F=\\sum m(\\dots)') . '. Siempre existe y es única para cada tabla.</p>'),
        tarjeta('ctx', 'Ejemplo del programa: una lámpara', '<p class="mb-0">Sea ' . tex('a') . ' = la batería tiene carga y ' . tex('b') . ' = hay presencia. Si la lámpara debe encender solo cuando hay presencia y carga, la única fila con ' . tex('F=1') . ' es ' . tex('a=1,b=1') . ': ' . tex('F=\\sum m(3)=ab') . '.</p>'),
      ], 3) .
      ejemplo('ej-sop', 'Ejemplo interactivo: de la tabla de verdad a la suma de productos', 'Elige el número de variables y marca en qué filas la salida vale 1 (o escribe los números de fila). Los pasos escriben cada mintérmino y la expresión canónica. Tus datos se guardan.',
        [campo('n', 'Variables', [['3', '3 (A, B, C)'], ['2', '2 (A, B)'], ['4', '4 (A, B, C, D)']], 'select'), campo('m', 'Filas con F = 1 (separa con comas)', '1, 3, 6', 'text', ['ancho' => '18ch'])],
        '<div id="sop-tabla"></div>', '', '', [['Σm(1,3,6)', ['n' => '3', 'm' => '1, 3, 6']], ['Lámpara Σm(3)', ['n' => '2', 'm' => '3']], ['Mayoría Σm(3,5,6,7)', ['n' => '3', 'm' => '3, 5, 6, 7']]], 'Obtener función');
    return leccion('a5', '5. Suma de productos', $C3, '5', $a, 5, null, 'Mintérminos · Forma canónica') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-7/converting-truth-tables-boolean-expressions/', 'Converting Truth Tables into Boolean Expressions'), F('nequiz')]);
  },
],

/* ===================== 2.10 ===================== */
'CIB1-U2-T10' => [
  'sub' => 'AB + AB′ = A', 'sub_aria' => 'A por B más A por B negada es igual a A',
  'cuerpo' => function () use ($C3, $aac) {
    $a = '<div class="setdef">' . tex('XY+X\\overline{Y}=X(Y+\\overline{Y})=X\\cdot 1=X', true) . '<p class="mb-0 text-center small">la regla de oro: dos productos que solo difieren en una variable se combinan y esa variable desaparece</p></div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Simplificar', '<p>Es transformar la suma de productos en una <b>expresión equivalente</b> con menos términos y menos literales, aplicando postulados y teoremas (distributiva, complemento, identidad, idempotencia, absorción, De Morgan). Menos literales significa menos compuertas.</p>', $aac('chpt-7/boolean-rules-for-simplification/', 'Boolean Rules for Simplification')),
        tarjeta('def', 'Estrategia', lista(['Agrupa términos que comparten factores y saca factor común (distributiva).', 'Usa ' . tex('X+\\overline{X}=1') . ' y ' . tex('X\\cdot 1=X') . '.', 'Si un término se usa dos veces, duplícalo: ' . tex('X=X+X') . ' (idempotencia).', 'Elimina términos absorbidos: ' . tex('X+XY=X') . '.', 'Comprueba siempre con la tabla de verdad.'])),
      ]) .
      ejemplo('ej-simp', 'Ejemplo interactivo: simplificación paso a paso', 'Elige un ejemplo. Cada paso indica la ley aplicada. Al final, la tabla de verdad confirma que la expresión simplificada es equivalente. Tu elección se guarda.',
        [campo('e', 'Ejemplo', [['e1', 'Σm(1,3,6,7) con 3 variables'], ['e2', 'Σm(3,5,6,7): mayoría'], ['e3', 'Σm(0,1,2,3,7)'], ['e4', 'Σm(2,3,6,7)']], 'select')], '<div id="simp-fig"></div>', '', '', null, 'Simplificar') .
      explora('lab-equiv', 'Comprobador de equivalencia', '<p>Escribe dos expresiones. La página compara sus tablas de verdad fila por fila.</p><form class="lab-form" id="eq-form" novalidate><label for="eq-1">Expresión 1<input id="eq-1" type="text" value="A\'BC + AB\'C + ABC\' + ABC" autocomplete="off" spellcheck="false"></label><label for="eq-2">Expresión 2<input id="eq-2" type="text" value="AB + AC + BC" autocomplete="off" spellcheck="false"></label><button type="submit" class="btn-lab">Comparar</button></form><p class="lab-msg" id="eq-msg" role="alert"></p><div id="eq-tabla"></div>');
    return leccion('a5', '5. Simplificación', $C3, '5', $a, 5, null, 'Postulados y teoremas · Funciones equivalentes') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-7/boolean-rules-for-simplification/', 'Boolean Rules for Simplification'), $aac('chpt-7/circuit-simplification-examples/', 'Circuit Simplification Examples'), F('nequiz')]);
  },
],

/* ===================== 2.11 ===================== */
'CIB1-U2-T11' => [
  'sub' => '00 · 01 · 11 · 10', 'sub_aria' => 'Código Gray: cero cero, cero uno, uno uno, uno cero',
  'cuerpo' => function () use ($C3, $C1, $aac, $fKarn) {
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Mapa de Karnaugh', '<p>Maurice Karnaugh (Laboratorios Bell, 1953) propuso acomodar la tabla de verdad en una cuadrícula donde las filas y columnas siguen el <b>código Gray</b> (00, 01, 11, 10): dos celdas vecinas difieren en <b>una sola variable</b>. Así la regla ' . tex('XY+X\\overline{Y}=X') . ' se aplica «a simple vista».</p>', $fKarn),
        tarjeta('def', 'Reglas para agrupar', lista(['Se agrupan solo unos (y, si se quiere, condiciones indiferentes X).', 'Los grupos son rectángulos de <b>1, 2, 4, 8 o 16</b> celdas (potencias de 2).', 'Los grupos deben ser <b>lo más grandes posible</b> y usar los <b>menos posibles</b>.', 'Los bordes se tocan: el mapa «da la vuelta» (izquierda con derecha, arriba con abajo).', 'Cada grupo da un producto: se quedan solo las variables que <b>no cambian</b> dentro del grupo.']), $aac('chpt-8/introduction-to-karnaugh-mapping/', 'Introduction to Karnaugh Mapping')),
      ]) .
      ejemplo('ej-km', 'Ejemplo interactivo: simplifica con el mapa', 'Escribe los mintérminos (y, si hay, las condiciones indiferentes). Los pasos acomodan los unos en el mapa, forman los grupos uno por uno y escriben la expresión mínima. Tus datos se guardan.',
        [campo('n', 'Variables', [['4', '4 (A, B, C, D)'], ['3', '3 (A, B, C)'], ['2', '2 (A, B)']], 'select'), campo('m', 'Mintérminos', '0, 2, 5, 7, 8, 10, 13, 15', 'text', ['ancho' => '22ch']), campo('x', 'Indiferentes (opcional)', '', 'text', ['ancho' => '12ch'])],
        '<div id="km-fig"></div>', '', '', [['Esquinas y centro', ['n' => '4', 'm' => '0, 2, 5, 7, 8, 10, 13, 15', 'x' => '']], ['Mayoría', ['n' => '3', 'm' => '3, 5, 6, 7', 'x' => '']], ['Con indiferentes', ['n' => '4', 'm' => '1, 3, 7, 11, 15', 'x' => '0, 2, 5']], ['BCD > 4', ['n' => '4', 'm' => '5, 6, 7, 8, 9', 'x' => '10, 11, 12, 13, 14, 15']]], 'Simplificar') .
      actividad('act-km', '<p>Toca las celdas para cambiar su valor (0 → 1 → X → 0). El mapa se resuelve al instante.</p><div class="mx-chips" role="group" aria-label="Variables"><button type="button" class="mbtn" data-kn="2" style="--c:#00838F">2 variables</button><button type="button" class="mbtn" data-kn="3" style="--c:#00838F">3 variables</button><button type="button" class="mbtn on" data-kn="4" style="--c:#00838F">4 variables</button></div><div id="km-edit"></div><div class="mx-resumen" id="km-edit-res" aria-live="polite"></div>');
    return leccion('a5', '5. Mapas de Karnaugh', $C3, '5', $a, 5, null, 'Código Gray · Agrupaciones · Expresión mínima') .
      ejercicios() . fuentes([F('prog'), $fKarn, $aac('chpt-8/introduction-to-karnaugh-mapping/', 'Introduction to Karnaugh Mapping'), $aac('chpt-8/larger-4-variable-karnaugh-maps/', 'Larger 4-variable Karnaugh Maps'), $aac('chpt-8/dont-care-cells-karnaugh-map/', 'Don\'t Care Cells in the Karnaugh Map'), F('nequiz')]);
  },
],

/* ===================== 2.12 ===================== */
'CIB1-U2-T12' => [
  'sub' => 'Problema → Tabla → Función → Compuertas → Protoboard', 'sub_aria' => 'Del problema a la tabla, la función, las compuertas y la protoboard',
  'cuerpo' => function () use ($C5, $aac, $fTI) {
    $chips = tabla(['Circuito integrado', 'Contiene', 'Patas'], [
      ['74LS08', '4 compuertas AND de 2 entradas', 'Compuerta 1: entradas 1 y 2 → salida 3; 2: 4, 5 → 6; 3: 9, 10 → 8; 4: 12, 13 → 11'],
      ['74LS32', '4 compuertas OR de 2 entradas', 'Igual distribución que el 74LS08'],
      ['74LS86', '4 compuertas XOR de 2 entradas', 'Igual distribución que el 74LS08'],
      ['74LS00', '4 compuertas NAND de 2 entradas', 'Igual distribución que el 74LS08'],
      ['74LS04', '6 inversores NOT', '1 → 2; 3 → 4; 5 → 6; 9 → 8; 11 → 10; 13 → 12'],
    ]) . '<p class="mx-nota">En todos: pata 14 = ' . tex('V_{CC}') . ' (+5 V) y pata 7 = GND (tierra). La muesca indica dónde está la pata 1.</p>';
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Elementos de implementación', lista(['<b>Circuito eléctrico:</b> camino cerrado por donde circula corriente desde la fuente (5 V para TTL) hasta tierra.', '<b>Interruptor:</b> da el valor de cada entrada; con una resistencia a tierra (<i>pull-down</i>) la entrada vale 0 cuando está abierto.', '<b>Compuerta lógica:</b> realiza la operación; viene dentro de un circuito integrado (CI).', '<b>Cables, resistencias y LED:</b> el LED muestra la salida y su resistencia limita la corriente.', '<b>Etapa de potencia:</b> un transistor o relevador que permite que la salida débil de la compuerta controle una carga grande (motor, foco).', '<b>Circuito lógico:</b> el conjunto de compuertas conectadas que realiza la función.']), $aac('chpt-3/digital-signals-gates/', 'Digital Signals and Gates')),
        tarjeta('def', 'Metodología', '<ol class="mb-0"><li>Plantear el problema e identificar entradas y salidas.</li><li>Tabla de verdad.</li><li>Función (suma de productos) y simplificación.</li><li>Diagrama lógico.</li><li>Elegir los CI y asignar patas (diagrama de conexiones).</li><li>Armar en la protoboard: alimentación primero, luego compuertas, entradas y salida.</li><li>Probar todas las filas de la tabla.</li></ol>'),
        tarjeta('alerta', 'Resistencia del LED', '<p class="mb-0">Por la ley de Ohm, ' . tex('R=\\dfrac{V_{fuente}-V_{LED}}{I}') . '. Con 5 V, un LED rojo de unos 2 V y 15 mA: ' . tex('R=\\dfrac{5-2}{0.015}=200\\,\\Omega') . '; se usa el valor comercial superior (220 Ω). Consulta el anexo de circuitos eléctricos.</p>'),
      ], 3) .
      st('Circuitos integrados TTL más usados') . $chips . '<p class="cita">' . $fTI('sn74ls08', 'SN74LS08') . ' ' . $fTI('sn74ls32', 'SN74LS32') . ' ' . $fTI('sn74ls04', 'SN74LS04') . ' ' . $fTI('sn74ls86a', 'SN74LS86A') . '</p>' .
      ejemplo('ej-impl', 'Ejemplo interactivo: de la expresión a la lista de material', 'Escribe una función simplificada. Los pasos la descomponen en compuertas de 2 entradas, calculan cuántos circuitos integrados se necesitan y proponen las conexiones. Prueba el circuito con los interruptores. Tu expresión se guarda.',
        [campo('f', 'F =', "AB + A'C", 'text', ['ancho' => '22ch'])], '<div class="entradas-bool" id="impl-sw"></div>' . svg('Circuito de la expresión', '0 0 640 260', 'mx-fig', ' id="impl-circ"') . '<div id="impl-fig"></div>', '', '', [["AB + A'C", ['f' => "AB + A'C"]], ['Alarma A(P+M)', ['f' => 'A(P+M)']], ['Semisumador S = A⊕B', ['f' => 'A^B']]], 'Planear circuito');
    return leccion('a6', '6. Implementación', $C5, '6', $a, 6, null, 'Etapa de potencia · Interruptor · Compuertas · Cables, resistencias y LED') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-3/digital-signals-gates/', 'Digital Signals and Gates'), $fTI('sn74ls08', 'SN74LS08 (cuádruple AND)'), $fTI('sn74ls32', 'SN74LS32 (cuádruple OR)'), $fTI('sn74ls04', 'SN74LS04 (séxtuple inversor)'), $fTI('sn74ls86a', 'SN74LS86A (cuádruple XOR)'), $fTI('sn74ls00', 'SN74LS00 (cuádruple NAND)'), 'Anexo A.1 de esta asignatura: <a href="anexo-01-circuitos-electricos.html">Circuitos eléctricos básicos</a>.', F('nequiz')]);
  },
],

/* ===================== 2.13 ===================== */
'CIB1-U2-T13' => [
  'sub' => 'S = A ⊕ B · C = A · B', 'sub_aria' => 'Semisumador: la suma es A XOR B y el acarreo es A AND B',
  'cuerpo' => function () use ($C5, $aac, $fTink) {
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Semisumador (half adder)', '<p>Suma dos bits ' . tex('A') . ' y ' . tex('B') . '. Su tabla da dos salidas: ' . tex('S=A\\oplus B') . ' (suma) y ' . tex('C=A\\cdot B') . ' (acarreo). Se arma con una XOR (74LS86) y una AND (74LS08).</p>', $aac('chpt-9/half-adder/', 'Half-Adder')),
        tarjeta('def', 'Sumador completo (full adder)', '<p>Suma tres bits: ' . tex('A') . ', ' . tex('B') . ' y el acarreo de entrada ' . tex('C_{in}') . '.</p>' . tex('S=A\\oplus B\\oplus C_{in}\\qquad C_{out}=AB+C_{in}(A\\oplus B)', true) . '<p class="mb-0">Se forma con <b>dos semisumadores y una OR</b>.</p>', $aac('chpt-9/full-adder/', 'Full-Adder')),
        tarjeta('def', 'Semirrestador y restador completo', '<p>Restan ' . tex('A-B') . ': la diferencia es ' . tex('D=A\\oplus B') . ' y el préstamo ' . tex('B_{out}=\\overline{A}B') . '. El restador completo incluye el préstamo de entrada: ' . tex('D=A\\oplus B\\oplus B_{in}') . ', ' . tex('B_{out}=\\overline{A}B+\\overline{(A\\oplus B)}\\,B_{in}') . '.</p>'),
        tarjeta('ctx', 'Construcción o simulación', '<p class="mb-0">Puedes armarlo en la protoboard o simularlo en ' . enlace('https://www.tinkercad.com/circuits', 'Tinkercad Circuits') . ', que incluye los CI 74LS08, 74LS32 y 74LS86, interruptores DIP, resistencias y LED.</p>', $fTink),
      ]) .
      explora('lab-sum', 'Simulador: semisumador, sumador completo y restadores', '<div class="mx-chips" role="group" aria-label="Circuito"><button type="button" class="mbtn on" data-c="hs" style="--c:#EF6C00">Semisumador</button><button type="button" class="mbtn" data-c="fs" style="--c:#EF6C00">Sumador completo</button><button type="button" class="mbtn" data-c="hr" style="--c:#7B3FA0">Semirrestador</button><button type="button" class="mbtn" data-c="fr" style="--c:#7B3FA0">Restador completo</button></div><div class="entradas-bool" id="sum-sw"></div><div class="mx-grid2"><div>' . svg('Circuito de la primera salida', '0 0 640 260', 'mx-fig', ' id="sum-c1"') . '</div><div>' . svg('Circuito de la segunda salida', '0 0 640 260', 'mx-fig', ' id="sum-c2"') . '</div></div><div id="sum-tabla"></div>') .
      ejemplo('ej-proto', 'Ejemplo interactivo: guía de armado en la protoboard', 'Elige el circuito. Los pasos indican, en orden, qué conectar y en qué patas, como en una práctica de laboratorio. Tu elección se guarda.',
        [campo('c', 'Circuito', [['hs', 'Semisumador (74LS86 + 74LS08)'], ['fs', 'Sumador completo (74LS86 + 74LS08 + 74LS32)']], 'select')], '', '', '', null, 'Ver guía');
    return leccion('a6', '6. Construcción o simulación', $C5, '6', $a, 6, null, 'Semisumadores · Sumadores completos · Restadores') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-9/half-adder/', 'Half-Adder'), $aac('chpt-9/full-adder/', 'Full-Adder'), $fTink, F('nequiz')]);
  },
],

/* ===================== 2.14 ===================== */
'CIB1-U2-T14' => [
  'sub' => 'FA → FA → FA → FA', 'sub_aria' => 'Cuatro sumadores completos conectados en cadena',
  'cuerpo' => function () use ($C5, $aac) {
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'De lo simple a lo complejo', '<p>Un circuito complejo se diseña <b>reutilizando bloques</b> ya probados: dos semisumadores y una OR forman un sumador completo; ' . tex('n') . ' sumadores completos en cadena forman un <b>sumador de ' . tex('n') . ' bits</b> (sumador con acarreo en cascada, <i>ripple carry</i>): el acarreo de salida de cada etapa es el acarreo de entrada de la siguiente.</p>', $aac('chpt-9/full-adder/', 'Full-Adder')),
        tarjeta('def', 'Restador con el mismo sumador', '<p>Para calcular ' . tex('A-B') . ' se suma el complemento a dos: cada bit de ' . tex('B') . ' pasa por una XOR con una señal de control ' . tex('M') . ' y el primer acarreo de entrada es ' . tex('M') . '. Con ' . tex('M=0') . ' suma; con ' . tex('M=1') . ' resta.</p>' . tex('A-B=A+\\overline{B}+1', true)),
        tarjeta('ctx', 'Costo y rapidez', '<p class="mb-0">Un sumador de 4 bits usa 4 sumadores completos. El acarreo debe atravesar todas las etapas, por eso los sumadores comerciales (como el 74LS283) usan acarreo anticipado para ser más rápidos.</p>'),
      ], 3) .
      ejemplo('ej-rca', 'Ejemplo interactivo: sumador y restador de 4 bits', 'Escribe dos números de 4 bits y elige sumar o restar. Los pasos recorren las etapas del sumador en cadena, de la menos significativa a la más significativa. Tus datos se guardan.',
        [campo('a', 'A (4 bits)', '1011', 'text', ['ancho' => '8ch', 'maxlength' => '4']), campo('b', 'B (4 bits)', '0110', 'text', ['ancho' => '8ch', 'maxlength' => '4']), campo('m', 'Operación (M)', [['0', 'Sumar (M = 0)'], ['1', 'Restar (M = 1)']], 'select')],
        svg('Sumador de cuatro bits en cadena', '0 0 640 240', 'mx-fig', ' id="rca-svg"') . '<div id="rca-fig"></div>', '', '', [['11 + 6', ['a' => '1011', 'b' => '0110', 'm' => '0']], ['13 − 5', ['a' => '1101', 'b' => '0101', 'm' => '1']], ['15 + 1', ['a' => '1111', 'b' => '0001', 'm' => '0']]], 'Calcular');
    return leccion('a6', '6. Circuitos complejos', $C5, '6', $a, 6, null, 'Semisumador → sumador completo → sumador de n bits · Restador') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-9/half-adder/', 'Half-Adder'), $aac('chpt-9/full-adder/', 'Full-Adder'), 'Texas Instruments. ' . enlace('https://www.ti.com/lit/ds/symlink/sn74ls283.pdf', 'Hoja de datos SN74LS283 (sumador binario de 4 bits)') . '.', F('nequiz')]);
  },
],

/* ===================== 2.15 ===================== */
'CIB1-U2-T15' => [
  'sub' => 'Y · O · NO ⇄ AND · OR · NOT', 'sub_aria' => 'Y, O y NO corresponden a AND, OR y NOT',
  'cuerpo' => function () use ($C1, $fBoole) {
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Proposición lógica', '<p>Es un enunciado que es <b>verdadero o falso</b>, pero no ambos: «18 es mayor que 15» (V), «hoy llueve» (depende). Las proposiciones se representan con <b>variables booleanas</b> y se combinan con conectivos.</p>', $fBoole),
        tarjeta('def', 'Conectivos y operadores', tabla(['Lógica', 'Álgebra de Boole', 'PSeInt', 'Java'], [['negación ¬p («no»)', tex('\\overline{p}'), '<code>NO p</code> / <code>~p</code>', '<code>!p</code>'], ['conjunción p ∧ q («y»)', tex('p\\cdot q'), '<code>p Y q</code> / <code>p &amp; q</code>', '<code>p &amp;&amp; q</code>'], ['disyunción p ∨ q («o»)', tex('p+q'), '<code>p O q</code> / <code>p | q</code>', '<code>p || q</code>']])),
        tarjeta('ctx', 'Toma de decisiones', '<p class="mb-0">Un programa decide con una <b>condición</b>: una expresión booleana. «Puede votar si tiene 18 años o más <b>y</b> tiene credencial» se escribe ' . tex('p\\cdot q') . ' en álgebra de Boole, <code>edad &gt;= 18 Y credencial</code> en PSeInt y <code>edad &gt;= 18 &amp;&amp; credencial</code> en Java.</p>'),
      ], 3) .
      codigo(2, 'Votar.psc — decisión con una proposición compuesta', 'Algoritmo Votar
	Definir edad Como Entero
	Definir credencial Como Logico
	Escribir "¿Cuántos años tienes?"
	Leer edad
	Escribir "¿Tienes credencial? (Verdadero/Falso)"
	Leer credencial
	Si edad >= 18 Y credencial Entonces
		Escribir "Puedes votar"
	SiNo
		Escribir "No puedes votar"
	FinSi
FinAlgoritmo', '¿Cuántos años tienes?
> 19
¿Tienes credencial? (Verdadero/Falso)
> Verdadero
Puedes votar', 'pseudo') .
      ejemplo('ej-prop', 'Ejemplo interactivo: evalúa una proposición compuesta', 'Elige una situación y escribe los datos. Los pasos traducen el enunciado a variables booleanas, a álgebra de Boole, a PSeInt y a Java, y lo evalúan. Tus datos se guardan.',
        [campo('s', 'Situación', [['voto', 'Votar: edad ≥ 18 Y tiene credencial'], ['beca', 'Beca: promedio ≥ 9 O (promedio ≥ 8 Y NO adeuda materias)'], ['cine', 'Cine: NO es menor de edad O viene con adulto']], 'select'), campo('x', 'Edad o promedio', '17', 'number', ['step' => '0.1']), campo('y', '¿Credencial / adeuda / con adulto?', [['1', 'Sí (Verdadero)'], ['0', 'No (Falso)']], 'select')],
        '<div id="prop-fig"></div>', '', '', null, 'Evaluar');
    return leccion('a7', '7. Proposiciones lógicas', $C1, '7', $a, 7, null, 'Proposiciones · Variables booleanas · Toma de decisiones') .
      ejercicios() . fuentes([F('prog'), $fBoole, F('pseint'), 'Oracle. ' . enlace('https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html', '«Equality, Relational, and Conditional Operators»') . ', <i>The Java Tutorials</i>.', F('nequiz')]);
  },
],
];
