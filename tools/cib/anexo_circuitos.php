<?php
/* Genera el anexo «Circuitos eléctricos básicos» (CIB1-AX01) a partir de la página del Aula
   CCH-Docs/circuitos.html: lecciones, estilos (acotados a .anexo-circ) y lógica de simuladores.
   Uso: php tools/cib/anexo_circuitos.php  (desde la raíz del proyecto) */
$src = __DIR__ . '/../../../CCH-Docs/circuitos.html';
$R = realpath(__DIR__ . '/../..');
$h = file_get_contents($src);
if ($h === false) die("No se encontró $src\n");
$h = str_replace("\r\n", "\n", $h);

/* ---------- CSS acotado ---------- */
preg_match('#<style>(.*?)</style>#s', $h, $m);
$css = $m[1];
$out = [];
$skip = '/^\s*(html|body|main|\.app-navbar|\.hero-header|\.side-nav|\.top-nav|\.progress|section\.lesson)\b/';
$inKey = 0;
foreach (explode("\n", $css) as $ln) {
  $t = trim($ln);
  if ($t === '' || strpos($t, '/*') === 0) { $out[] = $ln; continue; }
  if (preg_match($skip, $t)) continue;
  if (strpos($t, ':root') === 0 || strpos($t, '@keyframes') === 0) { $out[] = $ln; continue; }
  if (strpos($t, '@media') === 0) {
    /* @media (prefers-reduced-motion) { .flow, .burst {...} html {...} } */
    $t = preg_replace('/html\s*\{[^}]*\}/', '', $t);
    $t = preg_replace_callback('/(\{\s*|\}\s*)([^{}@]+)\{/', function ($q) { return $q[1] . pref($q[2]) . '{'; }, $t);
    $out[] = $t; continue;
  }
  /* una o varias reglas por línea: sel { ... } sel2 { ... } */
  $out[] = preg_replace_callback('/(^|\})\s*([^{}]+)\{/', function ($q) { return $q[1] . ' ' . pref($q[2]) . '{'; }, $t);
}
function pref($sel) {
  $p = array_map(function ($s) { $s = trim($s); return $s === '' ? '' : '.anexo-circ ' . $s; }, explode(',', $sel));
  return implode(', ', $p) . ' ';
}
$cssOut = "/* Anexo · Circuitos eléctricos básicos (CIB1-AX01). Estilos tomados de la página del Aula circuitos.html,\n   acotados a .anexo-circ para no chocar con css/main.css. Generado por tools/cib/anexo_circuitos.php. */\n" . implode("\n", $out) . "\n" .
  ".anexo-circ section.lesson{scroll-margin-top:calc(var(--header-h,56px) + 3.5rem)}\n.anexo-circ .lesson-card .card-body{min-width:0}\n.anexo-circ canvas{max-width:100%}\n";
/* V-130 (D11): tono AA del texto de color y de los fondos con texto blanco; la fuente del Aula usa los colores de figura */
$cssOut .= "/* V-130 (D11): tono AA del texto de color y de los fondos con texto blanco (mismo matiz, menos luminosidad). Las figuras,\n   los bordes y los pasteles conservan --volt, --amp y --res. Lo agrega tools/cib/anexo_circuitos.php al generar. */\n"
  . ":root{--volt-t:#995900;--amp-t:#186BB6;--res-t:#C62828}\n"
  . ".anexo-circ .t-volt{color:var(--volt-t)}.anexo-circ .t-amp{color:var(--amp-t)}.anexo-circ .t-res{color:var(--res-t)}\n"
  . ".anexo-circ .b-volt{background:var(--volt-t)!important}.anexo-circ .b-amp{background:var(--amp-t)!important}.anexo-circ .b-res{background:var(--res-t)!important}\n"
  . ".anexo-circ .dot.seen{color:#247834}\n"
  . ".anexo-circ .result-big .opacity-75{opacity:.9!important}\n";
file_put_contents("$R/css/anexo-circuitos.css", $cssOut);

