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

/* figura de compuerta para los catálogos (la dibuja motor-cib) */
$gate = function ($t) { return '<svg class="mx-fig gate-mini" viewBox="0 0 128 70" role="img" aria-label="Símbolo de la compuerta ' . $t . '" data-gate="' . $t . '"></svg>'; };

/* Hojas de datos (G49): un solo modal para 2.6, 2.8 y 2.12; js/labs/cib1-u2.js. $ini = CI que se muestra al abrir */
$dsModal = function ($ini) use ($fTI) {
    /* Modal de consulta: hojas de datos de los CI de compuertas (pines verificados en TI) */
    $chips = [['00', 'NAND'], ['02', 'NOR'], ['04', 'NOT'], ['08', 'AND'], ['32', 'OR'], ['86', 'XOR']];
    return consulta('ds', 'Datasheets: compuertas en circuitos integrados', 'bi-cpu',
      '<p>Una caja negra digital se construye con <b>circuitos integrados</b> (CI). Cada CI de la familia TTL 74LS trae varias compuertas iguales en un encapsulado <b>DIP de 14 pines</b>, vistos desde arriba con la muesca hacia arriba: los pines se cuentan del 1 al 7 bajando por la izquierda y del 8 al 14 subiendo por la derecha.</p>' .
      '<div class="ds-chips" data-ini="' . $ini . '" role="group" aria-label="Elige el circuito integrado">' . implode('', array_map(function ($c) { return '<button type="button" class="btn-lab btn-lab--sec ds-chip" data-ds="' . $c[0] . '" aria-pressed="false">74LS' . $c[0] . ' · ' . $c[1] . '</button>'; }, $chips)) . '</div>' .
      '<p class="mx-nota">Toca un pin de <b>entrada</b> (A o B) en el dibujo, o su botón debajo, para cambiarlo entre 0 y 1; las salidas (Y) se calculan solas. Verde = 1 (alto), gris = 0 (bajo).</p>' .
      svg('Vista superior del circuito integrado con sus pines y compuertas internas', '0 0 720 420', 'mx-fig ds-svg', ' id="ds-svg"') . '<div class="entradas-bool" id="ds-sw" role="group" aria-label="Entradas del circuito integrado"></div>' .
      '<p class="mb-2"><button type="button" class="btn-lab" id="ds-dentro"><i class="bi bi-boxes" aria-hidden="true"></i> Ver por dentro en 3D</button> <a class="btn-lab btn-lab--sec" href="anexo-01-circuitos-electricos.html?pb=t4#protoboard">Conectarlo en la protoboard</a></p><div id="ds-3d" class="mb-3" hidden></div>' .
      '<p class="lab-msg" id="ds-info" aria-live="polite"></p>' .
      tabla(['Dato', 'Valor (SN74LS)', 'Qué significa'], [
        ['Alimentación ' . tex('V_{CC}'), 'pin 14 · 5 V nominal (4.75 a 5.25 V)', 'fuera de ese rango el fabricante no garantiza el funcionamiento'],
        ['Tierra GND', 'pin 7', 'referencia de 0 V; se conecta al negativo de la fuente'],
        ['Entrada en alto ' . tex('V_{IH}'), 'mínimo 2 V', 'el CI lo lee como 1'],
        ['Entrada en bajo ' . tex('V_{IL}'), 'máximo 0.8 V', 'el CI lo lee como 0'],
      ]) .
      '<p class="cita">Distribución de pines tomada de las hojas de datos de Texas Instruments: ' . $fTI('sn74ls00', 'SN74LS00') . ' ' . $fTI('sn74ls02', 'SN74LS02') . ' ' . $fTI('sn74ls04', 'SN74LS04') . ' ' . $fTI('sn74ls08', 'SN74LS08') . ' ' . $fTI('sn74ls32', 'SN74LS32') . ' ' . $fTI('sn74ls86a', 'SN74LS86A') . '</p>', 'Datasheets');
};
$dsBoton = function ($t) { return '<p class="mb-3"><button type="button" class="btn-lab btn-lab--sec" data-bs-toggle="modal" data-bs-target="#cons-ds" aria-haspopup="dialog"><i class="bi bi-cpu" aria-hidden="true"></i> ' . $t . '</button></p>'; };

