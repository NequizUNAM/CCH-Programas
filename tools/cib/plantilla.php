<?php
/* Plantilla de página de temática para Cibernética (7 bloques, estilo Aula con colores UNAM).
   Equivalente en PHP de tools/plantilla_tema.py (en este equipo no hay Python; PHP viene con XAMPP).
   Los textos literales del programa (unidad, temática, aprendizajes y carta) los rellena
   js/views/tema-view.js desde data/asignaturas/{asig}.json. Los laboratorios los monta
   js/labs/motor-cib.js + js/labs/{asig}-u{n}.js (un archivo por unidad, registro por código de página).
   Uso: php tools/cib/generar.php */

define('RAIZ', realpath(__DIR__ . '/../..'));

function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); }
function tex($t, $display = false, $cls = '') {
  $c = $cls ? " class=\"$cls\"" : '';
  return $display ? "<div$c data-tex=\"" . h($t) . "\" data-display></div>" : "<span$c data-tex=\"" . h($t) . "\"></span>";
}
/* Material de consulta: tema-view.js lo convierte en un botón de la barra de secciones (pegajosa, bajo el header) que abre un modal */
function consulta($id, $titulo, $icono, $cuerpo, $corto = '') { return "<template class=\"consulta\" data-id=\"$id\" data-titulo=\"" . h($titulo) . "\" data-corto=\"" . h($corto ?: $titulo) . "\" data-icono=\"$icono\">$cuerpo</template>"; }
/* Encabezado de conceptos con subtema opcional (README §11.0) */
/* Botón para ver un diagrama en grande (modal); motor-cib.js clona el SVG de su figura */
function ampliar() { return '<button type="button" class="btn-lab btn-lab--sec fig-ampliar" aria-haspopup="dialog"><i class="bi bi-arrows-fullscreen" aria-hidden="true"></i> Ampliar diagrama</button>'; }
function conceptos($sub = '') { return st('Conceptos y descripciones formales') . ($sub ? "<p class=\"subtema\">$sub</p>" : ''); }
function st($t, $id = '') { $i = $id ? " id=\"$id\"" : ''; return "<h3 class=\"seccion-titulo\"$i>$t</h3>"; }
function tarjeta($tipo, $hh, $cuerpo, $cita = '') {
  $c = $cita ? "<p class=\"cita\">$cita</p>" : '';
  $t = $hh ? "<h3>$hh</h3>" : '';
  return "<article class=\"tarjeta tarjeta--$tipo\">$t$cuerpo$c</article>";
}
function tarjetas($cards, $cols = 2) { $k = $cols > 1 ? " tarjetas--$cols" : ''; return "<div class=\"tarjetas$k\">" . implode('', $cards) . '</div>'; }
function campo($name, $label, $value = '', $tipo = 'text', $at = []) {
  $fid = $at['fid'] ?? $name; unset($at['fid']);
  $ancho = $at['ancho'] ?? ''; unset($at['ancho']);
  $extra = ''; foreach ($at as $k => $v) $extra .= ' ' . str_replace('_', '-', $k) . '="' . h($v) . '"';
  $st = $ancho ? " class=\"mx-ancho\" style=\"--w:$ancho\"" : '';
  if ($tipo === 'select') {
    $ops = ''; foreach ($value as $o) $ops .= '<option value="' . h($o[0]) . '">' . h($o[1]) . '</option>';
    return "<label for=\"$fid\"$st>$label<select id=\"$fid\" name=\"$name\"$extra>$ops</select></label>";
  }
  $im = ($tipo === 'text' && !isset($at['inputmode'])) ? ' inputmode="text"' : '';
  return "<label for=\"$fid\"$st>$label<input id=\"$fid\" name=\"$name\" type=\"$tipo\" value=\"" . h($value) . "\" autocomplete=\"off\" spellcheck=\"false\"$im$extra></label>";
}
function chips($lista) {
  $o = '<div class="mx-chips" role="group" aria-label="Datos de ejemplo">';
  foreach ($lista as $c) $o .= '<button type="button" class="chipx" data-carga="' . h(json_encode($c[1], JSON_UNESCAPED_UNICODE)) . '">' . $c[0] . '</button>';
  return $o . '</div>';
}
/* Ejemplo interactivo (EJ): propuesta + datos propios (localStorage) + pasos Anterior/Siguiente/Reproducir/Restablecer */
function ejemplo($id, $titulo, $intro, $campos, $figura = '', $antes = '', $despues = '', $ch = null, $boton = 'Resolver') {
  /* Ejemplos con figura alta o ancha revisados para escritorio (checklist.json, verificación 48): la figura pasa a la columna izquierda */
  static $DOS = ['ej-jver', 'ej-carac', 'ej-eval', 'ej-obj', 'ej-org', 'ej-objuml', 'ej-uml', 'ej-seq', 'ej-estr', 'ej-estat', 'ej-cap', 'ej-rie', 'ej-jer', 'ej-capas', 'ej-dos', 'ej-coord', 'ej-radio'];
  if ($figura !== '' && in_array($id, $DOS, true) && strpos($figura, 'lab-dos__fig') === false) $figura = '<div class="lab-dos__fig">' . $figura . (strpos($figura, '<svg') !== false ? ampliar() : '') . '</div>';
  $dos = strpos($figura, 'lab-dos__fig') !== false ? ' lab-dos' : ''; /* diagrama a la izquierda y pasos a la derecha en escritorio */
  return st($titulo) . "<article class=\"tarjeta tarjeta--lab$dos\" id=\"$id\"><p>$intro</p>$antes" . ($ch ? chips($ch) : '') .
    '<form class="lab-form" novalidate>' . implode('', $campos) . "<button type=\"submit\" class=\"btn-lab\">$boton</button>" .
    '<button type="button" class="btn-lab btn-lab--sec" data-accion="restablecer">Restablecer propuesta</button></form>' .
    "<p class=\"lab-msg\" role=\"alert\"></p>$figura<div class=\"mx-resumen\" aria-live=\"polite\"></div>$despues<div class=\"pasos\"></div></article>";
}
/* Panel visual al final de un ejemplo (checklist.json, verificaciones 65–68: ficha de una persona en Cib I 1.2; js/labs/cib1-precursores.js) */
function fvPanel($html) {
  $p = '<section class="fv" id="fv" aria-labelledby="fv-h"><h4 class="fv__h" id="fv-h"><i class="bi bi-easel2" aria-hidden="true"></i> Para entender lo que hizo: <span id="fv-quien"></span></h4>' .
    '<div class="fv__tabs" id="fv-tabs" role="tablist" aria-label="Visuales de la persona"></div><div class="fv__body" id="fv-b" role="tabpanel"></div></section>';
  $k = strrpos($html, '</article>');
  return substr($html, 0, $k) . $p . substr($html, $k);
}
/* Actividad plegable «Inténtalo tú mismo» (laboratorio libre) */
function actividad($id, $cuerpo, $txt = 'Actividad: Inténtalo tú mismo') {
  return "<section class=\"intenta\" id=\"$id\"><h3 class=\"intenta__h\"><button type=\"button\" class=\"intenta__btn\" aria-expanded=\"false\" aria-controls=\"$id-cuerpo\">$txt</button></h3><div class=\"intenta__cuerpo\" id=\"$id-cuerpo\" hidden>$cuerpo</div></section>";
}
/* Reto verificable dentro de una actividad (checklist.json, verificación 56): $items = [['p'=>…,'ok'=>…,'no'=>[…],'r'=>…] | ['g'=>'generador']] (motor-cib.js, CIB.reto) */
function reto($id, $intro, $items) {
  return actividad($id, "<p>$intro</p><div class=\"reto\" id=\"$id-reto\" data-reto=\"" . h(json_encode($items, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)) . '"></div>');
}
function explora($id, $titulo, $cuerpo) { return st($titulo) . "<article class=\"tarjeta tarjeta--lab\" id=\"$id\">$cuerpo</article>"; }
function svg($aria, $vb = '0 0 640 320', $cls = 'mx-fig', $extra = '') { return "<svg class=\"$cls\" viewBox=\"$vb\" role=\"img\" aria-label=\"" . h($aria) . "\"$extra></svg>"; }
function leccion($id, $nav, $color, $num, $cuerpo, $apr = null, $tit = null, $small = '') {
  if ($apr !== null) { $hh = "<h2 class=\"leccion__apr\" id=\"apr-$id\" data-aprendizaje=\"$apr\">Aprendizaje $apr</h2>"; $lab = "apr-$id"; }
  else { $hh = "<h2 class=\"leccion__tit\" id=\"tit-$id\">$tit</h2>"; $lab = "tit-$id"; }
  $s = $small ? "<small>$small</small>" : '';
  return "<section class=\"leccion revela\" id=\"$id\" data-nav=\"" . h($nav) . "\" style=\"--c:$color\" aria-labelledby=\"$lab\">" .
    "<div class=\"leccion__head\"><span class=\"leccion__num\" aria-hidden=\"true\">$num</span><div>$hh$s</div></div><div class=\"leccion__body\">$cuerpo</div></section>";
}
function ejercicios($nota = 'Tus respuestas no se guardan al recargar; usa el ícono del ojo para ver u ocultar la resolución paso a paso y «Otro ejercicio» para practicar con datos nuevos.') {
  return leccion('ejercicios', 'Ejercicios', '#880E4F', '✎', '<div id="banco-ejercicios"></div>', null, 'Actividades y autoevaluación', $nota);
}
function fuentes($lista) {
  return '<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t">' . st('Fuentes', 'fuentes-t') . '<ol class="fuentes">' .
    implode('', array_map(function ($x) { return "<li>$x</li>"; }, $lista)) . '</ol></section>';
}
function enlace($url, $texto) { return '<a href="' . h($url) . '" target="_blank" rel="noopener">' . $texto . '</a>'; }
function lista($items, $cls = '') { return '<ul' . ($cls ? " class=\"$cls\"" : '') . '>' . implode('', array_map(function ($x) { return "<li>$x</li>"; }, $items)) . '</ul>'; }
function tabla($head, $rows, $cls = 'tabla-eq') {
  $o = "<div class=\"tabla-wrap\"><table class=\"$cls\"><thead><tr>";
  foreach ($head as $x) $o .= "<th scope=\"col\">$x</th>";
  $o .= '</tr></thead><tbody>';
  foreach ($rows as $r) { $o .= '<tr>'; foreach ($r as $c) $o .= "<td>$c</td>"; $o .= '</tr>'; }
  return $o . '</tbody></table></div>';
}

