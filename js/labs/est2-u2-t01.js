/* EST2-U2-T01 · Población y muestra. Usa js/labs/est/motor-est.js. */
(() => {
  MOTOR.clave = 'est2-21';
  MOTOR.grupos = [['b', 'Conceptos', '#2f9e44', 'bi-1-circle-fill'], ['m', 'Muestreo', '#1c7ed6', 'bi-shuffle'], ['d', 'Distribución muestral', '#7048e8', 'bi-bar-chart-steps'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const sdm = a => { const m = mean(a); return a.length > 1 ? Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)) : 0; };
  const sdp = a => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length); };
  const g4 = v => String(+v.toFixed(4));

  /* ===================== 1. Parámetro o estadístico ===================== */
  const PE = [
    ['Según el Censo 2020 del INEGI, la edad mediana de la población de México es de 29 años.', 'p', 'Un censo observa a toda la población: es un parámetro.'],
    ['En una encuesta a 1 000 personas, el 52 % dijo estar de acuerdo con una propuesta.', 'e', 'Se calculó con una muestra de 1 000 personas.'],
    ['La media de estatura de los 40 alumnos encuestados en el plantel fue 164.2 cm.', 'e', 'Los 40 alumnos son una muestra de todos los del plantel.'],
    ['El 100 % de los focos producidos hoy se probó y el 3 % salió defectuoso.', 'p', 'Se revisó toda la producción del día (la población).'],
    ['En 25 bolsas de papas elegidas al azar, el peso promedio fue 44.6 g.', 'e', 'Es la media de una muestra de 25 bolsas.']
  ], PR = {};
  function s1R() {
    $('#pe-quiz').innerHTML = PE.map((q, i) => { const r = PR[i]; return `<div class="col-12"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${['#1c7ed6', '#2f9e44', '#7048e8', '#e8590c', '#c2255c'][i]}"><div class="small fw-bold mb-2">${q[0]}</div><div class="d-flex flex-wrap gap-1">${[['p', 'Parámetro', '#2f9e44'], ['e', 'Estadístico', '#1c7ed6']].map(o => `<button type="button" class="est-opt ${r === undefined ? '' : o[0] === q[1] ? 'ok' : r === o[0] ? 'mal' : ''}" style="--c:${o[2]}" data-a="peA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb">${q[2]}</div>`}</div></div>`; }).join('');
    const t = Object.keys(PR).length, ok = Object.keys(PR).filter(i => PR[i] === PE[i][1]).length;
    $('#pe-score').innerHTML = t ? `Aciertos: <span style="color:#e03131">${ok} de ${t}</span>` : '';
  }
  ACT.peA = el => { PR[el.dataset.i] = el.dataset.v; s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Muestras de una población conocida ===================== */
  const MU = [
    { t: 'Un dado', c: '#1c7ed6', vals: [1, 2, 3, 4, 5, 6], rep: true, exito: v => v >= 5, et: 'sale 5 o 6', desc: 'Población: los resultados de un dado equilibrado, todos con probabilidad 1/6 (muestreo con reemplazo: cada lanzamiento es independiente).' },
    { t: 'Grupo de 10 alumnos', c: '#2f9e44', vals: [5, 6, 6, 7, 7, 7, 8, 8, 9, 6], nom: ['Ana', 'Beto', 'Carla', 'Dani', 'Eva', 'Fer', 'Gil', 'Hugo', 'Iris', 'Juan'], rep: false, exito: v => v >= 8, et: 'duerme 8 h o más', desc: 'Población finita: horas de sueño de 10 alumnos (datos ilustrativos). Muestreo sin reemplazo.' }
  ];
  const S2 = { i: 0, n: 4, M: [] };
  function tomar() {
    const P = MU[S2.i], N = P.vals.length, n = Math.min(S2.n, P.rep ? 99 : N);
    if (P.rep) return Array.from({ length: n }, () => Math.floor(Math.random() * N));
    const a = P.vals.map((_, i) => i); for (let i = 0; i < n; i++) { const j = i + Math.floor(Math.random() * (N - i)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n).sort((x, y) => x - y);
  }
  function s2R() {
    const P = MU[S2.i], mu = mean(P.vals), sg = sdp(P.vals), pp = P.vals.filter(P.exito).length / P.vals.length;
    S2.n = Math.min(S2.n, P.rep ? 10 : P.vals.length - 1);
    $('#mu-tabs').innerHTML = MU.map((x, i) => `<button style="--c:${x.c}" class="${i === S2.i ? 'on' : ''}" data-a="muT" data-v="${i}">${x.t}</button>`).join('');
    $('#mu-nv').textContent = S2.n; const r = $('[data-in="muN"]'); r.max = P.rep ? 10 : P.vals.length - 1; r.value = S2.n;
    $('#mu-pob').innerHTML = `${P.desc}<div class="mt-1">${P.vals.map((v, i) => `<span class="badge rounded-pill text-bg-light border me-1">${P.nom ? P.nom[i] + ': ' : ''}${v}</span>`).join('')}</div><div class="small mt-1"><b>Parámetros:</b> μ = ${g4(mu)}, σ = ${g4(sg)}, p (${P.et}) = ${g4(pp)}</div>`;
    $('#mu-tbl').innerHTML = `<thead><tr><th>#</th><th>Muestra</th><th class="hf">x̄</th><th style="background:#e8590c">p̂</th></tr></thead><tbody>` + S2.M.slice().reverse().slice(0, 40).map((m, k) => { const v = m.map(i => P.vals[i]), xb = mean(v), ph = v.filter(P.exito).length / v.length;
      return `<tr><td>${S2.M.length - k}</td><td class="small mono">${v.map((x, j) => P.nom ? P.nom[m[j]][0] + '=' + x : x).join(', ')}</td><td class="cf">${fR(xb)}</td><td style="color:#e8590c;font-weight:700">${g4(ph)}</td></tr>`; }).join('') + '</tbody>';
    const xs = S2.M.map(m => mean(m.map(i => P.vals[i]))), ps = S2.M.map(m => m.map(i => P.vals[i]).filter(P.exito).length / m.length);
    $('#mu-kpi').innerHTML = kpi('Muestras', S2.M.length, '#334155') + (xs.length ? kpi('Promedio de x̄', fR(mean(xs)), '#e03131', 1) + kpi('Rango de x̄', `${g4(Math.min(...xs))} – ${g4(Math.max(...xs))}`, '#1c7ed6', 2) + kpi('Promedio de p̂', fR(mean(ps)), '#e8590c', 3) : '');
    $('#mu-info').innerHTML = xs.length < 2 ? 'Cada renglón es una muestra aleatoria simple con su media y su proporción.' : `Las medias muestrales van de ${g4(Math.min(...xs))} a ${g4(Math.max(...xs))}: <b>x̄ cambia de muestra a muestra</b>, es una variable aleatoria. Su promedio (${fR(mean(xs))}) se acerca a μ = ${g4(mu)}.`;
  }
  ACT.muT = el => { S2.i = +el.dataset.v; S2.M = []; s2R(); };
  ACT.mu1 = () => { S2.M.push(tomar()); s2R(); }; ACT.mu10 = () => { for (let k = 0; k < 10; k++) S2.M.push(tomar()); s2R(); }; ACT.mu0 = () => { S2.M = []; s2R(); };
  INP.muN = el => { S2.n = +el.value; S2.M = []; s2R(); };
  RENDERS.push(s2R);

  /* ===================== 3. Todas las muestras posibles ===================== */
  const S3 = { n: 2 };
  function muestras(N, n, rep) {
    const o = []; const go = (ini, cur) => { if (cur.length === n) { o.push(cur.slice()); return; } for (let i = rep ? 0 : ini; i < N; i++) { cur.push(i); go(i + 1, cur); cur.pop(); } };
    go(0, []); return o;   /* sin reemplazo: combinaciones (sin orden); con reemplazo: variaciones con repetición (con orden) */
  }
  function s3R() {
    const vals = X5n($('#dm-pob').value).slice(0, 6), rep = $('#dm-rep').checked; $('#dm-nv').textContent = S3.n;
    if (vals.length < 3) { $('#dm-tbl').innerHTML = ''; $('#dm-chart').innerHTML = '<div class="small text-muted">Escribe de 3 a 6 valores.</div>'; $('#dm-dist').innerHTML = $('#dm-pasos').innerHTML = $('#dm-kpi').innerHTML = ''; return; }
    const N = vals.length, n = S3.n, M = muestras(N, n, rep), xb = M.map(m => mean(m.map(i => vals[i]))), mu = mean(vals), sg = sdp(vals);
    $('#dm-tbl').innerHTML = `<thead><tr><th>#</th><th>Muestra</th><th class="hf">x̄</th></tr></thead><tbody>` + M.map((m, k) => `<tr><td>${k + 1}</td><td class="mono">{${m.map(i => vals[i]).join(', ')}}</td><td class="cf on" style="--ci:0;--ri:${k}">${fR(xb[k])}</td></tr>`).join('') + `</tbody><tfoot><tr><td colspan="2">${M.length} muestras</td><td>Σ = ${g4(xb.reduce((a, b) => a + b, 0))}</td></tr></tfoot>`;
    const cnt = {}; xb.forEach(v => { const k = g4(v); cnt[k] = (cnt[k] || 0) + 1; }); const ks = Object.keys(cnt).map(Number).sort((a, b) => a - b), T = M.length;
    const ym = Math.max(...ks.map(k => cnt[g4(k)])) / T * 1.25, w = ks.length > 1 ? Math.min(...ks.slice(1).map((k, i) => k - ks[i])) : 1;
    const c = CH({ x0: ks[0] - w, x1: ks[ks.length - 1] + w, y1: ym, W: 360, H: 250, l: 40 }); let s = c.yax(tickSet(0, ym, niceStep(ym, 4)), v => +v.toFixed(2)) + c.axis(ks.length <= 12 ? ks : tickSet(ks[0], ks[ks.length - 1], niceStep(ks[ks.length - 1] - ks[0], 8)), v => g4(v));
    s += ks.map((k, i) => { const v = cnt[g4(k)] / T; return `<rect class="est-grow" style="--d:${i * .07}s" x="${c.sx(k - w * .38)}" width="${c.sx(k + w * .38) - c.sx(k - w * .38)}" y="${c.sy(v)}" height="${c.sy(0) - c.sy(v)}" fill="#b197fc" stroke="#7048e8"><title>P(x̄ = ${g4(k)}) = ${cnt[g4(k)]}/${T}</title></rect>`; }).join('');
    s += `<line x1="${c.sx(mu)}" x2="${c.sx(mu)}" y1="${c.t}" y2="${c.sy(0)}" stroke="#e03131" stroke-width="2" stroke-dasharray="5 4"/>` + c.txt(c.sx(mu) + 4, c.t + 10, `μ = ${g4(mu)}`, 'cap', 'start').replace('class="cap"', 'class="cap" fill="#e03131"');
    $('#dm-chart').innerHTML = c.svg(s);
    $('#dm-dist').innerHTML = `<table class="table table-sm freq-table mb-0 mt-1"><thead><tr><th>x̄</th><th>P(x̄)</th></tr></thead><tbody>${ks.map(k => `<tr><td>${g4(k)}</td><td>${fi(`\\frac{${cnt[g4(k)]}}{${T}}`)}</td></tr>`).join('')}</tbody></table>`;
    const Ex = xb.reduce((a, b) => a + b, 0) / T, sx = Math.sqrt(xb.reduce((a, v) => a + (v - Ex) ** 2, 0) / T);
    $('#dm-kpi').innerHTML = kpi('μ', g4(mu), '#2f9e44') + kpi('σ', g4(sg), '#7048e8', 1) + kpi('E(x̄)', fR(Ex), '#e03131', 2) + kpi('σ de x̄', fR(sx), '#e8590c', 3);
    $('#dm-pasos').innerHTML = stk(1, 'd', 'Población y muestras', `N = ${N}, n = ${n}, ${rep ? `con reemplazo (con orden): ${N}<sup>${n}</sup> = ${T}` : `sin reemplazo: ${fi(`\\binom{${N}}{${n}}`)} = ${T}`} muestras posibles, todas igual de probables.`)
      + stk(2, 'f', 'Media de la distribución de x̄', fd('E(\\bar{x}) = \\sum \\bar{x} \\cdot P(\\bar{x})'))
      + stk(3, 'c', 'Sustituir', fd(`E(\\bar{x}) = \\frac{${g4(xb.reduce((a, b) => a + b, 0))}}{${T}} = ${fR(Ex)}`))
      + stk(4, 'v', 'Comparar con μ', fd(`\\mu = \\frac{${vals.join(' + ')}}{${N}} = ${g4(mu)}`) + `<div class="small">E(x̄) = μ: la media muestral <b>no tiene sesgo</b>. ${rep ? `Además σ<sub>x̄</sub> = σ/√n = ${fR(sg / Math.sqrt(n))}.` : `Sin reemplazo, σ<sub>x̄</sub> = (σ/√n)·√((N − n)/(N − 1)) = ${g4(sg / Math.sqrt(n) * Math.sqrt((N - n) / (N - 1)))}.`}</div>`)
      + ans(`E(x̄) = ${fR(Ex)} = μ`);
    math($('#dm-pasos')); math($('#dm-dist')); math($('#dm-tbl'));
  }
  const X5n = t => String(t).split(/[,;\s]+/).filter(s => s.trim() !== '').map(Number).filter(isFinite);
  INP.dmI = () => s3R(); INP.dmN = el => { S3.n = +el.value; s3R(); };
  RENDERS.push(s3R);

  /* ===================== 4. Conjeturas ===================== */
  const CJ = [
    ['Es probable que la media de horas de sueño de todos los alumnos del plantel esté cerca de 6.4 h.', 'v', 'Es una estimación puntual razonable porque la muestra es aleatoria; no es el valor exacto.'],
    ['La media de horas de sueño de todos los alumnos del plantel es exactamente 6.4 h.', 'n', 'x̄ cambia de muestra a muestra; μ casi seguramente no es igual a x̄.'],
    ['Cerca del 28 % de los alumnos del plantel duerme 8 h o más.', 'v', 'p̂ = 14/50 = 0.28 aproxima a p.'],
    ['Los alumnos de todo el país duermen en promedio 6.4 h.', 'r', 'La muestra solo representa a la población de la que se eligió (el plantel).'],
    ['Si se tomara otra muestra aleatoria de 50, la media saldría parecida pero no igual.', 'v', 'Es la variabilidad muestral.']
  ], CR = {}, EV = { v: ['Razonable', '#2f9e44'], n: ['No válida', '#e03131'], r: ['Con reservas', '#f08c00'] };
  function s4R() {
    $('#cj-sit').innerHTML = '<i class="bi bi-clipboard-data me-1"></i>Se eligió al azar a <b>50 alumnos</b> de las listas del plantel. Su media de horas de sueño fue <b>x̄ = 6.4 h</b> (s = 1.1 h) y <b>14 de 50</b> duermen 8 h o más. <span class="text-muted">(Situación ilustrativa.)</span>';
    $('#cj-items').innerHTML = CJ.map((it, i) => { const r = CR[i]; return `<div class="col-md-6"><div class="est-q ${r === undefined ? '' : r === it[1] ? 'ok' : 'mal'}" style="--c:#7048e8"><div class="small fw-bold mb-2">${i + 1}. ${it[0]}</div><div class="d-flex flex-wrap gap-1">${Object.keys(EV).map(k => `<button type="button" class="est-opt ${r === undefined ? '' : k === it[1] ? 'ok' : r === k ? 'mal' : ''}" style="--c:${EV[k][1]}" data-a="cjA" data-i="${i}" data-v="${k}">${EV[k][0]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb">${it[2]}</div>`}</div></div>`; }).join('');
  }
  ACT.cjA = el => { CR[el.dataset.i] = el.dataset.v; s4R(); };
  RENDERS.push(s4R);

  MOTOR.formCats = [['b', 'Conceptos', '#2f9e44'], ['d', 'Distribución muestral', '#7048e8']];
  MOTOR.manual = () => [
    { k: 'par', cat: 'b', t: 'Parámetros y estadísticos', c: '#2f9e44', def: 'Parámetro: medida de la población (fija, casi siempre desconocida). Estadístico: medida de una muestra (conocida, variable).', thm: ['Un estadístico usado para aproximar un parámetro es un estimador.'], f: ['\\mu = \\frac{\\sum x}{N} \\qquad \\bar{x} = \\frac{\\sum x}{n}', 'p = \\frac{X}{N} \\qquad \\hat{p} = \\frac{x}{n}'], use: 'Identifica si el número viene de toda la población (censo) o de una muestra.', ex: () => 'Censo 2020: edad mediana 29 años (parámetro). Encuesta a 1 000: 52 % (estadístico).' },
    { k: 'mas', cat: 'b', t: 'Muestreo aleatorio simple', c: '#1c7ed6', def: 'Todas las muestras posibles de tamaño n tienen la misma probabilidad de ser elegidas.', thm: ['Con reemplazo, las observaciones son independientes.'], f: ['\\binom{N}{n} \\text{ muestras sin reemplazo}', 'N^n \\text{ muestras ordenadas con reemplazo}'], use: 'Numera la población y elige con números aleatorios.', ex: () => 'N = 4, n = 2 sin reemplazo: C(4, 2) = 6 muestras.' },
    { k: 'dist', cat: 'd', t: 'Distribución muestral de un estimador', c: '#7048e8', def: 'Distribución de probabilidad de los valores del estimador en todas las muestras posibles de tamaño n.', thm: ['E(x̄) = μ: la media muestral es un estimador insesgado.', 'Con reemplazo, σ de x̄ es σ/√n.'], f: ['E(\\bar{x}) = \\sum \\bar{x} \\, P(\\bar{x}) = \\mu', '\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}'], use: 'Lista las muestras, calcula x̄ en cada una y agrupa los valores iguales.', ex: () => 'Población {2, 4, 6, 8}, n = 2: x̄ ∈ {3, 4, 5, 5, 6, 7}; E(x̄) = 5 = μ.' }
  ];
})();

/* ===================== Población vs. muestra con datos agrupados (verificación 109) ===================== */
(() => {
  if (!document.getElementById('pm-body')) return;
  const L = [5, 6, 7, 8, 9], X = [5.5, 6.5, 7.5, 8.5, 9.5], C = 1;
  const r4 = v => String(+v.toFixed(4)), r2 = v => v.toFixed(2);
  const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + r4(Math.abs(v));
  function calc(f) {
    const N = f.reduce((a, b) => a + b, 0), F = []; f.reduce((a, b, i) => (F[i] = a + b), 0);
    const sfx = f.reduce((a, v, i) => a + v * X[i], 0), m = sfx / N;
    const im = F.findIndex(v => v >= N / 2), Fa = im ? F[im - 1] : 0, me = L[im] + (N / 2 - Fa) / f[im] * C;
    const io = f.indexOf(Math.max(...f)), d1 = f[io] - (io ? f[io - 1] : 0), d2 = f[io] - (io < 4 ? f[io + 1] : 0), mo = L[io] + d1 / (d1 + d2) * C;
    const sab = f.reduce((a, v, i) => a + v * Math.abs(X[i] - m), 0), sq = f.reduce((a, v, i) => a + v * (X[i] - m) ** 2, 0);
    return { f, N, F, sfx, m, im, Fa, me, io, d1, d2, mo, sab, dm: sab / N, sq, apr: N - f[0] };
  }
  const P = calc([48, 84, 120, 92, 56]), M = calc([6, 7, 13, 9, 5]);
  P.v = P.sq / P.N; P.s = Math.sqrt(P.v); M.v = M.sq / (M.N - 1); M.s = Math.sqrt(M.v); M.vN = M.sq / M.N;
  /* número de muestras posibles C(400, 40) con logaritmos */
  let lg = 0; for (let i = 0; i < M.N; i++) lg += Math.log10(P.N - i) - Math.log10(i + 1);
  const ex = Math.floor(lg), man = (10 ** (lg - ex)).toFixed(2);
  const fpc = Math.sqrt((P.N - M.N) / (P.N - 1)), ee = P.s / Math.sqrt(M.N) * fpc, eeS = M.s / Math.sqrt(M.N) * fpc;
  const SIDE = {
    P: { d: P, t: 'Población', sub: 'los 400 alumnos · parámetros', c: '#7048e8', ic: 'bi-people-fill', n: 'N', m: '\\mu', s2: '\\sigma^2', s: '\\sigma', p: 'P' },
    M: { d: M, t: 'Muestra', sub: '40 alumnos al azar · estadísticos', c: '#1c7ed6', ic: 'bi-person-check-fill', n: 'n', m: '\\bar{x}', s2: 's^2', s: 's', p: '\\hat{p}' }
  };
  const PASOS = ['Tablas', 'Media', 'Mediana', 'Moda', 'Desviación media', 'Varianza y σ', 'Espacio muestral', 'Conclusiones'];
  const PM = { k: 0, todo: false };
  const cls = i => `${L[i]}–${L[i] + C}`;

  function tabla(S, k) {
    const d = S.d, mm = S.m.replace('\\bar{x}', 'x̄').replace('\\mu', 'μ');
    const cols = [['Clase', i => cls(i)], ['x', i => X[i]], [S.n === 'N' ? 'f' : 'f', i => d.f[i]], ['F', i => d.F[i]], ['fr', i => (100 * d.f[i] / d.N).toFixed(1) + ' %']];
    const sum = ['Σ', '', d.N, '', '100 %'];
    if (k >= 1) { cols.push(['f·x', i => r4(d.f[i] * X[i])]); sum.push(r4(d.sfx)); }
    if (k >= 4) { cols.push([`f·|x − ${mm}|`, i => r4(d.f[i] * Math.abs(X[i] - d.m))]); sum.push(r4(d.sab)); }
    if (k >= 5) { cols.push([`f·(x − ${mm})²`, i => r4(d.f[i] * (X[i] - d.m) ** 2)]); sum.push(r4(d.sq)); }
    const mark = i => (k === 2 && i === d.im) || (k === 3 && i === d.io) ? ' class="pm-hl"' : '';
    return `<div class="table-responsive"><table class="ntb ft pm-tb"><tr>${cols.map(c => `<th>${c[0]}</th>`).join('')}</tr>${X.map((_, i) => `<tr${mark(i)}>${cols.map(c => `<td>${c[1](i)}</td>`).join('')}</tr>`).join('')}<tr class="cur">${sum.map(v => `<td>${v}</td>`).join('')}</tr></table></div>`;
  }
  function paso(S, k) {
    const d = S.d, n = S.n, m = S.m, N = d.N;
    switch (k) {
      case 0: return stk(1, 'd', 'Datos agrupados', `${n} = ${N} alumnos · clases de amplitud c = 1 · marca de clase x = punto medio.`) + tabla(S, 0);
      case 1: return stk(1, 'f', 'Fórmula', fd(`${m} = \\frac{\\sum f x}{${n}}`)) + stk(2, 'c', 'Sustituir', fd(`${m} = \\frac{${r4(d.sfx)}}{${N}}`)) + stk(3, 'r', 'Media', ans(fi(`${m} = ${r4(d.m)}`)));
      case 2: return stk(1, 'd', 'Clase mediana', `${n}/2 = ${N / 2}: la primera F que llega a ${N / 2} es la de ${cls(d.im)} (F<sub>a</sub> = ${d.Fa}, f = ${d.f[d.im]}).`)
        + stk(2, 'f', 'Fórmula', fd(`Me = L_i + \\frac{\\frac{${n}}{2} - F_a}{f} \\cdot c`))
        + stk(3, 'c', 'Sustituir', fd(`Me = ${L[d.im]} + \\frac{${N / 2} - ${d.Fa}}{${d.f[d.im]}} \\cdot 1`)) + stk(4, 'r', 'Mediana', ans(fi(`Me = ${r4(d.me)}`)));
      case 3: return stk(1, 'd', 'Clase modal', `La mayor frecuencia es f = ${d.f[d.io]} en ${cls(d.io)}: d<sub>1</sub> = ${d.f[d.io]} − ${d.f[d.io - 1]} = ${d.d1}, d<sub>2</sub> = ${d.f[d.io]} − ${d.f[d.io + 1]} = ${d.d2}.`)
        + stk(2, 'f', 'Fórmula', fd('Mo = L_i + \\frac{d_1}{d_1 + d_2} \\cdot c'))
        + stk(3, 'c', 'Sustituir', fd(`Mo = ${L[d.io]} + \\frac{${d.d1}}{${d.d1} + ${d.d2}} \\cdot 1`)) + stk(4, 'r', 'Moda', ans(fi(`Mo = ${r4(d.mo)}`)));
      case 4: return tabla(S, 4) + stk(1, 'f', 'Fórmula', fd(`DM = \\frac{\\sum f |x - ${m}|}{${n}}`)) + stk(2, 'c', 'Sustituir', fd(`DM = \\frac{${r4(d.sab)}}{${N}}`)) + stk(3, 'r', 'Desviación media', ans(fi(`DM = ${r4(d.dm)}`)));
      case 5: {
        const den = n === 'N' ? 'N' : 'n - 1', dv = n === 'N' ? N : N - 1;
        return tabla(S, 5) + stk(1, 'f', 'Fórmula', fd(`${S.s2} = \\frac{\\sum f (x - ${m})^2}{${den}}`) + (n === 'N' ? '<div class="small">En la población se divide entre <b>N</b>.</div>' : '<div class="small">En la muestra se divide entre <b>n − 1</b> (corrección de Bessel).</div>'))
          + stk(2, 'c', 'Sustituir', fd(`${S.s2} = \\frac{${r4(d.sq)}}{${dv}}`)) + stk(3, 'r', 'Varianza', ans(fi(`${S.s2} = ${r4(d.v)}`)))
          + stk(4, 'r', 'Desviación estándar', ans(fi(`${S.s} = \\sqrt{${r4(d.v)}} = ${r4(d.s)}`)));
      }
      case 6: return n === 'N'
        ? stk(1, 'd', 'Un solo conjunto', 'La población es <b>una</b>: sus parámetros son números fijos (no cambian), pero casi nunca se conocen porque revisar a todos cuesta tiempo y dinero.')
          + stk(2, 'c', 'Aprobados (6 o más)', fd(`P = \\frac{${d.apr}}{${N}} = ${r4(d.apr / N)}`) + ans(`${(100 * d.apr / N).toFixed(0)} % aprobó`))
        : stk(1, 'f', 'Muestras posibles de 40 entre 400', fd(`\\binom{400}{40} \\approx ${man} \\times 10^{${ex}}`) + '<div class="small">Ese es el <b>espacio muestral</b> del muestreo: cada muestra posible da su propio x̄, por eso x̄ es una <b>variable aleatoria</b>.</div>')
          + stk(2, 'c', 'Aprobados (6 o más)', fd(`\\hat{p} = \\frac{${d.apr}}{${N}} = ${r4(d.apr / N)}`) + ans(`${(100 * d.apr / N).toFixed(1)} % aprobó`))
          + stk(3, 'v', '¿Cuánto suele variar x̄?', fd(`\\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}} \\sqrt{\\frac{N - n}{N - 1}} = \\frac{${r4(P.s)}}{\\sqrt{40}} \\sqrt{\\frac{360}{399}} \\approx ${r4(ee)}`) + `<div class="small">El error de esta muestra, |${r4(M.m)} − ${r4(P.m)}| = ${r4(Math.abs(M.m - P.m))}, es menor que un error estándar: es un error <b>normal</b> del azar.</div>`);
      case 7: return n === 'N'
        ? `<ul class="pm-con"><li><b>Describe con certeza</b>: la calificación media de los 400 es μ = ${r4(P.m)} y σ = ${r4(P.s)}.</li><li>El ${(100 * P.apr / P.N).toFixed(0)} % aprobó: es un dato, no una estimación.</li><li>Media ≈ mediana ≈ moda (${r2(P.m)}, ${r2(P.me)}, ${r2(P.mo)}): las calificaciones son casi simétricas alrededor de 7.5.</li><li>Sirve para decisiones institucionales (p. ej., cuántos asesores pedir para los ${P.f[0]} reprobados).</li></ul>`
        : `<ul class="pm-con"><li><b>Estima</b>: «la media de todos ronda ${r2(M.m)}». Con 95 % de confianza, μ está entre ${r2(M.m - 1.96 * eeS)} y ${r2(M.m + 1.96 * eeS)} (usando s; aquí sí contiene a μ).</li><li>Estima que aprobó cerca del ${(100 * M.apr / M.N).toFixed(0)} % (el real es ${(100 * P.apr / P.N).toFixed(0)} %).</li><li>Revisar 40 en vez de 400 ahorra el 90 % del trabajo, a cambio de un pequeño error.</li><li>Solo es válido si la muestra es <b>aleatoria</b>: 40 alumnos de un solo grupo no representan al plantel.</li></ul>`;
    }
    return '';
  }
  function grafica() {
    const W = 560, H = 250, l = 40, r = 12, t = 16, b = 34, bw = (W - l - r) / 5, sy = v => H - b - v / .46 * (H - t - b), sx = x => l + (x - 5) * bw;
    let s = [0, .1, .2, .3].map(v => `<line x1="${l}" x2="${W - r}" y1="${sy(v)}" y2="${sy(v)}" stroke="#e2e8f0"/><text x="${l - 6}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="#64748b">${v * 100} %</text>`).join('');
    X.forEach((x, i) => {
      const fp = P.f[i] / P.N, fm = M.f[i] / M.N, x0 = sx(L[i]);
      s += `<rect class="pm-bar" x="${x0 + bw * .1}" y="${sy(fp)}" width="${bw * .38}" height="${sy(0) - sy(fp)}" fill="#7048e8" rx="3"><title>Población ${cls(i)}: ${(100 * fp).toFixed(1)} %</title></rect><rect class="pm-bar" x="${x0 + bw * .52}" y="${sy(fm)}" width="${bw * .38}" height="${sy(0) - sy(fm)}" fill="#1c7ed6" rx="3"><title>Muestra ${cls(i)}: ${(100 * fm).toFixed(1)} %</title></rect><text x="${x0 + bw / 2}" y="${H - b + 14}" text-anchor="middle" font-size="11" fill="#334155">${cls(i)}</text>`;
    });
    const k = PM.todo ? 1 : PM.k, mk = [];
    if (k === 1 || k >= 4) mk.push([P.m, 'μ', '#7048e8'], [M.m, 'x̄', '#1c7ed6']);
    if (k === 2) mk.push([P.me, 'Me pob.', '#7048e8'], [M.me, 'Me mues.', '#1c7ed6']);
    if (k === 3) mk.push([P.mo, 'Mo pob.', '#7048e8'], [M.mo, 'Mo mues.', '#1c7ed6']);
    mk.forEach(([x, tx, c], j) => { s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(0)}" y2="${t + 4 + j * 13}" stroke="${c}" stroke-width="2" stroke-dasharray="5 3"/><text x="${sx(x) + (j ? 4 : -4)}" y="${t + 12 + j * 13}" text-anchor="${j ? 'start' : 'end'}" font-size="11" font-weight="800" fill="${c}">${tx} = ${r2(x)}</text>`; });
    if (k === 5 || k === 4) { const y = sy(.37); s += `<line x1="${sx(P.m - P.s)}" x2="${sx(P.m + P.s)}" y1="${y}" y2="${y}" stroke="#7048e8" stroke-width="4" opacity=".55"/><line x1="${sx(M.m - M.s)}" x2="${sx(M.m + M.s)}" y1="${y + 7}" y2="${y + 7}" stroke="#1c7ed6" stroke-width="4" opacity=".55"/><text x="${W - r}" y="${y + 3}" text-anchor="end" font-size="10" fill="#334155">media ± desv. estándar</text>`; }
    s += `<text x="${W - r}" y="${H - 4}" text-anchor="end" font-size="10" fill="#64748b">calificación</text>`;
    return `<svg class="ch pm-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frecuencias relativas por clase: población (violeta) y muestra (azul)">${s}</svg><div class="pm-leg"><span style="--c:#7048e8">Población (N = 400)</span><span style="--c:#1c7ed6">Muestra (n = 40)</span></div>`;
  }
  const FILAS = [
    [0, 'Tamaño', 'N = 400', 'n = 40', '−360', 'La muestra es el 10 % de la población.'],
    [1, 'Media', `μ = ${r4(P.m)}`, `x̄ = ${r4(M.m)}`, sg(M.m - P.m), 'Muy cercana; otra muestra daría otro x̄.'],
    [2, 'Mediana', r4(P.me), r4(M.me), sg(M.me - P.me), 'Ambas, cerca de la media: datos casi simétricos.'],
    [3, 'Moda', r4(P.mo), r4(M.mo), sg(M.mo - P.mo), 'Misma clase modal; la moda es la medida más inestable.'],
    [4, 'Desviación media', r4(P.dm), r4(M.dm), sg(M.dm - P.dm), 'Casi un punto de alejamiento típico en ambas.'],
    [5, 'Varianza', `σ² = ${r4(P.v)} (÷N)`, `s² = ${r4(M.v)} (÷(n−1))`, sg(M.v - P.v), `Con ÷n daría ${r4(M.vN)}: subestima.`],
    [5, 'Desviación estándar', `σ = ${r4(P.s)}`, `s = ${r4(M.s)}`, sg(M.s - P.s), 'La dispersión se estima bien.'],
    [6, 'Aprobados', `P = ${r4(P.apr / P.N)}`, `p̂ = ${r4(M.apr / M.N)}`, sg(M.apr / M.N - P.apr / P.N), 'Diferencia de 3 puntos porcentuales.'],
    [6, 'Muestras posibles', '1 (todos)', `${man} × 10<sup>${ex}</sup>`, '', 'Por eso el estadístico es una variable aleatoria.']
  ];
  const NOTA = [
    'La muestra tiene 10 veces menos alumnos, pero sus <b>porcentajes</b> por clase se parecen a los de la población (por ejemplo, 30 % y 32.5 % en la clase 7–8). Compara siempre frecuencias <b>relativas</b>, no absolutas.',
    `x̄ = ${r4(M.m)} queda a ${r4(Math.abs(M.m - P.m))} de μ = ${r4(P.m)}. Las fórmulas son iguales; solo cambia la notación (μ y N frente a x̄ y n).`,
    `Mediana: ${r4(M.me)} frente a ${r4(P.me)}. Las dos quedan junto a su media: la distribución es casi simétrica en ambos casos.`,
    `La clase modal es la misma (7–8), pero la moda pasa de ${r4(P.mo)} a ${r4(M.mo)}: depende de las clases vecinas, que en una muestra chica cambian mucho.`,
    `DM: ${r4(P.dm)} frente a ${r4(M.dm)}. En promedio, una calificación se aleja casi un punto de la media, en la población y en la muestra.`,
    `La varianza es la que más cambia de fórmula: en la muestra se divide entre n − 1 (39). Si se dividiera entre n daría ${r4(M.vN)} y, en promedio, se quedaría corta respecto a σ².`,
    `Hay ${man} × 10<sup>${ex}</sup> muestras posibles de 40 alumnos y cada una da un x̄ distinto: el estadístico <b>varía de muestra en muestra</b>, el parámetro no.`,
    'Con la población se <b>describe</b> (certeza, pero cuesta revisar a todos); con la muestra se <b>estima</b> (rápido y barato, con un margen de error que se puede medir).'
  ];
  function pmR() {
    const k = PM.k, lista = PM.todo ? PASOS.map((_, i) => i) : [k];
    $('#pm-steps').innerHTML = PASOS.map((t, i) => `<button type="button" class="${!PM.todo && i === k ? 'on' : ''} ${i < k || PM.todo ? 'vis' : ''}" data-a="pmK" data-v="${i}"><span>${i + 1}</span>${t}</button>`).join('');
    $('#pm-body').innerHTML = `<div class="row g-3">${['P', 'M'].map(id => { const S = SIDE[id]; return `<div class="col-lg-6"><div class="pm-col" style="--c:${S.c}"><div class="pm-colh"><i class="bi ${S.ic} me-1"></i>${S.t} <span>${S.sub}</span></div>${lista.map(j => `<div class="pm-blk">${PM.todo ? `<div class="pm-bt">${j + 1}. ${PASOS[j]}</div>` : ''}${paso(S, j)}</div>`).join('')}</div></div>`; }).join('')}</div>`
      + `<div class="pm-nota"><i class="bi bi-arrow-left-right me-1"></i><b>¿Qué cambia?</b> ${PM.todo ? NOTA[7] : NOTA[k]}</div>`;
    $('#pm-chart').innerHTML = grafica();
    const hasta = PM.todo ? 7 : k;
    $('#pm-cmp').innerHTML = `<table class="ntb pm-cmp"><tr><th>Medida</th><th>Población</th><th>Muestra</th><th>Muestra − población</th><th class="d-none d-md-table-cell">Lectura</th></tr>${FILAS.filter(f => f[0] <= hasta).map(f => `<tr class="${f[0] === k && !PM.todo ? 'pm-new' : ''}"><td class="fw-bold text-start">${f[1]}</td><td>${f[2]}</td><td>${f[3]}</td><td class="pm-dif">${f[4]}</td><td class="d-none d-md-table-cell small text-start">${f[5]}</td></tr>`).join('')}</table>`;
    $('#pm-sig').disabled = PM.todo || k === PASOS.length - 1; $('#pm-ant').disabled = PM.todo || k === 0;
    $('#pm-cnt').textContent = PM.todo ? 'Todo el proceso' : `Paso ${k + 1} de ${PASOS.length}`;
    if (typeof math === 'function') math($('#pm'));
  }
  ACT.pmK = el => { PM.k = +el.dataset.v; PM.todo = false; pmR(); };
  ACT.pmSig = () => { if (PM.k < PASOS.length - 1) PM.k++; PM.todo = false; pmR(); };
  ACT.pmAnt = () => { if (PM.k > 0) PM.k--; PM.todo = false; pmR(); };
  ACT.pmTodo = () => { PM.todo = true; pmR(); };
  ACT.pmRei = () => { PM.k = 0; PM.todo = false; pmR(); };
  RENDERS.push(pmR);
})();
