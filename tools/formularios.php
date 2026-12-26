<?php
/* G39: genera el anexo de formulario de cada asignatura con archivo en tools/formularios/{carpeta}.txt y lo da de alta en
   data/catalogo.json. Uso (desde la raíz): php tools/formularios.php && php tools/meta_paginas.php
   Formato del .txt:  «## n» abre la unidad n;  «Concepto :: LaTeX :: palabras extra para el buscador»;  « ;; » separa renglones.
   Código (Cibernética): si la fórmula empieza con «java`», «psc`», «cmd`» o «uml`» se muestra como código, y cada «>» al inicio de un
   renglón es un nivel de sangría.
   Conceptos (Filosofía): «Concepto :: txt` definición :: palabras extra :: fuente»; solo se permite <i> en el nombre y la definición,
   y la unidad cuenta «conceptos» en lugar de «fórmulas». */
chdir(dirname(__DIR__));
$RAW = file_get_contents('data/catalogo.json'); $cat = json_decode($RAW, true);
function h($s) { return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); }
function hi($s) { return str_replace(['&lt;i&gt;', '&lt;/i&gt;'], ['<i>', '</i>'], h($s)); }
/* Paleta común (css/main.css): compuertas y sistemas de numeración llevan siempre su color */
function color($n) {
  $op = ['AND' => 'and', 'NAND' => 'and', 'OR' => 'or', 'NOR' => 'or', 'NOT' => 'not', 'XOR' => 'xor', 'XNOR' => 'xor'][$n] ?? null;
  if ($op) return " style=\"--c:var(--op-$op);--cd:var(--op-$op);--cp:var(--op-$op-soft)\"";
  $b = array_values(array_filter(['2' => 'binari', '8' => 'octal', '16' => 'hexadecimal', '10' => 'decimal'], function ($p) use ($n) { return preg_match("/(?<!hexa)$p/iu", $n); }));
  if (count($b) !== 1) return '';
  $k = ['binari' => 2, 'octal' => 8, 'hexadecimal' => 16, 'decimal' => 10][$b[0]];
  return " style=\"--c:var(--rc$k);--cd:var(--nb{$k}t);--cp:var(--rc$k-soft)\"";
}
function v($f) { return $f . '?v=' . substr(md5_file($f), 0, 8); }
$UC = ['#1F5FA8', '#226B42', '#5B39AB', '#A94A10', '#0F6B72'];
foreach ($cat['asignaturas'] as &$a) {
  $src = "tools/formularios/{$a['carpeta']}.txt"; if (!is_file($src)) continue;
  $U = []; $n = null;
  foreach (file($src, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) {
    if (preg_match('/^## (\d+)/', $l, $m)) { $n = (int)$m[1]; $U[$n] = []; continue; }
    $p = explode(' :: ', $l); if ($n === null || count($p) < 2) { fwrite(STDERR, "$src: renglón inválido: $l\n"); exit(1); }
    $U[$n][] = $p;
  }
  /* alta en el catálogo: conserva su número si ya existe */
  $x = null; foreach ($a['anexos'] ?? [] as $y) if (strpos($y['archivo'], '-formulario-de-') !== false) $x = $y;
  if (!$x) {
    $k = count($a['anexos'] ?? []) + 1; $slug = strtolower(strtr(preg_replace_callback('/\b(IV|III|II|I)$/', function ($m) { return ['I' => 1, 'II' => 2, 'III' => 3, 'IV' => 4][$m[1]]; }, $a['nombre']), ['á' => 'a', 'é' => 'e', 'í' => 'i', 'ó' => 'o', 'ú' => 'u', ' ' => '-']));
    $x = ['codigo' => sprintf('%s-AX%02d', $a['codigo'], $k), 'numeracion' => "A.$k", 'titulo' => 'Formulario de ' . $a['nombre'], 'archivo' => sprintf('materias/%s/anexo-%02d-formulario-de-%s.html', $a['carpeta'], $k, $slug)];
    $a['anexos'][] = $x;
  }
  $con = in_array($a['codigo'], ['FIL1', 'FIL2', 'TSF1', 'TSF2'], true); $pal = $con ? ['concepto', 'conceptos'] : ['fórmula', 'fórmulas'];
  $cuerpo = ''; $total = 0;
  foreach ($a['unidades'] as $i => $u) {
    $fs = $U[$u['numero']] ?? []; if (!$fs) { fwrite(STDERR, "$src: falta la unidad {$u['numero']}\n"); exit(1); }
    $c = count($fs); $total += $c;
    $cuerpo .= "      <details class=\"fml-u\" id=\"u{$u['numero']}\" style=\"--uc:{$UC[$i % 5]}\">\n        <summary><span class=\"fml-u__n\">Unidad {$u['numero']}. " . h(rtrim($u['titulo'], '.')) . "</span><span class=\"fml-u__c\">$c " . ($c === 1 ? $pal[0] : $pal[1]) . "</span><span class=\"fml-u__f\" aria-hidden=\"true\"></span></summary>\n        <div class=\"fml-g\">\n";
    foreach ($fs as $j => $f) {
      $k = isset($f[2]) ? ' data-k="' . h(trim($f[2] . ' ' . ($f[3] ?? ''))) . '"' : ''; $nom = h($f[0]);
      if (strpos($f[1], 'txt` ') === 0) {
        $r = '<p class="fml-t">' . hi(substr($f[1], 5)) . '</p>' . (trim($f[3] ?? '') !== '' ? '<p class="fml-fte">' . h(trim($f[3])) . '</p>' : ''); $nom = hi($f[0]);
      } elseif (preg_match('/^(java|psc|cmd|uml)` /', $f[1], $m)) {
        $r = '<pre class="fml-j">' . implode("\n", array_map(function ($t) { preg_match('/^(>*) ?(.*)$/', $t, $q); return str_repeat('  ', strlen($q[1])) . h($q[2]); }, explode(' ;; ', substr($f[1], strlen($m[0]))))) . '</pre>';
      } else $r = implode('', array_map(function ($t) { return '<div data-tex="\displaystyle ' . h(trim($t)) . '"></div>'; }, explode(' ;; ', $f[1])));
      $cuerpo .= '          <article class="fml-c c' . ($j % 6 + 1) . '"' . color($f[0]) . "$k><h2>$nom</h2><div class=\"fml-f\">$r</div></article>\n";
    }
    $cuerpo .= "        </div>\n      </details>\n";
  }
  $uni = $con ? ' data-uno="concepto" data-varios="conceptos"' : '';
  $css = v('css/formulario.css'); $js = v('js/views/formulario.js'); $t = "{$x['numeracion']} {$x['titulo']}";
  file_put_contents($x['archivo'], <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>$t · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
  <link href="../../$css" rel="stylesheet">
</head>
<body class="fml-pag" data-base="../../" data-codigo="{$x['codigo']}">
  <div id="site-header"></div>
  <main id="contenido">
    <div class="fml"$uni>
      <h1>{$x['titulo']}</h1>
      <div class="fml-barra" role="search">
        <input type="search" id="fml-q" placeholder="Buscar un concepto" aria-label="Buscar un concepto" autocomplete="off">
        <button type="button" id="fml-todo">Abrir todo</button>
      </div>
      <p class="fml-res" id="fml-res" role="status"></p>
$cuerpo    </div>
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
  <script src="../../$js"></script>
</body>
</html>

HTML);
  echo "{$x['codigo']} {$x['archivo']}: $total {$pal[1]}\n";
}
unset($a);
$o = json_encode($cat, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);
$o = preg_replace_callback('/^( +)/m', function ($m) { return str_repeat(' ', strlen($m[1]) / 4); }, $o);
if (strpos($RAW, "\r\n") !== false) $o = str_replace("\n", "\r\n", $o);
if (substr($RAW, -1) === "\n") $o .= strpos($RAW, "\r\n") !== false ? "\r\n" : "\n";
if ($o !== $RAW) file_put_contents('data/catalogo.json', $o);
