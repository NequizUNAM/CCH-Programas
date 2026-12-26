<?php
/* Enlaza el glosario común (css/glosario.css + js/views/glosario.js) en las páginas cuyo código aparece en js/views/glosario.js.
   Uso: php tools/glosario.php (después de los generadores y antes de tools/meta_paginas.php). Se puede repetir sin duplicar. */
$R = dirname(__DIR__); chdir($R);
preg_match_all("/'((?:FIL|EST|CIB)\d-(?:U\d-T\d\d|AX\d\d))'/", file_get_contents('js/views/glosario.js'), $m); $cod = array_flip($m[1]);
$v = function ($f) { return $f . '?v=' . substr(md5_file($f), 0, 8); };
$n = 0; $falta = $cod;
foreach (glob('materias/{fil,est,cib}[12]/*.html', GLOB_BRACE) as $f) {
  $t = $o = file_get_contents($f);
  if (!preg_match('/data-codigo="([^"]+)"/', $t, $x)) continue;
  $t = preg_replace('#\s*<link href="\.\./\.\./css/glosario\.css[^>]*>|\s*<script src="\.\./\.\./js/views/glosario\.js[^>]*></script>#', '', $t);
  if (isset($cod[$x[1]])) {
    unset($falta[$x[1]]); $nl = strpos($t, "\r\n") !== false ? "\r\n" : "\n";
    $t = preg_replace('#(\r?\n)?</head>#', $nl . '  <link href="../../' . $v('css/glosario.css') . '" rel="stylesheet">' . $nl . '</head>', $t, 1);
    $t = preg_replace('#(\r?\n)?</body>#', $nl . '  <script src="../../' . $v('js/views/glosario.js') . '"></script>' . $nl . '</body>', $t, 1);
  }
  if ($t !== $o) { file_put_contents($f, $t); $n++; }
}
echo "glosario: $n páginas actualizadas de " . count($cod) . ($falta ? '; sin página: ' . implode(', ', array_keys($falta)) : '') . "\n";
