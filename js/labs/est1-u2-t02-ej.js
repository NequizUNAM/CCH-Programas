/* EST1-U2-T02 · Bloque 6: actividades y autoevaluación (datos ficticios de alumnos del CCH).
   Cifras verificadas con PHP (verificación 119): turno × trabaja n = 240 (marginal Sí 60; 17.5 %; 70 %);
   % por fila 15 % y 35 % contra 25 % general (diferencia 20 puntos); deporte por semestre 60 %, 45 %, 40 %
   y 51.67 % global; biblioteca 40 % y 50 % por fila, 61.54 % por columna. */
(function () {
  'use strict';
  if (!window.EJP) return;
  var C = EJP.c, AZ = '#1c7ed6', NA = '#e8590c', VE = '#2f9e44', VI = '#7048e8', RO = '#e03131';
  var td = function (v, c) { return '<td' + (c ? ' style="color:' + c + '"' : '') + '>' + v + '</td>'; };
  var ct = function (fv, cols, filas, tot) {
    return '<div class="table-responsive"><table class="ejp-tb"><tr><th>' + fv + '</th>' + cols.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>'
      + filas.map(function (f) { return '<tr><td>' + f[0] + '</td>' + f.slice(1).map(function (v, i) { return td(v, i === f.length - 2 && tot ? NA : AZ); }).join('') + '</tr>'; }).join('') + '</table></div>';
  };
  /* barras apiladas al 100 %: deporte por semestre */
  var apiladas = (function () {
    var D = [['1.er sem.', 60], ['3.er sem.', 45], ['5.º sem.', 40]], s = '<svg viewBox="0 0 340 200" role="img" aria-label="Barras apiladas al 100 por ciento: practica deporte por semestre">';
    [0, 50, 100].forEach(function (v) { var y = 170 - v * 1.5; s += '<line x1="46" x2="330" y1="' + y + '" y2="' + y + '" stroke="#e2e8f0"/><text x="40" y="' + (y + 4) + '" text-anchor="end" font-size="10" fill="#64748b">' + v + ' %</text>'; });
    D.forEach(function (d, i) {
      var x = 70 + i * 90, hs = d[1] * 1.5;
      s += '<rect class="est-grow" style="--d:' + (i * .15) + 's" x="' + x + '" y="20" width="56" height="150" fill="#fdeaea" stroke="#e2e8f0"/>'
        + '<rect class="est-grow" style="--d:' + (i * .15 + .1) + 's" x="' + x + '" y="' + (170 - hs) + '" width="56" height="' + hs + '" fill="' + VE + '"/>'
        + '<text x="' + (x + 28) + '" y="188" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">' + d[0] + '</text>'
        + '<text x="' + (x + 28) + '" y="' + (170 - hs / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">Sí</text>'
        + '<text x="' + (x + 28) + '" y="' + (20 + (150 - hs) / 2 + 4) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#c92a2a">No</text>';
    });
    return s + '</svg>';
  })();

  EJP.monta({
    sub: 'Datos ficticios de alumnos del CCH. Resuelve, comprueba y mira la solución paso a paso',
    intro: 'Colores de los cálculos: <b style="color:' + AZ + '">frecuencia de una celda</b>, <b style="color:' + NA + '">total de la fila o columna (marginal)</b>, <b style="color:' + VI + '">gran total n</b>, <b style="color:' + VE + '">porcentaje condicional</b> y <b style="color:' + RO + '">resultado</b>.',
    ejercicios: [
      { t: 'Leer una tabla de contingencia', tema: 'Tabla', c: VI,
        enun: 'Se encuestó a 240 alumnos de un plantel del CCH (datos ficticios) sobre dos variables cualitativas: <b class="ejp-va">turno</b> y <b class="ejp-va">si trabaja</b>.'
          + ct('Turno', ['Trabaja', 'No trabaja', 'Total'], [['Matutino', 18, 102, 120], ['Vespertino', 42, 78, 120]], true) + 'Calcula:',
        qs: [{ l: 'a) Total de alumnos que trabajan (marginal)', a: 60, tol: 0 }, { l: 'b) % del total que es vespertino y trabaja', a: 17.5, tol: 0.05 }, { l: 'c) De los que trabajan, % que es del vespertino', a: 70, tol: 0.05 }],
        pasos: [
          ['d', 'Identifica: el gran total y la columna «Trabaja»', [C(VI, 'n') + ' = 120 + 120 = ' + C(VI, '240'), C(NA, 'n_{\\text{trabaja}}') + ' = ' + C(AZ, '18') + ' + ' + C(AZ, '42') + ' = ' + C(RO, '60')]],
          ['f', '% del total: la celda entre el gran total', '\\%\\,\\text{del total} = \\frac{' + C(AZ, '\\text{celda}') + '}{' + C(VI, 'n') + '}\\cdot 100'],
          ['c', 'b) Vespertino y trabaja', '\\frac{' + C(AZ, '42') + '}{' + C(VI, '240') + '}\\cdot 100 = ' + C(RO, '17.5\\,\\%')],
          ['f', '% por columna: la celda entre el total de su columna', '\\%\\,\\text{por columna} = \\frac{' + C(AZ, '\\text{celda}') + '}{' + C(NA, 'n_{\\text{col}}') + '}\\cdot 100', '$n_{\\text{col}}$ es el total de la columna de esa celda.'],
          ['c', 'c) De los 60 que trabajan, ¿cuántos son del vespertino?', '\\frac{' + C(AZ, '42') + '}{' + C(NA, '60') + '}\\cdot 100 = ' + C(RO, '70\\,\\%')],
          ['v', 'Comprobación: la columna completa suma 100 %', ['\\frac{18}{60}\\cdot 100 + \\frac{42}{60}\\cdot 100', '= 30\\,\\% + 70\\,\\% = 100\\,\\% \\;\\checkmark']]],
        res: 'a) 60 alumnos · b) 17.5 % · c) 70 %' },
      { t: '¿Están relacionadas? Comparar porcentajes por fila', tema: 'Asociación', c: VE,
        enun: 'Con la tabla del ejercicio 1, decide si <b class="ejp-va">trabajar</b> está relacionado con el <b class="ejp-va">turno</b>. Compara el porcentaje que trabaja en cada turno con el porcentaje general.',
        qs: [{ l: 'a) % que trabaja en el matutino', a: 15, tol: 0.05 }, { l: 'b) % que trabaja en el vespertino', a: 35, tol: 0.05 }, { l: 'c) % general que trabaja', a: 25, tol: 0.05 }, { l: 'd) Diferencia entre turnos (puntos porcentuales)', a: 20, tol: 0.05 }],
        pasos: [
          ['f', '% por fila: la celda entre el total de su fila', '\\%\\,\\text{por fila} = \\frac{' + C(AZ, '\\text{celda}') + '}{' + C(NA, 'n_{\\text{fila}}') + '}\\cdot 100', '$n_{\\text{fila}}$ es el total de la fila de esa celda.'],
          ['c', 'a) y b) Cada turno tiene 120 alumnos', ['\\text{Matutino: } \\frac{' + C(AZ, '18') + '}{' + C(NA, '120') + '}\\cdot 100 = ' + C(VE, '15\\,\\%'), '\\text{Vespertino: } \\frac{' + C(AZ, '42') + '}{' + C(NA, '120') + '}\\cdot 100 = ' + C(VE, '35\\,\\%')]],
          ['c', 'c) Porcentaje general (fila de totales)', '\\frac{' + C(NA, '60') + '}{' + C(VI, '240') + '}\\cdot 100 = ' + C(RO, '25\\,\\%')],
          ['c', 'd) Diferencia', C(VE, '35\\,\\%') + ' - ' + C(VE, '15\\,\\%') + ' = ' + C(RO, '20') + '\\text{ puntos}'],
          ['v', 'Interpreta', '<div class="small">Si no hubiera relación, en ambos turnos trabajaría cerca del 25 %. Como los porcentajes por fila son muy distintos (15 % y 35 %), <b>sí hay asociación</b> entre turno y trabajo en esta muestra. Asociación no significa causa: el turno no «hace» trabajar.</div>']],
        res: 'a) 15 % · b) 35 % · c) 25 % · d) 20 puntos: hay asociación' },
      { t: 'Barras apiladas al 100 %', tema: 'Gráficas', c: NA,
        enun: 'En un plantel se preguntó si practican deporte a alumnos de tres semestres (datos ficticios). La variable <b class="ejp-va">practica deporte</b> se cruza con <b class="ejp-va">semestre</b>:'
          + ct('Semestre', ['Practica', 'Total'], [['1.º', 90, 150], ['3.º', 45, 100], ['5.º', 20, 50]], true) + 'La gráfica de barras subdivididas iguala la altura de las tres barras al 100 %.',
        fig: apiladas,
        qs: [{ l: 'a) Altura del tramo «Sí» del 1.er semestre (%)', a: 60, tol: 0.05 }, { l: 'b) Altura del tramo «Sí» del 3.er semestre (%)', a: 45, tol: 0.05 }, { l: 'c) Altura del tramo «Sí» del 5.º semestre (%)', a: 40, tol: 0.05 }, { l: 'd) % global que practica deporte', a: 51.67, tol: 0.02 }],
        pasos: [
          ['d', 'Los grupos tienen tamaños distintos', 'n_1 = ' + C(NA, '150') + ',\\; n_3 = ' + C(NA, '100') + ',\\; n_5 = ' + C(NA, '50'), 'Por eso se comparan porcentajes, no frecuencias.'],
          ['c', 'a), b) y c) Porcentaje por fila de cada semestre', ['\\frac{' + C(AZ, '90') + '}{' + C(NA, '150') + '}\\cdot 100 = ' + C(RO, '60\\,\\%'), '\\frac{' + C(AZ, '45') + '}{' + C(NA, '100') + '}\\cdot 100 = ' + C(RO, '45\\,\\%'), '\\frac{' + C(AZ, '20') + '}{' + C(NA, '50') + '}\\cdot 100 = ' + C(RO, '40\\,\\%')]],
          ['c', 'd) Porcentaje global', ['\\frac{' + C(AZ, '90 + 45 + 20') + '}{' + C(VI, '150 + 100 + 50') + '}\\cdot 100', '= \\frac{155}{300}\\cdot 100 \\approx ' + C(RO, '51.67\\,\\%')]],
          ['v', 'Interpreta la gráfica', '<div class="small">El tramo verde baja de semestre en semestre (60 % → 45 % → 40 %): en esta muestra practicar deporte está asociado con el semestre. Con barras de frecuencia el 1.er semestre se vería enorme solo por tener más alumnos.</div>']],
        res: 'a) 60 % · b) 45 % · c) 40 % · d) ≈ 51.67 %' },
      { t: 'Inferencia informal: ¿frecuencia o porcentaje?', tema: 'Inferencia', c: AZ,
        enun: 'En un plantel hay 300 alumnos en el matutino y 150 en el vespertino (datos ficticios). Usan la biblioteca 120 del matutino y 75 del vespertino. Alguien afirma: «la biblioteca la usan más los del matutino». Analiza la variable <b class="ejp-va">usa la biblioteca</b> por <b class="ejp-va">turno</b>.',
        qs: [{ l: 'a) % del matutino que usa la biblioteca', a: 40, tol: 0.05 }, { l: 'b) % del vespertino que usa la biblioteca', a: 50, tol: 0.05 }, { l: 'c) De quienes usan la biblioteca, % del matutino', a: 61.54, tol: 0.02 }],
        pasos: [
          ['d', 'Arma la tabla', '<div class="table-responsive"><table class="ejp-tb"><tr><th>Turno</th><th>Usa</th><th>No usa</th><th>Total</th></tr><tr><td>Matutino</td>' + td(120, AZ) + td(180, AZ) + td(300, NA) + '</tr><tr><td>Vespertino</td>' + td(75, AZ) + td(75, AZ) + td(150, NA) + '</tr><tr class="tot"><td>Total</td><td>195</td><td>255</td><td>450</td></tr></table></div>'],
          ['c', 'a) y b) Porcentaje por fila (dentro de cada turno)', ['\\frac{' + C(AZ, '120') + '}{' + C(NA, '300') + '}\\cdot 100 = ' + C(RO, '40\\,\\%'), '\\frac{' + C(AZ, '75') + '}{' + C(NA, '150') + '}\\cdot 100 = ' + C(RO, '50\\,\\%')]],
          ['c', 'c) Porcentaje por columna (entre quienes la usan)', '\\frac{' + C(AZ, '120') + '}{' + C(NA, '195') + '}\\cdot 100 \\approx ' + C(RO, '61.54\\,\\%')],
          ['v', 'Argumenta', '<div class="small">La afirmación mira solo frecuencias (120 &gt; 75) o el porcentaje por columna (61.54 %), que crece porque el matutino tiene el doble de alumnos. Para comparar turnos se usa el <b>porcentaje por fila</b>: en proporción, la usa más el vespertino (50 % contra 40 %). Además es una muestra de un solo plantel: no se generaliza a todo el CCH.</div>']],
        res: 'a) 40 % · b) 50 % · c) ≈ 61.54 %: en proporción la usa más el vespertino' }
    ]
  });
})();
