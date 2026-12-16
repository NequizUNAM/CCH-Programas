/* EST1-U2-T02 · Relación entre dos variables cualitativas. Usa js/labs/est/motor-est.js.
   Datos reales del Titanic: Dawson (1995), también en R datasets::Titanic (2 201 personas). */
(() => {
  MOTOR.clave = 'est1-22';
  const CT = [
    { t: 'Clase × supervivencia', c: '#7048e8', fv: 'Clase', filas: ['1.ª clase', '2.ª clase', '3.ª clase', 'Tripulación'], cols: ['Sobrevivió', 'No sobrevivió'], n: [[203, 122], [118, 167], [178, 528], [212, 673]] },
    { t: 'Sexo × supervivencia', c: '#c2255c', fv: 'Sexo', filas: ['Hombre', 'Mujer'], cols: ['Sobrevivió', 'No sobrevivió'], n: [[367, 1364], [344, 126]] },
    { t: 'Edad × supervivencia', c: '#1c7ed6', fv: 'Edad', filas: ['Niño o niña', 'Adulto'], cols: ['Sobrevivió', 'No sobrevivió'], n: [[57, 52], [654, 1438]] }
  ];
  const COLC = ['#2f9e44', '#e03131', '#1c7ed6', '#f08c00'];
  const MODOS = [['f', 'Frecuencias', '#0f172a'], ['t', '% del total', '#7048e8'], ['r', '% por fila', '#2f9e44'], ['c', '% por columna', '#e8590c']];
  const S = { i: 0, m: 'f', anim: true, g: 'mult' };
  const tot = T => { const fr = T.n.map(r => r.reduce((a, b) => a + b, 0)), fc = T.cols.map((_, j) => T.n.reduce((a, r) => a + r[j], 0)); return { fr, fc, N: fr.reduce((a, b) => a + b, 0) }; };
  const p1 = v => (v * 100).toFixed(1) + ' %';

  /* ===================== 1. Tabla de contingencia ===================== */
  function tabla(T, m, anim) {
    const { fr, fc, N } = tot(T), val = (x, i, j) => m === 'f' ? x : m === 't' ? p1(x / N) : m === 'r' ? p1(x / fr[i]) : p1(x / fc[j]);
    let h = `<thead><tr><th>${T.fv}</th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>Total</th></tr></thead><tbody>`;
    T.n.forEach((r, i) => { h += `<tr><th>${T.filas[i]}</th>${r.map((x, j) => `<td class="${anim ? 'on' : ''}" style="--ci:${j};--ri:${i};color:${COLC[j]};font-weight:700">${val(x, i, j)}${m !== 'f' ? `<span class="sub">${x}</span>` : ''}</td>`).join('')}<td class="tot">${m === 'f' ? fr[i] : m === 'r' ? '100 %' : m === 't' ? p1(fr[i] / N) : p1(fr[i] / N)}</td></tr>`; });
    h += `<tr class="tot"><th>Total</th>${fc.map((x, j) => `<td>${m === 'f' ? x : m === 'c' ? '100 %' : p1(x / N)}</td>`).join('')}<td>${m === 'f' ? N : '100 %'}</td></tr></tbody>`;
    return h;
  }
  function s1R() {
    const T = CT[S.i], { fr, fc, N } = tot(T), x = T.n[0][0];
    $('#ct-tabs').innerHTML = CT.map((t, i) => `<button style="--c:${t.c}" class="${i === S.i ? 'on' : ''}" data-a="ctT" data-v="${i}">${t.t}</button>`).join('');
    $('#ct-modo').innerHTML = MODOS.map(m => `<button style="--c:${m[2]}" class="${S.m === m[0] ? 'on' : ''}" data-a="ctM" data-v="${m[0]}">${m[1]}</button>`).join('');
    $('#ct-tbl').innerHTML = tabla(T, S.m, S.anim); S.anim = false;
    $('#ct-src').innerHTML = 'Fuente: Dawson (1995), <i>Journal of Statistics Education</i> 3(3). Total de personas a bordo: 2 201.' + (S.m === 'c' ? ' En el último renglón de cada columna, «Total» es el porcentaje marginal de la fila.' : '');
    const P = {
      f: [stk(1, 'd', 'Cada celda cuenta personas', `${T.filas[0]} y ${T.cols[0].toLowerCase()}: <b>${x}</b> personas.`), stk(2, 'c', 'Totales marginales', `Fila «${T.filas[0]}»: ${T.n[0].join(' + ')} = ${fr[0]}. Columna «${T.cols[0]}»: ${T.n.map(r => r[0]).join(' + ')} = ${fc[0]}.`), stk(3, 'v', 'Comprobar', `La suma de todos los totales de fila y la de los de columna dan N = ${N}.`)],
      t: [stk(1, 'f', 'Porcentaje del total', fd('\\frac{\\text{celda}}{N} \\cdot 100')), stk(2, 'c', 'Sustituir', fd(`\\frac{${x}}{${N}} \\cdot 100 = ${(x / N * 100).toFixed(1)}\\,\\%`)), stk(3, 'v', 'Interpretar', `${(x / N * 100).toFixed(1)} % de <b>todas</b> las personas a bordo eran de «${T.filas[0]}» y ${T.cols[0].toLowerCase()}.`)],
      r: [stk(1, 'f', 'Porcentaje por fila (dentro de cada grupo)', fd('\\frac{\\text{celda}}{\\text{total de su fila}} \\cdot 100')), stk(2, 'c', 'Sustituir', fd(`\\frac{${x}}{${fr[0]}} \\cdot 100 = ${(x / fr[0] * 100).toFixed(1)}\\,\\%`)), stk(3, 'v', 'Interpretar', `De las personas de «${T.filas[0]}», ${(x / fr[0] * 100).toFixed(1)} % ${T.cols[0].toLowerCase()}. Es el porcentaje que permite <b>comparar grupos</b>.`)],
      c: [stk(1, 'f', 'Porcentaje por columna', fd('\\frac{\\text{celda}}{\\text{total de su columna}} \\cdot 100')), stk(2, 'c', 'Sustituir', fd(`\\frac{${x}}{${fc[0]}} \\cdot 100 = ${(x / fc[0] * 100).toFixed(1)}\\,\\%`)), stk(3, 'v', 'Interpretar', `De quienes ${T.cols[0].toLowerCase()}, ${(x / fc[0] * 100).toFixed(1)} % eran de «${T.filas[0]}».`)]
    };
    $('#ct-pasos').innerHTML = P[S.m].join('');
    math($('#ct-pasos'));
  }
  ACT.ctT = el => { S.i = +el.dataset.v; S.anim = true; renderAll(); };
  ACT.ctM = el => { S.m = el.dataset.v; S.anim = true; s1R(); };
  ACT.ctAnim = () => { S.anim = true; s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Barras múltiples y con subdivisiones ===================== */
  function barras(T, modo) {
    const { fr } = tot(T), G = T.filas.length, K = T.cols.length, mx = Math.max(...T.n.flat());
    const y1 = modo === 'mult' ? mx * 1.15 : modo === 'apil' ? Math.max(...fr) * 1.1 : 1;
    const c = CH({ x0: 0, x1: G, y1, H: 290, l: 54, b: 52 });
    let s = c.yax(tickSet(0, y1, modo === 'pct' ? .25 : niceStep(y1, 5)), v => modo === 'pct' ? (v * 100) + ' %' : v);
    T.n.forEach((r, i) => {
      const x0 = c.sx(i + .12), W = c.sx(i + .88) - x0; let acc = 0;
      r.forEach((x, j) => {
        if (modo === 'mult') { const w = W / K, h = c.sy(0) - c.sy(x); s += `<rect class="est-grow" style="--d:${(i * K + j) * .06}s" x="${x0 + j * w + 2}" y="${c.sy(x)}" width="${w - 4}" height="${h}" rx="3" fill="${COLC[j]}"><title>${T.filas[i]} · ${T.cols[j]}: ${x}</title></rect><text x="${x0 + j * w + w / 2}" y="${c.sy(x) - 4}" text-anchor="middle" font-size="11" font-weight="800" fill="${COLC[j]}">${x}</text>`; }
        else { const v = modo === 'pct' ? x / fr[i] : x, y = c.sy(acc + v), h = c.sy(acc) - y; s += `<rect class="est-grow" style="--d:${i * .12}s" x="${x0}" y="${y}" width="${W}" height="${h}" fill="${COLC[j]}" opacity=".9"><title>${T.filas[i]} · ${T.cols[j]}: ${x}</title></rect>${h > 16 ? `<text x="${x0 + W / 2}" y="${y + h / 2 + 4}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#fff">${modo === 'pct' ? p1(v) : x}</text>` : ''}`; acc += v; }
      });
      s += `<text x="${x0 + W / 2}" y="${c.sy(0) + 16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${T.filas[i]}</text>`;
    });
    s += `<g font-size="11" font-weight="700">${T.cols.map((k, j) => `<rect x="${c.l + j * 130}" y="${c.H - 16}" width="12" height="12" fill="${COLC[j]}"/><text x="${c.l + 16 + j * 130}" y="${c.H - 6}">${k}</text>`).join('')}</g>`;
    return c.svg(s);
  }
  function s2R() {
    const T = CT[S.i];
    $('#gr-modo').innerHTML = [['mult', 'Barras múltiples', '#1c7ed6'], ['apil', 'Subdivididas (frecuencias)', '#e8590c'], ['pct', 'Subdivididas al 100 %', '#2f9e44']].map(m => `<button style="--c:${m[2]}" class="${S.g === m[0] ? 'on' : ''}" data-a="grM" data-v="${m[0]}">${m[1]}</button>`).join('');
    $('#gr-chart').innerHTML = barras(T, S.g);
    const { fr } = tot(T), big = fr.indexOf(Math.max(...fr)), ps = T.n.map((r, i) => r[0] / fr[i]), hi = ps.indexOf(Math.max(...ps));
    $('#gr-info').innerHTML = S.g === 'mult' ? `<b>Barras múltiples.</b> Comparan <b>frecuencias</b>. Cuidado: «${T.filas[big]}» tiene las barras más altas en parte porque es el grupo más grande (${fr[big]} personas).`
      : S.g === 'apil' ? `<b>Subdivididas con frecuencias.</b> La altura total es el tamaño de cada grupo; las partes, cuántos ${T.cols[0].toLowerCase()} o no. Es difícil comparar proporciones si los grupos son de tamaños distintos.`
      : `<b>Subdivididas al 100 %.</b> Todas las barras miden lo mismo: se comparan <b>porcentajes</b>. El mayor porcentaje de supervivencia fue en «${T.filas[hi]}» (${p1(ps[hi])}). Es la mejor gráfica para ver si hay relación.`;
  }
  ACT.grM = el => { S.g = el.dataset.v; s2R(); };
  RENDERS.push(s2R);

  /* ===================== 3. Comparar porcentajes contra «sin relación» ===================== */
  function s3R() {
    const T = CT[S.i], { fr, fc, N } = tot(T), pg = fc[0] / N, ps = T.n.map((r, i) => r[0] / fr[i]);
    const c = CH({ x0: 0, x1: T.filas.length, y1: 1, H: 260, l: 48 }); let s = c.yax([0, .25, .5, .75, 1], v => (v * 100) + ' %');
    ps.forEach((p, i) => { const x = c.sx(i + .22), w = c.sx(i + .78) - x; s += `<rect class="est-grow" style="--d:${i * .12}s" x="${x}" y="${c.sy(p)}" width="${w}" height="${c.sy(0) - c.sy(p)}" rx="4" fill="${p > pg ? '#2f9e44' : '#e03131'}" opacity=".85"/><text x="${x + w / 2}" y="${c.sy(p) - 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#0f172a">${p1(p)}</text><text x="${x + w / 2}" y="${c.sy(0) + 16}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">${T.filas[i]}</text>`; });
    s += `<line x1="${c.l}" x2="${c.W - c.r}" y1="${c.sy(pg)}" y2="${c.sy(pg)}" stroke="#0f172a" stroke-width="2" stroke-dasharray="7 5"/>` + c.txt(c.l + 6, c.sy(pg) - 6, `general: ${p1(pg)}`, 'cap', 'start');
    $('#as-chart').innerHTML = c.svg(s);
    const e0 = fr[0] * fc[0] / N, dif = Math.max(...ps) - Math.min(...ps);
    $('#as-info').innerHTML = stk(1, 'd', 'Porcentaje general', `${fc[0]} de ${N} sobrevivieron: ${p1(pg)}. Es la línea punteada.`)
      + stk(2, 'f', 'Si no hubiera relación', `Cada grupo tendría ese mismo porcentaje. La frecuencia esperada de una celda sería ${fi('E = \\frac{\\text{total fila} \\cdot \\text{total columna}}{N}')}`)
      + stk(3, 'c', 'Ejemplo: ' + T.filas[0], fd(`E = \\frac{${fr[0]} \\cdot ${fc[0]}}{${N}} = ${e0.toFixed(1)} \\quad \\text{(observado: ${T.n[0][0]})}`))
      + stk(4, 'r', 'Conclusión', `Los porcentajes por grupo van de ${p1(Math.min(...ps))} a ${p1(Math.max(...ps))} (diferencia de ${(dif * 100).toFixed(1)} puntos): ${dif > .1 ? '<b>hay una asociación clara</b> entre ' + T.fv.toLowerCase() + ' y supervivencia.' : 'la diferencia es pequeña.'}`);
    math($('#as-info'));
  }
  RENDERS.push(s3R);

  /* ===================== 4. Inferencias informales ===================== */
  const IT = [
    ['Las mujeres a bordo sobrevivieron en mayor proporción que los hombres (73.2 % contra 21.2 %).', 'v', '344/470 = 73.2 % y 367/1 731 = 21.2 %: es una comparación de porcentajes por fila, válida para quienes iban a bordo.'],
    ['Como sobrevivieron más hombres (367) que mujeres (344), los hombres tuvieron más probabilidad de salvarse.', 'n', 'Compara frecuencias de grupos de tamaño muy distinto (1 731 hombres y 470 mujeres). Hay que comparar porcentajes.'],
    ['Viajar en primera clase <i>causó</i> que las personas sobrevivieran.', 'r', 'Hay asociación, pero la tabla no prueba causa. Influyeron otras variables: la ubicación de los camarotes, el acceso a los botes, el sexo y la edad.'],
    ['En el Titanic, la clase y la supervivencia estaban asociadas.', 'v', 'Los porcentajes de supervivencia por clase son muy distintos (62.5 %, 41.4 %, 25.2 % y 24.0 %).'],
    ['En cualquier naufragio, las mujeres sobreviven más que los hombres.', 'r', 'Es una generalización más allá de los datos: solo tenemos el caso del Titanic (con la norma de «mujeres y niños primero»).'],
    ['La tripulación fue el grupo con menor porcentaje de supervivencia.', 'v', '212/885 = 24.0 %, un poco menos que la tercera clase (25.2 %).']
  ];
  const EV = { v: ['Válida', '#2f9e44'], n: ['No válida', '#e03131'], r: ['Con reservas', '#f08c00'] }, RS = {};
  function s4R() {
    $('#if-items').innerHTML = IT.map((it, i) => { const r = RS[i]; return `<div class="col-md-6"><div class="est-q ${r === undefined ? '' : r === it[1] ? 'ok' : 'mal'}" style="--c:#7048e8"><div class="small fw-bold mb-2">${i + 1}. ${it[0]}</div><div class="d-flex flex-wrap gap-1">${Object.keys(EV).map(k => `<button type="button" class="est-opt ${r === undefined ? '' : k === it[1] ? 'ok' : r === k ? 'mal' : ''}" style="--c:${EV[k][1]}" data-a="ifA" data-i="${i}" data-v="${k}">${EV[k][0]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb"><b>${r === it[1] ? '¡Bien!' : 'Respuesta: ' + EV[it[1]][0] + '.'}</b> ${it[2]}</div>`}</div></div>`; }).join('');
  }
  ACT.ifA = el => { RS[el.dataset.i] = el.dataset.v; s4R(); };
  RENDERS.push(s4R);

  /* ===================== 5. Tu propia tabla (ejemplo guardado en localStorage) ===================== */
  const KEY = 'nequiz:ej:EST1-U2-T02-EJ01';
  let TU = null; try { TU = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* sin almacenamiento */ }
  if (!TU || !TU.n) TU = { fv: 'Turno', filas: ['Matutino', 'Vespertino'], cols: ['Trabaja', 'No trabaja'], n: [[6, 29], [14, 21]] };
  const guarda = () => { try { localStorage.setItem(KEY, JSON.stringify(TU)); } catch (e) { /* sin almacenamiento */ } };
  function tuEd() {
    const inp = (v, a, w) => `<input class="form-control form-control-sm text-center" style="min-width:${w}" value="${escH(v)}" data-in="tuE" ${a}>`;
    $('#tu-ed').innerHTML = `<div class="table-responsive"><table class="ctg"><thead><tr><th>${inp(TU.fv, 'data-k="fv"', '6rem')}</th>${TU.cols.map((c, j) => `<th>${inp(c, `data-k="c" data-j="${j}"`, '6rem')}</th>`).join('')}</tr></thead><tbody>`
      + TU.filas.map((f, i) => `<tr><th>${inp(f, `data-k="f" data-i="${i}"`, '6rem')}</th>${TU.n[i].map((x, j) => `<td>${inp(x, `data-k="n" data-i="${i}" data-j="${j}" type="number" min="0"`, '4rem')}</td>`).join('')}</tr>`).join('') + '</tbody></table></div><div class="small text-muted">Datos de ejemplo ilustrativos: cámbialos por los de tu encuesta.</div>';
  }
  function tuR() {
    const T = { filas: TU.filas, cols: TU.cols, n: TU.n.map(r => r.map(x => Math.max(0, +x || 0))) }, { fr } = tot(T);
    if (fr.some(v => !v)) { $('#tu-chart').innerHTML = ''; $('#tu-info').innerHTML = 'Cada fila necesita al menos un dato.'; return; }
    $('#tu-chart').innerHTML = barras(T, 'pct');
    const ps = T.n.map((r, i) => r[0] / fr[i]), d = Math.abs(ps[0] - ps[1]) * 100;
    $('#tu-info').innerHTML = `«${escH(TU.cols[0])}»: ${TU.filas.map((f, i) => `${escH(f)} ${p1(ps[i])}`).join(' · ')}. Diferencia de ${d.toFixed(1)} puntos: ${d >= 10 ? 'los grupos parecen comportarse distinto (<b>posible asociación</b>).' : 'los porcentajes son parecidos (<b>poca o ninguna asociación</b>).'} Recuerda que con una muestra pequeña la diferencia puede deberse al azar.`;
  }
  INP.tuE = el => { const k = el.dataset.k, i = +el.dataset.i, j = +el.dataset.j; if (k === 'fv') TU.fv = el.value; else if (k === 'c') TU.cols[j] = el.value; else if (k === 'f') TU.filas[i] = el.value; else TU.n[i][j] = el.value; guarda(); tuR(); };
  RENDERS.push(() => { if (!$('#tu-ed').children.length) tuEd(); tuR(); });

  MOTOR.manual = () => [
    { k: 'ctg', t: 'Tabla de contingencia', c: '#7048e8', def: 'Tabla de doble entrada que cuenta los elementos de cada combinación de categorías de dos variables cualitativas.', thm: ['Para comparar grupos se usan los <b>porcentajes por fila</b> (o por columna), no las frecuencias.', 'Si no hay relación, los porcentajes por fila son iguales al porcentaje general.'], f: ['\\%_{\\text{fila}} = \\frac{\\text{celda}}{\\text{total de la fila}} \\cdot 100', 'E = \\frac{\\text{total fila} \\cdot \\text{total columna}}{N}'], use: 'Pon en las filas la variable que define los grupos que quieres comparar y calcula porcentajes por fila.', ex: () => '1.ª clase: 203/325 = 62.5 % sobrevivió; 3.ª clase: 178/706 = 25.2 %.' },
    { k: 'gra', t: 'Barras múltiples y subdivididas', c: '#2f9e44', def: 'Gráficas para dos variables cualitativas: barras agrupadas por categoría o barras divididas en partes.', thm: ['Las subdivididas al 100 % permiten comparar grupos de distinto tamaño.'], f: [], use: 'Elige barras al 100 % cuando los grupos tienen tamaños muy distintos.', ex: () => 'Hombres 1 731 y mujeres 470: compara 21.2 % contra 73.2 %.' }
  ];
})();
