/* LABORATORIOS · MAT2-U3-T01 (3.1 Historia de la geometría) · Aprendizaje 1.
   Línea del tiempo interactiva, postulados de Euclides animados, proposición I.1 sobre un segmento propio (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2;

  var HITOS = [
    [-1800, 'Plimpton 322', 'Tablilla babilónica (hacia 1800 a. n. e.) con una tabla relacionada con ternas pitagóricas: geometría y aritmética prácticas.'],
    [-1650, 'Papiro de Rhind', 'Manual egipcio de problemas: áreas de campos, volúmenes de graneros y una aproximación al área del círculo.'],
    [-600, 'Tales', 'Tales de Mileto: se le atribuyen las primeras demostraciones (por ejemplo, que el diámetro divide al círculo en dos partes iguales).'],
    [-530, 'Pitágoras', 'La escuela pitagórica busca explicar la naturaleza con números y figuras; el teorema lleva su nombre.'],
    [-300, 'Euclides', 'Los <i>Elementos</i>: 13 libros que deducen la geometría a partir de definiciones, 5 postulados y 5 nociones comunes.'],
    [-250, 'Arquímedes', 'Acota π entre 3 10/71 y 3 1/7 con polígonos de 96 lados.'],
    [60, 'Herón', 'Herón de Alejandría: fórmula del área de un triángulo a partir de sus lados.'],
    [825, 'Al-Juarismi', 'En Bagdad resuelve ecuaciones cuadráticas completando cuadrados dibujados.'],
    [1482, 'Imprenta', 'Primera edición impresa de los <i>Elementos</i> (Venecia).'],
    [1830, 'No euclidianas', 'Lobachevski y Bolyai (y después Riemann) construyen geometrías coherentes sin el quinto postulado.']
  ];
  function labLinea() {
    var raiz = $('#lab-linea'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    /* V-130 (D12): en el celular, espacio bajo los hitos de abajo para que su área táctil mida 46 px (entre la línea y el borde) */
    var ut = Util.unidadesTactiles ? Util.unidadesTactiles(svg, 640) : 0, G = X.geo(svg, 640, Math.max(200, Math.ceil(110 + ut + 1))), x0 = 30, x1 = 610;
    var sx = function (a) { var t = a < 0 ? (a + 1900) / 2300 * 0.62 : 0.62 + a / 1900 * 0.38; return x0 + (x1 - x0) * t; };
    X.animatePath(G.seg([x0, 110], [x1, 110], { w: 3, col: '#002663' }), 1200);
    [[-1500, '1500 a. n. e.'], [-500, '500 a. n. e.'], [0, '0'], [1000, '1000'], [1800, '1800']].forEach(function (m) { G.seg([sx(m[0]), 104], [sx(m[0]), 116], { w: 1.5 }); G.txt([sx(m[0]), 132], m[1], { cls: 'mx-tick' }); });
    HITOS.forEach(function (h, i) { var x = sx(h[0]), up = i % 2 === 0, gg = X.el('g', { class: 'mx-drag', tabindex: 0, role: 'button', 'aria-label': h[1] + ': ' + h[2].replace(/<[^>]+>/g, '') }, G.top);
      X.el('line', { x1: x, y1: 110, x2: x, y2: up ? 70 : 150, stroke: '#C9A227', 'stroke-width': 2 }, gg); X.el('circle', { cx: x, cy: up ? 64 : 156, r: 9, fill: '#C9A227', stroke: '#fff', 'stroke-width': 2 }, gg);
      X.el('text', { x: x, y: up ? 46 : 184, 'text-anchor': 'middle', class: 'mx-lbl', text: h[1] }, gg);
      if (!Util.reduceMotion) { gg.style.opacity = 0; gg.style.transition = 'opacity .4s ' + (0.15 * i + 0.6) + 's'; requestAnimationFrame(function () { gg.style.opacity = 1; }); }
      function ver() { res.innerHTML = '<p class="mb-0 tarjeta tarjeta--ctx"><b>' + h[1] + ' (' + (h[0] < 0 ? 'hacia ' + (-h[0]) + ' a. n. e.' : h[0] < 1000 ? 'hacia ' + h[0] : h[0]) + ').</b> ' + h[2] + '</p>'; }
      gg.addEventListener('click', ver); gg.addEventListener('focus', ver); gg.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ver(); } }); });
    res.innerHTML = '<p class="mb-0">Pulsa un hito para leer qué ocurrió.</p>';
    if (Util.alCambiarAncho) Util.alCambiarAncho(svg, labLinea);
  }

  var V = V2.V;
  var POST = {
    p1: { n: 'Postulado 1', pasos: function () { var A = V(150, 200), B = V(480, 110); return [[{ t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Dados dos puntos cualesquiera…'], [{ t: 'seg', a: A, b: B, hl: 1 }, '<b>P1.</b> Se puede trazar una recta (un segmento) de un punto a otro.']]; } },
    p2: { n: 'Postulado 2', pasos: function () { var A = V(220, 190), B = V(400, 130); return [[{ t: 'seg', a: A, b: B }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, 'Un segmento AB…'], [{ t: 'line', a: A, b: B, hl: 1 }, '<b>P2.</b> …se puede prolongar continuamente en línea recta.']]; } },
    p3: { n: 'Postulado 3', pasos: function () { var O = V(320, 170), P = V(430, 170); return [[{ t: 'pt', p: O, l: 'O' }, { t: 'pt', p: P, l: 'P' }, { t: 'seg', a: O, b: P, d: 1 }, 'Un centro O y un radio OP…'], [{ t: 'circ', c: O, r: 110, hl: 1 }, '<b>P3.</b> Se puede trazar una circunferencia con cualquier centro y cualquier radio.']]; } },
    p4: { n: 'Postulado 4', pasos: function () { var A = V(160, 200), B = V(460, 140); return [[{ t: 'line', a: A, b: V(260, 200) }, { t: 'line', a: A, b: V(160, 100) }, { t: 'ang', v: A, a: V(260, 200), b: V(160, 100), l: '90°', r: 26 }, 'Un ángulo recto aquí…'],
      [{ t: 'line', a: B, b: V(560, 40) }, { t: 'line', a: B, b: V(560, 240) }, { t: 'ang', v: B, a: V(560, 40), b: V(560, 240), l: '90°', r: 26, col: '#880E4F' }, '<b>P4.</b> Todos los ángulos rectos son iguales entre sí, estén donde estén.']]; } },
    p5: { n: 'Postulado 5', pasos: function () { var A = V(150, 110), B = V(150, 230), T1 = V(500, 140), T2 = V(500, 205), K = V2.ccInter, P = V(150 + (T1[0] - 150) * 2.2, 0);
      return [[{ t: 'line', a: V(150, 40), b: V(150, 300) }, { t: 'pt', p: A, l: '' }, { t: 'pt', p: B, l: '' }, 'Una transversal corta a dos rectas…'],
        [{ t: 'seg', a: A, b: T1 }, { t: 'seg', a: B, b: T2 }, { t: 'ang', v: A, a: T1, b: B, l: 'α', r: 30 }, { t: 'ang', v: B, a: T2, b: A, l: 'β', r: 30, col: '#1565C0' }, 'Si los ángulos internos de un mismo lado suman menos de 180° (α + β < 180°)…'],
        [{ t: 'ray', a: A, b: T1, hl: 1 }, { t: 'ray', a: B, b: T2, hl: 1 }, { t: 'txt', p: V(600, 172), s: '¡se cortan!' }, '<b>P5.</b> …las rectas, prolongadas, se cortan de ese lado. (Equivale a: por un punto exterior pasa una sola paralela.)']]; } }
  };

  function ejProp1() {
    X.ejemplo({
      raiz: '#ej-prop1', id: 'MAT2-U3-T01-EJ01', propuesta: { ab: '5' },
      validar: function (v) { var x = X.parseNum(v.ab); if (x === null) return 'Escribe una longitud.'; if (x <= 0) return '<b>Restricción:</b> una longitud debe ser positiva.'; if (x > 1000) return 'Usa una longitud menor.'; return null; },
      preparar: function (v) { var L = X.parseNum(v.ab); return { L: L, h: L * Math.sqrt(3) / 2 }; },
      pasos: function (o) { var L = f(o.L, 3); return [['Dato', 'El segmento ' + M('\\overline{AB}') + ' con ' + M('AB = ' + C('par', L)) + ' cm.'], ['Postulado 3', 'Circunferencia con centro ' + M('A') + ' y radio ' + M('AB') + '.'], ['Postulado 3', 'Circunferencia con centro ' + M('B') + ' y radio ' + M('BA') + '.'], ['Las circunferencias se cortan', 'Llamamos ' + M('C') + ' a un punto de corte.'], ['Postulado 1', 'Traza ' + M('\\overline{CA}') + ' y ' + M('\\overline{CB}') + '.'],
        ['Definición 15 (radios iguales)', M('AC = AB') + ' (radios del primer círculo) y ' + M('BC = BA') + ' (radios del segundo).'], ['Noción común 1', 'Cosas iguales a una misma cosa son iguales entre sí: ' + M('AC = BC') + '.'],
        ['Conclusión', '<div class="tarjeta tarjeta--ej">' + M('AB = BC = CA = ' + L) + ' cm: el triángulo es <b>equilátero</b>. ∎ Perímetro ' + M(f(3 * o.L, 3)) + ' cm; altura ' + M('\\tfrac{\\sqrt{3}}{2}\\cdot ' + L + '\\approx ' + f(o.h, 3)) + ' cm.</div>']]; },
      dibujar: function (o, i, raiz) {
        var L = o.L, st = i < 0 ? 9 : i, Cc = X.cart($('svg.mx-fig', raiz), { W: 640, H: 300, eq: true, x0: -1.15 * L, x1: 2.15 * L, y0: -1.1 * L, y1: 1.1 * L, axes: false, labels: false, grid: false });
        Cc.seg(0, 0, L, 0, { col: '#1f2937', w: 3 }); Cc.pt(0, 0, { label: 'A', col: '#1f2937', dx: -16 }); Cc.pt(L, 0, { label: 'B', col: '#1f2937' });
        function circ(cx, an) { var d = ''; for (var k = 0; k <= 120; k++) { var t = 2 * Math.PI * k / 120; d += (k ? 'L' : 'M') + Cc.sx(cx + L * Math.cos(t)) + ',' + Cc.sy(L * Math.sin(t)); } var p = X.el('path', { d: d, fill: 'none', stroke: '#7c3aed', 'stroke-width': 1.8 }, Cc.g); if (an) X.animatePath(p, 900); }
        if (st >= 1) circ(0, st === 1); if (st >= 2) circ(L, st === 2);
        if (st >= 3) Cc.pt(L / 2, o.h, { label: 'C', col: X.COL.sol });
        if (st >= 4) { var a = Cc.seg(0, 0, L / 2, o.h, { col: X.COL.sol, w: 3 }), b = Cc.seg(L, 0, L / 2, o.h, { col: X.COL.sol, w: 3 }); if (st === 4) { X.animatePath(a, 700); X.animatePath(b, 700); } }
      }
    });
  }

  var gens = [
    function () { return X.opcion('¿Cuál de las siguientes es un <b>postulado</b> de Euclides?', 'Se puede trazar una circunferencia con cualquier centro y radio', ['Se puede trazar una circunferencia con cualquier centro y radio', 'Los ángulos de un triángulo suman 180°', 'En un triángulo rectángulo c² = a² + b²', 'Los ángulos opuestos por el vértice son iguales'], [['Razón', 'Las otras tres se <b>demuestran</b> (son proposiciones I.32, I.47 y I.15).']]); },
    function () { return X.opcion('¿Qué método caracteriza a los <i>Elementos</i> de Euclides?', 'Deducir proposiciones a partir de definiciones, postulados y nociones comunes', ['Deducir proposiciones a partir de definiciones, postulados y nociones comunes', 'Medir figuras con instrumentos y generalizar', 'Resolver problemas con tablas numéricas', 'Usar coordenadas cartesianas'], [['Método axiomático', 'Cada proposición se justifica con lo anterior.']]); },
    function () { return X.opcion('¿Qué ocurrió al sustituir el quinto postulado por otros en el siglo XIX?', 'Surgieron las geometrías no euclidianas', ['Surgieron las geometrías no euclidianas', 'Se demostró que era falso', 'Se probó a partir de los otros cuatro', 'Se eliminó la geometría plana'], [['Historia', 'Lobachevski, Bolyai y Riemann obtuvieron geometrías coherentes distintas.']]); },
    function () { var n = R.pick([12, 15, 20, 6.5, 9]); return { enun: 'Con la proposición I.1 se construye un triángulo equilátero sobre un segmento de ' + n + ' cm. ¿Cuál es su perímetro?', campos: [{ et: 'cm', v: 3 * n }], resp: [['Noción común 1', 'Los tres lados son iguales a AB.'], ['Perímetro', M('3\\cdot ' + n + ' = ' + C('sol', 3 * n))]] }; },
    function () { return X.opcion('«Cosas iguales a una misma cosa son también iguales entre sí» es…', 'Una noción común', ['Una noción común', 'Un postulado', 'Una definición', 'Un teorema'], [['Euclides', 'Es la noción común 1: vale para cualquier magnitud, no solo para figuras.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labLinea, function () { X.construccion('#lab-post', POST, 'p1', 640, 340); }, ejProp1, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
