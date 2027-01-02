<?php
/* G27 (2026-12-25): agrega a cada página publicada la descripción (meta description) y el ícono del sitio.
   La descripción se arma solo con datos de data/catalogo.json (asignatura, unidad, temática o anexo), sin texto inventado.
   Es idempotente: si la página ya tiene las etiquetas, las actualiza; si no, las inserta después de </title>.
   Respeta el fin de línea de cada archivo (CRLF o LF).
   Córrelo DESPUÉS de cualquier generador (tools/*.py, tools/cib/*.php), porque estos escriben el <head> sin estas etiquetas:
     php tools/meta_paginas.php          (desde la raíz del repo)
     php tools/meta_paginas.php --prueba (solo informa, no escribe) */
chdir(dirname(__DIR__));
$prueba = in_array('--prueba', $argv, true);
$cat = json_decode(file_get_contents('data/catalogo.json'), true);
$SITIO = 'Programas de Estudio 2024 del CCH-UNAM, Plantel Oriente';

function esc($s) { return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); }
function sinPunto($s) { return rtrim(trim($s), '.'); }

/* código -> descripción */
$D = [];
foreach ($cat['asignaturas'] as $a) {
  $D[$a['codigo']] = $a['nombre'] . ': unidades y temáticas de los ' . $SITIO . '.';
  foreach ($a['unidades'] as $u) foreach ($u['temas'] as $t)
    $D[$t['codigo']] = $a['nombre'] . ' · Unidad ' . $u['numero'] . ': ' . sinPunto($u['titulo']) . '. Temática ' . $t['numeracion'] . ' ' . sinPunto($t['titulo']) . ', según los ' . $SITIO . '.';
  foreach (($a['anexos'] ?? []) as $x)
    $D[$x['codigo']] = $a['nombre'] . ' · Anexo ' . $x['numeracion'] . ': ' . sinPunto($x['titulo']) . '. Material de apoyo del sitio ' . $SITIO . '.';
}
$NOMBRE = []; foreach ($cat['asignaturas'] as $a) $NOMBRE[$a['carpeta']] = $a['nombre'];

$archivos = array_merge(['index.html', '404.html'], glob('materias/*/*.html'), glob('infografias/*.html'), glob('anexos/*.html'));
$hechos = 0; $sinDato = [];
foreach ($archivos as $p) {
  if (!is_file($p)) continue;
  $t = file_get_contents($p);
  $eol = strpos($t, "\r\n") !== false ? "\r\n" : "\n";
  $base = preg_match('/data-base="([^"]*)"/', $t, $m) ? $m[1] : str_repeat('../', substr_count($p, '/'));
  if ($base === './') $base = '';
  $desc = null;
  if ($p === 'index.html') $desc = null; /* el portal ya tiene su descripción escrita a mano */
  elseif ($p === '404.html') $desc = 'Página no encontrada. ' . $SITIO . '.';
  elseif (strpos($p, 'infografias/') === 0) {
    $k = basename($p, '.html');
    if (isset($NOMBRE[$k])) $desc = 'Infografías de ' . $NOMBRE[$k] . ': una infografía por unidad. ' . $SITIO . '.';
  } elseif (preg_match('/data-codigo="([^"]*)"/', $t, $m) && isset($D[$m[1]])) $desc = $D[$m[1]];
  if ($desc === null && $p !== 'index.html' && strpos($p, 'anexos/') !== 0) { $sinDato[] = $p; } /* anexos/ (G90): su generador escribe la descripción */

  $icono = '<link rel="icon" href="' . $base . 'assets/icono.svg" type="image/svg+xml">';
  $apple = '<link rel="apple-touch-icon" href="' . $base . 'assets/icono-512.png">';
  $nuevo = $t;
  /* quitar las versiones previas para no duplicar */
  $nuevo = preg_replace('/[ \t]*<link rel="icon" href="[^"]*assets\/icono\.svg"[^>]*>\r?\n/', '', $nuevo);
  $nuevo = preg_replace('/[ \t]*<link rel="apple-touch-icon" href="[^"]*assets\/icono-512\.png"[^>]*>\r?\n/', '', $nuevo);
  if ($desc !== null) $nuevo = preg_replace('/[ \t]*<meta name="description" content="[^"]*" data-g27>\r?\n/', '', $nuevo);
  if (!preg_match('/^([ \t]*)<title>.*?<\/title>[^\r\n]*\r?\n/ms', $nuevo, $mt, PREG_OFFSET_CAPTURE)) { $sinDato[] = "$p (sin <title> en una línea)"; continue; }
  $sang = $mt[1][0]; $fin = $mt[0][1] + strlen($mt[0][0]);
  $ins = '';
  if ($desc !== null && !preg_match('/<meta name="description"(?! content="[^"]*" data-g27)/', $nuevo))
    $ins .= $sang . '<meta name="description" content="' . esc($desc) . '" data-g27>' . $eol;
  /* una página con íconos propios (el anexo de Swing, instalable como app) conserva los suyos */
  if (!preg_match('/<link rel="(icon|apple-touch-icon)"/', $nuevo)) $ins .= $sang . $icono . $eol . $sang . $apple . $eol;
  $nuevo = substr($nuevo, 0, $fin) . $ins . substr($nuevo, $fin);
  if ($nuevo !== $t) { $hechos++; if (!$prueba) file_put_contents($p, $nuevo); }
}
echo ($prueba ? '[prueba] ' : '') . "páginas actualizadas: $hechos de " . count($archivos) . "\n";
if ($sinDato) echo "sin descripción en el catálogo:\n  " . implode("\n  ", $sinDato) . "\n";
