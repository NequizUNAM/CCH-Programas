/* EST2-AX03 · Todo Estadística II: un caso del CCH Oriente. Usa js/labs/est/motor-est.js.
   Datos inventados con fines didácticos; todas las cifras se verificaron con código (PHP) el 2026-12-22. */
(() => {
  MOTOR.clave = 'est2-ax03';
  MOTOR.grupos = [['c', 'El caso', '#e8590c', 'bi-cup-straw'], ['u1', 'Unidad 1', '#2f9e44', 'bi-1-circle-fill'], ['u2', 'Unidad 2', '#1c7ed6', 'bi-2-circle-fill'], ['u3', 'Unidad 3', '#7048e8', 'bi-3-circle-fill'], ['t', 'Informe final', '#c2255c', 'bi-clipboard2-data-fill'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  MOTOR.formCats = [['u1', 'Unidad 1', '#2f9e44'], ['u2', 'Unidad 2', '#1c7ed6'], ['u3', 'Unidad 3', '#7048e8']];
  const f4 = v => String(+(+v).toFixed(4)), f2 = v => (+v).toFixed(2);
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; };
  const bp = (n, p, x) => C(n, x) * p ** x * (1 - p) ** (n - x);
  const zb = (z, t) => `<button type="button" class="btn btn-sm btn-outline-success rounded-pill ms-1 ax-tb" data-a="axZ" data-z="${z}"><i class="bi bi-table me-1"></i>${t || 'Ver en la tabla Z'}</button>`;
  const bb = (n, p, xs) => `<button type="button" class="btn btn-sm btn-outline-dark rounded-pill ms-1 ax-tb" data-a="axB" data-n="${n}" data-p="${p}" data-x="${xs}"><i class="bi bi-grid-3x3 me-1"></i>Ver en la tabla binomial</button>`;
  const nota = t => `<div class="small text-muted mt-1">${t}</div>`;

  /* ===================== Gráficas SVG propias ===================== */
  function barras(vals, labs, hl, o = {}) {
    const W = 460, H = 200, l = 34, r = 8, t = 14, b = 30, n = vals.length, bw = (W - l - r) / n, ym = o.ym || Math.max(...vals) * 1.15;
    const sy = v => H - b - v / ym * (H - t - b);
    let s = `<line x1="${l}" x2="${W - r}" y1="${sy(0)}" y2="${sy(0)}" stroke="#94a3b8"/>`;
    vals.forEach((v, i) => { const on = hl.includes(i), x = l + i * bw;
      s += `<rect x="${x + bw * .15}" y="${sy(v)}" width="${bw * .7}" height="${sy(0) - sy(v)}" rx="3" fill="${on ? '#e03131' : o.c || '#2f9e44'}" opacity="${on ? 1 : .8}"><title>${labs[i]}: ${f4(v)}</title></rect><text x="${x + bw / 2}" y="${H - b + 14}" text-anchor="middle" font-size="11" fill="#334155">${labs[i]}</text>`
        + (o.val !== false ? `<text x="${x + bw / 2}" y="${sy(v) - 4}" text-anchor="middle" font-size="${n > 6 ? 9 : 11}" font-weight="700" fill="${on ? '#e03131' : '#334155'}">${o.fmt ? o.fmt(v) : f4(v)}</text>` : ''); });
    if (o.et) s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">${o.et}</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Gráfica de barras'}">${s}</svg>`;
  }
  const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  function campana(mu, sd, a, b, o = {}) {
    const W = 460, H = 190, l = 10, r = 10, t = 12, bt = 30, x0 = mu - 3.6 * sd, x1 = mu + 3.6 * sd;
    const sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), sy = y => H - bt - y / .42 * (H - t - bt), f = x => phi((x - mu) / sd);
    const path = (A, B) => { let d = ''; for (let k = 0; k <= 120; k++) { const x = A + (B - A) * k / 120; d += (k ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(f(x)).toFixed(1); } return d; };
    const A = Math.max(x0, a), B = Math.min(x1, b);
    let s = `<path d="${path(A, B)} L${sx(B).toFixed(1)} ${sy(0)} L${sx(A).toFixed(1)} ${sy(0)} Z" fill="#ffa94d" opacity=".75"/><path d="${path(x0, x1)}" fill="none" stroke="#e03131" stroke-width="2.5"/><line x1="${l}" x2="${W - r}" y1="${sy(0)}" y2="${sy(0)}" stroke="#94a3b8"/>`;
    [-3, -2, -1, 0, 1, 2, 3].forEach(k => { const x = mu + k * sd; s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(0)}" y2="${sy(0) + 4}" stroke="#64748b"/><text x="${sx(x)}" y="${sy(0) + 15}" text-anchor="middle" font-size="10" fill="#475569">${o.fx ? o.fx(x) : f4(x)}</text>`; });
    (o.marcas || []).forEach(([x, tx], j) => { s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(0)}" y2="${t + 6 + j * 13}" stroke="#0f172a" stroke-width="1.6" stroke-dasharray="4 3"/><text x="${sx(x) + 4}" y="${t + 12 + j * 13}" font-size="11" font-weight="800" fill="#0f172a">${tx}</text>`; });
    if (o.area) s += `<text x="${o.izq ? l + 4 : W - r}" y="${t + 10}" text-anchor="${o.izq ? 'start' : 'end'}" font-size="12" font-weight="800" fill="#e03131">${o.area}</text>`;
    if (o.et) s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">${o.et}</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Curva normal con el área pedida sombreada'}">${s}</svg>`;
  }

  /* ===================== Datos del caso ===================== */
  const D = {
    N: 200, compra: [['🥖 Torta del edificio I', 70, '#e8590c'], ['🌮 Torta Tony', 56, '#c2255c'], ['🥗 Ensalada', 24, '#2f9e44'], ['🍪 Otro o nada', 50, '#64748b']],
    ref: [80, 76, 34, 10], xbar: 61.2, s: 16, mu0: 58, sig0: 15, p0: .6
  };

  /* ===================== Problemas paso a paso ===================== */
  const P = {};
  /* 1 · FDP de refrescos */
  {
    const fr = D.ref, p = fr.map(v => v / D.N), E = p.reduce((a, v, x) => a + x * v, 0), E2 = p.reduce((a, v, x) => a + x * x * v, 0), V = E2 - E * E;
    P.fdp = { tit: 'FDP: ¿cuántos refrescos toma un alumno al día?', enun: `De los 200 alumnos encuestados, 80 no toman refresco en un día de clases, 76 toman uno, 34 toman dos y 10 toman tres. Sea <b>X = número de refrescos que toma un alumno en un día</b>. a) Construye la FDP. b) Calcula E(X), Var(X) y σ. c) ¿Qué probabilidad hay de que un alumno tome 2 o más?`,
      vis: () => barras(p, ['0', '1', '2', '3'], [2, 3], { aria: 'FDP del número de refrescos', et: 'refrescos al día', fmt: v => f2(v) }),
      pasos: [
        ['d', 'La variable y su rango', `X cuenta refrescos: es una <b>variable aleatoria discreta</b> con rango R<sub>X</sub> = {0, 1, 2, 3}.`],
        ['c', 'FDP: frecuencia relativa', `<div class="table-responsive"><table class="ntb ft"><tr><th>x</th>${fr.map((_, x) => `<td>${x}</td>`).join('')}<th>Σ</th></tr><tr><th>f</th>${fr.map(v => `<td>${v}</td>`).join('')}<td>200</td></tr><tr class="cur"><th>P(x) = f/200</th>${p.map(v => `<td>${f2(v)}</td>`).join('')}<td>1</td></tr></table></div>${nota('Cada P(x) está entre 0 y 1 y suman 1: es una FDP válida.')}`],
        ['f', 'Esperanza y varianza', fd('E(X) = \\sum x \\, P(x) \\qquad Var(X) = \\sum x^2 P(x) - [E(X)]^2')],
        ['c', 'Sustituir', fd(`E(X) = 0(0.40) + 1(0.38) + 2(0.17) + 3(0.05) = ${f4(E)}`) + fd(`\\sum x^2 P(x) = 0 + 0.38 + 0.68 + 0.45 = ${f4(E2)}`) + fd(`Var(X) = ${f4(E2)} - ${f4(E)}^2 = ${f4(V)} \\qquad \\sigma = \\sqrt{${f4(V)}} = ${f4(Math.sqrt(V))}`)],
        ['c', 'P(X ≥ 2)', fd('P(X \\ge 2) = P(2) + P(3) = 0.17 + 0.05') + ans(fi('P(X \\ge 2) = 0.22'))],
        ['r', 'Interpretación', ans(`En promedio un alumno toma ${f2(E)} refrescos al día (σ ≈ ${f2(Math.sqrt(V))}); el 22 % toma dos o más.`)]
      ] };
  }
  /* 2 · Binomial */
  {
    const n = 8, p = .6, pr = Array.from({ length: 9 }, (_, x) => bp(n, p, x)), g6 = pr[6] + pr[7] + pr[8];
    P.bin = { tit: 'Binomial: un grupo de 8 amigos', enun: `En la encuesta, el 60 % de los alumnos toma al menos un refresco al día (120 de 200). Se elige al azar un grupo de <b>8 alumnos</b>. Sea <b>X = número de alumnos del grupo que toma refresco</b>. a) P(X = 5). b) P(X ≥ 6). c) Media y desviación estándar.`,
      vis: () => barras(pr, pr.map((_, x) => String(x)), [5, 6, 7, 8], { c: '#1c7ed6', aria: 'Distribución binomial B(8, 0.6)', et: 'X ~ B(8, 0.6)', fmt: v => v < .01 ? v.toFixed(3) : f2(v) }),
      pasos: [
        ['d', '¿Es binomial?', '<ul class="mb-0 small"><li>n = 8 ensayos (alumnos) independientes.</li><li>Dos resultados: toma refresco (éxito) o no.</li><li>p = 0.6 igual para todos; q = 0.4.</li><li>X cuenta los éxitos. Entonces <b>X ~ B(8, 0.6)</b>.</li></ul>'],
        ['f', 'Fórmula', fd('P(X = x) = \\binom{n}{x} p^x q^{n - x}')],
        ['c', 'a) P(X = 5)', fd(`P(X = 5) = \\binom{8}{5} (0.6)^5 (0.4)^3 = 56 (0.07776)(0.064) = ${f4(pr[5])}`) + bb(8, .6, '5')],
        ['c', 'b) P(X ≥ 6)', fd(`P(X \\ge 6) = P(6) + P(7) + P(8) = ${f4(pr[6])} + ${f4(pr[7])} + ${f4(pr[8])} = ${f4(g6)}`)],
        ['c', 'c) Media y desviación', fd('\\mu = np = 8(0.6) = 4.8 \\qquad \\sigma^2 = npq = 8(0.6)(0.4) = 1.92') + fd(`\\sigma = \\sqrt{1.92} = ${f4(Math.sqrt(1.92))}`)],
        ['r', 'Respuesta', ans(`P(X = 5) ≈ ${f4(pr[5])} · P(X ≥ 6) ≈ ${f4(g6)} · μ = 4.8 alumnos, σ ≈ ${f4(Math.sqrt(1.92))}`)]
      ] };
  }
  /* 3 · Normal: gasto diario */
  P.nor = { tit: 'Normal: el gasto diario en el receso', enun: `Un estudio del año pasado, con todos los alumnos del plantel, encontró que el gasto diario en comida del receso es aproximadamente normal con <b>μ = 58 pesos</b> y <b>σ = 15 pesos</b>. Sea <b>X = gasto diario de un alumno (pesos)</b>. a) P(X > 80). b) P(40 ≤ X ≤ 70). c) ¿Cuánto gasta el 10 % que más gasta (percentil 90)?`,
    vis: () => campana(58, 15, 40, 70, { marcas: [[40, '40'], [70, '70'], [80, '80']], area: 'P(40 ≤ X ≤ 70) = 0.6730', et: 'gasto (pesos)', fx: x => String(Math.round(x)) }),
    pasos: [
      ['d', 'Datos', 'X ~ N(μ = 58, σ = 15). Para usar la tabla se estandariza.'],
      ['f', 'Estandarizar', fd('z = \\frac{x - \\mu}{\\sigma}')],
      ['c', 'a) P(X > 80)', fd('z = \\frac{80 - 58}{15} = 1.4667 \\approx 1.47') + fd('P(X > 80) = 1 - \\Phi(1.47) = 1 - 0.9292 = 0.0708') + zb(1.47)],
      ['c', 'b) P(40 ≤ X ≤ 70)', fd('z_1 = \\frac{40 - 58}{15} = -1.20 \\qquad z_2 = \\frac{70 - 58}{15} = 0.80') + fd('P = \\Phi(0.80) - \\Phi(-1.20) = 0.7881 - 0.1151 = 0.6730') + zb(.8, 'z = 0.80') + zb(-1.2, 'z = −1.20')],
      ['c', 'c) Percentil 90', 'Se busca el área 0.90 dentro de la tabla: z ≈ 1.28.' + fd('x = \\mu + z \\sigma = 58 + 1.28(15) = 77.20') + zb(1.28, 'z = 1.28')],
      ['r', 'Respuesta', ans('a) 0.0708 (cerca del 7 %) · b) 0.6730 (67 %) · c) el 10 % que más gasta gasta más de 77.20 pesos al día')]
    ] };
  /* 4 · Aproximación normal a la binomial */
  {
    const mu = 150 * .28, sd = Math.sqrt(150 * .28 * .72);
    P.apx = { tit: 'Aproximación normal: la fila de las tortas Tony', enun: `En la encuesta, el 28 % de los alumnos compró torta Tony (56 de 200). Un día pasan <b>150 alumnos</b> frente al puesto. Sea <b>X = número de esos alumnos que compra torta Tony</b>, con X ~ B(150, 0.28). Si el puesto prepara 49 tortas, ¿qué probabilidad hay de que <b>no le alcancen</b> (X ≥ 50)?`,
      vis: () => campana(mu, sd, 49.5, 1e9, { marcas: [[49.5, '49.5']], area: 'P(X ≥ 50) ≈ 0.0869', izq: 1, et: 'alumnos que compran', fx: x => String(Math.round(x)) }),
      pasos: [
        ['d', '¿Se puede aproximar?', fd('np = 150(0.28) = 42 \\ge 5 \\qquad nq = 150(0.72) = 108 \\ge 5') + nota('Sumar 101 términos binomiales a mano es impráctico: se usa la normal.')],
        ['f', 'Media y desviación de la binomial', fd(`\\mu = np = 42 \\qquad \\sigma = \\sqrt{npq} = \\sqrt{30.24} = ${f4(sd)}`)],
        ['c', 'Corrección por continuidad', 'X ≥ 50 en la binomial (discreta) se toma como X ≥ 49.5 en la normal (continua).' + fd(`z = \\frac{49.5 - 42}{${f4(sd)}} = 1.3639 \\approx 1.36`) + zb(1.36)],
        ['c', 'Área', fd('P(X \\ge 50) \\approx 1 - \\Phi(1.36) = 1 - 0.9131 = 0.0869')],
        ['v', 'Comprobación', 'La suma binomial exacta (con computadora) da 0.0879: la aproximación difiere en 0.001.'],
        ['r', 'Respuesta', ans('P(no alcanzan) ≈ 0.0869: unos 9 de cada 100 días faltarían tortas.')]
      ] };
  }
  /* 5 · Distribución de x̄ */
  P.dxm = { tit: 'Distribución muestral de x̄', enun: `Con los parámetros del año pasado (μ = 58, σ = 15), se toma una muestra aleatoria de <b>n = 36 alumnos</b>. Sea <b>x̄ = gasto medio de los 36 alumnos</b>. ¿Qué probabilidad hay de que x̄ sea mayor que 62 pesos?`,
    vis: () => campana(58, 2.5, 62, 1e9, { marcas: [[62, 'x̄ = 62']], area: 'P(x̄ > 62) = 0.0548', izq: 1, et: 'gasto medio x̄ (pesos)', fx: x => f2(x).replace(/\.?0+$/, '') }),
    pasos: [
      ['d', 'Teorema del límite central', 'Con n = 36 ≥ 30, x̄ es aproximadamente normal aunque el gasto individual no lo fuera.'],
      ['f', 'Media y error estándar de x̄', fd('\\mu_{\\bar{x}} = \\mu = 58 \\qquad \\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} = \\frac{15}{\\sqrt{36}} = 2.5')],
      ['c', 'Estandarizar', fd('z = \\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}} = \\frac{62 - 58}{2.5} = 1.60') + zb(1.6)],
      ['c', 'Área', fd('P(\\bar{x} > 62) = 1 - \\Phi(1.60) = 1 - 0.9452 = 0.0548')],
      ['r', 'Respuesta', ans('P(x̄ > 62) = 0.0548. Un alumno suelto gasta más de 62 con mucha más facilidad: los promedios varían menos que los datos.')]
    ] };
  /* 6 · Distribución de p̂ */
  {
    const sp = Math.sqrt(.6 * .4 / 200);
    P.dpp = { tit: 'Distribución muestral de p̂', enun: `Supón que la proporción real de alumnos que toman refresco es <b>p = 0.60</b>. En una muestra aleatoria de <b>n = 200</b>, sea <b>p̂ = proporción de la muestra que toma refresco</b>. ¿Qué probabilidad hay de que p̂ resulte menor que 0.55?`,
      vis: () => campana(.6, sp, -1e9, .55, { marcas: [[.55, 'p̂ = 0.55']], area: 'P(p̂ < 0.55) = 0.0749', et: 'proporción muestral p̂', fx: x => f2(x) }),
      pasos: [
        ['d', 'Condiciones', fd('np = 200(0.6) = 120 \\ge 5 \\qquad nq = 200(0.4) = 80 \\ge 5') + nota('p̂ es aproximadamente normal.')],
        ['f', 'Media y error estándar de p̂', fd(`\\mu_{\\hat{p}} = p = 0.6 \\qquad \\sigma_{\\hat{p}} = \\sqrt{\\frac{pq}{n}} = \\sqrt{\\frac{(0.6)(0.4)}{200}} = ${f4(sp)}`)],
        ['c', 'Estandarizar', fd(`z = \\frac{0.55 - 0.6}{${f4(sp)}} = -1.4434 \\approx -1.44`) + zb(-1.44)],
        ['c', 'Área', fd('P(\\hat{p} < 0.55) = \\Phi(-1.44) = 0.0749')],
        ['r', 'Respuesta', ans('P(p̂ < 0.55) ≈ 0.0749: obtener menos del 55 % sería raro (7.5 %) si de verdad p = 0.6.')]
      ] };
  }
  /* 7 · IC media */
  {
    const se = 16 / Math.sqrt(200), me = 1.96 * se;
    P.icm = { tit: 'Intervalo de confianza para la media', enun: `Este año, los 200 alumnos encuestados gastaron en promedio <b>x̄ = 61.2 pesos</b> con <b>s = 16 pesos</b>. Sea <b>X = gasto diario de un alumno</b>. Construye un intervalo del 95 % para el gasto medio μ de todos los alumnos del plantel.`,
      vis: () => intervalo(58.9825, 63.4175, 61.2, 52, 70, [[58, 'μ del año pasado = 58']], 'pesos'),
      pasos: [
        ['d', 'Datos', 'n = 200, x̄ = 61.2, s = 16, confianza 95 % → z<sub>α/2</sub> = 1.96 (área 0.975 en la tabla).' + zb(1.96, 'z = 1.96')],
        ['f', 'Fórmula', fd('\\bar{x} \\pm z_{\\alpha/2} \\frac{s}{\\sqrt{n}}')],
        ['c', 'Error estándar y margen', fd(`\\frac{16}{\\sqrt{200}} = ${f4(se)} \\qquad E = 1.96(${f4(se)}) = ${f4(me)}`)],
        ['c', 'Límites', fd(`61.2 - ${f4(me)} = ${f4(61.2 - me)} \\qquad 61.2 + ${f4(me)} = ${f4(61.2 + me)}`)],
        ['r', 'Interpretación', ans('Con 95 % de confianza, el gasto medio está entre 58.98 y 63.42 pesos.') + nota('El 58 del año pasado queda <b>fuera</b> (por poco): primera pista de que el gasto subió.')]
      ] };
  }
  /* 8 · IC proporción */
  {
    const p = .12, se = Math.sqrt(p * (1 - p) / 200), me = 1.96 * se;
    P.icp = { tit: 'Intervalo de confianza para la proporción', enun: `De los 200 encuestados, <b>24</b> compraron ensalada. Sea <b>X = número de alumnos que compran ensalada</b> y p̂ = X/n. a) Construye un intervalo del 95 % para la proporción p de todos los alumnos que compran ensalada. b) ¿Cuántos alumnos habría que encuestar para un margen de error de 0.03?`,
      vis: () => intervalo(.075, .165, .12, 0, .25, [], 'proporción', 2),
      pasos: [
        ['d', 'Proporción muestral', fd('\\hat{p} = \\frac{24}{200} = 0.12 \\qquad \\hat{q} = 0.88') + nota('n p̂ = 24 ≥ 5 y n q̂ = 176 ≥ 5.')],
        ['f', 'Fórmula', fd('\\hat{p} \\pm z_{\\alpha/2} \\sqrt{\\frac{\\hat{p} \\hat{q}}{n}}')],
        ['c', 'Margen', fd(`\\sqrt{\\frac{(0.12)(0.88)}{200}} = ${f4(se)} \\qquad E = 1.96(${f4(se)}) = ${f4(me)}`)],
        ['c', 'a) Intervalo', fd(`0.12 \\pm ${f4(me)} \\Rightarrow [${f4(.12 - me)}, \\; ${f4(.12 + me)}]`)],
        ['c', 'b) Tamaño de muestra', fd('n = \\frac{z^2 \\hat{p} \\hat{q}}{E^2} = \\frac{(1.96)^2 (0.12)(0.88)}{(0.03)^2} = 450.75') + 'Siempre se redondea hacia arriba: <b>n = 451</b>.'],
        ['r', 'Respuesta', ans('Entre el 7.5 % y el 16.5 % de los alumnos compra ensalada (95 %). Para E = 0.03 se necesitan 451 encuestas.')]
      ] };
  }
  /* 9 · Contraste para la media */
  P.hm = { tit: 'Contraste de hipótesis para la media', enun: `La cooperativa afirma que <b>el gasto medio subió</b> respecto al año pasado (μ = 58). Con la muestra de este año (n = 200, x̄ = 61.2, s = 16) y α = 0.05, ¿hay evidencia de que subió? Variable: <b>X = gasto diario de un alumno</b>; se contrasta <b>μ</b>.`,
    vis: () => campana(0, 1, 1.645, 1e9, { marcas: [[1.645, 'z crítico 1.645'], [2.83, 'z = 2.83']], area: 'Región de rechazo (α = 0.05)', izq: 1, et: 'z', fx: x => String(+x.toFixed(1)) }),
    pasos: [
      ['d', '1. Hipótesis', fd('H_0 : \\mu = 58 \\qquad H_1 : \\mu > 58') + nota('«Subió» → prueba de cola derecha.')],
      ['d', '2. Nivel de significancia', 'α = 0.05 → z crítico = 1.645 (área 0.95 a la izquierda).' + zb(1.645, 'z = 1.645')],
      ['f', '3. Estadístico de prueba', fd('z = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}')],
      ['c', 'Sustituir', fd('z = \\frac{61.2 - 58}{16 / \\sqrt{200}} = \\frac{3.2}{1.1314} = 2.8284 \\approx 2.83') + fd('valor\\text{-}p = 1 - \\Phi(2.83) = 1 - 0.9977 = 0.0023') + zb(2.83)],
      ['v', '4. Decisión', '2.83 > 1.645 (y valor-p = 0.0023 < 0.05): <b>se rechaza H<sub>0</sub></b>.'],
      ['r', '5. Conclusión en el contexto', ans('Hay evidencia suficiente (α = 0.05) de que el gasto medio en el receso subió respecto a 58 pesos.')]
    ] };
  /* 10 · Contraste para la proporción */
  {
    const s = Math.sqrt(.25 * .75 / 200);
    P.hp = { tit: 'Contraste de hipótesis para la proporción', enun: `El puesto de tortas Tony asegura que <b>más del 25 %</b> de los alumnos le compra. En la encuesta, 56 de 200 compraron torta Tony. Con α = 0.05, ¿la muestra respalda la afirmación? Variable: <b>X = número de alumnos que compra torta Tony</b>; se contrasta <b>p</b>.`,
      vis: () => campana(0, 1, 1.645, 1e9, { marcas: [[.98, 'z = 0.98'], [1.645, 'z crítico 1.645']], area: 'Región de rechazo (α = 0.05)', izq: 1, et: 'z', fx: x => String(+x.toFixed(1)) }),
      pasos: [
        ['d', '1. Hipótesis', fd('H_0 : p = 0.25 \\qquad H_1 : p > 0.25') + nota('La afirmación («más del 25 %») va en H<sub>1</sub>.')],
        ['d', '2. Nivel de significancia', 'α = 0.05 → z crítico = 1.645 (cola derecha).'],
        ['f', '3. Estadístico de prueba', fd('z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0 q_0 / n}}')],
        ['c', 'Sustituir', fd(`\\hat{p} = \\frac{56}{200} = 0.28 \\qquad \\sqrt{\\frac{(0.25)(0.75)}{200}} = ${f4(s)}`) + fd(`z = \\frac{0.28 - 0.25}{${f4(s)}} = 0.9798 \\approx 0.98`) + fd('valor\\text{-}p = 1 - \\Phi(0.98) = 1 - 0.8365 = 0.1635') + zb(.98)],
        ['v', '4. Decisión', '0.98 < 1.645 (valor-p = 0.1635 > 0.05): <b>no se rechaza H<sub>0</sub></b>.'],
        ['r', '5. Conclusión en el contexto', ans('La muestra no da evidencia suficiente de que más del 25 % compre torta Tony.') + nota('«No se rechaza» no prueba que p = 0.25: el 28 % observado puede deberse al azar del muestreo.')]
      ] };
  }
  function intervalo(a, b, c, x0, x1, marcas, et, dec = 2) {
    const W = 460, H = 110, l = 16, r = 16, sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), y = 56, fm = v => (+v).toFixed(dec);
    let s = `<line x1="${l}" x2="${W - r}" y1="${y + 26}" y2="${y + 26}" stroke="#94a3b8"/>`;
    for (let k = 0; k <= 4; k++) { const x = x0 + (x1 - x0) * k / 4; s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${y + 26}" y2="${y + 30}" stroke="#64748b"/><text x="${sx(x)}" y="${y + 42}" text-anchor="middle" font-size="10" fill="#475569">${fm(x)}</text>`; }
    s += `<rect x="${sx(a)}" y="${y - 8}" width="${sx(b) - sx(a)}" height="16" rx="8" fill="#e7f1fb" stroke="#1c7ed6" stroke-width="2"/><circle cx="${sx(c)}" cy="${y}" r="6" fill="#e03131"/><text x="${sx(a)}" y="${y - 14}" text-anchor="middle" font-size="11" font-weight="800" fill="#1c7ed6">${fm(a)}</text><text x="${sx(b)}" y="${y - 14}" text-anchor="middle" font-size="11" font-weight="800" fill="#1c7ed6">${fm(b)}</text><text x="${sx(c)}" y="${y - 14}" text-anchor="middle" font-size="11" font-weight="800" fill="#e03131">${fm(c)}</text>`;
    marcas.forEach(([x, t]) => { s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${y - 30}" y2="${y + 26}" stroke="#0f172a" stroke-dasharray="4 3"/><text x="${sx(x) - 4}" y="${y - 32}" text-anchor="end" font-size="10" font-weight="700" fill="#0f172a">${t}</text>`; });
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Intervalo de confianza de ${fm(a)} a ${fm(b)} ${et}">${s}</svg>`;
  }

  /* ===================== Reproductor de pasos ===================== */
  const ST = {};
  function probR(id) {
    const el = document.getElementById('p-' + id); if (!el) return; const p = P[id], k = ST[id] ?? 1, tot = p.pasos.length;
    el.innerHTML = `<div class="row g-3"><div class="col-lg-6"><div class="ex-card h-100"><div class="fw-bold mb-1"><i class="bi bi-pencil-square me-1"></i>${p.tit}</div><p class="mb-0">${p.enun}</p></div></div><div class="col-lg-6"><div class="ax-vis">${p.vis()}</div></div></div>`
      + `<div class="ax-dots" role="group" aria-label="Pasos">${p.pasos.map((s, i) => `<button type="button" class="${i < k ? 'on' : ''}" data-a="axGo" data-p="${id}" data-v="${i + 1}" title="${s[1]}">${i + 1}</button>`).join('')}</div>`
      + `<div class="ax-pasos">${p.pasos.slice(0, k).map((s, i) => stk(i + 1, s[0], s[1], s[2])).join('')}</div>`
      + `<div class="d-flex flex-wrap gap-2 align-items-center mt-2"><button type="button" class="btn btn-sm btn-dark rounded-pill" data-a="axSig" data-p="${id}" ${k >= tot ? 'disabled' : ''}>Siguiente paso <i class="bi bi-chevron-right"></i></button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-a="axGo" data-p="${id}" data-v="${tot}"><i class="bi bi-list-check me-1"></i>Mostrar todo</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-a="axGo" data-p="${id}" data-v="1"><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar</button><span class="small text-muted ms-auto">Paso ${k} de ${tot}</span></div>`;
  }
  ACT.axSig = el => { const id = el.dataset.p; ST[id] = Math.min(P[id].pasos.length, (ST[id] ?? 1) + 1); probR(id); };
  ACT.axGo = el => { ST[el.dataset.p] = +el.dataset.v; probR(el.dataset.p); };
  ACT.axZ = el => openTable([+el.dataset.z]);
  ACT.axTodos = () => { Object.keys(P).forEach(id => { ST[id] = P[id].pasos.length; probR(id); }); };
  RENDERS.push(() => Object.keys(P).forEach(probR));

  /* ===================== Modal: tabla binomial ===================== */
  const BM = { n: 8, p: .6, xs: [] }, PS = [.05, .1, .15, .2, .25, .28, .3, .4, .5, .6, .7, .75, .8, .9, .95];
  function binR() {
    $('#bm-n').innerHTML = Array.from({ length: 20 }, (_, i) => `<option ${i + 1 === BM.n ? 'selected' : ''}>${i + 1}</option>`).join('');
    $('#bm-p').innerHTML = PS.map(p => `<option value="${p}" ${p === BM.p ? 'selected' : ''}>${p}</option>`).join('');
    let F = 0; const rows = Array.from({ length: BM.n + 1 }, (_, x) => { const v = bp(BM.n, BM.p, x); F += v; return `<tr class="${BM.xs.includes(x) ? 'cur' : ''}"><td>${x}</td><td>${C(BM.n, x)}</td><td>${v.toFixed(4)}</td><td>${Math.min(1, F).toFixed(4)}</td><td>${Math.max(0, 1 - F + v).toFixed(4)}</td></tr>`; });
    $('#bm-body').innerHTML = `<table class="ntb ft"><tr><th>x</th><th>C(n, x)</th><th>P(X = x)</th><th>P(X ≤ x)</th><th>P(X ≥ x)</th></tr>${rows.join('')}</table>`;
    $('#bm-info').innerHTML = `X ~ B(${BM.n}, ${BM.p}) · μ = np = ${f4(BM.n * BM.p)} · σ = √(npq) = ${f4(Math.sqrt(BM.n * BM.p * (1 - BM.p)))}`;
  }
  ACT.axB = el => { BM.n = +el.dataset.n; BM.p = +el.dataset.p; BM.xs = String(el.dataset.x || '').split(',').filter(Boolean).map(Number); binR(); bootstrap.Modal.getOrCreateInstance($('#binModal')).show(); };
  ACT.binOpen = () => { BM.xs = []; binR(); bootstrap.Modal.getOrCreateInstance($('#binModal')).show(); };
  document.addEventListener('change', e => { if (e.target.id === 'bm-n') { BM.n = +e.target.value; BM.xs = []; binR(); } if (e.target.id === 'bm-p') { BM.p = +e.target.value; BM.xs = []; binR(); } });

  /* ===================== El caso: gráfica de compras ===================== */
  RENDERS.push(() => {
    const el = $('#ax-compra'); if (!el) return; const tot = D.N;
    el.innerHTML = D.compra.map(c => `<div class="ax-row"><span class="ax-lab">${c[0]}</span><span class="ax-bar"><i style="width:${c[1] / tot * 100}%;background:${c[2]}"></i></span><b>${c[1]}</b><span class="small text-muted">${(c[1] / tot * 100).toFixed(0)} %</span></div>`).join('');
  });

  /* ===================== Unidad 3: ¿estimar o contrastar? ===================== */
  const TQ = [
    ['¿Cuánto gasta en promedio un alumno del plantel?', 'e', 'Se pide un valor: estimación (puntual x̄ o por intervalo).'],
    ['La cooperativa dice que el gasto subió. ¿Es cierto?', 'h', 'Hay una afirmación sobre μ que revisar: contraste de hipótesis.'],
    ['¿Qué porcentaje de alumnos compra ensalada?', 'e', 'Se pide un valor de p: estimación.'],
    ['Las tortas Tony aseguran que más del 25 % les compra.', 'h', 'Afirmación sobre p: contraste de hipótesis.']
  ], TR = {};
  function tqR() { const el = $('#ax-tq'); if (!el) return;
    el.innerHTML = TQ.map((q, i) => { const r = TR[i]; return `<div class="col-md-6"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${['#7048e8', '#1c7ed6', '#2f9e44', '#e8590c'][i]}"><div class="small fw-bold mb-2">${q[0]}</div><div class="d-flex flex-wrap gap-1">${[['e', 'Estimar', '#1c7ed6'], ['h', 'Contrastar', '#7048e8']].map(o => `<button type="button" class="est-opt ${r === undefined ? '' : o[0] === q[1] ? 'ok' : r === o[0] ? 'mal' : ''}" style="--c:${o[2]}" data-a="tqA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb">${q[2]}</div>`}</div></div>`; }).join(''); }
  ACT.tqA = el => { TR[el.dataset.i] = el.dataset.v; tqR(); };
  RENDERS.push(tqR);

  /* ===================== Manual y formulario ===================== */
  MOTOR.manual = () => [
    { k: 'fdp', cat: 'u1', t: 'FDP, esperanza y varianza', c: '#2f9e44', def: 'La FDP asigna a cada valor de una variable aleatoria discreta su probabilidad; las probabilidades suman 1.', thm: ['E(X) es el promedio a largo plazo.'], f: ['E(X) = \\sum x \\, P(x)', 'Var(X) = \\sum x^2 P(x) - [E(X)]^2'], use: 'Construye la tabla x, P(x), x·P(x), x²·P(x) y suma.', ex: () => 'Refrescos al día: E(X) = 0.87, Var(X) = 0.7531.' },
    { k: 'bin', cat: 'u1', t: 'Distribución binomial', c: '#2f9e44', def: 'Cuenta los éxitos en n ensayos independientes con la misma probabilidad p.', thm: ['μ = np, σ² = npq.'], f: ['P(X = x) = \\binom{n}{x} p^x q^{n - x}', '\\mu = np \\qquad \\sigma = \\sqrt{npq}'], use: 'Verifica las cuatro condiciones antes de usarla.', ex: () => 'B(8, 0.6): P(X = 5) = 0.2787.' },
    { k: 'nor', cat: 'u1', t: 'Distribución normal y estandarización', c: '#2f9e44', def: 'Variable continua con curva en forma de campana, simétrica respecto a μ.', thm: ['Z = (X − μ)/σ tiene media 0 y σ = 1.'], f: ['z = \\frac{x - \\mu}{\\sigma}', 'x = \\mu + z \\sigma'], use: 'Estandariza y busca el área en la tabla Z.', ex: () => 'N(58, 15): P(X > 80) = 0.0708.' },
    { k: 'apx', cat: 'u1', t: 'Aproximación normal a la binomial', c: '#2f9e44', def: 'Si np ≥ 5 y nq ≥ 5, la binomial se aproxima con N(np, √(npq)).', thm: ['Se corrige por continuidad: ±0.5.'], f: ['z = \\frac{(x \\pm 0.5) - np}{\\sqrt{npq}}'], use: 'Para n grande, cuando sumar términos binomiales es impráctico.', ex: () => 'B(150, 0.28): P(X ≥ 50) ≈ 0.0869.' },
    { k: 'dxm', cat: 'u2', t: 'Distribución muestral de x̄', c: '#1c7ed6', def: 'Distribución de las medias de todas las muestras de tamaño n.', thm: ['Teorema del límite central: con n ≥ 30, x̄ es aproximadamente normal.'], f: ['\\mu_{\\bar{x}} = \\mu \\qquad \\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}', 'z = \\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}}'], use: 'Para probabilidades sobre un promedio muestral.', ex: () => 'n = 36: σ de x̄ = 2.5; P(x̄ > 62) = 0.0548.' },
    { k: 'dpp', cat: 'u2', t: 'Distribución muestral de p̂', c: '#1c7ed6', def: 'Distribución de las proporciones muestrales p̂ = x/n.', thm: ['Si np ≥ 5 y nq ≥ 5, p̂ es aproximadamente normal.'], f: ['\\mu_{\\hat{p}} = p \\qquad \\sigma_{\\hat{p}} = \\sqrt{\\frac{pq}{n}}'], use: 'Para probabilidades sobre una proporción muestral.', ex: () => 'p = 0.6, n = 200: P(p̂ < 0.55) = 0.0749.' },
    { k: 'icm', cat: 'u3', t: 'Intervalo de confianza para μ', c: '#7048e8', def: 'Rango de valores que contiene a μ con un nivel de confianza dado.', thm: ['A mayor confianza o menor n, intervalo más ancho.'], f: ['\\bar{x} \\pm z_{\\alpha/2} \\frac{s}{\\sqrt{n}}'], use: 'z = 1.645 (90 %), 1.96 (95 %), 2.576 (99 %).', ex: () => 'Gasto: [58.98, 63.42] al 95 %.' },
    { k: 'icp', cat: 'u3', t: 'Intervalo para p y tamaño de muestra', c: '#7048e8', def: 'Rango de valores que contiene a p con un nivel de confianza dado.', thm: ['El tamaño se redondea hacia arriba.'], f: ['\\hat{p} \\pm z_{\\alpha/2} \\sqrt{\\frac{\\hat{p} \\hat{q}}{n}}', 'n = \\frac{z^2 \\hat{p} \\hat{q}}{E^2}'], use: 'Revisa n p̂ ≥ 5 y n q̂ ≥ 5.', ex: () => 'Ensalada: [0.075, 0.165]; para E = 0.03, n = 451.' },
    { k: 'hip', cat: 'u3', t: 'Contraste de hipótesis', c: '#7048e8', def: 'Procedimiento para decidir, con los datos de una muestra, si se rechaza una afirmación sobre un parámetro.', thm: ['Cinco pasos: hipótesis, α, estadístico, decisión y conclusión.', 'Se rechaza H₀ si el estadístico cae en la región crítica (o valor-p < α).'], f: ['z = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}', 'z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0 q_0 / n}}'], use: 'H₁ va de acuerdo con la sospecha: «más» (cola derecha), «menos» (izquierda), «distinto» (dos colas).', ex: () => 'Gasto: z = 2.83 → se rechaza H₀. Tortas Tony: z = 0.98 → no se rechaza.' }
  ];
})();
