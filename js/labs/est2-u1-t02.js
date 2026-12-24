/* EST2-U1-T02 · Distribución binomial. Usa js/labs/est/motor-est.js (pmf, comb, CH, kpi, stk, fd, math…). */
(() => {
  MOTOR.clave = 'est2-12';
  MOTOR.formCats = [['b', 'Básico', '#2f9e44'], ['m', 'El modelo', '#1c7ed6'], ['a', 'Aplicaciones', '#e8590c']];
  MOTOR.grupos = [['b', 'Básico', '#2f9e44', 'bi-1-circle-fill'], ['m', 'El modelo', '#1c7ed6', 'bi-diagram-3-fill'], ['p', 'Pascal', '#f08c00', 'bi-triangle-fill'], ['a', 'Aplicaciones', '#e8590c', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  const n4 = v => +v.toFixed(4), dec = v => String(+v.toFixed(4)), pq = p => +(1 - p).toFixed(4);
  const ficha = (e, i) => `<span class="badge rounded-pill est-drop" style="--d:${(i * .04).toFixed(2)}s;background:${e ? '#2f9e44' : '#e03131'};font-size:.85rem;min-width:2rem">${e ? 'É' : 'F'}</span>`;
  const prob = v => v === 0 ? '0' : fR(v);   /* Regla 10.2 */
  /* checklist.json, verificación 63: pasos intermedios con 4 cifras significativas (las operaciones cuadran a la vista); notación científica si < 0.0001 */
  const SUPN = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  const s4 = v => { if (v === 0) return '0'; if (Math.abs(v) < 1e-4) { const [m, e] = v.toExponential(3).split('e'); return `${+m} × 10${[...String(+e)].map(c => SUPN[c]).join('')}`; } return String(+v.toPrecision(4)); };
  const pc4 = v => v > 0 && v * 100 < 0.01 ? `${s4(v * 100)} %` : `${(v * 100).toFixed(2)} %`;   /* nunca «0.00 %» */

  /* ===================== 1. Bernoulli ===================== */
  const BE = { p: 30, res: [] };
  function s1R() {
    const p = BE.p / 100, q = 1 - p; $('#be-pv').textContent = p.toFixed(2); $('[data-in="beP"]').value = BE.p;
    const k = BE.res.filter(Boolean).length;
    $('#be-fichas').innerHTML = BE.res.length ? `<div class="d-flex flex-wrap gap-1">${BE.res.map(ficha).join('')}</div><div class="small mt-2">Éxitos: <b style="color:#e03131">${k} de ${BE.res.length}</b> → frecuencia relativa ${(k / BE.res.length).toFixed(2)} (p = ${p.toFixed(2)}).</div>` : '<span class="small text-muted">Pulsa para hacer ensayos.</span>';
    const c = CH({ x0: -.5, x1: 1.5, y1: 1, H: 200, l: 44 }); let s = c.yax([0, .25, .5, .75, 1], v => v) + c.axis([0, 1], v => v === 1 ? 'x = 1 (É)' : 'x = 0 (F)');
    [[0, q, '#e03131'], [1, p, '#2f9e44']].forEach(([x, v, col], i) => { s += `<rect class="est-grow" style="--d:${i * .15}s" x="${c.sx(x - .3)}" y="${c.sy(v)}" width="${c.sx(x + .3) - c.sx(x - .3)}" height="${c.sy(0) - c.sy(v)}" rx="5" fill="${col}"/><text x="${c.sx(x)}" y="${c.sy(v) - 5}" text-anchor="middle" font-size="12" font-weight="800" fill="${col}">${x ? 'p' : 'q'} = ${v.toFixed(2)}</text>`; });
    $('#be-chart').innerHTML = c.svg(s);
    $('#be-pasos').innerHTML = stk(1, 'f', 'Media y varianza de una Bernoulli (binomial con n = 1)', fd('\\mu = 0 \\cdot q + 1 \\cdot p = p \\qquad \\sigma^2 = pq'))
      + stk(2, 'c', 'Sustituir', fd(`\\mu = ${p.toFixed(2)} \\qquad \\sigma^2 = ${p.toFixed(2)} \\cdot ${q.toFixed(2)} = ${dec(p * q)} \\qquad \\sigma = ${fR(Math.sqrt(p * q))}`));
  }
  INP.beP = el => { BE.p = +el.value; BE.res = []; s1R(); };
  ACT.beGo = () => { const p = BE.p / 100; BE.res = Array.from({ length: 20 }, () => Math.random() < p); s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Condiciones ===================== */
  const BC = [
    ['Lanzar un dado 10 veces y contar cuántas veces sale 6.', ['si'], 'n = 10 fijo; éxito «sale 6» con p = 1/6 constante; los lanzamientos son independientes.'],
    ['Sacar 5 cartas <b>sin reemplazo</b> de una baraja de 52 y contar los ases.', ['3', '4'], 'Al no regresar las cartas, la probabilidad de as cambia en cada extracción y los ensayos dependen unos de otros.'],
    ['Lanzar una moneda <b>hasta que</b> salga águila y contar los lanzamientos.', ['1'], 'El número de ensayos no está fijo de antemano.'],
    ['Preguntar a 20 personas elegidas al azar si su color favorito es el azul.', ['si'], 'Dos resultados (azul / no azul), n = 20 y, en una población grande, p prácticamente constante e independiente.'],
    ['Registrar la calificación (de 0 a 10) de 30 alumnos.', ['2'], 'Cada observación tiene muchos resultados posibles; no se cuentan éxitos.'],
    ['Un jugador cansado lanza 10 tiros libres y su probabilidad de encestar baja en cada tiro.', ['3'], 'La probabilidad de éxito no es la misma en todos los ensayos.']
  ];
  const BO = [['si', 'Sí es binomial', '#2f9e44'], ['1', 'Falla 1: n fijo', '#1c7ed6'], ['2', 'Falla 2: dos resultados', '#7048e8'], ['3', 'Falla 3: p constante', '#e8590c'], ['4', 'Falla 4: independencia', '#c2255c']], BR = {};
  function s2R() {
    $('#bc-quiz').innerHTML = BC.map((q, i) => { const r = BR[i], ok = r !== undefined && q[1].includes(r);
      return `<div class="col-md-6"><div class="est-q ${r === undefined ? '' : ok ? 'ok' : 'mal'}" style="--c:${X5(i)}"><div class="small fw-bold mb-2">${i + 1}. ${q[0]}</div><div class="d-flex flex-wrap gap-1">${BO.map(o => `<button type="button" class="est-opt ${r === undefined ? '' : q[1].includes(o[0]) ? 'ok' : r === o[0] ? 'mal' : ''}" style="--c:${o[2]}" data-a="bcA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb"><b>${ok ? '¡Bien!' : 'Revisa.'}</b> ${q[2]}</div>`}</div></div>`; }).join('');
    const t = Object.keys(BR).length, ok = Object.keys(BR).filter(i => BC[i][1].includes(BR[i])).length;
    $('#bc-score').innerHTML = t ? `Aciertos: <span style="color:#e03131">${ok} de ${t}</span>` : '';
  }
  const X5 = i => ['#1c7ed6', '#2f9e44', '#e8590c', '#7048e8', '#c2255c', '#0c8599'][i % 6];
  ACT.bcA = el => { BR[el.dataset.i] = el.dataset.v; s2R(); };
  RENDERS.push(s2R);

  /* ===================== 3. Árbol → fórmula ===================== */
  const AR = { n: 3, x: 2, p: 40 };
  function s3R() {
    const { n } = AR, x = Math.min(AR.x, n), p = AR.p / 100, q = 1 - p; AR.x = x;
    $('#ar-nv').textContent = n; $('#ar-xv').textContent = x; $('#ar-pv').textContent = p.toFixed(2);
    const ix = $('[data-in="arX"]'); ix.max = n; ix.value = x; $('[data-in="arN"]').value = n; $('[data-in="arP"]').value = AR.p;
    const L = 2 ** n, H = Math.max(160, L * 24 + 20), W = 560, dx = (W - 150) / n;
    const pos = (lv, k) => [20 + lv * dx, 10 + (k + .5) * (H - 20) / 2 ** lv];
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama de árbol de ${n} ensayos">`, hits = 0;
    for (let lv = 0; lv < n; lv++) for (let k = 0; k < 2 ** lv; k++) {
      const [x0, y0] = pos(lv, k);
      [0, 1].forEach(b => { const [x1, y1] = pos(lv + 1, 2 * k + b), e = b === 0;
        /* ¿alguna hoja bajo esta rama tiene x éxitos? se pinta la rama si pertenece a un camino favorable */
        const path = (2 * k + b).toString(2).padStart(lv + 1, '0'), ex = [...path].filter(c => c === '0').length, rest = n - lv - 1, fav = ex <= x && ex + rest >= x;
        s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${fav ? (e ? '#2f9e44' : '#e03131') : '#cbd5e1'}" stroke-width="${fav ? 2.4 : 1.4}"/><text x="${(x0 + x1) / 2}" y="${(y0 + y1) / 2 + (e ? -5 : 13)}" text-anchor="middle" font-size="${n > 3 ? 9 : 10.5}" font-weight="800" fill="${e ? '#2f9e44' : '#e03131'}">${e ? 'É' : 'F'}</text>`; });
    }
    for (let k = 0; k < L; k++) { const path = k.toString(2).padStart(n, '0'), ex = [...path].filter(c => c === '0').length, [x1, y1] = pos(n, k), fav = ex === x; if (fav) hits++;
      s += `<text x="${x1 + 6}" y="${y1 + 4}" font-size="${n > 3 ? 10 : 11.5}" font-weight="${fav ? 800 : 500}" fill="${fav ? '#e03131' : '#64748b'}">${[...path].map(c => c === '0' ? 'É' : 'F').join('')}  p${ex > 1 ? `^${ex}` : ex ? '' : '^0'}q${n - ex > 1 ? `^${n - ex}` : n - ex ? '' : '^0'}${fav ? ' ✓' : ''}</text>`.replace(/\^(\d)/g, (m, d) => '⁰¹²³⁴'[d]); }
    $('#ar-tree').innerHTML = s + '</svg>';
    const v = pmf(n, x, p);
    $('#ar-pasos').innerHTML = stk(1, 'd', 'Caminos favorables', `Hay <b style="color:#e03131">${hits}</b> caminos con exactamente ${x} éxito${x === 1 ? '' : 's'} (marcados ✓). Es el número de formas de elegir ${x} lugares de ${n}:` + fd(`\\binom{${n}}{${x}} = \\frac{${n}!}{${x}!\\,(${n} - ${x})!} = ${comb(n, x)}`))
      + stk(2, 'f', 'Probabilidad de cada camino', fd(`p^{${x}}\\,q^{${n - x}} = (${p.toFixed(2)})^{${x}}(${q.toFixed(2)})^{${n - x}} = ${s4(p ** x * q ** (n - x))}`))
      + stk(3, 'c', 'Se suman todos los caminos', fd(`P(X = ${x}) = \\binom{${n}}{${x}} p^{${x}} q^{${n - x}} = ${comb(n, x)} \\cdot ${s4(p ** x * q ** (n - x))} ${s4(comb(n, x) * +s4(p ** x * q ** (n - x))) === s4(v) ? '=' : '\\approx'} ${s4(v)}`))
      + ans(`P(X = ${x}) = ${s4(v)} ≈ ${pc4(v)}`);
    math($('#ar-pasos'));
  }
  INP.arN = el => { AR.n = +el.value; s3R(); }; INP.arX = el => { AR.x = +el.value; s3R(); }; INP.arP = el => { AR.p = +el.value; s3R(); };
  RENDERS.push(s3R);

  /* ===================== 4. Forma según n y p ===================== */
  const FB = { n: 10, p: 30 };
  function barras(n, p, marca, H) {
    const xs = Array.from({ length: n + 1 }, (_, i) => i), ps = xs.map(x => pmf(n, x, p)), mu = n * p, sd = Math.sqrt(n * p * (1 - p)), ym = Math.max(...ps) * 1.2;
    const c = CH({ x0: -.5, x1: n + .5, y1: ym, H: H || 270 }); let s = c.yax(tickSet(0, ym, niceStep(ym, 5)), v => +v.toFixed(3)) + c.axis(tickSet(0, n, Math.max(1, niceStep(n, 14))));
    if (sd > 0) s += `<rect x="${c.sx(Math.max(-.5, mu - sd))}" y="${c.t}" width="${c.sx(Math.min(n + .5, mu + sd)) - c.sx(Math.max(-.5, mu - sd))}" height="${c.sy(0) - c.t}" fill="#7048e8" opacity=".07"/>`;
    s += xs.map((x, i) => { const on = marca && marca(x); return `<rect class="est-grow" style="--d:${(i * .6 / (n + 1)).toFixed(3)}s" x="${(c.sx(x - .42)).toFixed(1)}" width="${(c.sx(x + .42) - c.sx(x - .42)).toFixed(1)}" y="${c.sy(ps[i]).toFixed(1)}" height="${(c.sy(0) - c.sy(ps[i])).toFixed(1)}" fill="${on ? '#e03131' : '#a5d8ff'}" stroke="${on ? '#c92a2a' : '#1c7ed6'}"><title>P(X = ${x}) = ${prob(ps[i])}</title></rect>`; }).join('');
    s += `<line x1="${c.sx(mu)}" x2="${c.sx(mu)}" y1="${c.t}" y2="${c.sy(0)}" stroke="#2f9e44" stroke-width="2" stroke-dasharray="6 4"/>` + c.txt(c.sx(mu) + 5, c.t + 10, `μ = np = ${+mu.toFixed(2)}`, 'cap', 'start').replace('class="cap"', 'class="cap" fill="#2f9e44"');
    return { svg: c.svg(s), ps, mu, sd };
  }
  function s4R() {
    const n = FB.n, p = FB.p / 100, q = 1 - p; $('#fb-nv').textContent = n; $('#fb-pv').textContent = p.toFixed(2);
    const b = barras(n, p); $('#fb-chart').innerHTML = b.svg;
    const moda = b.ps.indexOf(Math.max(...b.ps)), sk = b.sd ? (q - p) / b.sd : 0;
    $('#fb-kpi').innerHTML = kpi('μ = np', fR(b.mu), '#2f9e44') + kpi('σ = √npq', fR(b.sd), '#7048e8', 1) + kpi('Moda', moda, '#e8590c', 2) + kpi('Asimetría', fR(sk), '#c2255c', 3);
    $('#fb-info').innerHTML = `${Math.abs(sk) < .1 ? 'Distribución <b>casi simétrica</b>' : sk > 0 ? 'Sesgada a la <b>derecha</b> (cola larga hacia más éxitos)' : 'Sesgada a la <b>izquierda</b>'}. La franja morada es μ ± σ. ${n * p >= 5 && n * q >= 5 ? 'Como np ≥ 5 y nq ≥ 5, ya tiene forma de campana (ver la temática 1.4).' : 'Aumenta n para verla acampanarse.'}`;
  }
  INP.fbN = el => { FB.n = +el.value; s4R(); }; INP.fbP = el => { FB.p = +el.value; s4R(); };
  RENDERS.push(s4R);

  /* ===================== 5. Simulador ===================== */
  const SI = { n: 8, p: 50, cnt: [], m: 0 };
  function s5R() {
    const n = SI.n, p = SI.p / 100; $('#si-nv').textContent = n; $('#si-pv').textContent = p.toFixed(2);
    if (SI.cnt.length !== n + 1) { SI.cnt = Array(n + 1).fill(0); SI.m = 0; }
    const ps = SI.cnt.map((_, x) => pmf(n, x, p)), fr = SI.cnt.map(k => SI.m ? k / SI.m : 0), ym = Math.max(...ps, ...fr) * 1.2;
    const c = CH({ x0: -.5, x1: n + .5, y1: ym, H: 260 }); let s = c.yax(tickSet(0, ym, niceStep(ym, 5)), v => +v.toFixed(3)) + c.axis(tickSet(0, n, Math.max(1, niceStep(n, 14))));
    s += fr.map((v, x) => `<rect x="${c.sx(x - .4)}" width="${c.sx(x + .4) - c.sx(x - .4)}" y="${c.sy(v)}" height="${c.sy(0) - c.sy(v)}" fill="#ffd8a8" stroke="#e8590c"><title>${x}: ${SI.cnt[x]} veces</title></rect>`).join('');
    s += `<polyline fill="none" stroke="#1c7ed6" stroke-width="2" points="${ps.map((v, x) => `${c.sx(x)},${c.sy(v)}`).join(' ')}"/>` + ps.map((v, x) => `<circle cx="${c.sx(x)}" cy="${c.sy(v)}" r="4" fill="#1c7ed6"/>`).join('');
    s += `<g font-size="11" font-weight="700"><rect x="${c.W - 220}" y="${c.t}" width="12" height="10" fill="#ffd8a8" stroke="#e8590c"/><text x="${c.W - 204}" y="${c.t + 9}">Frecuencia relativa simulada</text><circle cx="${c.W - 214}" cy="${c.t + 22}" r="4" fill="#1c7ed6"/><text x="${c.W - 204}" y="${c.t + 26}">Modelo binomial</text></g>`;
    $('#si-chart').innerHTML = c.svg(s);
    const xb = SI.m ? SI.cnt.reduce((a, k, x) => a + k * x, 0) / SI.m : 0, err = SI.m ? Math.max(...fr.map((v, x) => Math.abs(v - ps[x]))) : 0;
    $('#si-kpi').innerHTML = kpi('Repeticiones', SI.m, '#334155') + kpi('Promedio de éxitos', fR(xb), '#e03131', 1) + kpi('np', +(n * p).toFixed(3), '#2f9e44', 2) + kpi('Dif. máx.', fR(err), '#7048e8', 3);
    $('#si-info').innerHTML = SI.m < 50 ? 'Con pocas repeticiones las barras naranjas se alejan del modelo.' : `Con ${SI.m} repeticiones las frecuencias relativas ya se parecen al modelo (diferencia máxima ${fR(err)}) y el promedio de éxitos (${xb.toFixed(2)}) se acerca a np = ${+(n * p).toFixed(2)}.`;
  }
  const sim = k => { const n = SI.n, p = SI.p / 100; s5R(); for (let r = 0; r < k; r++) { let x = 0; for (let i = 0; i < n; i++) if (Math.random() < p) x++; SI.cnt[x]++; SI.m++; } s5R(); };
  ACT.si1 = () => sim(10); ACT.si2 = () => sim(500); ACT.si0 = () => { SI.cnt = []; s5R(); };
  INP.siN = el => { SI.n = +el.value; SI.cnt = []; s5R(); }; INP.siP = el => { SI.p = +el.value; SI.cnt = []; s5R(); };
  RENDERS.push(s5R);

  /* ===================== 6. Calculadora (solver usado también por los problemas) ===================== */
  function resolver(n, p, t, a, b) {
    const q = 1 - p, cl = v => Math.max(0, Math.min(n, Math.round(v)));
    a = cl(a); b = cl(Math.max(a, b));
    let xs = t === 'eq' ? [a] : t === 'le' ? range(0, a) : t === 'ge' ? range(a, n) : range(a, b), comp = null;
    if (t === 'ge' && a > 0 && a < xs.length) comp = range(0, a - 1);           /* complemento más corto */
    if (t === 'le' && a < n && n - a < xs.length) comp = range(a + 1, n);
    const etq = t === 'eq' ? `P(X = ${a})` : t === 'le' ? `P(X \\le ${a})` : t === 'ge' ? `P(X \\ge ${a})` : `P(${a} \\le X \\le ${b})`;
    const sumar = comp || xs, term = x => `\\binom{${n}}{${x}}(${dec(p)})^{${x}}(${dec(q)})^{${n - x}}`, val = sumar.reduce((s, x) => s + pmf(n, x, p), 0), P = comp ? 1 - val : val;
    let h = stk(1, 'd', 'Identifica', `X = número de éxitos; n = ${n}, p = ${dec(p)}, q = 1 − p = ${dec(q)}. Se pide ${fi(etq)}.`);
    h += stk(2, 'f', 'Modelo binomial', fd('P(X = x) = \\binom{n}{x} p^x q^{n - x}'));
    if (comp) h += stk(3, 'f', 'Usa el complemento (menos términos)', fd(`${etq} = 1 - P(X ${t === 'ge' ? '\\le' : '\\ge'} ${t === 'ge' ? a - 1 : a + 1})`));
    const vis = sumar.length <= 6 ? sumar : sumar.slice(0, 3).concat(['…']).concat(sumar.slice(-2));
    h += stk(comp ? 4 : 3, 'c', 'Sustituir cada término', vis.map(x => x === '…' ? `<div class="small text-muted ps-3">… ${sumar.length - 5} términos más …</div>` : fd(`P(X = ${x}) = ${term(x)} = ${s4(pmf(n, x, p))}`)).join(''));
    h += stk(comp ? 5 : 4, 'c', 'Sumar', fd(`${comp ? '1 - (' : ''}${sumar.length <= 6 ? sumar.map(x => s4(pmf(n, x, p))).join(' + ') : '\\sum P(X = x)'}${comp ? ')' : ''} = ${s4(P)}`));
    h += ans(`${etq.replace(/\\le/g, '≤').replace(/\\ge/g, '≥')} = ${s4(P)} ≈ ${pc4(P)}`);
    return { h, P, marca: x => sumar.includes(x) !== !!comp };
  }
  const range = (a, b) => { const o = []; for (let x = a; x <= b; x++) o.push(x); return o; };
  function s6R() {
    let n = Math.max(1, Math.min(100, Math.round(+$('#bk-n').value || 1))), p = Math.max(.01, Math.min(.99, +$('#bk-p').value || .5)), t = $('#bk-t').value, a = +$('#bk-a').value || 0, b = +$('#bk-b').value || 0;
    $('#bk-b').disabled = t !== 'bt';
    const r = resolver(n, p, t, a, b);
    $('#bk-chart').innerHTML = barras(n, p, r.marca, 240).svg;
    $('#bk-pasos').innerHTML = r.h; math($('#bk-pasos'));
    $('#bk-ctx').innerHTML = `μ = np = ${+(n * p).toFixed(3)} · σ = √npq = ${fR(Math.sqrt(n * p * (1 - p)))}`;
  }
  INP.bkI = () => s6R();
  RENDERS.push(s6R);

  /* ===================== 7. Problemas ===================== */
  const PB = [
    { t: 'Examen adivinado', c: '#1c7ed6', e: 'Un examen tiene 10 preguntas de opción múltiple con 4 opciones cada una y solo una correcta. Un alumno contesta todas al azar. Sea <b>X = número de aciertos</b>.', n: 10, p: .25,
      inc: [['¿Cuál es la probabilidad de acertar exactamente 5?', 'eq', 5], ['Se aprueba con 6 o más aciertos. ¿Qué probabilidad tiene de aprobar?', 'ge', 6], ['¿Cuántos aciertos se esperan y con qué desviación estándar?', 'mu']] },
    { t: 'Tiros libres', c: '#2f9e44', e: 'Una jugadora encesta el 70 % de sus tiros libres; los tiros son independientes. En un partido lanza 8 tiros libres. Sea <b>X = número de canastas</b>.', n: 8, p: .7,
      inc: [['¿Cuál es la probabilidad de que enceste los 8?', 'eq', 8], ['¿Cuál es la probabilidad de que enceste a lo más 5?', 'le', 5], ['¿Cuántas canastas se esperan?', 'mu']] },
    { t: 'Semillas', c: '#e8590c', e: 'El 90 % de las semillas de un paquete germina. Se siembran 12 semillas. Sea <b>X = número de semillas que germinan</b>.', n: 12, p: .9,
      inc: [['¿Probabilidad de que germinen al menos 11?', 'ge', 11], ['¿Probabilidad de que germinen entre 9 y 10?', 'bt', 9, 10], ['Número esperado de semillas que germinan y su desviación estándar.', 'mu']] },
    { t: 'Moneda', c: '#7048e8', e: 'Se lanza una moneda equilibrada 6 veces. Sea <b>X = número de águilas</b>.', n: 6, p: .5,
      inc: [['¿Probabilidad de exactamente 3 águilas?', 'eq', 3], ['¿Probabilidad de al menos una águila?', 'ge', 1], ['¿Cuántas águilas se esperan?', 'mu']] }
  ];
  function s7R() {
    $('#bp-list').innerHTML = PB.map((pb, i) => `<div class="col-lg-6"><div class="ex-card h-100" style="--gc:${pb.c};border-top:5px solid ${pb.c}"><div class="p-3"><div class="fw-bold mb-1" style="color:${pb.c}">Problema ${i + 1}. ${pb.t}</div><div class="small mb-2">${pb.e} <span class="text-muted">(situación ilustrativa)</span></div>
      ${pb.inc.map((ic, j) => `<div class="mb-2"><div class="small"><b>${'abc'[j]})</b> ${ic[0]}</div><button class="btn btn-sm btn-outline-dark rounded-pill mt-1" data-a="bpV" data-i="${i}" data-j="${j}"><i class="bi bi-eye me-1"></i>Ver paso a paso</button><div id="bp-${i}-${j}"></div></div>`).join('')}</div></div></div>`).join('');
  }
  ACT.bpV = el => { const pb = PB[+el.dataset.i], ic = pb.inc[+el.dataset.j], box = $(`#bp-${el.dataset.i}-${el.dataset.j}`);
    if (box.innerHTML) { box.innerHTML = ''; return; }
    if (ic[1] === 'mu') { const mu = pb.n * pb.p, v = mu * (1 - pb.p); box.innerHTML = stk(1, 'd', 'Datos', `n = ${pb.n}, p = ${pb.p}, q = ${dec(1 - pb.p)}`) + stk(2, 'f', 'Fórmulas', fd('\\mu = np \\qquad \\sigma = \\sqrt{npq}')) + stk(3, 'c', 'Sustituir', fd(`\\mu = ${pb.n} \\cdot ${pb.p} = ${+mu.toFixed(4)} \\qquad \\sigma = \\sqrt{${pb.n} \\cdot ${pb.p} \\cdot ${dec(1 - pb.p)}} = \\sqrt{${+v.toFixed(4)}} = ${fR(Math.sqrt(v))}`)) + ans(`Se esperan ${+mu.toFixed(2)} éxitos, con σ ≈ ${Math.sqrt(v).toFixed(2)}`); }
    else box.innerHTML = resolver(pb.n, pb.p, ic[1], ic[2], ic[3] || ic[2]).h;
    math(box); };
  RENDERS.push(s7R);

  /* ===================== Cuaderno Estadística 2 · Tema V (checklist.json, verificación 62) ===================== */
  /* ---------- A. Repaso de álgebra: binomio al cuadrado ---------- */
  const AL = [
    { t: '(a + 5)²', u: 'a', v: '5', u2: 'a^2', uv: 'a \\cdot 5', uvx: '10a', v2: '25', r: 'a^2 + 10a + 25', col: true },
    { t: '(3 − b)²', u: '3', v: '-b', u2: '9', uv: '3(-b)', uvx: '-6b', v2: 'b^2', r: '9 - 6b + b^2', ojo: 'El último término es <b>+b²</b>: un número negativo al cuadrado es positivo, $(-b)^2=b^2$.' },
    { t: '(−x + 7)²', u: '-x', v: '7', u2: 'x^2', uv: '(-x) \\cdot 7', uvx: '-14x', v2: '49', r: 'x^2 - 14x + 49', ojo: '$(-x)^2=x^2$ y $7^2=49$ son <b>positivos</b>; solo el doble producto es negativo.' },
    { t: '(−y − 6)²', u: '-y', v: '-6', u2: 'y^2', uv: '(-y)(-6)', uvx: '12y', v2: '36', r: 'y^2 + 12y + 36', ojo: 'Menos por menos es más: el doble producto $2(-y)(-6)=+12y$.' },
    { t: '(6 + 9)²', u: '6', v: '9', u2: '36', uv: '6 \\cdot 9', uvx: '108', v2: '81', r: '36 + 108 + 81 = 225', num: true },
    { t: '(q + p)²', u: 'q', v: 'p', u2: 'q^2', uv: 'q\\,p', uvx: '2pq', v2: 'p^2', r: 'q^2 + 2pq + p^2', bin: true }
  ];
  const ALS = { i: 0 };
  function sAR() {
    const box = $('#al-body'); if (!box) return; const e = AL[ALS.i];
    $('#al-chips').innerHTML = AL.map((x, i) => `<button type="button" class="est-chip${i === ALS.i ? ' on' : ''}" data-a="alI" data-v="${i}" aria-pressed="${i === ALS.i}">${x.t}</button>`).join('');
    const W = 260, a = e.num ? 6 / 15 * W : W * .55, b = W - a, sq = (x, y, w, h, c, l, d) => `<rect class="al-r" style="--d:${d}s" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" stroke="#fff" stroke-width="2"/><text class="al-t" style="--d:${d}s" x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${l}</text>`;
    const lab = s => s.replace(/\\cdot/g, '·').replace(/[\\{}]/g, '').replace(/\^2/g, '²');
    const svg = `<svg class="ch al-svg" viewBox="-30 -26 ${W + 40} ${W + 34}" role="img" aria-label="Modelo de área de ${e.t}"><text x="${a / 2}" y="-8" text-anchor="middle" class="al-l">${lab(e.u)}</text><text x="${a + b / 2}" y="-8" text-anchor="middle" class="al-l">${lab(e.v)}</text><text x="-8" y="${a / 2 + 4}" text-anchor="end" class="al-l">${lab(e.u)}</text><text x="-8" y="${a + b / 2 + 4}" text-anchor="end" class="al-l">${lab(e.v)}</text>`
      + sq(0, 0, a, a, '#e7f1fb', lab(e.u2), 0) + sq(a, 0, b, a, '#fff4e0', lab(e.num ? '54' : e.uv), .2) + sq(0, a, a, b, '#fff4e0', lab(e.num ? '54' : e.uv), .4) + sq(a, a, b, b, '#e6f6ea', lab(e.v2), .6) + '</svg>';
    let h = stk(1, 'f', 'Regla: binomio al cuadrado', fd('(u + v)^2 = (u + v)(u + v) = u^2 + 2uv + v^2') + 'Cuadrado del primero, <b>más el doble producto</b> del primero por el segundo, más el cuadrado del segundo. El área del cuadrado grande es la suma de las cuatro piezas.')
      + stk(2, 'd', 'Identifica los términos (con su signo)', fd(`u = ${e.u} \\qquad v = ${e.v}`))
      + stk(3, 'c', 'Calcula cada pieza', fd(`u^2 = ${e.u2} \\qquad 2uv = 2 \\cdot ${e.uv} = ${e.uvx} \\qquad v^2 = ${e.v2}`))
      + (e.col ? stk(4, 'c', 'En columna (como en el cuaderno)', '<pre class="al-col mb-0">    a + 5\n ×  a + 5\n ─────────\n   a² + 5a\n        5a + 25\n ─────────────\n   a² + 10a + 25</pre>') : '')
      + (e.num ? stk(4, 'v', 'Comprueba con la calculadora', fd('(6 + 9)^2 = 15^2 = 225') + 'Ojo: $(6+9)^2 \\ne 6^2+9^2=117$; falta el doble producto 108.') : '')
      + (e.bin ? stk(4, 'v', 'Es la binomial con n = 2', 'Cada término es una probabilidad: $q^2=P(X=0)$, $2pq=P(X=1)$ y $p^2=P(X=2)$. Como $q+p=1$, la suma es $(q+p)^2=1$.') : '')
      + ans(`${e.t} = ${lab(e.r).replace(/-/g, '−')}`) + (e.ojo ? `<div class="tip-box small mt-2"><b>Ojo:</b> ${e.ojo}</div>` : '');
    box.innerHTML = `<div class="row g-3"><div class="col-md-5 text-center">${svg}<div class="small text-muted">Modelo de área: el lado mide u + v.</div></div><div class="col-md-7">${h}</div></div>`;
    math(box);
  }
  ACT.alI = el => { ALS.i = +el.dataset.v; sAR(); };
  RENDERS.push(sAR);

  /* ---------- B. Triángulo de Pascal y (q + p)ⁿ ---------- */
  const PS = { n: 4, k: 2 };
  const sup = (b, e) => e === 0 ? '' : e === 1 ? b : `${b}^{${e}}`;
  function sPR() {
    const box = $('#pa-tri'); if (!box) return; const n = PS.n, k = Math.min(PS.k, n); PS.k = k;
    $('#pa-nv').textContent = n; $('[data-in="paN"]').value = n;
    let h = '';
    for (let r = 0; r <= n; r++) {
      h += `<div class="pa-row" style="--r:${r}"><span class="pa-n">n = ${r}</span>`;
      for (let c = 0; c <= r; c++) { const on = r === n && c === k, par = r === n - 1 && (c === k - 1 || c === k);
        h += `<button type="button" class="pa-c${on ? ' on' : ''}${par ? ' par' : ''}" style="--i:${c}" data-a="paK" data-r="${r}" data-v="${c}" aria-label="C(${r}, ${c}) = ${comb(r, c)}">${comb(r, c)}</button>`; }
      h += '</div>';
    }
    box.innerHTML = h;
    const terms = Array.from({ length: n + 1 }, (_, x) => `${comb(n, x) === 1 ? '' : comb(n, x)}${sup('q', n - x)}${sup('p', x)}` || '1');
    const tabla = `<table class="ntb ft"><tr><th>x</th>${Array.from({ length: n + 1 }, (_, x) => `<th>${x}</th>`).join('')}</tr><tr><td>P(x)</td>${terms.map((t, x) => `<td class="${x === k ? 'pa-hot' : ''}">${fi(t || '1')}</td>`).join('')}</tr></table>`;
    const pb = $('#pa-body');
    pb.innerHTML = stk(1, 'f', `Desarrollo de (q + p)<sup>${n}</sup>`, fd(`(q + p)^{${n}} = ${terms.join(' + ')}`) + 'Los coeficientes son el renglón ' + n + ' del triángulo; el exponente de p cuenta los éxitos y el de q los fracasos.')
      + stk(2, 'c', `Tabla de la binomial con n = ${n}`, `<div class="table-responsive">${tabla}</div>`)
      + stk(3, 'd', `El número marcado: C(${n}, ${k}) = ${comb(n, k)}`, (n > 0 && k > 0 && k < n ? `Se obtiene sumando los dos de arriba: ${comb(n - 1, k - 1)} + ${comb(n - 1, k)} = ${comb(n, k)}. ` : 'Los extremos de cada renglón valen 1. ') + `Hay ${comb(n, k)} caminos del árbol con exactamente ${k} éxito${k === 1 ? '' : 's'}, así que ${fi(`P(X = ${k}) = ${comb(n, k)}\\,${sup('p', k) || '1'}${sup('q', n - k)}`)}.`)
      + ans(`Suma del renglón ${n}: ${Array.from({ length: n + 1 }, (_, x) => comb(n, x)).join(' + ')} = ${2 ** n} = 2<sup>${n}</sup> resultados del árbol`);
    math(pb);
  }
  INP.paN = el => { PS.n = +el.value; sPR(); };
  ACT.paK = el => { PS.n = +el.dataset.r; PS.k = +el.dataset.v; sPR(); };
  ACT.paPlay = () => { const b = $('#pa-tri'); b.classList.remove('pa-anim'); void b.offsetWidth; b.classList.add('pa-anim'); };
  RENDERS.push(sPR);

  /* ---------- C. De n = 1 y n = 2 a μ = np y σ² = npq ---------- */
  function sDR() {
    const box = $('#de-body'); if (!box) return;
    let h = stk(1, 'd', 'n = 1 (Bernoulli)', '<table class="ntb ft"><tr><th>x</th><th>P(x)</th><th>x·P(x)</th><th>x²·P(x)</th></tr><tr><td>0</td><td>q</td><td>0</td><td>0</td></tr><tr><td>1</td><td>p</td><td>p</td><td>p</td></tr><tr class="cur"><td>Σ</td><td>1</td><td>p</td><td>p</td></tr></table>'
      + fd('\\mu = p \\qquad \\sigma^2 = E(X^2) - \\mu^2 = p - p^2 = p(1 - p) = pq'))
      + stk(2, 'd', 'n = 2', '<table class="ntb ft"><tr><th>x</th><th>P(x)</th><th>x·P(x)</th><th>x²·P(x)</th></tr><tr><td>0</td><td>q²</td><td>0</td><td>0</td></tr><tr><td>1</td><td>2pq</td><td>2pq</td><td>2pq</td></tr><tr><td>2</td><td>p²</td><td>2p²</td><td>4p²</td></tr><tr class="cur"><td>Σ</td><td>1</td><td>2pq + 2p²</td><td>2pq + 4p²</td></tr></table>')
      + stk(3, 'c', 'Simplificar con q + p = 1', fd('\\mu = 2pq + 2p^2 = 2p(q + p) = 2p') + fd('\\sigma^2 = 2pq + 4p^2 - (2p)^2 = 2pq'))
      + stk(4, 'f', 'El patrón para cualquier n', fd('\\mu = np \\qquad \\sigma^2 = npq \\qquad \\sigma = \\sqrt{npq}') + 'Una binomial es la suma de n Bernoulli independientes: se suman n medias p y n varianzas pq.');
    const ver = Array.from({ length: 6 }, (_, i) => { const n = i + 1, p = DE.p / 100; let m = 0, m2 = 0; for (let x = 0; x <= n; x++) { const v = pmf(n, x, p); m += x * v; m2 += x * x * v; } return `<tr><td>${n}</td><td>${+m.toFixed(4)}</td><td>${+(n * p).toFixed(4)}</td><td>${+(m2 - m * m).toFixed(4)}</td><td>${+(n * p * (1 - p)).toFixed(4)}</td></tr>`; }).join('');
    h += stk(5, 'v', `Comprobación numérica con p = ${(DE.p / 100).toFixed(2)}`, `<div class="table-responsive"><table class="ntb ft"><tr><th>n</th><th>Σ x P(x)</th><th>np</th><th>Σ x² P(x) − μ²</th><th>npq</th></tr>${ver}</table></div>Las columnas coinciden: las fórmulas cortas dan lo mismo que la tabla.`);
    box.innerHTML = h; math(box); $('#de-pv').textContent = (DE.p / 100).toFixed(2); $('[data-in="deP"]').value = DE.p;
  }
  const DE = { p: 30 };
  INP.deP = el => { DE.p = +el.value; sDR(); };
  RENDERS.push(sDR);

  /* ---------- D. Combinaciones con simplificación ---------- */
  const CO = { n: 15, x: 14 };
  function sCR() {
    const box = $('#co-body'); if (!box) return;
    const n = CO.n, x = Math.min(CO.x, n), r = n - x, big = Math.max(x, r), sm = Math.min(x, r); CO.x = x;
    $('[data-in="coN"]').value = n; $('[data-in="coX"]').value = x; $('[data-in="coX"]').max = n; $('#co-nv').textContent = n; $('#co-xv').textContent = x;
    const top = Array.from({ length: n - big }, (_, i) => n - i), bot = Array.from({ length: sm }, (_, i) => sm - i);
    const tn = top.reduce((a, b) => a * b, 1), bn = bot.reduce((a, b) => a * b, 1);
    box.innerHTML = stk(1, 'f', 'Fórmula', fd(`{}_{${n}}C_{${x}} = \\binom{${n}}{${x}} = \\frac{${n}!}{${x}!\\,(${n} - ${x})!} = \\frac{${n}!}{${x}!\\,${r}!}`))
      + stk(2, 'c', `Simplifica: ${n}! = ${top.length ? top.join(' · ') + ' · ' : ''}${big}!`, `Se cancela ${big}! arriba y abajo; no hace falta calcular ${n}! completo${n > 12 ? ` (sería ${n}! = ${factStr(n)})` : ''}.` + fd(`\\binom{${n}}{${x}} = \\frac{${top.length ? top.join(' \\cdot ') : '1'}}{${bot.length ? bot.join(' \\cdot ') : '1'}}`))
      + stk(3, 'c', 'Calcula', fd(`\\frac{${tn}}{${bn}} = ${comb(n, x)}`))
      + ans(`<sub>${n}</sub>C<sub>${x}</sub> = ${comb(n, x)}`) + `<div class="small text-muted mt-1">Simetría: C(${n}, ${x}) = C(${n}, ${r}). Elegir ${x} lugares para los éxitos es lo mismo que elegir los ${r} de los fracasos.</div>`;
    math(box);
  }
  const factStr = n => { let s = 1n; for (let i = 2n; i <= BigInt(n); i++) s *= i; return s.toLocaleString('es-MX'); };
  INP.coN = el => { CO.n = +el.value; sCR(); }; INP.coX = el => { CO.x = +el.value; sCR(); };
  ACT.coEj = el => { const [n, x] = el.dataset.v.split(','); CO.n = +n; CO.x = +x; sCR(); };
  RENDERS.push(sCR);

  /* ---------- E. Banco: 25 ejercicios binomiales del cuaderno ---------- */
  /* inciso: [texto, tipo, a, b, {n, p, N}]  tipo: eq, le, ge, bt (resolver), dist (toda la FDP), mu (μ y σ), esp (N·p para una población) */
  const BK = [
    { t: 'Cinco dados: caras 4, 5 o 6', e: 'Se lanzan 5 dados; éxito = que aparezca 4, 5 o 6. <b>X = número de dados con 4, 5 o 6</b>.', n: 5, p: 1 / 2, pl: 'p = 3/6 = 1/2', inc: [['a) Distribución para x = 0, …, 5', 'dist'], ['b) ¿En cuántos dados se espera un 4, 5 o 6?', 'mu'], ['c) Desviación estándar', 'mu']] },
    { t: 'Llegar en 30 minutos', e: 'La cuarta parte de los alumnos tarda a lo más 30 minutos en llegar al CCH. Se consulta a 10 estudiantes al azar. <b>X = número que tarda a lo más 30 min</b>.', n: 10, p: 1 / 4, pl: 'p = 1/4', inc: [['a) Distribución para x = 0, …, 10', 'dist'], ['b) ¿Cuántos se espera que tarden a lo más 30 min?', 'mu'], ['c) Desviación estándar', 'mu']] },
    { t: 'Emparedados sin mayonesa', e: 'El 15 % de los emparedados se pide sin mayonesa. Siete personas ordenan. <b>X = número sin mayonesa</b>.', n: 7, p: .15, pl: 'p = 0.15', inc: [['i a) Todas los piden con mayonesa (X = 0)', 'eq', 0], ['i b) Dos los piden sin mayonesa', 'eq', 2], ['ii) De 250 personas, ¿cuántas se espera que los pidan con mayonesa?', 'esp', 0, 0, { N: 250, p: .85, q: 'con mayonesa' }]] },
    { t: 'Alumnos que fuman', e: 'El 75 % de los alumnos del plantel fuma. Se eligen 6 alumnos. <b>X = número de alumnos que fuman</b>.', n: 6, p: .75, pl: 'p = 0.75', inc: [['a) Ninguno fuma', 'eq', 0], ['b) Dos fuman', 'eq', 2], ['c) Por lo menos la mitad fuma (X ≥ 3)', 'ge', 3], ['d) De 44 alumnos, ¿cuántos se espera que no fumen?', 'esp', 0, 0, { N: 44, p: .25, q: 'no fuman' }]] },
    { t: 'Personas inmunes', e: 'La tercera parte de una población es inmune a una enfermedad. Grupo de 5 personas. <b>X = número de personas inmunes</b>.', n: 5, p: 1 / 3, pl: 'p = 1/3', inc: [['a) Exactamente 4 inmunes', 'eq', 4], ['b) Media y varianza', 'mu']] },
    { t: 'Tasa de mortalidad', e: 'La tasa de mortalidad de una enfermedad es 35 %. La contraen 9 personas. <b>X = número de muertes</b>.', n: 9, p: .35, pl: 'p = 0.35', inc: [['a) Ninguna sobrevive (X = 9)', 'eq', 9], ['b) Mueren menos de la mitad (X ≤ 4)', 'le', 4], ['c) No muere ninguna', 'eq', 0], ['d) Al menos tres mueren', 'ge', 3]] },
    { t: 'Refresco A', e: 'El 55 % de las familias toma el refresco A. Se escogen 15 familias. <b>X = número de familias que toman el refresco A</b>.', n: 15, p: .55, pl: 'p = 0.55', inc: [['a) Por lo menos una lo toma', 'ge', 1], ['b) 10 familias NO lo toman (X = 5 lo toman)', 'eq', 5], ['c) ¿Cuántas se espera que lo consuman?', 'mu']] },
    { t: 'Servicio de internet', e: 'El 35 % de las familias está suscrita a un servicio de internet. Muestra de 12 familias. <b>X = número de familias suscritas</b>.', n: 12, p: .35, pl: 'p = 0.35', inc: [['a) Todas suscritas', 'eq', 12], ['b) A lo más dos suscritas', 'le', 2], ['c) Ninguna suscrita', 'eq', 0]] },
    { t: 'Agua en la Agrícola Oriental', e: 'El 65 % de las casas tiene carencia de agua en temporada de calor. Se visitan 4 hogares. <b>X = número de casas con agua</b> (p = 0.35).', n: 4, p: .35, pl: 'p = 1 − 0.65 = 0.35', inc: [['a) En todas hay agua', 'eq', 4], ['b) En ninguna hay agua', 'eq', 0], ['c) Por lo menos en una hay agua', 'ge', 1]] },
    { t: 'Empleados en metro', e: 'El 45 % de los empleados usa el metro. Salen 12 trabajadores. <b>X = número que usa el metro</b>.', n: 12, p: .45, pl: 'p = 0.45', inc: [['a) Cinco se van en metro', 'eq', 5], ['b) Por lo menos uno', 'ge', 1], ['c) ¿Cuántos se espera?', 'mu']] },
    { t: 'Comentarista deportivo', e: 'Un comentarista acierta al ganador en 6 de 10 partidos. Si alguien solo adivina (p = 1/2), ¿cuál es la probabilidad de igualar o superar esa marca? <b>X = número de aciertos al adivinar</b>.', n: 10, p: .5, pl: 'p = 1/2', inc: [['P(X ≥ 6)', 'ge', 6]] },
    { t: 'Urna con 10,000 canicas', e: '5,000 blancas, 3,000 verdes, 1,500 rojas y 500 negras. Se seleccionan 20. <b>X = número de canicas del color pedido</b>. (Con 10,000 canicas, sacar 20 casi no cambia las proporciones: se usa la binomial.)', n: 20, p: .15, pl: 'p según el color', inc: [['a) Exactamente 2 rojas (p = 0.15)', 'eq', 2, 0, { p: .15 }], ['b) Ninguna blanca (p = 0.5)', 'eq', 0, 0, { p: .5 }], ['c) Por lo menos una verde (p = 0.3)', 'ge', 1, 0, { p: .3 }], ['d) Todas negras (p = 0.05)', 'eq', 20, 0, { p: .05 }]] },
    { t: 'Facturas pagadas tarde', e: 'El 60 % de las facturas se paga después del vencimiento. Se envían 12. <b>X = número de facturas pagadas después del vencimiento</b>.', n: 12, p: .6, pl: 'p = 0.6', inc: [['a) Ninguna se paga tarde', 'eq', 0], ['b) Exactamente 5', 'eq', 5], ['c) Por lo menos 3', 'ge', 3]] },
    { t: 'Examen de 15 preguntas', e: '15 preguntas con 4 opciones; se aprueba con 9 o más. Un alumno adivina todas. <b>X = número de aciertos</b>.', n: 15, p: .25, pl: 'p = 1/4', inc: [['P(aprobar) = P(X ≥ 9)', 'ge', 9]] },
    { t: 'Autos regresados', e: 'Una tercera parte de los autos vendidos regresa a servicio por defectos. Se venden 5. <b>X = número de autos que regresan</b>.', n: 5, p: 1 / 3, pl: 'p = 1/3', inc: [['a) Ninguno regresa', 'eq', 0], ['b) Solo uno regresa', 'eq', 1], ['c) Todos regresan', 'eq', 5]] },
    { t: 'Fechas de nacimiento', e: 'Muestra de 4 personas. <b>X = número de personas que cumplen la condición del inciso</b>.', n: 4, p: 1 / 7, pl: 'p según el inciso', inc: [['a) 2 nacieron en domingo (p = 1/7)', 'eq', 2, 0, { p: 1 / 7 }], ['b) 1 nació en diciembre (p = 1/12)', 'eq', 1, 0, { p: 1 / 12 }], ['c) Todas nacieron un día 20 (p = 1/30)', 'eq', 4, 0, { p: 1 / 30 }]] },
    { t: 'Urna: bola roja', e: 'Una urna tiene 1 bola roja y 7 blancas. Se extraen 6 con reemplazo. <b>X = número de bolas rojas</b>.', n: 6, p: 1 / 8, pl: 'p = 1/8', inc: [['Sale 2 veces la roja', 'eq', 2]] },
    { t: 'Examen de 8 preguntas', e: '8 preguntas con 4 opciones; se aprueba con 5 o más. El alumno contesta al azar. <b>X = número de aciertos</b>.', n: 8, p: .25, pl: 'p = 1/4', inc: [['a) Aprueba (X ≥ 5)', 'ge', 5], ['b) ¿Cuántas se espera que conteste bien?', 'mu'], ['c) 3 correctas de las primeras 6', 'eq', 3, 0, { n: 6 }], ['d) Desviación estándar', 'mu']] },
    { t: 'Refacciones reutilizables', e: 'El 70 % de las refacciones desechadas puede reutilizarse. Se requieren 5. <b>X = número de refacciones reutilizables</b>.', n: 5, p: .7, pl: 'p = 0.7', inc: [['Las 5 se pueden reutilizar', 'eq', 5]] },
    { t: 'Examen de 20 preguntas', e: '20 preguntas con 5 opciones; el alumno contesta al azar. <b>X = número de aciertos</b>.', n: 20, p: .2, pl: 'p = 1/5', inc: [['a) Exactamente 12 correctas', 'eq', 12], ['b) ¿Cuántas se espera?', 'mu']] },
    { t: 'Efectos de un fármaco', e: 'El 65 % sufre efectos negativos con un fármaco. Se receta a 9 pacientes. <b>X = número de pacientes con efectos negativos</b>.', n: 9, p: .65, pl: 'p = 0.65', inc: [['a) Ninguno los sufre', 'eq', 0], ['b) Todos los sufren', 'eq', 9], ['c) A lo más 1', 'le', 1], ['d) De 800 personas, ¿cuántas se espera que los sufran?', 'esp', 0, 0, { N: 800, p: .65, q: 'con efectos' }]] },
    { t: 'Mesas de billar', e: 'Se sospecha que 1/9 de la producción está defectuosa. Muestra de 5 mesas. <b>X = número de mesas defectuosas</b>.', n: 5, p: 1 / 9, pl: 'p = 1/9', inc: [['a) Por lo menos 1 defectuosa', 'ge', 1], ['b) Ninguna defectuosa', 'eq', 0], ['c) Todas defectuosas', 'eq', 5], ['d) Media y desviación estándar', 'mu']] },
    { t: 'Vuelo en avioneta', e: 'El 10 % de quienes reservan no llega a tiempo. Capacidad: 15 pasajeros con reservación. <b>X = número que no llega</b>.', n: 15, p: .1, pl: 'p = 0.1', inc: [['a) Los 15 abordan (X = 0)', 'eq', 0], ['b) Se queda más de 1 (X ≥ 2)', 'ge', 2]] },
    { t: 'Pozos de gas natural', e: 'El 95 % de los pozos que prueba una compañía tiene gas. Perfora 6. <b>X = número de pozos con gas</b>.', n: 6, p: .95, pl: 'p = 0.95', inc: [['a) Al menos 1 con gas', 'ge', 1], ['b) Todos con gas', 'eq', 6], ['c) De 150 pozos, ¿en cuántos se espera gas?', 'esp', 0, 0, { N: 150, p: .95, q: 'con gas' }]] },
    { t: 'Inspección de lotes', e: 'Un lote se rechaza si hay 2 o más defectuosos en una muestra de 10; el 5 % es defectuoso. <b>X = número de defectuosos en la muestra</b>.', n: 10, p: .05, pl: 'p = 0.05', inc: [['a) El lote es aceptado (X ≤ 1)', 'le', 1], ['b) El lote es rechazado (X ≥ 2)', 'ge', 2], ['c) Cuando mucho 1 defectuoso', 'le', 1], ['d) Media y desviación estándar', 'mu']] }
  ];
  const BKS = { i: 0 };
  function sBR() {
    const box = $('#bk-bank'); if (!box) return;
    $('#bk-list').innerHTML = BK.map((b, i) => `<button type="button" class="exb${i === BKS.i ? ' on' : ''}" data-a="bkI" data-v="${i}" aria-pressed="${i === BKS.i}"><span class="exn">${i + 1}</span><span class="ext">${b.t}</span></button>`).join('');
    const b = BK[BKS.i];
    box.innerHTML = `<div class="jj-enun"><span class="badge text-bg-dark me-1">Ej. ${BKS.i + 1} del cuaderno</span>${b.e} <span class="small text-muted">(n = ${b.n}, ${b.pl})</span></div>` + b.inc.map((ic, j) => `<div class="mb-2"><div class="small fw-bold">${ic[0]}</div><button type="button" class="btn btn-sm btn-outline-dark rounded-pill mt-1" data-a="bkV" data-j="${j}"><i class="bi bi-eye me-1"></i>Ver paso a paso</button><div id="bkv-${j}"></div></div>`).join('');
  }
  function bkPasos(b, ic) {
    const o = ic[4] || {}, n = o.n || b.n, p = o.p !== undefined && ic[1] !== 'esp' ? o.p : b.p, q = 1 - p, t = ic[1];
    if (t === 'dist') { const rows = Array.from({ length: n + 1 }, (_, x) => `<tr><td>${x}</td><td>${fi(`\\binom{${n}}{${x}}(${dec(p)})^{${x}}(${dec(q)})^{${n - x}}`)}</td><td>${s4(pmf(n, x, p))}</td></tr>`).join('');
      return stk(1, 'f', 'Modelo', fd('b(x; n, p) = {}_{n}C_{x}\\, p^x q^{n - x}')) + stk(2, 'c', 'Cada valor', `<div class="table-responsive"><table class="ntb ft"><tr><th>x</th><th>Sustitución</th><th>P(X = x)</th></tr>${rows}<tr class="cur"><td>Σ</td><td></td><td>1</td></tr></table></div>`) + ans('La tabla completa es la distribución; la suma da 1.'); }
    if (t === 'mu') { const mu = n * p, v = mu * q;
      return stk(1, 'd', 'Datos', `n = ${n}, p = ${dec(p)}, q = ${dec(q)}`) + stk(2, 'f', 'Fórmulas', fd('\\mu = np \\qquad \\sigma^2 = npq \\qquad \\sigma = \\sqrt{npq}')) + stk(3, 'c', 'Sustituir', fd(`\\mu = ${n} \\cdot ${dec(p)} = ${s4(mu)} \\qquad \\sigma^2 = ${s4(mu)} \\cdot ${dec(q)} = ${s4(v)}`)) + ans(`μ = ${s4(mu)} · σ² = ${s4(v)} · σ = √${s4(v)} ≈ ${s4(Math.sqrt(v))}`); }
    if (t === 'esp') { const mu = o.N * o.p;
      return stk(1, 'd', 'Datos', `Ahora n = ${o.N} y la probabilidad de «${o.q}» es ${dec(o.p)}.`) + stk(2, 'f', 'Esperanza', fd(`\\mu = np = ${o.N} \\cdot ${dec(o.p)} = ${s4(mu)}`)) + ans(`Se esperan ${s4(mu)} ${Number.isInteger(+s4(mu)) ? '' : `(alrededor de ${Math.round(mu)}; un valor esperado no tiene que ser entero)`}`); }
    return resolver(n, p, t, ic[2], ic[3] || ic[2]).h;
  }
  ACT.bkI = el => { BKS.i = +el.dataset.v; sBR(); };
  ACT.bkV = el => { const j = +el.dataset.j, box = $(`#bkv-${j}`); if (box.innerHTML) { box.innerHTML = ''; return; } box.innerHTML = bkPasos(BK[BKS.i], BK[BKS.i].inc[j]); math(box); };
  RENDERS.push(sBR);
  window.BK_BANCO = { BK, bkPasos };   /* para pruebas */

  /* ---------- F. Tablas binomiales ---------- */
  const TBP = [.05, .1, .15, .2, .25, .3, .35, .4, .45, .5], TBS = { n: 7, acu: false, x: 2, j: 2 };
  function sTR() {
    const box = $('#tb-bin'); if (!box) return; const n = TBS.n, x = Math.min(TBS.x, n); TBS.x = x;
    $('[data-in="tbN"]').value = n; $('#tb-nv').textContent = n;
    $$('#tb-modo button').forEach(b => { const on = (b.dataset.v === 'acu') === TBS.acu; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const val = (xx, p) => TBS.acu ? Array.from({ length: xx + 1 }, (_, k) => pmf(n, k, p)).reduce((a, b) => a + b, 0) : pmf(n, xx, p);
    let h = `<table class="ntb ft tb-bin"><tr><th>x</th>${TBP.map((p, j) => `<th class="${j === TBS.j ? 'tb-hc' : ''}">${p.toFixed(2)}</th>`).join('')}</tr>`;
    for (let r = 0; r <= n; r++) h += `<tr><th class="${r === x ? 'tb-hc' : ''}">${r}</th>${TBP.map((p, j) => `<td class="${r === x && j === TBS.j ? 'tb-on' : r === x || j === TBS.j ? 'tb-cruz' : ''}"><button type="button" data-a="tbC" data-r="${r}" data-j="${j}" aria-label="x = ${r}, p = ${p}: ${s4(val(r, p))}" title="${s4(val(r, p))}">${val(r, p) > 0 && val(r, p) < 5e-5 ? '0⁺' : val(r, p).toFixed(4)}</button></td>`).join('')}</tr>`;
    box.innerHTML = h + '</table>';
    const p = TBP[TBS.j], v = val(x, p);
    const ib = $('#tb-info');
    ib.innerHTML = stk(1, 'd', 'Cómo se lee', `Renglón <b>x = ${x}</b>, columna <b>p = ${p.toFixed(2)}</b>, con n = ${n}. La tabla da ${TBS.acu ? fi(`P(X \\le ${x})`) + ' (acumulada)' : fi(`P(X = ${x})`)} a 4 decimales.`)
      + stk(2, 'v', 'Comprobación con la fórmula', TBS.acu ? fd(`P(X \\le ${x}) = \\sum_{k=0}^{${x}} \\binom{${n}}{k}(${p})^k(${dec(1 - p)})^{${n} - k} = ${s4(v)}`) : fd(`\\binom{${n}}{${x}}(${p})^{${x}}(${dec(1 - p)})^{${n - x}} = ${comb(n, x)} \\cdot ${s4(p ** x * (1 - p) ** (n - x))} ${s4(comb(n, x) * +s4(p ** x * (1 - p) ** (n - x))) === s4(v) ? '=' : '\\approx'} ${s4(v)}`))
      + stk(3, 'f', 'Si p es mayor que 0.5', `Las tablas suelen llegar hasta p = 0.50. Para p &gt; 0.5 se cuentan los fracasos: ${fi('P(X = x;\\, n, p) = P(X = n - x;\\, n, 1 - p)')}. Ejemplo: con n = ${n} y p = ${(1 - p).toFixed(2)}, ${fi(`P(X = ${n - x})`)} se lee aquí mismo en x = ${x}, p = ${p.toFixed(2)}.`)
      + ans(`${TBS.acu ? `P(X ≤ ${x})` : `P(X = ${x})`} = ${s4(v)}`) + '<div class="small text-muted mt-1">0⁺ en la tabla: probabilidad positiva menor que 0.00005 (al pasar el cursor se ve su valor).</div>';
    math(ib);
  }
  INP.tbN = el => { TBS.n = +el.value; sTR(); };
  ACT.tbC = el => { TBS.x = +el.dataset.r; TBS.j = +el.dataset.j; sTR(); };
  ACT.tbM = el => { TBS.acu = el.dataset.v === 'acu'; sTR(); };
  RENDERS.push(sTR);

  /* ===================== Manual y formulario ===================== */
  MOTOR.manual = () => [
    { k: 'bern', cat: 'b', t: 'Experimento de Bernoulli', c: '#2f9e44', def: 'Experimento aleatorio con dos resultados: éxito (probabilidad p) y fracaso (probabilidad q = 1 − p).', thm: ['Es la binomial con n = 1: μ = p y σ² = pq.'], f: ['P(X = 1) = p \\qquad P(X = 0) = q = 1 - p', '\\mu = p \\qquad \\sigma^2 = pq'], dn: [['p', 'probabilidad de éxito'], ['q', 'probabilidad de fracaso']], use: 'Define qué resultado es «éxito» antes de calcular.', ex: () => 'Lanzar un dado y que salga 6: p = 1/6, q = 5/6.' },
    { k: 'cond', cat: 'b', t: 'Condiciones del proceso binomial', c: '#1c7ed6', def: 'n ensayos fijos, dos resultados por ensayo, p constante e independencia entre ensayos.', thm: ['Si se extrae sin reemplazo de una población pequeña, p cambia: no es binomial.'], f: [], use: 'Revisa las cuatro condiciones antes de usar la fórmula.', ex: () => 'Contar soles en 10 lanzamientos de moneda: sí es binomial.' },
    { k: 'bin', cat: 'm', t: 'Función de probabilidad binomial', c: '#7048e8', def: 'Probabilidad de obtener exactamente x éxitos en n ensayos.', thm: ['Hay C(n, x) caminos con x éxitos y cada uno tiene probabilidad p^x q^(n−x).', 'P(X ≥ a) = 1 − P(X ≤ a − 1).'], f: ['P(X = x) = \\binom{n}{x} p^x q^{n - x}', '\\binom{n}{x} = \\frac{n!}{x!\\,(n - x)!}'], dn: [['n', 'número de ensayos'], ['x', 'número de éxitos (0, 1, …, n)']], use: 'Para «a lo más» o «al menos» suma términos o usa el complemento.', ex: () => `n = 10, p = 0.25: P(X = 5) = 252 · 0.25⁵ · 0.75⁵ = ${fR(pmf(10, 5, .25))}.` },
    { k: 'forma', cat: 'm', t: 'Esperanza y desviación estándar', c: '#e8590c', def: 'Centro y dispersión de la distribución binomial.', thm: ['Con p = 0.5 la distribución es simétrica; si np ≥ 5 y nq ≥ 5 es aproximadamente normal.'], f: ['\\mu = E(X) = np', '\\sigma = \\sqrt{npq}'], use: 'μ es el número de éxitos que se espera en promedio; σ, cuánto suele alejarse el resultado de μ.', ex: () => 'n = 10, p = 0.25: μ = 2.5 y σ = √1.875 ≈ 1.3693.' }
  ];

  /* ---------- Ejemplo resuelto con Pascal y con la fórmula binomial (checklist.json, verificación 105) ----------
     X ~ B(5, 1/4). Cifras comprobadas con PHP: renglón 5 = 1, 5, 10, 10, 5, 1; numeradores 243, 405, 270, 90, 15, 1 (suma 1024). */
  const PE = { m: 'pascal', k: 1 }, PN = 5, PROW = [1, 5, 10, 10, 5, 1], PNUM = PROW.map((c, x) => c * 3 ** (PN - x));
  const pd = v => (v / 1024).toFixed(4), pp = v => `${(v / 1024 * 100).toFixed(2)} %`;
  const peTri = () => {
    let h = '<div class="pa-tri pe-tri" role="img" aria-label="Triángulo de Pascal hasta el renglón 5; el renglón 5 es 1, 5, 10, 10, 5, 1">';
    for (let r = 0; r <= PN; r++) { h += `<div class="pa-row"><span class="pa-n">n = ${r}</span>`; for (let c = 0; c <= r; c++) h += `<span class="pa-c${r === PN ? ' on' : r === PN - 1 ? ' par' : ''}">${comb(r, c)}</span>`; h += '</div>'; }
    return h + '</div>';
  };
  const peBarras = marca => {
    const W = 360, H = 190, b = 34, top = 18, esc = (H - b - top) / 405, bw = 40, gap = (W - 30 - 6 * bw) / 6;
    let s = `<svg viewBox="0 0 ${W} ${H}" class="pe-svg" role="img" aria-label="Gráfica de barras de P(X = x) para x = 0 a 5"><line x1="24" y1="${H - b}" x2="${W - 4}" y2="${H - b}" stroke="#334155"/>`;
    PNUM.forEach((v, x) => { const xx = 30 + x * (bw + gap), hh = v * esc, on = marca.includes(x);
      s += `<rect x="${xx}" y="${H - b - hh}" width="${bw}" height="${hh}" rx="4" fill="${on ? '#e03131' : '#1c7ed6'}" opacity="${on ? 1 : .55}"/><text x="${xx + bw / 2}" y="${H - b - hh - 4}" text-anchor="middle" font-size="11" fill="#0f172a">${v}/1024</text><text x="${xx + bw / 2}" y="${H - b + 15}" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${x}</text>`; });
    return s + `<text x="${W / 2}" y="${H - 3}" text-anchor="middle" font-size="11" fill="#475569">x = número de respuestas correctas</text></svg>`;
  };
  const peTabla = (cols, hot) => `<div class="table-responsive"><table class="ntb ft pe-tb"><tr><th>x</th>${cols.map(c => `<th>${c[0]}</th>`).join('')}</tr>${PROW.map((_, x) => `<tr class="${hot.includes(x) ? 'pe-hot' : ''}"><td><b>${x}</b></td>${cols.map(c => `<td>${c[1](x)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  const DATOS = () => stk(1, 'd', 'Datos y por qué es binomial', `<ul class="small mb-1"><li><b>n = 5</b> preguntas (ensayos fijos).</li><li>Cada pregunta tiene dos resultados: correcta (éxito) o incorrecta (fracaso).</li><li>Al azar entre 4 opciones: <b>p = 1/4</b> en cada pregunta (constante) y <b>q = 3/4</b>.</li><li>Una respuesta no influye en otra (independientes).</li></ul>` + fd('X \\sim B\\left(n = 5,\\; p = \\frac{1}{4}\\right)'));
  const PASOS = {
    pascal: () => [
      DATOS(),
      stk(2, 'f', 'El renglón 5 del triángulo da los coeficientes', `${peTri()}<p class="small mt-2 mb-0">Cada número es la suma de los dos de arriba: 4 + 6 = 10, 1 + 4 = 5. El renglón <b>n = 5</b> dice cuántos caminos (acomodos de aciertos y errores) tienen 0, 1, 2, 3, 4 y 5 aciertos: <b>1, 5, 10, 10, 5, 1</b> (suman 2⁵ = 32 caminos).</p>`),
      stk(3, 'f', 'Lo que vale un camino con x aciertos', fd('\\left(\\frac{1}{4}\\right)^{x}\\left(\\frac{3}{4}\\right)^{5 - x} = \\frac{3^{5 - x}}{4^{5}} = \\frac{3^{5 - x}}{1024}') + '<p class="small mb-0">Todos los caminos con el mismo número de aciertos valen lo mismo; solo cambia cuántos hay.</p>'),
      stk(4, 'c', 'Tabla: coeficiente de Pascal × valor de un camino', peTabla([['Pascal', x => PROW[x]], ['3<sup>5−x</sup>', x => 3 ** (PN - x)], ['P(X = x)', x => `${PROW[x]} · ${3 ** (PN - x)} / 1024 = <b>${PNUM[x]}/1024</b>`], ['decimal', x => pd(PNUM[x])]], [])),
      stk(5, 'v', 'Comprobación: la tabla suma 1', fd('\\frac{243 + 405 + 270 + 90 + 15 + 1}{1024} = \\frac{1024}{1024} = 1')),
      stk(6, 'r', 'Respuestas leídas en la tabla', peBarras([2]) + `<ol type="a" class="small mb-1"><li>P(X = 2) = 270/1024 = 135/512 ≈ <b>${pd(270)}</b> (${pp(270)}).</li><li>P(X ≥ 1) = 1 − P(X = 0) = 1 − 243/1024 = 781/1024 ≈ <b>${pd(781)}</b> (${pp(781)}).</li><li>P(X ≥ 3) = (90 + 15 + 1)/1024 = 106/1024 = 53/512 ≈ <b>${pd(106)}</b> (${pp(106)}).</li><li>μ = np = 1.25 aciertos; σ = √(npq) = √0.9375 ≈ 0.9682.</li></ol>`) + ans('Contestando al azar, aprobar (3 o más aciertos) tiene apenas 10.35 % de probabilidad.')
    ],
    formula: () => [
      DATOS(),
      stk(2, 'f', 'La fórmula binomial', fd('P(X = x) = \\binom{n}{x}\\, p^{x}\\, q^{\\,n - x} \\qquad \\binom{n}{x} = \\frac{n!}{x!\\,(n - x)!}')),
      stk(3, 'c', 'a) Exactamente 2 aciertos', fd('\\binom{5}{2} = \\frac{5!}{2!\\,3!} = \\frac{120}{2 \\cdot 6} = 10') + fd('P(X = 2) = 10 \\left(\\frac{1}{4}\\right)^{2}\\left(\\frac{3}{4}\\right)^{3} = 10 \\cdot \\frac{1}{16} \\cdot \\frac{27}{64} = \\frac{270}{1024} \\approx 0.2637')),
      stk(4, 'c', 'b) Al menos un acierto (complemento)', fd('P(X \\ge 1) = 1 - P(X = 0) = 1 - \\binom{5}{0}\\left(\\frac{3}{4}\\right)^{5} = 1 - \\frac{243}{1024} = \\frac{781}{1024} \\approx 0.7627')),
      stk(5, 'c', 'c) Aprobar: 3 aciertos o más', fd('P(X = 3) = \\binom{5}{3}\\left(\\frac{1}{4}\\right)^{3}\\left(\\frac{3}{4}\\right)^{2} = 10 \\cdot \\frac{1}{64} \\cdot \\frac{9}{16} = \\frac{90}{1024}') + fd('P(X = 4) = \\binom{5}{4}\\left(\\frac{1}{4}\\right)^{4}\\left(\\frac{3}{4}\\right) = 5 \\cdot \\frac{1}{256} \\cdot \\frac{3}{4} = \\frac{15}{1024}') + fd('P(X = 5) = \\binom{5}{5}\\left(\\frac{1}{4}\\right)^{5} = \\frac{1}{1024}') + fd('P(X \\ge 3) = \\frac{90 + 15 + 1}{1024} = \\frac{106}{1024} \\approx 0.1035')),
      stk(6, 'c', 'd) Esperanza y desviación estándar', fd('\\mu = np = 5 \\cdot \\frac{1}{4} = 1.25 \\qquad \\sigma^{2} = npq = 5 \\cdot \\frac{1}{4} \\cdot \\frac{3}{4} = \\frac{15}{16} = 0.9375 \\qquad \\sigma = \\sqrt{0.9375} \\approx 0.9682')),
      stk(7, 'r', 'Respuestas', peBarras([3, 4, 5]) + `<ol type="a" class="small mb-1"><li>${pd(270)} (${pp(270)})</li><li>${pd(781)} (${pp(781)})</li><li>${pd(106)} (${pp(106)}); en rojo las barras que se suman</li><li>μ = 1.25 aciertos, σ ≈ 0.9682</li></ol>`) + ans('Mismos resultados que con el triángulo de Pascal.')
    ],
    comparar: () => [
      stk(1, 'v', 'Las dos tablas son la misma', peTabla([['Con Pascal', x => `${PROW[x]} × ${3 ** (PN - x)}/1024`], ['Con la fórmula', x => `C(5, ${x}) · (1/4)<sup>${x}</sup> (3/4)<sup>${PN - x}</sup>`], ['P(X = x)', x => `<b>${PNUM[x]}/1024 ≈ ${pd(PNUM[x])}</b>`]], [2])),
      stk(2, 'd', '¿Cuál conviene?', '<ul class="small mb-0"><li><b>Triángulo de Pascal:</b> da de una vez todos los coeficientes; conviene cuando n es pequeño y se pide toda la tabla (o varias x).</li><li><b>Fórmula binomial:</b> calcula directamente la x que se pide; conviene con n grande (el renglón 30 de Pascal es largo) o cuando solo interesa un valor.</li><li>En los dos casos se multiplica <b>número de caminos × valor de un camino</b>: C(n, x) es justamente el número del triángulo.</li></ul>')
    ]
  };
  function sER() {
    const b = $('#pe-body'); if (!b) return;
    $('#pe-enun').innerHTML = `<div class="ex-card"><div class="fw-bold mb-1"><i class="bi bi-pencil-square me-1"></i>Problema: el examen sorpresa</div><p class="mb-1">Un alumno del CCH Oriente no estudió para un examen sorpresa de <b>5 preguntas</b> de opción múltiple; cada pregunta tiene <b>4 opciones</b> y solo una es correcta, así que contesta todas al azar. Sea <b>X = número de respuestas correctas</b> en las 5 preguntas.</p><ol type="a" class="mb-0 small"><li>¿Qué probabilidad hay de que acierte exactamente 2?</li><li>¿De que acierte al menos una?</li><li>Si para aprobar necesita al menos 3 aciertos, ¿qué probabilidad tiene de aprobar?</li><li>¿Cuántos aciertos se esperan en promedio y con qué desviación estándar?</li></ol></div>`;
    const ps = PASOS[PE.m](), todo = PE.m === 'comparar', k = todo ? ps.length : Math.min(PE.k, ps.length);
    b.innerHTML = ps.slice(0, k).join('');
    $$('.pe-ctl .pe-m').forEach(x => { const on = x.dataset.v === PE.m; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $('#pe-nav').hidden = todo; $('#pe-cnt').textContent = `Paso ${k} de ${ps.length}`; $('#pe-nav [data-a="peSig"]').disabled = k >= ps.length;
    math(b);
  }
  ACT.peM = el => { PE.m = el.dataset.v; PE.k = 1; sER(); };
  ACT.peSig = () => { PE.k++; sER(); };
  ACT.peTodo = () => { PE.k = 99; sER(); };
  ACT.peRei = () => { PE.k = 1; sER(); };
  RENDERS.push(sER);
})();