/* ---------- Código (COD-U{u}-{nn}) ---------- */
$GLOBALS['COD'] = ['pagina' => [], 'cont' => []];
function cod_reset_pagina() { $GLOBALS['COD']['pagina'] = []; }
/* $clave_u: número de unidad; el consecutivo se lleva por asignatura y unidad */
function codigo($u, $titulo, $code, $salida = null, $lang = 'java', $asig = null) {
  $asig = $asig ?? $GLOBALS['ASIG_ACTUAL'];
  $k = "$asig-$u"; $GLOBALS['COD']['cont'][$k] = ($GLOBALS['COD']['cont'][$k] ?? 0) + 1;
  $nn = sprintf('%02d', $GLOBALS['COD']['cont'][$k]);
  $clave = "COD-U$u-$nn"; $id = strtolower("cod-u$u-$nn");
  $GLOBALS['COD']['pagina'][] = [$clave, $id, $titulo];
  $code = rtrim(str_replace("\r\n", "\n", $code));
  $sal = $salida !== null ? '<div class="code-card__salida"><span>' . ($lang === 'pseudo' ? 'Salida en PSeInt' : 'Salida esperada en consola') . '</span><pre>' . h(rtrim($salida)) . '</pre></div>' : '';
  return "<figure class=\"code-card code-card--oscuro\" id=\"$id\" data-lang=\"$lang\"><figcaption class=\"code-card__cab\"><span class=\"code-card__clave\">$clave</span><span class=\"code-card__tit\">" . h($titulo) . "</span></figcaption>" .
    "<pre class=\"code-card__pre\" tabindex=\"0\"><code>" . h($code) . "</code></pre>$sal</figure>";
}
function indice_codigo() {
  $L = $GLOBALS['COD']['pagina']; if (!$L) return '';
  $o = '<nav class="cod-indice" aria-labelledby="cod-indice-t"><h2 id="cod-indice-t"><i class="bi bi-code-slash" aria-hidden="true"></i> Códigos de esta página</h2><ol>';
  foreach ($L as $c) $o .= "<li><a href=\"#{$c[1]}\"><b>{$c[0]}</b> " . h($c[2]) . '</a></li>';
  return $o . '</ol></nav>';
}
/* REGLA «Ventana IDE» (punto 75): un programa formado por varias clases se presenta en UNA ventana
   con pestañas (Bootstrap nav-tabs), barra de IDE (▶ ejecutar verde, ↺ reiniciar, 🐞 depurar paso a paso)
   y consola. $archivos = [[nombre, código], …]; cada archivo conserva su clave COD-Ux-nn en el índice.
   $traza = [[archivo(índice), línea, nota, [vars], salida], …] para el modo depurar. */
