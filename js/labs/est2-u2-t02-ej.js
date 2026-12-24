/* EST2-U2-T02 · Bloque 6: actividades y autoevaluación (parámetros ficticios de alumnos del CCH).
   Verificado con PHP (Φ por la serie de erf; z redondeada a 2 decimales como en la tabla Z) (verificación 119):
   sueño μ = 7, σ = 1.2, n = 36: σx̄ = 0.2, P(x̄ < 6.7) = Φ(−1.50) = 0.0668, P(6.8 < x̄ < 7.3) = 0.9332 − 0.1587 = 0.7745;
   n = 144: σx̄ = 0.1, P(x̄ < 6.8) = Φ(−2.00) = 0.0228 (con n = 36: 0.1587); p = 0.3, n = 200: σp̂ = 0.0324, z = 1.54,
   P(p̂ > 0.35) = 0.0618, P(0.25 < p̂ < 0.35) = 0.8764; cafetería μ = 8, σ = 6, n = 49: σx̄ = 0.8571, z = 2.33, P = 0.0099. */
(function () {
  'use strict';
  if (!window.EJP) return;
  var C = EJP.c, AZ = '#1c7ed6', NA = '#e8590c', VE = '#2f9e44', VI = '#7048e8', RO = '#e03131', MA = '#c2255c';
  /* curva normal estándar con el área entre za y zb sombreada (null = sin límite) */
  var campana = function (za, zb, col, lab) {
    var W = 330, H = 160, L = 14, sx = function (z) { return L + (z + 3.6) / 7.2 * (W - 2 * L); }, sy = function (v) { return H - 26 - v / 0.42 * (H - 40); };
    var f = function (z) { return Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI); }, a = za == null ? -3.6 : za, b = zb == null ? 3.6 : zb, N = 90, i, z, d = 'M' + sx(a) + ' ' + sy(0), pts = [];
    for (i = 0; i <= N; i++) { z = a + (b - a) * i / N; d += ' L' + sx(z) + ' ' + sy(f(z)); }
    for (i = 0; i <= 140; i++) { z = -3.6 + 7.2 * i / 140; pts.push(sx(z) + ',' + sy(f(z))); }
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (lab || 'Área bajo la curva normal estándar') + '"><path class="est-slice" d="' + d + ' L' + sx(b) + ' ' + sy(0) + 'Z" fill="' + col + '" fill-opacity=".4"/>'
      + '<polyline class="est-draw" pathLength="1" fill="none" stroke="#0f172a" stroke-width="2.2" points="' + pts.join(' ') + '"/><line x1="' + L + '" x2="' + (W - L) + '" y1="' + sy(0) + '" y2="' + sy(0) + '" stroke="#334155"/>';
    [-3, -2, -1, 0, 1, 2, 3].forEach(function (v) { s += '<line x1="' + sx(v) + '" x2="' + sx(v) + '" y1="' + sy(0) + '" y2="' + (sy(0) + 4) + '" stroke="#334155"/><text x="' + sx(v) + '" y="' + (sy(0) + 16) + '" text-anchor="middle" font-size="10" fill="#64748b">' + String(v).replace('-', '−') + '</text>'; });
    [za, zb].forEach(function (v) { if (v != null) s += '<line x1="' + sx(v) + '" x2="' + sx(v) + '" y1="' + sy(0) + '" y2="' + sy(f(v)) + '" stroke="' + col + '" stroke-width="2"/><text x="' + sx(v) + '" y="' + (sy(f(v)) - 5) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + col + '">' + v.toFixed(2).replace('-', '−') + '</text>'; });
    return s + '<text x="' + (W - L) + '" y="' + (H - 2) + '" text-anchor="end" font-size="10" fill="#64748b">z</text></svg>';
  };

  EJP.monta({
    sub: 'Parámetros ficticios de alumnos del CCH. Usa la tabla Z con z redondeada a dos decimales',
    intro: 'Colores de los cálculos: <b style="color:' + AZ + '">media μ o proporción p</b>, <b style="color:' + NA + '">desviación σ</b>, <b style="color:' + VI + '">tamaño de muestra n</b>, <b style="color:' + MA + '">error estándar</b>, <b style="color:' + VE + '">valor z</b> y <b style="color:' + RO + '">resultado</b>. Los valores Φ(z) son las áreas acumuladas de la tabla Z (botón «Tabla Z» de la página).',
    ejercicios: [
      { t: 'Distribución muestral de la media: horas de sueño', tema: 'Media x̄', c: AZ,
        enun: 'En un plantel, la variable <b class="ejp-va">horas que duerme un alumno entre semana</b> tiene media $\\mu = 7$ h y desviación $\\sigma = 1.2$ h (valores ficticios). Se toma una muestra aleatoria de $n = 36$ alumnos y se calcula la V.A. <b class="ejp-va">x̄ = media muestral de horas de sueño</b>.',
        qs: [{ l: 'a) E(x̄)', a: 7, tol: 0.005 }, { l: 'b) Error estándar σ<sub>x̄</sub>', a: 0.2, tol: 0.003 }, { l: 'c) P(x̄ < 6.7)', a: 0.0668, tol: 0.0006 }, { l: 'd) P(6.8 < x̄ < 7.3)', a: 0.7745, tol: 0.0006 }],
        pasos: [
          ['f', 'Teorema del Límite Central (n ≥ 30)', '\\bar{x} \\sim N\\!\\left(' + C(AZ, '\\mu') + ',\\; ' + C(MA, '\\sigma_{\\bar{x}}') + ' = \\frac{' + C(NA, '\\sigma') + '}{\\sqrt{' + C(VI, 'n') + '}}\\right)'],
          ['c', 'a) y b) Parámetros de x̄', ['E(\\bar{x}) = ' + C(AZ, '\\mu') + ' = ' + C(RO, '7'), C(MA, '\\sigma_{\\bar{x}}') + ' = \\frac{' + C(NA, '1.2') + '}{\\sqrt{' + C(VI, '36') + '}} = \\frac{1.2}{6} = ' + C(RO, '0.2')]],
          ['f', 'Estandariza la media muestral', C(VE, 'z') + ' = \\frac{\\bar{x} - ' + C(AZ, '\\mu') + '}{' + C(MA, '\\sigma_{\\bar{x}}') + '}'],
          ['c', 'c) P(x̄ < 6.7)', [campana(null, -1.5, VE), C(VE, 'z') + ' = \\frac{6.7 - ' + C(AZ, '7') + '}{' + C(MA, '0.2') + '} = ' + C(VE, '-1.50'), 'P(\\bar{x} < 6.7) = \\Phi(-1.50) = ' + C(RO, '0.0668')]],
          ['c', 'd) Entre 6.8 y 7.3', [campana(-1, 1.5, VE), C(VE, 'z_1') + ' = \\frac{6.8 - 7}{0.2} = -1.00', C(VE, 'z_2') + ' = \\frac{7.3 - 7}{0.2} = 1.50', '\\Phi(1.50) - \\Phi(-1.00) = 0.9332 - 0.1587', '= ' + C(RO, '0.7745')]],
          ['v', 'Interpreta', '<div class="small">Es poco probable (6.68 %) que una muestra de 36 alumnos promedie menos de 6.7 h si la media del plantel fuera 7 h. Si ocurriera, sería evidencia de que la media real es menor.</div>']],
        res: 'a) 7 h · b) 0.2 h · c) 0.0668 · d) 0.7745' },
      { t: 'Efecto del tamaño de la muestra', tema: 'Error estándar', c: MA,
        enun: 'Con la misma población del ejercicio 1 ($\\mu = 7$ h, $\\sigma = 1.2$ h), compara la V.A. <b class="ejp-va">x̄</b> con muestras de $n = 36$ y de $n = 144$ alumnos.',
        qs: [{ l: 'a) σ<sub>x̄</sub> con n = 144', a: 0.1, tol: 0.003 }, { l: 'b) P(x̄ < 6.8) con n = 36', a: 0.1587, tol: 0.0006 }, { l: 'c) P(x̄ < 6.8) con n = 144', a: 0.0228, tol: 0.0006 }, { l: 'd) ¿Cuántas veces se hace más chico σ<sub>x̄</sub> al cuadruplicar n?', a: 2, tol: 0.005 }],
        pasos: [
          ['c', 'a) Error estándar con n = 144', C(MA, '\\sigma_{\\bar{x}}') + ' = \\frac{' + C(NA, '1.2') + '}{\\sqrt{' + C(VI, '144') + '}} = \\frac{1.2}{12} = ' + C(RO, '0.1')],
          ['c', 'b) n = 36 (σx̄ = 0.2)', [C(VE, 'z') + ' = \\frac{6.8 - 7}{0.2} = ' + C(VE, '-1.00'), 'P = \\Phi(-1.00) = ' + C(RO, '0.1587')]],
          ['c', 'c) n = 144 (σx̄ = 0.1)', [campana(null, -2, MA), C(VE, 'z') + ' = \\frac{6.8 - 7}{0.1} = ' + C(VE, '-2.00'), 'P = \\Phi(-2.00) = ' + C(RO, '0.0228')]],
          ['f', 'd) La raíz de n en el denominador', '\\frac{\\sigma/\\sqrt{36}}{\\sigma/\\sqrt{144}} = \\frac{\\sqrt{144}}{\\sqrt{36}} = \\frac{12}{6} = ' + C(RO, '2')],
          ['v', 'Interpreta', '<div class="small">Con 4 veces más alumnos, el error estándar se reduce a la mitad: las medias muestrales se agrupan más cerca de μ y un promedio de 6.8 h pasa de ser común (15.87 %) a raro (2.28 %).</div>']],
        res: 'a) 0.1 · b) 0.1587 · c) 0.0228 · d) 2 veces' },
      { t: 'Distribución muestral de la proporción', tema: 'Proporción p̂', c: VE,
        enun: 'Supón que el 30 % de los alumnos de un plantel lleva su comida de casa ($p = 0.3$, ficticio). Se encuesta a $n = 200$ alumnos al azar y se calcula la V.A. <b class="ejp-va">p̂ = proporción muestral que lleva comida</b>.',
        qs: [{ l: 'a) Error estándar σ<sub>p̂</sub> (4 decimales)', a: 0.0324, tol: 0.0002 }, { l: 'b) z para p̂ = 0.35 (2 decimales)', a: 1.54, tol: 0.005 }, { l: 'c) P(p̂ > 0.35)', a: 0.0618, tol: 0.0006 }, { l: 'd) P(0.25 < p̂ < 0.35)', a: 0.8764, tol: 0.0006 }],
        pasos: [
          ['v', 'Condición para usar la normal', [C(VI, 'n') + C(AZ, 'p') + ' = 200(0.3) = 60 \\ge 5', C(VI, 'n') + 'q = 200(0.7) = 140 \\ge 5 \\;\\checkmark']],
          ['f', 'Distribución de p̂', '\\hat{p} \\sim N\\!\\left(' + C(AZ, 'p') + ',\\; ' + C(MA, '\\sigma_{\\hat{p}}') + ' = \\sqrt{\\frac{' + C(AZ, 'p') + 'q}{' + C(VI, 'n') + '}}\\right)'],
          ['c', 'a) Error estándar', C(MA, '\\sigma_{\\hat{p}}') + ' = \\sqrt{\\frac{' + C(AZ, '0.3') + '(0.7)}{' + C(VI, '200') + '}} = \\sqrt{0.00105} \\approx ' + C(RO, '0.0324')],
          ['c', 'b) y c) Valor z y cola derecha', [campana(1.54, null, VE), C(VE, 'z') + ' = \\frac{0.35 - ' + C(AZ, '0.3') + '}{' + C(MA, '0.0324') + '} = 1.543 \\approx ' + C(RO, '1.54'), 'P(\\hat{p} > 0.35) = 1 - \\Phi(1.54)', '= 1 - 0.9382 = ' + C(RO, '0.0618')]],
          ['c', 'd) Intervalo simétrico alrededor de p', [C(VE, 'z') + ' = \\pm 1.54', '\\Phi(1.54) - \\Phi(-1.54) = 0.9382 - 0.0618', '= ' + C(RO, '0.8764')]],
          ['v', 'Interpreta', '<div class="small">En el 87.64 % de las encuestas de 200 alumnos, la proporción muestral caerá a menos de 5 puntos del 30 % real. Obtener más del 35 % pasaría solo en 6.18 % de las muestras.</div>']],
        res: 'a) 0.0324 · b) z = 1.54 · c) 0.0618 · d) 0.8764' },
      { t: 'Teorema del Límite Central con población asimétrica', tema: 'TLC', c: NA,
        enun: 'La variable <b class="ejp-va">minutos de espera en la fila de la cafetería</b> no es normal: la mayoría espera poco y algunos mucho (sesgo a la derecha), con $\\mu = 8$ min y $\\sigma = 6$ min (ficticio). Se registra a $n = 49$ alumnos al azar; la V.A. es <b class="ejp-va">x̄ = espera promedio de la muestra</b>.',
        qs: [{ l: 'a) σ<sub>x̄</sub> (4 decimales)', a: 0.8571, tol: 0.0002 }, { l: 'b) z para x̄ = 10 (2 decimales)', a: 2.33, tol: 0.005 }, { l: 'c) P(x̄ > 10)', a: 0.0099, tol: 0.0006 }],
        pasos: [
          ['d', '¿Se puede usar la normal si la población no lo es?', '<div class="small">Sí: por el <b>Teorema del Límite Central</b>, con $n \\ge 30$ la distribución de $\\bar{x}$ es aproximadamente normal aunque la población sea asimétrica. Aquí $n = 49$.</div>'],
          ['c', 'a) Error estándar', C(MA, '\\sigma_{\\bar{x}}') + ' = \\frac{' + C(NA, '6') + '}{\\sqrt{' + C(VI, '49') + '}} = \\frac{6}{7} \\approx ' + C(RO, '0.8571')],
          ['c', 'b) Estandariza', C(VE, 'z') + ' = \\frac{10 - ' + C(AZ, '8') + '}{' + C(MA, '0.8571') + '} = 2.333 \\approx ' + C(RO, '2.33')],
          ['c', 'c) Cola derecha', [campana(2.33, null, NA), 'P(\\bar{x} > 10) = 1 - \\Phi(2.33)', '= 1 - 0.9901 = ' + C(RO, '0.0099')]],
          ['v', 'Interpreta', '<div class="small">Un alumno solo puede esperar más de 10 min con facilidad, pero que el <b>promedio</b> de 49 alumnos pase de 10 min es muy raro (≈ 1 %). Si ocurriera, la cafetería estaría más lenta que de costumbre.</div>']],
        res: 'a) 0.8571 · b) z = 2.33 · c) 0.0099 (≈ 1 %)' }
    ]
  });
})();
