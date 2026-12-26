<?php
/* G39: extrae los glosarios de js/labs/fil/<asig>-u*-t*.js a tools/formularios/<asig>.txt (renglones «txt` » de conceptos).
   Uso desde la raíz: php tools/formularios_fil.php fil1 [--prueba]  y después  php tools/formularios.php && php tools/meta_paginas.php
   Un término repetido dentro de la misma unidad se omite (queda la primera definición). Exige glosario en cada temática de la asignatura. */
$asig = $argv[1] ?? 'fil1'; $prueba = in_array('--prueba', $argv);
$cat = json_decode(file_get_contents('data/catalogo.json'), true);
foreach ($cat['asignaturas'] as $a) if ($a['carpeta'] === $asig) $A = $a;
function lee_cad($s, &$i) {               // cadena JS con comilla simple o doble
  $q = $s[$i]; $i++; $o = '';
  while ($i < strlen($s) && $s[$i] !== $q) { if ($s[$i] === '\\') { $i++; $o .= $s[$i] === 'n' ? "\n" : $s[$i]; } else $o .= $s[$i]; $i++; }
  $i++; return $o;
}
function glosario($src) {
  $p = strpos($src, 'glosario: ['); if ($p === false) return null;
  $i = $p + strlen('glosario: ['); $G = []; $fila = null;
  while ($i < strlen($src)) {
    $c = $src[$i];
    if ($c === '[') { $fila = []; $i++; }
    elseif ($c === "'" || $c === '"') { $fila[] = lee_cad($src, $i); }
    elseif ($c === ']') { if ($fila === null) break; $G[] = $fila; $fila = null; $i++; }
    elseif ($c === '+' ) { $i++; }   // concatenación: las cadenas se juntan abajo
    else $i++;
  }
  return $G;
}
$out = []; $tot = 0; $dup = [];
foreach ($A['unidades'] as $u) {
  $out[] = '## ' . $u['numero'];
  $vistos = [];
  foreach ($u['temas'] as $t) {
    $f = 'js/labs/fil/' . strtolower($t['codigo']) . '.js';
    if (!is_file($f)) { fwrite(STDERR, "FALTA $f\n"); exit(1); }
    $G = glosario(file_get_contents($f));
    if (!$G) { fwrite(STDERR, "SIN GLOSARIO $f\n"); exit(1); }
    foreach ($G as $g) {
      if (count($g) < 2 || count($g) > 3) { fwrite(STDERR, "FILA RARA $f: " . json_encode($g, JSON_UNESCAPED_UNICODE) . "\n"); exit(1); }
      $clave = mb_strtolower(trim(strip_tags($g[0])));
      if (isset($vistos[$clave])) { $dup[] = "U{$u['numero']} {$t['numeracion']}: «{$g[0]}» ya en {$vistos[$clave]}"; continue; }
      $vistos[$clave] = $t['numeracion'];
      foreach ($g as $k => $x) { if (strpos($x, ' :: ') !== false || strpos($x, ' ;; ') !== false || strpos($x, "\n") !== false) { fwrite(STDERR, "SEPARADOR en $f\n"); exit(1); } }
      $out[] = trim($g[0]) . ' :: txt` ' . trim($g[1]) . ' :: ' . $t['numeracion'] . ' :: ' . trim($g[2] ?? '');
      $tot++;
    }
  }
}
echo "$asig: $tot conceptos\n"; foreach ($dup as $d) echo "  repetido (se omite): $d\n";
if (!$prueba) file_put_contents("tools/formularios/$asig.txt", implode("\n", $out) . "\n");
else echo implode("\n", $out), "\n";
