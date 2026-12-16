/* LABORATORIOS · MAT2-U3-T11 (3.11 Círculo y circunferencia) · Aprendizajes 12 y 13.
   Elementos de la circunferencia paso a paso (animación), circunferencia que se desenrolla (animación),
   sectores reacomodados en «paralelogramo» (animación), de un dato a todos (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, V2 = X.V2, V = V2.V;
  var O = V(320, 170), r = 120, P = function (deg) { return V(O[0] + r * Math.cos(-V2.rad(deg)), O[1] + r * Math.sin(-V2.rad(deg))); };

  var ELEM = {
    radio: { n: 'Radio y centro', pasos: function () { return [[{ t: 'circ', c: O, r: r }, { t: 'pt', p: O, l: 'O' }, 'La circunferencia: puntos a la misma distancia del centro O.'], [{ t: 'seg', a: O, b: P(30), hl: 1 }, { t: 'pt', p: P(30), l: 'A' }, '<b>Radio</b> OA: une el centro con un punto de la circunferencia. Todos los radios son iguales.']]; } },
    cuerda: { n: 'Cuerda y diámetro', pasos: function () { return [[{ t: 'circ', c: O, r: r }, { t: 'pt', p: O, l: 'O' }, 'Circunferencia de centro O.'], [{ t: 'seg', a: P(150), b: P(40), hl: 1 }, { t: 'pt', p: P(150), l: 'A' }, { t: 'pt', p: P(40), l: 'B' }, '<b>Cuerda</b> AB: une dos puntos de la circunferencia.'], [{ t: 'seg', a: P(200), b: P(20), hl: 1 }, { t: 'pt', p: P(200), l: 'C' }, { t: 'pt', p: P(20), l: 'D' }, '<b>Diámetro</b> CD: cuerda que pasa por el centro; mide 2r y es la cuerda más larga.']]; } },
    arco: { n: 'Arco y sector', pasos: function () { return [[{ t: 'circ', c: O, r: r }, { t: 'pt', p: O, l: 'O' }, 'Circunferencia de centro O.'], [{ t: 'arcab', c: O, r: r, a1: -V2.rad(110), a2: -V2.rad(20) }, { t: 'pt', p: P(20), l: 'A' }, { t: 'pt', p: P(110), l: 'B' }, '<b>Arco</b> AB (en morado): parte de la circunferencia entre A y B.'], [{ t: 'ang', v: O, a: P(20), b: P(110), l: '90°', r: 40, col: '#880E4F' }, { t: 'seg', a: O, b: P(20) }, { t: 'seg', a: O, b: P(110) }, '<b>Ángulo central</b> AOB y <b>sector circular</b>: región entre dos radios y el arco.']]; } },
    secante: { n: 'Secante y tangente', pasos: function () { var T = P(70), u = [Math.cos(-V2.rad(70)), Math.sin(-V2.rad(70))], w = [-u[1], u[0]];
      return [[{ t: 'circ', c: O, r: r }, { t: 'pt', p: O, l: 'O' }, 'Circunferencia de centro O.'], [{ t: 'line', a: P(200), b: P(330), hl: 1 }, { t: 'pt', p: P(200), l: 'A' }, { t: 'pt', p: P(330), l: 'B' }, '<b>Secante</b>: recta que corta a la circunferencia en dos puntos.'],
        [{ t: 'line', a: T, b: V2.add(T, w), hl: 1 }, { t: 'pt', p: T, l: 'T' }, { t: 'seg', a: O, b: T, d: 1 }, '<b>Tangente</b>: la toca en un solo punto T y es <b>perpendicular</b> al radio OT.'], [{ t: 'line', a: V(30, 20), b: V(610, 20) }, 'Una recta <b>exterior</b> no la toca: su distancia al centro es mayor que r.']]; } },
    centro: { n: 'Hallar el centro', pasos: function () { var A = P(160), B = P(100), Cp = P(10), mAB = V2.mid(A, B), mBC = V2.mid(B, Cp), nAB = V2.add(mAB, [-(B[1] - A[1]), B[0] - A[0]]), nBC = V2.add(mBC, [-(Cp[1] - B[1]), Cp[0] - B[0]]);
      return [[{ t: 'circ', c: O, r: r }, { t: 'pt', p: A, l: 'A' }, { t: 'pt', p: B, l: 'B' }, { t: 'pt', p: Cp, l: 'C' }, 'Un plato roto: se conocen tres puntos de su borde.'], [{ t: 'seg', a: A, b: B }, { t: 'line', a: mAB, b: nAB, d: 1 }, 'Traza la cuerda AB y su mediatriz.'],
        [{ t: 'seg', a: B, b: Cp }, { t: 'line', a: mBC, b: nBC, d: 1 }, 'Traza la cuerda BC y su mediatriz.'], [{ t: 'pt', p: O, l: 'O', col: '#880E4F' }, 'Las mediatrices se cortan en el <b>centro</b>: equidista de A, B y C.']]; } }
  };

  function labPi() {
    var raiz = $('#lab-pi'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), an = null, rr = 40;
    function draw(t) {
      var G = X.geo(svg, 640, 240), x0 = 60, y = 190, th = 2 * Math.PI * t, cx = x0 + rr * th, c = [cx, y - rr];
      G.seg([20, y], [620, y], { w: 1.5, col: '#94a3b8' });
      for (var k = 1; k <= 3; k++) { G.seg([x0 + 2 * rr * k, y - 6], [x0 + 2 * rr * k, y + 6], { w: 2 }); G.txt([x0 + 2 * rr * k, y + 22], k + 'd', { cls: 'mx-tick' }); }
      G.seg([x0, y], [cx, y], { col: X.COL.sol, w: 5 });
      if (t < 1) { var d = 'M' + (c[0] + rr * Math.cos(Math.PI / 2 + th)) + ',' + (c[1] + rr * Math.sin(Math.PI / 2 + th)); for (var q = 1; q <= 60; q++) { var u = Math.PI / 2 + th + (2 * Math.PI - th) * q / 60; d += 'L' + (c[0] + rr * Math.cos(u)) + ',' + (c[1] + rr * Math.sin(u)); } G.path(d, { col: X.COL.sol, w: 5 }); }
      G.circ(c, rr, { col: '#1f2937', w: 1.5 }); G.seg([c[0] - rr * Math.cos(th), c[1] - rr * Math.sin(th)], [c[0] + rr * Math.cos(th), c[1] + rr * Math.sin(th)], { col: X.COL.x, w: 2 }); G.pt(c, '', { r: 3 });
      G.txt([x0 + 2 * rr * Math.PI, 40], t >= 1 ? 'P = π·d ≈ 3.1416·d' : 'Longitud desenrollada ≈ ' + f(th / Math.PI, 2) + ' d', { col: X.COL.sol, anchor: t >= 1 ? 'end' : 'middle' });
      if (t >= 1) G.seg([x0 + 2 * rr * Math.PI, y - 14], [x0 + 2 * rr * Math.PI, y + 14], { col: X.COL.sol, w: 3 });
      res.innerHTML = '<p class="mb-0">Al rodar una vuelta completa, la circunferencia «se desenrolla» en un segmento (guinda) un poco más largo que 3 diámetros (azul): ' + M('\\dfrac{P}{d} = \\pi \\approx 3.1416') + ', así que ' + M('P = \\pi d = 2\\pi r') + '.</p>'; Util.tex(res);
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4500, draw); });
    draw(0);
  }

  function labSect() {
    var raiz = $('#lab-sect'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), n = 12, an = null, t0 = 0;
    function draw(t) {
      var G = X.geo(svg, 640, 260), rr = 70, Oc = [100, 130], w = 2 * Math.PI * rr / n, x0 = 230, yt = 80, da = 2 * Math.PI / n;
      for (var i = 0; i < n; i++) {
        var bis0 = -(i + 0.5) * da, up = i % 2 === 0, k = Math.floor(i / 2), ap1 = up ? [x0 + k * w + w / 2, yt] : [x0 + (k + 1) * w, yt + rr], bis1 = up ? Math.PI / 2 : -Math.PI / 2;
        var e = X.suave(t), ap = V2.lerp(Oc, ap1, e), d = bis1 - bis0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; var bis = bis0 + d * e, a1 = bis - da / 2, a2 = bis + da / 2;
        G.path('M' + ap[0] + ',' + ap[1] + 'L' + (ap[0] + rr * Math.cos(a1)) + ',' + (ap[1] + rr * Math.sin(a1)) + 'A' + rr + ',' + rr + ' 0 0 1 ' + (ap[0] + rr * Math.cos(a2)) + ',' + (ap[1] + rr * Math.sin(a2)) + 'Z', { col: '#fff', w: 1, fill: i % 2 ? 'rgba(21,101,192,.55)' : 'rgba(239,108,0,.55)' });
      }
      if (t >= 1) { G.cota([x0, yt + rr + 4], [x0 + n / 2 * w, yt + rr + 4], 'base ≈ πr', { d: 22 }); G.cota([x0 + n / 2 * w + w / 2 + 8, yt], [x0 + n / 2 * w + w / 2 + 8, yt + rr], 'altura r', { d: -42 }); }
      res.innerHTML = '<p class="mb-0">' + n + ' sectores. Media circunferencia queda arriba y media abajo: la figura se parece a un paralelogramo de base ' + M('\\tfrac{2\\pi r}{2} = \\pi r') + ' y altura ' + M('r') + '. Con más sectores el parecido es mayor: ' + M('A = \\pi r\\cdot r = \\pi r^2') + '.</p>'; Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['n', 'Número de sectores', 4, 32, 2, 12]], function (v) { if (an) an.stop(); n = v.n; draw(1); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2600, draw); });
  }

  function ejCirc() {
    X.ejemplo({
      raiz: '#ej-circ', id: 'MAT2-U3-T11-EJ01', propuesta: { tipo: 'r', v: '7' },
      validar: function (v) { var x = X.parseNum(v.v); if (x === null) return 'Escribe el valor.'; if (x <= 0) return '<b>Restricción:</b> el dato debe ser positivo.'; if (x > 1e6) return 'Usa un valor menor.'; return null; },
      preparar: function (v) { var x = X.parseNum(v.v), rr = v.tipo === 'r' ? x : v.tipo === 'd' ? x / 2 : v.tipo === 'P' ? x / (2 * Math.PI) : Math.sqrt(x / Math.PI); return { tipo: v.tipo, x: x, r: rr }; },
      resumen: function (o) { return MD(C('sol', 'r \\approx ' + f(o.r, 4) + ',\\ d \\approx ' + f(2 * o.r, 4) + ',\\ P \\approx ' + f(2 * Math.PI * o.r, 4) + ',\\ A \\approx ' + f(Math.PI * o.r * o.r, 4))); },
      pasos: function (o) { var S = [], r2 = f(o.r, 4);
        if (o.tipo === 'r') S.push(['Dato', M('r = ' + f(o.x))]);
        if (o.tipo === 'd') S.push(['Del diámetro al radio', M('r = \\dfrac{d}{2} = \\dfrac{' + f(o.x) + '}{2} = ' + r2)]);
        if (o.tipo === 'P') S.push(['Del perímetro al radio', M('2\\pi r = ' + f(o.x) + '\\Rightarrow r = \\dfrac{' + f(o.x) + '}{2\\pi} \\approx ' + r2)]);
        if (o.tipo === 'A') S.push(['Del área al radio', M('\\pi r^2 = ' + f(o.x) + '\\Rightarrow r = \\sqrt{\\dfrac{' + f(o.x) + '}{\\pi}} \\approx ' + r2) + ' (se descarta la raíz negativa).']);
        S.push(['Diámetro', M('d = 2r \\approx ' + C('sol', f(2 * o.r, 4)))], ['Perímetro', M('P = 2\\pi r \\approx 2(3.1416)(' + r2 + ') \\approx ' + C('sol', f(2 * Math.PI * o.r, 4)))], ['Área', M('A = \\pi r^2 \\approx 3.1416(' + r2 + ')^2 \\approx ' + C('sol', f(Math.PI * o.r * o.r, 4))) + ' (unidades cuadradas)']);
        return S; },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 240), c = [320, 120], rr = 95, st = i < 0 ? 9 : i; if (st >= 3) G.circ(c, rr, { col: 'none', fill: 'rgba(46,125,50,.15)' });
        G.circ(c, rr, { col: st >= 2 ? X.COL.sol : '#1f2937', w: st >= 2 ? 3.5 : 2 }); G.seg(c, [c[0] + rr, c[1]], { col: X.COL.x, w: 3 }); G.txt([c[0] + rr / 2, c[1] - 8], 'r ≈ ' + f(o.r, 3), { col: X.COL.x });
        if (st >= 1) { G.seg([c[0] - rr, c[1] + 30], [c[0] + rr, c[1] + 30], { col: X.COL.par, w: 2, dash: '5 4' }); G.txt([c[0], c[1] + 50], 'd ≈ ' + f(2 * o.r, 3), { col: X.COL.par }); } G.pt(c, 'O', { r: 3 }); }
    });
    X.porTipo('#ej-circ', { r: { v: '7' }, d: { v: '20' }, P: { v: '31.4159' }, A: { v: '113.097' } });
  }

  var gens = [
    function () { var rr = R.int(2, 15); return { enun: 'Un círculo tiene radio ' + rr + ' cm. Calcula su perímetro y su área (usa π ≈ 3.1416, redondea a centésimos).', campos: [{ et: 'P (cm)', v: 2 * Math.PI * rr, tol: 0.02 }, { et: 'A (cm²)', v: Math.PI * rr * rr, tol: 0.05 }], resp: [['Perímetro', M('2\\pi(' + rr + ') \\approx ' + f(2 * Math.PI * rr, 2))], ['Área', M('\\pi(' + rr + ')^2 \\approx ' + f(Math.PI * rr * rr, 2))]] }; },
    function () { var A = R.pick([100, 50, 200, 78.54, 314.16]); return { enun: 'Un círculo tiene área ' + A + ' cm². ¿Cuánto mide su radio?', campos: [{ et: 'r (cm)', v: Math.sqrt(A / Math.PI), tol: 0.01 }], resp: [['Despeja', M('r = \\sqrt{\\tfrac{' + A + '}{\\pi}} \\approx ' + C('sol', f(Math.sqrt(A / Math.PI), 3)))]] }; },
    function () { var T = R.pick([['Cuerda', 'Segmento que une dos puntos de la circunferencia'], ['Tangente', 'Recta que toca a la circunferencia en un solo punto'], ['Secante', 'Recta que corta a la circunferencia en dos puntos'], ['Diámetro', 'Cuerda que pasa por el centro']]);
      return X.opcion('¿Qué es una ' + T[0].toLowerCase() + '?', T[1], ['Segmento que une dos puntos de la circunferencia', 'Recta que toca a la circunferencia en un solo punto', 'Recta que corta a la circunferencia en dos puntos', 'Cuerda que pasa por el centro'], [['Definición', T[0] + ': ' + T[1].toLowerCase() + '.']]); },
    function () { var k = R.pick([2, 3, 4]); return X.opcion('Si el radio de un círculo se multiplica por ' + k + ', ¿qué le pasa a su área?', 'Se multiplica por ' + k * k, ['Se multiplica por ' + k, 'Se multiplica por ' + k * k, 'Se multiplica por ' + 2 * k, 'No cambia'], [['Razón', M('\\pi(' + k + 'r)^2 = ' + k * k + '\\pi r^2')]]); },
    function () { var d = R.pick([60, 65, 70]); return { enun: 'Una rueda de bicicleta mide ' + d + ' cm de diámetro. ¿Cuántos metros avanza en 100 vueltas?', campos: [{ et: 'm', v: Math.PI * d, tol: 0.05 }], resp: [['Una vuelta', M('\\pi d = \\pi(' + d + ') \\approx ' + f(Math.PI * d, 2) + '\\text{ cm}')], ['100 vueltas', M(f(100 * Math.PI * d, 0) + '\\text{ cm} \\approx ' + C('sol', f(Math.PI * d, 2) + '\\text{ m}'))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [function () { X.construccion('#lab-circ', ELEM, 'radio', 640, 340, 1000); }, labPi, labSect, ejCirc, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
