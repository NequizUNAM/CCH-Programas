<?php
/* Generador de las páginas de Filosofía I-II y Temas Selectos de Filosofía I-II (verificación 120).
   Uso (desde la raíz del repositorio):  php tools/paginas_fil.php [CODIGO ...]
   Solo escribe la página de una temática si ya existe su archivo de datos js/labs/fil/<codigo>.js
   (el renglón «HERO: …» de ese archivo da los nombres del hero). Conserva saltos de línea LF. */
$raiz = dirname(__DIR__);
$cat = json_decode(file_get_contents("$raiz/data/catalogo.json"), true);
$V = '20261224';
$solo = array_slice($argv, 1);
$hechas = 0;
foreach ($cat['asignaturas'] ?? $cat as $a) {
  if (!is_array($a) || !isset($a['codigo']) || !in_array($a['codigo'], ['FIL1', 'FIL2', 'TSF1', 'TSF2'], true)) continue;
  foreach ($a['unidades'] as $u) foreach ($u['temas'] as $t) {
    $cod = $t['codigo'];
    if ($solo && !in_array($cod, $solo, true)) continue;
    $js = 'js/labs/fil/' . strtolower($cod) . '.js';
    if (!is_file("$raiz/$js")) continue;
    $datos = file_get_contents("$raiz/$js");
    $hero = preg_match('/HERO:\s*(.+)/u', $datos, $m) ? trim($m[1]) : '';
    $e = function ($s) { return htmlspecialchars($s, ENT_QUOTES | ENT_HTML5, 'UTF-8'); };
    $tit = $t['numeracion'] . ' ' . $t['titulo'] . ' · ' . $a['nombre'] . ' · NEQUIZ';
    $html = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{$e($tit)}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
  <link href="../../css/3d.css?v=$V" rel="stylesheet">
  <link href="../../css/fil/fil.css?v=$V" rel="stylesheet">
</head>
<body data-base="../../" data-codigo="{$e($cod)}">
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero">
      <div class="contenedor">
        <h1 class="tema-hero__unidad" data-unidad-titulo>{$e('Unidad ' . $u['numero'] . '. ' . $u['titulo'])}</h1>
        <p class="tema-hero__tema" data-tema-titulo>{$e($t['numeracion'] . ' ' . $t['titulo'])}</p>
        <p class="tema-hero__sub">{$e($hero)}</p>
        <div class="tema-hero__acciones">
          <button type="button" class="btn-carta" data-bs-toggle="modal" data-bs-target="#modal-carta">Carta descriptiva</button>
          <span class="tema-hero__horas" data-unidad-horas></span>
        </div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina"><div id="fil-raiz"></div></div>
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
  <script src="../../js/3d/motor3d.js?v=$V"></script>
  <script src="../../js/3d/figura23.js?v=$V"></script>
  <script src="../../js/labs/fil/fil-motor.js?v=$V"></script>
  <script src="../../$js?v=$V"></script>
</body>
</html>

HTML;
    file_put_contents("$raiz/" . $t['archivo'], $html);
    $hechas++;
    echo $cod, ' -> ', $t['archivo'], "\n";
  }
}
echo "Páginas escritas: $hechas\n";