return [

/* ===================== 2.1 ===================== */
'CIB1-U2-T01' => [
  /* G70 (2026-12-28): estructura de CCH-Docs «conversiones.html» replicada y adaptada (js/labs/cib1-conversiones.js) */
  'css' => ['cib-conversiones.css'], 'js' => ['cib1-conversiones.js'],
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
          "<button type=\"button\" class=\"btn mt-auto bg-b$b shadow-sm fw-bold\" data-cv-modal=\"$b\" aria-haspopup=\"dialog\"><i class=\"bi bi-window-stack me-1\" aria-hidden=\"true\"></i>Ver ejemplo: $nom → los otros 3</button></div></article></div>";
      }
      return $o . '</div>';
    };
    $a = '<div class="setdef">' . tex('N_b = d_{n-1}\\,b^{n-1}+\\dots+d_1\\,b^{1}+d_0\\,b^{0},\\qquad 0\\le d_i<b', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Sistema de numeración posicional', '<p>Un número se escribe con dígitos cuyo valor depende de su <b>posición</b>: cada posición vale una potencia de la <b>base</b> ' . tex('b') . '. El dígito de la derecha es el <b>menos significativo</b> (LSB en binario) y el de la izquierda el <b>más significativo</b> (MSB).</p>', $aac('chpt-1/systems-of-numeration/', 'Systems of Numeration')),
        tarjeta('def', '¿Por qué binario?', '<p class="mb-0">La computadora trabaja en <b>binario</b> porque sus circuitos distinguen dos estados (apagado/encendido). El <b>octal</b> y el <b>hexadecimal</b> abrevian ese binario, y el <b>decimal</b> es el que usamos las personas.</p>'),
        tarjeta('ctx', 'Octal y hexadecimal: abreviaturas del binario', '<p>Como ' . tex('8=2^3') . ' y ' . tex('16=2^4') . ', cada dígito octal equivale exactamente a <b>3 bits</b> y cada dígito hexadecimal a <b>4 bits</b>. Por eso se usan para escribir números binarios largos de forma corta (colores web #FF8800, direcciones de memoria, permisos 755).</p>', $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration')),
        tarjeta('def', 'Métodos de conversión', lista(['<b>Base b → decimal:</b> suma de cada dígito por su peso ' . tex('b^k') . ' (valor posicional).', '<b>Decimal → base b:</b> divisiones sucesivas entre ' . tex('b') . '; los residuos, leídos <b>de abajo hacia arriba</b>, son los dígitos (escalera).', '<b>Binario ↔ octal/hex:</b> agrupar de 3 o de 4 bits desde la derecha.', '<b>Octal ↔ hexadecimal:</b> pasar por binario.']), $aac('chpt-1/decimal-versus-binary-numeration/', 'Decimal versus Binary Numeration') . ' ' . $aac('chpt-1/conversion-from-decimal-numeration/', 'Conversion From Decimal Numeration')),
      ]) .
      '<div class="cv" id="cv">' .
      st('1. Conoce cada sistema', 'nb-conoce') . '<p class="cv-intro">Cada sistema tiene su <b>color</b>, el mismo en toda la página: <span class="nb-chip nb-c2">binario</span> <span class="nb-chip nb-c8">octal</span> <span class="nb-chip nb-c10">decimal</span> <span class="nb-chip nb-c16">hexadecimal</span>. Pulsa el botón de cada tarjeta para abrir un ejemplo completo: ese sistema convertido a los otros tres, con el procedimiento detallado.</p>' .
      $nbCards() .
      st('2. Tabla de equivalencias interactiva', 'cv-tabla') .
      '<div class="nb-eq-ctl"><span class="nb-eq-ctl__l"><i class="bi bi-sliders" aria-hidden="true"></i> Rango:</span><div class="nb-rango" id="cv-rango" role="group" aria-label="Rango de la tabla"><button type="button" class="on" data-max="15" aria-pressed="true">0 – 15</button><button type="button" data-max="31" aria-pressed="false">0 – 31</button><button type="button" data-max="63" aria-pressed="false">0 – 63</button></div><small><i class="bi bi-hand-index" aria-hidden="true"></i> Pasa el cursor por el binario para ver sus pesos. Pulsa una fila para resaltarla.</small></div>' .
      '<div id="cv-eq"></div><p class="nb-lee" id="cv-lee" aria-live="polite"></p>' .
      st('3. Conversor en vivo', 'cv-vivo') .
      '<div class="cv-live"><div class="cv-live__f"><div><label class="form-label fw-semibold" for="cv-live-in">Escribe un número</label><input type="text" id="cv-live-in" class="form-control form-control-lg mono" value="45" autocomplete="off" spellcheck="false" aria-describedby="cv-live-err"></div>' .
      '<div><label class="form-label fw-semibold" for="cv-live-base">Está en base</label><select id="cv-live-base" class="form-select form-select-lg"><option value="10">Decimal (10)</option><option value="2">Binario (2)</option><option value="8">Octal (8)</option><option value="16">Hexadecimal (16)</option></select></div>' .
      '<div class="d-grid"><button type="button" class="btn btn-dark btn-lg" id="cv-live-azar"><i class="bi bi-shuffle me-1" aria-hidden="true"></i>Azar</button></div></div>' .
      '<p id="cv-live-err" class="cv-err small mt-2 mb-0" role="alert"></p><div class="cv-live__res" id="cv-live-res" aria-live="polite"></div></div>' .
      st('3.5. Simulador de interruptores y focos', 'cv-focos') .
      '<p>Haz clic en los interruptores o focos para encenderlos (1) o apagarlos (0). Observa la conversión automática a decimal, hexadecimal y octal en tiempo real. Puedes elegir fondo oscuro o claro para los focos.</p>' .
      '<div class="cv-sw" id="cv-sw"><div class="cv-sw__top"><h4 class="cv-sw__tit"><i class="bi bi-lightbulb-fill" aria-hidden="true"></i>Panel de 8 bits (1 byte)</h4>' .
      '<div class="cv-fondo" role="group" aria-label="Fondo de los focos"><button type="button" data-fondo="oscuro" aria-pressed="true"><i class="bi bi-moon-stars-fill me-1" aria-hidden="true"></i>Oscuro</button><button type="button" data-fondo="claro" aria-pressed="false"><i class="bi bi-sun-fill me-1" aria-hidden="true"></i>Claro</button></div>' .
      '<div class="cv-sw__acc"><button type="button" class="btn btn-outline-info" id="cv-sw-alt"><i class="bi bi-arrow-repeat me-1" aria-hidden="true"></i>Alternar (10101010)</button><button type="button" class="btn btn-outline-success" id="cv-sw-azar"><i class="bi bi-shuffle me-1" aria-hidden="true"></i>Aleatorio</button><button type="button" class="btn btn-primary" id="cv-sw-anim" aria-pressed="false"><i class="bi bi-play-fill me-1" aria-hidden="true"></i><span>Contador +1</span></button></div></div>' .
      '<div class="cv-bulbs" id="cv-bulbs" role="group" aria-label="Ocho focos: del bit 7 (peso 128) al bit 0 (peso 1)"></div>' .
      '<div class="cv-pills4" aria-live="polite"><div class="cv-pill cv-p2"><small><i class="bi bi-toggles me-1" aria-hidden="true"></i>BINARIO (base 2)</small><span id="cv-sw-bin">00000000</span></div><div class="cv-pill cv-p10"><small><i class="bi bi-123 me-1" aria-hidden="true"></i>DECIMAL (base 10)</small><span id="cv-sw-dec">0</span></div><div class="cv-pill cv-p16"><small><i class="bi bi-type me-1" aria-hidden="true"></i>HEXADECIMAL (base 16)</small><span id="cv-sw-hex">0x00</span></div><div class="cv-pill cv-p8"><small><i class="bi bi-hash me-1" aria-hidden="true"></i>OCTAL (base 8)</small><span id="cv-sw-oct">000</span></div></div>' .
      '<div class="cv-pill cv-desglose"><small class="d-block fw-bold mb-1"><i class="bi bi-calculator me-1" aria-hidden="true"></i>DESGLOSE POSICIONAL DE PESOS SUMADOS:</small><div id="cv-sw-math">(0×128) + (0×64) + (0×32) + (0×16) + (0×8) + (0×4) + (0×2) + (0×1) = 0</div></div></div>' .
      st('4. Mapa de métodos', 'cv-mapa') .
      '<p>Qué método usar para ir de un sistema a otro. Pulsa cualquier etiqueta para ver un recordatorio.</p>' .
      '<div class="cv-mapa"><table><thead><tr><th scope="col">De ↓ / A →</th><th scope="col">Binario</th><th scope="col">Octal</th><th scope="col">Decimal</th><th scope="col">Hexadecimal</th></tr></thead><tbody id="cv-rutas"></tbody></table></div>' .
      '<p class="cv-ruta-lee" id="cv-ruta-lee" aria-live="polite">Pulsa una etiqueta para leer aquí el método.</p>' .
      '</div>';
    $tabEj = function ($b, $nom, $ic, $on) { return '<li class="nav-item" role="presentation"><button class="nav-link t' . $b . ($on ? ' active' : '') . '" id="cv-tab-' . $b . '" data-bs-toggle="pill" data-bs-target="#cv-pane-' . $b . '" type="button" role="tab" aria-controls="cv-pane-' . $b . '" aria-selected="' . ($on ? 'true' : 'false') . '"><i class="bi ' . $ic . ' me-1" aria-hidden="true"></i>Desde ' . $nom . ' <span class="badge" id="cv-badge-' . $b . '">0/4</span></button></li>'; };
    $paneEj = function ($b, $on) { return '<div class="tab-pane fade' . ($on ? ' show active' : '') . '" id="cv-pane-' . $b . '" role="tabpanel" aria-labelledby="cv-tab-' . $b . '"><div class="cv-exs" id="cv-ex-' . $b . '"></div><div class="cv-gen"><button type="button" class="btn btn-outline-success fw-bold" data-gen="' . $b . '"><i class="bi bi-shuffle me-1" aria-hidden="true"></i>Generar otro ejercicio aleatorio</button></div></div>'; };
    $cvEjer = '<div class="cv">' . st('5. Ejercicios prácticos', 'cv-ejercicios') .
      '<div class="cv-prog"><div class="cv-prog__top"><strong><i class="bi bi-trophy-fill text-warning me-1" aria-hidden="true"></i>Progreso total: <span id="cv-score">0</span>/<span id="cv-score-max">16</span></strong><button type="button" class="btn btn-outline-secondary" id="cv-reset"><i class="bi bi-arrow-counterclockwise me-1" aria-hidden="true"></i>Reiniciar</button></div>' .
      '<div class="progress" role="progressbar" aria-label="Ejercicios resueltos" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div id="cv-score-bar" class="progress-bar bg-success progress-bar-striped" style="width:0%"></div></div></div>' .
      '<ul class="nav nav-pills nav-justified cv-tabs" role="tablist">' . $tabEj(2, 'Binario', 'bi-toggles', true) . $tabEj(8, 'Octal', 'bi-hash', false) . $tabEj(16, 'Hexadecimal', 'bi-type', false) . $tabEj(10, 'Decimal', 'bi-123', false) . '</ul>' .
      '<div class="tab-content">' . $paneEj(2, true) . $paneEj(8, false) . $paneEj(16, false) . $paneEj(10, false) . '</div>' .
      st('6. Actividades', 'cv-actividades') .
      '<button class="cv-act-toggle" type="button" data-bs-toggle="collapse" data-bs-target="#cv-act-body" aria-expanded="false" aria-controls="cv-act-body"><i class="bi bi-clipboard2-check-fill text-primary fs-3" aria-hidden="true"></i><span>Palabra secreta en ASCII<small>Planteamientos de problemas con ejercicios similares. La solución paso a paso aparece con la contraseña del sitio.</small></span><i class="bi bi-chevron-down chev fs-5" aria-hidden="true"></i></button>' .
      '<div class="collapse" id="cv-act-body"><div class="pt-3" id="cv-act-list"></div><div class="cv-act-azar"><button class="btn btn-primary fw-bold rounded-pill px-4" id="cv-act-azar" type="button"><i class="bi bi-shuffle me-1" aria-hidden="true"></i>Generar actividad aleatoria</button></div></div></div>';
    $cvModal = '<div class="modal fade cv-modal" id="cv-modal" tabindex="-1" aria-labelledby="cv-modal-t" aria-hidden="true"><div class="modal-dialog modal-xl modal-dialog-scrollable modal-fullscreen-md-down"><div class="modal-content">' .
      '<div class="modal-header cv-mh b10"><h2 class="modal-title fs-5" id="cv-modal-t">Sistema</h2><button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Cerrar"></button></div>' .
      '<div class="modal-body cv" id="cv-modal-body"></div><div class="modal-footer"><button type="button" class="btn btn-dark" data-bs-dismiss="modal"><i class="bi bi-check2 me-1" aria-hidden="true"></i>Entendido</button></div></div></div></div>';
    return leccion('a1', '1. Numeración', $C1, '1', $a, 1, null, 'Binario · Octal · Decimal · Hexadecimal · Conversiones') .
      leccion('ejercicios', 'Ejercicios', '#880E4F', '✎', $cvEjer, null, 'Ejercicios prácticos y actividades', 'Tu avance no se guarda al recargar la página.') .
      fuentes([F('prog'), $aac('chpt-1/systems-of-numeration/', 'Systems of Numeration'), $aac('chpt-1/decimal-versus-binary-numeration/', 'Decimal versus Binary Numeration'), $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration'), $aac('chpt-1/conversion-from-decimal-numeration/', 'Conversion From Decimal Numeration'), F('portal1'), F('nequiz')]) . $cvModal;
  },
],

