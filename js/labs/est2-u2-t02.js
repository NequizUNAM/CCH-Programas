/* EST2-U2-T02 · Media y proporción muestrales (TLC). Usa js/labs/est/motor-est.js (campana, PhiT, openTable…). */
(() => {
  MOTOR.clave = 'est2-22';
  MOTOR.grupos = [['t', 'TLC', '#2f9e44', 'bi-bell-fill'], ['m', 'Media muestral', '#1c7ed6', 'bi-bar-chart-fill'], ['p', 'Proporción muestral', '#e8590c', 'bi-pie-chart-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  const g4 = v => String(+(+v).toFixed(4));
  const P0 = [
    { t: 'Uniforme', c: '#1c7ed6', mu: 5, sd: 10 / Math.sqrt(12), x0: 0, x1: 10, gen: () => 10 * Math.random(), f: x => x >= 0 && x <= 10 ? .1 : 0, d: 'Tiempo de espera (min) de un autobús que pasa cada 10 min.' },
    { t: 'Sesgada', c: '#e8590c', mu: 4, sd: 4, x0: 0, x1: 20, gen: () => -4 * Math.log(1 - Math.random()), f: x => x < 0 ? 0 : Math.exp(-x / 4) / 4, d: 'Tiempo (min) entre llegadas de clientes: muchos tiempos cortos y pocos muy largos (exponencial, media 4).' },
    { t: 'Bimodal', c: '#7048e8', mu: 6, sd: Math.sqrt(10), x0: -1, x1: 13, gen: () => (Math.random() < .5 ? 3 : 9) + gauss(Math.random), f: x => .5 * nd(x, 3, 1) + .5 * nd(x, 9, 1), d: 'Mezcla de dos grupos (50 % alrededor de 3 y 50 % alrededor de 9).' },
    { t: 'Un dado', c: '#2f9e44', mu: 3.5, sd: Math.sqrt(35 / 12), x0: .5, x1: 6.5, gen: () => 1 + Math.floor(6 * Math.random()), dis: true, d: 'Resultado de lanzar un dado equilibrado (discreta).' }
  ];

  /* ===================== 1. Simulador del TLC ===================== */
  const T = { i: 1, n: 2, xs: [] };
  function popChart(P) {
    const c = CH({ W: 320, H: 150, x0: P.x0, x1: P.x1, y1: P.dis ? .25 : Math.max(...Array.from({ length: 80 }, (_, k) => P.f(P.x0 + (P.x1 - P.x0) * k / 79))) * 1.25, l: 10, r: 10, b: 24 });
    let s = c.axis(tickSet(Math.ceil(P.x0), Math.floor(P.x1), P.dis ? 1 : niceStep(P.x1 - P.x0, 6)));
    s += P.dis ? [1, 2, 3, 4, 5, 6].map(k => `<rect x="${c.sx(k - .35)}" width="${c.sx(k + .35) - c.sx(k - .35)}" y="${c.sy(1 / 6)}" height="${c.sy(0) - c.sy(1 / 6)}" fill="${P.c}" opacity=".7"/>`).join('') : `<path d="${c.area(P.f, P.x0, P.x1, 200)}" fill="${P.c}" opacity=".35"/>` + bell('', c.pth(P.f, P.x0, P.x1, 200), P.c, 2.5);
    return c.svg(s + c.txt(c.W / 2, c.t + 6, 'Población', 'cap s'));
  }
  function s1R() {
    const P = P0[T.i], n = T.n, se = P.sd / Math.sqrt(n);
    $('#tl-tabs').innerHTML = P0.map((p, i) => `<button style="--c:${p.c}" class="${i === T.i ? 'on' : ''}" data-a="tlT" data-v="${i}">${p.t}</button>`).join('');
    $('#tl-nv').textContent = n; $('[data-in="tlN"]').value = n;
    $('#tl-pob').innerHTML = popChart(P) + `<div class="small px-2 pb-1">${P.d} μ = ${g4(P.mu)}, σ = ${g4(P.sd)}.</div>`;
    const lo = Math.max(P.x0, P.mu - 4.2 * se), hi = Math.min(P.x1, P.mu + 4.2 * se), k = 36, w = (hi - lo) / k, cnt = Array(k).fill(0);
    T.xs.forEach(v => { const b = Math.floor((v - lo) / w); if (b >= 0 && b < k) cnt[b]++; });
    const dens = cnt.map(v => T.xs.length ? v / (T.xs.length * w) : 0), ym = Math.max(...dens, nd(P.mu, P.mu, se)) * 1.15;
    const c = CH({ x0: lo, x1: hi, y1: ym, H: 280 }); let s = c.yax(tickSet(0, ym, niceStep(ym, 5)), v => +v.toFixed(3)) + c.axis(tickSet(lo, hi, niceStep(hi - lo, 10)), v => +v.toFixed(2));
    s += dens.map((v, b) => `<rect x="${c.sx(lo + b * w) + .5}" width="${Math.max(0, c.sx(lo + (b + 1) * w) - c.sx(lo + b * w) - 1)}" y="${c.sy(v)}" height="${c.sy(0) - c.sy(v)}" fill="${P.c}" opacity=".45"/>`).join('');
    s += bell('', c.pth(x => nd(x, P.mu, se), lo, hi), '#e03131', 3) + c.txt(c.W - c.r, c.t + 10, `Normal N(μ, σ/√n) = N(${g4(P.mu)}, ${g4(se)})`, 'cap', 'end').replace('class="cap"', 'class="cap" fill="#e03131"') + c.txt(c.W - c.r, c.H - 4, 'media muestral x̄', 'cap s', 'end');
    $('#tl-chart').innerHTML = c.svg(s);
    const m = T.xs.length, mx = m ? T.xs.reduce((a, b) => a + b, 0) / m : 0, sx = m > 1 ? Math.sqrt(T.xs.reduce((a, v) => a + (v - mx) ** 2, 0) / (m - 1)) : 0;
    $('#tl-kpi').innerHTML = kpi('Muestras', m, '#334155') + (m ? kpi('Media de x̄', mx.toFixed(3), '#e03131', 1) + kpi('μ', g4(P.mu), '#2f9e44', 2) + kpi('Desv. de x̄', sx.toFixed(3), '#e8590c', 3) + kpi('σ/√n', se.toFixed(3), '#7048e8', 4) : '');
    $('#tl-info').innerHTML = !m ? 'Cada muestra de tamaño n da una media x̄; el histograma reúne miles de ellas.' : n === 1 ? 'Con n = 1, cada «media» es un solo dato: el histograma reproduce la forma de la población.' : `Con n = ${n}, las medias se agrupan alrededor de μ con desviación ${sx.toFixed(3)} ≈ σ/√n = ${se.toFixed(3)}. ${n >= 30 ? 'Ya se ajustan muy bien a la normal roja, aunque la población no sea normal.' : 'Aumenta n: la forma se vuelve cada vez más normal (en la práctica, n ≥ 30).'}`;
  }
  const simT = k => { const P = P0[T.i]; for (let r = 0; r < k; r++) { let s = 0; for (let j = 0; j < T.n; j++) s += P.gen(); T.xs.push(s / T.n); } s1R(); };
  ACT.tlT = el => { T.i = +el.dataset.v; T.xs = []; simT(1000); }; ACT.tl1 = () => simT(100); ACT.tl2 = () => simT(2000); ACT.tl0 = () => { T.xs = []; s1R(); };
  INP.tlN = el => { T.n = +el.value; T.xs = []; simT(1000); };
  RENDERS.push(() => { if (!T.xs.length) simT(1000); else s1R(); });

  /* ===================== 2. Distribución de x̄ ===================== */
  const DX = { mu: 60, s: 12, n: 16 };
  function s2R() {
    const { mu, s, n } = DX, se = s / Math.sqrt(n); $('#dx-mv').textContent = mu; $('#dx-sv').textContent = s; $('#dx-nv').textContent = n;
    const x0 = mu - 4 * s, x1 = mu + 4 * s, c = CH({ x0, x1, y1: nd(mu, mu, se) * 1.12, H: 270 });
    let sv = c.axis(tickSet(x0, x1, niceStep(x1 - x0, 10))) + `<path d="${c.area(x => nd(x, mu, s), x0, x1)}" fill="#94a3b8" opacity=".25"/>` + bell('', c.pth(x => nd(x, mu, s), x0, x1), '#64748b', 2) + `<path d="${c.area(x => nd(x, mu, se), x0, x1, 300)}" fill="#1c7ed6" opacity=".25"/>` + bell('', c.pth(x => nd(x, mu, se), x0, x1, 300), '#1c7ed6', 3);
    sv += `<g font-size="11" font-weight="700"><line x1="${c.l + 8}" x2="${c.l + 26}" y1="${c.t + 6}" y2="${c.t + 6}" stroke="#64748b" stroke-width="2"/><text x="${c.l + 30}" y="${c.t + 10}">Población X: N(${mu}, ${s})</text><line x1="${c.l + 8}" x2="${c.l + 26}" y1="${c.t + 22}" y2="${c.t + 22}" stroke="#1c7ed6" stroke-width="3"/><text x="${c.l + 30}" y="${c.t + 26}">Media muestral x̄: N(${mu}, ${g4(se)})</text></g>`;
    $('#dx-chart').innerHTML = c.svg(sv);
    $('#dx-pasos').innerHTML = stk(1, 'f', 'Parámetros de x̄', fd('\\mu_{\\bar{x}} = \\mu \\qquad \\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}')) + stk(2, 'c', 'Sustituir', fd(`\\mu_{\\bar{x}} = ${mu} \\qquad \\sigma_{\\bar{x}} = \\frac{${s}}{\\sqrt{${n}}} = ${g4(se)}`)) + ans(`x̄ ~ N(${mu}, ${g4(se)})`);
    math($('#dx-pasos'));
  }
  INP.dxM = el => { DX.mu = +el.value; s2R(); }; INP.dxS = el => { DX.s = +el.value; s2R(); }; INP.dxN = el => { DX.n = +el.value; s2R(); };
  RENDERS.push(s2R);

  /* ===================== Resolver probabilidades normales (x̄ y p̂) ===================== */
  function probNormal(o) {
    /* o = { mu, se, t, a, b, sim:'\\bar{x}', seTex, seVal, txt } */
    const za = z2((o.a - o.mu) / o.se), zb = z2((o.b - o.mu) / o.se), Fa = PhiT(za), Fb = PhiT(zb);
    const P = o.t === 'lt' ? Fa : o.t === 'gt' ? r4(1 - Fa) : r4(Fb - Fa), lo = Math.min(o.a, o.b), hi = Math.max(o.a, o.b);
    const reg = o.t === 'lt' ? [[-1e9, o.a]] : o.t === 'gt' ? [[o.a, 1e9]] : [[lo, hi]];
    const S = o.sim, et = o.t === 'lt' ? `P(${S} < ${o.a})` : o.t === 'gt' ? `P(${S} > ${o.a})` : `P(${o.a} < ${S} < ${o.b})`;
    let h = stk(1, 'd', 'Datos', o.datos);
    h += stk(2, 'f', 'Error estándar', fd(o.seTex));
    h += stk(3, 'f', 'Estandarizar', fd(`z = \\frac{${S} - ${o.muTex}}{${o.seSym}}`));
    h += stk(4, 'c', 'Sustituir', fd(`z = \\frac{${o.a} - ${o.mu}}{${g4(o.se)}} = ${nf(za.toFixed(2))}`) + (o.t === 'bt' ? fd(`z = \\frac{${o.b} - ${o.mu}}{${g4(o.se)}} = ${nf(zb.toFixed(2))}`) : ''));
    h += stk(5, 'c', 'Tabla Z', o.t === 'lt' ? fd(`${et} = \\Phi(${nf(za.toFixed(2))}) = ${f4(Fa)}`) : o.t === 'gt' ? fd(`${et} = 1 - \\Phi(${nf(za.toFixed(2))}) = 1 - ${f4(Fa)} = ${f4(P)}`) : fd(`${et} = \\Phi(${nf(zb.toFixed(2))}) - \\Phi(${nf(za.toFixed(2))}) = ${f4(Fb)} - ${f4(Fa)} = ${f4(P)}`))
      + `<button class="btn btn-sm btn-success rounded-pill mt-1" data-a="verZ" data-z="${za},${o.t === 'bt' ? zb : ''}"><i class="bi bi-table me-1"></i>Ver en la tabla Z</button>`;
    h += ans(`${et.replace('\\bar{x}', 'x̄').replace('\\hat{p}', 'p̂')} = ${f4(P)} ≈ ${(P * 100).toFixed(2)} %`);
    return { h, P, reg: reg.map(r => [r[0], r[1], '#e03131']) };
  }
  ACT.verZ = el => openTable(el.dataset.z.split(',').filter(Boolean).map(Number));

  /* ===================== 3. Probabilidades con x̄ ===================== */
  function s3R() {
    const mu = +$('#pm-mu').value, s = Math.abs(+$('#pm-s').value) || 1, n = Math.max(1, Math.round(+$('#pm-n').value) || 1), t = $('#pm-t').value, a = +$('#pm-a').value, b = +$('#pm-b').value, se = s / Math.sqrt(n);
    $('#pm-b').disabled = t !== 'bt';
    const r = probNormal({ mu, se, t, a, b, sim: '\\bar{x}', muTex: '\\mu', seSym: '\\sigma / \\sqrt{n}', seTex: `\\sigma_{\\bar{x}} = \\frac{${s}}{\\sqrt{${n}}} = ${g4(se)}`, datos: `μ = ${mu}, σ = ${s}, n = ${n}. ${n >= 30 ? 'Como n ≥ 30, por el TLC x̄ es aproximadamente normal.' : 'Con n < 30 se requiere que la población sea normal.'}` });
    $('#pm-chart').innerHTML = campana({ mu, sd: se, reg: r.reg, et: 'x̄', marcas: [[a, 'a', '#0f172a']].concat(t === 'bt' ? [[b, 'b', '#0f172a']] : []) });
    $('#pm-pasos').innerHTML = r.h; math($('#pm-pasos'));
  }
  INP.pmI = () => s3R();
  RENDERS.push(s3R);

  /* ===================== 4. Distribución de p̂ (simulación) ===================== */
  const PP = { p: 30, n: 10, ps: [] };
  function s4R() {
    const p = PP.p / 100, n = PP.n, q = 1 - p, se = Math.sqrt(p * q / n); $('#pp-pv').textContent = p.toFixed(2); $('#pp-nv').textContent = n;
    const cnt = {}; PP.ps.forEach(v => { cnt[v] = (cnt[v] || 0) + 1; });
    const ks = Object.keys(cnt).map(Number), m = PP.ps.length, w = 1 / n, ym = Math.max(nd(p, p, se), ...ks.map(k => cnt[k] / (m * w))) * 1.15;
    const c = CH({ x0: 0, x1: 1, y1: ym, H: 270 }); let s = c.yax(tickSet(0, ym, niceStep(ym, 5)), v => +v.toFixed(2)) + c.axis(tickSet(0, 1, .1), v => v.toFixed(1));
    s += ks.map(k => { const v = cnt[k] / (m * w); return `<rect x="${c.sx(k - w * .45)}" width="${Math.max(1, c.sx(k + w * .45) - c.sx(k - w * .45))}" y="${c.sy(v)}" height="${c.sy(0) - c.sy(v)}" fill="#e8590c" opacity=".45"/>`; }).join('');
    s += bell('', c.pth(x => nd(x, p, se), 0, 1, 300), '#e03131', 3) + c.txt(c.W - c.r, c.H - 4, 'proporción muestral p̂', 'cap s', 'end');
    $('#pp-chart').innerHTML = c.svg(s);
    const ok = n * p >= 5 && n * q >= 5, mp = m ? PP.ps.reduce((a, b) => a + b, 0) / m : 0;
    $('#pp-kpi').innerHTML = kpi('np', +(n * p).toFixed(2), n * p >= 5 ? '#2f9e44' : '#e03131') + kpi('nq', +(n * q).toFixed(2), n * q >= 5 ? '#2f9e44' : '#e03131', 1) + kpi('√(pq/n)', se.toFixed(4), '#7048e8', 2) + (m ? kpi('Media de p̂', mp.toFixed(3), '#e03131', 3) : '');
    $('#pp-info').innerHTML = `${ok ? '<span class="okb"><i class="bi bi-check-circle-fill"></i> np ≥ 5 y nq ≥ 5:</span> la curva roja N(p, √(pq/n)) describe bien la distribución de p̂.' : '<span class="nob"><i class="bi bi-x-circle-fill"></i> Todavía no se cumple np ≥ 5 y nq ≥ 5:</span> p̂ es discreta y asimétrica; aumenta n.'} Las barras son ${m} proporciones simuladas.`;
  }
  const simP = k => { const p = PP.p / 100; for (let r = 0; r < k; r++) { let x = 0; for (let j = 0; j < PP.n; j++) if (Math.random() < p) x++; PP.ps.push(x / PP.n); } s4R(); };
  ACT.pp1 = () => simP(2000); ACT.pp0 = () => { PP.ps = []; s4R(); };
  INP.ppP = el => { PP.p = +el.value; PP.ps = []; simP(2000); }; INP.ppN = el => { PP.n = +el.value; PP.ps = []; simP(2000); };
  RENDERS.push(() => { if (!PP.ps.length) simP(2000); else s4R(); });

  /* ===================== 5. Probabilidades con p̂ ===================== */
  function s5R() {
    const p = Math.min(.99, Math.max(.01, +$('#qp-p').value || .5)), n = Math.max(1, Math.round(+$('#qp-n').value) || 1), t = $('#qp-t').value, a = +$('#qp-a').value, b = +$('#qp-b').value, q = 1 - p, se = Math.sqrt(p * q / n);
    $('#qp-b').disabled = t !== 'bt';
    const cond = n * p >= 5 && n * q >= 5;
    const r = probNormal({ mu: p, se, t, a, b, sim: '\\hat{p}', muTex: 'p', seSym: '\\sqrt{pq/n}', seTex: `\\sigma_{\\hat{p}} = \\sqrt{\\frac{${p} \\cdot ${g4(q)}}{${n}}} = ${g4(se)}`, datos: `p = ${p}, q = ${g4(q)}, n = ${n}. np = ${g4(n * p)} y nq = ${g4(n * q)} ${cond ? 'son ≥ 5: se puede usar la normal.' : '<b style="color:#e03131">no cumplen ≥ 5: la aproximación normal no es confiable.</b>'}` });
    $('#qp-chart').innerHTML = campana({ mu: p, sd: se, reg: r.reg, et: 'p̂', dec: 3, marcas: [[a, 'a', '#0f172a']].concat(t === 'bt' ? [[b, 'b', '#0f172a']] : []) });
    $('#qp-pasos').innerHTML = r.h; math($('#qp-pasos'));
  }
  INP.qpI = () => s5R();
  RENDERS.push(s5R);

  MOTOR.formCats = [['t', 'TLC', '#2f9e44'], ['m', 'Media muestral', '#1c7ed6'], ['p', 'Proporción muestral', '#e8590c']];
  MOTOR.manual = () => [
    { k: 'tlc', cat: 't', t: 'Teorema del Límite Central', c: '#2f9e44', def: 'Para muestras aleatorias de tamaño n suficientemente grande, la media muestral es aproximadamente normal, sin importar la forma de la población.', thm: ['En la práctica basta n ≥ 30; si la población es normal, vale para cualquier n.'], f: ['\\bar{x} \\sim N\\left(\\mu, \\frac{\\sigma}{\\sqrt{n}}\\right)'], use: 'Permite usar la tabla Z para calcular probabilidades sobre x̄.', ex: () => 'Población exponencial con μ = σ = 4 y n = 36: x̄ ~ N(4, 0.667).' },
    { k: 'dmed', cat: 'm', t: 'Distribución muestral de la media', c: '#1c7ed6', def: 'Distribución de los valores de x̄ en todas las muestras de tamaño n.', thm: ['μ de x̄ = μ (sin sesgo).', 'El error estándar disminuye con √n.'], f: ['\\mu_{\\bar{x}} = \\mu \\qquad \\sigma_{\\bar{x}} = \\frac{\\sigma}{\\sqrt{n}}', 'z = \\frac{\\bar{x} - \\mu}{\\sigma / \\sqrt{n}}'], dn: [['\\mu', 'media poblacional'], ['\\sigma', 'desviación poblacional'], ['n', 'tamaño de muestra']], use: 'Estandariza x̄ con el error estándar y busca el área en la tabla Z.', ex: () => `μ = 170, σ = 8, n = 36: P(x̄ > 172) = 1 − Φ(1.5) = ${f4(1 - PhiT(1.5))}.` },
    { k: 'dprop', cat: 'p', t: 'Distribución muestral de la proporción', c: '#e8590c', def: 'Distribución de p̂ = x/n en todas las muestras de tamaño n.', thm: ['Es aproximadamente normal si np ≥ 5 y nq ≥ 5.'], f: ['\\mu_{\\hat{p}} = p \\qquad \\sigma_{\\hat{p}} = \\sqrt{\\frac{pq}{n}}', 'z = \\frac{\\hat{p} - p}{\\sqrt{pq/n}}'], use: 'Verifica la condición, estandariza y usa la tabla Z.', ex: () => `p = 0.4, n = 100: P(p̂ > 0.5) = 1 − Φ(2.04) = ${f4(1 - PhiT(2.04))}.` }
  ];
})();
