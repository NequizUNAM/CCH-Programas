/* LABORATORIOS · MAT4-U2-T01 (2.1 Funciones racionales: forma general) · Aprendizaje 1.
   v = d/t con auto animado (lab), polinomial frente a racional (lab), ¿es racional? y dominio (EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, $$ = X.$$, R = X.R, C = X.C, f = X.fmt, vt = X.vtex;

  /* ---------- Lab: v = d / t ---------- */
  function labVel() {
    var raiz = $('#lab-vel'); if (!raiz) return; var svgs = $$('svg', raiz), res = $('.mx-resumen', raiz), v0 = { d: 120, t: 2 }, an = null;
    function carretera(p, v) {
      var s = svgs[0], el = X.el; X.clear(s); s.setAttribute('viewBox', '0 0 640 130');
      el('rect', { x: 20, y: 70, width: 600, height: 26, rx: 6, fill: '#475569' }, s);
      for (var k = 0; k < 12; k++) el('rect', { x: 32 + k * 50, y: 81, width: 26, height: 4, fill: '#fff' }, s);
      el('text', { x: 30, y: 116, class: 'mx-tick', text: '0 km' }, s); el('text', { x: 610, y: 116, 'text-anchor': 'end', class: 'mx-tick', text: f(v.d) + ' km' }, s);
      var x = 30 + p * 560, g = el('g', { transform: 'translate(' + x + ',46)' }, s);
      el('rect', { x: 0, y: 6, width: 46, height: 18, rx: 5, fill: X.COL.x }, g); el('rect', { x: 10, y: 0, width: 24, height: 12, rx: 4, fill: '#90CAF9' }, g);
      el('circle', { cx: 10, cy: 25, r: 5, fill: '#1f2937' }, g); el('circle', { cx: 36, cy: 25, r: 5, fill: '#1f2937' }, g);
      el('text', { x: 320, y: 28, 'text-anchor': 'middle', class: 'mx-lbl', text: 'tiempo: ' + f(p * v.t, 2) + ' h de ' + f(v.t, 2) + ' h · v = ' + f(v.d / v.t, 1) + ' km/h' }, s);
    }
    function graf(v) {
      var Cc = X.cart(svgs[1], { W: 640, H: 320, x0: -6, x1: 6, y0: -400, y1: 400, step: 0.5, lstep: 1, ystep: 50, lystep: 100, xn: 't (h)', yn: 'v' }); X.recorta(Cc);
      Cc.plot(function (t) { return v.d / t; }, { from: -6, to: -0.01, col: '#94a3b8', dash: '6 5', w: 2 });
      Cc.plot(function (t) { return v.d / t; }, { from: 0.01, to: 6, col: X.COL.x });
      Cc.pt(v.t, v.d / v.t, { col: X.COL.sol, r: 7, label: '(' + f(v.t) + ', ' + f(v.d / v.t, 1) + ')' });
      Cc.txt(-3, -330, 't < 0: fuera del contexto', { col: '#64748b', cls: 'mx-tick' });
      var ts = [4, 2, 1, 0.5, 0.1, 0.01];
      res.innerHTML = '<p class="mb-1">' + M('v(t) = \\dfrac{' + vt(v.d) + '}{t}') + ': con ' + M('t = ' + vt(v.t)) + ' h, ' + M(C('sol', 'v = ' + f(v.d / v.t, 2))) + ' km/h.</p>' + X.tablaFx(ts, function (t) { return v.d / t; }, { xn: 't', yn: 'v', fy: function (y) { return f(y, 2); } }) +
        '<p class="mb-0">Al acercarse ' + M('t') + ' a 0 por la derecha, ' + M('v') + ' crece sin límite (la recta ' + M('t = 0') + ' es una <b>asíntota vertical</b>); para ' + M('t') + ' grande, ' + M('v') + ' se acerca a 0 (' + M('v = 0') + ' es <b>asíntota horizontal</b>). En gris, la otra rama de ' + M('d/t') + ' para ' + M('t < 0') + ', que no tiene sentido físico.</p>';
      Util.tex(res);
    }
    X.sliders($('.ctl', raiz), [['d', 'Distancia d (km)', 20, 300, 10, 120], ['t', 'Tiempo t (h)', 0.1, 6, 0.1, 2]], function (v) { v0 = v; if (an) an.stop(); carretera(1, v); graf(v); });
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); var v = v0; an = X.anima(Math.min(6000, 700 + v.t * 800), function (t) { carretera(t, v); }); });
  }

  /* ---------- Lab: polinomial frente a racional ---------- */
  function labComp() {
    var raiz = $('#lab-comp'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['a', 'a (cero del denominador)', -3, 3, 0.5, 2]], function (v) {
      var a = v.a, Cc = X.cart(svg, { W: 640, H: 320, x0: -6, x1: 6, y0: -8, y1: 8, step: 1, ystep: 1, lystep: 2 }); X.recorta(Cc);
      Cc.plot(function (x) { return x + 1; }, { col: '#94a3b8', w: 2.5 });
      var hue = a === -1;
      if (hue) { Cc.plot(function () { return 1; }, { col: X.COL.x }); X.hueco(Cc, -1, 1, X.COL.x); }
      else { Cc.vline(a, { col: X.COL.res }); Cc.hline(1, { col: X.COL.sol }); X.plotCortes(Cc, function (x) { return (x + 1) / (x - a); }, [a], { col: X.COL.x }); Cc.pt(-1, 0, { col: X.COL.y, r: 6 }); }
      res.innerHTML = '<p class="mb-1">Gris: ' + M('g(x) = x + 1') + ' (polinomial). Azul: ' + M('f(x) = \\dfrac{x + 1}{x ' + (a < 0 ? '+ ' + vt(-a) : '- ' + vt(a)) + '}') + ' (racional).</p><ul class="mb-0">' +
        (hue ? '<li>Con ' + M('a = -1') + ' el factor ' + M('(x + 1)') + ' se cancela: ' + M('f(x) = 1') + ' salvo en ' + M('x = -1') + ', donde hay un <b>hueco</b>.</li>' :
          '<li>' + M('g') + ' está definida en todo ' + M('\\mathbb{R}') + '; ' + M('f') + ' no existe en ' + M('x = ' + vt(a)) + ': su gráfica se parte en dos ramas con una <b>asíntota vertical</b> (roja).</li><li>Lejos del origen, ' + M('f(x)') + ' se acerca a 1 (asíntota horizontal ' + M('y = 1') + ', morada); ' + M('g(x)') + ' crece sin límite.</li><li>Ambas se anulan en ' + M('x = -1') + '.</li>') + '</ul>';
      Util.tex(res);
    });
  }

  /* ---------- EJ: ¿es racional?, dominio ---------- */
  function leeQ(s) { var c = X.leePol(s); if (!c || c.length > 3 || c.some(function (a) { return !Number.isInteger(a); })) return null; return X.limpia(c); }
  function ejDom() {
    X.ejemplo({
      raiz: '#ej-dom', id: 'MAT4-U2-T01-EJ01', propuesta: { p: '1, 3', q: '1, -1, -6' },
      validar: function (v) { var p = leeQ(v.p), q = leeQ(v.q); if (!p || !q) return 'Escribe coeficientes <b>enteros</b> de grado a lo más 2 (de mayor a menor), separados por comas.'; if (q.every(function (a) { return a === 0; })) return '<b>Restricción:</b> el denominador no puede ser el polinomio cero.'; if (p.every(function (a) { return a === 0; })) return 'Con numerador 0 la función vale 0 en todo su dominio; prueba otro.'; return null; },
      preparar: function (v) { return X.racional(leeQ(v.p), leeQ(v.q)); },
      resumen: function (Rr) { return MD('f(x) = ' + X.racTex(Rr.p, Rr.q) + ',\\qquad \\text{Dom}(f) = ' + X.domTex(Rr.exc, Rr.excT)); },
      pasos: function (Rr) {
        var gq = Rr.q.length - 1, st = [];
        st.push(['1. Identifica p y q', M('p(x) = ' + X.polTex(Rr.p)) + ' (grado ' + (Rr.p.length - 1) + ') y ' + M('q(x) = ' + X.polTex(Rr.q)) + ' (grado ' + gq + '). ' + (gq === 0 ? 'El denominador es constante: en realidad es una función <b>polinomial</b>.' : 'Es una función <b>racional</b>: cociente de polinomios con denominador no constante.')]);
        var resol = gq === 0 ? 'Nunca vale 0.' : gq === 1 ? M(X.polTex(Rr.q) + ' = 0 \\Rightarrow x = ' + Rr.excT[0]) : (function () { var Rq = X.raicesReales(Rr.q); return 'Fórmula general: ' + M('\\Delta = ' + X.discABC(Rr.q[0], Rr.q[1], Rr.q[2], Rr.q[1] * Rr.q[1] - 4 * Rr.q[0] * Rr.q[2]).replace(/^\\Delta = /, '')) + '. ' + (Rq.compl ? M('\\Delta < 0') + ': no hay raíces reales.' : M('x = ' + Rr.excT.join(',\\ '))); })();
        st.push(['2. Resuelve q(x) = 0', resol]);
        st.push(['3. Dominio', MD('\\text{Dom}(f) = ' + X.domTex(Rr.exc, Rr.excT))]);
        if (Rr.exc.length) st.push(['4. Tabula cerca', 'Valores muy cercanos a ' + M('x = ' + Rr.excT[0]) + ':' + X.tablaFx([-0.1, -0.01, 0.01, 0.1].map(function (d) { return Math.round((Rr.exc[0] + d) * 1000) / 1000; }), Rr.fn, { fy: function (y) { return f(y, 3); } }) + (Rr.huecos.some(function (h) { return h.x === Rr.exc[0]; }) ? 'Se acercan a un número: hay un <b>hueco</b> (lo estudiarás en 2.2).' : 'Crecen sin límite: hay una <b>asíntota vertical</b>.')]);
        return st;
      },
      dibujar: function (Rr, i, raiz) { X.racDibuja($('svg.mx-fig', raiz), Rr, i < 0 || i >= 2 ? 9 : 2); }
    });
  }

  /* ---------- Banco ---------- */
  var gens = [
    function () { var a = R.nz(-6, 6), b = R.int(-5, 5); return { enun: '¿Qué valor de ' + M('x') + ' queda fuera del dominio de ' + M('f(x) = \\dfrac{' + X.terms([[1, 'x'], [b, '']]) + '}{' + X.terms([[1, 'x'], [-a, '']]) + '}') + '?', campos: [{ et: 'x excluido', v: a }], resp: [['Denominador = 0', M('x ' + (a < 0 ? '+ ' + (-a) : '- ' + a) + ' = 0 \\Rightarrow x = ' + a)]] }; },
    function () { var ok = R.pick(['\\dfrac{x^2 - 1}{x + 3}', '\\dfrac{5}{x^2 + 1}', '\\dfrac{2x}{x - 4}']), no = ['\\sqrt{x} + 1', '\\dfrac{x^2 + 3x}{7}', '2^x', '\\dfrac{1}{\\sqrt{x}}'];
      return X.opcion('¿Cuál es una función racional (con denominador no constante)?', M(ok), no.map(M), [['Definición', 'Cociente de dos polinomios con denominador no constante. ' + M('\\tfrac{x^2+3x}{7}') + ' es un polinomio; las otras no son cocientes de polinomios.']]); },
    function () { var d = R.pick([60, 90, 120, 150, 180, 240]), t = R.pick([0.5, 1.5, 2, 2.5, 3, 4]); return { enun: 'Un autobús recorre ' + d + ' km en ' + t + ' h a velocidad constante. ¿Cuál es su velocidad?', campos: [{ et: 'v (km/h)', v: d / t }], resp: [['Modelo', M('v = \\dfrac{d}{t} = \\dfrac{' + d + '}{' + t + '} = ' + vt(d / t))]] }; },
    function () { return X.opcion('En ' + M('v = \\dfrac{d}{t}') + ' con ' + M('d') + ' fija, ¿qué pasa con ' + M('v') + ' cuando ' + M('t') + ' se acerca a 0 (con ' + M('t > 0') + ')?', 'Crece sin límite', ['Se acerca a 0', 'Se acerca a d', 'Vale 0'], [['Tabla', 'Con ' + M('d = 100') + ': ' + M('t = 1 \\to 100') + ', ' + M('t = 0.1 \\to 1000') + ', ' + M('t = 0.01 \\to 10000') + '.']]); },
    function () { var r = R.int(1, 5), s = -R.int(1, 5); return { enun: '¿Cuántos valores excluye el dominio de ' + M('f(x) = \\dfrac{x + 7}{' + X.polTex(X.desdeRaices(1, [r, s])) + '}') + '?', campos: [{ et: 'Valores excluidos', v: 2 }], resp: [['Factoriza', M(X.polTex(X.desdeRaices(1, [r, s])) + ' = (x - ' + r + ')(x + ' + (-s) + ')') + ': se anula en ' + M(r) + ' y ' + M(s) + '.']] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labVel, labComp, ejDom, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