$GLOBALS['IDE_N'] = 0;
function ide($u, $titulo, $archivos, $salida = null, $traza = null, $lang = 'java', $op = []) {
  $GLOBALS['IDE_N']++; $n = $GLOBALS['IDE_N']; $asig = $GLOBALS['ASIG_ACTUAL'];
  $tabs = ''; $panes = ''; $ids = [];
  foreach ($archivos as $i => $a) {
    $k = "$asig-$u"; $GLOBALS['COD']['cont'][$k] = ($GLOBALS['COD']['cont'][$k] ?? 0) + 1;
    $nn = sprintf('%02d', $GLOBALS['COD']['cont'][$k]); $clave = "COD-U$u-$nn"; $id = strtolower("cod-u$u-$nn"); $ids[] = $id;
    $GLOBALS['COD']['pagina'][] = [$clave, $id, $a[0]];
    $act = $i === ($op['activa'] ?? 0); $code = rtrim(str_replace("\r\n", "\n", $a[1]));
    $ico = $lang === 'java' ? 'bi-filetype-java' : 'bi-file-earmark-code';
    $tabs .= '<li class="nav-item" role="presentation"><button class="nav-link' . ($act ? ' active' : '') . '" id="t-' . $id . '" data-bs-toggle="tab" data-bs-target="#' . $id . '" type="button" role="tab" aria-controls="' . $id . '" aria-selected="' . ($act ? 'true' : 'false') . '" data-i="' . $i . '"><i class="bi ' . $ico . '" aria-hidden="true"></i> ' . h($a[0]) . ' <small>' . $clave . '</small></button></li>';
    $panes .= '<div class="tab-pane' . ($act ? ' show active' : '') . '" id="' . $id . '" role="tabpanel" aria-labelledby="t-' . $id . '" tabindex="0"><div class="code-card code-card--oscuro ide__card" data-lang="' . $lang . '"><pre class="code-card__pre" tabindex="-1"><code>' . h($code) . '</code></pre></div></div>';
  }
  $dbg = $traza ? '<button type="button" class="ide-btn ide-btn--dbg" data-ide="debug" aria-pressed="false" aria-label="Depurar paso a paso" title="Depurar paso a paso"><i class="bi bi-bug-fill" aria-hidden="true"></i></button><button type="button" class="ide-btn" data-ide="step" aria-label="Siguiente paso de la depuración" title="Siguiente paso" hidden><i class="bi bi-skip-end-fill" aria-hidden="true"></i></button>' : '';
  /* la línea de cada paso puede darse como texto: se busca en el archivo ("texto@2" = 2.ª aparición) */
  if ($traza) foreach ($traza as &$t) if (is_string($t[1])) {
    $q = $t[1]; $k = 1; if (preg_match('/^(.*)@(\d+)$/s', $q, $m)) { $q = $m[1]; $k = (int)$m[2]; }
    $L = explode("\n", str_replace("\r\n", "\n", $archivos[$t[0]][1])); $c = 0; $ln = 0;
    foreach ($L as $i => $x) if (strpos($x, $q) !== false && ++$c === $k) { $ln = $i + 1; break; }
    if (!$ln) { fwrite(STDERR, "ide(): no se encontró «$q» en {$archivos[$t[0]][0]}\n"); exit(1); }
    $t[1] = $ln;
  }
  unset($t);
  $data = json_encode(['salida' => $salida === null ? '' : rtrim($salida), 'traza' => $traza ?: [], 'archivos' => array_map(fn($a) => $a[0], $archivos)], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG);
  return '<figure class="ide" id="ide-' . $n . '"><figcaption class="ide__cab"><span class="ide__tit"><span class="ide__dots" aria-hidden="true"><i></i><i></i><i></i></span><i class="bi bi-window-stack" aria-hidden="true"></i> ' . h($titulo) . '</span>' .
    '<span class="ide__tool" role="toolbar" aria-label="Controles del IDE: ' . h($titulo) . '"><button type="button" class="ide-btn ide-btn--run" data-ide="run"' . ($salida === null ? ' disabled aria-label="Ejecutar: no disponible, estos archivos no tienen main" title="Sin main: se usan desde otro programa"' : ' aria-label="Ejecutar el programa" title="Ejecutar"') . '><i class="bi bi-play-fill" aria-hidden="true"></i></button><button type="button" class="ide-btn" data-ide="reset" aria-label="Reiniciar" title="Reiniciar"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i></button>' . $dbg .
    '<button type="button" class="ide-btn" data-ide="copiar" aria-label="Copiar el archivo de la pestaña activa" title="Copiar"><i class="bi bi-clipboard" aria-hidden="true"></i></button></span></figcaption>' .
    '<ul class="nav nav-tabs ide__tabs" role="tablist">' . $tabs . '</ul><div class="tab-content ide__panes">' . $panes . '</div>' .
    '<div class="ide__bajo"><div class="ide__vars" hidden><span class="ide__lbl"><i class="bi bi-memory" aria-hidden="true"></i> Variables</span><div class="ide__vlist" aria-live="polite"></div><p class="ide__nota" aria-live="polite"></p></div>' .
    '<div class="ide__cons"><span class="ide__lbl"><i class="bi bi-terminal" aria-hidden="true"></i> Consola</span><pre class="ide__out" aria-live="polite">' . ($salida === null ? 'Estos archivos no tienen main: se usan desde otro programa.' : '') . '</pre></div></div>' .
    '<script type="application/json" class="ide-data">' . $data . '</script></figure>';
}
/* Prueba de escritorio: tarjeta de código + variables + consola, dentro de un EJ */
function traza($id, $titulo, $intro, $campos, $card, $ch = null, $boton = 'Ejecutar prueba de escritorio', $extra = '') {
  $fig = '<div class="traza">' . $card . '<div class="traza-panel"><h4>Variables (memoria)</h4><div class="traza-vars"></div><h4>Consola</h4><pre class="traza-consola" aria-live="polite"></pre></div></div>';
  /* con diagrama de flujo: el diagrama va en la columna izquierda y la prueba de escritorio con sus pasos en la derecha */
  $fig = strpos($extra, 'flujo-fig') !== false ? '<div class="lab-dos__fig">' . $extra . '</div><div class="lab-dos__der">' . $fig . '</div>' : $fig . $extra;
  return ejemplo($id, $titulo, $intro, $campos, $fig, '', '', $ch, $boton);
}

