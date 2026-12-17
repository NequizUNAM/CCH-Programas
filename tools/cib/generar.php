<?php
/* Genera las páginas de temática de Cibernética y Computación I y II.
   Uso (desde la raíz del proyecto):  C:\xampp\php\php.exe tools\cib\generar.php [cib1|cib2] [U]
   Cada archivo tools/cib/{asig}_u{n}.php devuelve [codigo => especificación]:
     sub, sub_aria (hero), cuerpo (función que devuelve el HTML; así la numeración COD es estable), js (lista). */
require __DIR__ . '/plantilla.php';

$soloAsig = $argv[1] ?? null; $soloU = $argv[2] ?? null;
$cat = json_decode(file_get_contents(RAIZ . '/data/catalogo.json'), true);
$hechas = [];
foreach ($cat['asignaturas'] as $a) {
  if (!in_array($a['carpeta'], ['cib1', 'cib2'])) continue;
  if ($soloAsig && $a['carpeta'] !== $soloAsig) continue;
  $GLOBALS['ASIG_ACTUAL'] = $a['codigo'];
  foreach ($a['unidades'] as $u) {
    $f = __DIR__ . "/{$a['carpeta']}_u{$u['numero']}.php";
    if (!is_file($f)) continue;
    $specs = require $f;
    foreach ($u['temas'] as $t) {
      if (!isset($specs[$t['codigo']])) continue;
      $s = $specs[$t['codigo']];
      cod_reset_pagina();
      $cuerpo = is_callable($s['cuerpo']) ? $s['cuerpo']() : $s['cuerpo'];
      if ($soloU && (string)$u['numero'] !== (string)$soloU) continue;
      pagina([
        'asig' => $a['codigo'], 'asig_nombre' => $a['nombre'], 'archivo' => $t['archivo'], 'codigo' => $t['codigo'],
        'titulo_doc' => $t['numeracion'] . ' ' . $t['titulo'], 'tema_tit' => $t['numeracion'] . ' ' . $t['titulo'],
        'sub' => $s['sub'], 'sub_aria' => $s['sub_aria'], 'cuerpo' => $cuerpo,
        'js' => $s['js'] ?? (in_array($a['carpeta'] . '-u' . $u['numero'], ['cib1-u3', 'cib2-u2']) ? ['java-eval.js'] : []) + [9 => $a['carpeta'] . '-u' . $u['numero'] . '.js'],
      ]);
      $hechas[] = $t['codigo'];
    }
  }
}
echo count($hechas) . " páginas: " . implode(', ', $hechas) . "\n";
