/* EST2-U1-T04 · Bloque 6: repaso y práctica de la distribución normal (contextos ficticios). G93.
   Repasa lo de 1.3 (la probabilidad es un área, el área total es 1, P(X = a) = 0, ≤ y < dan lo mismo)
   ya con la campana, con la Regla empírica (68 – 95 – 99.7) y la simetría. Cifras verificadas con Python:
   N(170, 8): P(X ≤ 170) = 0.5, P(X = 175) = 0, P(162 ≤ X ≤ 178) ≈ 0.68, P(X > 178) ≈ 0.16;
   N(40, 5): P(30 ≤ X ≤ 50) ≈ 0.95, P(X < 30) ≈ 0.025, P(X > 45) ≈ 0.16, P(35 ≤ X ≤ 50) ≈ 0.815;
   N(60, 10): P(50 < X < 70) = P(50 ≤ X ≤ 70) ≈ 0.68, P(X ≥ 80) ≈ 0.025, P(40 < X < 60) ≈ 0.475;
   N(50, 10), 400 alumnos: 68 %, 10 alumnos, 190 alumnos, P(X > 30) ≈ 0.975. */
(function () {
  'use strict';
  if (!window.EJP) return;
  var C = EJP.c, AZ = '#1c7ed6', NA = '#e8590c', VE = '#2f9e44', VI = '#7048e8', RO = '#e03131';
  /* campana N(m, s) de m − 3.5s a m + 3.5s con el área [a, b] sombreada (si se da); marcas en m ± k·s */
  var campana = function (m, s, a, b, col, lab) {
    var W = 340, H = 180, L = 14, B = 30, x0 = m - 3.5 * s, x1 = m + 3.5 * s, ym = 1.08 / (s * Math.sqrt(2 * Math.PI));
    var f = function (x) { return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); };
    var sx = function (v) { return L + (v - x0) / (x1 - x0) * (W - 2 * L); }, sy = function (v) { return H - B - v / ym * (H - B - 12); };
    var out = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (lab || 'Curva normal') + '">', N = 140, i, x, pts = [];
    if (a != null) {
      var aa = Math.max(a, x0), bb = Math.min(b, x1), d = 'M' + sx(aa) + ' ' + sy(0);
      for (i = 0; i <= N; i++) { x = aa + (bb - aa) * i / N; d += ' L' + sx(x) + ' ' + sy(f(x)); }
      out += '<path class="est-slice" d="' + d + ' L' + sx(bb) + ' ' + sy(0) + 'Z" fill="' + col + '" fill-opacity=".35" stroke="' + col + '" stroke-width="1"/>';
    }
    for (i = 0; i <= N; i++) { x = x0 + (x1 - x0) * i / N; pts.push(sx(x) + ',' + sy(f(x))); }
    out += '<line x1="' + sx(m) + '" x2="' + sx(m) + '" y1="' + sy(f(m)) + '" y2="' + sy(0) + '" stroke="#94a3b8" stroke-dasharray="4 3"/>';
    out += '<polyline class="est-draw" pathLength="1" fill="none" stroke="#0f172a" stroke-width="2.5" points="' + pts.join(' ') + '"/>';
    for (i = -3; i <= 3; i++) { x = m + i * s; out += '<line x1="' + sx(x) + '" x2="' + sx(x) + '" y1="' + sy(0) + '" y2="' + (sy(0) + 5) + '" stroke="#334155"/><text x="' + sx(x) + '" y="' + (H - B + 17) + '" text-anchor="middle" font-size="10.5" font-weight="' + (i ? 600 : 800) + '" fill="' + (i ? '#334155' : AZ) + '">' + String(+x.toFixed(2)).replace('-', '−') + '</text>'; }
    return out + '<line x1="' + L + '" x2="' + (W - L) + '" y1="' + sy(0) + '" y2="' + sy(0) + '" stroke="#334155" stroke-width="1.5"/></svg>';
  };
  var RE = '\\text{Regla empírica: } \\mu \\pm \\sigma \\to ' + C(VE, '0.68') + ',\\;\\; \\mu \\pm 2\\sigma \\to ' + C(VE, '0.95') + ',\\;\\; \\mu \\pm 3\\sigma \\to ' + C(VE, '0.997');

  EJP.monta({
    titulo: 'Repaso y práctica',
    sub: 'Contextos ficticios. Repasa que la probabilidad es un área (1.3), ahora con la campana y la Regla empírica',
    intro: 'Colores de los cálculos: <b style="color:' + AZ + '">media μ</b>, <b style="color:' + NA + '">desviación estándar σ</b>, <b style="color:' + VE + '">área de la Regla empírica o área total = 1</b>, <b style="color:' + VI + '">simetría o complemento</b> y <b style="color:' + RO + '">resultado</b>. Los resultados con la Regla empírica son aproximados (≈).',
    ejercicios: [
      { t: 'Repaso: el área total es 1 y la campana es simétrica', tema: 'Área y simetría', c: AZ,
        enun: 'La <b class="ejp-va">X = estatura (cm)</b> de los alumnos de un plantel sigue una normal con $\\mu = 170$ y $\\sigma = 8$ (datos ficticios).',
        fig: campana(170, 8, null, null, AZ, 'Normal de media 170 y desviación 8'),
        qs: [{ l: 'a) P(X ≤ 170)', a: 0.5, tol: 0.003 }, { l: 'b) P(X = 175)', a: 0, tol: 0.0001 }, { l: 'c) P(162 ≤ X ≤ 178)', a: 0.68, tol: 0.005 }, { l: 'd) P(X > 178)', a: 0.16, tol: 0.005 }],
        pasos: [
          ['f', 'a) La media parte el área en dos mitades iguales', ['\\text{Área total} = ' + C(VE, '1') + ' \\;\\Rightarrow\\; P(X \\le ' + C(AZ, '170') + ') = \\frac{1}{2} = ' + C(RO, '0.5')], 'Como en 1.3: la probabilidad es el área bajo la curva; a cada lado del eje de simetría queda la mitad.'],
          ['v', 'b) Un solo valor no tiene área', 'P(X = 175) = ' + C(RO, '0'), 'En una variable continua solo los intervalos tienen probabilidad.'],
          ['d', 'c) ¿Cuántas σ se aleja cada extremo?', ['162 = ' + C(AZ, '170') + ' - ' + C(NA, '8') + ' \\qquad 178 = ' + C(AZ, '170') + ' + ' + C(NA, '8'), '\\Rightarrow\\; \\mu \\pm \\sigma', RE]],
          ['c', 'Regla empírica para μ ± σ', [campana(170, 8, 162, 178, VE, 'Área de 162 a 178'), 'P(162 \\le X \\le 178) \\approx ' + C(RO, '0.68')]],
          ['c', 'd) Complemento y simetría', ['P(X > 178) = \\frac{' + C(VE, '1') + ' - ' + C(VE, '0.68') + '}{' + C(VI, '2') + '}', '= \\frac{0.32}{2} \\approx ' + C(RO, '0.16')], 'Lo que queda fuera de μ ± σ se reparte igual en las dos colas.']],
        res: 'a) 0.5 · b) 0 · c) ≈ 0.68 · d) ≈ 0.16' },
      { t: 'Tiempo de traslado: colas y complementos', tema: 'Complemento', c: VE,
        enun: 'La <b class="ejp-va">X = minutos de traslado</b> de casa al plantel se modela como normal con $\\mu = 40$ y $\\sigma = 5$ (ficticio).',
        fig: campana(40, 5, null, null, VE, 'Normal de media 40 y desviación 5'),
        qs: [{ l: 'a) P(30 ≤ X ≤ 50)', a: 0.95, tol: 0.005 }, { l: 'b) P(X < 30)', a: 0.025, tol: 0.003 }, { l: 'c) P(X > 45)', a: 0.16, tol: 0.005 }, { l: 'd) P(35 ≤ X ≤ 50)', a: 0.815, tol: 0.005 }],
        pasos: [
          ['d', 'a) 30 y 50 están a 2σ de la media', ['30 = ' + C(AZ, '40') + ' - 2(' + C(NA, '5') + ') \\qquad 50 = ' + C(AZ, '40') + ' + 2(' + C(NA, '5') + ')', 'P(30 \\le X \\le 50) \\approx ' + C(RO, '0.95')]],
          ['c', 'b) La cola izquierda es la mitad de lo que sobra', 'P(X < 30) = \\frac{' + C(VE, '1') + ' - ' + C(VE, '0.95') + '}{' + C(VI, '2') + '} = \\frac{0.05}{2} \\approx ' + C(RO, '0.025')],
          ['c', 'c) 45 = μ + σ', 'P(X > 45) = \\frac{' + C(VE, '1') + ' - ' + C(VE, '0.68') + '}{' + C(VI, '2') + '} \\approx ' + C(RO, '0.16')],
          ['f', 'd) Intervalo no simétrico: súmalo por mitades', 'P(35 \\le X \\le 50) = P(35 \\le X \\le 40) + P(40 \\le X \\le 50)'],
          ['c', 'Cada mitad es la mitad de su área de la Regla empírica', [campana(40, 5, 35, 50, VE, 'Área de 35 a 50'), '= \\frac{' + C(VE, '0.68') + '}{' + C(VI, '2') + '} + \\frac{' + C(VE, '0.95') + '}{' + C(VI, '2') + '}', '= 0.34 + 0.475 \\approx ' + C(RO, '0.815')]]],
        res: 'a) ≈ 0.95 · b) ≈ 0.025 · c) ≈ 0.16 · d) ≈ 0.815' },
      { t: 'Repaso: ≤ y < dan lo mismo en una continua', tema: 'Intervalos', c: NA,
        enun: 'La <b class="ejp-va">X = puntaje</b> en un examen diagnóstico se modela como normal con $\\mu = 60$ y $\\sigma = 10$ (ficticio).',
        fig: campana(60, 10, null, null, NA, 'Normal de media 60 y desviación 10'),
        qs: [{ l: 'a) P(50 < X < 70)', a: 0.68, tol: 0.005 }, { l: 'b) P(50 ≤ X ≤ 70)', a: 0.68, tol: 0.005 }, { l: 'c) P(X ≥ 80)', a: 0.025, tol: 0.003 }, { l: 'd) P(40 < X < 60)', a: 0.475, tol: 0.005 }],
        pasos: [
          ['c', 'a) 50 y 70 son μ ± σ', 'P(50 < X < 70) \\approx ' + C(RO, '0.68')],
          ['v', 'b) Los extremos no suman área', ['P(X = 50) = P(X = 70) = 0', '\\Rightarrow\\; P(50 \\le X \\le 70) = P(50 < X < 70) \\approx ' + C(RO, '0.68')], 'Igual que en 1.3: en una variable continua da lo mismo incluir o no los extremos.'],
          ['c', 'c) 80 = μ + 2σ: cola derecha', 'P(X \\ge 80) = \\frac{' + C(VE, '1') + ' - ' + C(VE, '0.95') + '}{' + C(VI, '2') + '} \\approx ' + C(RO, '0.025')],
          ['c', 'd) De μ − 2σ a μ: la mitad de 0.95', [campana(60, 10, 40, 60, NA, 'Área de 40 a 60'), 'P(40 < X < 60) = \\frac{' + C(VE, '0.95') + '}{' + C(VI, '2') + '} \\approx ' + C(RO, '0.475')]]],
        res: 'a) ≈ 0.68 · b) ≈ 0.68 · c) ≈ 0.025 · d) ≈ 0.475' },
      { t: 'De la probabilidad al número de alumnos', tema: 'Aplicación', c: VI,
        enun: 'En un grupo de <b>400 alumnos</b>, la <b class="ejp-va">X = gasto diario en pesos</b> sigue una normal con $\\mu = 50$ y $\\sigma = 10$ (ficticio).',
        fig: campana(50, 10, null, null, VI, 'Normal de media 50 y desviación 10'),
        qs: [{ l: 'a) Porcentaje que gasta entre 40 y 60 pesos', a: 68, tol: 0.5 }, { l: 'b) Alumnos que gastan más de 70 pesos', a: 10, tol: 0.5 }, { l: 'c) Alumnos que gastan entre 30 y 50 pesos', a: 190, tol: 0.5 }, { l: 'd) P(X > 30)', a: 0.975, tol: 0.003 }],
        pasos: [
          ['c', 'a) 40 y 60 son μ ± σ', 'P(40 \\le X \\le 60) \\approx ' + C(VE, '0.68') + ' \\;\\Rightarrow\\; ' + C(RO, '68\\,\\%')],
          ['c', 'b) 70 = μ + 2σ: probabilidad por número de alumnos', ['P(X > 70) = \\frac{' + C(VE, '1') + ' - ' + C(VE, '0.95') + '}{' + C(VI, '2') + '} = 0.025', '400 \\cdot 0.025 = ' + C(RO, '10') + '\\text{ alumnos}']],
          ['c', 'c) De μ − 2σ a μ', [campana(50, 10, 30, 50, VI, 'Área de 30 a 50'), 'P(30 \\le X \\le 50) = \\frac{' + C(VE, '0.95') + '}{' + C(VI, '2') + '} = 0.475', '400 \\cdot 0.475 = ' + C(RO, '190') + '\\text{ alumnos}']],
          ['c', 'd) Complemento de la cola izquierda', 'P(X > 30) = ' + C(VE, '1') + ' - 0.025 \\approx ' + C(RO, '0.975')],
          ['v', 'Interpreta', '<div class="small">Casi todo el grupo gasta más de 30 pesos; solo unos 10 alumnos gastan más de 70.</div>']],
        res: 'a) ≈ 68 % · b) ≈ 10 alumnos · c) ≈ 190 alumnos · d) ≈ 0.975' }
    ]
  });
})();
