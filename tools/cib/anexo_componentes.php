<?php
/* Genera el anexo «Componentes de una computadora en 3D» (CIB1-AX03, G35): modelos three.js construidos desde cero
   (PC de escritorio, laptop y unidades HDD, SSD SATA y NVMe), desarmado con ficha por componente, simulación de
   mantenimiento preventivo y correctivo con sonidos. Laboratorio: js/labs/cib1-anexo-componentes.js; estilos:
   css/anexo-componentes.css. Uso: php tools/cib/anexo_componentes.php  (desde la raíz del proyecto) */
$R = realpath(__DIR__ . '/../..');

function seccion($id, $n, $nav, $c, $tit, $sub, $cuerpo) {
  return '<section class="leccion revela" id="' . $id . '" data-nav="' . $nav . '" style="--c:' . $c . '" aria-labelledby="' . $id . '-t"><div class="leccion__head"><span class="leccion__num" aria-hidden="true">' . $n . '</span><div><h2 class="leccion__tit" id="' . $id . '-t">' . $tit . '</h2><small>' . $sub . '</small></div></div><div class="leccion__body">' . $cuerpo . '</div></section>';
}
function escena($aria, $n) {
  return '<div class="pc-marco"><div class="pc-escena" aria-hidden="false"><canvas class="pc-cv pc-cv--fondo" aria-hidden="true"></canvas><canvas class="pc-cv pc-cv--frente" tabindex="0" role="img" aria-label="' . $aria . '"></canvas><p class="pc-cargando" role="status">Cargando el modelo 3D…</p></div>' .
    '<aside class="pc-ficha" id="pc-ficha-' . $n . '" aria-live="polite" aria-labelledby="pc-ficha-' . $n . '-t" hidden></aside></div>' .
    '<div class="pc-ctl" role="toolbar" aria-label="Controles de la vista 3D">' .
    implode('', array_map(function ($b) { return '<button type="button" data-a="' . $b[0] . '" aria-label="' . $b[2] . '" title="' . $b[2] . '"><span aria-hidden="true">' . $b[1] . '</span></button>'; },
      [['izq', '⟲', 'Girar a la izquierda'], ['der', '⟳', 'Girar a la derecha'], ['arr', '▲', 'Ver desde más arriba'], ['aba', '▼', 'Ver desde más abajo'], ['mas', '+', 'Acercar'], ['men', '−', 'Alejar'], ['ini', '◎', 'Volver a la vista inicial']])) . '</div>' .
    '<p class="pc-ayuda">Arrastra para girar (en el celular, desliza de lado) · Ctrl + rueda o + y − para acercar · toca una pieza o su botón para verla de cerca · Esc para volver.</p>';
}
$son = '<button type="button" class="pc-tog" data-pc-sonido aria-pressed="true"><i class="bi bi-volume-up" aria-hidden="true"></i> Sonido: sí</button>';

$s1 = seccion('x1', '1', '1. Explora el equipo', '#1D4ED8', 'Explora una computadora por dentro', 'PC de escritorio y laptop: gira, desarma y elige un componente',
  '<p>Cada componente tiene su color. Al elegir uno, se separa y se amplía, el resto del equipo se difumina y aparece su ficha: qué es, para qué sirve, sus datos y cómo se cuida. Los modelos son representaciones didácticas: las piezas reales cambian de forma y lugar según la marca.</p>' .
  '<div id="pc-explora"><div class="pc-barra"><div class="pc-seg" role="group" aria-label="Equipo"><button type="button" data-eq="esc" aria-pressed="true"><i class="bi bi-pc-display" aria-hidden="true"></i> PC de escritorio</button><button type="button" data-eq="lap" aria-pressed="false"><i class="bi bi-laptop" aria-hidden="true"></i> Laptop</button></div>' .
  '<button type="button" class="pc-tog" data-pc="desarma" aria-pressed="false">Desarmar</button><label class="pc-sep" id="pc-sep">Separación <input type="range" min="0" max="100" value="0"></label><button type="button" class="pc-tog" data-pc="nombres" aria-pressed="false"><i class="bi bi-tags" aria-hidden="true"></i> Nombres</button>' . $son . '</div>' .
  escena('Modelo 3D de una PC de escritorio. Arrastra para girar; elige un componente en la lista o tocándolo.', 1) .
  '<h3 class="seccion-titulo">Componentes</h3><div class="pc-chips" role="group" aria-label="Componentes del equipo"></div></div>' .
  '<h3 class="seccion-titulo">Cada componente por dentro</h3><p>Elige una pieza: se separa en capas numeradas. Muévelas con «Separación» y vuelve a unirlas. Son modelos didácticos: no están a escala entre sí.</p><div id="pc-interior"></div>');

