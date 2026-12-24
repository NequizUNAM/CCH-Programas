/* EST1-U2-T03 · Bloque 6: actividades y autoevaluación (datos ficticios de alumnos del CCH).
   Cifras verificadas con PHP (verificación 119), con la fórmula estándar y la algebraica:
   estudio-calificación n = 5: x̄ = 3, ȳ = 7.2, Sxy = 8, s_xy = 2, Sxx = 10, Syy = 6.8, r = 0.9701, m = 0.8, b = 4.8,
   ŷ(3.5) = 7.6, residuo de (2, 6) = −0.4; redes-sueño n = 6: Σxy = 138, r = −0.9922, m = −0.6143, b = 9.2333, ŷ(2.5) = 7.6976. */
(function () {
  'use strict';
  if (!window.EJP) return;
  /* colores de la página (x azul, y naranja, covarianza turquesa, r violeta, b verde); m en magenta para no confundirla con el rojo de los resultados */
  var C = EJP.c, CX = '#1c7ed6', CY = '#e8590c', CC = '#0c8599', CR = '#7048e8', CM = '#c2255c', CB = '#2f9e44', RO = '#e03131', CN = '#343a40';
  var X1 = [1, 2, 3, 4, 5], Y1 = [6, 6, 7, 8, 9], X2 = [1, 2, 3, 4, 5, 6], Y2 = [8.5, 8, 7.5, 7, 6, 5.5];
  var g = function (v) { return String(v).replace('-', '−'); };
  var datos = function (x, y, nx, ny) {
    return '<div class="table-responsive"><table class="ejp-tb"><tr><th>Alumno</th>' + x.map(function (v, i) { return '<th>' + (i + 1) + '</th>'; }).join('') + '</tr>'
      + '<tr><td style="color:' + CX + '">' + nx + '</td>' + x.map(function (v) { return '<td style="color:' + CX + '">' + v + '</td>'; }).join('') + '</tr>'
      + '<tr><td style="color:' + CY + '">' + ny + '</td>' + y.map(function (v) { return '<td style="color:' + CY + '">' + v + '</td>'; }).join('') + '</tr></table></div>';
  };
  /* diagrama de dispersión con la recta opcional */
  var disp = function (x, y, x0, x1, y0, y1, m, b, ex, ey) {
    var W = 320, H = 210, L = 38, B = 32, sx = function (v) { return L + (v - x0) / (x1 - x0) * (W - L - 12); }, sy = function (v) { return H - B - (v - y0) / (y1 - y0) * (H - B - 12); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Diagrama de dispersión">';
    for (var v = y0; v <= y1 + 1e-9; v++) s += '<line x1="' + L + '" x2="' + (W - 8) + '" y1="' + sy(v) + '" y2="' + sy(v) + '" stroke="#e2e8f0"/><text x="' + (L - 5) + '" y="' + (sy(v) + 4) + '" text-anchor="end" font-size="10" fill="' + CY + '">' + v + '</text>';
    for (v = x0; v <= x1 + 1e-9; v++) s += '<text x="' + sx(v) + '" y="' + (H - B + 15) + '" text-anchor="middle" font-size="10" fill="' + CX + '">' + v + '</text>';
    if (m != null) s += '<line class="est-draw" pathLength="1" x1="' + sx(x0) + '" y1="' + sy(b + m * x0) + '" x2="' + sx(x1) + '" y2="' + sy(b + m * x1) + '" stroke="' + CM + '" stroke-width="2.5"/>';
    x.forEach(function (xv, i) { s += '<circle class="est-drop" style="--d:' + (i * .1) + 's" cx="' + sx(xv) + '" cy="' + sy(y[i]) + '" r="5.5" fill="' + CR + '" stroke="#fff" stroke-width="1.5"/>'; });
    return s + '<line x1="' + L + '" x2="' + (W - 8) + '" y1="' + (H - B) + '" y2="' + (H - B) + '" stroke="#334155"/><line x1="' + L + '" x2="' + L + '" y1="8" y2="' + (H - B) + '" stroke="#334155"/>'
      + '<text x="' + ((W + L) / 2) + '" y="' + (H - 4) + '" text-anchor="middle" font-size="10" fill="' + CX + '">' + ex + '</text><text x="10" y="' + ((H - B) / 2) + '" transform="rotate(-90 10 ' + ((H - B) / 2) + ')" text-anchor="middle" font-size="10" fill="' + CY + '">' + ey + '</text></svg>';
  };
  /* tabla de desviaciones (x − x̄)(y − ȳ) con la fila Σ en rojo */
  var desv = (function () {
    var dx = X1.map(function (v) { return v - 3; }), dy = Y1.map(function (v) { return +(v - 7.2).toFixed(1); });
    var p = dx.map(function (v, i) { return +(v * dy[i]).toFixed(2); });
    return '<div class="table-responsive"><table class="ejp-tb"><tr><th>x</th><th>y</th><th>x − x̄</th><th>y − ȳ</th><th>(x − x̄)(y − ȳ)</th><th>(x − x̄)²</th><th>(y − ȳ)²</th></tr>'
      + X1.map(function (x, i) { return '<tr><td style="color:' + CX + '">' + x + '</td><td style="color:' + CY + '">' + Y1[i] + '</td><td style="color:' + CX + '">' + g(dx[i]) + '</td><td style="color:' + CY + '">' + g(dy[i]) + '</td><td style="color:' + (p[i] < 0 ? RO : CB) + '">' + g(p[i]) + '</td><td>' + dx[i] * dx[i] + '</td><td>' + +(dy[i] * dy[i]).toFixed(2) + '</td></tr>'; }).join('')
      + '<tr class="tot"><td>15</td><td>36</td><td>0</td><td>0</td><td>8</td><td>10</td><td>6.8</td></tr></table></div>';
  })();

  EJP.monta({
    sub: 'Datos ficticios de alumnos del CCH. Resuelve, comprueba y mira la solución paso a paso',
    intro: 'Colores de los cálculos: <b style="color:' + CX + '">x</b>, <b style="color:' + CY + '">y</b>, <b style="color:' + CC + '">covarianza</b>, <b style="color:' + CR + '">r de Pearson</b>, <b style="color:' + CM + '">pendiente m</b>, <b style="color:' + CB + '">ordenada b</b> y <b style="color:' + RO + '">resultado</b>. En la tabla, los productos positivos van en verde y los negativos en rojo.',
    ejercicios: [
      { t: 'Medias y covarianza muestral', tema: 'Covarianza', c: CC,
        enun: 'Cinco alumnos registraron las variables <b class="ejp-va">horas de estudio para el examen (x)</b> y <b class="ejp-va">calificación obtenida (y)</b> (datos ficticios):' + datos(X1, Y1, 'x (h)', 'y'),
        fig: disp(X1, Y1, 0, 6, 5, 10, null, null, 'Horas de estudio (x)', 'Calificación (y)'),
        qs: [{ l: 'a) Media x̄', a: 3, tol: 0.005 }, { l: 'b) Media ȳ', a: 7.2, tol: 0.005 }, { l: 'c) Σ(x − x̄)(y − ȳ)', a: 8, tol: 0.005 }, { l: 'd) Covarianza muestral s<sub>xy</sub>', a: 2, tol: 0.005 }],
        pasos: [
          ['c', 'a) y b) Medias', ['\\bar{x} = \\frac{1 + 2 + 3 + 4 + 5}{' + C(CN, '5') + '} = ' + C(CX, '3'), '\\bar{y} = \\frac{6 + 6 + 7 + 8 + 9}{' + C(CN, '5') + '} = ' + C(CY, '7.2')]],
          ['f', 'Fórmula estándar de la covarianza muestral', C(CC, 's_{xy}') + ' = \\frac{\\sum (' + C(CX, 'x_i - \\bar{x}') + ')(' + C(CY, 'y_i - \\bar{y}') + ')}{' + C(CN, 'n - 1') + '}'],
          ['c', 'c) Tabla de desviaciones', desv, 'Los cuadrados (x − x̄)² y (y − ȳ)² se usan en el ejercicio 2.'],
          ['c', 'd) Divide entre n − 1 = 4', C(CC, 's_{xy}') + ' = \\frac{8}{' + C(CN, '4') + '} = ' + C(RO, '2')],
          ['v', 'Comprobación con la fórmula de sumas', ['\\textstyle\\sum xy = 116, \\; \\sum x = 15, \\; \\sum y = 36', C(CC, 's_{xy}') + ' = \\frac{116 - \\frac{15 \\cdot 36}{5}}{4} = \\frac{116 - 108}{4} = 2 \\;\\checkmark']]],
        res: 'a) x̄ = 3 · b) ȳ = 7.2 · c) Σ = 8 · d) s<sub>xy</sub> = 2' },
      { t: 'Coeficiente de correlación de Pearson', tema: 'Pearson r', c: CR,
        enun: 'Con los datos del ejercicio 1 (<b class="ejp-va">horas de estudio</b> y <b class="ejp-va">calificación</b>), calcula el coeficiente de Pearson y describe la relación.',
        qs: [{ l: 'a) Σ(x − x̄)²', a: 10, tol: 0.005 }, { l: 'b) Σ(y − ȳ)²', a: 6.8, tol: 0.005 }, { l: 'c) r (dos decimales)', a: 0.9701, tol: 0.006 }],
        pasos: [
          ['f', 'Fórmula estándar de r', C(CR, 'r') + ' = \\frac{\\sum (' + C(CX, 'x - \\bar{x}') + ')(' + C(CY, 'y - \\bar{y}') + ')}{\\sqrt{\\sum (' + C(CX, 'x - \\bar{x}') + ')^2 \\sum (' + C(CY, 'y - \\bar{y}') + ')^2}}'],
          ['d', 'a) y b) De la tabla del ejercicio 1', ['\\sum (' + C(CX, 'x - \\bar{x}') + ')^2 = 4 + 1 + 0 + 1 + 4 = ' + C(RO, '10'), '\\sum (' + C(CY, 'y - \\bar{y}') + ')^2 = 1.44 + 1.44 + 0.04', '+ 0.64 + 3.24 = ' + C(RO, '6.8')]],
          ['c', 'c) Sustituye', [C(CR, 'r') + ' = \\frac{8}{\\sqrt{10 \\cdot 6.8}} = \\frac{8}{\\sqrt{68}}', '= \\frac{8}{8.2462} \\approx ' + C(RO, '0.97')]],
          ['v', 'Comprobación con la fórmula algebraica', [C(CR, 'r') + ' = \\frac{n\\sum xy - \\sum x \\sum y}{\\sqrt{A \\cdot B}}', 'A = n\\sum x^2 - (\\textstyle\\sum x)^2', '= 5(55) - 225 = 50', 'B = n\\sum y^2 - (\\textstyle\\sum y)^2', '= 5(266) - 1296 = 34', C(CR, 'r') + ' = \\frac{5(116) - 15(36)}{\\sqrt{50 \\cdot 34}}', '= \\frac{40}{41.2311} \\approx 0.97 \\;\\checkmark']],
          ['v', 'Interpreta', '<div class="small">r ≈ 0.97 está muy cerca de 1: la relación lineal es <b>positiva y muy fuerte</b>. En estos cinco alumnos, a más horas de estudio, mayor calificación. Con tan pocos datos y ficticios, no se generaliza ni se afirma causa.</div>']],
        res: 'a) 10 · b) 6.8 · c) r ≈ 0.97: correlación positiva muy fuerte' },
      { t: 'Recta de regresión, predicción y residuo', tema: 'Recta', c: CM,
        enun: 'Con los mismos datos (<b class="ejp-va">horas de estudio x</b>, <b class="ejp-va">calificación y</b>) obtén la recta de mínimos cuadrados $\\hat{y} = mx + b$.',
        fig: disp(X1, Y1, 0, 6, 5, 10, 0.8, 4.8, 'Horas de estudio (x)', 'Calificación (y)'),
        qs: [{ l: 'a) Pendiente m', a: 0.8, tol: 0.005 }, { l: 'b) Ordenada al origen b', a: 4.8, tol: 0.005 }, { l: 'c) Calificación estimada con 3.5 h', a: 7.6, tol: 0.005 }, { l: 'd) Residuo del alumno (2, 6)', a: -0.4, tol: 0.005 }],
        pasos: [
          ['f', 'Fórmulas de la recta', C(CM, 'm') + ' = \\frac{\\sum (' + C(CX, 'x - \\bar{x}') + ')(' + C(CY, 'y - \\bar{y}') + ')}{\\sum (' + C(CX, 'x - \\bar{x}') + ')^2} \\qquad ' + C(CB, 'b') + ' = ' + C(CY, '\\bar{y}') + ' - ' + C(CM, 'm') + C(CX, '\\bar{x}')],
          ['c', 'a) y b) Sustituye', [C(CM, 'm') + ' = \\frac{8}{10} = ' + C(RO, '0.8'), C(CB, 'b') + ' = ' + C(CY, '7.2') + ' - ' + C(CM, '0.8') + '(' + C(CX, '3') + ') = 7.2 - 2.4 = ' + C(RO, '4.8')]],
          ['c', 'c) Predicción para x = 3.5', '\\hat{y} = ' + C(CM, '0.8') + '(' + C(CX, '3.5') + ') + ' + C(CB, '4.8') + ' = 2.8 + 4.8 = ' + C(RO, '7.6')],
          ['f', 'd) Residuo: lo observado menos lo estimado', 'e = y - \\hat{y}'],
          ['c', 'Alumno con 2 h y calificación 6', ['\\hat{y} = 0.8(2) + 4.8 = 6.4', 'e = 6 - 6.4 = ' + C(RO, '-0.4')], 'Residuo negativo: el punto está 0.4 por debajo de la recta.'],
          ['v', 'Comprobación: la recta pasa por el centroide', '\\hat{y}(\\bar{x}) = 0.8(3) + 4.8 = 7.2 = \\bar{y} \\;\\checkmark']],
        res: 'a) m = 0.8 · b) b = 4.8 · c) ŷ = 7.6 · d) e = −0.4' },
      { t: 'Correlación negativa con la fórmula algebraica', tema: 'Sumas Σ', c: CX,
        enun: 'Seis alumnos anotaron las variables <b class="ejp-va">horas diarias en redes sociales (x)</b> y <b class="ejp-va">horas de sueño (y)</b> (datos ficticios):' + datos(X2, Y2, 'x (h)', 'y (h)') + 'Sumas: $\\sum x = 21$, $\\sum y = 42.5$, $\\sum x^2 = 91$, $\\sum y^2 = 307.75$.',
        fig: disp(X2, Y2, 0, 7, 5, 9, -0.6142857, 9.2333333, 'Horas en redes (x)', 'Horas de sueño (y)'),
        qs: [{ l: 'a) Σxy', a: 138, tol: 0.005 }, { l: 'b) r (dos decimales)', a: -0.9922, tol: 0.006 }, { l: 'c) Pendiente m (dos decimales)', a: -0.6143, tol: 0.006 }, { l: 'd) Horas de sueño estimadas con 2.5 h de redes', a: 7.6976, tol: 0.006 }],
        pasos: [
          ['c', 'a) Suma de productos', ['\\sum xy = 1(8.5) + 2(8) + 3(7.5)', '+ 4(7) + 5(6) + 6(5.5) = ' + C(RO, '138')]],
          ['f', 'Fórmula algebraica de r', [C(CR, 'r') + ' = \\frac{' + C(CN, 'n') + '\\sum xy - \\sum ' + C(CX, 'x') + ' \\sum ' + C(CY, 'y') + '}{\\sqrt{' + C(CX, 'A') + ' \\cdot ' + C(CY, 'B') + '}}', C(CX, 'A') + ' = ' + C(CN, 'n') + '\\sum ' + C(CX, 'x') + '^2 - (\\textstyle\\sum ' + C(CX, 'x') + ')^2', C(CY, 'B') + ' = ' + C(CN, 'n') + '\\sum ' + C(CY, 'y') + '^2 - (\\textstyle\\sum ' + C(CY, 'y') + ')^2']],
          ['c', 'Numerador, A y B', ['6(138) - ' + C(CX, '21') + '(' + C(CY, '42.5') + ')', '= 828 - 892.5 = ' + C(CC, '-64.5'), C(CX, 'A') + ' = 6(91) - ' + C(CX, '21') + '^2 = 546 - 441 = ' + C(CX, '105'), C(CY, 'B') + ' = 6(307.75) - ' + C(CY, '42.5') + '^2', '= 1846.5 - 1806.25 = ' + C(CY, '40.25')]],
          ['c', 'b) Sustituye', [C(CR, 'r') + ' = \\frac{' + C(CC, '-64.5') + '}{\\sqrt{' + C(CX, '105') + ' \\cdot ' + C(CY, '40.25') + '}}', '= \\frac{-64.5}{65.0096} \\approx ' + C(RO, '-0.99')]],
          ['c', 'c) y d) Pendiente, ordenada y predicción', [C(CM, 'm') + ' = \\frac{' + C(CC, '-64.5') + '}{' + C(CX, '105') + '} \\approx ' + C(RO, '-0.6143'), C(CB, 'b') + ' = \\frac{42.5}{6} - (-0.6143)\\frac{21}{6} \\approx 9.2333', '\\hat{y} = -0.6143(2.5) + 9.2333 \\approx ' + C(RO, '7.70')]],
          ['v', 'Interpreta', '<div class="small">r ≈ −0.99: relación lineal <b>negativa y muy fuerte</b>; en estos alumnos, cada hora más en redes se asocia con unos 0.61 h (≈ 37 min) menos de sueño. El signo de r y el de m siempre coinciden.</div>']],
        res: 'a) Σxy = 138 · b) r ≈ −0.99 · c) m ≈ −0.61 · d) ŷ ≈ 7.70 h' }
    ]
  });
})();
