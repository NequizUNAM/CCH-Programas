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