$tabla = '<div class="tabla-wrap"><table class="pc-tabla"><caption class="visually-hidden">Comparación de disco duro, SSD SATA y SSD NVMe</caption><thead><tr><th scope="col">Característica</th><th scope="col" class="c-hdd">Disco duro (HDD)</th><th scope="col" class="c-ssd">SSD SATA</th><th scope="col" class="c-nvme">SSD NVMe M.2</th></tr></thead><tbody>' .
  '<tr><th scope="row">Cómo guarda los datos</th><td>Magnetismo en platos que giran</td><td>Memoria flash NAND</td><td>Memoria flash NAND</td></tr>' .
  '<tr><th scope="row">Piezas móviles</th><td>Sí: platos (5 400 o 7 200 rpm en equipos de consumo) y brazo con cabezas</td><td>No</td><td>No</td></tr>' .
  '<tr><th scope="row">Interfaz</th><td>SATA (protocolo AHCI)</td><td>SATA (protocolo AHCI)</td><td>PCI Express ×4 con protocolo NVMe</td></tr>' .
  '<tr><th scope="row">Máximo de la interfaz</th><td>SATA III: 6 Gbit/s ≈ 600 MB/s</td><td>SATA III: 6 Gbit/s ≈ 600 MB/s</td><td>≈ 3.9 GB/s (PCIe 3.0), ≈ 7.9 GB/s (4.0), ≈ 15.8 GB/s (5.0), por sentido</td></tr>' .
  '<tr><th scope="row">Colas de comandos</th><td colspan="2">AHCI: 1 cola de hasta 32 comandos</td><td>Hasta 65 535 colas de 65 536 comandos</td></tr>' .
  '<tr><th scope="row">Formato</th><td>3.5" (escritorio) y 2.5" (laptop)</td><td>2.5" (también existe en M.2 con muesca B)</td><td>M.2 2280: 22 mm × 80 mm, muesca M</td></tr>' .
  '<tr><th scope="row">Conexión</th><td colspan="2">Datos SATA (7 conductores) y energía SATA (15 pines)</td><td>Directo en la ranura M.2 de la tarjeta madre</td></tr>' .
  '</tbody></table></div><p class="mx-nota">Los máximos son del canal de comunicación; la velocidad real depende de cada unidad. Datos: Wikipedia («SATA», «M.2», «PCI Express», «NVM Express», «Hard disk drive» y «Solid-state drive»).</p>';
$s2 = seccion('x2', '2', '2. Almacenamiento', '#B45309', 'Almacenamiento: HDD, SSD SATA y NVMe', 'Las tres unidades por dentro y comparadas',
  '<p>El disco duro está abierto para ver sus platos y su brazo; el SSD SATA tiene la carcasa transparente para ver su controlador y sus chips de memoria; el NVMe es una tarjeta M.2 con sus chips a la vista.</p>' .
  '<div id="pc-unidades"><div class="pc-barra"><button type="button" class="pc-tog" data-pc="gira" aria-pressed="false"><i class="bi bi-disc" aria-hidden="true"></i> Ver girar el disco duro</button>' . $son . '</div>' .
  escena('Modelo 3D de las tres unidades de almacenamiento.', 2) . '<h3 class="seccion-titulo">Unidades</h3><div class="pc-chips" role="group" aria-label="Unidades de almacenamiento"></div></div>' .
  '<h3 class="seccion-titulo">Comparación</h3>' . $tabla);