/* ===================== 2.2 ===================== */
'CIB1-U2-T02' => [
  'css' => ['focos-binarios.css'], 'js' => ['focos-binarios.js', 'cib1-u2.js'],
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
      tarjeta('def', 'Los mismos datos en Excel', tabla(['Tipo de dato', 'Java', 'En una celda de Excel'], [['Lógico (booleano)', '<code>true</code>, <code>false</code>', '<code>VERDADERO</code>, <code>FALSO</code>'], ['Número', '<code>int</code>, <code>double</code>', '<code>8</code>, <code>8.5</code>'], ['Texto', '<code>String</code>', '<code>Aprobado</code>; dentro de una fórmula, entre comillas']]) . '<p class="mb-0">Con los valores lógicos se decide: mira <a href="u3-05-algoritmos-para-problemas-condicionales.html#xl-mini">SI, Y y O en la 3.5</a>.</p>') .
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
      ejemplo('ej-c2', 'Ejemplo interactivo: un entero en n bits', 'Escribe un entero y el número de bits, o toca los focos: el foco de borde punteado es el del signo y pesa negativo. Los pasos obtienen su representación sin signo o en complemento a dos e indican si cabe (desbordamiento). Tus datos se guardan.',
        [campo('x', 'Entero', '-75', 'number'), campo('n', 'Bits', [['8', '8 (byte)'], ['16', '16 (short)'], ['4', '4']], 'select'), campo('modo', 'Representación', [['con', 'Con signo (complemento a 2)'], ['sin', 'Sin signo']], 'select')],
        '<div id="c2-fig"></div>', '', '', null, 'Representar');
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
  'cuerpo' => function () use ($C3, $aac) {
    $a = '<p class="mx-nota">La tabla de equivalencias entre decimal, binario, octal y hexadecimal está en <a href="u2-01-sistemas-de-numeracion-y-conversiones.html#tabla-eq16">2.1 Sistemas de numeración y conversiones</a>.</p><div class="setdef">' . tex('\\text{si } d_a+d_b+c \\ge b:\\quad \\text{escribe } (d_a+d_b+c)-b,\\ \\text{lleva } 1', true) . '</div>' .
      st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'La misma regla en cualquier base', '<p>En toda base ' . tex('b') . ', al sumar una columna: si el resultado es menor que ' . tex('b') . ' se escribe tal cual; si llega a ' . tex('b') . ' o más, se escribe el resultado menos ' . tex('b') . ' y se lleva 1. En la resta, el préstamo vale ' . tex('b') . ' (8 en octal, 16 en hexadecimal).</p>', $aac('chpt-1/octal-and-hexadecimal-numeration/', 'Octal and Hexadecimal Numeration')),
        tarjeta('ctx', 'La analogía del reloj', '<p>Un reloj de 12 horas «da la vuelta» al llegar a 12: ' . tex('10+5') . ' da 3 y avanza un día. Un contador octal da la vuelta al llegar a 8 y uno hexadecimal al llegar a 16: el «día» que avanza es el acarreo.</p>'),
        tarjeta('def', 'Simplificaciones del binario', '<p>Sumar en hexadecimal equivale a sumar en binario de 4 en 4 bits; en octal, de 3 en 3. Por eso las operaciones en octal y hexadecimal son una <b>forma abreviada</b> de las binarias, y el resultado se comprueba convirtiendo.</p>'),
      ], 3) .
      explora('lab-reloj', 'Reloj contador de una base', '<p>Elige la base y avanza el contador. Cuando la manecilla da la vuelta, la columna de la izquierda aumenta 1 (acarreo).</p><div class="mx-chips" role="group" aria-label="Base"><button type="button" class="mbtn on" data-base="8" style="--c:var(--rc8);--ct:var(--nb8t)">Octal</button><button type="button" class="mbtn" data-base="16" style="--c:var(--rc16);--ct:var(--nb16t)">Hexadecimal</button><button type="button" class="mbtn" data-base="2" style="--c:var(--rc2);--ct:var(--nb2t)">Binario</button></div>' . svg('Reloj de la base elegida', '0 0 640 260', 'mx-fig', ' id="reloj-svg"') . '<div class="d-flex flex-wrap gap-2"><button type="button" class="btn-lab" id="reloj-mas">+1</button><button type="button" class="btn-lab btn-lab--sec" id="reloj-mas5">+5</button><button type="button" class="btn-lab btn-lab--sec" id="reloj-cero">Reiniciar</button></div>') .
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
  'cuerpo' => function () use ($C1, $C2, $aac, $fShannon, $gate, $dsModal, $dsBoton) {
    $cat = '<div class="gate-cat" id="gate-cat">' . implode('', array_map(function ($g) use ($gate) { return '<article class="tarjeta gate-card op-' . strtolower(preg_replace(['/^N(?=AND|OR)/', '/^XNOR/'], ['', 'XOR'], $g[0])) . '" data-g="' . $g[0] . '"><h3>' . $g[0] . '</h3>' . $gate($g[0]) . '<p class="mb-1">' . $g[1] . '</p><div class="gate-tex">' . tex($g[2], true) . '</div><div class="gate-tv"></div></article>'; }, [
      ['NOT', 'Negación: invierte el valor.', 'F=\\overline{A}'], ['AND', 'Producto lógico: vale 1 solo si todas las entradas valen 1.', 'F=A\\cdot B'], ['OR', 'Suma lógica: vale 1 si al menos una entrada vale 1.', 'F=A+B'],
      ['NAND', 'AND negada.', 'F=\\overline{A\\cdot B}'], ['NOR', 'OR negada.', 'F=\\overline{A+B}'], ['XOR', 'OR exclusiva: vale 1 si las entradas son distintas.', 'F=A\\oplus B=\\overline{A}B+A\\overline{B}'], ['XNOR', 'XOR negada: vale 1 si las entradas son iguales.', 'F=\\overline{A\\oplus B}']])) . '</div>';
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Las tres operaciones básicas', '<p><b class="op-not">NOT</b> (complemento): ' . tex('\\overline{0}=1,\\;\\overline{1}=0') . '. <b class="op-and">AND</b> (producto): ' . tex('A\\cdot B=1') . ' solo si ' . tex('A=B=1') . '. <b class="op-or">OR</b> (suma): ' . tex('A+B=0') . ' solo si ' . tex('A=B=0') . '. Con estas tres se construye cualquier función booleana.</p>', $aac('chpt-7/introduction-boolean-algebra/', 'Introduction to Boolean Algebra')),
        tarjeta('ctx', 'Interruptores: serie y paralelo', '<p>Shannon mostró que dos interruptores <b>en serie</b> se comportan como <b class="op-and">AND</b> (el foco enciende solo si ambos están cerrados) y <b>en paralelo</b> como <b class="op-or">OR</b> (basta uno cerrado).</p>', $fShannon),
      ]) .
      '<div data-pareja="cib"></div>' .
      explora('lab-serie', 'Interruptores en serie y en paralelo', '<p>Toca los interruptores A y B.</p><div class="entradas-bool"><button type="button" class="sw" data-sw="A" aria-pressed="false">A = 0</button><button type="button" class="sw" data-sw="B" aria-pressed="false">B = 0</button></div>' . svg('Circuito con interruptores en serie (AND) y en paralelo (OR)', '0 0 640 220', 'mx-fig', ' id="serie-svg"')) .
      consulta('tv', 'Tablas de verdad', 'bi-grid-3x3', '<p>Salida de cada compuerta para todas las combinaciones de las entradas A y B (NOT usa solo A).</p><div class="tabla-wrap"><table class="tabla-eq tabla-conv tabla-tv"><thead><tr><th scope="col">A</th><th scope="col">B</th><th scope="col" class="op-not">NOT A<br>' . tex('\\overline{A}') . '</th><th scope="col" class="op-and">AND<br>' . tex('A\\cdot B') . '</th><th scope="col" class="op-or">OR<br>' . tex('A+B') . '</th><th scope="col" class="op-and">NAND<br>' . tex('\\overline{A\\cdot B}') . '</th><th scope="col" class="op-or">NOR<br>' . tex('\\overline{A+B}') . '</th><th scope="col" class="op-xor">XOR<br>' . tex('A\\oplus B') . '</th><th scope="col" class="op-xor">XNOR<br>' . tex('\\overline{A\\oplus B}') . '</th></tr></thead><tbody><tr><td>0</td><td>0</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td></tr><tr><td>0</td><td>1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-0">0</td></tr><tr><td>1</td><td>0</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-0">0</td></tr><tr><td>1</td><td>1</td><td class="tv-0">0</td><td class="tv-1">1</td><td class="tv-1">1</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-0">0</td><td class="tv-1">1</td></tr></tbody></table></div><p class="mx-nota mb-0">Los 1 se marcan en verde. AND y OR son duales; NAND, NOR y XNOR son las negaciones de AND, OR y XOR.</p>') .
      $dsModal('08') .
      st('Catálogo de compuertas (toca las entradas de cada símbolo)') .
      $dsBoton('AND, OR y NOT reales: ver el circuito integrado por dentro') .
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
  'cuerpo' => function () use ($C1, $aac, $fTI, $dsModal, $dsBoton) {
    $a = $dsModal('00') . st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Modelo de caja negra', '<p>Se estudia un sistema solo por su <b>comportamiento</b>: qué salida produce para cada entrada, sin conocer (todavía) su interior. En un sistema digital, ese comportamiento se registra en una <b>tabla de verdad</b> y de ella se obtiene la <b>función booleana</b>.</p>'),
        tarjeta('def', 'Metodología de solución', '<ol class="mb-0"><li>Leer el problema e identificar <b>entradas</b> y <b>salidas</b>.</li><li>Asignar una <b>variable booleana</b> a cada una y decir qué significa 0 y 1.</li><li>Llenar la <b>tabla de verdad</b> con todas las combinaciones.</li><li>Obtener la <b>función</b> (suma de productos) y <b>simplificarla</b>.</li><li>Dibujar el <b>circuito</b> y comprobarlo.</li></ol>'),
        tarjeta('ctx', 'Funciones equivalentes', '<p class="mb-0">Dos expresiones son <b>equivalentes</b> si tienen la misma tabla de verdad. La reducción busca la expresión equivalente con menos compuertas: el circuito es más barato y sencillo.</p>', $aac('chpt-7/boolean-algebraic-identities/', 'Boolean Algebraic Identities')),
      ], 3) .
      $dsBoton('¿Qué hay dentro de un chip? Ver datasheets') .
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
  /* G83 (2026-12-31): diseño interactivo de CCH-Docs «compuertas_logicas.html», sección 5, replicado y adaptado (js/labs/cib1-karnaugh.js) */
  'css' => ['cib-karnaugh.css'], 'js' => ['cib1-karnaugh.js', 'cib1-u2.js'],
  'sub' => '00 · 01 · 11 · 10', 'sub_aria' => 'Código Gray: cero cero, cero uno, uno uno, uno cero',
  'cuerpo' => function () use ($C3, $C1, $aac, $fKarn) {
    /* G88 (2027-01-01, pedido de Nekiz): el ejemplo va en primera vista y es uno solo (la guía unificada de js/labs/cib1-karnaugh.js:
       mapa a la izquierda, paso a paso a la derecha); los conceptos, reglas y recomendaciones se alternan en pestañas tipo pill. */
    $u = 'background:#dcfce7;box-shadow:inset 0 0 0 3px #16a34a'; $r = 'background:#fee2e2;box-shadow:inset 0 0 0 2px #C0392B'; $am = 'background:#fff3bf;box-shadow:inset 0 0 0 3px #f08c00';
    $mini = function ($filas) { return '<table class="kg-mini" aria-hidden="true">' . implode('', array_map(function ($f) { return '<tr>' . implode('', array_map(function ($c) { return '<td' . (isset($c[1]) ? ' class="u" style="' . $c[1] . '"' : '') . '>' . $c[0] . '</td>'; }, $f)) . '</tr>'; }, $filas)) . '</table>'; };
    $casos = '<div class="kg-casos">' .
      '<div class="kg-caso"><b>✔ Bloque de 2 × 2</b>' . $mini([[['1', $u], ['1', $u], ['0']], [['1', $u], ['1', $u], ['0']]]) . '</div>' .
      '<div class="kg-caso"><b>✘ En diagonal</b>' . $mini([[['1', $r], ['0']], [['0'], ['1', $r]]]) . '</div>' .
      '<div class="kg-caso"><b>✔ Dar la vuelta por el borde</b>' . $mini([[['1', $am], ['0'], ['0'], ['1', $am]], [['0'], ['0'], ['0'], ['0']]]) . '</div>' .
      '<div class="kg-caso"><b>✔ Las cuatro esquinas</b>' . $mini([[['1', $am], ['0'], ['0'], ['1', $am]], [['0'], ['0'], ['0'], ['0']], [['0'], ['0'], ['0'], ['0']], [['1', $am], ['0'], ['0'], ['1', $am]]]) . '</div></div>';
    $pills = [
      ['Definición', tarjeta('def', 'Mapa de Karnaugh', '<p>Maurice Karnaugh (Laboratorios Bell, 1953) propuso acomodar la tabla de verdad en una cuadrícula donde las filas y columnas siguen el <b>código Gray</b> (00, 01, 11, 10): dos celdas vecinas difieren en <b>una sola variable</b>. Así la regla ' . tex('XY+X\\overline{Y}=X') . ' se aplica «a simple vista».</p>', $fKarn)],
      ['Reglas para agrupar', tarjeta('def', 'Reglas para agrupar', lista(['Se agrupan solo unos (y, si se quiere, condiciones indiferentes X).', 'Los grupos son rectángulos de <b>1, 2, 4, 8 o 16</b> celdas (potencias de 2).', 'Los grupos deben ser <b>lo más grandes posible</b> y usar los <b>menos posibles</b>.', 'Los bordes se tocan: el mapa «da la vuelta» (izquierda con derecha, arriba con abajo).', 'Cada grupo da un producto: se quedan solo las variables que <b>no cambian</b> dentro del grupo.']), $aac('chpt-8/introduction-to-karnaugh-mapping/', 'Introduction to Karnaugh Mapping'))],
      ['Casos permitidos y prohibidos', tarjeta('def', 'Casos permitidos y prohibidos', $casos . '<p class="small mb-0">Dos celdas en diagonal difieren en dos bits, por eso no se agrupan.</p>', $aac('chpt-8/larger-4-variable-karnaugh-maps/', 'Larger 4-variable Karnaugh Maps'))],
      ['Recomendaciones', tarjeta('def', 'Recomendaciones', lista(['Empieza por los 1 que solo se pueden agrupar de una manera: esos grupos son obligatorios.', 'Busca primero los grupos más grandes (8, luego 4, luego 2).', 'Revisa los bordes y las cuatro esquinas: también son vecinos.', 'Usa una X solo si agranda un grupo; no hace falta cubrirla.', 'Comprueba el resultado con la tabla de verdad.']), $aac('chpt-8/dont-care-cells-karnaugh-map/', 'Don\'t Care Cells in the Karnaugh Map'))]
    ];
    $tabs = ''; $paneles = '';
    foreach ($pills as $k => $pl) { $on = $k === 0;
      $tabs .= '<button type="button" role="tab" class="ku-pill' . ($on ? ' on' : '') . '" id="kr-t' . $k . '" aria-controls="kr-p' . $k . '" aria-selected="' . ($on ? 'true' : 'false') . '" tabindex="' . ($on ? '0' : '-1') . '">' . $pl[0] . '</button>';
      $paneles .= '<div role="tabpanel" class="ku-panel" id="kr-p' . $k . '" aria-labelledby="kr-t' . $k . '"' . ($on ? '' : ' hidden') . '>' . $pl[1] . '</div>'; }
    $a = st('Guía paso a paso: cómo resolver un mapa de Karnaugh') . '<p>Escribe tu función o elige un ejemplo. El mapa se queda a la izquierda y cada paso cambia a la derecha.</p><div class="kg ku" id="kg"></div>' .
      st('Conceptos y descripciones formales') . '<div class="ku-pills"><div class="ku-pills__tabs" role="tablist" aria-label="Conceptos y reglas">' . $tabs . '</div>' . $paneles . '</div>' .
      actividad('act-km', '<p>Toca las celdas del mapa para cambiar su valor (0 → 1 → X → 0). El mapa se resuelve al instante: los recuadros de color son los grupos y a un lado aparece la expresión mínima. Con el botón azul ves tu función resuelta paso a paso en la guía.</p><div id="kmx-fn"></div>');
    return leccion('a5', '5. Mapas de Karnaugh', $C3, '5', $a, 5, null, 'Código Gray · Agrupaciones · Expresión mínima') .
      ejercicios() . fuentes([F('prog'), $fKarn, $aac('chpt-8/introduction-to-karnaugh-mapping/', 'Introduction to Karnaugh Mapping'), $aac('chpt-8/larger-4-variable-karnaugh-maps/', 'Larger 4-variable Karnaugh Maps'), $aac('chpt-8/dont-care-cells-karnaugh-map/', 'Don\'t Care Cells in the Karnaugh Map'), F('nequiz')]);
  },
],

