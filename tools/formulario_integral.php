<?php
/* G90 (2027-01-02): «Formulario Integral CCH», anexo general con el formulario de todas las materias en una sola página,
   seccionado por materia y con buscador. Uso, desde la raíz:  php tools/formulario_integral.php && php tools/huellas.php
   Fuentes (no se copia nada a mano):
   - Las 12 asignaturas: tools/formularios/{carpeta}.txt, los mismos archivos de los anexos de formulario de cada materia (G39),
     en el orden y con los nombres y unidades de data/catalogo.json. Formato en el encabezado de tools/formularios.php.
   - Física y Química (no son asignaturas del sitio): tools/formularios/integral/{fisica,quimica}.txt. Igual formato, pero
     «## Título» abre un bloque temático en lugar de una unidad, y una fórmula puede mezclar renglones LaTeX y renglones
     «txt` texto» (nomenclatura de Química).
   No toca data/catalogo.json ni los anexos de cada materia. Las fórmulas llevan data-tx (no data-tex) para que
   js/views/formulario-integral.js las pinte con KaTeX solo al abrir su acordeón: la página arranca sin dibujar ninguna. */
chdir(dirname(__DIR__));
$cat = json_decode(file_get_contents('data/catalogo.json'), true);
function h($s) { return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); }
function hi($s) { return str_replace(['&lt;i&gt;', '&lt;/i&gt;'], ['<i>', '</i>'], h($s)); }
/* Paleta común (css/main.css), igual que tools/formularios.php: compuertas y sistemas de numeración llevan siempre su color */
function color($n) {
  $op = ['AND' => 'and', 'NAND' => 'and', 'OR' => 'or', 'NOR' => 'or', 'NOT' => 'not', 'XOR' => 'xor', 'XNOR' => 'xor'][$n] ?? null;
  if ($op) return " style=\"--c:var(--op-$op);--cd:var(--op-$op);--cp:var(--op-$op-soft)\"";
  $b = array_values(array_filter(['2' => 'binari', '8' => 'octal', '16' => 'hexadecimal', '10' => 'decimal'], function ($p) use ($n) { return preg_match("/(?<!hexa)$p/iu", $n); }));
  if (count($b) !== 1) return '';
  $k = ['binari' => 2, 'octal' => 8, 'hexadecimal' => 16, 'decimal' => 10][$b[0]];
  return " style=\"--c:var(--rc$k);--cd:var(--nb{$k}t);--cp:var(--rc$k-soft)\"";
}
function v($f) { return $f . '?v=' . substr(md5(str_replace("\r\n", "\n", file_get_contents($f))), 0, 8); }
function leer($src, $numerico) {
  $U = []; $n = null;
  foreach (file($src, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) {
    if (preg_match('/^## (.+)$/', $l, $m)) { $n = $numerico ? (int)$m[1] : trim($m[1]); $U[$n] = []; continue; }
    $p = explode(' :: ', $l); if ($n === null || count($p) < 2) { fwrite(STDERR, "$src: renglón inválido: $l\n"); exit(1); }
    $U[$n][] = $p;
  }
  return $U;
}
/* una fórmula: renglones LaTeX, renglones txt` o un bloque de código */
function formula($f) {
  if (preg_match('/^(java|psc|cmd|uml)` /', $f[1], $m))
    return '<pre class="fml-j">' . implode("\n", array_map(function ($t) { preg_match('/^(>*) ?(.*)$/', $t, $q); return str_repeat('  ', strlen($q[1])) . h($q[2]); }, explode(' ;; ', substr($f[1], strlen($m[0]))))) . '</pre>';
  $r = '';
  foreach (explode(' ;; ', $f[1]) as $t) {
    $t = trim($t);
    if (strpos($t, 'txt` ') === 0) $r .= '<p class="fml-t">' . hi(substr($t, 5)) . '</p>';
    else $r .= '<div data-tx="\displaystyle ' . h($t) . '"></div>';
  }
  if (strpos($f[1], 'txt` ') === 0 && trim($f[3] ?? '') !== '') $r .= '<p class="fml-fte">' . h(trim($f[3])) . '</p>';
  return $r;
}

$UC = ['#1F5FA8', '#226B42', '#5B39AB', '#A94A10', '#0F6B72'];
$ICO = ['MAT' => 'bi-calculator', 'EST' => 'bi-bar-chart-line', 'CIB' => 'bi-cpu', 'FIS' => 'bi-lightning-charge', 'QUI' => 'bi-droplet-half', 'FIL' => 'bi-lightbulb', 'TSF' => 'bi-bank2'];
$AREA = ['MAT' => 'Matemáticas', 'EST' => 'Estadística y Probabilidad', 'CIB' => 'Cibernética y Computación', 'FIS' => 'Física', 'QUI' => 'Química', 'FIL' => 'Filosofía', 'TSF' => 'Temas Selectos de Filosofía'];
$CORTO = ['MAT1' => 'Mat I', 'MAT2' => 'Mat II', 'MAT3' => 'Mat III', 'MAT4' => 'Mat IV', 'EST1' => 'Est I', 'EST2' => 'Est II', 'CIB1' => 'Cib I', 'CIB2' => 'Cib II',
  'FIS' => 'Física', 'QUI' => 'Química', 'FIL1' => 'Fil I', 'FIL2' => 'Fil II', 'TSF1' => 'TSF I', 'TSF2' => 'TSF II'];

/* materias en el orden del sitio, con Física y Química después de Cibernética */
$M = [];
foreach ($cat['asignaturas'] as $a) {
  $src = "tools/formularios/{$a['carpeta']}.txt"; if (!is_file($src)) continue;
  $U = leer($src, true); $bl = [];
  foreach ($a['unidades'] as $u) {
    if (empty($U[$u['numero']])) { fwrite(STDERR, "$src: falta la unidad {$u['numero']}\n"); exit(1); }
    $bl[] = ['id' => "{$a['carpeta']}-u{$u['numero']}", 'titulo' => 'Unidad ' . $u['numero'] . '. ' . rtrim($u['titulo'], '.'), 'fs' => $U[$u['numero']]];
  }
  $x = null; foreach ($a['anexos'] ?? [] as $y) if (strpos($y['archivo'], '-formulario-de-') !== false) $x = $y;
  $M[] = ['cod' => $a['codigo'], 'id' => $a['carpeta'], 'area' => substr($a['codigo'], 0, 3), 'nombre' => $a['nombre'], 'bl' => $bl,
    'liga' => $x ? $x['archivo'] : null, 'con' => in_array(substr($a['codigo'], 0, 3), ['FIL', 'TSF'], true)];
  if ($a['codigo'] === 'CIB2') foreach (['fisica' => ['FIS', 'Física'], 'quimica' => ['QUI', 'Química']] as $f => $d) {
    $bl = []; $k = 0;
    foreach (leer("tools/formularios/integral/$f.txt", false) as $t => $fs) $bl[] = ['id' => $f . '-b' . (++$k), 'titulo' => $t, 'fs' => $fs];
    $M[] = ['cod' => $d[0], 'id' => $f, 'area' => $d[0], 'nombre' => $d[1], 'bl' => $bl, 'liga' => null, 'con' => false];
  }
}

$chips = ''; $cuerpo = ''; $nF = 0; $nC = 0; $areaPrev = null;
foreach ($M as $m) {
  $pal = $m['con'] ? ['concepto', 'conceptos'] : ['fórmula', 'fórmulas'];
  $tot = 0; foreach ($m['bl'] as $b) $tot += count($b['fs']);
  if ($m['con']) $nC += $tot; else $nF += $tot;
  if ($m['area'] !== $areaPrev) { $chips .= "          <span class=\"fmi-chips__a\" data-area=\"{$m['area']}\">" . h($AREA[$m['area']]) . "</span>\n"; $areaPrev = $m['area']; }
  $chips .= "          <button type=\"button\" class=\"fmi-chip\" data-area=\"{$m['area']}\" data-m=\"{$m['id']}\" aria-pressed=\"false\" title=\"" . h($m['nombre']) . "\">" . h($CORTO[$m['cod']]) . "<span class=\"n\">$tot</span></button>\n";
  $liga = $m['liga'] ? "<a class=\"fmi-m__ir\" href=\"../{$m['liga']}\">Formulario de la materia<i class=\"bi bi-chevron-right\" aria-hidden=\"true\"></i></a>" : '';
  $uni = $m['con'] ? ' data-uno="concepto" data-varios="conceptos"' : '';
  $cuerpo .= "      <section class=\"fmi-m\" id=\"{$m['id']}\" data-area=\"{$m['area']}\" data-nombre=\"" . h($m['nombre']) . "\"$uni aria-labelledby=\"h-{$m['id']}\">\n"
    . "        <div class=\"fmi-m__h\"><span class=\"fmi-m__ico\" aria-hidden=\"true\"><i class=\"bi {$ICO[$m['area']]}\"></i></span>"
    . "<div class=\"fmi-m__t\"><h2 id=\"h-{$m['id']}\">" . h($m['nombre']) . "</h2><span class=\"fmi-m__c\">" . count($m['bl']) . ($m['area'] === 'FIS' || $m['area'] === 'QUI' ? ' bloques' : (count($m['bl']) === 1 ? ' unidad' : ' unidades')) . " · <b>$tot</b> {$pal[1]}</span></div>$liga</div>\n";
  foreach ($m['bl'] as $i => $b) {
    $c = count($b['fs']);
    $cuerpo .= "        <details class=\"fml-u\" id=\"{$b['id']}\" style=\"--uc:{$UC[$i % 5]}\">\n          <summary><span class=\"fml-u__n\">" . h($b['titulo']) . "</span><span class=\"fml-u__c\">$c " . ($c === 1 ? $pal[0] : $pal[1]) . "</span><span class=\"fml-u__f\" aria-hidden=\"true\"></span></summary>\n          <div class=\"fml-g\">\n";
    foreach ($b['fs'] as $j => $f) {
      $k = isset($f[2]) ? ' data-k="' . h(trim($f[2] . ' ' . (strpos($f[1], 'txt` ') === 0 ? ($f[3] ?? '') : ''))) . '"' : '';
      $nom = strpos($f[1], 'txt` ') === 0 ? hi($f[0]) : h($f[0]);
      $cuerpo .= '            <article class="fml-c c' . ($j % 6 + 1) . '"' . color($f[0]) . "$k><h3>$nom</h3><div class=\"fml-f\">" . formula($f) . "</div></article>\n";
    }
    $cuerpo .= "          </div>\n        </details>\n";
  }
  $cuerpo .= "      </section>\n";
}
$nM = count($M);
$titulo = 'Formulario Integral CCH';
$desc = "$titulo: $nF fórmulas y $nC conceptos de $nM materias en una sola página, con buscador por materia. Programas de Estudio 2024 del CCH-UNAM, Plantel Oriente.";
$css1 = v('css/formulario.css'); $css2 = v('css/formulario-integral.css'); $js = v('js/views/formulario-integral.js');
$V = []; foreach (['css/main.css', 'js/config.js', 'js/model/data.js', 'js/views/header.js', 'js/views/footer.js', 'js/views/util.js', 'js/controllers/app.js'] as $f) $V[$f] = v($f);
@mkdir('anexos');
file_put_contents('anexos/formulario-integral.html', <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$titulo: todas las materias · NEQUIZ</title>
  <link rel="icon" href="../assets/icono.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="../assets/icono-512.png">
  <meta name="description" content="$desc">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../{$V['css/main.css']}" rel="stylesheet">
  <link href="../$css1" rel="stylesheet">
  <link href="../$css2" rel="stylesheet">
</head>
<body class="fml-pag" data-base="../" data-codigo="FORMULARIO-INTEGRAL" data-miga="$titulo">
  <div id="site-header"></div>
  <main id="contenido">
    <div class="fmi">
      <h1>$titulo</h1>
      <p class="fmi-sub"><b>$nF</b> fórmulas y <b>$nC</b> conceptos de <b>$nM</b> materias. Elige una materia o busca en todas.</p>
      <div class="fmi-barra">
        <div class="fmi-buscar" role="search">
          <input type="search" id="fmi-q" placeholder="Buscar: varianza, Ohm, binario, molaridad…" aria-label="Buscar una fórmula o un concepto" autocomplete="off">
          <button type="button" id="fmi-todo">Abrir todo</button>
        </div>
        <div class="fmi-chips" role="toolbar" aria-label="Filtrar por materia">
          <button type="button" class="fmi-chip on" data-m="" aria-pressed="true">Todas<span class="n">$nM</span></button>
$chips        </div>
      </div>
      <p class="fml-res" id="fmi-res" role="status"></p>
$cuerpo    </div>
  </main>
  <div id="site-footer"></div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js" defer></script>
  <script src="../{$V['js/config.js']}"></script>
  <script src="../{$V['js/model/data.js']}"></script>
  <script src="../{$V['js/views/header.js']}"></script>
  <script src="../{$V['js/views/footer.js']}"></script>
  <script src="../{$V['js/views/util.js']}"></script>
  <script src="../{$V['js/controllers/app.js']}"></script>
  <script src="../$js"></script>
</body>
</html>

HTML);
echo "anexos/formulario-integral.html: $nM materias, $nF fórmulas, $nC conceptos\n";
