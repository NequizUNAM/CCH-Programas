/* LABORATORIOS · MAT4-U2-T02 (2.2 Elementos de las funciones racionales) · Aprendizajes 2 y 3.
   Tabulación alrededor del valor excluido (animación), elementos completos y bosquejo (EJ),
   construcción de la curva de Agnesi (animación; MathWorld/MacTutor) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex;

  /* ---------- Lab: acercarse a x = 2 ---------- */
  var FUN = {
    av: { tex: '\\dfrac{x + 1}{x - 2}', fn: function (x) { return (x + 1) / (x - 2); }, w: { x0: -1, x1: 5, y0: -60, y1: 60, ystep: 10, lystep: 20 } },
    hueco: { tex: '\\dfrac{x^2 - 4}{x - 2}', fn: function (x) { return (x * x - 4) / (x - 2); }, w: { x0: -1, x1: 5, y0: -1, y1: 8, ystep: 1, lystep: 2 } }
  };
  function labZoom() {
    var raiz = $('#lab-zoom'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), cual = 'av', n = 6, an = null;
    var XS = [1.9, 2.1, 1.99, 2.01, 1.999, 2.001];
    function draw() {
      var F = FUN[cual], Cc = X.cart(svg, Object.assign({ W: 640, H: 300, step: 0.5, lstep: 1 }, F.w)); X.recorta(Cc);
      if (cual === 'av') { Cc.vline(2, { col: X.COL.res }); X.plotCortes(Cc, F.fn, [2], { col: X.COL.x }); } else { Cc.plot(F.fn, { col: X.COL.x }); X.hueco(Cc, 2, 4, X.COL.x); }
      XS.slice(0, n).forEach(function (x, k) { var y = F.fn(x); if (y > F.w.y1) y = F.w.y1 - 1; if (y < F.w.y0) y = F.w.y0 + 1; Cc.pt(x, y, { col: k === n - 1 ? X.COL.sol : X.COL.par, r: 5.5 }); });
      var izq = [1.9, 1.99, 1.999], der = [2.1, 2.01, 2.001], vis = XS.slice(0, n), cel = function (x) { return vis.indexOf(x) >= 0 ? f(F.fn(x), 4) : '…'; };
      res.innerHTML = '<p class="mb-1">' + M('f(x) = ' + F.tex) + ' no está definida en ' + M('x = 2') + ' (denominador cero).</p>' +
        X.htable(['x (izquierda)', 'f(x)', 'x (derecha)', 'f(x)'], izq.map(function (x, k) { return [x, cel(x), der[k], cel(der[k])]; })) +
        (n >= 6 ? '<p class="mb-0">' + (cual === 'av' ? 'Por la izquierda los valores bajan sin límite y por la derecha suben sin límite: <b>asíntota vertical</b> ' + M('x = 2') + '.' : 'Por ambos lados los valores se acercan a 4: no hay asíntota sino un <b>hueco</b> en ' + M('(2,\\ 4)') + '. Al simplificar, ' + M('\\tfrac{(x-2)(x+2)}{x-2} = x + 2') + ' con ' + M('x \\neq 2') + '.') + '</p>' : '');
      Util.tex(res);
    }
    $$('.sel-fun [data-f]', raiz).forEach(function (b) { b.addEventListener('click', function () { cual = b.getAttribute('data-f'); $$('.sel-fun [data-f]', raiz).forEach(function (o) { o.classList.toggle('btn-lab--sec', o !== b); }); if (an) an.stop(); n = 6; draw(); }); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); n = 0; draw(); an = X.anima(4200, function (t) { var k = Math.min(6, Math.floor(t * 6.99)); if (k !== n) { n = k; draw(); } }, function () { n = 6; draw(); }); });
    draw();
  }

  /* ---------- EJ: elementos completos ---------- */
  function leeQ(s) { var c = X.leePol(s); if (!c || c.length > 3 || c.some(function (a) { return !Number.isInteger(a); })) return null; return X.limpia(c); }
  function ejElem() {
    X.ejemplo({
      raiz: '#ej-elem', id: 'MAT4-U2-T02-EJ01', propuesta: { p: '1, -1, -2', q: '1, 0, -4' },
      validar: function (v) { var p = leeQ(v.p), q = leeQ(v.q); if (!p || !q) return 'Escribe coeficientes <b>enteros</b> de grado a lo más 2 (de mayor a menor).'; if (q.length < 2) return 'El denominador debe tener grado 1 o 2 para que sea racional.'; if (p.every(function (a) { return a === 0; })) return 'Elige un numerador distinto de 0.';
        var Rr = X.racional(p, q); if (Rr.pp.length >= Rr.qq.length && Rr.qq.length === 1) return 'Al simplificar, todo el denominador se cancela: es un polinomio con huecos. Prueba otro.'; return null; },
      preparar: function (v) { return X.racional(leeQ(v.p), leeQ(v.q)); },
      resumen: function (Rr) { return '<p class="mb-0">' + M('\\text{AV}: ' + (Rr.avt.length ? Rr.avt.map(function (t) { return 'x = ' + t; }).join(',\\ ') : '\\text{ninguna}')) + ' · ' + M('\\text{AH}: ' + (Rr.ah != null ? 'y = ' + vt(Rr.ah) : '\\text{ninguna}')) + ' · ceros: ' + M(Rr.cerosT.length ? Rr.cerosT.join(',\\ ') : '\\text{ninguno}') + ' · huecos: ' + M(Rr.huecos.length ? Rr.huecos.map(function (h) { return '(' + h.tex + ',\\ ' + vt(Math.round(h.y * 1e6) / 1e6) + ')'; }).join(',\\ ') : '\\text{ninguno}') + ' · rango ' + M('\\approx ' + X.unionTex(Rr.rango)) + '</p>'; },
      pasos: function (Rr) { return X.racPasos(Rr); },
      dibujar: function (Rr, i, raiz) { var nivel = i < 0 ? 9 : [0, 0, 1, 2, 3, 4, 5, 6, 6][i]; X.racDibuja($('svg.mx-fig', raiz), Rr, nivel, { anim: i === 7 }); }
    });
  }

  /* ---------- Lab: curva de Agnesi ---------- */
  function labAgnesi() {
    var raiz = $('#lab-agnesi'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), a = 1, xN = 1.6, an = null, hasta = null;
    function draw() {
      var Cc = X.cart(svg, { W: 640, H: 320, x0: -6, x1: 6, y0: -0.6, y1: 2 * a + 1, step: 1, ystep: 0.5, lystep: 1, eq: true }); X.recorta(Cc);
      var bruja = function (x) { return 8 * a * a * a / (x * x + 4 * a * a); };
      X.curva(Cc, function (t) { return a * Math.cos(t); }, function (t) { return a + a * Math.sin(t); }, 0, 2 * Math.PI, { col: '#94a3b8', w: 2 });
      Cc.hline(2 * a, { col: '#64748b' }); Cc.txt(5, 2 * a, 'y = 2a', { dy: -8, col: '#64748b' });
      if (hasta === null) Cc.plot(bruja, { col: X.COL.sol }); else Cc.plot(bruja, { from: -6, to: hasta, col: X.COL.sol });
      var s = 4 * a * a / (xN * xN + 4 * a * a), A = [s * xN, s * 2 * a], N = [xN, 2 * a], P = [xN, A[1]];
      Cc.seg(0, 0, N[0], N[1], { col: X.COL.x, w: 2 }); Cc.seg(A[0], A[1], P[0], P[1], { col: X.COL.par, dash: '5 4', w: 2 }); Cc.seg(N[0], N[1], P[0], P[1], { col: X.COL.par, dash: '5 4', w: 2 });
      Cc.pt(0, 0, { col: '#1f2937', r: 4, label: 'O', dy: 16 }); Cc.pt(A[0], A[1], { col: X.COL.x, r: 5, label: 'A' }); Cc.pt(N[0], N[1], { col: X.COL.x, r: 5, label: 'N' }); Cc.pt(P[0], P[1], { col: X.COL.sol, r: 7, label: 'P' });
      res.innerHTML = '<p class="mb-1">Construcción (MathWorld): circunferencia de diámetro ' + M('2a') + ' tangente al eje ' + M('x') + ' en el origen y recta ' + M('y = 2a') + '. La recta ' + M('ON') + ' corta la circunferencia en ' + M('A') + '; el punto ' + M('P') + ' toma la abscisa de ' + M('N') + ' y la ordenada de ' + M('A') + '.</p>' +
        '<p class="mb-0">' + M('y = \\dfrac{8a^3}{x^2 + 4a^2}') + ' con ' + M('a = ' + vt(a)) + ': ' + M('P = (' + f(P[0], 2) + ',\\ ' + f(P[1], 3) + ')') + '. Dominio ' + M('\\mathbb{R}') + ' (el denominador nunca es 0), sin asíntotas verticales ni ceros, asíntota horizontal ' + M('y = 0') + ' y rango ' + M('(0,\\ ' + vt(2 * a) + ']') + '. A diferencia de ' + M('\\tfrac{1}{x^2 - 4}') + ', su denominador no tiene raíces reales.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['a', 'Radio a', 0.5, 2, 0.25, 1], ['x', 'Abscisa de N', -5.5, 5.5, 0.1, 1.6]], function (v) { a = v.a; xN = v.x; hasta = null; if (an) an.stop(); draw(); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(6000, function (t) { xN = -6 + 12 * t; hasta = xN; draw(); }, function () { hasta = null; draw(); }); });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var r = R.nz(-5, 5), s = R.nz(-5, 5); while (s === r) s = R.nz(-5, 5);
      return { enun: '¿En qué valor tiene asíntota vertical ' + M('f(x) = \\dfrac{x ' + (s < 0 ? '+ ' + (-s) : '- ' + s) + '}{x ' + (r < 0 ? '+ ' + (-r) : '- ' + r) + '}') + '?', campos: [{ et: 'x =', v: r }], resp: [['Denominador', 'Se anula en ' + M('x = ' + r) + ' y el numerador no: asíntota vertical.']] }; },
    function () { var r = R.nz(-4, 4), s = R.int(-4, 4); while (s === r) s = R.int(-4, 4); var p = X.desdeRaices(1, [r, s]);
      return { enun: '¿En qué punto tiene un hueco ' + M('f(x) = \\dfrac{' + X.polTex(p) + '}{x ' + (r < 0 ? '+ ' + (-r) : '- ' + r) + '}') + '? Escribe sus coordenadas.', campos: [{ et: 'x', v: r }, { et: 'y', v: r - s }],
        resp: [['Factoriza', M('\\dfrac{' + X.binTex(String(r)) + X.binTex(String(s)) + '}{' + X.binTex(String(r)) + '} = ' + X.binTex(String(s)).replace(/[()]/g, '')) + ' con ' + M('x \\neq ' + r)], ['Hueco', M('(' + r + ',\\ ' + (r - s) + ')')]] }; },
    function () { var a = R.nz(-6, 6), r1 = R.int(1, 4), r2 = -R.int(1, 4);
      return { enun: '¿Cuál es la asíntota horizontal de ' + M('f(x) = \\dfrac{' + a + '}{' + X.polTex(X.desdeRaices(1, [r1, r2])) + '}') + '? Escribe ' + M('y = ?'), campos: [{ et: 'y =', v: 0 }], resp: [['Grados', 'Numerador de grado 0 y denominador de grado 2: ' + M('y = 0') + '.']] }; },
    function () { var a = R.int(1, 3); return X.opcion('¿Cuál es el rango de la curva de Agnesi ' + M('y = \\dfrac{8a^3}{x^2 + 4a^2}') + ' con ' + M('a = ' + a) + '?', M('(0,\\ ' + 2 * a + ']'), [M('[0,\\ ' + 2 * a + ']'), M('(0,\\ \\infty)'), M('(-\\infty,\\ ' + 2 * a + ']')], [['Máximo', 'En ' + M('x = 0') + ': ' + M('y = \\tfrac{8a^3}{4a^2} = 2a = ' + 2 * a) + '.'], ['Nunca 0', 'El numerador es positivo: ' + M('y > 0') + ', y se acerca a 0 lejos del origen.']]); }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labZoom, ejElem, labAgnesi, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
