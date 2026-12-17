/* EST2-U1-T03 · Variables aleatorias continuas y funciones de densidad: sección agregada a la app «Distribución normal».
   sU  La probabilidad como área bajo la curva. Usa CH, tickSet y fd/math de la app (globales léxicos).
   Las áreas se calculan con figuras (rectángulo, triángulo, trapecio), como se trabaja en el aula. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var X = window.EX;
  var M = [
    { n: 'Uniforme', c: '#1c7ed6', f: function () { return .1; }, F: function (x) { return x / 10; }, ft: 'f(x) = \\frac{1}{10}', dom: '0 \\le x \\le 10',
      ctx: '<b>Tiempo de espera</b> (min) de un autobús que pasa exactamente cada 10 minutos, si llegas a la parada en un momento al azar. Todos los instantes son igual de probables: la densidad es constante.', fig: 'rectángulo' },
    { n: 'Triangular', c: '#2f9e44', f: function (x) { return x <= 5 ? x / 25 : (10 - x) / 25; }, F: function (x) { return x <= 5 ? x * x / 50 : 1 - (10 - x) * (10 - x) / 50; },
      ft: 'f(x) = \\begin{cases}\\frac{x}{25} & 0 \\le x \\le 5 \\\\ \\frac{10 - x}{25} & 5 \\le x \\le 10\\end{cases}', dom: '',
      ctx: '<b>Suma de dos números al azar</b> entre 0 y 5 (por ejemplo, dos tiempos de espera uniformes). Las sumas cercanas a 5 son las más probables y las de los extremos casi no ocurren.', fig: 'trapecio' },
    { n: 'Creciente', c: '#7048e8', f: function (x) { return x / 50; }, F: function (x) { return x * x / 100; }, ft: 'f(x) = \\frac{x}{50}', dom: '0 \\le x \\le 10',
      ctx: '<b>Distancia al centro</b> (cm) de un punto elegido al azar dentro de un círculo de radio 10 cm. Hay más área lejos del centro, por eso la densidad crece: f(r) = 2r/R².', fig: 'trapecio' }
  ];
  var S = { m: 0, a: 2, b: 5, timer: null };
  var r4 = function (v) { return X.r(v); };   /* Regla 10.2: resultados a 2 decimales */

  function trap(md, a, b) { var fa = md.f(a), fb = md.f(b); return { fa: fa, fb: fb, A: (b - a) * (fa + fb) / 2 }; }
  function pasos(md, a, b, P) {
    var h = '', i = 0;
    h += X.st(i++, 'd', 'Datos', '<div class="small">Modelo ' + md.n.toLowerCase() + '; intervalo [a, b] = [' + X.f(a, 2) + ', ' + X.f(b, 2) + ']; ancho b − a = ' + X.f(b - a, 2) + '.</div>');
    if (md.n === 'Uniforme') {
      h += X.st(i++, 'f', 'El área es un rectángulo', X.fd('P(a \\le X \\le b) = (b - a) \\cdot \\frac{1}{10}'));
      h += X.st(i++, 'c', 'Sustituir', X.fd('P = (' + X.f(b, 2) + ' - ' + X.f(a, 2) + ') \\cdot \\frac{1}{10} = ' + r4(P)));
    } else if (md.n === 'Triangular' && a < 5 && b > 5) {
      var t1 = trap(md, a, 5), t2 = trap(md, 5, b);
      h += X.st(i++, 'f', 'El intervalo cruza el pico (x = 5): dos trapecios', X.fd('P = \\frac{(5 - a)\\,[f(a) + f(5)]}{2} + \\frac{(b - 5)\\,[f(5) + f(b)]}{2}'));
      h += X.st(i++, 'c', 'Alturas', X.fd('f(' + X.f(a, 2) + ') = ' + r4(t1.fa) + ' \\quad f(5) = \\frac{5}{25} = 0.2 \\quad f(' + X.f(b, 2) + ') = ' + r4(t2.fb)));
      h += X.st(i++, 'c', 'Sustituir', X.fd('P = \\frac{' + X.f(5 - a, 2) + '\\,(' + r4(t1.fa) + ' + 0.2)}{2} + \\frac{' + X.f(b - 5, 2) + '\\,(0.2 + ' + r4(t2.fb) + ')}{2} = ' + r4(t1.A) + ' + ' + r4(t2.A) + ' = ' + r4(P)));
    } else {
      var t = trap(md, a, b);
      h += X.st(i++, 'f', 'El área es un trapecio (o un triángulo si f(a) = 0)', X.fd('P(a \\le X \\le b) = \\frac{(b - a)\\,[f(a) + f(b)]}{2}'));
      h += X.st(i++, 'c', 'Alturas', X.fd('f(' + X.f(a, 2) + ') = ' + r4(t.fa) + ' \\qquad f(' + X.f(b, 2) + ') = ' + r4(t.fb)));
      h += X.st(i++, 'c', 'Sustituir', X.fd('P = \\frac{' + X.f(b - a, 2) + '\\,(' + r4(t.fa) + ' + ' + r4(t.fb) + ')}{2} = ' + r4(P)));
    }
    h += X.st(i++, 'v', 'Comprobar', '<div class="small">El área total bajo f es 1 y esta área es una parte: 0 ≤ ' + r4(P) + ' ≤ 1. Con la acumulada: F(b) − F(a) = ' + r4(md.F(b)) + ' − ' + r4(md.F(a)) + ' = ' + r4(md.F(b) - md.F(a)) + '.</div>');
    h += '<div class="est-ans mt-2">P(' + X.f(a, 2) + ' ≤ X ≤ ' + X.f(b, 2) + ') = ' + r4(P) + ' ≈ ' + X.f(100 * P, 2) + ' %' + (b - a < 1e-9 ? ' — un punto no tiene área' : '') + '</div>';
    return h;
  }
  function render() {
    var md = M[S.m], a = S.a, b = S.b, P = md.F(b) - md.F(a);
    $('#au-tabs').innerHTML = M.map(function (x, i) { return '<button type="button" style="--c:' + x.c + '" class="' + (i === S.m ? 'on' : '') + '" data-aum="' + i + '">' + x.n + '</button>'; }).join('');
    $('#au-ctx').innerHTML = md.ctx + '<div class="mt-2">' + X.fd(md.ft + (md.dom ? ' \\qquad ' + md.dom : '')) + '</div><span class="text-muted">Situación ilustrativa.</span>';
    $('[data-au="a"]').value = a; $('[data-au="b"]').value = b; $('#au-av').textContent = X.f(a, 2); $('#au-bv').textContent = X.f(b, 2);
    var ymax = (md.n === 'Uniforme' ? .1 : .2) * 1.3, c = CH({ x0: 0, x1: 10, y1: ymax, H: 250 });
    var s = c.yax(tickSet(0, ymax, .05), function (v) { return +v.toFixed(2); }) + c.axis(tickSet(0, 10, 1));
    s += '<path d="' + c.area(md.f, 0, 10) + '" fill="' + md.c + '" opacity=".1"/>';
    if (b - a > 1e-9) s += '<path class="est-slice" d="' + c.area(md.f, a, b) + '" fill="#e03131" opacity=".55"/>';
    s += '<path d="' + c.pth(md.f, 0, 10) + '" fill="none" stroke="' + md.c + '" stroke-width="3" stroke-linejoin="round"/>';
    [[a, 'a'], [b, 'b']].forEach(function (p, k) { s += '<line x1="' + c.sx(p[0]) + '" x2="' + c.sx(p[0]) + '" y1="' + c.sy(0) + '" y2="' + c.sy(ymax * .92) + '" stroke="#e03131" stroke-width="1.6" stroke-dasharray="5 4"/><text x="' + (c.sx(p[0]) + (k ? 4 : -4)) + '" y="' + (c.t + 10) + '" text-anchor="' + (k ? 'start' : 'end') + '" font-size="12" font-weight="800" fill="#e03131">' + p[1] + ' = ' + X.f(p[0], 2) + '</text>'; });
    s += '<text x="' + (c.W - c.r) + '" y="' + (c.t + 26) + '" text-anchor="end" font-size="12" font-weight="800" fill="#e03131">Área = ' + r4(P) + '</text>';
    $('#au-chart').innerHTML = c.svg(s);
    $('#au-kpi').innerHTML = X.kpi('P(a ≤ X ≤ b)', r4(P), '#e03131') + X.kpi('Ancho b − a', X.f(b - a, 2), '#334155') + X.kpi('Área total', '1', md.c);
    $('#au-steps').innerHTML = pasos(md, a, b, P);
    X.math($('#au-steps'));
  }
  function para() { if (S.timer) { clearInterval(S.timer); S.timer = null; } }
  function encoge() {
    para(); var c = (S.a + S.b) / 2;
    if (X.reduce) { S.a = S.b = +c.toFixed(2); render(); return; }
    S.timer = setInterval(function () {
      S.a += (c - S.a) * .25; S.b -= (S.b - c) * .25;
      if (S.b - S.a < .02) { S.a = S.b = +c.toFixed(2); para(); }
      render();
    }, 90);
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-aum]'); if (t) { para(); S.m = +t.dataset.aum; S.a = 2; S.b = 5; render(); return; }
    if (e.target.closest('#au-cero')) encoge();
  });
  document.addEventListener('input', function (e) {
    var k = e.target.dataset && e.target.dataset.au; if (!k) return; para();
    S[k] = +e.target.value; if (S.a > S.b) { if (k === 'a') S.b = S.a; else S.a = S.b; }
    render();
  });
  function ini() { render(); X.math(document.getElementById('sU')); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ini); else ini();
})();