/* ---------- HTML de las lecciones ---------- */
$ini = strpos($h, '<!-- ============ 1. ANALOGÍA DEL AGUA');
$fin = strpos($h, '</section>', strpos($h, 'id="s9"')) + strlen('</section>');
$lec = substr($h, $ini, $fin - $ini);
$lec = preg_replace('#\s*<div class="lesson-foot" data-lesson="\d+"></div>#', '', $lec);
/* data-nav para la barra de secciones del sitio */
$lec = preg_replace_callback('#<section class="lesson mb-5" id="s(\d)" data-title="([^"]+)"#', function ($q) {
  $cortos = [1 => 'Agua', 2 => 'V, I, R', 3 => 'CD y CA', 4 => 'Ohm', 5 => 'Colores', 6 => 'LED', 7 => 'Serie y paralelo', 8 => 'Seguridad', 9 => 'Quiz'];
  return '<section class="lesson mb-5" id="s' . $q[1] . '" data-nav="' . $q[1] . '. ' . $cortos[$q[1]] . '" data-title="' . $q[2] . '"';
}, $lec);

/* Encabezados sin saltos de nivel (checklist.json, verificación 53): h4, h5 y h6 bajo un h2 pasan a h3 y conservan su tamaño con la clase h4, h5 o h6 */
function nivelH($t) { $t = preg_replace_callback('#<h([456])(\s+class="([^"]*)")?([^>]*)>#', function ($m) { return '<h3 class="h' . $m[1] . ($m[3] !== '' ? ' ' . $m[3] : '') . '"' . $m[4] . '>'; }, $t); return preg_replace('#</h[456]>#', '</h3>', $t); }
/* ---------- JS ---------- */
$p = strrpos($h, '<script>'); $q = strrpos($h, '</script>');
$js = substr($h, $p + 8, $q - $p - 8);
$js = preg_replace('#function buildNav\(\) \{.*?\n    \}\n#s', "function buildNav() { /* la barra de secciones la arma js/views/tema-view.js */ }\n", $js, 1, $n1);
$js = "/* LABORATORIOS · CIB1-AX01 (Anexo: Circuitos eléctricos básicos).\n   Lógica tomada de la página del Aula circuitos.html (simuladores en canvas/SVG, calculadoras y quiz).\n   Generado por tools/cib/anexo_circuitos.php; la navegación lateral se sustituye por la barra del sitio. */\n(function () {\n" . $js . "\n})();\n";
file_put_contents("$R/js/labs/cib1-anexo-circuitos.js", a11y(nivelH($js)));
echo "buildNav reemplazado: $n1\n";

$fuentes = [
  'OpenStax. <i>Física universitaria, volumen 2</i>, cap. 9 «Corriente y resistencia» (9.4 Ley de Ohm). <a href="https://openstax.org/books/f%C3%ADsica-universitaria-volumen-2/pages/9-4-ley-de-ohm" target="_blank" rel="noopener">openstax.org</a>.',
  'OpenStax. <i>Física universitaria, volumen 2</i>, cap. 10 «Circuitos de corriente directa» (10.2 Resistencias en serie y en paralelo). <a href="https://openstax.org/books/f%C3%ADsica-universitaria-volumen-2/pages/10-2-resistores-en-serie-y-en-paralelo" target="_blank" rel="noopener">openstax.org</a>.',
  'PhET Interactive Simulations, Universidad de Colorado. <a href="https://phet.colorado.edu/es/simulations/ohms-law" target="_blank" rel="noopener"><i>Ley de Ohm</i></a> y <a href="https://phet.colorado.edu/es/simulations/circuit-construction-kit-dc" target="_blank" rel="noopener"><i>Kit de construcción de circuitos: CD</i></a>.',
  'IEC 60062:2016. <i>Marking codes for resistors and capacitors</i> (código de colores de resistencias). <a href="https://webstore.iec.ch/en/publication/25395" target="_blank" rel="noopener">webstore.iec.ch</a>.',
  'Nequiz Medina, P. E. <i>Aula Digital · Circuitos eléctricos</i> (página interactiva que sirvió de base para este anexo).',
];
$fhtml = '<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t"><h3 class="seccion-titulo" id="fuentes-t">Fuentes</h3><ol class="fuentes">' . implode('', array_map(function ($x) { return "<li>$x</li>"; }, $fuentes)) . '</ol></section>';

