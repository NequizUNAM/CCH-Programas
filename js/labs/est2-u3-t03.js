/* EST2-U3-T03 · Contraste de hipótesis para μ y p. Usa js/labs/est/motor-est.js. */
(() => {
  MOTOR.clave = 'est2-33';
  MOTOR.grupos = [['c', 'Conceptos', '#2f9e44', 'bi-1-circle-fill'], ['m', 'Para la media', '#1c7ed6', 'bi-rulers'], ['p', 'Para la proporción', '#e8590c', 'bi-pie-chart-fill'], ['a', 'Problemas', '#7048e8', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  const g4 = v => String(+(+v).toFixed(4));
  const zcrit = (t, a) => +Phinv(t === 'ne' ? 1 - a / 2 : 1 - a).toFixed(3);   /* 1.645 · 1.96 · 2.576 (bilateral); 1.282 · 1.645 · 2.326 (una cola) */
  const SIG = { ne: '\\neq', lt: '<', gt: '>' }, NOM = { ne: 'bilateral', lt: 'unilateral izquierda', gt: 'unilateral derecha' };
  const pval = (t, z) => { const zz = z2(z); return t === 'lt' ? PhiT(zz) : t === 'gt' ? r4(1 - PhiT(zz)) : r4(2 * (1 - PhiT(Math.abs(zz)))); };
  const rechaza = (t, z, zc) => t === 'lt' ? z <= -zc : t === 'gt' ? z >= zc : Math.abs(z) >= zc;
  const regiones = (t, zc) => t === 'lt' ? [[-9, -zc, '#e03131']] : t === 'gt' ? [[zc, 9, '#e03131']] : [[-9, -zc, '#e03131'], [zc, 9, '#e03131']];

  /* ===================== 1. Parejas de hipótesis ===================== */
  const HP = [
    ['Un fabricante afirma que sus focos duran en promedio 1 000 h. Un cliente sospecha que duran <b>menos</b>.', 'lt', '\\mu', '1000'],
    ['Una escuela quiere saber si el promedio de su examen de ingreso <b>cambió</b> respecto al histórico de 7.2.', 'ne', '\\mu', '7.2'],
    ['Una vecina quiere demostrar que <b>más del 60 %</b> de los vecinos apoya construir un parque.', 'gt', 'p', '0.60'],
    ['Control de calidad verifica si la proporción de piezas defectuosas es <b>distinta</b> del 2 % aceptado.', 'ne', 'p', '0.02'],
    ['Un nutriólogo sospecha que un cereal tiene <b>más</b> azúcar que los 10 g por porción de la etiqueta.', 'gt', '\\mu', '10']
  ], HR = {};
  function s1R() {
    $('#hp-quiz').innerHTML = HP.map((q, i) => { const r = HR[i];
      return `<div class="col-md-6"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${['#1c7ed6', '#2f9e44', '#e8590c', '#7048e8', '#c2255c'][i]}"><div class="small fw-bold mb-2">${i + 1}. ${q[0]}</div><div class="small mb-1">${fi(`H_0: ${q[2]} = ${q[3]}`)} contra…</div><div class="d-flex flex-wrap gap-1">${['ne', 'lt', 'gt'].map(t => `<button type="button" class="est-opt ${r === undefined ? '' : t === q[1] ? 'ok' : r === t ? 'mal' : ''}" style="--c:${t === 'ne' ? '#7048e8' : t === 'lt' ? '#1c7ed6' : '#e8590c'}" data-a="hpA" data-i="${i}" data-v="${t}">${fi(`H_1: ${q[2]} ${SIG[t]} ${q[3]}`)}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb">Prueba <b>${NOM[q[1]]}</b>: ${q[1] === 'ne' ? 'interesa un cambio en cualquier dirección.' : q[1] === 'lt' ? 'se sospecha un valor menor.' : 'se sospecha un valor mayor.'}</div>`}</div></div>`; }).join('');
    const t = Object.keys(HR).length, ok = Object.keys(HR).filter(i => HR[i] === HP[i][1]).length;
    $('#hp-score').innerHTML = t ? `Aciertos: <span style="color:#e03131">${ok} de ${t}</span>` : '';
    math($('#hp-quiz'));
  }
  ACT.hpA = el => { HR[el.dataset.i] = el.dataset.v; s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Región de rechazo y valor p ===================== */
  const RR = { t: 'gt', a: .05, z: 1.85 };
  function s2R() {
    const { t, a } = RR, z = RR.z, zc = zcrit(t, a), pv = pval(t, z), rej = rechaza(t, z, zc);
    $('#rr-tipo').innerHTML = [['ne', 'Bilateral ≠'], ['lt', 'Izquierda <'], ['gt', 'Derecha >']].map(x => `<button style="--c:#7048e8" class="${t === x[0] ? 'on' : ''}" data-a="rrT" data-v="${x[0]}">${x[1]}</button>`).join('');
    $('#rr-alfa').innerHTML = [.1, .05, .01].map(v => `<button style="--c:#e03131" class="${a === v ? 'on' : ''}" data-a="rrA" data-v="${v}">α = ${v}</button>`).join('');
    $('#rr-zv').textContent = z.toFixed(2); $('[data-in="rrZ"]').value = Math.round(z * 100);
    const pr = t === 'lt' ? [[-9, z, '#f08c00']] : t === 'gt' ? [[z, 9, '#f08c00']] : [[-9, -Math.abs(z), '#f08c00'], [Math.abs(z), 9, '#f08c00']];
    $('#rr-chart').innerHTML = campana({ mu: 0, sd: 1, reg: regiones(t, zc).concat(pr), z: false, dec: 0, et: 'z', marcas: [[z, `z = ${z.toFixed(2)}`, '#0f172a']].concat(t === 'ne' ? [[-zc, `−${zc}`, '#e03131', 'end'], [zc, `${zc}`, '#e03131', 'end']] : [[t === 'lt' ? -zc : zc, `${t === 'lt' ? '−' : ''}${zc}`, '#e03131', 'end']]) });
    $('#rr-kpi').innerHTML = kpi('z crítico', (t === 'lt' ? '−' : t === 'ne' ? '±' : '') + zc, '#e03131') + kpi('Valor p', f4(pv), '#f08c00', 1) + kpi('Decisión', rej ? 'Rechazar H₀' : 'No rechazar', rej ? '#e03131' : '#2f9e44', 2);
    $('#rr-info').innerHTML = `<b style="color:#e03131">Rojo:</b> región de rechazo (área α = ${a}${t === 'ne' ? `, ${a / 2} en cada cola` : ''}). <b style="color:#f08c00">Naranja:</b> valor p = ${f4(pv)}. ${rej ? `z cae en la región de rechazo y valor p ≤ α (${f4(pv)} ≤ ${a}): <b>se rechaza H₀</b>.` : `z no cae en la región de rechazo y valor p > α (${f4(pv)} > ${a}): <b>no se rechaza H₀</b>.`} Los dos criterios siempre coinciden.`;
  }
  ACT.rrT = el => { RR.t = el.dataset.v; s2R(); }; ACT.rrA = el => { RR.a = +el.dataset.v; s2R(); };
  INP.rrZ = el => { RR.z = +el.value / 100; s2R(); };
  RENDERS.push(s2R);

  /* ===================== Contraste en cinco pasos ===================== */
  function contraste(o) {
    /* o = { par:'\\mu'|'p', v0, t, a, z, est, seTex, zTex, datos, ctx, cond } */
    const zc = zcrit(o.t, o.a), z = z2(o.z), pv = pval(o.t, z), rej = rechaza(o.t, z, zc);
    const h = stk(1, 'd', 'Datos', o.datos)
      + stk(2, 'f', 'Hipótesis y nivel de significancia', fd(`H_0: ${o.par} = ${o.v0} \\qquad H_1: ${o.par} ${SIG[o.t]} ${o.v0} \\qquad \\alpha = ${o.a}`) + `<div class="small">Prueba ${NOM[o.t]}.</div>`)
      + stk(3, 'c', 'Estadístico de prueba', fd(o.seTex) + fd(o.zTex + ` = ${nf(z.toFixed(2))}`))
      + stk(4, 'c', 'Región de rechazo y valor p', `<div class="small">${o.t === 'ne' ? `Se rechaza si |z| ≥ ${zc}` : o.t === 'lt' ? `Se rechaza si z ≤ −${zc}` : `Se rechaza si z ≥ ${zc}`}.</div>` + fd(o.t === 'lt' ? `\\text{valor } p = \\Phi(${nf(z.toFixed(2))}) = ${f4(pv)}` : o.t === 'gt' ? `\\text{valor } p = 1 - \\Phi(${nf(z.toFixed(2))}) = ${f4(pv)}` : `\\text{valor } p = 2\\,[1 - \\Phi(${Math.abs(z).toFixed(2)})] = ${f4(pv)}`))
      + ans(`${rej ? 'Se rechaza H₀' : 'No se rechaza H₀'} (z = ${nf(z.toFixed(2))}; valor p = ${f4(pv)} ${rej ? '≤' : '>'} α = ${o.a})`)
      + stk(5, 'v', 'Conclusión en el contexto', rej ? `Con α = ${o.a}, hay evidencia suficiente para afirmar que ${escH(o.ctx)} es ${o.t === 'ne' ? 'distinto de' : o.t === 'lt' ? 'menor que' : 'mayor que'} ${o.v0}.` : `Con α = ${o.a}, no hay evidencia suficiente para afirmar que ${escH(o.ctx)} es ${o.t === 'ne' ? 'distinto de' : o.t === 'lt' ? 'menor que' : 'mayor que'} ${o.v0}. (No rechazar H₀ no prueba que sea cierta.)`);
    return { h, zc, z, rej };
  }
  const graf = (r, t) => campana({ mu: 0, sd: 1, reg: regiones(t, r.zc), z: false, dec: 0, et: 'z (suponiendo H₀ cierta)', marcas: [[r.z, `z = ${nf(r.z.toFixed(2))}`, r.rej ? '#e03131' : '#2f9e44']] });
  function hMedia(m0, t, x, s, n, a, ctx) {
    const se = s / Math.sqrt(n);
    return contraste({ par: '\\mu', v0: m0, t, a, z: (x - m0) / se, datos: `μ₀ = ${m0}, x̄ = ${x}, σ = ${s}, n = ${n}. ${n >= 30 ? 'n ≥ 30: por el TLC se usa z.' : '<b style="color:#e03131">n &lt; 30: se requiere población normal con σ conocida.</b>'}`, seTex: `\\frac{\\sigma}{\\sqrt{n}} = \\frac{${s}}{\\sqrt{${n}}} = ${fR(se)}`, zTex: `z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}} = \\frac{${x} - ${m0}}{${fR(se)}}`, ctx });
  }
  function hProp(p0, t, x, n, a, ctx) {
    const ph = x / n, q0 = 1 - p0, se = Math.sqrt(p0 * q0 / n), ok = n * p0 >= 5 && n * q0 >= 5;
    return contraste({ par: 'p', v0: p0, t, a, z: (ph - p0) / se, datos: `p₀ = ${p0}, x = ${x}, n = ${n} → p̂ = ${x}/${n} = ${g4(ph)}. np₀ = ${g4(n * p0)}, nq₀ = ${g4(n * q0)} ${ok ? '≥ 5 ✓' : '<b style="color:#e03131">(no cumplen ≥ 5)</b>'}.`, seTex: `\\sqrt{\\frac{p_0 q_0}{n}} = \\sqrt{\\frac{${p0} \\cdot ${g4(q0)}}{${n}}} = ${fR(se)}`, zTex: `z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0 q_0 / n}} = \\frac{${g4(ph)} - ${p0}}{${fR(se)}}`, ctx });
  }
  function s3R() {
    const t = $('#hm-t').value, r = hMedia(+$('#hm-m').value, t, +$('#hm-x').value, Math.abs(+$('#hm-s').value) || 1, Math.max(2, Math.round(+$('#hm-n').value) || 2), +$('#hm-a').value, $('#hm-u').value.trim() || 'la media');
    $('#hm-chart').innerHTML = graf(r, t); $('#hm-pasos').innerHTML = r.h; math($('#hm-pasos'));
  }
  function s4R() {
    const n = Math.max(1, Math.round(+$('#hq-n').value) || 1), t = $('#hq-t').value, r = hProp(Math.min(.99, Math.max(.01, +$('#hq-p').value || .5)), t, Math.max(0, Math.min(n, Math.round(+$('#hq-x').value) || 0)), n, +$('#hq-a').value, $('#hq-u').value.trim() || 'la proporción');
    $('#hq-chart').innerHTML = graf(r, t); $('#hq-pasos').innerHTML = r.h; math($('#hq-pasos'));
  }
  INP.hmI = () => s3R(); INP.hqI = () => s4R();
  RENDERS.push(s3R, s4R);

  /* ===================== 5. Problemas ===================== */
  const PB = [
    { t: 'Pilas', c: '#1c7ed6', e: 'Un fabricante afirma que sus pilas duran en promedio 20 h. En una muestra de 40 pilas, x̄ = 19.2 h y s = 2.1 h. Con α = 0.05, ¿hay evidencia de que duran menos? Variable: <b>X = duración de una pila</b>; se contrasta <b>μ</b>.', f: () => hMedia(20, 'lt', 19.2, 2.1, 40, .05, 'la duración media de las pilas') },
    { t: 'Examen de ingreso', c: '#2f9e44', e: 'El promedio histórico de un examen es 7.2 (σ = 1.5). Este año, 100 aspirantes obtuvieron x̄ = 7.5. Con α = 0.01, ¿cambió el promedio? Variable: <b>X = calificación de un aspirante</b>; se contrasta <b>μ</b>.', f: () => hMedia(7.2, 'ne', 7.5, 1.5, 100, .01, 'el promedio del examen') },
    { t: 'Parque', c: '#e8590c', e: 'De 250 vecinos encuestados al azar, 162 apoyan el parque. Con α = 0.05, ¿se puede afirmar que más del 60 % lo apoya? Variable: <b>X = número de vecinos que apoyan</b>; se contrasta <b>p</b>.', f: () => hProp(.6, 'gt', 162, 250, .05, 'la proporción de vecinos que apoya el parque') },
    { t: 'Piezas defectuosas', c: '#7048e8', e: 'Se acepta 5 % de piezas defectuosas. En 300 piezas revisadas hubo 24 defectuosas. Con α = 0.10, ¿la proporción es distinta del 5 %? Variable: <b>X = número de piezas defectuosas</b>; se contrasta <b>p</b>.', f: () => hProp(.05, 'ne', 24, 300, .1, 'la proporción de piezas defectuosas') }
  ];
  function s5R() { $('#ha-list').innerHTML = PB.map((pb, i) => `<div class="col-lg-6"><div class="ex-card h-100" style="border-top:5px solid ${pb.c}"><div class="p-3"><div class="fw-bold mb-1" style="color:${pb.c}">Problema ${i + 1}. ${pb.t}</div><div class="small mb-2">${pb.e} <span class="text-muted">(situación ilustrativa)</span></div><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="haV" data-i="${i}"><i class="bi bi-eye me-1"></i>Ver paso a paso</button><div id="ha-${i}"></div></div></div></div>`).join(''); }
  ACT.haV = el => { const i = +el.dataset.i, b = $('#ha-' + i); if (b.innerHTML) { b.innerHTML = ''; return; } b.innerHTML = PB[i].f().h; math(b); };
  RENDERS.push(s5R);

  MOTOR.formCats = [['c', 'Conceptos', '#2f9e44'], ['m', 'Para la media', '#1c7ed6'], ['p', 'Para la proporción', '#e8590c']];
  MOTOR.manual = () => [
    { k: 'hip', cat: 'c', t: 'Hipótesis nula y alternativa', c: '#7048e8', def: 'H₀ afirma un valor del parámetro (con =); H₁ es lo que se sospecha (≠, < o >).', thm: ['El tipo de H₁ define si la prueba es bilateral o unilateral.'], f: ['H_0: \\mu = \\mu_0 \\qquad H_1: \\mu \\neq \\mu_0,\\ \\mu < \\mu_0 \\text{ o } \\mu > \\mu_0'], use: 'Escribe H₁ según la sospecha del enunciado («menos», «más», «distinto»).', ex: () => '«Duran menos de 20 h» → H₀: μ = 20, H₁: μ < 20.' },
    { k: 'alfa', cat: 'c', t: 'Nivel de significancia y valor p', c: '#e03131', def: 'α = P(rechazar H₀ | H₀ cierta), el error tipo I. El valor p es la probabilidad, si H₀ es cierta, de obtener un z al menos tan extremo como el observado.', thm: ['Se rechaza H₀ si valor p ≤ α (equivale a que z caiga en la región de rechazo).'], f: ['\\text{valor } p = P(Z \\ge z)\\ \\text{(derecha)}', 'z_c: 1.645,\\ 1.96,\\ 2.576 \\ (\\text{bilateral}) \\qquad 1.282,\\ 1.645,\\ 2.326 \\ (\\text{una cola})'], use: 'Elige α antes de ver los datos (0.10, 0.05 o 0.01).', ex: () => `z = 1.85 a la derecha: valor p = 1 − Φ(1.85) = ${f4(1 - PhiT(1.85))} < 0.05 → se rechaza H₀.` },
    { k: 'hm', cat: 'm', t: 'Contraste para la media', c: '#1c7ed6', def: 'Prueba sobre μ con el estadístico z.', thm: ['Requiere n ≥ 30 o población normal con σ conocida.'], f: ['z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}'], use: 'Sigue los cinco pasos y concluye en el contexto.', ex: () => `μ₀ = 500, x̄ = 496, σ = 12, n = 36: z = −2; valor p = ${f4(PhiT(-2))}.` },
    { k: 'hq', cat: 'p', t: 'Contraste para la proporción', c: '#e8590c', def: 'Prueba sobre p con el estadístico z.', thm: ['El error estándar se calcula con p₀ (el valor de H₀).', 'Requiere np₀ ≥ 5 y nq₀ ≥ 5.'], f: ['z = \\frac{\\hat{p} - p_0}{\\sqrt{p_0 q_0 / n}}'], use: 'Calcula p̂ = x/n, el estadístico y decide.', ex: () => 'p₀ = 0.30, x = 74, n = 200: p̂ = 0.37, z = 2.16.' }
  ];
})();