$s3 = seccion('x3', '3', '3. Mantenimiento', '#0284C7', 'Simulación de mantenimiento preventivo y correctivo', 'Escritorio y laptop, paso a paso y con sonido',
  '<div class="pc-defs"><article style="--dc:#15803D;--dt:#14532D"><h3><i class="bi bi-shield-check" aria-hidden="true"></i> Preventivo</h3><p>Se hace de forma programada para <b>evitar</b> fallas: limpieza, revisión y cambio de piezas antes de que fallen.</p></article>' .
  '<article style="--dc:#DC2626;--dt:#991B1B"><h3><i class="bi bi-tools" aria-hidden="true"></i> Correctivo</h3><p>Se hace <b>después</b> de una falla, para repararla: puede ser una reparación inmediata o una intervención planeada para otro día.</p></article>' .
  '<article style="--dc:#CA8A04;--dt:#713F12"><h3><i class="bi bi-exclamation-triangle" aria-hidden="true"></i> Antes de abrir</h3><p>Equipo apagado y desconectado, descarga de estática, nada de aspiradora doméstica ni líquidos directos. Abrir algunas laptops puede anular la garantía.</p></article></div>' .
  '<div id="pc-mant"><div class="pc-barra"><div class="pc-seg" role="group" aria-label="Equipo"><button type="button" data-mk="esc" data-grupo="eq" aria-pressed="true">PC de escritorio</button><button type="button" data-mk="lap" data-grupo="eq" aria-pressed="false">Laptop</button></div>' .
  '<div class="pc-seg" role="group" aria-label="Tipo de mantenimiento"><button type="button" data-mk="pre" data-grupo="tipo" aria-pressed="true">Preventivo</button><button type="button" data-mk="cor" data-grupo="tipo" aria-pressed="false">Correctivo</button></div>' . $son . '</div>' .
  '<div class="pc-mgrid"><div class="pc-mvista">' . escena('Simulación 3D del mantenimiento.', 3) . '</div>' .
  '<div class="pc-m"><h3 id="pc-m-tit"></h3><p class="pc-m__mat"><b>Materiales:</b> <span id="pc-m-mat"></span></p><div class="pc-m__paso" id="pc-m-paso" aria-live="polite"></div><ol class="pc-puntos" id="pc-m-puntos" aria-label="Avance de los pasos"></ol>' .
  '<div class="pc-m__btns"><button type="button" class="btn-lab btn-lab--sec" data-m="ant"><i class="bi bi-arrow-left" aria-hidden="true"></i> Anterior</button><button type="button" class="btn-lab" data-m="sig">Empezar</button><button type="button" class="btn-lab btn-lab--sec" data-m="re"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Reiniciar</button></div></div></div></div>' .
  '<p class="mx-nota mt-3">Los pasos siguen las guías de limpieza de HP, Dell y ASUS (no se usaron otras marcas). Cada modelo tiene su manual de servicio: si indica otra cosa, manda el manual.</p>');

