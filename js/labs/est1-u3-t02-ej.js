/* EST1-U3-T02 · Bloque 6: actividades y autoevaluación (datos ficticios de alumnos del CCH).
   Cifras verificadas con PHP (verificación 119): boletos 1–20: múltiplos de 3 = 6 (0.3), primos = 8 (0.4),
   mayores que 15 = 5 (0.25), múltiplo de 3 o primo = 6 + 8 − 1 = 13 (0.65); tachuela 124/200 = 0.62 (31 de 50);
   moneda 0.7, 0.54, 0.508 (distancias 0.2, 0.04, 0.008); lentes × semestre n = 120: 0.35, 0.15, 0.65, 0.65. */
(function () {
  'use strict';
  if (!window.EJP) return;
  var C = EJP.c, AZ = '#1c7ed6', NA = '#e8590c', VE = '#2f9e44', VI = '#7048e8', RO = '#e03131', MA = '#c2255c';
  var primo = function (x) { if (x < 2) return false; for (var d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; };
  /* boletos 1–20; con «marca» se colorean múltiplos de 3 (azul), primos (naranja) y ambos (violeta) */
  var boletos = function (marca) {
    var s = '<div class="d-flex flex-wrap gap-1 justify-content-center my-1" role="img" aria-label="Boletos numerados del 1 al 20">';
    for (var i = 1; i <= 20; i++) {
      var m3 = i % 3 === 0, p = primo(i), c = !marca ? '#334155' : m3 && p ? VI : m3 ? AZ : p ? NA : '#94a3b8';
      s += '<span class="est-drop" style="--d:' + (i * .03) + 's;display:inline-flex;align-items:center;justify-content:center;width:38px;height:30px;border-radius:8px;font-weight:800;font-family:Courier New,monospace;border:2px solid ' + c + ';color:' + c + ';background:' + (marca && (m3 || p) ? 'color-mix(in srgb,' + c + ' 12%,#fff)' : '#fff') + '">' + i + '</span>';
    }
    return s + '</div>';
  };
  /* frecuencia relativa contra n (escala logarítmica en x) */
  var lgn = (function () {
    var P = [[10, 0.7], [100, 0.54], [1000, 0.508]], x = function (n) { return 50 + (Math.log10(n) - 1) * 120; }, y = function (v) { return 170 - (v - 0.3) * 300; };
    var s = '<svg viewBox="0 0 340 200" role="img" aria-label="Frecuencia relativa de águila contra número de lanzamientos">';
    [0.3, 0.4, 0.5, 0.6, 0.7].forEach(function (v) { s += '<line x1="44" x2="330" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#e2e8f0"/><text x="38" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#64748b">' + v.toFixed(1) + '</text>'; });
    s += '<line x1="44" x2="330" y1="' + y(0.5) + '" y2="' + y(0.5) + '" stroke="' + VE + '" stroke-width="2" stroke-dasharray="6 4"/><text x="328" y="' + (y(0.5) - 5) + '" text-anchor="end" font-size="10" font-weight="700" fill="' + VE + '">P clásica = 0.5</text>';
    s += '<polyline class="est-draw" pathLength="1" fill="none" stroke="' + AZ + '" stroke-width="2.5" points="' + P.map(function (p) { return x(p[0]) + ',' + y(p[1]); }).join(' ') + '"/>';
    P.forEach(function (p) { s += '<circle cx="' + x(p[0]) + '" cy="' + y(p[1]) + '" r="5" fill="' + AZ + '"/><text x="' + x(p[0]) + '" y="190" text-anchor="middle" font-size="10" fill="#334155">n = ' + p[0] + '</text>'; });
    return s + '</svg>';
  })();
  var tb = '<div class="table-responsive"><table class="ejp-tb"><tr><th>Semestre</th><th>Usa lentes</th><th>No usa</th><th>Total</th></tr>'
    + '<tr><td>2.º</td><td style="color:' + AZ + '">18</td><td style="color:' + AZ + '">42</td><td style="color:' + NA + '">60</td></tr>'
    + '<tr><td>4.º</td><td style="color:' + AZ + '">24</td><td style="color:' + AZ + '">36</td><td style="color:' + NA + '">60</td></tr>'
    + '<tr class="tot"><td>Total</td><td>42</td><td>78</td><td>120</td></tr></table></div>';

  EJP.monta({
    sub: 'Datos ficticios. Resuelve, comprueba y mira la solución paso a paso',
    intro: 'Colores de los cálculos: <b style="color:' + AZ + '">casos favorables</b>, <b style="color:' + NA + '">casos posibles o total</b>, <b style="color:' + VI + '">intersección (se cuenta dos veces)</b>, <b style="color:' + VE + '">probabilidad de referencia</b> y <b style="color:' + RO + '">resultado</b>. Puedes contestar con fracción (6/20) o con decimal (0.3).',
    ejercicios: [
      { t: 'Enfoque clásico: la tómbola del plantel', tema: 'Clásica', c: AZ,
        enun: 'En la tómbola de la feria del plantel hay 20 boletos numerados del 1 al 20, todos con la misma oportunidad de salir. Se saca un boleto al azar; la variable <b class="ejp-va">número del boleto</b> toma un valor de 1 a 20.' + boletos(false) + 'Calcula la probabilidad de que el número sea:',
        qs: [{ l: 'a) Múltiplo de 3', a: 0.3 }, { l: 'b) Número primo', a: 0.4 }, { l: 'c) Mayor que 15', a: 0.25 }, { l: 'd) Múltiplo de 3 o primo', a: 0.65 }],
        pasos: [
          ['f', 'Probabilidad clásica (resultados igual de probables)', 'P(A) = \\frac{' + C(AZ, 'n(A)') + '}{' + C(NA, 'n(\\Omega)') + '} = \\frac{' + C(AZ, '\\text{casos favorables}') + '}{' + C(NA, '\\text{casos posibles}') + '}'],
          ['d', 'Marca los eventos en los boletos', boletos(true) + '<div class="small text-center"><b style="color:' + AZ + '">múltiplo de 3</b> · <b style="color:' + NA + '">primo</b> · <b style="color:' + VI + '">los dos (el 3)</b></div>'],
          ['c', 'a) y b) Cuenta los favorables', ['M = \\{3, 6, 9, 12, 15, 18\\}', '\\Rightarrow P(M) = \\frac{' + C(AZ, '6') + '}{' + C(NA, '20') + '} = ' + C(RO, '0.3'), 'Pr = \\{2, 3, 5, 7, 11, 13, 17, 19\\}', '\\Rightarrow P(Pr) = \\frac{' + C(AZ, '8') + '}{' + C(NA, '20') + '} = ' + C(RO, '0.4')], 'El 1 no es primo: solo tiene un divisor.'],
          ['c', 'c) Mayores que 15', '\\{16, 17, 18, 19, 20\\} \\Rightarrow \\frac{' + C(AZ, '5') + '}{' + C(NA, '20') + '} = ' + C(RO, '0.25')],
          ['f', 'd) Regla de la adición (inclusión-exclusión)', ['P(M \\cup Pr) =', 'P(M) + P(Pr) - ' + C(VI, 'P(M \\cap Pr)')]],
          ['c', 'El 3 está en los dos eventos: se resta una vez', ['P(M \\cup Pr) = \\frac{6}{20} + \\frac{8}{20} - ' + C(VI, '\\frac{1}{20}'), '= \\frac{13}{20} = ' + C(RO, '0.65')]],
          ['v', 'Comprobación contando', '<div class="small">Boletos marcados (de color) en la figura: 6 + 8 − 1 = 13 de 20. ✓</div>']],
        res: 'a) 6/20 = 0.3 · b) 8/20 = 0.4 · c) 5/20 = 0.25 · d) 13/20 = 0.65' },
      { t: 'Enfoque frecuencial y ley de los grandes números', tema: 'Frecuencial', c: VE,
        enun: '<ol type="a" class="mb-1"><li>Un equipo lanzó una tachuela 200 veces y cayó con la punta hacia arriba 124 veces. Aquí no hay casos igual de probables: la probabilidad se estima con la frecuencia relativa de la variable <b class="ejp-va">posición en que cae la tachuela</b>.</li><li>Otro equipo lanzó una moneda y anotó las águilas: 7 en 10 lanzamientos, 54 en 100 y 508 en 1000 (datos ficticios).</li></ol>',
        fig: lgn,
        qs: [{ l: 'a) P(punta arriba) estimada', a: 0.62 }, { l: 'b) Puntas arriba esperadas en 50 lanzamientos', a: 31, tol: 0.05 }, { l: 'c) Frecuencia relativa de águila con n = 100', a: 0.54 }, { l: 'd) Distancia |f<sub>r</sub> − 0.5| con n = 1000', a: 0.008, tol: 0.0005 }],
        pasos: [
          ['f', 'Probabilidad frecuencial (empírica)', 'P(A) \\approx f_r = \\frac{' + C(AZ, '\\text{veces que ocurrió } A') + '}{' + C(NA, '\\text{repeticiones } n') + '}'],
          ['c', 'a) Tachuela', 'P(\\text{punta arriba}) \\approx \\frac{' + C(AZ, '124') + '}{' + C(NA, '200') + '} = ' + C(RO, '0.62')],
          ['c', 'b) Valor esperado en 50 lanzamientos', '50 \\cdot 0.62 = ' + C(RO, '31'), 'Es una estimación: en otros 50 lanzamientos pueden salir 28 o 34.'],
          ['c', 'c) Moneda con n = 100', 'f_r = \\frac{' + C(AZ, '54') + '}{' + C(NA, '100') + '} = ' + C(RO, '0.54')],
          ['c', 'd) Distancia a la probabilidad clásica ' + '(0.5)', ['n = 10:\\; |0.7 - ' + C(VE, '0.5') + '| = 0.2', 'n = 100:\\; |0.54 - ' + C(VE, '0.5') + '| = 0.04', 'n = 1000:\\; |0.508 - ' + C(VE, '0.5') + '| = ' + C(RO, '0.008')]],
          ['v', 'Ley de los grandes números', '<div class="small">Al aumentar n, la frecuencia relativa se acerca a la probabilidad teórica (0.2 → 0.04 → 0.008). Por eso el enfoque frecuencial necesita muchas repeticiones; con 10 lanzamientos 0.7 está lejos de 0.5 y no indica que la moneda esté cargada.</div>']],
        res: 'a) 0.62 · b) 31 · c) 0.54 · d) 0.008' },
      { t: 'Probabilidades con una tabla de contingencia', tema: 'Reglas', c: NA,
        enun: 'En dos grupos de un plantel (datos ficticios) se anotaron las variables <b class="ejp-va">semestre</b> y <b class="ejp-va">si usa lentes</b>. Se elige un alumno al azar de los 120.' + tb,
        qs: [{ l: 'a) P(usa lentes)', a: 0.35 }, { l: 'b) P(2.º semestre y usa lentes)', a: 0.15 }, { l: 'c) P(usa lentes o es de 4.º)', a: 0.65 }, { l: 'd) P(no usa lentes)', a: 0.65 }],
        pasos: [
          ['c', 'a) Marginal: total de la columna entre el gran total', 'P(L) = \\frac{' + C(AZ, '42') + '}{' + C(NA, '120') + '} = ' + C(RO, '0.35')],
          ['c', 'b) Conjunción: una celda', 'P(S_2 \\cap L) = \\frac{' + C(AZ, '18') + '}{' + C(NA, '120') + '} = ' + C(RO, '0.15')],
          ['f', 'c) Disyunción: regla de la adición', ['P(L \\cup S_4) =', 'P(L) + P(S_4) - ' + C(VI, 'P(L \\cap S_4)')]],
          ['c', 'Sustituye (los 24 de 4.º con lentes se cuentan dos veces)', ['= \\frac{42}{120} + \\frac{60}{120} - ' + C(VI, '\\frac{24}{120}'), '= \\frac{78}{120} = ' + C(RO, '0.65')]],
          ['f', 'd) Regla del complemento', 'P(L\') = 1 - P(L) = 1 - 0.35 = ' + C(RO, '0.65')],
          ['v', 'Comprobación contando en la tabla', ['\\text{c) } 18 + 24 + 36 = 78 \\;\\checkmark', '\\text{d) } 42 + 36 = 78 \\;\\Rightarrow\\; \\tfrac{78}{120} = 0.65 \\;\\checkmark'], 'Que c) y d) den lo mismo es coincidencia de estos datos: son eventos distintos.']],
        res: 'a) 42/120 = 0.35 · b) 18/120 = 0.15 · c) 78/120 = 0.65 · d) 0.65' },
      { t: '¿Qué enfoque se usó?', tema: 'Enfoques', c: VI,
        enun: 'Escribe <b>1</b> si es clásico, <b>2</b> si es frecuencial y <b>3</b> si es subjetivo.<ol type="a" class="mb-0"><li>La probabilidad de sacar un 6 con un dado justo es 1/6.</li><li>De 500 focos revisados en una fábrica, 12 salieron defectuosos; se estima P(defectuoso) ≈ 0.024.</li><li>Una entrenadora opina que su equipo tiene 80 % de probabilidad de ganar la final.</li><li>En una baraja española de 40 cartas, la probabilidad de sacar una de oros es 10/40.</li></ol>',
        qs: [{ l: 'a) Dado justo', a: 1, tol: 0 }, { l: 'b) Focos revisados', a: 2, tol: 0 }, { l: 'c) Opinión de la entrenadora', a: 3, tol: 0 }, { l: 'd) Baraja española', a: 1, tol: 0 }],
        pasos: [
          ['d', 'Pregunta clave para cada caso', '<div class="small"><b style="color:' + AZ + '">Clásico:</b> ¿se cuentan casos igual de probables sin experimentar? · <b style="color:' + VE + '">Frecuencial:</b> ¿sale de repetir u observar muchas veces? · <b style="color:' + MA + '">Subjetivo:</b> ¿es un grado de confianza de una persona con su información?</div>'],
          ['c', 'a) y d) Se cuentan casos equiprobables', ['P(6) = \\frac{' + C(AZ, '1') + '}{' + C(NA, '6') + '} \\qquad P(\\text{oros}) = \\frac{' + C(AZ, '10') + '}{' + C(NA, '40') + '}', '\\Rightarrow\\; ' + C(RO, '1') + '\\text{ (clásico)}']],
          ['c', 'b) Sale de observar 500 focos', ['P(D) \\approx \\frac{' + C(AZ, '12') + '}{' + C(NA, '500') + '} = 0.024', '\\Rightarrow\\; ' + C(RO, '2') + '\\text{ (frecuencial)}']],
          ['c', 'c) No se puede repetir la final ni contar casos', '\\Rightarrow\\; ' + C(RO, '3') + '\\text{ (subjetivo)}', 'Es válida si se apoya en información (resultados previos, lesiones), pero dos personas pueden asignar valores distintos.'],
          ['v', 'Los tres enfoques cumplen las mismas reglas', ['0 \\le P(A) \\le 1 \\qquad P(\\Omega) = 1', 'P(A\') = 1 - P(A)']]],
        res: 'a) 1 clásico · b) 2 frecuencial · c) 3 subjetivo · d) 1 clásico' }
    ]
  });
})();
