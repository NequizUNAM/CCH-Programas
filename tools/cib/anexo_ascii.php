<?php
/* Genera el anexo «Código ASCII» (CIB1-AX02): tabla completa 0–127 (vista oficial 8 × 16 y lista), detalle por carácter
   y el reto «palabra secreta» (checklist.json, verificaciones 96 y 98). Referencia oficial: RFC 20 (Cerf, 1969), que reproduce
   USAS X3.4-1968 (hoy ANSI INCITS 4-1986), y la tabla Unicode «C0 Controls and Basic Latin» (U+0000–U+007F).
   Uso: php tools/cib/anexo_ascii.php  (desde la raíz del proyecto) */
$R = realpath(__DIR__ . '/../..');
function h($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

/* Los 33 caracteres de control (RFC 20, §5.2; DC1–DC4 según la leyenda §4.1; DEL «en sentido estricto no es de control») */
$CTRL = [
  0 => ['NUL', 'Null', 'Nulo'], 1 => ['SOH', 'Start of Heading', 'Inicio de encabezado'], 2 => ['STX', 'Start of Text', 'Inicio de texto'],
  3 => ['ETX', 'End of Text', 'Fin de texto'], 4 => ['EOT', 'End of Transmission', 'Fin de transmisión'], 5 => ['ENQ', 'Enquiry', 'Consulta'],
  6 => ['ACK', 'Acknowledge', 'Acuse de recibo'], 7 => ['BEL', 'Bell', 'Timbre (campana)'], 8 => ['BS', 'Backspace', 'Retroceso'],
  9 => ['HT', 'Horizontal Tabulation', 'Tabulación horizontal'], 10 => ['LF', 'Line Feed', 'Salto de línea'], 11 => ['VT', 'Vertical Tabulation', 'Tabulación vertical'],
  12 => ['FF', 'Form Feed', 'Avance de página'], 13 => ['CR', 'Carriage Return', 'Retorno de carro'], 14 => ['SO', 'Shift Out', 'Desplazamiento fuera'],
  15 => ['SI', 'Shift In', 'Desplazamiento dentro'], 16 => ['DLE', 'Data Link Escape', 'Escape de enlace de datos'], 17 => ['DC1', 'Device Control 1', 'Control de dispositivo 1'],
  18 => ['DC2', 'Device Control 2', 'Control de dispositivo 2'], 19 => ['DC3', 'Device Control 3', 'Control de dispositivo 3'], 20 => ['DC4', 'Device Control 4 (Stop)', 'Control de dispositivo 4 (alto)'],
  21 => ['NAK', 'Negative Acknowledge', 'Acuse negativo'], 22 => ['SYN', 'Synchronous Idle', 'Espera síncrona'], 23 => ['ETB', 'End of Transmission Block', 'Fin de bloque de transmisión'],
  24 => ['CAN', 'Cancel', 'Cancelar'], 25 => ['EM', 'End of Medium', 'Fin del medio'], 26 => ['SUB', 'Substitute', 'Sustituto'],
  27 => ['ESC', 'Escape', 'Escape'], 28 => ['FS', 'File Separator', 'Separador de archivo'], 29 => ['GS', 'Group Separator', 'Separador de grupo'],
  30 => ['RS', 'Record Separator', 'Separador de registro'], 31 => ['US', 'Unit Separator', 'Separador de unidad'], 127 => ['DEL', 'Delete', 'Borrar'],
];
$SIM = ['!' => 'signo de exclamación', '"' => 'comillas', '#' => 'número (numeral)', '$' => 'signo de pesos (dólar)', '%' => 'por ciento', '&' => 'ampersand («y»)',
  "'" => 'apóstrofo', '(' => 'abre paréntesis', ')' => 'cierra paréntesis', '*' => 'asterisco', '+' => 'más', ',' => 'coma', '-' => 'guion (menos)', '.' => 'punto',
  '/' => 'diagonal', ':' => 'dos puntos', ';' => 'punto y coma', '<' => 'menor que', '=' => 'igual', '>' => 'mayor que', '?' => 'signo de interrogación', '@' => 'arroba',
  '[' => 'abre corchete', '\\' => 'diagonal invertida', ']' => 'cierra corchete', '^' => 'acento circunflejo', '_' => 'guion bajo', '`' => 'acento grave',
  '{' => 'abre llave', '|' => 'barra vertical', '}' => 'cierra llave', '~' => 'tilde (virgulilla)'];
function info($n) {
  global $CTRL, $SIM;
  if (isset($CTRL[$n])) return ['t' => 'ctl', 'g' => $CTRL[$n][0], 'nom' => $CTRL[$n][2] . ' <span class="ax-en">(' . $CTRL[$n][1] . ')</span>', 'tip' => $n === 127 ? 'Borrar' : 'Control'];
  if ($n === 32) return ['t' => 'esp', 'g' => 'SP', 'nom' => 'Espacio <span class="ax-en">(Space)</span>', 'tip' => 'Espacio'];
  $c = chr($n);
  if ($n >= 48 && $n <= 57) return ['t' => 'dig', 'g' => $c, 'nom' => 'Dígito ' . $c, 'tip' => 'Dígito'];
  if ($n >= 65 && $n <= 90) return ['t' => 'may', 'g' => $c, 'nom' => 'Letra ' . $c . ' mayúscula', 'tip' => 'Mayúscula'];
  if ($n >= 97 && $n <= 122) return ['t' => 'min', 'g' => $c, 'nom' => 'Letra ' . $c . ' minúscula', 'tip' => 'Minúscula'];
  return ['t' => 'sim', 'g' => $c, 'nom' => ucfirst($SIM[$c]), 'tip' => 'Signo'];
}

/* Vista oficial: 8 columnas (b7 b6 b5) × 16 filas (b4 b3 b2 b1), como la tabla de RFC 20 §2 */
$grid = '<div class="tabla-wrap ax-gwrap"><table class="ax-grid" id="ax-grid"><caption>Columnas = bits b7 b6 b5 · filas = bits b4 b3 b2 b1 · posición «columna/fila» como en la norma</caption><thead><tr><th scope="col" class="ax-corner">b4b3b2b1 ╲ b7b6b5</th>';
for ($c = 0; $c < 8; $c++) $grid .= '<th scope="col" data-col="' . $c . '"><span class="ax-bc">' . str_pad(decbin($c), 3, '0', STR_PAD_LEFT) . '</span><small>col. ' . $c . '</small></th>';
$grid .= '</tr></thead><tbody>';
for ($r = 0; $r < 16; $r++) {
  $grid .= '<tr><th scope="row" data-row="' . $r . '"><span class="ax-bc">' . str_pad(decbin($r), 4, '0', STR_PAD_LEFT) . '</span><small>fila ' . $r . '</small></th>';
  for ($c = 0; $c < 8; $c++) { $n = $c * 16 + $r; $i = info($n); $grid .= '<td class="ax-' . $i['t'] . '" data-n="' . $n . '" tabindex="0" aria-label="' . $n . ': ' . h(strip_tags($i['nom'])) . '"><b>' . h($i['g']) . '</b><small>' . $n . '</small></td>'; }
  $grid .= '</tr>';
}
$grid .= '</tbody></table></div>';

/* Lista completa */
$lista = '<div class="tabla-wrap ax-lwrap"><table class="ax-lista" id="ax-lista"><thead><tr><th scope="col" class="nb-c10">Decimal</th><th scope="col" class="nb-c16">Hex</th><th scope="col" class="nb-c8">Octal</th><th scope="col" class="nb-c2">Binario (7 bits)</th><th scope="col">Carácter</th><th scope="col">Nombre</th><th scope="col">Tipo</th></tr></thead><tbody>';
for ($n = 0; $n < 128; $n++) {
  $i = info($n);
  $lista .= '<tr class="ax-' . $i['t'] . '" data-n="' . $n . '" data-t="' . $i['t'] . '" tabindex="0"><td class="b10">' . $n . '</td><td class="b16">' . strtoupper(str_pad(dechex($n), 2, '0', STR_PAD_LEFT)) . '</td><td class="b8">' . str_pad(decoct($n), 3, '0', STR_PAD_LEFT) . '</td><td class="b2 ax-bin">' . str_pad(decbin($n), 7, '0', STR_PAD_LEFT) . '</td><td class="ax-g"><span>' . h($i['g']) . '</span></td><td class="ax-nom">' . $i['nom'] . '</td><td><span class="ax-tag ax-tag--' . $i['t'] . '">' . $i['tip'] . '</span></td></tr>';
}
$lista .= '</tbody></table></div>';

$filtros = '<div class="ax-filtros" role="group" aria-label="Filtrar por tipo">' . implode('', array_map(function ($f) { return '<button type="button" class="ax-f' . ($f[0] === 'todo' ? ' on' : '') . '" data-ft="' . $f[0] . '" aria-pressed="' . ($f[0] === 'todo' ? 'true' : 'false') . '">' . $f[1] . ' <span class="ax-n">' . $f[2] . '</span></button>'; },
  [['todo', 'Todos', 128], ['ctl', 'Control', 33], ['esp', 'Espacio', 1], ['dig', 'Dígitos', 10], ['may', 'Mayúsculas', 26], ['min', 'Minúsculas', 26], ['sim', 'Signos', 32]])) . '</div>';

$s1 = <<<HTML
<section class="leccion revela" id="x1" data-nav="1. ¿Qué es ASCII?" style="--c:#0d6efd" aria-labelledby="x1-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">1</span><div><h2 class="leccion__tit" id="x1-t">¿Qué es el código ASCII?</h2><small>Un número de 7 bits para cada carácter</small></div></div><div class="leccion__body">
<div class="tarjetas tarjetas--3">
<article class="tarjeta tarjeta--def"><h3>Definición</h3><p><b>ASCII</b> (<i>American Standard Code for Information Interchange</i>) es un código que asigna a cada carácter un número entero de <b>0 a 127</b>, es decir, un número de <b>7 bits</b> (2<sup>7</sup> = 128 combinaciones). Se publicó como norma en 1963 y su versión de 1968 (USAS X3.4-1968) es la que reproduce el RFC 20.</p></article>
<article class="tarjeta tarjeta--def"><h3>Cómo está organizado</h3><ul class="mb-0"><li><b>0–31 y 127:</b> 33 caracteres de <b>control</b> (no se imprimen: salto de línea, tabulación, escape…).</li><li><b>32:</b> el espacio.</li><li><b>33–126:</b> 94 caracteres <b>imprimibles</b>: signos, dígitos y letras.</li></ul></article>
<article class="tarjeta tarjeta--ctx"><h3>¿Y hoy?</h3><p class="mb-0"><b>Unicode</b> conserva los mismos 128 códigos en sus primeras posiciones (U+0000 a U+007F) y <b>UTF-8</b> los guarda en un solo byte con el bit más alto en 0. Por eso un archivo de texto en ASCII también es UTF-8 válido. Las letras con acento (á, ñ) <b>no</b> son ASCII.</p></article>
</div>
<h3 class="seccion-titulo">Trucos que salen de los bits</h3>
<div class="ax-trucos">
<div class="ax-truco"><b>Mayúscula ↔ minúscula</b><p>Difieren en <b>32</b> (el bit de peso 2<sup>5</sup>): <code>A</code> = 65 = <span class="b2">1000001</span><sub>2</sub> y <code>a</code> = 97 = <span class="b2">1<u>1</u>00001</span><sub>2</sub>.</p></div>
<div class="ax-truco"><b>Dígito → valor</b><p><code>'0'</code> = 48 = 30<sub>16</sub>. El valor de un dígito es su código menos 48: <code>'7'</code> = 55 → 55 − 48 = 7.</p></div>
<div class="ax-truco"><b>Letra → posición</b><p>Mayúsculas: código − 64. Minúsculas: código − 96. <code>H</code> = 72 → 72 − 64 = 8.ª letra del alfabeto inglés.</p></div>
</div>
</div></section>
HTML;

$s2 = '<section class="leccion revela" id="x2" data-nav="2. Tabla completa" style="--c:#6f42c1" aria-labelledby="x2-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">2</span><div><h2 class="leccion__tit" id="x2-t">Tabla ASCII completa (0–127)</h2><small>Vista oficial 8 × 16 y lista con decimal, hexadecimal, octal y binario</small></div></div><div class="leccion__body">' .
  '<p>Pulsa (o elige con el teclado) cualquier carácter para ver su detalle, o toca los focos para formar su código. Colores: <span class="nb-chip nb-c10">decimal</span> <span class="nb-chip nb-c16">hexadecimal</span> <span class="nb-chip nb-c8">octal</span> <span class="nb-chip nb-c2">binario</span>.</p>' .
  '<div class="ax-det" id="ax-det" aria-live="polite"></div>' .
  '<div class="ax-vistas" role="tablist" aria-label="Vista de la tabla"><button type="button" role="tab" class="ax-v on" aria-selected="true" data-v="grid"><i class="bi bi-grid-3x3" aria-hidden="true"></i> Vista oficial (8 × 16)</button><button type="button" role="tab" class="ax-v" aria-selected="false" data-v="lista"><i class="bi bi-list-ol" aria-hidden="true"></i> Lista completa</button></div>' .
  '<div class="ax-panel" data-vp="grid">' . $grid . '<p class="mx-nota">Ejemplo: la <code>A</code> está en la columna 4 (<span class="b2">100</span>) y la fila 1 (<span class="b2">0001</span>): <span class="b2">1000001</span><sub>2</sub> = 4 × 16 + 1 = 65.</p></div>' .
  '<div class="ax-panel" data-vp="lista" hidden><div class="ax-lctl">' . $filtros . '<label class="ax-buscar">Buscar <input type="search" id="ax-q" placeholder="65, 41, A, LF, espacio…" autocomplete="off"></label></div>' . $lista . '</div>' .
  '</div></section>';

$s3 = <<<HTML
<section class="leccion revela" id="x3" data-nav="3. Palabra secreta" style="--c:#198754" aria-labelledby="x3-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">3</span><div><h2 class="leccion__tit" id="x3-t">Reto: descubre la palabra secreta</h2><small>Binario → hexadecimal → suma binaria → decimal → ASCII</small></div></div><div class="leccion__body">
<article class="tarjeta tarjeta--def"><h3>Procedimiento</h3><p>Te damos una serie de números en <b class="b2">binario</b> y una <b>clave</b> también en binario. Para cada número:</p>
<ol class="mb-0"><li>Conviértelo a <b class="b16">hexadecimal</b> (agrupa los bits de 4 en 4 desde la derecha).</li><li><b>Súmale la clave en binario</b>, columna por columna, con sus acarreos.</li><li>Convierte el resultado a <b class="b10">decimal</b> (suma de pesos 2<sup>k</sup>).</li><li>Busca ese decimal en la <b>tabla ASCII</b>: es una letra.</li><li>Une las letras en orden: esa es la <b>palabra secreta</b>.</li></ol>
<p class="mx-nota mt-2 mb-0">Comprobación: el hexadecimal del resultado también debe aparecer en la tabla junto a la letra (por ejemplo, <code>H</code> = 72 = 48<sub>16</sub>).</p></article>
<div class="ax-reto-ctl"><span class="fw-bold">Reto:</span><div class="ax-retos" id="ax-retos" role="group" aria-label="Elegir reto"></div><button type="button" class="btn-lab btn-lab--sec" id="ax-azar"><i class="bi bi-shuffle" aria-hidden="true"></i> Palabra al azar</button></div>
<details class="ax-propia"><summary>Crear un reto con tu propia palabra (para el profesor o para un compañero)</summary><form class="lab-form" id="ax-crear" novalidate><label>Palabra (solo letras sin acento, hasta 10)<input id="ax-pal" maxlength="10" autocomplete="off" value="Byte"></label><label>Clave (decimal 1–31)<input id="ax-k" type="number" min="1" max="31" value="13"></label><button type="submit" class="btn-lab">Crear reto</button></form><p class="lab-msg" id="ax-crear-msg" role="alert"></p></details>
<div id="ax-reto"></div>
</div></section>
HTML;

$fuentes = [
  'Cerf, V. G. (1969). ' . '<a href="https://www.rfc-editor.org/rfc/rfc20" target="_blank" rel="noopener"><i>RFC 20: ASCII format for Network Interchange</i></a>' . '. IETF. Reproduce la norma USAS X3.4-1968 (tabla §2, controles §5.2, nombres §4).',
  'American National Standards Institute. <i>ANSI INCITS 4-1986 (R2017): Coded Character Sets — 7-Bit American National Standard Code for Information Interchange (7-Bit ASCII)</i>.',
  'The Unicode Consortium. <a href="https://www.unicode.org/charts/PDF/U0000.pdf" target="_blank" rel="noopener"><i>C0 Controls and Basic Latin</i> (tabla de códigos U+0000–U+007F)</a>.',
  'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM. <a href="https://dgire.unam.mx/images/planes/cch25/CIBERNETICA_COMPUTACION_I_II.pdf" target="_blank" rel="noopener"><i>Programa de Estudio. Cibernética y Computación I–II</i></a>, julio de 2024 (Unidad 2: representación de información en binario).',
  'Nequiz Medina, P. E. <i>Aula Digital · Conversiones numéricas</i> (actividad «Descubre la palabra secreta», base del reto).',
];
$fhtml = '<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t"><h3 class="seccion-titulo" id="fuentes-t">Fuentes</h3><ol class="fuentes">' . implode('', array_map(function ($x) { return "<li>$x</li>"; }, $fuentes)) . '</ol></section>';

$page = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>A.2 Código ASCII · Cibernética y Computación I · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
  <link href="../../css/focos-binarios.css" rel="stylesheet">
  <link href="../../css/anexo-ascii.css" rel="stylesheet">
  <link href="../../css/c3d.css" rel="stylesheet">
</head>
<body data-base="../../" data-codigo="CIB1-AX02">
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad">Anexo complementario · Cibernética y Computación I</h1>
        <p class="tema-hero__tema">A.2 Código ASCII</p>
        <p class="tema-hero__sub" aria-label="La letra A es 65 en decimal, 41 en hexadecimal y 1000001 en binario">A = 65₁₀ = 41₁₆ = 1000001₂</p>
        <div class="tema-hero__acciones"><span class="tema-hero__horas">Tabla completa 0–127 · Caracteres de control · Reto: la palabra secreta</span></div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina anexo-ascii">
      <article class="tarjeta tarjeta--ctx my-3"><h2 class="h5">¿Por qué este anexo?</h2><p class="mb-0">Complementa la Unidad 2 (temáticas <a href="u2-01-sistemas-de-numeracion-y-conversiones.html">2.1 Sistemas de numeración</a>, <a href="u2-02-tipos-de-datos-primitivos.html">2.2 Tipos de datos primitivos</a> y <a href="u2-03-aritmetica-del-sistema-binario.html">2.3 Aritmética binaria</a>): muestra cómo un número binario se convierte en un carácter. La tabla sigue la norma oficial (RFC 20 / USAS X3.4-1968).</p></article>
$s1
$s2
$s3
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
  <script src="../../js/labs/focos-binarios.js"></script>
  <script src="../../js/labs/cib1-anexo-ascii.js"></script>
  <script src="../../js/3d/c3d.js"></script>
  <script src="../../js/3d/c3d-cib1.js"></script>
</body>
</html>

HTML;
file_put_contents("$R/materias/cib1/anexo-02-codigo-ascii.html", $page);
echo "ok\n";
