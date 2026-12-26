<?php
/* Extractor mínimo de texto de PDF (sin GD ni pdftotext). Uso: php tools/pdftxt.php archivo.pdf [salida.txt]
   Soporta flujos FlateDecode, flujos de objetos (ObjStm), páginas en orden por /Kids, fuentes con /ToUnicode
   (bfchar y bfrange) y operadores Tj, TJ, ' y ". Marca cada página con «=== página n ===». */
ini_set('memory_limit', '1024M');
$pdf = file_get_contents($argv[1]);
$OBJ = [];
/* objetos directos */
preg_match_all('/(\d+)\s+(\d+)\s+obj\b/', $pdf, $m, PREG_OFFSET_CAPTURE);
foreach ($m[0] as $i => $x) {
  $ini = $x[1] + strlen($x[0]); $fin = strpos($pdf, 'endobj', $ini); if ($fin === false) continue;
  $OBJ[(int)$m[1][$i][0]] = substr($pdf, $ini, $fin - $ini);
}
function dicc($o) { $p = strpos($o, 'stream'); return $p === false ? $o : substr($o, 0, $p); }
function flujo($o) {
  global $OBJ;
  $p = strpos($o, 'stream'); if ($p === false) return null;
  $p += 6; if ($o[$p] === "\r") $p++; if ($o[$p] === "\n") $p++;
  $q = strrpos($o, 'endstream'); $raw = substr($o, $p, $q - $p);
  $d = dicc($o);
  if (preg_match('#/Length\s+(\d+)\s+0\s+R#', $d, $l) && isset($OBJ[(int)$l[1]])) { $len = (int)trim($OBJ[(int)$l[1]]); if ($len > 0 && $len <= strlen($raw)) $raw = substr($raw, 0, $len); }
  elseif (preg_match('#/Length\s+(\d+)#', $d, $l)) { $len = (int)$l[1]; if ($len > 0 && $len <= strlen($raw)) $raw = substr($raw, 0, $len); }
  if (strpos($d, 'FlateDecode') !== false) { $u = @gzuncompress($raw); if ($u === false) $u = @gzinflate(substr($raw, 2)); return $u === false ? '' : $u; }
  return $raw;
}
/* flujos de objetos */
foreach ($OBJ as $n => $o) {
  if (strpos(dicc($o), '/ObjStm') === false) continue;
  $s = flujo($o); if (!$s) continue;
  preg_match('#/N\s+(\d+)#', dicc($o), $a); preg_match('#/First\s+(\d+)#', dicc($o), $b);
  $N = (int)$a[1]; $F = (int)$b[1];
  $cab = preg_split('/\s+/', trim(substr($s, 0, $F)));
  for ($i = 0; $i < $N; $i++) {
    $num = (int)$cab[2 * $i]; $off = (int)$cab[2 * $i + 1]; $sig = $i + 1 < $N ? (int)$cab[2 * $i + 3] : strlen($s) - $F;
    if (!isset($OBJ[$num])) $OBJ[$num] = substr($s, $F + $off, $sig - $off);
  }
}
function ref($t) { return preg_match('#^\s*(\d+)\s+0\s+R#', $t, $r) ? (int)$r[1] : null; }
function obj($n) { global $OBJ; return $OBJ[$n] ?? ''; }
/* valor de una clave del diccionario (referencia o diccionario en línea) */
function clave($d, $k) {
  $p = strpos($d, '/' . $k); if ($p === false) return null;
  $r = ltrim(substr($d, $p + strlen($k) + 1));
  if (preg_match('#^(\d+)\s+0\s+R#', $r, $x)) return obj((int)$x[1]);
  if (substr($r, 0, 2) === '<<') { $n = 0; for ($i = 0; $i < strlen($r) - 1; $i++) { if (substr($r, $i, 2) === '<<') { $n++; $i++; } elseif (substr($r, $i, 2) === '>>') { $n--; $i++; if (!$n) return substr($r, 0, $i + 1); } } }
  if ($r[0] === '[') return substr($r, 0, strpos($r, ']') + 1);
  return null;
}
/* páginas en orden */
$raiz = null; foreach ($OBJ as $n => $o) if (preg_match('#/Type\s*/Catalog#', $o)) { $raiz = $o; break; }
preg_match('#/Pages\s+(\d+)\s+0\s+R#', $raiz, $pp);
$PAG = [];
function hojas($n, $herRes) {
  global $PAG; $o = dicc(obj($n));
  $res = clave($o, 'Resources') ?? $herRes;
  if (preg_match('#/Type\s*/Pages#', $o)) { preg_match('#/Kids\s*\[([^\]]*)\]#', $o, $k); preg_match_all('#(\d+)\s+0\s+R#', $k[1], $kk); foreach ($kk[1] as $h) hojas((int)$h, $res); }
  else $PAG[] = [$n, $res];
}
hojas((int)$pp[1], null);
$CMAPS = [];
function cmap($fontObj) {
  $d = dicc($fontObj);
  if (!preg_match('#/ToUnicode\s+(\d+)\s+0\s+R#', $d, $t)) return null;
  $n = (int)$t[1]; global $CMAPS; if (isset($CMAPS[$n])) return $CMAPS[$n];
  $s = flujo(obj($n)); $M = ['w' => 1, 'm' => []];
  if (preg_match('#begincodespacerange\s*<([0-9A-Fa-f]+)>#', $s, $c)) $M['w'] = strlen($c[1]) / 2;
  if (strpos($d, '/Type0') === false) $M['w'] = 1;   /* fuente simple: un byte por código */
  $u = function ($h) { $b = hex2bin(strlen($h) % 2 ? '0' . $h : $h); return mb_convert_encoding($b, 'UTF-8', 'UTF-16BE'); };
  preg_match_all('#beginbfchar(.*?)endbfchar#s', $s, $bc);
  foreach ($bc[1] as $blk) { preg_match_all('#<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>#', $blk, $p, PREG_SET_ORDER); foreach ($p as $x) $M['m'][hexdec($x[1])] = $u($x[2]); }
  preg_match_all('#beginbfrange(.*?)endbfrange#s', $s, $br);
  foreach ($br[1] as $blk) {
    preg_match_all('#<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(<[0-9A-Fa-f]+>|\[[^\]]*\])#', $blk, $p, PREG_SET_ORDER);
    foreach ($p as $x) { $a = hexdec($x[1]); $b = hexdec($x[2]);
      if ($x[3][0] === '<') { $v = hexdec(trim($x[3], '<>')); $L = strlen(trim($x[3], '<>')); for ($c = $a; $c <= $b; $c++) $M['m'][$c] = $u(str_pad(dechex($v + $c - $a), $L, '0', STR_PAD_LEFT)); }
      else { preg_match_all('#<([0-9A-Fa-f]+)>#', $x[3], $vv); foreach ($vv[1] as $i => $h) $M['m'][$a + $i] = $u($h); } }
  }
  return $CMAPS[$n] = $M;
}
function decodifica($bytes, $M) {
  if (!$M) return mb_convert_encoding($bytes, 'UTF-8', 'Windows-1252');
  $o = ''; $w = $M['w'];
  for ($i = 0; $i + $w <= strlen($bytes); $i += $w) { $c = $w === 2 ? (ord($bytes[$i]) << 8) | ord($bytes[$i + 1]) : ord($bytes[$i]); $o .= $M['m'][$c] ?? ($w === 1 ? mb_convert_encoding(chr($c), 'UTF-8', 'Windows-1252') : ''); }
  return $o;
}
function literal($s, &$i) {           // cadena (...) con escapes; $i apunta al '('
  $o = ''; $n = 1; $i++;
  while ($i < strlen($s)) {
    $c = $s[$i];
    if ($c === '\\') { $i++; $e = $s[$i];
      if (ctype_digit($e)) { $oc = $e; while (strlen($oc) < 3 && ctype_digit($s[$i + 1] ?? 'x')) { $i++; $oc .= $s[$i]; } $o .= chr(octdec($oc)); }
      else $o .= ['n' => "\n", 'r' => "\r", 't' => "\t", 'b' => "\x08", 'f' => "\f"][$e] ?? $e; }
    elseif ($c === '(') { $n++; $o .= $c; }
    elseif ($c === ')') { $n--; if (!$n) { $i++; return $o; } $o .= $c; }
    else $o .= $c;
    $i++;
  }
  return $o;
}
$sal = '';
foreach ($PAG as $k => [$n, $res]) {
  $po = dicc(obj($n)); $fonts = [];
  $fd = $res ? clave($res, 'Font') : null;
  if ($fd) { preg_match_all('#/([A-Za-z0-9_.+-]+)\s+(\d+)\s+0\s+R#', $fd, $ff, PREG_SET_ORDER); foreach ($ff as $f) $fonts[$f[1]] = cmap(obj((int)$f[2])); }
  $cs = '';
  if (preg_match('#/Contents\s*\[([^\]]*)\]#', $po, $c)) { preg_match_all('#(\d+)\s+0\s+R#', $c[1], $cc); foreach ($cc[1] as $x) $cs .= flujo(obj((int)$x)) . "\n"; }
  elseif (preg_match('#/Contents\s+(\d+)\s+0\s+R#', $po, $c)) $cs = flujo(obj((int)$c[1]));
  $txt = ''; $cur = null; $i = 0; $L = strlen($cs); $pila = [];
  while ($i < $L) {
    $ch = $cs[$i];
    if ($ch === '(') { $pila[] = ['s', literal($cs, $i)]; continue; }
    if ($ch === '<' && ($cs[$i + 1] ?? '') !== '<') { $j = strpos($cs, '>', $i); $pila[] = ['s', hex2bin(preg_replace('/[^0-9A-Fa-f]/', '', substr($cs, $i + 1, $j - $i - 1)) . (strlen(preg_replace('/[^0-9A-Fa-f]/', '', substr($cs, $i + 1, $j - $i - 1))) % 2 ? '0' : ''))]; $i = $j + 1; continue; }
    if ($ch === '[') { $pila[] = ['['] ; $i++; continue; }
    if ($ch === ']') { $arr = []; while ($pila && end($pila)[0] !== '[') array_unshift($arr, array_pop($pila)); array_pop($pila); $pila[] = ['a', $arr]; $i++; continue; }
    if (ctype_space($ch)) { $i++; continue; }
    if (preg_match('/\G[-+]?(\d+\.?\d*|\.\d+)/', $cs, $mm, 0, $i)) { $pila[] = ['n', (float)$mm[0]]; $i += strlen($mm[0]); continue; }
    if ($ch === '/') { preg_match('/\G\/[^\s\/\[\]()<>]*/', $cs, $mm, 0, $i); $pila[] = ['k', substr($mm[0], 1)]; $i += strlen($mm[0]); continue; }
    if (preg_match('/\G[A-Za-z\'"*]+/', $cs, $mm, 0, $i)) {
      $op = $mm[0]; $i += strlen($op);
      if ($op === 'Tf') { foreach (array_reverse($pila) as $p) if ($p[0] === 'k') { $cur = $fonts[$p[1]] ?? null; break; } }
      elseif ($op === 'Tj' || $op === "'" || $op === '"') { if ($op !== 'Tj') $txt .= "\n"; $p = end($pila); if ($p && $p[0] === 's') $txt .= decodifica($p[1], $cur); }
      elseif ($op === 'TJ') { $p = end($pila); if ($p && $p[0] === 'a') foreach ($p[1] as $e) { if ($e[0] === 's') $txt .= decodifica($e[1], $cur); elseif ($e[0] === 'n' && $e[1] < -180) $txt .= ' '; } }
      elseif ($op === 'Td' || $op === 'TD') { $ny = $pila[count($pila) - 1][1] ?? 0; $txt .= abs($ny) > 0.5 ? "\n" : ' '; }
      elseif ($op === 'T*') $txt .= "\n";
      elseif ($op === 'Tm') $txt .= "\n";
      elseif ($op === 'ET') $txt .= "\n";
      elseif ($op === 'BI') { $j = strpos($cs, 'EI', $i); $i = $j === false ? $L : $j + 2; }
      $pila = []; continue;
    }
    $i++;
  }
  $txt = preg_replace("/[ \t]+\n/", "\n", $txt); $txt = preg_replace("/\n{3,}/", "\n\n", $txt);
  $sal .= "\n=== página " . ($k + 1) . " ===\n" . trim($txt) . "\n";
}
if (isset($argv[2])) { file_put_contents($argv[2], $sal); echo count($PAG) . " páginas, " . strlen($sal) . " bytes\n"; } else echo $sal;
