/* EST2-U3-T02 · Intervalos de confianza para μ y p. Usa js/labs/est/motor-est.js. */
(() => {
  MOTOR.clave = 'est2-32';
  MOTOR.grupos = [['c', 'Conceptos', '#2f9e44', 'bi-1-circle-fill'], ['m', 'Para la media', '#1c7ed6', 'bi-rulers'], ['p', 'Para la proporción', '#e8590c', 'bi-pie-chart-fill'], ['a', 'Problemas', '#7048e8', 'bi-trophy-fill'], ['f', 'Formulario', '#c2255c', 'bi-journal-richtext'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  const ZC = { 90: 1.645, 95: 1.96, 99: 2.576 };   /* valores de la tabla Z: Φ(z) = 0.95, 0.975, 0.995 */
  const g4 = v => String(+(+v).toFixed(4));

  /* ===================== 1. 100 intervalos ===================== */
  const SC = { niv: 95, n: 25, xs: [] };
  function nuevas() { const se = 10 / Math.sqrt(SC.n); SC.xs = Array.from({ length: 100 }, () => { let s = 0; for (let i = 0; i < SC.n; i++) s += 50 + 10 * gauss(Math.random); return s / SC.n; }); }
  function s1R() {
    if (!SC.xs.length) nuevas();
    $('#sc-niv').innerHTML = [90, 95, 99].map(v => `<button style="--c:${v === 90 ? '#2f9e44' : v === 95 ? '#1c7ed6' : '#7048e8'}" class="${SC.niv === v ? 'on' : ''}" data-a="scNiv" data-v="${v}">${v} %</button>`).join('');
    $('#sc-nv').textContent = SC.n;
    const z = ZC[SC.niv], E = z * 10 / Math.sqrt(SC.n), W = 620, H = 430, l = 30, r = 20, x0 = 50 - 3 * 10 / Math.sqrt(9), x1 = 50 + 3 * 10 / Math.sqrt(9), sx = v => l + (W - l - r) * (Math.max(x0, Math.min(x1, v)) - x0) / (x1 - x0);
    let s = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="100 intervalos de confianza">`, ok = 0;
    for (let t = Math.ceil(x0 / 2) * 2; t <= x1; t += 2) s += `<line x1="${sx(t)}" x2="${sx(t)}" y1="10" y2="${H - 22}" stroke="#eef2f7"/><text x="${sx(t)}" y="${H - 6}" text-anchor="middle" font-size="11" fill="#64748b">${t}</text>`;
    SC.xs.forEach((x, i) => { const c = x - E <= 50 && 50 <= x + E; if (c) ok++; const y = 14 + i * 4;
      s += `<g class="ici" style="--k:${i}"><line class="${c ? 'ok' : 'no'}" x1="${sx(x - E)}" x2="${sx(x + E)}" y1="${y}" y2="${y}" stroke-width="2.4"/><circle cx="${sx(x)}" cy="${y}" r="1.8" fill="#0f172a"/></g>`; });
    s += `<line x1="${sx(50)}" x2="${sx(50)}" y1="6" y2="${H - 22}" stroke="#0f172a" stroke-width="2"/><text x="${sx(50) + 4}" y="10" font-size="11" font-weight="800">μ = 50</text></svg>`;
    $('#sc-chart').innerHTML = s;
    $('#sc-kpi').innerHTML = kpi('Contienen a μ', ok, '#2f9e44') + kpi('No la contienen', 100 - ok, '#e03131', 1) + kpi('Margen E', E.toFixed(2), '#7048e8', 2);
    $('#sc-info').innerHTML = `Cada renglón es el intervalo ${fi('\\bar{x} \\pm z\\frac{\\sigma}{\\sqrt{n}}')} de una muestra distinta. <b>${ok} de 100</b> atrapan a μ (verdes). El ${SC.niv} % de confianza es una propiedad del <b>método</b>: a la larga, el ${SC.niv} % de los intervalos construidos así contiene a μ. De un intervalo ya calculado no se dice «tiene 95 % de probabilidad»: lo contiene o no.`;
    math($('#sc-info'));
  }
  ACT.scNiv = el => { SC.niv = +el.dataset.v; s1R(); }; ACT.scGo = () => { nuevas(); s1R(); };
  INP.scN = el => { SC.n = +el.value; nuevas(); s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Relaciones ===================== */
  const RE = { c: 95, n: 36, s: 12 };
  function s2R() {
    const { c, n, s } = RE, z = Phinv(1 - (1 - c / 100) / 2), E = z * s / Math.sqrt(n);
    $('#re-cv').textContent = c + ' %'; $('#re-nv').textContent = n; $('#re-sv').textContent = s;
    $('#re-tz').innerHTML = `<table class="table table-sm freq-table mb-0"><thead><tr><th>Confianza</th><th>α</th><th>z<sub>α/2</sub></th></tr></thead><tbody>${[90, 95, 99].map(v => `<tr class="${v === c ? 'table-warning' : ''}"><td>${v} %</td><td>${((100 - v) / 100).toFixed(2)}</td><td><b>${ZC[v]}</b></td></tr>`).join('')}</tbody></table>`;
    const W = 620, H = 140, x0 = 100 - 40, x1 = 100 + 40, sx = v => 30 + (W - 60) * (Math.max(x0, Math.min(x1, v)) - x0) / (x1 - x0);
    let sv = `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Longitud del intervalo"><line x1="30" x2="${W - 30}" y1="90" y2="90" stroke="#334155"/>`;
    for (let t = x0; t <= x1; t += 10) sv += `<line x1="${sx(t)}" x2="${sx(t)}" y1="90" y2="96" stroke="#334155"/><text x="${sx(t)}" y="110" text-anchor="middle" font-size="11" fill="#64748b">${t === 100 ? 'x̄' : (t > 100 ? 'x̄ + ' + (t - 100) : 'x̄ − ' + (100 - t))}</text>`;
    sv += `<rect x="${sx(100 - E)}" y="56" width="${sx(100 + E) - sx(100 - E)}" height="22" rx="11" fill="#1c7ed6" opacity=".25" style="transition:all .3s"/><line x1="${sx(100 - E)}" x2="${sx(100 + E)}" y1="67" y2="67" stroke="#1c7ed6" stroke-width="4"/><circle cx="${sx(100)}" cy="67" r="6" fill="#e03131"/>`
      + `<text x="${sx(100)}" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#e03131">longitud 2E = ${(2 * E).toFixed(2)}</text></svg>`;
    $('#re-chart').innerHTML = sv;
    const n2 = Math.ceil((z * s / (E / 2)) ** 2);
    $('#re-pasos').innerHTML = stk(1, 'f', 'Margen de error', fd('E = z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}')) + stk(2, 'c', 'Sustituir', fd(`E = ${z.toFixed(3)} \\cdot \\frac{${s}}{\\sqrt{${n}}} = ${fR(E)}`))
      + stk(3, 'v', '¿Cuánta muestra para la mitad de E?', fd(`n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2 = \\left(\\frac{${z.toFixed(3)} \\cdot ${s}}{${fR(E / 2)}}\\right)^2 \\approx ${n2}`) + '<div class="small">Para reducir el margen a la mitad hay que <b>cuadruplicar</b> n (siempre se redondea hacia arriba).</div>');
    math($('#re-pasos'));
  }
  INP.reC = el => { RE.c = +el.value; s2R(); }; INP.reN = el => { RE.n = +el.value; s2R(); }; INP.reS = el => { RE.s = +el.value; s2R(); };
  RENDERS.push(s2R);

  /* ===================== Resolución (media y proporción) ===================== */
  function recta(est, lo, hi, et, col) {
    const W = 620, H = 120, pad = (hi - lo) * .6, x0 = lo - pad, x1 = hi + pad, sx = v => 30 + (W - 60) * (v - x0) / (x1 - x0);
    return `<svg class="ch" viewBox="0 0 ${W} ${H}" role="img" aria-label="Intervalo de confianza"><line x1="20" x2="${W - 20}" y1="80" y2="80" stroke="#334155"/>`
      + `<line class="est-draw" pathLength="1" x1="${sx(lo)}" x2="${sx(hi)}" y1="60" y2="60" stroke="${col}" stroke-width="6" stroke-linecap="round"/><line x1="${sx(lo)}" x2="${sx(lo)}" y1="48" y2="80" stroke="${col}" stroke-width="2"/><line x1="${sx(hi)}" x2="${sx(hi)}" y1="48" y2="80" stroke="${col}" stroke-width="2"/>`
      + `<circle cx="${sx(est)}" cy="60" r="7" fill="#e03131"/><text x="${sx(est)}" y="36" text-anchor="middle" font-size="12" font-weight="800" fill="#e03131">${et} = ${g4(est)}</text>`
      + `<text x="${sx(lo)}" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="${col}">${fR(lo)}</text><text x="${sx(hi)}" y="100" text-anchor="middle" font-size="12" font-weight="800" fill="${col}">${fR(hi)}</text></svg>`;
  }
  function icMedia(x, s, n, c, ctx, u) {
    const z = ZC[c], se = s / Math.sqrt(n), E = z * se, lo = x - E, hi = x + E;
    const h = stk(1, 'd', 'Datos', `x̄ = ${x}, σ = ${s}, n = ${n}, confianza ${c} % → α = ${((100 - c) / 100).toFixed(2)}. ${n >= 30 ? 'Como n ≥ 30, por el TLC x̄ es aproximadamente normal.' : '<b style="color:#e03131">n &lt; 30: se requiere que la población sea normal y σ conocida.</b>'}`)
      + stk(2, 'f', 'Fórmula', fd('\\bar{x} \\pm z_{\\alpha/2} \\cdot \\frac{\\sigma}{\\sqrt{n}}'))
      + stk(3, 'c', 'Valor crítico en la tabla Z', fd(`\\Phi(z) = 1 - \\frac{\\alpha}{2} = ${(1 - (100 - c) / 200).toFixed(3)} \\Rightarrow z_{\\alpha/2} = ${z}`))
      + stk(4, 'c', 'Error estándar y margen de error', fd(`\\frac{\\sigma}{\\sqrt{n}} = \\frac{${s}}{\\sqrt{${n}}} = ${fR(se)} \\qquad E = ${z} \\cdot ${fR(se)} = ${fR(E)}`))
      + stk(5, 'c', 'Intervalo', fd(`${x} \\pm ${fR(E)} \\;\\Rightarrow\\; (${fR(lo)},\\ ${fR(hi)})`))
      + ans(`IC ${c} % para μ: (${fR(lo)}, ${fR(hi)})${u ? ' ' + escH(u) : ''}`)
      + stk(6, 'v', 'Interpretación', `Con ${c} % de confianza, ${escH(ctx)} está entre ${fR(lo)} y ${fR(hi)}${u ? ' ' + escH(u) : ''}.`);
    return { h, lo, hi };
  }
  function icProp(x, n, c, ctx) {
    const z = ZC[c], p = x / n, q = 1 - p, se = Math.sqrt(p * q / n), E = z * se, lo = Math.max(0, p - E), hi = Math.min(1, p + E), ok = n * p >= 5 && n * q >= 5;
    const h = stk(1, 'd', 'Datos', `x = ${x} éxitos de n = ${n}; confianza ${c} %.`)
      + stk(2, 'c', 'Proporción muestral', fd(`\\hat{p} = \\frac{${x}}{${n}} = ${g4(p)} \\qquad \\hat{q} = ${g4(q)}`) + `<div class="small">n·p̂ = ${g4(n * p)} y n·q̂ = ${g4(n * q)} ${ok ? 'son ≥ 5 ✓' : '<b style="color:#e03131">no cumplen ≥ 5: el intervalo no es confiable.</b>'}</div>`)
      + stk(3, 'f', 'Fórmula', fd('\\hat{p} \\pm z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}\\hat{q}}{n}}'))
      + stk(4, 'c', 'Margen de error', fd(`E = ${z} \\sqrt{\\frac{${g4(p)} \\cdot ${g4(q)}}{${n}}} = ${z} \\cdot ${fR(se)} = ${fR(E)}`))
      + stk(5, 'c', 'Intervalo', fd(`${g4(p)} \\pm ${fR(E)} \\;\\Rightarrow\\; (${fR(lo)},\\ ${fR(hi)})`))
      + ans(`IC ${c} % para p: (${fR(lo)}, ${fR(hi)}) → de ${(lo * 100).toFixed(1)} % a ${(hi * 100).toFixed(1)} %`)
      + stk(6, 'v', 'Interpretación', `Con ${c} % de confianza, ${escH(ctx)} está entre ${(lo * 100).toFixed(1)} % y ${(hi * 100).toFixed(1)} %.`);
    return { h, lo, hi, p };
  }
  function s3R() {
    const x = +$('#im-x').value, s = Math.abs(+$('#im-s').value) || 1, n = Math.max(2, Math.round(+$('#im-n').value) || 2), c = +$('#im-c').value, [ctx, u] = ($('#im-u').value + '|').split('|');
    const r = icMedia(x, s, n, c, ctx.trim() || 'la media poblacional', u.trim());
    $('#im-chart').innerHTML = recta(x, r.lo, r.hi, 'x̄', '#1c7ed6'); $('#im-pasos').innerHTML = r.h; math($('#im-pasos'));
  }
  function s4R() {
    const n = Math.max(1, Math.round(+$('#ip-n').value) || 1), x = Math.max(0, Math.min(n, Math.round(+$('#ip-x').value) || 0)), c = +$('#ip-c').value;
    const r = icProp(x, n, c, $('#ip-u').value.trim() || 'la proporción poblacional');
    $('#ip-chart').innerHTML = recta(r.p, r.lo, r.hi, 'p̂', '#e8590c'); $('#ip-pasos').innerHTML = r.h; math($('#ip-pasos'));
  }
  INP.imI = () => s3R(); INP.ipI = () => s4R();
  RENDERS.push(s3R, s4R);

  /* ===================== 5. Problemas ===================== */
  const PB = [
    { t: 'Horas de sueño', c: '#1c7ed6', e: 'En una muestra aleatoria de 49 alumnos del plantel la media de horas de sueño entre semana fue 6.3 h. Por estudios anteriores se sabe que σ = 1.4 h. Construye un intervalo de confianza del 95 % para la media de todos los alumnos. Variable: <b>X = horas de sueño de un alumno</b>; se estima <b>μ</b>.', f: () => icMedia(6.3, 1.4, 49, 95, 'la media de horas de sueño de los alumnos del plantel', 'h') },
    { t: 'Peso de paquetes', c: '#2f9e44', e: 'Se pesan 64 paquetes de galletas: x̄ = 198.5 g y s = 6 g. Calcula un intervalo del 99 % para el peso medio. ¿Es razonable la etiqueta de 200 g? Variable: <b>X = peso de un paquete</b>; se estima <b>μ</b>.', f: () => icMedia(198.5, 6, 64, 99, 'el peso medio de los paquetes', 'g'), extra: '200 g queda dentro del intervalo: con 99 % de confianza, la etiqueta es compatible con los datos.' },
    { t: 'Uso de bicicleta', c: '#e8590c', e: 'De 400 alumnos encuestados al azar, 56 usan bicicleta para llegar al plantel. Estima con 90 % de confianza la proporción de todos los alumnos que la usan. Variable: <b>X = número de alumnos que usan bicicleta</b>; se estima <b>p</b>.', f: () => icProp(56, 400, 90, 'la proporción de alumnos que llega en bicicleta') },
    { t: 'Reprobación', c: '#7048e8', e: 'En una muestra de 150 alumnos, 39 reprobaron al menos una materia. Construye un intervalo del 95 % para la proporción de reprobación. Variable: <b>X = número de alumnos que reprobaron</b>; se estima <b>p</b>.', f: () => icProp(39, 150, 95, 'la proporción de alumnos que reprobó al menos una materia') }
  ];
  function s5R() { $('#ia-list').innerHTML = PB.map((pb, i) => `<div class="col-lg-6"><div class="ex-card h-100" style="border-top:5px solid ${pb.c}"><div class="p-3"><div class="fw-bold mb-1" style="color:${pb.c}">Problema ${i + 1}. ${pb.t}</div><div class="small mb-2">${pb.e} <span class="text-muted">(situación ilustrativa)</span></div><button class="btn btn-sm btn-outline-dark rounded-pill" data-a="iaV" data-i="${i}"><i class="bi bi-eye me-1"></i>Ver paso a paso</button><div id="ia-${i}"></div></div></div></div>`).join(''); }
  ACT.iaV = el => { const i = +el.dataset.i, b = $('#ia-' + i); if (b.innerHTML) { b.innerHTML = ''; return; } b.innerHTML = PB[i].f().h + (PB[i].extra ? `<div class="tbox mt-2">${PB[i].extra}</div>` : ''); math(b); };
  RENDERS.push(s5R);

  MOTOR.formCats = [['c', 'Conceptos', '#2f9e44'], ['m', 'Para la media', '#1c7ed6'], ['p', 'Para la proporción', '#e8590c']];
  MOTOR.manual = () => [
    { k: 'ic', cat: 'c', t: 'Intervalo de confianza', c: '#2f9e44', def: 'Rango de valores, calculado con una muestra, que contiene al parámetro con un nivel de confianza dado.', thm: ['El nivel de confianza es el porcentaje de intervalos que, construidos de la misma forma con muchas muestras, contienen al parámetro.'], f: ['\\text{estimador} \\pm E'], use: 'Reporta el intervalo y su nivel; interprétalo en el contexto.', ex: () => 'IC 95 %: (48.08, 55.92) min para el traslado medio.' },
    { k: 'me', cat: 'c', t: 'Margen de error y tamaño de muestra', c: '#7048e8', def: 'E es la mitad de la longitud del intervalo.', thm: ['Más confianza → mayor E; más muestra → menor E.'], f: ['E = z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}', 'n = \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{E}\\right)^2'], dn: [['z_{\\alpha/2}', '1.645 (90 %), 1.96 (95 %), 2.576 (99 %)']], use: 'Para planear un estudio, despeja n y redondea hacia arriba.', ex: () => 'σ = 12, E = 2, 95 %: n = (1.96·12/2)² = 138.3 → 139.' },
    { k: 'icm', cat: 'm', t: 'IC para la media', c: '#1c7ed6', def: 'Intervalo para μ basado en x̄ y el TLC.', thm: ['Si σ no se conoce y n ≥ 30, se usa s.'], f: ['\\bar{x} \\pm z_{\\alpha/2} \\frac{\\sigma}{\\sqrt{n}}'], use: 'Calcula el error estándar, multiplica por z y suma y resta a x̄.', ex: () => 'x̄ = 52, σ = 16, n = 64, 95 %: 52 ± 1.96·2 = (48.08, 55.92).' },
    { k: 'icp', cat: 'p', t: 'IC para la proporción', c: '#e8590c', def: 'Intervalo para p basado en p̂.', thm: ['Requiere np̂ ≥ 5 y nq̂ ≥ 5.'], f: ['\\hat{p} \\pm z_{\\alpha/2} \\sqrt{\\frac{\\hat{p}\\hat{q}}{n}}'], use: 'Calcula p̂ = x/n, su error estándar y el margen.', ex: () => 'x = 84, n = 200, 95 %: 0.42 ± 0.0684 = (0.3516, 0.4884).' }
  ];
})();