$page = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>A.1 Circuitos eléctricos básicos · Cibernética y Computación I · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
  <link href="../../css/anexo-circuitos.css" rel="stylesheet">
  <link href="../../css/c3d.css" rel="stylesheet">
</head>
<body data-base="../../" data-codigo="CIB1-AX01">
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad">Anexo complementario · Cibernética y Computación I</h1>
        <p class="tema-hero__tema">A.1 Circuitos eléctricos básicos</p>
        <p class="tema-hero__sub" aria-label="Voltaje igual a corriente por resistencia">V = I · R</p>
        <div class="tema-hero__acciones"><span class="tema-hero__horas">Voltaje · Corriente · Resistencia · Ley de Ohm · LED · Serie y paralelo</span></div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina anexo-circ">
      <article class="tarjeta tarjeta--ctx my-3"><h2 class="h5">¿Por qué este anexo?</h2><p class="mb-0">Este tema <b>no forma parte del Programa de Estudio</b> de Cibernética y Computación I. Se incluye como apoyo para la Unidad 2 (temáticas 2.12 a 2.14), donde se implementan circuitos lógicos con compuertas, resistencias y LED en la protoboard: aquí se repasan las magnitudes eléctricas y la ley de Ohm que se necesitan para conectar un LED sin dañarlo.</p></article>
$lec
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
  <script src="../../js/labs/cib1-anexo-circuitos.js"></script>
  <script src="../../js/3d/c3d.js"></script>
  <script src="../../js/3d/c3d-cib1.js"></script>
  <script src="../../js/3d/c3d-circuitos.js"></script>
</body>
</html>

HTML;
file_put_contents("$R/materias/cib1/anexo-01-circuitos-electricos.html", a11y(nivelH($page)));
echo "ok\n";
require __DIR__ . "/protoboard.php";

/* Accesibilidad (auditoría 2026-12-21): nombre accesible en las figuras SVG, símbolos decorativos ocultos
   (su nombre ya está en el texto de la tarjeta) y zonas del triángulo de Ohm operables con teclado. */
function a11y($t) {
  $t = str_replace('<svg id="ohm-tri" viewBox="0 0 300 180" style="width:100%;max-width:320px">', '<svg id="ohm-tri" viewBox="0 0 300 180" style="width:100%;max-width:320px" role="group" aria-label="Triángulo de la ley de Ohm: V = I × R. Elige V, I o R para calcularla">', $t);
  $t = preg_replace('#<g class="tri-zone" data-v="([VIR])">#', '<g class="tri-zone" data-v="$1" tabindex="0" role="button" aria-label="Calcular $1">', $t);
  $t = str_replace('<svg id="rc-svg" viewBox="0 0 300 100" style="width:100%;max-width:420px">', '<svg id="rc-svg" viewBox="0 0 300 100" style="width:100%;max-width:420px" role="img" aria-label="Resistencia con las franjas de colores elegidas">', $t);
  $t = str_replace('<svg viewBox="0 0 120 150" style="width:110px">', '<svg viewBox="0 0 120 150" style="width:110px" role="img" aria-label="LED: la pata larga es el ánodo (+); la pata corta, del lado plano, es el cátodo (−)">', $t);
  $t = str_replace('<svg viewBox="0 0 80 50" style="width:100%;max-width:110px;height:56px">', '<svg viewBox="0 0 80 50" style="width:100%;max-width:110px;height:56px" aria-hidden="true">', $t);
  $t = str_replace("\$('#ohm-tri').addEventListener('click', e => { const z = e.target.closest('.tri-zone'); if (z) { ohm.target = z.dataset.v; renderOhmInputs(); } });",
    "\$('#ohm-tri').addEventListener('click', e => { const z = e.target.closest('.tri-zone'); if (z) { ohm.target = z.dataset.v; renderOhmInputs(); } });\n      \$('#ohm-tri').addEventListener('keydown', e => { const z = e.target.closest('.tri-zone'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ohm.target = z.dataset.v; renderOhmInputs(); } });", $t);
  return $t;
}