/* ===================== 2.12 ===================== */
'CIB1-U2-T12' => [
  'sub' => 'Problema → Tabla → Función → Compuertas → Protoboard', 'sub_aria' => 'Del problema a la tabla, la función, las compuertas y la protoboard',
  'cuerpo' => function () use ($C5, $aac, $fTI, $dsModal, $dsBoton) {
    $a = st('Conceptos y descripciones formales') .
      tarjetas([
        tarjeta('def', 'Elementos de implementación', lista(['<b>Circuito eléctrico:</b> camino cerrado por donde circula corriente desde la fuente (5 V para TTL) hasta tierra.', '<b>Interruptor:</b> da el valor de cada entrada; con una resistencia a tierra (<i>pull-down</i>) la entrada vale 0 cuando está abierto.', '<b>Compuerta lógica:</b> realiza la operación; viene dentro de un circuito integrado (CI).', '<b>Cables, resistencias y LED:</b> el LED muestra la salida y su resistencia limita la corriente.', '<b>Etapa de potencia:</b> un transistor o relevador que permite que la salida débil de la compuerta controle una carga grande (motor, foco).', '<b>Circuito lógico:</b> el conjunto de compuertas conectadas que realiza la función.']), $aac('chpt-3/digital-signals-gates/', 'Digital Signals and Gates')),
        tarjeta('def', 'Metodología', '<ol class="mb-0"><li>Plantear el problema e identificar entradas y salidas.</li><li>Tabla de verdad.</li><li>Función (suma de productos) y simplificación.</li><li>Diagrama lógico.</li><li>Elegir los CI y asignar patas (diagrama de conexiones).</li><li>Armar en la protoboard: alimentación primero, luego compuertas, entradas y salida.</li><li>Probar todas las filas de la tabla.</li></ol>'),
        tarjeta('alerta', 'Resistencia del LED', '<p class="mb-0">Por la ley de Ohm, ' . tex('R=\\dfrac{V_{fuente}-V_{LED}}{I}') . '. Con 5 V, un LED rojo de unos 2 V y 15 mA: ' . tex('R=\\dfrac{5-2}{0.015}=200\\,\\Omega') . '; se usa el valor comercial superior (220 Ω). Consulta el anexo de circuitos eléctricos.</p>'),
      ], 3) .
      st('Circuitos integrados TTL más usados') . $dsModal('08') . '<p>Una compuerta real viene dentro de un circuito integrado de 14 pines. Consulta qué hay dentro, qué hace cada pin y cómo se alimenta.</p>' . $dsBoton('Ver pines e interior del integrado') .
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
      ejemplo('ej-proto', 'Ejemplo interactivo: guía de armado en la protoboard', 'Elige el circuito. Los pasos indican, en orden, qué conectar y en qué patas, como en una práctica de laboratorio. Tu elección se guarda. Antes de armarlo, practica con una sola compuerta en el <a href="anexo-01-circuitos-electricos.html?pb=t4#protoboard">laboratorio de protoboard en 3D</a>.',
        [campo('c', 'Circuito', [['hs', 'Semisumador (74LS86 + 74LS08)'], ['fs', 'Sumador completo (74LS86 + 74LS08 + 74LS32)']], 'select')], '', '', '', null, 'Ver guía');
    return leccion('a6', '6. Construcción o simulación', $C5, '6', $a, 6, null, 'Semisumadores · Sumadores completos · Restadores') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-9/half-adder/', 'Half-Adder'), $aac('chpt-9/full-adder/', 'Full-Adder'), $fTink, F('nequiz')]);
  },
],

