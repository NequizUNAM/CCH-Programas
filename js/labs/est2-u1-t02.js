/* EST2-U1-T02 · Distribución binomial. Usa js/labs/est/motor-est.js (pmf, comb, CH, kpi, stk, fd, math…). */
(() => {
  MOTOR.clave = 'est2-12';
  MOTOR.grupos = [['b', 'Básico', '#2f9e44', 'bi-1-circle-fill'], ['m', 'El modelo', '#1c7ed6', 'bi-diagram-3-fill'], ['a', 'Aplicaciones', '#e8590c', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  const n4 = v => +v.toFixed(4), dec = v => String(+v.toFixed(4)), pq = p => +(1 - p).toFixed(4);
  const ficha = (e, i) => `<span class="badge rounded-pill est-drop" style="--d:${(i * .04).toFixed(2)}s;background:${e ? '#2f9e44' : '#e03131'};font-size:.85rem;min-width:2rem">${e ? 'É' : 'F'}</span>`;
  const prob = v => v === 0 ? '0' : v < 1e-4 ? sci(v) : f4(v);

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
      + stk(2, 'c', 'Sustituir', fd(`\\mu = ${p.toFixed(2)} \\qquad \\sigma^2 = ${p.toFixed(2)} \\cdot ${q.toFixed(2)} = ${dec(p * q)} \\qquad \\sigma = ${f4(Math.sqrt(p * q))}`));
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
      + stk(2, 'f', 'Probabilidad de cada camino', fd(`p^{${x}}\\,q^{${n - x}} = (${p.toFixed(2)})^{${x}}(${q.toFixed(2)})^{${n - x}} = ${prob(p ** x * q ** (n - x))}`))
      + stk(3, 'c', 'Se suman todos los caminos', fd(`P(X = ${x}) = \\binom{${n}}{${x}} p^{${x}} q^{${n - x}} = ${comb(n, x)} \\cdot ${prob(p ** x * q ** (n - x))} = ${prob(v)}`))
      + ans(`P(X = ${x}) = ${prob(v)} ≈ ${(v * 100).toFixed(2)} %`);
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
    $('#fb-kpi').innerHTML = kpi('μ = np', +b.mu.toFixed(3), '#2f9e44') + kpi('σ = √npq', b.sd.toFixed(4), '#7048e8', 1) + kpi('Moda', moda, '#e8590c', 2) + kpi('Asimetría', sk.toFixed(3), '#c2255c', 3);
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
    $('#si-kpi').innerHTML = kpi('Repeticiones', SI.m, '#334155') + kpi('Promedio de éxitos', xb.toFixed(3), '#e03131', 1) + kpi('np', +(n * p).toFixed(3), '#2f9e44', 2) + kpi('Dif. máx.', err.toFixed(3), '#7048e8', 3);
    $('#si-info').innerHTML = SI.m < 50 ? 'Con pocas repeticiones las barras naranjas se alejan del modelo.' : `Con ${SI.m} repeticiones las frecuencias relativas ya se parecen al modelo (diferencia máxima ${err.toFixed(3)}) y el promedio de éxitos (${xb.toFixed(2)}) se acerca a np = ${+(n * p).toFixed(2)}.`;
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
    h += stk(comp ? 4 : 3, 'c', 'Sustituir cada término', vis.map(x => x === '…' ? `<div class="small text-muted ps-3">… ${sumar.length - 5} términos más …</div>` : fd(`P(X = ${x}) = ${term(x)} = ${prob(pmf(n, x, p))}`)).join(''));
    h += stk(comp ? 5 : 4, 'c', 'Sumar', fd(`${comp ? '1 - (' : ''}${sumar.length <= 6 ? sumar.map(x => prob(pmf(n, x, p))).join(' + ') : '\\sum P(X = x)'}${comp ? ')' : ''} = ${prob(P)}`));
    h += ans(`${etq.replace(/\\le/g, '≤').replace(/\\ge/g, '≥')} = ${prob(P)} ≈ ${(P * 100).toFixed(2)} %`);
    return { h, P, marca: x => sumar.includes(x) !== !!comp };
  }
  const range = (a, b) => { const o = []; for (let x = a; x <= b; x++) o.push(x); return o; };
  function s6R() {
    let n = Math.max(1, Math.min(100, Math.round(+$('#bk-n').value || 1))), p = Math.max(.01, Math.min(.99, +$('#bk-p').value || .5)), t = $('#bk-t').value, a = +$('#bk-a').value || 0, b = +$('#bk-b').value || 0;
    $('#bk-b').disabled = t !== 'bt';
    const r = resolver(n, p, t, a, b);
    $('#bk-chart').innerHTML = barras(n, p, r.marca, 240).svg;
    $('#bk-pasos').innerHTML = r.h; math($('#bk-pasos'));
    $('#bk-ctx').innerHTML = `μ = np = ${+(n * p).toFixed(3)} · σ = √npq = ${Math.sqrt(n * p * (1 - p)).toFixed(4)}`;
  }
  INP.bkI = () => s6R();
  RENDERS.push(s6R);

  /* ===================== 7. Problemas ===================== */
  const PB = [
    { t: 'Examen adivinado', c: '#1c7ed6', e: 'Un examen tiene 10 preguntas de opción múltiple con 4 opciones cada una y solo una correcta. Un alumno contesta todas al azar.', n: 10, p: .25,
      inc: [['¿Cuál es la probabilidad de acertar exactamente 5?', 'eq', 5], ['Se aprueba con 6 o más aciertos. ¿Qué probabilidad tiene de aprobar?', 'ge', 6], ['¿Cuántos aciertos se esperan y con qué desviación estándar?', 'mu']] },
    { t: 'Tiros libres', c: '#2f9e44', e: 'Una jugadora encesta el 70 % de sus tiros libres; los tiros son independientes. En un partido lanza 8 tiros libres.', n: 8, p: .7,
      inc: [['¿Cuál es la probabilidad de que enceste los 8?', 'eq', 8], ['¿Cuál es la probabilidad de que enceste a lo más 5?', 'le', 5], ['¿Cuántas canastas se esperan?', 'mu']] },
    { t: 'Semillas', c: '#e8590c', e: 'El 90 % de las semillas de un paquete germina. Se siembran 12 semillas.', n: 12, p: .9,
      inc: [['¿Probabilidad de que germinen al menos 11?', 'ge', 11], ['¿Probabilidad de que germinen entre 9 y 10?', 'bt', 9, 10], ['Número esperado de semillas que germinan y su desviación estándar.', 'mu']] },
    { t: 'Moneda', c: '#7048e8', e: 'Se lanza una moneda equilibrada 6 veces y se cuenta el número de águilas.', n: 6, p: .5,
      inc: [['¿Probabilidad de exactamente 3 águilas?', 'eq', 3], ['¿Probabilidad de al menos una águila?', 'ge', 1], ['¿Cuántas águilas se esperan?', 'mu']] }
  ];
  function s7R() {
    $('#bp-list').innerHTML = PB.map((pb, i) => `<div class="col-lg-6"><div class="ex-card h-100" style="--gc:${pb.c};border-top:5px solid ${pb.c}"><div class="p-3"><div class="fw-bold mb-1" style="color:${pb.c}">Problema ${i + 1}. ${pb.t}</div><div class="small mb-2">${pb.e} <span class="text-muted">(situación ilustrativa)</span></div>
      ${pb.inc.map((ic, j) => `<div class="mb-2"><div class="small"><b>${'abc'[j]})</b> ${ic[0]}</div><button class="btn btn-sm btn-outline-dark rounded-pill mt-1" data-a="bpV" data-i="${i}" data-j="${j}"><i class="bi bi-eye me-1"></i>Ver paso a paso</button><div id="bp-${i}-${j}"></div></div>`).join('')}</div></div></div>`).join('');
  }
  ACT.bpV = el => { const pb = PB[+el.dataset.i], ic = pb.inc[+el.dataset.j], box = $(`#bp-${el.dataset.i}-${el.dataset.j}`);
    if (box.innerHTML) { box.innerHTML = ''; return; }
    if (ic[1] === 'mu') { const mu = pb.n * pb.p, v = mu * (1 - pb.p); box.innerHTML = stk(1, 'd', 'Datos', `n = ${pb.n}, p = ${pb.p}, q = ${dec(1 - pb.p)}`) + stk(2, 'f', 'Fórmulas', fd('\\mu = np \\qquad \\sigma = \\sqrt{npq}')) + stk(3, 'c', 'Sustituir', fd(`\\mu = ${pb.n} \\cdot ${pb.p} = ${+mu.toFixed(4)} \\qquad \\sigma = \\sqrt{${pb.n} \\cdot ${pb.p} \\cdot ${dec(1 - pb.p)}} = \\sqrt{${+v.toFixed(4)}} = ${f4(Math.sqrt(v))}`)) + ans(`Se esperan ${+mu.toFixed(2)} éxitos, con σ ≈ ${Math.sqrt(v).toFixed(2)}`); }
    else box.innerHTML = resolver(pb.n, pb.p, ic[1], ic[2], ic[3] || ic[2]).h;
    math(box); };
  RENDERS.push(s7R);

  /* ===================== Manual y formulario ===================== */
  MOTOR.manual = () => [
    { k: 'bern', cat: 'b', t: 'Experimento de Bernoulli', c: '#2f9e44', def: 'Experimento aleatorio con dos resultados: éxito (probabilidad p) y fracaso (probabilidad q = 1 − p).', thm: ['Es la binomial con n = 1: μ = p y σ² = pq.'], f: ['P(X = 1) = p \\qquad P(X = 0) = q = 1 - p', '\\mu = p \\qquad \\sigma^2 = pq'], dn: [['p', 'probabilidad de éxito'], ['q', 'probabilidad de fracaso']], use: 'Define qué resultado es «éxito» antes de calcular.', ex: () => 'Lanzar un dado y que salga 6: p = 1/6, q = 5/6.' },
    { k: 'cond', cat: 'b', t: 'Condiciones del proceso binomial', c: '#1c7ed6', def: 'n ensayos fijos, dos resultados por ensayo, p constante e independencia entre ensayos.', thm: ['Si se extrae sin reemplazo de una población pequeña, p cambia: no es binomial.'], f: [], use: 'Revisa las cuatro condiciones antes de usar la fórmula.', ex: () => 'Contar soles en 10 lanzamientos de moneda: sí es binomial.' },
    { k: 'bin', cat: 'm', t: 'Función de probabilidad binomial', c: '#7048e8', def: 'Probabilidad de obtener exactamente x éxitos en n ensayos.', thm: ['Hay C(n, x) caminos con x éxitos y cada uno tiene probabilidad p^x q^(n−x).', 'P(X ≥ a) = 1 − P(X ≤ a − 1).'], f: ['P(X = x) = \\binom{n}{x} p^x q^{n - x}', '\\binom{n}{x} = \\frac{n!}{x!\\,(n - x)!}'], dn: [['n', 'número de ensayos'], ['x', 'número de éxitos (0, 1, …, n)']], use: 'Para «a lo más» o «al menos» suma términos o usa el complemento.', ex: () => `n = 10, p = 0.25: P(X = 5) = 252 · 0.25⁵ · 0.75⁵ = ${f4(pmf(10, 5, .25))}.` },
    { k: 'forma', cat: 'm', t: 'Esperanza y desviación estándar', c: '#e8590c', def: 'Centro y dispersión de la distribución binomial.', thm: ['Con p = 0.5 la distribución es simétrica; si np ≥ 5 y nq ≥ 5 es aproximadamente normal.'], f: ['\\mu = E(X) = np', '\\sigma = \\sqrt{npq}'], use: 'μ es el número de éxitos que se espera en promedio; σ, cuánto suele alejarse el resultado de μ.', ex: () => 'n = 10, p = 0.25: μ = 2.5 y σ = √1.875 ≈ 1.3693.' }
  ];
})();
