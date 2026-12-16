/* LABORATORIOS · MAT2-U4-T09 (4.9 Problemas de aplicación con semejanza) · Aprendizaje 14.
   Sombras con rayos paralelos (animación), sombras, espejo y escala (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, rad = X.V2.rad;

  function escenaSombra(G, H, h, ang, edif, base) {
    var y = base == null ? 270 : base, s = 200 / Math.max(H, 1), t = Math.tan(rad(ang)), S = H / t, sh = h / t, xb = 40, xp = Math.min(xb + S * s + 70, 520);
    G.seg([10, y], [630, y], { w: 2 }); G.poly([[xb, y], [xb + 30, y], [xb + 30, y - H * s], [xb, y - H * s]], { col: '#475569', fill: 'rgba(100,116,139,.3)' });
    G.seg([xb + 30, y], [xb + 30 + S * s, y], { col: '#1f2937', w: 6 }); G.seg([xb + 30, y - H * s], [xb + 30 + S * s, y], { col: '#C9A227', w: 2, dash: '6 4' });
    G.seg([xp, y], [xp, y - h * s], { col: X.COL.x, w: 5 }); G.circ([xp, y - h * s - 5], 5, { col: X.COL.x, fill: X.COL.x }); G.seg([xp, y], [xp + sh * s, y], { col: '#1f2937', w: 6 }); G.seg([xp, y - h * s], [xp + sh * s, y], { col: '#C9A227', w: 2, dash: '6 4' });
    G.poly([[xb + 30, y], [xb + 30, y - H * s], [xb + 30 + S * s, y]], { col: 'none', fill: 'rgba(136,14,79,.12)' }); G.poly([[xp, y], [xp, y - h * s], [xp + sh * s, y]], { col: 'none', fill: 'rgba(21,101,192,.2)' });
    G.txt([xb + 15, y - H * s - 8], (edif ? '?' : f(H, 2)) + ' m', { col: X.COL.sol }); G.txt([xb + 30 + S * s / 2, y + 18], f(S, 2) + ' m'); G.txt([xp - 8, y - h * s / 2], f(h, 2) + ' m', { anchor: 'end', col: X.COL.x }); G.txt([xp + sh * s / 2, y + 18], f(sh, 2) + ' m');
    G.circ([600, 40], 16, { col: '#C9A227', fill: 'rgba(201,162,39,.8)' }); G.txt([600, 75], f(ang, 0) + '°', { col: '#8a6d0b' });
    return { S: S, sh: sh };
  }
  function labSombra() {
    var raiz = $('#lab-sombra'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), H = 24, h = 1.6, ang = 45, an = null;
    function draw() { var r = escenaSombra(X.geo(svg, 640, 300), H, h, ang, false);
      res.innerHTML = '<p class="mb-0">Inclinación del Sol: ' + f(ang, 0) + '°. Cambia el tamaño de las sombras, pero el cociente no: ' + M('\\dfrac{' + f(H) + '}{' + f(r.S, 2) + '} = \\dfrac{' + f(h) + '}{' + f(r.sh, 2) + '} = ' + f(H / r.S, 3)) + '. Los triángulos son semejantes por <b>AA</b> (ángulo recto y rayos paralelos).</p>'; Util.tex(res); }
    X.sliders($('.ctl', raiz), [['H', 'Altura del edificio (m)', 5, 40, 1, 24], ['h', 'Estatura (m)', 1, 2, 0.05, 1.6], ['a', 'Altura del Sol (°)', 25, 75, 1, 45]], function (v) { if (an) an.stop(); H = v.H; h = v.h; ang = v.a; draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(4000, function (t) { ang = 25 + 50 * t; draw(); }); });
  }

  function ejApl() {
    X.ejemplo({
      raiz: '#ej-apl', id: 'MAT2-U4-T09-EJ01', propuesta: { tipo: 'sombra', p: '1.6', q: '2', r: '25' },
      validar: function (v) { var n = [v.p, v.q, v.r].map(X.parseNum); if (v.tipo === 'escala') n = n.slice(0, 2); if (n.some(function (z) { return z === null || z <= 0; })) return 'Escribe datos positivos.'; return null; },
      preparar: function (v) { var p = X.parseNum(v.p), q = X.parseNum(v.q), r = X.parseNum(v.r); return { t: v.tipo, p: p, q: q, r: r, x: v.tipo === 'escala' ? p * q / 100000 : p * r / q }; },
      resumen: function (o) { return MD(C('sol', (o.t === 'escala' ? 'd = ' + f(o.x, 4) + '\\text{ km}' : 'h = ' + f(o.x, 4) + '\\text{ m}'))); },
      pasos: function (o) {
        if (o.t === 'sombra') return [['Triángulos semejantes (AA)', 'Ángulo recto en el suelo y rayos del Sol paralelos.'], ['Proporción', MD('\\dfrac{h}{' + f(o.r) + '} = \\dfrac{' + f(o.p) + '}{' + f(o.q) + '}')], ['Despeja', MD('h = \\dfrac{' + f(o.p) + '\\cdot ' + f(o.r) + '}{' + f(o.q) + '} = ' + C('sol', f(o.x, 4) + '\\text{ m}'))]];
        if (o.t === 'espejo') return [['Triángulos semejantes (AA)', 'Ángulo recto con el suelo y ángulos de incidencia y reflexión iguales.'], ['Proporción', MD('\\dfrac{h}{' + f(o.r) + '} = \\dfrac{' + f(o.p) + '}{' + f(o.q) + '}')], ['Despeja', MD('h = \\dfrac{' + f(o.p) + '\\cdot ' + f(o.r) + '}{' + f(o.q) + '} = ' + C('sol', f(o.x, 4) + '\\text{ m}'))]];
        return [['Escala', '1 cm del mapa equivale a ' + f(o.p) + ' cm reales.'], ['Distancia real', M(f(o.q) + '\\cdot ' + f(o.p) + ' = ' + f(o.p * o.q) + '\\text{ cm}')], ['Convierte', M(f(o.p * o.q) + '\\text{ cm} = ' + C('sol', f(o.x, 4) + '\\text{ km}'))]];
      },
      dibujar: function (o, i, raiz) { var G = X.geo($('svg.mx-fig', raiz), 640, 260);
        if (o.t === 'sombra') { var ang = Math.atan(o.p / o.q) * 180 / Math.PI; escenaSombra(G, o.x, o.p, ang, i >= 0 && i < 2, 230); return; }
        if (o.t === 'espejo') { var y = 230, tot = o.q + o.r, s = 540 / tot, hs = Math.min(1, 190 / (Math.max(o.x, o.p) * s)), E = [50 + o.q * s, y], ojo = [50, y - o.p * s * hs], top = [50 + tot * s, y - o.x * s * hs];
          G.seg([20, y], [620, y], { w: 2 }); G.seg([50, y], ojo, { col: X.COL.x, w: 4 }); G.seg([50 + tot * s, y], top, { col: '#475569', w: 6 }); G.seg(ojo, E, { col: '#C9A227', w: 2 }); G.seg(E, top, { col: '#C9A227', w: 2 }); G.poly([[E[0] - 15, y], [E[0] + 15, y], [E[0] + 15, y + 6], [E[0] - 15, y + 6]], { col: '#1d4ed8', fill: 'rgba(59,130,246,.5)' });
          G.txt([50 + o.q * s / 2, y + 20], f(o.q) + ' m'); G.txt([E[0] + o.r * s / 2, y + 20], f(o.r) + ' m'); G.txt([40, (y + ojo[1]) / 2], f(o.p) + ' m', { anchor: 'end', col: X.COL.x }); G.txt([top[0] - 10, top[1] - 8], 'h', { col: X.COL.sol }); return; }
        G.poly([[60, 40], [580, 40], [580, 220], [60, 220]], { col: '#94a3b8', fill: 'rgba(148,163,184,.1)' }); G.pt([150, 160], 'A'); G.pt([150 + Math.min(400, o.q * 40), 100], 'B'); G.seg([150, 160], [150 + Math.min(400, o.q * 40), 100], { col: X.COL.sol, w: 3, dash: '6 4' }); G.txt([320, 245], 'Escala 1 : ' + f(o.p) + ' · en el mapa ' + f(o.q) + ' cm'); }
    });
    X.porTipo('#ej-apl', { sombra: { p: '1.6', q: '2', r: '25' }, espejo: { p: '1.5', q: '2', r: '12' }, escala: { p: '50000', q: '7', r: '0' } });
  }

  var gens = [
    function () { var h = R.pick([1.5, 1.6, 1.8]), s = R.pick([1.2, 2, 2.5]), S = R.int(8, 30); return { enun: 'Una persona de ' + h + ' m proyecta una sombra de ' + s + ' m; al mismo tiempo, un árbol proyecta ' + S + ' m. ¿Cuánto mide el árbol?', campos: [{ et: 'm', v: h * S / s, tol: 0.01 }], resp: [['Proporción', M('\\tfrac{h}{' + S + '} = \\tfrac{' + h + '}{' + s + '}')], ['h', M(C('sol', f(h * S / s, 2) + '\\text{ m}'))]] }; },
    function () { var o = R.pick([1.5, 1.6]), d1 = R.pick([2, 2.5, 3]), d2 = R.int(10, 25); return { enun: 'Un espejo en el suelo está a ' + d1 + ' m de una persona (ojos a ' + o + ' m) y a ' + d2 + ' m de un poste. La persona ve la punta del poste en el espejo. ¿Cuánto mide el poste?', campos: [{ et: 'm', v: o * d2 / d1, tol: 0.01 }], resp: [['AA', 'Ángulos de incidencia y reflexión iguales.'], ['h', M(o + '\\cdot\\tfrac{' + d2 + '}{' + d1 + '} = ' + C('sol', f(o * d2 / d1, 2)))]] }; },
    function () { var e = R.pick([200, 500, 1000]), cm = R.int(3, 15); return { enun: 'En un plano a escala 1 : ' + e + ', un salón mide ' + cm + ' cm de largo. ¿Cuántos metros mide en realidad?', campos: [{ et: 'm', v: cm * e / 100 }], resp: [['Escala', M(cm + '\\cdot ' + e + ' = ' + cm * e + '\\text{ cm} = ' + C('sol', cm * e / 100 + '\\text{ m}'))]] }; },
    function () { var h = R.pick([12, 15, 18]), sh = R.pick([4, 5, 6]), b = R.pick([1.5, 2]); return { enun: 'Un poste de ' + h + ' m proyecta ' + sh + ' m de sombra. ¿Cuánta sombra proyecta a la misma hora un bastón de ' + b + ' m?', campos: [{ et: 'm', v: b * sh / h, tol: 0.01 }], resp: [['Proporción', M('\\tfrac{s}{' + b + '} = \\tfrac{' + sh + '}{' + h + '}')], ['s', M(C('sol', f(b * sh / h, 3)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labSombra, ejApl, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