/* ===================== 2.14 ===================== */
'CIB1-U2-T14' => [
  'sub' => 'FA → FA → FA → FA', 'sub_aria' => 'Cuatro sumadores completos conectados en cadena',
  'css' => ['cib-display7.css'], 'js' => ['cib1-u2.js', 'cib1-display7.js'],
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
    /* G75: simulador 2D en protoboard (js/labs/cib1-display7.js, css/cib-display7.css) con datos de las hojas de datos TI CD4511B y Kingbright SC56-11EWA */
    $a .= st('Simulador: encender un display de 7 segmentos en una protoboard', 'sim-display') .
      tarjetas([
        tarjeta('def', 'Decodificador BCD a 7 segmentos', '<p>El <b>CD4511B</b> es un circuito complejo hecho de compuertas: recibe un número BCD de 4 bits (' . tex('D\\,C\\,B\\,A') . ', pesos 8 4 2 1) y activa las salidas <b>a–g</b> que dibujan ese dígito. Para los códigos 1010 a 1111 (mayores que 9) deja el display en blanco.</p><p class="mb-0">Tres entradas de control: ' . tex('\\overline{LT}=0') . ' enciende todo (prueba), ' . tex('\\overline{BL}=0') . ' apaga todo y ' . tex('LE=1') . ' retiene el último código.</p>'),
        tarjeta('def', 'Display de cátodo común', '<p class="mb-0">Cada segmento es un LED. En el <b>SC56-11EWA</b> los ánodos salen por patas separadas (a = 7, b = 6, c = 4, d = 2, e = 1, f = 9, g = 10, punto = 5) y los cátodos se unen en las patas 3 y 8, que van a tierra. Un segmento enciende cuando su salida vale 1.</p>'),
        tarjeta('ctx', 'Una resistencia por segmento', '<p class="mb-0">La hoja de datos del CD4511B calcula la resistencia con ' . tex('R=\\dfrac{V_{OH}-V_F}{I_{SEG}}') . '. Con 5 V y 10 mA la salida da ' . tex('V_{OH}\\approx4.10\\text{ V}') . ' (típico) y el LED ' . tex('V_F\\approx1.9\\text{ V}') . ', así que con 220 Ω: ' . tex('I=\\dfrac{4.10-1.9}{220}=\\textcolor{#c92a2a}{10\\text{ mA}}') . '.</p>'),
      ], 3) .
      '<p>Arma el circuito <b>paso a paso</b> o ve directo al circuito completo. Cambia los interruptores <b>D C B A</b>, prueba <b>LT̅</b>, <b>BL̅</b> y <b>LE</b>, cambia la resistencia y toca las patas con la <b>sonda</b> para medir voltajes y corrientes. Los cables se iluminan cuando llevan un 1 y la corriente se anima hacia cada segmento encendido.</p>' .
      '<div class="d7" id="d7"><p class="text-muted">El simulador necesita JavaScript.</p></div>';
    return leccion('a6', '6. Circuitos complejos', $C5, '6', $a, 6, null, 'Semisumador → sumador completo → sumador de n bits · Restador') .
      ejercicios() . fuentes([F('prog'), $aac('chpt-9/half-adder/', 'Half-Adder'), $aac('chpt-9/full-adder/', 'Full-Adder'), 'Texas Instruments. ' . enlace('https://www.ti.com/lit/ds/symlink/sn74ls283.pdf', 'Hoja de datos SN74LS283 (sumador binario de 4 bits)') . '.', 'Texas Instruments. ' . enlace('https://www.ti.com/lit/ds/symlink/cd4511b.pdf', 'Hoja de datos CD4511B (decodificador BCD a 7 segmentos con memoria), SCHS072B') . '.', 'Kingbright. ' . enlace('https://www.kingbrightusa.com/images/catalog/SPEC/SC56-11EWA.pdf', 'Hoja de datos SC56-11EWA (display de 7 segmentos de 14.2 mm, cátodo común)') . '.', F('nequiz')]);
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