$fuentes = [
  'HP. <a href="https://www.hp.com/us-en/tech-takes/desktops/maintenance/how-to-clean-computer-tower.html" target="_blank" rel="noopener">«How to clean a computer tower»</a>, <i>HP Tech Takes</i> (herramientas, orden de limpieza, ventiladores, pasta térmica, filtros y frecuencia).',
  'HP. <a href="https://www.hp.com/us-en/tech-takes/laptops/maintenance/how-to-clean-your-laptop.html" target="_blank" rel="noopener">«How to clean your laptop»</a>, <i>HP Tech Takes</i>, 31 de enero de 2025 (rejillas, teclado a 75°, pantalla, garantía y frecuencia).',
  'ASUS. <a href="https://www.asus.com/au/support/faq/1003050/" target="_blank" rel="noopener">«How to clean your laptop»</a>, preguntas frecuentes de soporte 1003050 (batería, distancia del aire, compresores, pantalla y derrames).',
  'Dell. <a href="https://www.dell.com/support/contents/en-nz/videos/videoplayer/how-to-clean-air-vents/6176627525001" target="_blank" rel="noopener">«How to clean air vents»</a>, video de soporte (apagar, desconectar, quitar la batería; aire a 15–20 cm de la rejilla).',
  'IBM. <a href="https://www.ibm.com/think/topics/corrective-maintenance" target="_blank" rel="noopener">«What is corrective maintenance?»</a> y <a href="https://www.ibm.com/think/topics/what-is-preventive-maintenance" target="_blank" rel="noopener">«What is preventive maintenance?»</a>, <i>IBM Think</i>.',
  'Wikipedia. <a href="https://en.wikipedia.org/wiki/SATA" target="_blank" rel="noopener">«SATA»</a> (revisión 3.0: 6 Gbit/s, 600 MB/s; cable de datos de 7 conductores y conector de energía de 15 pines).',
  'Wikipedia. <a href="https://en.wikipedia.org/wiki/M.2" target="_blank" rel="noopener">«M.2»</a> (2280 = 22 mm × 80 mm; muescas B y M).',
  'Wikipedia. <a href="https://en.wikipedia.org/wiki/PCI_Express" target="_blank" rel="noopener">«PCI Express»</a> (tabla de velocidades por versión y número de carriles).',
  'Wikipedia. <a href="https://en.wikipedia.org/wiki/NVM_Express" target="_blank" rel="noopener">«NVM Express»</a> (interfaz sobre PCI Express; comparación de colas con AHCI).',
  'Wikipedia. <a href="https://en.wikipedia.org/wiki/Hard_disk_drive" target="_blank" rel="noopener">«Hard disk drive»</a> y <a href="https://en.wikipedia.org/wiki/Solid-state_drive" target="_blank" rel="noopener">«Solid-state drive»</a>.',
  'Wikipedia. <a href="https://en.wikipedia.org/wiki/Thermal_paste" target="_blank" rel="noopener">«Thermal paste»</a>, <a href="https://en.wikipedia.org/wiki/DIMM" target="_blank" rel="noopener">«DIMM»</a> (288 pines en DDR4 y DDR5; SO-DIMM de 260 y 262 pines) y <a href="https://en.wikipedia.org/wiki/ATX" target="_blank" rel="noopener">«ATX»</a> (conectores de 24 y 8 pines).',
  'three.js r188 (licencia MIT), <a href="https://threejs.org/" target="_blank" rel="noopener">threejs.org</a>: los modelos se construyen en la página con figuras básicas; los sonidos se sintetizan con Web Audio, sin archivos.',
];
$fhtml = '<section id="fuentes" data-nav="Fuentes" aria-labelledby="fuentes-t"><h3 class="seccion-titulo" id="fuentes-t">Fuentes</h3><ol class="fuentes">' . implode('', array_map(function ($x) { return "<li>$x</li>"; }, $fuentes)) . '</ol></section>';

$page = <<<HTML
<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>A.3 Componentes de una computadora en 3D · Cibernética y Computación I · NEQUIZ</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" rel="stylesheet">
  <link href="../../css/main.css" rel="stylesheet">
  <link href="../../css/anexo-componentes.css" rel="stylesheet">
  <link href="../../css/protoboard.css" rel="stylesheet">
  <link href="../../css/c3d.css" rel="stylesheet">
</head>
<body data-base="../../" data-codigo="CIB1-AX03" data-c3d="3d">
  <div id="site-header"></div>
  <main id="contenido">
    <header class="tema-hero" data-barras>
      <div class="contenedor">
        <h1 class="tema-hero__unidad">Anexo complementario · Cibernética y Computación I</h1>
        <p class="tema-hero__tema">A.3 Componentes de una computadora en 3D</p>
        <p class="tema-hero__sub">Desarma, explora y da mantenimiento</p>
        <div class="tema-hero__acciones"><span class="tema-hero__horas">PC de escritorio y laptop · HDD, SSD SATA y NVMe · Mantenimiento preventivo y correctivo</span></div>
      </div>
    </header>
    <nav class="sec-nav" id="sec-nav" aria-label="Secciones de esta página"></nav>
    <div class="contenedor pagina anexo-pc">
      <article class="tarjeta tarjeta--ctx my-3"><h2 class="h5">¿Por qué este anexo?</h2><p class="mb-0">Material complementario (no forma parte del programa): conocer las piezas del equipo con el que se representa la información en binario (Unidad 2) y se programa (Unidad 3), y aprender a cuidarlo. Los modelos 3D se construyen en la página con three.js; los datos de cada ficha vienen de las fuentes listadas al final.</p></article>
$s1
$s2
$s3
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
  <script src="../../js/labs/motor-mat.js"></script>
  <script src="../../js/labs/motor-cib.js"></script>
  <script src="../../js/3d/c3d.js"></script>
  <script src="../../js/3d/c3d-cib1.js"></script>
  <script src="../../js/3d/despiece.js"></script>
  <script src="../../js/labs/cib1-anexo-componentes.js"></script>
  <script src="../../js/labs/pc-interior.js"></script>
</body>
</html>

HTML;
file_put_contents("$R/materias/cib1/anexo-03-componentes-de-la-computadora.html", $page);
echo "ok\n";
