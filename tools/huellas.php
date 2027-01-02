<?php
/* Huellas ?v= de las hojas de estilo y scripts locales (G26, punto 2).
   Uso, desde la raíz del repositorio:  php tools/huellas.php          (aplica)
                                        php tools/huellas.php --revisar (solo cuenta lo que cambiaría; sale con 1 si hay cambios)
   Cada <link href> y <script src> que apunta a un .css o .js local recibe ?v= con los 8 primeros caracteres del md5
   de su contenido con los fines de línea normalizados a LF, así la huella es la misma en Windows (CRLF) y en GitHub (LF).
   Se corre después de cambiar cualquier .css o .js, o después de correr un generador (tools/*.py, tools/*.php).
   Fuera a propósito: el anexo de Swing (materias/cib2/anexo-01-swing-en-tu-celular.html), cuyo service worker
   trae primero la red y guarda los archivos por su dirección sin ?v=; y lo que no se publica (tools/, docs/, temporal/). */
$R = dirname(__DIR__); chdir($R);
$revisar = in_array('--revisar', $argv, true);
$fuera = ['materias/cib2/anexo-01-swing-en-tu-celular.html'];
$cache = [];
$huella = function ($ruta) use (&$cache) {
  if (!isset($cache[$ruta])) $cache[$ruta] = is_file($ruta) ? substr(md5(str_replace("\r\n", "\n", file_get_contents($ruta))), 0, 8) : null;
  return $cache[$ruta];
};
$paginas = array_merge(['index.html', '404.html'], glob('materias/*/*.html'), glob('infografias/*.html'), glob('infografias/*/*.html'), glob('anexos/*.html'));
$paginas = array_values(array_unique(array_filter($paginas, function ($p) use ($fuera) { return is_file($p) && !in_array($p, $fuera, true); })));
$nPag = 0; $nRef = 0; $faltan = [];
foreach ($paginas as $p) {
  $t = file_get_contents($p);
  $dir = dirname($p);
  $n = preg_replace_callback('/\b(href|src)="((?!https?:|\/\/|data:)[^"?#]+\.(?:css|js))(?:\?v=[^"#]*)?"/', function ($m) use ($dir, $huella, &$nRef, &$faltan, $p) {
    $ruta = $dir . '/' . $m[2];
    $partes = [];
    foreach (explode('/', $ruta) as $s) { if ($s === '..') array_pop($partes); elseif ($s !== '.' && $s !== '') $partes[] = $s; }
    $h = $huella(implode('/', $partes));
    if ($h === null) { $faltan[] = "$p → {$m[2]}"; return $m[0]; }
    $nuevo = $m[1] . '="' . $m[2] . '?v=' . $h . '"';
    if ($nuevo !== $m[0]) $nRef++;
    return $nuevo;
  }, $t);
  if ($n !== $t) { $nPag++; if (!$revisar) file_put_contents($p, $n); }
}
foreach ($faltan as $f) fwrite(STDERR, "No existe: $f\n");
echo ($revisar ? 'Por cambiar: ' : 'Huellas actualizadas: ') . "$nRef referencias en $nPag páginas (" . count($paginas) . " revisadas).\n";
exit($revisar && $nRef ? 1 : 0);
