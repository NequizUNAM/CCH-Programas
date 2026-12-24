/* LABORATORIOS · MAT3-U1-T01 (1.1 Bosquejo histórico de la trigonometría) · Aprendizajes 1, 2 y 3.
   Línea de tiempo (datos verificados en MacTutor y las fuentes de la página), razones en el triángulo rectángulo (lab),
   invariancia en triángulos semejantes (animación + EJ) y banco (PR). */
(function () {
  'use strict';
  var X = window.MX, M = X.M, MD = X.MD, $ = X.$, R = X.R, C = X.C, f = X.fmt, T = X.T;

  var TL = [
    { a: -1650, t: 'Egipto', h: 'Papiro Rhind: el seked', d: '<p class="mb-0">El problema 56 del papiro Rhind expresa la inclinación de una pirámide con el <i>seked</i>: avance horizontal por unidad de altura, una razón entre catetos.</p>' },
    { a: -240, t: 'Eratóstenes', h: 'Eratóstenes mide la Tierra', d: '<p class="mb-0">Con la sombra del Sol en Alejandría y Siena y la distancia entre ellas calcula la circunferencia terrestre en 250 000 estadios (ángulos y arcos proporcionales).</p>' },
    { a: -140, t: 'Hiparco', h: 'Hiparco: la tabla de cuerdas', d: '<p class="mb-0">Hiparco de Rodas produce la primera tabla de cuerdas conocida para resolver triángulos en astronomía; algunos historiadores lo consideran el fundador de la trigonometría. Sus tablas no se conservan.</p>' },
    { a: 150, t: 'Ptolomeo', h: 'El Almagesto de Ptolomeo', d: '<p class="mb-0">Ptolomeo divide la circunferencia en 360° y el diámetro en 120 partes y construye una tabla de cuerdas con nuevas demostraciones geométricas.</p>' },
    { a: 400, t: 'Hipatia', h: 'Hipatia de Alejandría', cat: 'mujer', d: '<p class="mb-0">Colabora con su padre, Teón, en el comentario en once partes al <i>Almagesto</i>. Fuentes antiguas le atribuyen además comentarios a Diofanto y a las <i>Cónicas</i> de Apolonio.</p>' },
    { a: 500, t: 'Aryabhata', h: 'Aryabhata: la semicuerda (jya)', d: '<p class="mb-0">En la India se tabulan <b>semicuerdas</b>, que ya son senos; la palabra <i>jya</i> viajará al árabe (<i>jiba</i>, <i>jaib</i>) y al latín (<i>sinus</i>).</p>' },
    { a: 900, t: 'al-Battani', h: 'al-Battani', d: '<p class="mb-0">En lugar de los métodos geométricos de Ptolomeo usa métodos trigonométricos y da fórmulas para triángulos rectángulos.</p>' },
    { a: 1250, t: 'al-Tusi', h: 'Nasir al-Din al-Tusi', d: '<p class="mb-0">Su <i>Tratado del cuadrilátero</i> presenta la trigonometría plana y esférica como una rama independiente de las matemáticas, no solo como herramienta de la astronomía.</p>' },
    { a: 1464, t: 'Regiomontano', h: 'Regiomontano: De triangulis omnimodis', d: '<p class="mb-0">Escribe (c. 1464; publicado en 1533) un tratado sistemático de trigonometría plana y esférica, muy centrado en el seno.</p>' },
    { a: 1595, t: 'Pitiscus', h: 'Pitiscus nombra la disciplina', d: '<p class="mb-0">La palabra «trigonometría» aparece por primera vez como título de su libro <i>Trigonometria</i> (Heidelberg, 1595). Antes, Fincke (1583) usó «tangente».</p>' },
    { a: 1748, t: 'Euler', h: 'Euler: funciones', d: '<p class="mb-0">En <i>Introductio in analysin infinitorum</i> (1748) Euler define el análisis como el estudio de las funciones; las razones trigonométricas pasan a tratarse como funciones.</p>' },
    { a: 1780, t: 'Wang Zhenyi', h: 'Wang Zhenyi (1768–1797)', cat: 'mujer', d: '<p class="mb-0">Astrónoma y matemática de la dinastía Qing; escribió <i>Explicación del teorema de Pitágoras y la trigonometría</i> y reescribió textos difíciles en lenguaje sencillo para que otros aprendieran.</p>' }
  ];

  function labTL() { X.lineaTiempo('#lab-tl', TL); }

  /* triángulo rectángulo en píxeles: A abajo-izquierda, recto abajo-derecha */
  function triRect(G, ang, hip, o) {
    o = o || {}; var s = o.s || 26, A = o.A || [70, 270], b = hip * T.cos(ang), a = hip * T.sen(ang), B = [A[0] + b * s, A[1]], Cc = [A[0] + b * s, A[1] - a * s];
    G.poly([A, B, Cc], { col: '#1f2937', fill: o.fill || 'rgba(21,101,192,.08)', w: 2 }); G.recto(B, A, Cc, { s: 12 });
    G.seg(A, B, { col: X.COL.y, w: 5 }); G.seg(B, Cc, { col: X.COL.par, w: 5 }); G.seg(A, Cc, { col: X.COL.sol, w: 5 });
    G.ang(A, B, Cc, { label: 'A', col: X.COL.x, r: 30 });
    if (o.etq !== false) { G.cota(A, B, 'b = ' + f(b, 2), { d: 16, col: X.COL.y }); G.cota(B, Cc, 'a = ' + f(a, 2), { d: 18, col: X.COL.par }); G.cota(Cc, A, 'c = ' + f(hip, 2), { d: 16, col: X.COL.sol }); }
    return { a: a, b: b, c: hip, A: A, B: B, C: Cc };
  }

  function labRaz() {
    var raiz = $('#lab-raz'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz);
    X.sliders($('.ctl', raiz), [['ang', 'Ángulo A (°)', 5, 85, 1, 37], ['c', 'Hipotenusa c', 4, 10, 0.5, 8]], function (v) {
      var G = X.geo(svg, 640, 320), t = triRect(G, v.ang, v.c, { s: 30, A: [40, 290] });
      G.txt([470, 60], 'cateto opuesto', { col: X.COL.par }); G.txt([470, 84], 'cateto adyacente', { col: X.COL.y }); G.txt([470, 108], 'hipotenusa', { col: X.COL.sol });
      var r = function (n, d) { return f(n / d, 4); };
      res.innerHTML = X.htable(['Razón', 'Cociente', 'Valor'], [[M('\\operatorname{sen}A'), M('\\tfrac{a}{c}=\\tfrac{' + f(t.a, 2) + '}{' + f(t.c, 2) + '}'), r(t.a, t.c)], [M('\\cos A'), M('\\tfrac{b}{c}'), r(t.b, t.c)], [M('\\tan A'), M('\\tfrac{a}{b}'), r(t.a, t.b)],
        [M('\\cot A'), M('\\tfrac{b}{a}'), r(t.b, t.a)], [M('\\sec A'), M('\\tfrac{c}{b}'), r(t.c, t.b)], [M('\\csc A'), M('\\tfrac{c}{a}'), r(t.c, t.a)]]) +
        '<p class="mx-nota mb-0">Mueve solo la hipotenusa: los lados cambian, pero las razones no. Mueve el ángulo: las razones sí cambian.</p>'; Util.tex(res);
    });
  }

  function labSem() {
    var raiz = $('#lab-sem'); if (!raiz) return; var svg = $('svg.mx-fig', raiz), res = $('.mx-resumen', raiz), ang = 32, an = null;
    function draw(t) {
      var G = X.geo(svg, 640, 320), ks = [1, 1.6, 2.4], kk = 1 + 1.4 * X.suave(t), base = 2.6;
      ks.forEach(function (k, i) { var kz = i === 2 ? k * (0.55 + 0.45 * kk / 2.4) : k; triRect(G, ang, base * kz, { s: 40, A: [40, 300], fill: ['rgba(21,101,192,.18)', 'rgba(46,125,50,.12)', 'rgba(239,108,0,.08)'][i], etq: i === 2 }); });
      var c = base * ks[2] * (0.55 + 0.45 * kk / 2.4), a = c * T.sen(ang), b = c * T.cos(ang);
      X.fracSvg(G, [400, 70], 'sen A =', f(a, 2), f(c, 2), '= ' + f(a / c, 4), { col: X.COL.par }); X.fracSvg(G, [400, 125], 'cos A =', f(b, 2), f(c, 2), '= ' + f(b / c, 4), { col: X.COL.y }); X.fracSvg(G, [400, 180], 'tan A =', f(a, 2), f(b, 2), '= ' + f(a / b, 4), { col: X.COL.x });
      res.innerHTML = '<p class="mb-0">Los tres triángulos comparten el ángulo ' + M('A = ' + ang + '^\\circ') + ' y el ángulo recto, así que son semejantes (AA). Al crecer el grande, sus lados cambian pero ' + M('\\operatorname{sen}A \\approx ' + f(T.sen(ang), 4)) + ' permanece.</p>'; Util.tex(res);
    }
    $('[data-accion="play"]', raiz).addEventListener('click', function () { if (an) an.stop(); an = X.anima(2600, draw); });
    $('[data-accion="reset"]', raiz).addEventListener('click', function () { if (an) an.stop(); ang = R.int(20, 60); draw(0); });
    draw(0);
  }

  function badgeAngulo(v) {
    var valor = f(v, 2);
    return '<span class="badge mx-value-badge mx-value-badge--angle" aria-label="Ángulo A: ' + valor + ' grados">' + valor + '°</span>';
  }

  /* Modal «¿Cómo se calcula el ángulo A?» (2026-12-24, verificación 129): el botón del resumen lo abría, pero el modal
     no existía y Bootstrap fallaba al pulsarlo. Se crea una vez y se llena con el ejemplo en curso al abrirse. */
  var razActual = null;
  function modalAngulo() {
    var id = 'modal-calculo-angulo-a', m = document.getElementById(id);
    if (m) return m;
    m = document.createElement('div'); m.className = 'modal fade'; m.id = id; m.tabIndex = -1;
    m.setAttribute('aria-labelledby', id + '-t'); m.setAttribute('aria-hidden', 'true');
    m.innerHTML = '<div class="modal-dialog modal-lg modal-dialog-scrollable"><div class="modal-content"><div class="modal-header">' +
      '<h2 class="modal-title fs-5" id="' + id + '-t">¿Cómo se calcula el ángulo A?</h2>' +
      '<button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Cerrar"></button></div><div class="modal-body"></div></div></div>';
    document.body.appendChild(m);
    m.addEventListener('show.bs.modal', function () { var cu = m.querySelector('.modal-body'); cu.innerHTML = explicaAngulo(razActual); Util.tex(cu); });
    return m;
  }
  function explicaAngulo(o) {
    if (!o) return '<p class="mb-0">Escribe los dos catetos y pulsa «Calcular».</p>';
    var fr = function (n, d) { return '\\dfrac{' + n + '}{' + d + '}'; }, a = f(o.a), b = f(o.b);
    var vis = function (r, h) { return X.paso(r, h).replace('class="paso"', 'class="paso visible"'); };
    /* «=» si el valor mostrado es exacto y «≈» si se redondeó (como en AUD-025) */
    var eq = function (x, d) { return Math.abs(x - parseFloat(f(x, d))) < 1e-9 ? ' = ' : ' \\approx '; };
    var cEq = o.ent ? ' = ' : eq(o.c, 4), gEq = Math.abs(o.A * 3600 - Math.round(o.A * 3600)) < 1e-6 ? ' = ' : ' \\approx ';
    return '<div class="pasos mx-pasos-fijos"><ol>' +
      vis('Identifica los catetos', 'Respecto del ángulo A, el cateto ' + M('a = ' + a) + ' es el <b>opuesto</b> (está frente a A) y ' + M('b = ' + b) + ' es el <b>adyacente</b> (forma el ángulo A junto con la hipotenusa).') +
      vis('Razón con esos catetos', 'La tangente relaciona justo los dos catetos:' + MD('\\tan A = ' + fr('\\text{cateto opuesto}', '\\text{cateto adyacente}') + ' = ' + fr('a', 'b') + ' = ' + fr(a, b) + eq(o.a / o.b, 4) + f(o.a / o.b, 4))) +
      vis('Despeja A', 'La función inversa ' + M('\\tan^{-1}') + ' da el ángulo cuya tangente es ese número. En la calculadora, en modo grados (DEG), es la tecla ' + M('\\tan^{-1}') + ' (en muchas, SHIFT y luego tan):' + MD('A = \\tan^{-1}\\!\\left(' + fr(a, b) + '\\right)' + eq(o.A, 4) + f(o.A, 4) + '^\\circ')) +
      vis('En grados, minutos y segundos', 'Con ' + M("1^\\circ = 60'") + ' y ' + M("1' = 60''") + ': ' + M('A' + gEq + X.gmsTex(o.A)) + '.') +
      vis('Comprueba con el seno', 'Con la hipotenusa ' + M('c' + cEq + o.cT) + ' (Pitágoras) sale el mismo ángulo:' + MD('A = \\operatorname{sen}^{-1}\\!\\left(' + fr('a', 'c') + '\\right) = \\operatorname{sen}^{-1}\\!\\left(' + fr(a, o.cT) + '\\right)' + eq(T.asen(o.a / o.c), 4) + f(T.asen(o.a / o.c), 4) + '^\\circ')) +
      vis('El factor k no cambia A', M('\\tan A = ' + fr('k\\,a', 'k\\,b') + ' = ' + fr('a', 'b')) + ': al multiplicar los lados por ' + M('k = ' + f(o.k)) + ', la razón y el ángulo no cambian.') +
      vis('Respuesta', '<span class="c-res">' + M('A' + eq(o.A, 2) + f(o.A, 2) + '^\\circ') + '</span> (' + M(X.gmsTex(o.A)) + ').') +
      '</ol></div>';
  }

  function ejRaz() {
    X.ejemplo({
      raiz: '#ej-raz', id: 'MAT3-U1-T01-EJ01', propuesta: { a: '3', b: '4', k: '2' },
      validar: function (v) { var o = X.nums(v, ['a', 'b', 'k']); if (!o) return 'Escribe números en las tres casillas.'; if (o.a <= 0 || o.b <= 0 || o.k <= 0) return '<b>Restricción:</b> los catetos y el factor deben ser positivos.'; return null; },
      preparar: function (v) { var o = X.nums(v, ['a', 'b', 'k']); o.c2 = o.a * o.a + o.b * o.b; o.c = Math.sqrt(o.c2); o.ent = Number.isInteger(o.a) && Number.isInteger(o.b); o.cT = o.ent ? X.raizTex(o.c2) : f(o.c, 4); o.A = T.atan(o.a / o.b); return o; },
      resumen: function (o) { razActual = o; modalAngulo(); return '<p class="mb-0">' + M('A \\approx') + ' ' + badgeAngulo(o.A) + ' (' + M(X.gmsTex(o.A)) + '): las seis razones del triángulo escalado (×' + f(o.k) + ') son idénticas.</p>' +
        '<button type="button" class="btn-lab btn-lab--sec mt-2" data-bs-toggle="modal" data-bs-target="#modal-calculo-angulo-a" aria-controls="modal-calculo-angulo-a">¿Cómo se calcula el ángulo A?</button>'; },
      pasos: function (o) {
        var c = o.cT, ka = f(o.k * o.a, 4), kb = f(o.k * o.b, 4), kc = f(o.k * o.c, 4), fr = function (n, d) { return '\\dfrac{' + n + '}{' + d + '}'; };
        return [['Pitágoras: hipotenusa', M('c = \\sqrt{' + f(o.a) + '^2 + ' + f(o.b) + '^2} = \\sqrt{' + f(o.c2, 4) + '} = ' + c + (o.ent && c.indexOf('sqrt') >= 0 ? ' \\approx ' + f(o.c, 4) : ''))],
          ['Seno, coseno y tangente', M('\\operatorname{sen}A = ' + fr(f(o.a), c) + ' \\approx ' + f(o.a / o.c, 4) + ',\\quad \\cos A = ' + fr(f(o.b), c) + ' \\approx ' + f(o.b / o.c, 4) + ',\\quad \\tan A = ' + fr(f(o.a), f(o.b)) + ' \\approx ' + f(o.a / o.b, 4))],
          ['Recíprocas', M('\\cot A = ' + fr(f(o.b), f(o.a)) + ',\\quad \\sec A = ' + fr(c, f(o.b)) + ',\\quad \\csc A = ' + fr(c, f(o.a)))],
          ['Escala los lados por k = ' + f(o.k), M("a' = " + ka + ",\\quad b' = " + kb + ",\\quad c' = " + kc)],
          ['Razones del triángulo semejante', M("\\operatorname{sen}A = \\dfrac{a'}{c'} = \\dfrac{" + ka + '}{' + kc + '} \\approx ' + f(o.a / o.c, 4)) + ': igual que antes, porque ' + M("\\tfrac{ka}{kc} = \\tfrac{a}{c}") + '.'],
          ['Ángulo', M('A = \\tan^{-1}\\!\\left(' + fr(f(o.a), f(o.b)) + '\\right) \\approx') + ' ' + badgeAngulo(o.A) + ' en ambos triángulos.']];
      },
      dibujar: function (o, i, raiz) {
        var G = X.geo($('svg.mx-fig', raiz), 640, 260), m = Math.max(o.a, o.b) * Math.max(1, o.k), s = 200 / m, k2 = o.k;
        var dib = function (x0, k, col) { var A = [x0, 240], B = [x0 + o.b * k * s, 240], Cc = [x0 + o.b * k * s, 240 - o.a * k * s]; G.poly([A, B, Cc], { col: col, fill: 'rgba(21,101,192,.1)' }); G.recto(B, A, Cc, { s: 10 }); G.ang(A, B, Cc, { label: 'A', col: X.COL.x, r: 22 });
          G.cota(A, B, f(o.b * k, 2), { d: 14 }); G.cota(B, Cc, f(o.a * k, 2), { d: 16 }); };
        dib(30, 1, X.COL.x); if (i < 0 || i >= 3) dib(320, k2, X.COL.par);
      }
    });
  }

  var gens = [
    function () { var t = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]]), fn = R.pick(['sen', 'cos', 'tan']), v = { sen: [t[0], t[2]], cos: [t[1], t[2]], tan: [t[0], t[1]] }[fn];
      return { enun: 'En un triángulo rectángulo, el cateto opuesto a ' + M('A') + ' mide ' + t[0] + ', el adyacente ' + t[1] + ' y la hipotenusa ' + t[2] + '. Calcula ' + M(X.NOMBRES[fn] + ' A') + ' (fracción).', campos: [{ et: M(X.NOMBRES[fn] + ' A'), v: X.Q.F(v[0], v[1]) }],
        resp: [['Definición', M(X.NOMBRES[fn] + ' A = \\dfrac{' + v[0] + '}{' + v[1] + '}')]] }; },
    function () { var t = R.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17]]); return { enun: 'Si ' + M('\\operatorname{sen}A = \\tfrac{' + t[0] + '}{' + t[2] + '}') + ' con ' + M('A') + ' agudo, ¿cuánto vale ' + M('\\csc A') + '?', campos: [{ et: M('\\csc A'), v: X.Q.F(t[2], t[0]) }], resp: [['Recíproca', M('\\csc A = \\dfrac{1}{\\operatorname{sen}A} = \\dfrac{' + t[2] + '}{' + t[0] + '}')]] }; },
    function () { var k = R.int(2, 6), t = R.pick([[3, 4, 5], [5, 12, 13]]); return X.opcion('Un triángulo tiene catetos ' + t[0] + ' y ' + t[1] + '; otro, semejante, tiene catetos ' + t[0] * k + ' y ' + t[1] * k + '. Para el mismo ángulo ' + M('A') + ', su tangente…', 'es igual: ' + M('\\tfrac{' + t[0] + '}{' + t[1] + '}'), ['es ' + k + ' veces mayor', 'es ' + k + ' veces menor', 'depende de la hipotenusa'], [['Semejanza', M('\\dfrac{' + t[0] * k + '}{' + t[1] * k + '} = \\dfrac{' + t[0] + '}{' + t[1] + '}') + ': las razones son invariantes.']]); },
    function () { return X.opcion('Respecto al ángulo ' + M('A') + ', el lado que forma el ángulo junto con la hipotenusa se llama…', 'cateto adyacente', ['cateto opuesto', 'hipotenusa', 'altura'], [['Nombres', 'Adyacente = «que está junto». El opuesto está enfrente del ángulo.']]); },
    function () { var d = R.pick([[-140, 'Hiparco', 'construyó la primera tabla de cuerdas conocida'], [1595, 'Pitiscus', 'usó por primera vez la palabra «trigonometría» en el título de un libro'], [500, 'Aryabhata', 'tabuló semicuerdas (senos) con el nombre jya'], [1250, 'al-Tusi', 'presentó la trigonometría como disciplina independiente']]);
      return X.opcion('¿Quién ' + d[2] + '?', d[1], ['Hiparco', 'Pitiscus', 'Aryabhata', 'al-Tusi', 'Euclides'], [['Línea de tiempo', d[1] + ' (' + X.añoTxt(d[0]) + ').']]); },
    function () { var a = R.int(20, 70), c = R.int(5, 20); return { enun: 'La hipotenusa mide ' + c + ' y ' + M('A = ' + a + '^\\circ') + '. Calcula el cateto opuesto a ' + M('A') + ' (redondea a centésimos).', campos: [{ et: 'a', v: c * T.sen(a), tol: 0.01 }], resp: [['Despeja', M('a = c\\,\\operatorname{sen}A = ' + c + '\\operatorname{sen}' + a + '^\\circ \\approx ' + C('sol', f(c * T.sen(a), 2)))]] }; }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    [labTL, labRaz, labSem, ejRaz, function () { X.banco('#banco-ejercicios', gens); }].forEach(function (g) { try { g(); } catch (e) { console.error(e); } });
  });
})();
