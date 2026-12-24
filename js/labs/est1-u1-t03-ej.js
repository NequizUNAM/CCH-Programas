/* EST1-U1-T03 · Bloque 6: actividades y autoevaluación (datos ficticios de alumnos del CCH).
   Cifras verificadas con PHP (verificación 119): ángulos 126°, 108°, 72°, 36°, 18° (suma 360°);
   gráfica de puntos n = 20, moda 1 (8 puntos), rango 6, 40 % con 2 o más; tabla de traslado n = 40,
   fronteras 29.5–39.5, x₃ = 34.5, Fa₄ = 32, Fr(49.5) = 0.8, menos de 45 min ≈ 27.95, mediana ≈ 37. */
(function () {
  'use strict';
  if (!window.EJP) return;
  var C = EJP.c, AZ = '#1c7ed6', NA = '#e8590c', VE = '#2f9e44', VI = '#7048e8', RO = '#e03131';
  var L = [10, 20, 30, 40, 50, 60], F = [4, 7, 12, 9, 5, 3];
  var tabla = function (extra) {
    return '<div class="table-responsive"><table class="ejp-tb"><tr><th>Minutos</th>' + L.map(function (l) { return '<th>' + l + '–' + (l + 9) + '</th>'; }).join('') + '</tr>'
      + '<tr><td>f<sub>i</sub></td>' + F.map(function (f) { return '<td style="color:' + AZ + '">' + f + '</td>'; }).join('') + '</tr>' + (extra || '') + '</table></div>';
  };
  /* gráfica de puntos: número de hermanos */
  var H = { 0: 4, 1: 8, 2: 5, 3: 1, 4: 1, 6: 1 };
  var puntos = (function () {
    var s = '<svg viewBox="0 0 360 170" role="img" aria-label="Gráfica de puntos del número de hermanos de 20 alumnos">';
    for (var v = 0; v <= 6; v++) {
      var x = 30 + v * 50; s += '<text x="' + x + '" y="160" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">' + v + '</text><line x1="' + x + '" x2="' + x + '" y1="140" y2="145" stroke="#334155"/>';
      for (var k = 0; k < (H[v] || 0); k++) s += '<circle class="est-drop" style="--d:' + ((v * 8 + k) * .03) + 's" cx="' + x + '" cy="' + (131 - k * 15) + '" r="6.5" fill="' + AZ + '"/>';
    }
    return s + '<line x1="10" x2="350" y1="140" y2="140" stroke="#334155" stroke-width="1.5"/></svg>';
  })();
  /* ojiva con las fronteras: puntos (Ls + 0.5, Fa) desde (9.5, 0) */
  var ojiva = (function () {
    var x = function (v) { return 40 + (v - 9.5) * 4.6; }, y = function (v) { return 180 - v * 4; }, s = '<svg viewBox="0 0 330 215" role="img" aria-label="Ojiva de los minutos de traslado">', fa = 0, pts = [[9.5, 0]];
    F.forEach(function (f, i) { fa += f; pts.push([L[i] + 9.5, fa]); });
    [0, 10, 20, 30, 40].forEach(function (v) { s += '<line x1="40" x2="320" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e2e8f0"/><text x="34" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#64748b">' + v + '</text>'; });
    pts.forEach(function (p) { s += '<text x="' + x(p[0]) + '" y="196" text-anchor="middle" font-size="9.5" fill="#334155">' + p[0] + '</text>'; });
    s += '<polyline class="est-draw" pathLength="1" fill="none" stroke="' + VE + '" stroke-width="2.5" points="' + pts.map(function (p) { return x(p[0]) + ',' + y(p[1]); }).join(' ') + '"/>';
    pts.forEach(function (p) { s += '<circle cx="' + x(p[0]) + '" cy="' + y(p[1]) + '" r="4" fill="' + VE + '"/>'; });
    return s + '<line x1="40" x2="320" y1="180" y2="180" stroke="#334155"/><text x="180" y="211" text-anchor="middle" font-size="10" fill="#64748b">Fronteras de clase (minutos)</text><text x="10" y="100" transform="rotate(-90 10 100)" text-anchor="middle" font-size="10" fill="#64748b">Fa</text></svg>';
  })();

  EJP.monta({
    sub: 'Datos ficticios de alumnos del CCH. Resuelve, comprueba y mira la solución paso a paso',
    intro: 'Colores de los cálculos: <b style="color:' + AZ + '">frecuencia f</b>, <b style="color:' + NA + '">total n</b>, <b style="color:' + VE + '">frecuencia relativa o acumulada</b>, <b style="color:' + VI + '">ángulo o frontera</b> y <b style="color:' + RO + '">resultado</b>.',
    ejercicios: [
      { t: 'Gráfica circular del transporte al plantel', tema: 'Circular', c: VI,
        enun: 'Se preguntó a 40 alumnos del CCH Oriente cómo llegan al plantel (datos ficticios). La variable <b class="ejp-va">medio de transporte</b> es cualitativa nominal.'
          + '<div class="table-responsive"><table class="ejp-tb"><tr><th>Medio</th><th>Metro</th><th>Camión</th><th>Combi</th><th>A pie</th><th>Bicicleta</th></tr><tr><td>f</td><td style="color:' + AZ + '">14</td><td style="color:' + AZ + '">12</td><td style="color:' + AZ + '">8</td><td style="color:' + AZ + '">4</td><td style="color:' + AZ + '">2</td></tr></table></div>Para dibujar la gráfica circular calcula:',
        qs: [{ l: 'a) Frecuencia relativa del Metro', a: 0.35 }, { l: 'b) Ángulo del sector del Metro (°)', a: 126, tol: 0.5 }, { l: 'c) Ángulo del sector de la Combi (°)', a: 72, tol: 0.5 }, { l: 'd) Porcentaje que llega en camión (%)', a: 30, tol: 0.5 }],
        pasos: [
          ['d', 'Identifica los datos: el total es la suma de las frecuencias', C(NA, 'n') + ' = 14 + 12 + 8 + 4 + 2 = ' + C(NA, '40')],
          ['f', 'Fórmulas de la gráfica circular', C(VE, 'f_r') + ' = \\frac{' + C(AZ, 'f') + '}{' + C(NA, 'n') + '} \\qquad ' + C(VI, '\\theta') + ' = ' + C(VE, 'f_r') + '\\cdot 360^\\circ'],
          ['c', 'a) y b) Metro', [C(VE, 'f_r') + ' = \\frac{' + C(AZ, '14') + '}{' + C(NA, '40') + '} = ' + C(VE, '0.35'), C(VI, '\\theta') + ' = ' + C(VE, '0.35') + '\\cdot 360^\\circ = ' + C(RO, '126^\\circ')]],
          ['c', 'c) Combi', C(VI, '\\theta') + ' = \\frac{' + C(AZ, '8') + '}{' + C(NA, '40') + '}\\cdot 360^\\circ = ' + C(VE, '0.20') + '\\cdot 360^\\circ = ' + C(RO, '72^\\circ')],
          ['c', 'd) Camión en porcentaje', '\\frac{' + C(AZ, '12') + '}{' + C(NA, '40') + '}\\cdot 100\\,\\% = ' + C(RO, '30\\,\\%')],
          ['v', 'Comprobación: los cinco ángulos suman una vuelta', ['126^\\circ + 108^\\circ + 72^\\circ + 36^\\circ + 18^\\circ', '= 360^\\circ \\;\\checkmark']]],
        res: 'a) 0.35 · b) 126° · c) 72° · d) 30 %' },
      { t: 'Gráfica de puntos: número de hermanos', tema: 'Puntos', c: AZ,
        enun: 'La gráfica muestra la variable <b class="ejp-va">número de hermanos</b> de 20 alumnos de un grupo (datos ficticios). Cada punto es un alumno.',
        fig: puntos,
        qs: [{ l: 'a) Moda (valor con más puntos)', a: 1, tol: 0 }, { l: 'b) ¿Cuántos puntos tiene esa columna?', a: 8, tol: 0 }, { l: 'c) Rango', a: 6, tol: 0 }, { l: 'd) Porcentaje con 2 o más hermanos (%)', a: 40, tol: 0.5 }],
        pasos: [
          ['d', 'Lee la gráfica: cuenta los puntos de cada columna', ['0 \\to ' + C(AZ, '4') + ',\\; 1 \\to ' + C(AZ, '8') + ',\\; 2 \\to ' + C(AZ, '5') + ',\\; 3 \\to ' + C(AZ, '1'), '4 \\to ' + C(AZ, '1') + ',\\; 5 \\to 0,\\; 6 \\to ' + C(AZ, '1')], 'La suma es 20: no falta ningún alumno.'],
          ['c', 'a) y b) La columna más alta es la del 1', '\\text{Moda} = ' + C(RO, '1') + ' \\quad (' + C(RO, '8') + '\\text{ puntos})'],
          ['f', 'c) Rango: dato mayor menos dato menor', 'R = x_{\\max} - x_{\\min} = 6 - 0 = ' + C(RO, '6')],
          ['c', 'd) Alumnos con 2 o más hermanos', ['\\frac{' + C(AZ, '5 + 1 + 1 + 1') + '}{' + C(NA, '20') + '}\\cdot 100\\,\\%', '= \\frac{' + C(AZ, '8') + '}{' + C(NA, '20') + '}\\cdot 100\\,\\% = ' + C(RO, '40\\,\\%')]],
          ['v', 'Interpreta la forma', '<div class="small">El hueco en el 5 deja aislado al alumno con 6 hermanos: es un <b>valor atípico</b>. La gráfica de puntos permite verlo sin agrupar los datos.</div>']],
        res: 'a) Moda = 1 · b) 8 puntos · c) R = 6 · d) 40 %' },
      { t: 'Histograma con fronteras de clase', tema: 'Histograma', c: NA,
        enun: 'Se midió la variable <b class="ejp-va">tiempo de traslado de casa al plantel</b> (minutos enteros) de 40 alumnos (datos ficticios). Las clases son cerradas; para el histograma se usan fronteras, porque los datos son enteros.' + tabla(),
        qs: [{ l: 'a) Frontera inferior de la clase 30–39', a: 29.5, tol: 0 }, { l: 'b) Frontera superior de la clase 30–39', a: 39.5, tol: 0 }, { l: 'c) Marca de clase x₃', a: 34.5, tol: 0 }, { l: 'd) Altura de la barra más alta', a: 12, tol: 0 }, { l: 'e) Frecuencia acumulada Fa de la clase 40–49', a: 32, tol: 0 }],
        pasos: [
          ['f', 'Fórmulas: fronteras y marca de clase', [C(VI, 'F_{inf}') + ' = L_i - 0.5 \\qquad ' + C(VI, 'F_{sup}') + ' = L_s + 0.5', 'x_i = \\frac{L_i + L_s}{2}']],
          ['c', 'a) y b) Clase 30–39', [C(VI, 'F_{inf}') + ' = 30 - 0.5 = ' + C(RO, '29.5'), C(VI, 'F_{sup}') + ' = 39 + 0.5 = ' + C(RO, '39.5')], 'Así las barras quedan pegadas: la clase siguiente empieza justo en 39.5.'],
          ['c', 'c) Marca de clase', 'x_3 = \\frac{30 + 39}{2} = ' + C(RO, '34.5')],
          ['d', 'd) La barra más alta es la de mayor frecuencia', '\\max f_i = ' + C(AZ, '12') + ' \\Rightarrow \\text{altura} = ' + C(RO, '12')],
          ['c', 'e) Acumula las frecuencias hasta la clase 40–49', C(VE, 'Fa_4') + ' = ' + C(AZ, '4') + ' + ' + C(AZ, '7') + ' + ' + C(AZ, '12') + ' + ' + C(AZ, '9') + ' = ' + C(RO, '32')],
          ['v', 'Comprobación: la última Fa es n', '4 + 7 + 12 + 9 + 5 + 3 = ' + C(NA, '40') + ' \\;\\checkmark']],
        res: 'a) 29.5 · b) 39.5 · c) 34.5 · d) 12 · e) 32' },
      { t: 'Leer la ojiva: estimaciones por interpolación', tema: 'Ojiva', c: VE,
        enun: 'Con la misma tabla del ejercicio 3 se dibujó la ojiva: une los puntos (frontera superior, Fa) empezando en (9.5, 0). Usa la variable <b class="ejp-va">tiempo de traslado</b> para estimar:' + tabla('<tr><td>Fa</td>' + [4, 11, 23, 32, 37, 40].map(function (v) { return '<td style="color:' + VE + '">' + v + '</td>'; }).join('') + '</tr>'),
        fig: ojiva,
        qs: [{ l: 'a) Fr en la frontera 49.5', a: 0.8 }, { l: 'b) Alumnos que tardan menos de 45 min (estimado)', a: 27.95, tol: 0.1 }, { l: 'c) Mediana estimada con la ojiva (min)', a: 37, tol: 0.05 }],
        pasos: [
          ['c', 'a) En 49.5 la ojiva vale Fa = 32', C(VE, 'Fr') + ' = \\frac{' + C(VE, '32') + '}{' + C(NA, '40') + '} = ' + C(RO, '0.8') + ' \\quad (80\\,\\%)'],
          ['f', 'Interpolación lineal en un tramo de la ojiva', ['Fa(x) = ' + C(VE, 'Fa_{ant}') + ' + ' + C(AZ, 'f_i') + '\\cdot\\frac{x - ' + C(VI, 'F_{inf}') + '}{A}'], 'A = 10 es la amplitud de la clase; dentro de la clase la ojiva es una recta.'],
          ['c', 'b) x = 45 cae en la clase 39.5–49.5', ['Fa(45) = ' + C(VE, '23') + ' + ' + C(AZ, '9') + '\\cdot\\frac{45 - ' + C(VI, '39.5') + '}{10}', '= 23 + 4.95 = ' + C(RO, '27.95') + ' \\approx 28']],
          ['d', 'c) La mediana es el tiempo donde Fa = n/2', ['\\frac{' + C(NA, 'n') + '}{2} = \\frac{' + C(NA, '40') + '}{2} = 20', '\\Rightarrow \\text{clase } 29.5\\text{–}39.5'], 'Ahí la Fa pasa de 11 a 23, así que el 20 está dentro de esa clase.'],
          ['c', 'Despeja x en el tramo', ['\\tilde{x} = ' + C(VI, '29.5') + ' + \\frac{20 - ' + C(VE, '11') + '}{' + C(AZ, '12') + '}\\cdot 10', '= 29.5 + 7.5 = ' + C(RO, '37')]],
          ['v', 'Comprobación', ['Fa(37) = 11 + 12\\cdot\\frac{37 - 29.5}{10}', '= 11 + 9 = 20 \\;\\checkmark']]],
        res: 'a) Fr = 0.8 (80 %) · b) ≈ 27.95, unos 28 alumnos · c) mediana ≈ 37 min' }
    ]
  });
})();
