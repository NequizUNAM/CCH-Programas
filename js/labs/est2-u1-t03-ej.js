/* EST2-U1-T03 · Bloque 6: actividades y autoevaluación (contextos ficticios).
   Áreas verificadas con PHP por integración numérica (Simpson) además de las figuras (verificación 119):
   U(0, 6): área 1, P(X ≤ 2) = 1/3, P(1.5 ≤ X ≤ 4.5) = 0.5, E(X) = 3; triangular 0–4–8: f(4) = 0.25, P(X ≤ 2) = 0.125,
   P(2 ≤ X ≤ 6) = 0.75, P(X > 5) = 0.28125; f(x) = kx en [0, 5]: k = 0.08, P(X ≤ 2.5) = 0.25, P(1 ≤ X ≤ 3) = 0.32;
   U(2, 8): P(X < 5) = 0.5, P(3 < X < 7) = 2/3, P(X = 5) = 0. */
(function () {
  'use strict';
  if (!window.EJP) return;
  var C = EJP.c, AZ = '#1c7ed6', NA = '#e8590c', VE = '#2f9e44', VI = '#7048e8', RO = '#e03131';
  /* curva de densidad f en [x0, x1] con el área [a, b] sombreada (si se da) */
  var dens = function (f, x0, x1, ym, a, b, col, xt, yt, lab) {
    var W = 330, H = 190, L = 44, B = 30, sx = function (v) { return L + (v - x0) / (x1 - x0) * (W - L - 14); }, sy = function (v) { return H - B - v / ym * (H - B - 14); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (lab || 'Función de densidad') + '">', N = 120, i, x, pts = [];
    yt.forEach(function (v) { s += '<line x1="' + L + '" x2="' + (W - 10) + '" y1="' + sy(v[0]) + '" y2="' + sy(v[0]) + '" stroke="#e2e8f0"/><text x="' + (L - 5) + '" y="' + (sy(v[0]) + 4) + '" text-anchor="end" font-size="10" fill="#64748b">' + v[1] + '</text>'; });
    if (a != null) {
      var ar = 'M' + sx(a) + ' ' + sy(0);
      for (i = 0; i <= N; i++) { x = a + (b - a) * i / N; ar += ' L' + sx(x) + ' ' + sy(f(x)); }
      s += '<path class="est-slice" d="' + ar + ' L' + sx(b) + ' ' + sy(0) + 'Z" fill="' + col + '" fill-opacity=".35" stroke="' + col + '" stroke-width="1"/>';
    }
    for (i = 0; i <= N; i++) { x = x0 + (x1 - x0) * i / N; pts.push(sx(x) + ',' + sy(f(x))); }
    s += '<polyline class="est-draw" pathLength="1" fill="none" stroke="#0f172a" stroke-width="2.5" points="' + pts.join(' ') + '"/>';
    xt.forEach(function (v) { s += '<text x="' + sx(v) + '" y="' + (H - B + 15) + '" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">' + String(v).replace('-', '−') + '</text>'; });
    return s + '<line x1="' + (L - 4) + '" x2="' + (W - 8) + '" y1="' + sy(0) + '" y2="' + sy(0) + '" stroke="#334155" stroke-width="1.5"/><line x1="' + L + '" x2="' + L + '" y1="6" y2="' + sy(0) + '" stroke="#334155"/><text x="12" y="' + ((H - B) / 2) + '" transform="rotate(-90 12 ' + ((H - B) / 2) + ')" text-anchor="middle" font-size="10" fill="#64748b">f(x)</text></svg>';
  };
  var u6 = function (x) { return x >= 0 && x <= 6 ? 1 / 6 : 0; }, tri = function (x) { return x < 0 || x > 8 ? 0 : x <= 4 ? x / 16 : (8 - x) / 16; };
  var kx = function (x) { return x >= 0 && x <= 5 ? 0.08 * x : 0; }, u28 = function (x) { return x >= 2 && x <= 8 ? 1 / 6 : 0; };
  var YU = [[0, '0'], [1 / 6, '1/6']], YT = [[0, '0'], [0.125, '0.125'], [0.25, '0.25']], YK = [[0, '0'], [0.2, '0.2'], [0.4, '0.4']];

  EJP.monta({
    sub: 'Contextos ficticios. La probabilidad es un área: resuélvela con rectángulos, triángulos y trapecios',
    intro: 'Colores de los cálculos: <b style="color:' + AZ + '">base (ancho del intervalo)</b>, <b style="color:' + NA + '">altura f(x)</b>, <b style="color:' + VI + '">constante o parámetro</b>, <b style="color:' + VE + '">área total = 1</b> y <b style="color:' + RO + '">resultado</b>.',
    ejercicios: [
      { t: 'Modelo uniforme: esperar el Metro', tema: 'Uniforme', c: AZ,
        enun: 'En una estación el Metro pasa cada 6 minutos y llegas al andén en un momento al azar. La variable <b class="ejp-va">X = minutos que esperas</b> es continua y uniforme en [0, 6]: $f(x) = k$ para $0 \\le x \\le 6$.',
        fig: dens(u6, -0.5, 6.5, 0.24, null, null, AZ, [0, 1, 2, 3, 4, 5, 6], YU, 'Densidad uniforme de 0 a 6'),
        qs: [{ l: 'a) Altura k de la densidad', a: 1 / 6, tol: 0.003 }, { l: 'b) P(X ≤ 2)', a: 1 / 3, tol: 0.003 }, { l: 'c) P(1.5 ≤ X ≤ 4.5)', a: 0.5 }, { l: 'd) Espera promedio E(X) en minutos', a: 3, tol: 0.005 }],
        pasos: [
          ['f', 'El área total bajo una densidad es 1', [C(AZ, '\\text{base}') + ' \\cdot ' + C(NA, '\\text{altura}') + ' = ' + C(VE, '1'), '\\Rightarrow\\; ' + C(AZ, '6') + ' \\cdot ' + C(VI, 'k') + ' = 1 \\;\\Rightarrow\\; ' + C(VI, 'k') + ' = ' + C(RO, '\\tfrac{1}{6}')]],
          ['c', 'b) Rectángulo de 0 a 2', [dens(u6, -0.5, 6.5, 0.24, 0, 2, AZ, [0, 2, 4, 6], YU, 'Área de 0 a 2'), 'P(X \\le 2) = ' + C(AZ, '(2 - 0)') + ' \\cdot ' + C(NA, '\\tfrac{1}{6}'), '= \\frac{2}{6} = ' + C(RO, '\\tfrac{1}{3}') + ' \\approx 0.33']],
          ['c', 'c) Rectángulo de 1.5 a 4.5', 'P(1.5 \\le X \\le 4.5) = ' + C(AZ, '3') + ' \\cdot ' + C(NA, '\\tfrac{1}{6}') + ' = ' + C(RO, '0.5')],
          ['f', 'd) En la uniforme, la media es el punto medio', ['E(X) = \\frac{a + b}{2}', '= \\frac{0 + 6}{2} = ' + C(RO, '3') + '\\text{ min}'], 'La gráfica es simétrica respecto a x = 3: ahí se equilibra el área.'],
          ['v', 'Comprobación', '<div class="small">En la uniforme la probabilidad solo depende del ancho del intervalo: cualquier tramo de 3 minutos vale 3 · 1/6 = 0.5. ✓</div>']],
        res: 'a) k = 1/6 ≈ 0.17 · b) 1/3 ≈ 0.33 · c) 0.5 · d) 3 min' },
      { t: 'Modelo triangular: retraso del camión escolar', tema: 'Triangular', c: VE,
        enun: 'La variable <b class="ejp-va">X = minutos de retraso del camión escolar</b> (datos ficticios) tiene la densidad triangular de la figura, que sube de 0 a 4 y baja de 4 a 8: $f(x) = \\frac{x}{16}$ si $0 \\le x \\le 4$ y $f(x) = \\frac{8 - x}{16}$ si $4 \\le x \\le 8$.',
        fig: dens(tri, -0.5, 8.5, 0.3, null, null, VE, [0, 2, 4, 6, 8], YT, 'Densidad triangular de 0 a 8 con pico en 4'),
        qs: [{ l: 'a) Altura del pico f(4)', a: 0.25, tol: 0.003 }, { l: 'b) P(X ≤ 2)', a: 0.125, tol: 0.003 }, { l: 'c) P(2 ≤ X ≤ 6)', a: 0.75, tol: 0.003 }, { l: 'd) P(X > 5)', a: 0.28125, tol: 0.003 }],
        pasos: [
          ['v', 'a) Altura y área total', ['f(4) = \\frac{4}{16} = ' + C(RO, '0.25'), '\\text{Área} = \\frac{' + C(AZ, '8') + ' \\cdot ' + C(NA, '0.25') + '}{2} = ' + C(VE, '1') + ' \\;\\checkmark']],
          ['c', 'b) Triángulo de 0 a 2', [dens(tri, -0.5, 8.5, 0.3, 0, 2, VE, [0, 2, 4, 6, 8], YT, 'Área de 0 a 2'), 'f(2) = \\frac{2}{16} = ' + C(NA, '0.125'), 'P(X \\le 2) = \\frac{' + C(AZ, '2') + ' \\cdot ' + C(NA, '0.125') + '}{2} = ' + C(RO, '0.125')]],
          ['f', 'c) Usa el complemento y la simetría', ['P(2 \\le X \\le 6) =', '1 - P(X < 2) - P(X > 6)']],
          ['c', 'Las dos colas son triángulos iguales', ['P(2 \\le X \\le 6) = 1 - 0.125 - 0.125', '= ' + C(RO, '0.75')]],
          ['c', 'd) Triángulo de 5 a 8', ['f(5) = \\frac{8 - 5}{16} = ' + C(NA, '\\tfrac{3}{16}'), 'P(X > 5) = \\frac{' + C(AZ, '3') + ' \\cdot ' + C(NA, '\\tfrac{3}{16}') + '}{2} = \\frac{9}{32} = ' + C(RO, '0.28125')]],
          ['v', 'Interpreta', '<div class="small">Los retrasos cercanos a 4 min son los más probables: el 75 % cae entre 2 y 6 minutos y solo el 12.5 % es menor de 2 minutos.</div>']],
        res: 'a) 0.25 · b) 0.125 · c) 0.75 · d) 9/32 ≈ 0.28' },
      { t: 'Encontrar la constante de una densidad', tema: 'Constante k', c: VI,
        enun: 'Una variable continua tiene $f(x) = kx$ para $0 \\le x \\le 5$ (y 0 fuera). Es la <b class="ejp-va">X = distancia al centro (cm)</b> de un punto al azar en un disco de 5 cm de radio: lejos del centro hay más área, por eso la densidad crece.',
        fig: dens(kx, -0.3, 5.4, 0.48, null, null, VI, [0, 1, 2, 3, 4, 5], YK, 'Densidad creciente de 0 a 5'),
        qs: [{ l: 'a) Valor de k', a: 0.08, tol: 0.0005 }, { l: 'b) P(X ≤ 2.5)', a: 0.25, tol: 0.003 }, { l: 'c) P(1 ≤ X ≤ 3)', a: 0.32, tol: 0.003 }, { l: 'd) P(X = 3)', a: 0, tol: 0.0001 }],
        pasos: [
          ['f', 'Condición: el área total es 1 (un triángulo)', '\\frac{' + C(AZ, '5') + ' \\cdot ' + C(NA, 'f(5)') + '}{2} = ' + C(VE, '1') + ' \\qquad ' + C(NA, 'f(5)') + ' = 5' + C(VI, 'k')],
          ['c', 'a) Despeja k', ['\\frac{5 \\cdot 5' + C(VI, 'k') + '}{2} = 1 \\;\\Rightarrow\\; \\frac{25' + C(VI, 'k') + '}{2} = 1', C(VI, 'k') + ' = \\frac{2}{25} = ' + C(RO, '0.08')]],
          ['c', 'b) Triángulo de 0 a 2.5', ['f(2.5) = 0.08(2.5) = ' + C(NA, '0.2'), 'P(X \\le 2.5) = \\frac{' + C(AZ, '2.5') + ' \\cdot ' + C(NA, '0.2') + '}{2} = ' + C(RO, '0.25')], 'Llegar a la mitad del radio solo acumula la cuarta parte de la probabilidad.'],
          ['f', 'c) Trapecio: base por el promedio de las alturas', 'P(a \\le X \\le b) = ' + C(AZ, '(b - a)') + '\\cdot\\frac{' + C(NA, 'f(a) + f(b)') + '}{2}'],
          ['c', 'Sustituye con f(1) = 0.08 y f(3) = 0.24', [dens(kx, -0.3, 5.4, 0.48, 1, 3, VI, [0, 1, 2, 3, 4, 5], YK, 'Área de 1 a 3'), 'P(1 \\le X \\le 3) = ' + C(AZ, '2') + '\\cdot\\frac{' + C(NA, '0.08 + 0.24') + '}{2}', '= ' + C(RO, '0.32')]],
          ['v', 'd) Un solo punto no tiene área', 'P(X = 3) = \\text{área de un segmento} = ' + C(RO, '0'), 'En una variable continua, P(X = a) = 0 para todo valor a.']],
        res: 'a) k = 0.08 · b) 0.25 · c) 0.32 · d) 0' },
      { t: 'Discreta o continua, y por qué ≤ y < dan lo mismo', tema: 'Conceptos', c: NA,
        enun: 'El <b class="ejp-va">X = peso (kg) de la mochila</b> de un alumno se modela como uniforme entre 2 y 8 kg (ficticio).<ol type="a" class="mb-1"><li>Calcula P(X &lt; 5) y P(3 &lt; X &lt; 7).</li><li>¿Cuánto vale P(X = 5)?</li><li>Clasifica: escribe <b>1</b> si es discreta y <b>2</b> si es continua la variable <b class="ejp-va">número de libros en la mochila</b>.</li></ol>',
        qs: [{ l: 'a) P(X < 5)', a: 0.5, tol: 0.003 }, { l: 'a) P(3 < X < 7)', a: 2 / 3, tol: 0.003 }, { l: 'b) P(X = 5)', a: 0, tol: 0.0001 }, { l: 'c) Número de libros: 1 o 2', a: 1, tol: 0 }],
        pasos: [
          ['c', 'Altura de la uniforme en [2, 8]', C(NA, 'k') + ' = \\frac{1}{8 - 2} = ' + C(NA, '\\tfrac{1}{6}')],
          ['c', 'a) Rectángulos', [dens(u28, 1, 9, 0.24, 3, 7, NA, [2, 3, 5, 7, 8], YU, 'Área de 3 a 7'), 'P(X < 5) = ' + C(AZ, '(5 - 2)') + ' \\cdot ' + C(NA, '\\tfrac{1}{6}') + ' = ' + C(RO, '0.5'), 'P(3 < X < 7) = ' + C(AZ, '4') + ' \\cdot ' + C(NA, '\\tfrac{1}{6}') + ' = ' + C(RO, '\\tfrac{2}{3}') + ' \\approx 0.67']],
          ['v', 'b) Un punto tiene ancho 0', ['P(X = 5) = ' + C(AZ, '0') + ' \\cdot \\tfrac{1}{6} = ' + C(RO, '0'), '\\Rightarrow\\; P(X < 5) = P(X \\le 5) = 0.5']],
          ['d', 'c) Discreta: se cuenta; continua: se mide', '<div class="small">El número de libros se <b>cuenta</b> (0, 1, 2, …): es <b style="color:' + RO + '">discreta (1)</b>. El peso se <b>mide</b> y puede tomar cualquier valor de un intervalo: es continua. En una discreta sí importa la diferencia entre &lt; y ≤.</div>']],
        res: 'a) 0.5 y 2/3 ≈ 0.67 · b) 0 · c) 1 (discreta)' }
    ]
  });
})();