/* ---------- Página completa ---------- */
function pagina($p) {
  $base = '../../';
  $asig = $p['asig']; $nombre = $p['asig_nombre'];
  $archivo = $p['archivo'];
  $scripts = '';
  /* G29 (verificación 131): figuras 2D | 3D con three.js en todo Cibernética I (css/c3d.css + js/3d/c3d.js).
     G34: en Cib I abren solo en 3D (c3d.js lo decide por data-codigo) y js/3d/c3d-cib1.js trae sus piezas propias */
  $c3d = strpos($p['codigo'], 'CIB1') === 0;
  /* G41: en Cib II solo las temáticas con figuras; abren en 3D con interruptor y sus piezas están en js/3d/c3d-cib2.js */
  $c3d2 = in_array($p['codigo'], ['CIB2-U1-T01', 'CIB2-U1-T02', 'CIB2-U1-T03', 'CIB2-U1-T04', 'CIB2-U1-T05', 'CIB2-U2-T02', 'CIB2-U2-T04', 'CIB2-U2-T08', 'CIB2-U2-T09',
    'CIB2-U3-T01', 'CIB2-U3-T03', 'CIB2-U3-T04', 'CIB2-U3-T05', 'CIB2-U4-T01', 'CIB2-U4-T02', 'CIB2-U4-T03', 'CIB2-U4-T04', 'CIB2-U4-T06'], true);
  $piezas = $c3d2 ? 'c3d-cib2.js' : 'c3d-cib1.js'; $c3d = $c3d || $c3d2;
  foreach ($p['js'] as $j) $scripts .= "  <script src=\"{$base}js/labs/$j\"></script>\n";
  $cuerpo = preg_replace_callback('~<pre class="mini-pre">(.*?)</pre>~s', function ($m) { return '<pre class="mini-pre">' . str_replace(['\\n', '\\t'], ["\n", "\t"], $m[1]) . '</pre>'; }, $p['cuerpo']);
  $idx = indice_codigo();
  if ($idx) $cuerpo = $idx . "\n" . $cuerpo;
  $html = '<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>' . h($p['titulo_doc']) . ' · ' . h($nombre) . ' · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="' . $base . 'css/main.css" rel="stylesheet">
' . implode('', array_map(function ($c) use ($base) { return '  <link href="' . $base . 'css/' . $c . '" rel="stylesheet">' . "\n"; }, $p['css'] ?? [])) . ($c3d ? '  <link href="' . $base . 'css/c3d.css" rel="stylesheet">' . "\n" : '') . '</head>
<body data-base="' . $base . '" data-codigo="' . $p['codigo'] . '"' . ($c3d2 ? ' data-c3d="abre"' : '') . '>
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad" data-unidad-titulo>Unidad</h1>
        <p class="tema-hero__tema" data-tema-titulo>' . h($p['tema_tit']) . '</p>
        <p class="tema-hero__sub" aria-label="' . h($p['sub_aria']) . '">' . $p['sub'] . '</p>
        <div class="tema-hero__acciones">
          <button type="button" class="btn-carta" data-bs-toggle="modal" data-bs-target="#modal-carta">Carta descriptiva</button>
          <span class="tema-hero__horas" data-unidad-horas></span>
        </div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina">
' . $cuerpo . '
    </div>
  </main>
  <div id="site-footer"></div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/jsrender@1.0.13/jsrender.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
  <script src="' . $base . 'js/config.js"></script>
  <script src="' . $base . 'js/model/data.js"></script>
  <script src="' . $base . 'js/views/header.js"></script>
  <script src="' . $base . 'js/views/footer.js"></script>
  <script src="' . $base . 'js/views/util.js"></script>
  <script src="' . $base . 'js/views/asignatura-view.js"></script>
  <script src="' . $base . 'js/views/tema-view.js"></script>
  <script src="' . $base . 'js/controllers/app.js"></script>
  <script src="' . $base . 'js/labs/motor-mat.js"></script>
  <script src="' . $base . 'js/labs/motor-cib.js"></script>
' . $scripts . ($c3d ? '  <script src="' . $base . 'js/3d/c3d.js"></script>' . "\n" . '  <script src="' . $base . 'js/3d/' . $piezas . '"></script>' . "\n" : '') . '</body>
</html>
';
  file_put_contents(RAIZ . '/' . $archivo, $html);
  return $archivo;
}

/* ---------- Fuentes frecuentes ---------- */
function F($k) {
  static $F = null;
  if ($F === null) $F = [
    'prog' => 'Escuela Nacional Colegio de Ciencias y Humanidades, UNAM. ' . enlace('https://dgire.unam.mx/images/planes/cch25/CIBERNETICA_COMPUTACION_I_II.pdf', '<i>Programa de Estudio. Cibernética y Computación I–II</i>') . ', Primera edición, julio de 2024.',
    'portal1' => 'CCH-UNAM. ' . enlace('https://e1.portalacademico.cch.unam.mx/alumno/cibernetica1', '<i>Portal Académico: Cibernética y Computación I</i>') . ' (objetos de aprendizaje por unidad).',
    'aac' => 'Kuphaldt, T. R. ' . enlace('https://www.allaboutcircuits.com/textbook/digital/', '<i>Lessons in Electric Circuits, Vol. IV — Digital</i>') . ' (libro abierto, licencia Design Science License).',
    'oracle-tut' => 'Oracle. ' . enlace('https://docs.oracle.com/javase/tutorial/java/', '<i>The Java Tutorials: Learning the Java Language</i>') . '.',
    'oracle-api' => 'Oracle. ' . enlace('https://docs.oracle.com/en/java/javase/21/docs/api/index.html', '<i>Java SE 21 &amp; JDK 21 — API Specification</i>') . '.',
    'jls' => 'Gosling, J. <i>et al.</i> ' . enlace('https://docs.oracle.com/javase/specs/jls/se21/html/index.html', '<i>The Java Language Specification, Java SE 21 Edition</i>') . '. Oracle, 2023.',
    'swing' => 'Oracle. ' . enlace('https://docs.oracle.com/javase/tutorial/uiswing/', '<i>The Java Tutorials: Creating a GUI With Swing</i>') . '.',
    'uml' => 'Object Management Group. ' . enlace('https://www.omg.org/spec/UML/2.5.1', '<i>Unified Modeling Language (UML), versión 2.5.1</i>') . ', 2017.',
    'pseint' => 'Novara, P. ' . enlace('https://pseint.sourceforge.net/', '<i>PSeInt</i>') . ' (intérprete de pseudocódigo en español, software libre).',
    'nequiz' => 'Nequiz Medina, P. E. <i>Aula Digital</i> (páginas interactivas de Cibernética: compuertas lógicas, conversiones, precursores, protoboard y circuitos) que sirvieron de base.',
  ];
  return $F[$k];
}
