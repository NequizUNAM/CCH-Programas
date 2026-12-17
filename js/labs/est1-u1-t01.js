/* EST1-U1-T01 · Nociones básicas. Usa el motor js/labs/est/motor-est.js (ACT, INP, RENDERS, CH, kpi, stk, fd, math, rng…). */
(() => {
  MOTOR.clave = 'est1-11';

  /* ===================== 1. Variable, población y muestra ===================== */
  const PM = [
    { t: 'Sueño', c: '#1c7ed6', sit: 'Una profesora quiere saber <b>cuántas horas duermen entre semana</b> los 3 200 alumnos del turno matutino del plantel. Pregunta a 120 alumnos elegidos al azar de las listas de asistencia.',
      r: { pob: 'Los 3 200 alumnos del turno matutino', mue: 'Los 120 alumnos elegidos al azar', uni: 'Cada alumno', var: 'Horas que duerme entre semana (cuantitativa continua)' } },
    { t: 'Focos', c: '#2f9e44', sit: 'Una fábrica produce <b>5 000 focos LED</b> al día. Control de calidad prueba 50 focos de la producción del día y registra <b>cuántas horas duran encendidos</b> hasta fallar.',
      r: { pob: 'Los 5 000 focos producidos ese día', mue: 'Los 50 focos probados', uni: 'Cada foco', var: 'Horas de duración (cuantitativa continua)' } },
    { t: 'Transporte', c: '#e8590c', sit: 'El consejo interno quiere saber <b>qué medio de transporte usan</b> los alumnos del plantel para planear horarios. Encuesta a los 35 alumnos de un grupo de quinto semestre.',
      r: { pob: 'Todos los alumnos del plantel', mue: 'Los 35 alumnos del grupo encuestado (no elegidos al azar)', uni: 'Cada alumno', var: 'Medio de transporte (cualitativa nominal)' } }
  ];
  const PMK = [['pob', 'Población'], ['mue', 'Muestra'], ['uni', 'Unidad (elemento)'], ['var', 'Variable']];
  const S1 = { i: 0, res: {} };
  function s1R() {
    const s = PM[S1.i], ops = PM.flatMap(x => Object.values(x.r));
    $('#pm-tabs').innerHTML = PM.map((x, i) => `<button style="--c:${x.c}" class="${i === S1.i ? 'on' : ''}" data-a="pmT" data-v="${i}">${x.t}</button>`).join('');
    $('#pm-sit').innerHTML = '<i class="bi bi-chat-square-quote me-1"></i>' + s.sit + ' <span class="text-muted small">(situación ilustrativa)</span>';
    /* opciones: las de las tres situaciones, en orden fijo pero mezclado */
    const mez = ops.map((o, i) => [o, (i * 7) % ops.length]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    $('#pm-q').innerHTML = PMK.map(([k, l], j) => { const r = S1.res[S1.i + k];
      return `<div class="col-md-6"><div class="qsel ${r ? (r.ok ? 'ok' : 'mal') : ''}" style="--c:${['#1c7ed6', '#2f9e44', '#7048e8', '#e8590c'][j]}"><label class="small fw-bold mb-1" for="pm-${k}">${l}</label>
        <select class="form-select form-select-sm" id="pm-${k}" data-in="pmS" data-k="${k}"><option value="">Elige…</option>${mez.map(o => `<option ${r && r.v === o ? 'selected' : ''}>${escH(o)}</option>`).join('')}</select>
        <div class="fb">${r ? (r.ok ? '<b class="text-success">¡Correcto!</b>' : `<b class="text-danger">Revisa.</b> Respuesta: ${escH(s.r[k])}`) : ''}</div></div></div>`; }).join('');
    const tot = Object.keys(S1.res).length, ok = Object.values(S1.res).filter(x => x.ok).length;
    $('#pm-score').innerHTML = tot ? `Aciertos: <span style="color:#e03131">${ok} de ${tot}</span>` + (S1.i === 2 && S1.res['2mue'] ? ' · <span class="text-muted fw-normal">Ojo: en «Transporte» la muestra no es aleatoria; sus conclusiones solo describen a ese grupo.</span>' : '') : '';
  }
  ACT.pmT = el => { S1.i = +el.dataset.v; s1R(); };
  INP.pmS = el => { const k = el.dataset.k, v = el.value; if (!v) return; S1.res[S1.i + k] = { v, ok: v === PM[S1.i].r[k] }; s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Variabilidad ===================== */
  const VB = [
    { t: 'Masa de monedas de $1 (g)', c: '#2f9e44', m: 3.95, s: .02, d: 3, nota: 'Monedas recién acuñadas: el Banco de México especifica 3.95 g. Los valores son simulados con una variación pequeña alrededor de ese peso: la característica es <b>homogénea</b>.' },
    { t: 'Masa de alumnos (kg)', c: '#e8590c', m: 62, s: 11, d: 1, nota: 'Las masas de 30 alumnos cambian mucho de uno a otro: la característica es <b>heterogénea</b>. Valores simulados.' },
    { t: 'Patas de las sillas del salón', c: '#7048e8', m: 4, s: 0, d: 0, nota: 'Todas las sillas tienen 4 patas: <b>no hay variabilidad</b>. Para conocer esta característica basta observar una silla; no hace falta la estadística.' },
    { t: 'Tiempo de traslado (min)', c: '#1c7ed6', m: 45, s: 18, d: 0, sk: true, nota: 'El tiempo de traslado varía mucho y es asimétrico: unos viven cerca y otros muy lejos. Valores simulados.' }
  ];
  const S2 = { i: 0, seed: 3 };
  function s2R() {
    const v = VB[S2.i], rn = rng(S2.seed * 31 + S2.i);
    $('#vb-tabs').innerHTML = VB.map((x, i) => `<button style="--c:${x.c}" class="${i === S2.i ? 'on' : ''}" data-a="vbT" data-v="${i}">${x.t}</button>`).join('');
    const d = Array.from({ length: 30 }, () => { let x = v.sk ? v.m * Math.exp(.38 * gauss(rn)) : v.m + v.s * gauss(rn); return +Math.max(v.sk ? 5 : 0, x).toFixed(v.d); });
    const n = d.length, xb = d.reduce((a, b) => a + b, 0) / n, s = Math.sqrt(d.reduce((a, b) => a + (b - xb) ** 2, 0) / (n - 1)), mn = Math.min(...d), mx = Math.max(...d);
    const pad = Math.max((mx - mn) * .1, v.m * .02, .05), c = CH({ x0: mn - pad, x1: mx + pad, y1: 1, H: 190, l: 20, r: 20 });
    const cnt = {}; let sv = c.axis(tickSet(mn - pad, mx + pad, niceStep(mx - mn + 2 * pad, 8)), x => +x.toFixed(v.d === 3 ? 2 : 1));
    const bw = (mx - mn + 2 * pad) / 40;
    d.slice().sort((a, b) => a - b).forEach((x, i) => { const b = Math.round(x / bw); cnt[b] = (cnt[b] || 0) + 1; sv += `<circle class="est-drop" style="--d:${i * .025}s" cx="${c.sx(x).toFixed(1)}" cy="${c.sy(0) - 8 - (cnt[b] - 1) * 11}" r="5" fill="${v.c}" opacity=".85"><title>${x}</title></circle>`; });
    sv += `<line x1="${c.sx(xb)}" x2="${c.sx(xb)}" y1="${c.t}" y2="${c.sy(0)}" stroke="#e03131" stroke-width="2" stroke-dasharray="5 4"/>` + c.txt(c.sx(xb) + 5, c.t + 10, 'x̄', 'cap', 'start').replace('class="cap"', 'class="cap" fill="#e03131"');
    $('#vb-chart').innerHTML = c.svg(sv);
    const cv = xb ? 100 * s / xb : 0;
    $('#vb-kpi').innerHTML = kpi('Media x̄', +xb.toFixed(v.d + 1), '#e03131') + kpi('Desv. s', +s.toFixed(v.d + 1), '#7048e8', 1) + kpi('Rango', +(mx - mn).toFixed(v.d), '#e8590c', 2) + kpi('CV', cv.toFixed(1) + ' %', '#0c8599', 3);
    $('#vb-info').innerHTML = v.nota + ` <span class="text-muted">El coeficiente de variación (${cv.toFixed(1)} %) compara la dispersión con la media: ${cv < 2 ? 'muy pequeño → homogénea' : cv < 15 ? 'moderado' : 'grande → heterogénea'}.</span>`;
  }
  ACT.vbT = el => { S2.i = +el.dataset.v; s2R(); }; ACT.vbNew = () => { S2.seed++; s2R(); };
  RENDERS.push(s2R);

  /* ===================== 3. Ciclo de investigación (PPDAC) ===================== */
  const CI = [['Problema', '#1c7ed6', 'bi-question-circle-fill', 'Plantear una pregunta que se responda con datos que varían.', '¿Cuántas horas duermen entre semana los alumnos del plantel?'],
    ['Plan', '#7048e8', 'bi-clipboard-check-fill', 'Decidir qué variable medir, a quién, cuántos y cómo (levantamiento o experimento; tipo de muestreo).', 'Muestra aleatoria de 120 alumnos de las listas; pregunta en un cuestionario.'],
    ['Datos', '#2f9e44', 'bi-database-fill', 'Recolectar, revisar y organizar los datos (limpiar errores de captura).', 'Se capturan las 120 respuestas en una hoja de cálculo y se descartan valores imposibles (p. ej., 30 h).'],
    ['Análisis', '#e8590c', 'bi-bar-chart-fill', 'Representar en tablas y gráficas y calcular medidas.', 'Histograma, media, mediana y desviación estándar de las horas de sueño.'],
    ['Conclusión', '#e03131', 'bi-chat-quote-fill', 'Responder la pregunta en su contexto, con sus limitaciones; muchas veces surge una nueva pregunta.', '«En la muestra, la mitad duerme menos de 6.5 h». ¿Influye el turno? → nuevo ciclo.']];
  const S3 = { k: 0, res: {} };
  function s3R() {
    const R0 = 118, cx = 170, cy = 150;
    let s = `<svg class="ch" viewBox="0 0 340 300" role="img" aria-label="Ciclo de investigación estadística"><circle cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="#e2e8f0" stroke-width="10"/>`;
    s += `<circle class="est-draw" pathLength="1" cx="${cx}" cy="${cy}" r="${R0}" fill="none" stroke="${CI[S3.k][1]}" stroke-width="10" stroke-linecap="round" style="stroke-dasharray:${(S3.k + 1) / 5} 1;stroke-dashoffset:0" transform="rotate(-90 ${cx} ${cy})"/>`;
    CI.forEach((p, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5, x = cx + R0 * Math.cos(a), y = cy + R0 * Math.sin(a), on = i === S3.k;
      s += `<g data-a="ciK" data-v="${i}" style="cursor:pointer" role="button" tabindex="0" aria-label="${p[0]}"><circle cx="${x}" cy="${y}" r="${on ? 34 : 30}" fill="${on ? p[1] : '#fff'}" stroke="${p[1]}" stroke-width="3"/><text x="${x}" y="${y + 4}" text-anchor="middle" font-size="${p[0].length > 8 ? 9 : on ? 11 : 10}" font-weight="800" fill="${on ? '#fff' : p[1]}">${p[0]}</text></g>`; });
    s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a">PPDAC</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="10" fill="#64748b">toca una etapa</text></svg>`;
    $('#ic-ciclo').innerHTML = s;
    const p = CI[S3.k];
    $('#ic-paso').innerHTML = `<b style="color:${p[1]}"><i class="bi ${p[2]} me-1"></i>${S3.k + 1}. ${p[0]}.</b> ${p[3]}<div class="small mt-1"><b>Ejemplo:</b> ${p[4]}</div><div class="small text-muted mt-1">Ciclo PPDAC de Wild y Pfannkuch (1999).</div>`;
  }
  ACT.ciK = el => { S3.k = +el.dataset.v; s3R(); };
  const IQ = [['Encuesta sobre el tiempo de traslado de los alumnos', 'l'], ['Comparar dos fertilizantes aplicando cada uno a la mitad de las macetas', 'e'],
    ['Censo de Población y Vivienda del INEGI', 'l'], ['Medir el pulso antes y después de 3 minutos de saltar la cuerda', 'e'],
    ['Registrar cuántos autos pasan por un crucero cada 10 minutos', 'l'], ['Probar si una app de estudio mejora las calificaciones dándola solo a un grupo', 'e']];
  function iqR() {
    $('#ic-quiz').innerHTML = IQ.map((q, i) => { const r = S3.res[i];
      return `<div class="col-sm-6"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${['#1c7ed6', '#e8590c'][i % 2]}"><div class="small fw-bold mb-2">${q[0]}</div><div class="d-flex flex-wrap gap-1">${[['l', 'Levantamiento', '#1c7ed6'], ['e', 'Experimento', '#e8590c']].map(o => `<button type="button" class="est-opt ${r === o[0] ? (o[0] === q[1] ? 'ok' : 'mal') : r !== undefined && o[0] === q[1] ? 'ok' : ''}" style="--c:${o[2]}" data-a="iqA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>
        ${r === undefined ? '' : `<div class="fb">${q[1] === 'e' ? 'Se <b>interviene</b>: se aplica un tratamiento y se mide su efecto.' : 'Solo se <b>observa o pregunta</b>, sin intervenir.'}</div>`}</div></div>`; }).join('');
    const t = Object.keys(S3.res).length, ok = Object.keys(S3.res).filter(i => S3.res[i] === IQ[i][1]).length;
    $('#ic-score').innerHTML = t ? `Aciertos: <span style="color:#e03131">${ok} de ${t}</span>` : '';
  }
  ACT.iqA = el => { S3.res[el.dataset.i] = el.dataset.v; iqR(); };
  RENDERS.push(s3R, iqR);

  /* ===================== 4. Muestreo aleatorio sobre una población conocida ===================== */
  const NP = 400, NM = 140, P = NM / NP;
  /* población fija: 140 usan metro; cerca de la puerta (primeras filas) hay más usuarios de metro porque llegan juntos */
  const POB = (() => { const rn = rng(2024), w = Array.from({ length: NP }, (_, i) => (i < 80 ? 1.8 : 1) * (0.2 + rn())), idx = w.map((x, i) => i).sort((a, b) => w[b] - w[a]); const m = Array(NP).fill(0); idx.slice(0, NM).forEach(i => { m[i] = 1; }); return m; })();
  const S4 = { n: 40, sel: [], modo: '' };
  function muestra(n, rn) { const a = POB.map((_, i) => i); for (let i = 0; i < n; i++) { const j = i + Math.floor(rn() * (NP - i)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, n); }
  function s4R() {
    $('#ma-nv').textContent = S4.n; $('[data-in="maN"]').value = S4.n;
    const sel = new Set(S4.sel); let k = 0;
    $('#ma-pob').innerHTML = '<span class="puerta"><i class="bi bi-door-open-fill me-1"></i>Puerta de entrada</span>' + POB.map((m, i) => `<i class="${m ? 'm' : ''}${sel.has(i) ? ' sel' : ''}" ${sel.has(i) ? `style="--k:${k++}"` : ''}></i>`).join('');
    const x = S4.sel.filter(i => POB[i]).length, n = S4.sel.length, ph = n ? x / n : 0;
    $('#ma-kpi').innerHTML = kpi('Parámetro p', P.toFixed(2), '#2f9e44') + (n ? kpi('Estadístico p̂', fR(ph), '#e03131', 1) + kpi('Error p̂ − p', nf(fR(ph - P)), Math.abs(ph - P) > .1 ? '#e03131' : '#7048e8', 2) : '');
    $('#ma-info').innerHTML = !n ? 'En la población, <b>140 de 400</b> alumnos usan metro: p = 0.35. Toma una muestra y compara.'
      : S4.modo === 'azar' ? '<span class="okb"><i class="bi bi-check-circle-fill"></i> Muestra aleatoria simple:</span> cada alumno tuvo la misma probabilidad de ser elegido (como sacar papelitos de una tómbola). Su p̂ se acerca a p y el error se debe solo al azar.'
      : '<span class="nob"><i class="bi bi-x-circle-fill"></i> Muestra a conveniencia:</span> se eligió a los primeros que entraron por la puerta. Ahí se concentran los que llegan juntos en metro, así que p̂ queda <b>sesgada</b> hacia arriba. Repetirla no corrige el sesgo.';
    $('#ma-pasos').innerHTML = n ? stk(1, 'd', 'Datos de la muestra', `n = ${n}; usan metro x = ${x}.`) + stk(2, 'f', 'Proporción muestral', fd('\\hat{p} = \\frac{x}{n}')) + stk(3, 'c', 'Sustituir', fd(`\\hat{p} = \\frac{${x}}{${n}} = ${fR(ph)}`)) + stk(4, 'v', 'Comparar con la población', `p = 140/400 = 0.35; diferencia ${nf(fR(ph - P))}.`) : '';
  }
  INP.maN = el => { S4.n = +el.value; S4.sel = []; s4R(); };
  ACT.maAzar = () => { S4.modo = 'azar'; S4.sel = muestra(S4.n, Math.random); s4R(); };
  ACT.maConv = () => { S4.modo = 'conv'; S4.sel = Array.from({ length: S4.n }, (_, i) => i); s4R(); };
  RENDERS.push(s4R);

  /* ===================== 5. El azar produce variabilidad ===================== */
  const S5 = { n: 20, ps: [] };
  function s5R() {
    $('#az-nv').textContent = S5.n; $('[data-in="azN"]').value = S5.n;
    const c = CH({ x0: 0, x1: .8, y1: 1, H: 230, l: 20 }), cnt = {}; let s = c.axis(tickSet(0, .8, .1), v => v.toFixed(1));
    s += `<line x1="${c.sx(P)}" x2="${c.sx(P)}" y1="${c.t}" y2="${c.sy(0)}" stroke="#2f9e44" stroke-width="2.5" stroke-dasharray="6 4"/>` + c.txt(c.sx(P) + 5, c.t + 10, 'p = 0.35', 'cap', 'start').replace('class="cap"', 'class="cap" fill="#2f9e44"');
    const r = Math.max(2.2, Math.min(5, 160 / Math.max(10, S5.ps.length ** .75)));
    S5.ps.forEach((p, i) => { const b = Math.round(p * 100); cnt[b] = (cnt[b] || 0) + 1; const y = c.sy(0) - r - 1 - (cnt[b] - 1) * (2 * r + .5); if (y > c.t) s += `<circle class="${i >= S5.ps.length - 50 ? 'est-drop' : ''}" style="--d:${((i % 50) * .012).toFixed(3)}s" cx="${c.sx(p).toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="#1c7ed6" opacity=".8"/>`; });
    s += c.txt(c.W - 16, c.H - 4, 'proporción muestral p̂', 'cap s', 'end');
    $('#az-chart').innerHTML = c.svg(s);
    const m = S5.ps.length, mu = m ? S5.ps.reduce((a, b) => a + b, 0) / m : 0, sd = m > 1 ? Math.sqrt(S5.ps.reduce((a, b) => a + (b - mu) ** 2, 0) / (m - 1)) : 0;
    $('#az-kpi').innerHTML = kpi('Muestras', m, '#334155') + (m ? kpi('Promedio de p̂', fR(mu), '#e03131', 1) + kpi('Mín – máx', `${Math.min(...S5.ps).toFixed(2)} – ${Math.max(...S5.ps).toFixed(2)}`, '#7048e8', 2) + kpi('Desv. de p̂', fR(sd), '#e8590c', 3) : '');
    $('#az-info').innerHTML = m < 2 ? 'Cada punto es la proporción p̂ de <b>una</b> muestra aleatoria de tamaño n. Agrega muestras.' : `Con n = ${S5.n}, las proporciones van de ${Math.min(...S5.ps).toFixed(2)} a ${Math.max(...S5.ps).toFixed(2)}: <b>el azar produce variabilidad</b>, pero se agrupan alrededor de p = 0.35 (su promedio es ${fR(mu)}). Cambia n y compara qué tan dispersas quedan.`;
  }
  const otra = k => { for (let i = 0; i < k; i++) { const s = muestra(S5.n, Math.random); S5.ps.push(s.filter(j => POB[j]).length / S5.n); } s5R(); };
  ACT.az1 = () => otra(1); ACT.az50 = () => otra(50); ACT.az0 = () => { S5.ps = []; s5R(); };
  INP.azN = el => { S5.n = +el.value; S5.ps = []; s5R(); };
  RENDERS.push(s5R);

  /* ===================== Manual ===================== */
  /* ===================== 0. Estadística descriptiva e inferencial ===================== */
  /* Horas de sueño de 20 alumnos (datos ilustrativos). x̄ = 130/20 = 6.5; Me = 6.5; Mo = 6 y 7; R = 5; s = √(29/19) ≈ 1.2354;
     IC 95 % con t(19) = 2.093: 6.5 ± 2.093·1.2354/√20 = 6.5 ± 0.578 → [5.92, 7.08]. */
  const SU = [6, 7, 5, 8, 6, 7, 6, 9, 5, 7, 6, 8, 7, 6, 4, 7, 8, 6, 7, 5];
  const C_D = '#1c7ed6', C_I = '#8B2F4F', C_P = '#7048e8', C_F = '#1565C0', C_FA = '#1B7A3E', C_T = '#C62828';
  const FQ = [4, 5, 6, 7, 8, 9].map(x => [x, SU.filter(v => v === x).length]);
  const PASOS = {
    d: [['Recolectar', 'bi-clipboard-data', 'Se pregunta a 20 alumnos cuántas horas durmieron anoche. Los datos llegan <b>sin orden</b>: así todavía no se ve nada.'],
      ['Ordenar', 'bi-sort-numeric-down', 'Se colocan de menor a mayor (<b>datos ordenados</b>). Ya se ven el dato menor (4 h) y el mayor (9 h).'],
      ['Condensar', 'bi-table', 'Se resumen en una <b>distribución de frecuencias</b>: cuántos alumnos hay en cada valor. <span style="color:#1565C0;font-weight:800">f</span> y <span style="color:#1565C0;font-weight:800">f<sub>r</sub></span> en azul, <span style="color:#1B7A3E;font-weight:800">F</span> en verde y la suma en rojo.'],
      ['Analizar', 'bi-calculator', 'Se calculan medidas que resumen los datos: mediana 6.5 h, modas 6 h y 7 h, rango 9 − 4 = 5 h y la media:', '\\bar{x} = \\frac{\\sum x}{n} = \\frac{130}{20} = 6.5\\ \\text{h}'],
      ['Presentar', 'bi-bar-chart-fill', 'Se comunica con una gráfica y una frase. La conclusión habla <b>solo de los 20 alumnos encuestados</b>: no se generaliza.']],
    i: [['Población', 'bi-people-fill', 'Queremos saber cuánto duermen <b>todos</b> los alumnos del plantel. Su media <b>μ</b> (un <b>parámetro</b>) es desconocida: encuestar a todos es caro o imposible.'],
      ['Muestra aleatoria', 'bi-shuffle', 'Se eligen <b>20 alumnos al azar</b>. Son los mismos 20 datos de la estadística descriptiva.'],
      ['Estadístico', 'bi-calculator', 'Con la muestra se calculan x̄ = 6.5 h y s ≈ 1.24 h. Son <b>estadísticos</b>: cambian de una muestra a otra.'],
      ['Probabilidad', 'bi-bell', 'Otra muestra daría otra x̄. La <b>probabilidad</b> describe cómo varían las medias de las muestras (distribución muestral, Estadística II, unidad 2).'],
      ['Inferencia', 'bi-arrow-return-left', 'Con esa distribución se construye un <b>intervalo de confianza</b> (Estadística II, 3.2). La conclusión habla de <b>toda la población</b>, con un margen de error:', ['\\bar{x} \\pm t\\,\\frac{s}{\\sqrt{n}}', '= 6.5 \\pm 2.093 \\cdot \\frac{1.24}{\\sqrt{20}} \\approx 6.5 \\pm 0.58']]]
  };
  const RM = { k: 'd', st: 1, play: null };
  const tx = (x, y, t, o = '') => `<text x="${x}" y="${y}" ${o}>${t}</text>`;
  function rmD() {
    const r = rng(7), rk = [], cel = SU.map((_, i) => i).sort(() => r() - .5);
    SU.map((v, i) => [v, i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).forEach((p, j) => { rk[p[1]] = j; });
    let s = `<svg class="rm" viewBox="0 0 640 300" role="img" aria-label="Estadística descriptiva: recolectar, ordenar, condensar, analizar y presentar">`;
    s += tx(20, 24, 'Datos en bruto, como llegan del cuestionario', 'class="rm-l" data-sf="1" data-su="1"') + tx(20, 24, 'Datos ordenados de menor a mayor', 'class="rm-l" data-sf="2"');
    SU.forEach((v, i) => { const c = cel[i], p1 = [22 + (c % 5) * 54 + r() * 22, 42 + Math.floor(c / 5) * 46 + r() * 16], j = rk[i], p2 = [20 + (j % 10) * 27, 40 + Math.floor(j / 10) * 30];
      s += `<g class="rm-chip" style="transition-delay:${(j * 30)}ms" data-p1="${p1[0].toFixed(1)},${p1[1].toFixed(1)}" data-p2="${p2[0]},${p2[1]}"><rect width="23" height="23" rx="6" fill="${C_D}"/>${tx(11.5, 16, v, 'text-anchor="middle" font-size="12" font-weight="800" fill="#fff"')}</g>`; });
    /* paso 3: tabla de frecuencias */
    const X0 = 340, W = [72, 52, 64, 52], RH = 24, Y0 = 34;
    let t = `<g data-sf="3" data-su="4"><path class="rm-draw" pathLength="1" d="M292 72 L330 72" stroke="#64748b" stroke-width="2.5" marker-end="url(#rmA)"/>`;
    const xs = W.map((_, k) => X0 + W.slice(0, k).reduce((a, b) => a + b, 0));
    t += `<rect x="${X0}" y="${Y0}" width="${W.reduce((a, b) => a + b)}" height="${RH}" rx="6" fill="#1e293b"/>`;
    [['Horas x', '#fff'], ['f', '#fff'], ['fᵣ', '#fff'], ['F', '#fff']].forEach((h, k) => { t += tx(xs[k] + W[k] / 2, Y0 + 16, h[0], `text-anchor="middle" font-size="12" font-weight="800" fill="${h[1]}"`); });
    let F = 0;
    FQ.forEach((q, i) => { F += q[1]; const y = Y0 + RH * (i + 1);
      t += `<rect x="${X0}" y="${y}" width="${W.reduce((a, b) => a + b)}" height="${RH}" fill="${i % 2 ? '#f8fafc' : '#fff'}" stroke="#e2e8f0"/>`
        + [[q[0], '#000'], [q[1], C_F], [(q[1] / 20).toFixed(2), C_F], [F, C_FA]].map((c, k) => tx(xs[k] + W[k] / 2, y + 16, c[0], `text-anchor="middle" font-size="12" font-weight="800" fill="${c[1]}"`)).join(''); });
    const yS = Y0 + RH * 7;
    t += `<rect x="${X0}" y="${yS}" width="${W.reduce((a, b) => a + b)}" height="${RH}" fill="#fdeaea" stroke="#f5b8b8"/>` + [['Σ', C_T], [20, C_T], ['1.00', C_T], ['', C_T]].map((c, k) => tx(xs[k] + W[k] / 2, yS + 16, c[0], `text-anchor="middle" font-size="12" font-weight="800" fill="${c[1]}"`)).join('') + '</g>';
    s += t;
    /* paso 4: medidas */
    [['Media x̄', '6.5 h'], ['Mediana', '6.5 h'], ['Modas', '6 y 7 h'], ['Rango', '5 h']].forEach((m, k) => { const x = 20 + k * 68;
      s += `<g data-sf="4" style="transition-delay:${k * 150}ms"><rect x="${x}" y="122" width="62" height="54" rx="10" fill="#fff" stroke="${C_T}" stroke-width="2"/>${tx(x + 31, 140, m[0], 'text-anchor="middle" font-size="10" font-weight="700" fill="#64748b"')}${tx(x + 31, 162, m[1], `text-anchor="middle" font-size="14" font-weight="800" fill="${C_T}"`)}</g>`; });
    s += tx(20, 196, 'Medidas que resumen los 20 datos', 'class="rm-l" data-sf="4"');
    /* paso 5: gráfica de barras y conclusión */
    const BY = 250, BH = 170, mx = 6;
    s += `<g data-sf="5">${tx(480, 30, 'Gráfica de barras', 'text-anchor="middle" class="rm-l"')}<line x1="340" x2="625" y1="${BY}" y2="${BY}" stroke="#334155" stroke-width="1.5"/>`;
    FQ.forEach((q, k) => { const x = 352 + k * 46, h = q[1] / mx * BH;
      s += `<rect class="rm-bar" style="transition-delay:${k * 120}ms" x="${x}" y="${BY - h}" width="34" height="${h}" rx="4" fill="${C_D}"/>${tx(x + 17, BY - h - 6, q[1], `text-anchor="middle" font-size="12" font-weight="800" fill="${C_F}"`)}${tx(x + 17, BY + 16, q[0], 'text-anchor="middle" font-size="12" font-weight="700" fill="#000"')}`; });
    s += tx(482, BY + 34, 'Horas de sueño', 'text-anchor="middle" font-size="11" fill="#64748b"') + '</g>';
    s += `<g data-sf="5"><rect x="14" y="214" width="290" height="62" rx="12" fill="#e7f1fb" stroke="${C_D}"/>${tx(26, 238, '«Los 20 alumnos encuestados duermen', 'font-size="12.5" font-weight="700" fill="#0f172a"')}${tx(26, 258, 'en promedio 6.5 h.»', 'font-size="12.5" font-weight="700" fill="#0f172a"')}${tx(292, 268, 'solo estos datos', 'text-anchor="end" font-size="10" fill="#1c7ed6" font-weight="800"')}</g>`;
    return s + `<defs><marker id="rmA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#64748b"/></marker></defs></svg>`;
  }
  function rmI() {
    const r = rng(11), idx = Array.from({ length: 120 }, (_, i) => i).sort(() => r() - .5).slice(0, 20), pos = i => [34 + (i % 12) * 22.5, 62 + Math.floor(i / 12) * 20.5];
    let s = `<svg class="rm" viewBox="0 0 640 300" role="img" aria-label="Estadística inferencial: de la muestra a la población">`;
    s += `<rect x="10" y="36" width="290" height="252" rx="18" fill="#fbf3f6" stroke="${C_I}" stroke-width="2"/>` + tx(20, 26, 'Población: todos los alumnos del plantel', 'class="rm-l"');
    for (let i = 0; i < 120; i++) { const p = pos(i); s += `<circle class="rm-dot" ${idx.includes(i) ? 'data-sel="2"' : ''} cx="${p[0]}" cy="${p[1]}" r="6"/>`; }
    s += tx(155, 276, 'μ = ?', `text-anchor="middle" font-size="17" font-weight="800" fill="${C_I}" data-sf="1" data-su="4"`) + tx(155, 276, 'μ entre 5.9 h y 7.1 h', `text-anchor="middle" font-size="15" font-weight="800" fill="${C_T}" data-sf="5"`);
    /* paso 2: muestra */
    s += `<g data-sf="2"><circle cx="400" cy="112" r="72" fill="#fff" stroke="${C_I}" stroke-width="2.5" stroke-dasharray="6 5"/>${tx(400, 28, 'Muestra aleatoria (n = 20)', `text-anchor="middle" class="rm-l" fill="${C_I}"`)}</g>`;
    idx.forEach((i, j) => { const p = pos(i), q = [400 - 44 + (j % 5) * 22, 112 - 33 + Math.floor(j / 5) * 22];
      s += `<g class="rm-chip" data-sf="2" style="transition-delay:${j * 35}ms" data-p1="${p[0]},${p[1]}" data-p2="${q[0]},${q[1]}"><circle r="10" fill="${C_I}"/>${tx(0, 4, SU[j], 'text-anchor="middle" font-size="10" font-weight="800" fill="#fff"')}</g>`; });
    /* paso 3: estadísticos */
    s += `<g data-sf="3">${tx(400, 208, 'x̄ = 6.5 h   s ≈ 1.24 h', `text-anchor="middle" font-size="14" font-weight="800" fill="${C_T}"`)}${tx(400, 224, 'estadísticos de la muestra', 'text-anchor="middle" font-size="10.5" fill="#64748b"')}</g>`;
    /* paso 4: distribución de las medias muestrales */
    const bx = x => 560 + x * 20, by = x => 150 - 82 * Math.exp(-x * x / 2);
    let d = ''; for (let x = -3.4; x <= 3.41; x += .2) d += (d ? 'L' : 'M') + bx(x).toFixed(1) + ' ' + by(x).toFixed(1);
    s += `<g data-sf="4">${tx(560, 40, '¿Y con otras muestras?', `text-anchor="middle" class="rm-l" fill="${C_P}"`)}<line x1="486" x2="634" y1="150" y2="150" stroke="#334155"/><path class="rm-draw" pathLength="1" d="${d}" fill="none" stroke="${C_P}" stroke-width="2.5"/>`
      + [-1.6, -.9, -.4, -.1, .3, .7, 1.2, 1.9, -.6, .5].map((z, k) => `<circle cx="${bx(z)}" cy="${146 - (k % 3) * 7}" r="3.5" fill="${C_P}" opacity=".7"/>`).join('')
      + `<line x1="560" x2="560" y1="64" y2="154" stroke="${C_T}" stroke-dasharray="4 3"/>${tx(560, 168, 'distribución de x̄', 'text-anchor="middle" font-size="10.5" fill="#64748b"')}</g>`;
    /* paso 5: inferencia */
    s += `<g data-sf="5"><path class="rm-draw" pathLength="1" d="M330 128 C318 134 312 140 306 150" fill="none" stroke="${C_I}" stroke-width="3" marker-end="url(#rmB)"/>`
      + `<rect x="322" y="236" width="308" height="54" rx="12" fill="#fbf3f6" stroke="${C_I}"/>${tx(334, 258, 'Con 95 % de confianza, la media de toda', 'font-size="12.5" font-weight="700" fill="#0f172a"')}${tx(334, 278, 'la población está entre 5.9 h y 7.1 h.', 'font-size="12.5" font-weight="700" fill="#0f172a"')}${tx(622, 230, 'se generaliza', `text-anchor="end" font-size="10" fill="${C_I}" font-weight="800"`)}</g>`;
    return s + `<defs><marker id="rmB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C_I}"/></marker></defs></svg>`;
  }
  function rmSet() {
    const st = RM.st, P = PASOS[RM.k], p = P[st - 1], c = RM.k === 'd' ? C_D : C_I;
    $$('#rm-svg [data-sf]').forEach(e => e.classList.toggle('on', st >= +e.dataset.sf && st <= +(e.dataset.su || 9)));
    $$('#rm-svg [data-p1]').forEach(e => { const q = (st >= 2 ? e.dataset.p2 : e.dataset.p1).split(','); e.style.transform = `translate(${q[0]}px,${q[1]}px)`; });
    $$('#rm-svg [data-sel]').forEach(e => e.classList.toggle('sel', st >= +e.dataset.sel));
    $('#rm-steps').innerHTML = P.map((q, i) => `<button type="button" class="${i + 1 === st ? 'on' : i + 1 < st ? 'ya' : ''}" style="--c:${c}" data-a="rmK" data-v="${i + 1}" aria-label="Paso ${i + 1}: ${q[0]}"><b>${i + 1}</b>${q[0]}</button>`).join('');
    $('#rm-paso').innerHTML = `<div class="rm-p" style="--c:${c}"><div class="rm-pn"><i class="bi ${p[1]} me-1"></i>Paso ${st} de 5 · ${p[0]}</div>${p[2]}${p[3] ? [].concat(p[3]).map(f => `<div class="rm-f">${fd(f)}</div>`).join('') : ''}${RM.k === 'i' && st === 5 ? '<div class="small text-muted">t de Student con 19 grados de libertad (n pequeña y σ desconocida).</div>' : ''}</div>`;
  }
  const rmStop = () => { if (RM.play) { clearInterval(RM.play); RM.play = null; } const b = $('[data-a="rmPlay"]'); if (b) b.innerHTML = '<i class="bi bi-play-fill"></i> Reproducir'; };
  function rmR() {
    $('#rm-tabs').innerHTML = [['d', 'Descriptiva · Estadística I', C_D], ['i', 'Inferencial · Estadística II', C_I]].map(t => `<button style="--c:${t[2]}" class="${t[0] === RM.k ? 'on' : ''}" data-a="rmT" data-v="${t[0]}">${t[1]}</button>`).join('');
    $('#rm-svg').innerHTML = RM.k === 'd' ? rmD() : rmI(); rmSet();
  }
  ACT.rmT = el => { rmStop(); RM.k = el.dataset.v; RM.st = 1; rmR(); };
  ACT.rmK = el => { rmStop(); RM.st = +el.dataset.v; rmSet(); };
  ACT.rmNext = () => { rmStop(); if (RM.st < 5) { RM.st++; rmSet(); } };
  ACT.rmPrev = () => { rmStop(); if (RM.st > 1) { RM.st--; rmSet(); } };
  ACT.rmPlay = el => {
    if (RM.play) return rmStop();
    if (RM.st >= 5) { RM.st = 1; rmSet(); }
    el.innerHTML = '<i class="bi bi-pause-fill"></i> Pausa';
    RM.play = setInterval(() => { RM.st++; rmSet(); if (RM.st >= 5) rmStop(); }, 2300);
  };
  function rmComp() {
    $('#rm-imgD').innerHTML = mini('desc'); $('#rm-imgI').innerHTML = mini('inf');
    $('#rm-comp').innerHTML = [[C_D, 'Descriptiva', 'bi-clipboard-data', '«Los 20 alumnos encuestados duermen en promedio <b>6.5 h</b>.»', 'Es exacta, pero <b>solo</b> habla de los datos que se recolectaron.'],
      [C_I, 'Inferencial', 'bi-arrow-return-left', '«Los alumnos del plantel duermen en promedio <b>entre 5.9 h y 7.1 h</b> (95 % de confianza).»', 'Habla de <b>toda la población</b>, con un margen de error y una probabilidad de acertar.']]
      .map(c => `<div class="col-md-6"><div class="rm-cmp" style="--c:${c[0]}"><div class="fw-bold" style="color:${c[0]}"><i class="bi ${c[2]} me-1"></i>${c[1]}</div><div class="my-1">${c[3]}</div><div class="small text-muted">${c[4]}</div></div></div>`).join('');
    const U = [['est1', 'Estadística y Probabilidad I', C_D, 'Principalmente descriptiva', [['u1', 'Análisis de información estadística para una variable', 'Descriptiva', C_D], ['u2', 'Datos Bivariados', 'Descriptiva', C_D], ['u3', 'Azar y probabilidad', 'Probabilidad: base para inferir', C_P]]],
      ['est2', 'Estadística y Probabilidad II', C_I, 'Principalmente inferencial', [['u1', 'Modelos de probabilidad y sus aplicaciones', 'Probabilidad', C_P], ['u2', 'Distribuciones Muestrales', 'Puente a la inferencia', C_P], ['u3', 'Inferencia Estadística', 'Inferencial', C_I]]]];
    $('#rm-mapa').innerHTML = `<div class="col-12"><div class="rm-flow"><span style="--c:${C_D}"><i class="bi bi-clipboard-data me-1"></i>Describir los datos</span><i class="bi bi-arrow-right"></i><span style="--c:${C_P}"><i class="bi bi-dice-5 me-1"></i>Modelar el azar</span><i class="bi bi-arrow-right"></i><span style="--c:${C_I}"><i class="bi bi-arrow-return-left me-1"></i>Inferir sobre la población</span></div></div>`
      + U.map(a => `<div class="col-md-6"><div class="rm-asig" style="--c:${a[2]}"><div class="rm-ah"><b>${a[1]}</b><span>${a[3]}</span></div>${a[4].map((u, i) => `<a class="rm-u" href="${a[0] === 'est1' ? '' : '../est2/'}index.html#${u[0]}" style="--u:${u[3]}"><span class="rm-un">${i + 1}</span><span class="flex-grow-1">${u[1]}</span><span class="rm-ut">${u[2]}</span></a>`).join('')}</div></div>`).join('');
  }
  const RQ = [['El promedio de calificaciones de los 45 alumnos del grupo 101 fue 7.8.', 'd', 'Resume los datos de todo el grupo; no se generaliza a nadie más.'],
    ['Con una muestra aleatoria de 400 alumnos se estima que entre 52 % y 58 % de los alumnos del plantel usa transporte público.', 'i', 'De una muestra se concluye sobre la población, con un intervalo.'],
    ['Se elaboró un histograma de las estaturas de los alumnos encuestados.', 'd', 'Presentar datos en una gráfica es estadística descriptiva.'],
    ['Una encuesta de salida a 1 500 votantes permite pronosticar quién ganará la elección.', 'i', 'Se usa una muestra para predecir el resultado de todos los votantes.'],
    ['La moda del número de hermanos en la muestra es 1.', 'd', 'Es una medida que describe la muestra; no afirma nada de la población.'],
    ['Con 50 focos probados se concluye que la duración media de todos los focos del lote es menor que la anunciada.', 'i', 'Es un contraste de hipótesis: de la muestra a todo el lote.'],
    ['La tabla de frecuencias muestra que 12 de los 40 encuestados duermen menos de 6 h.', 'd', 'Ordenar y condensar datos en una tabla es descriptivo.'],
    ['Un laboratorio prueba un medicamento en 200 pacientes y generaliza su efecto a todos los pacientes con esa enfermedad.', 'i', 'Generalizar de los pacientes estudiados a todos es inferir.']];
  const RS = {};
  function rqR() {
    $('#rm-quiz').innerHTML = RQ.map((q, i) => { const r = RS[i];
      return `<div class="col-md-6 col-xl-3"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${i % 2 ? C_I : C_D}"><div class="small fw-bold mb-2">${q[0]}</div><div class="d-flex flex-wrap gap-1">${[['d', 'Descriptiva', C_D], ['i', 'Inferencial', C_I]].map(o => `<button type="button" class="est-opt ${r === o[0] ? (o[0] === q[1] ? 'ok' : 'mal') : r !== undefined && o[0] === q[1] ? 'ok' : ''}" style="--c:${o[2]}" data-a="rqA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>
        ${r === undefined ? '' : `<div class="fb">${q[2]}</div>`}</div></div>`; }).join('');
    const t = Object.keys(RS).length, ok = Object.keys(RS).filter(i => RS[i] === RQ[i][1]).length;
    $('#rm-score').innerHTML = t ? `Aciertos: <span style="color:#e03131">${ok} de ${t}</span>` : '';
  }
  ACT.rqA = el => { RS[el.dataset.i] = el.dataset.v; rqR(); };
  RENDERS.push(rmR, rmComp, rqR);

  /* ===================== Glosario (formulario de Estadística del profesor) ===================== */
  const GC = { gen: ['Conceptos generales', '#7048e8'], dis: ['Distribución de frecuencias', '#1c7ed6'], gra: ['Representación gráfica', '#2f9e44'], acu: ['Frecuencias relativas y acumuladas', '#e8590c'] };
  const P12 = 'u1-02-representacion-tabular.html', P13 = 'u1-03-representacion-grafica.html', P14 = 'u1-04-medidas-estadisticas.html';
  const GL = [
    ['estadistica', 'gen', 'Estadística', 'Es descrita como la ciencia aplicada de la matemática que, a partir de la selección de una muestra y basándose en la probabilidad, permite realizar descripciones, optimizaciones y predicciones de la población de la cual procede, destacando el comportamiento de fenómenos aleatorios de la población que se conoce. Se divide en dos grandes ramas: <b>descriptiva</b> e <b>inferencial</b>.', '', '', 'est', ['#sD', 'Ver las dos ramas']],
    ['descriptiva', 'gen', 'Estadística descriptiva', 'Se ocupa del aspecto computacional: se encarga de <b>recolectar, ordenar, condensar, analizar y presentar</b> un conjunto de datos.', '', '«Los 20 alumnos encuestados duermen en promedio 6.5 h.»', 'desc', ['#sD', 'Verla en acción']],
    ['inferencial', 'gen', 'Estadística inferencial', 'Sobrepasa el aspecto computacional para entrar a la parte <b>interpretativa</b>: no se recolecta dato por dato, sino que del conjunto de datos que interesa estudiar se selecciona una pequeña parte para interpretar o <b>inferir conclusiones de toda la población</b>.', '', '«Con 95 % de confianza, los alumnos del plantel duermen en promedio entre 5.9 h y 7.1 h.»', 'inf', ['#sD', 'Verla en acción']],
    ['poblacion', 'gen', 'Población', 'Es el total de elementos o mediciones con una característica determinada que se desea estudiar.', '', 'Todos los alumnos del plantel.', 'pob', ['#s1', 'Practicar']],
    ['muestra', 'gen', 'Muestra', 'Es una parte de la población.', '', '20 alumnos del plantel elegidos al azar.', 'mue', ['#s4', 'Muestreo aleatorio']],
    ['ordenados', 'dis', 'Datos ordenados', 'Es la colocación de los datos numéricos registrados según su magnitud; se pueden presentar en orden creciente o decreciente.', '', '4, 5, 5, 5, 6, 6, …, 8, 9', 'ord', ''],
    ['rango', 'dis', 'Rango', 'En una muestra, es la diferencia que existe entre el dato mayor y el de menor magnitud.', 'R = \\text{dato mayor} - \\text{dato menor}', 'R = 9 − 4 = 5 h', 'ran', [P14, 'Medidas estadísticas']],
    ['distribucion', 'dis', 'Distribución de frecuencia', 'Cuando se dispone de un gran número de datos conviene distribuirlos en categorías o clases y determinar cuántos individuos pertenecen a cada una: la <b>frecuencia de clase</b>. La ordenación tabular de los datos distribuidos en clases con sus respectivas frecuencias se llama <b>distribución de frecuencia</b>.', '', 'Tabla de horas de sueño: 4 h → 1, 5 h → 3, 6 h → 6, …', 'tab', [P12, 'Representación tabular']],
    ['agrupados', 'dis', 'Datos agrupados', 'Son los datos de una muestra resumidos en una distribución de frecuencia.', '', '', 'agr', [P12, 'Representación tabular']],
    ['intervalos', 'dis', 'Intervalos de clase', 'Son los símbolos que definen las subdivisiones de los valores de la muestra en categorías o clases. Al menor de los números del intervalo se le llama <b>límite inferior de clase</b> y al mayor, <b>límite superior de clase</b>.', '', 'En 10 – 14, el límite inferior es 10 y el superior, 14.', 'int', [P12, 'Representación tabular']],
    ['tamano', 'dis', 'Tamaño del intervalo (tamaño de clase)', 'Aunque la magnitud de los intervalos puede ser arbitraria, en la práctica conviene que todos los intervalos de clase sean de la misma magnitud; esta longitud se llama <b>tamaño de clase</b>. Es la distancia entre los valores de los intervalos de clase y se obtiene al dividir el rango entre el número de intervalos deseados (k).', 'c = \\frac{R}{k}', 'tam38', 'tam', [P12, 'Representación tabular']],
    ['reales', 'dis', 'Límites reales de clase', 'Se obtienen sumando el límite superior de un intervalo de clase y el límite inferior del intervalo siguiente, y dividiendo entre dos: es el punto medio entre ambos. Con límites reales, el tamaño de clase es la diferencia entre dos límites inferiores (o superiores) contiguos, o entre los dos límites reales de un mismo intervalo. En la fórmula, <i>L<sub>s</sub></i> es el límite superior de una clase y <i>L<sub>i</sub><sup>sig</sup></i>, el límite inferior de la clase siguiente.', '\\text{límite real} = \\frac{L_s + L_i^{\\text{sig}}}{2}', 'lre', 'lre', [P12, 'Representación tabular']],
    ['reglas', 'dis', 'Reglas para construir una distribución de frecuencia', '<ol class="gl-ol"><li>Determinar el dato mayor y el menor de la muestra y obtener el <b>rango</b>.</li><li>Dividir el rango entre el número de intervalos deseados: el cociente es el <b>tamaño de clase</b>. Si la división es exacta (un entero, o un número con uno o dos decimales), se toma ese cociente. Si tiene más decimales, se trabaja con un decimal, <b>aumentando en una unidad el primer decimal</b>.</li><li>Sumar el tamaño de clase al dato menor para obtener el primer intervalo, y seguir sumándolo al último intervalo obtenido hasta llegar al dato mayor o rebasarlo.</li></ol>', '', 'tam38', 'reg', [P12, 'Representación tabular']],
    ['marca', 'dis', 'Marca de clase', 'Es el punto medio del intervalo de clase o de los límites reales de clase; se obtiene sumando los límites inferior y superior de clase y dividiendo entre dos.', 'x_i = \\frac{L_i + L_s}{2}', 'mar', 'mar', [P12, 'Representación tabular']],
    ['histograma', 'gra', 'Histograma de frecuencia', 'Serie de rectángulos con sus bases en el eje horizontal, centros en las marcas de clase y longitud igual al tamaño de los intervalos de clase; las superficies de los rectángulos son proporcionales a las frecuencias.', '', '', 'his', [P13, 'Representación gráfica']],
    ['poligono', 'gra', 'Polígono de frecuencia', 'Gráfico de línea trazado sobre las marcas de clase. Se obtiene uniendo los puntos medios de los techos de los rectángulos del histograma y agregando una marca de clase anterior al primer intervalo y una posterior al último, para que el área bajo el polígono sea la misma que la del histograma.', '', '', 'pol', [P13, 'Representación gráfica']],
    ['ojiva', 'gra', 'Ojiva (polígono de frecuencia acumulada)', 'Representación gráfica de una distribución de frecuencia acumulada: se colocan las frecuencias acumuladas sobre los <b>límites superiores reales</b> de clase y se unen con segmentos de recta. Por su forma recibe el nombre de <b>ojiva</b>.', '', '', 'oji', [P13, 'Representación gráfica']],
    ['relativa', 'acu', 'Frecuencia relativa', 'Es la frecuencia del intervalo de clase dividida entre el total de frecuencias de todos los intervalos (el tamaño de la muestra); generalmente se expresa en porcentaje.', 'f_r = \\frac{f}{n}', 'fr', 'fre', [P12, 'Representación tabular']],
    ['dist-relativa', 'acu', 'Distribución de frecuencia relativa', 'Si en la distribución de frecuencia las frecuencias se sustituyen por las frecuencias relativas correspondientes, la tabla que resulta es una distribución de frecuencia relativa. Su histograma y su polígono se obtienen cambiando solo la escala vertical a frecuencia relativa.', '', '', 'dfr', [P13, 'Representación gráfica']],
    ['acumulada', 'acu', 'Frecuencia acumulada', 'Es el número de datos menores que el límite superior real de un intervalo de clase: la frecuencia de ese intervalo más las de todos los anteriores. Su gráfica es el polígono de frecuencia acumulada u <b>ojiva</b>.', 'F_i = f_1 + f_2 + \\dots + f_i', '1 + 3 + 6 = 10 alumnos duermen 6 h o menos.', 'fac', [P12, 'Representación tabular']],
    ['rel-acumulada', 'acu', 'Frecuencia relativa acumulada', 'Es la frecuencia acumulada dividida entre el total de frecuencias de todos los intervalos; generalmente se expresa en porcentaje. Se representa con el polígono de frecuencia relativa acumulada u ojiva correspondiente.', 'F_r = \\frac{F}{n}', 'Fr', 'fra', [P13, 'Representación gráfica']]
  ];
  const EXF = { tam38: () => `R = 38 y k = 9: ${fi('c = \\frac{38}{9} = 4.22\\dots')} → se toma c = 4.3`, lre: () => `Clases 10 – 14 y 15 – 19: ${fi('\\frac{14 + 15}{2} = 14.5')}`, mar: () => `Clase 10 – 14: ${fi('x = \\frac{10 + 14}{2} = 12')}`,
    fr: () => `6 de 20 alumnos duermen 6 h: ${fi('f_r = \\frac{6}{20} = 0.30')}, es decir, 30 %`, Fr: () => `10 de 20 alumnos duermen 6 h o menos: ${fi('F_r = \\frac{10}{20} = 0.50')}, es decir, 50 %` };
  /* imágenes de referencia del glosario (SVG 120 × 70) */
  function mini(k) {
    const g = (b, l) => `<svg viewBox="0 0 120 70" role="img" aria-label="${l}">${b}</svg>`, B = '#1c7ed6', G = '#2f9e44', O = '#e8590c', V = '#7048e8', R = '#C62828', K = '#334155';
    const bars = (h, c, w = 14, x0 = 14, gap = 0) => h.map((v, i) => `<rect x="${x0 + i * (w + gap)}" y="${60 - v}" width="${w}" height="${v}" fill="${c}" opacity=".85" stroke="#fff"/>`).join('');
    const grid = (sel, c) => Array.from({ length: 24 }, (_, i) => `<circle cx="${14 + (i % 8) * 13}" cy="${16 + Math.floor(i / 8) * 18}" r="5" fill="${sel.includes(i) ? c : '#ced4da'}"/>`).join('');
    const ax = `<line x1="10" x2="112" y1="60" y2="60" stroke="${K}"/>`;
    const M = {
      est: `<circle cx="60" cy="16" r="11" fill="${V}"/><text x="60" y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">E</text><path d="M52 25L30 44M68 25L90 44" stroke="${K}" stroke-width="2"/><rect x="8" y="44" width="46" height="20" rx="6" fill="${B}"/><text x="31" y="58" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">Descriptiva</text><rect x="66" y="44" width="46" height="20" rx="6" fill="${C_I}"/><text x="89" y="58" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">Inferencial</text>`,
      desc: `<rect x="8" y="10" width="34" height="48" rx="5" fill="#fff" stroke="${B}" stroke-width="2"/><rect x="17" y="6" width="16" height="8" rx="2" fill="${B}"/>${[22, 32, 42].map(y => `<line x1="14" x2="36" y1="${y}" y2="${y}" stroke="#adb5bd" stroke-width="2"/>`).join('')}<path d="M48 34h10" stroke="${K}" stroke-width="2"/>${bars([18, 34, 46, 30], B, 12, 64, 2)}`,
      inf: `<ellipse cx="34" cy="36" rx="28" ry="26" fill="#fbf3f6" stroke="${C_I}"/>${[[22, 24], [34, 20], [46, 28], [20, 40], [32, 36], [44, 44], [28, 50], [40, 52]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${i % 3 ? '#ced4da' : C_I}"/>`).join('')}<circle cx="94" cy="26" r="16" fill="#fff" stroke="${C_I}" stroke-dasharray="3 2"/>${[[88, 22], [100, 24], [93, 32]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${C_I}"/>`).join('')}<path d="M88 46 C80 62 70 62 62 54" fill="none" stroke="${C_I}" stroke-width="2"/><path d="M62 54l7 1-3 5z" fill="${C_I}"/>`,
      pob: grid(Array.from({ length: 24 }, (_, i) => i), '#868e96') + `<rect x="6" y="6" width="108" height="58" rx="10" fill="none" stroke="${V}" stroke-width="2"/>`,
      mue: grid([1, 6, 10, 13, 19, 22], O) + `<rect x="6" y="6" width="108" height="58" rx="10" fill="none" stroke="#ced4da" stroke-width="2"/>`,
      ord: [4, 5, 5, 6, 7, 9].map((v, i) => `<rect x="${6 + i * 18}" y="22" width="16" height="18" rx="4" fill="${B}"/><text x="${14 + i * 18}" y="35" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">${v}</text>`).join('') + `<path d="M8 52H110" stroke="${K}" stroke-width="2"/><path d="M110 52l-6-4v8z" fill="${K}"/>`,
      ran: `<line x1="8" x2="112" y1="40" y2="40" stroke="${K}"/>${[14, 30, 44, 52, 66, 80, 106].map((x, i) => `<circle cx="${x}" cy="40" r="4.5" fill="${i === 0 || i === 6 ? R : B}"/>`).join('')}<path d="M14 26V20H106V26" fill="none" stroke="${R}" stroke-width="2"/><text x="60" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">R</text><text x="14" y="58" text-anchor="middle" font-size="9" fill="${K}">menor</text><text x="106" y="58" text-anchor="middle" font-size="9" fill="${K}">mayor</text>`,
      tab: `<rect x="14" y="6" width="92" height="12" fill="#1e293b"/>${[0, 1, 2].map(i => `<rect x="14" y="${18 + i * 12}" width="92" height="12" fill="${i % 2 ? '#f8fafc' : '#fff'}" stroke="#e2e8f0"/><text x="38" y="${27 + i * 12}" text-anchor="middle" font-size="9" font-weight="800">${['4–5', '6–7', '8–9'][i]}</text><text x="80" y="${27 + i * 12}" text-anchor="middle" font-size="9" font-weight="800" fill="${C_F}">${[4, 12, 4][i]}</text>`).join('')}<rect x="14" y="54" width="92" height="12" fill="#fdeaea"/><text x="38" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="${R}">Σ</text><text x="80" y="63" text-anchor="middle" font-size="9" font-weight="800" fill="${R}">20</text><text x="38" y="15" text-anchor="middle" font-size="8" fill="#fff">clase</text><text x="80" y="15" text-anchor="middle" font-size="8" fill="#fff">f</text>`,
      agr: [0, 1, 2].map(i => `<rect x="${12 + i * 34}" y="40" width="30" height="22" rx="4" fill="#fff" stroke="${B}" stroke-width="2"/><text x="${27 + i * 34}" y="55" text-anchor="middle" font-size="10" font-weight="800" fill="${C_F}">${[4, 12, 4][i]}</text>`).join('') + [[20, 12], [30, 22], [56, 8], [64, 20], [52, 28], [76, 14], [92, 24], [98, 10]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="${B}" opacity=".7"/>`).join(''),
      int: `<line x1="6" x2="114" y1="40" y2="40" stroke="${K}"/><path d="M36 30V50M84 30V50" stroke="${B}" stroke-width="3"/><rect x="36" y="34" width="48" height="12" fill="${B}" opacity=".18"/><text x="36" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="${B}">10</text><text x="84" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="${B}">14</text><text x="36" y="24" text-anchor="middle" font-size="8" fill="${K}">inferior</text><text x="84" y="24" text-anchor="middle" font-size="8" fill="${K}">superior</text>`,
      tam: `<line x1="6" x2="114" y1="44" y2="44" stroke="${K}"/>${[14, 46, 78, 110].map(x => `<line x1="${x}" x2="${x}" y1="36" y2="52" stroke="${B}" stroke-width="2.5"/>`).join('')}${[14, 46, 78].map(x => `<path d="M${x + 2} 26H${x + 30}" stroke="${O}" stroke-width="2"/><text x="${x + 16}" y="20" text-anchor="middle" font-size="10" font-weight="800" fill="${O}">c</text>`).join('')}<text x="60" y="64" text-anchor="middle" font-size="9" fill="${K}">clases del mismo tamaño</text>`,
      lre: `<line x1="6" x2="114" y1="38" y2="38" stroke="${K}"/><rect x="12" y="30" width="40" height="16" fill="${B}" opacity=".25"/><rect x="68" y="30" width="40" height="16" fill="${G}" opacity=".25"/><line x1="60" x2="60" y1="20" y2="54" stroke="${R}" stroke-width="2" stroke-dasharray="3 2"/><text x="52" y="62" text-anchor="middle" font-size="9" font-weight="800">14</text><text x="68" y="62" text-anchor="middle" font-size="9" font-weight="800">15</text><text x="60" y="15" text-anchor="middle" font-size="10" font-weight="800" fill="${R}">14.5</text>`,
      reg: ['R', 'c', '+c'].map((t, i) => `<circle cx="${20 + i * 40}" cy="30" r="14" fill="${[V, O, B][i]}"/><text x="${20 + i * 40}" y="35" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${t}</text>${i < 2 ? `<path d="M${36 + i * 40} 30h8" stroke="${K}" stroke-width="2"/>` : ''}<text x="${20 + i * 40}" y="60" text-anchor="middle" font-size="8.5" fill="${K}">${['rango', 'tamaño', 'intervalos'][i]}</text>`).join(''),
      mar: `<line x1="6" x2="114" y1="40" y2="40" stroke="${K}"/><path d="M24 30V50M96 30V50" stroke="${B}" stroke-width="3"/><circle cx="60" cy="40" r="6" fill="${R}"/><text x="60" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="${R}">x</text><text x="24" y="62" text-anchor="middle" font-size="10" font-weight="800">10</text><text x="96" y="62" text-anchor="middle" font-size="10" font-weight="800">14</text><text x="60" y="62" text-anchor="middle" font-size="10" font-weight="800" fill="${R}">12</text>`,
      his: ax + bars([12, 28, 46, 38, 20, 8], B, 16, 12),
      pol: ax + bars([12, 28, 46, 38, 20, 8], '#a5d8ff', 14, 18) + `<polyline points="11,60 25,48 39,32 53,14 67,22 81,40 95,52 109,60" fill="none" stroke="${G}" stroke-width="2.5"/>${[[25, 48], [39, 32], [53, 14], [67, 22], [81, 40], [95, 52]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${G}"/>`).join('')}`,
      oji: ax + `<polyline points="12,60 28,56 44,46 60,28 76,14 92,8 108,6" fill="none" stroke="${G}" stroke-width="2.5"/>${[[12, 60], [28, 56], [44, 46], [60, 28], [76, 14], [92, 8], [108, 6]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${C_FA}"/>`).join('')}`,
      fre: `<rect x="10" y="26" width="100" height="18" rx="4" fill="#e9ecef"/><rect x="10" y="26" width="30" height="18" rx="4" fill="${B}"/><text x="25" y="39" text-anchor="middle" font-size="10" font-weight="800" fill="#fff">30 %</text><text x="60" y="60" text-anchor="middle" font-size="9" fill="${K}">parte del total (100 %)</text><text x="60" y="18" text-anchor="middle" font-size="10" font-weight="800" fill="${C_F}">f ÷ n</text>`,
      dfr: ax + `<line x1="10" x2="10" y1="6" y2="60" stroke="${K}"/><text x="14" y="14" font-size="9" font-weight="800" fill="${C_F}">%</text>` + bars([10, 24, 40, 32, 16], B, 16, 22),
      fac: ax + bars([8, 20, 38, 50, 56], '#b2f2bb', 18, 14) + `<polyline points="14,52 32,52 32,40 50,40 50,22 68,22 68,10 86,10 86,4 104,4" fill="none" stroke="${C_FA}" stroke-width="2.5"/>`,
      fra: ax + `<line x1="10" x2="112" y1="8" y2="8" stroke="${R}" stroke-dasharray="3 2"/><text x="112" y="18" text-anchor="end" font-size="9" font-weight="800" fill="${R}">100 %</text><polyline points="12,60 28,57 44,48 60,32 76,18 92,11 108,8" fill="none" stroke="${G}" stroke-width="2.5"/>`
    };
    return g(M[k] || '', k);
  }
  const GS = { q: '', c: 'all' };
  const sinAc = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  function glR() {
    $('#gl-cat').innerHTML = [['all', 'Todo', '#334155'], ...Object.keys(GC).map(k => [k, GC[k][0], GC[k][1]])].map(c => `<button style="--c:${c[2]}" class="${GS.c === c[0] ? 'on' : ''}" data-a="glC" data-v="${c[0]}">${c[1]}</button>`).join('');
    const q = sinAc(GS.q.trim()), L = GL.filter(t => (GS.c === 'all' || t[1] === GS.c) && (!q || sinAc(t[2] + ' ' + t[3].replace(/<[^>]+>/g, '')).includes(q)));
    const hl = s => { if (!q) return s; const i = sinAc(s).indexOf(q); return i < 0 ? s : s.slice(0, i) + '<mark>' + s.slice(i, i + q.length) + '</mark>' + s.slice(i + q.length); };
    $('#gl-n').textContent = `${L.length} de ${GL.length} términos`;
    $('#gl-grid').innerHTML = L.length ? L.map(t => { const c = GC[t[1]], ex = EXF[t[5]] ? EXF[t[5]]() : t[5];
      return `<div class="col-md-6 col-xl-4"><article class="gl-card" id="gl-${t[0]}" style="--c:${c[1]}"><div class="gl-top"><div class="min-w-0"><span class="gl-cat">${c[0]}</span><h3>${hl(t[2])}</h3></div><div class="gl-img">${mini(t[6])}</div></div>`
        + `<div class="gl-def">${t[3]}</div>${t[4] ? `<div class="gl-f">${fd(t[4])}</div>` : ''}${ex ? `<div class="gl-ex"><b>Ejemplo:</b> ${ex}</div>` : ''}`
        + `${t[7] ? `<a class="gl-ln" href="${t[7][0]}">${t[7][1]} <i class="bi bi-arrow-right-short"></i></a>` : ''}</article></div>`; }).join('')
      : '<div class="col-12"><div class="tbox text-muted">Ningún término coincide con la búsqueda.</div></div>';
  }
  INP.glQ = el => { GS.q = el.value; glR(); };
  ACT.glC = el => { GS.c = el.dataset.v; glR(); };
  RENDERS.push(glR);

  MOTOR.manual = () => [
    { k: 'ramas', t: 'Estadística descriptiva e inferencial', c: '#1c7ed6', def: 'La <b>estadística descriptiva</b> recolecta, ordena, condensa, analiza y presenta un conjunto de datos; la <b>estadística inferencial</b> usa una muestra y la probabilidad para obtener conclusiones de toda la población.', thm: ['Una conclusión descriptiva es exacta, pero solo habla de los datos observados.', 'Una conclusión inferencial habla de la población y siempre lleva un margen de error y una probabilidad (confianza o significancia).', 'En el programa, Estadística I es principalmente descriptiva (con la probabilidad como base) y Estadística II es principalmente inferencial.'], f: ['\\bar{x} = \\frac{\\sum x}{n} \\qquad \\bar{x} \\pm t\\,\\frac{s}{\\sqrt{n}}'], use: 'Pregúntate: ¿la conclusión habla solo de los datos que tengo (descriptiva) o de un grupo más grande del que salieron (inferencial)?', ex: () => 'Descriptiva: «los 20 encuestados duermen en promedio 6.5 h». Inferencial: «los alumnos del plantel duermen entre 5.9 h y 7.1 h, con 95 % de confianza».' },
    { k: 'pob', t: 'Población, muestra y variable', c: '#1c7ed6', def: 'La <b>población</b> es el conjunto de todos los elementos de interés; la <b>muestra</b>, la parte que se observa. La <b>variable</b> es la característica observada en cada elemento.', thm: ['Un <b>censo</b> observa a toda la población; casi siempre se trabaja con muestras por costo y tiempo.'], f: ['N = \\text{tamaño de la población} \\qquad n = \\text{tamaño de la muestra}'], use: 'Antes de recolectar datos, define con precisión la población, la variable y cómo se elegirá la muestra.', ex: () => 'Población: 3 200 alumnos; muestra: 120; variable: horas de sueño.' },
    { k: 'var', t: 'Variabilidad', c: '#e8590c', def: 'Es el cambio de los valores de una variable de un elemento a otro. Una característica es homogénea si casi no varía y heterogénea si varía mucho.', thm: ['Sin variabilidad no se necesita la estadística: basta observar un elemento.'], f: ['CV = \\frac{s}{\\bar{x}} \\cdot 100\\,\\%'], use: 'El coeficiente de variación permite comparar la variabilidad de características con unidades o medias distintas.', ex: () => 'Monedas de $1: CV ≈ 0.5 % (homogénea); masa de alumnos: CV ≈ 18 % (heterogénea).' },
    { k: 'ciclo', t: 'Investigación estadística', c: '#7048e8', def: 'Proceso cíclico: Problema → Plan → Datos → Análisis → Conclusión (PPDAC).', thm: ['Los datos se obtienen por <b>levantamiento</b> (observar, preguntar) o por <b>experimentación</b> (intervenir y medir el efecto).'], f: [], use: 'Úsalo para planear proyectos: cada etapa responde a la pregunta inicial.', ex: () => '¿Influye dormir poco en las calificaciones? → muestra, encuesta, gráfica de dispersión, conclusión.' },
    { k: 'mas', t: 'Muestreo aleatorio simple', c: '#2f9e44', def: 'Procedimiento en el que <b>cada muestra posible de tamaño n</b> tiene la misma probabilidad de ser elegida (en particular, cada elemento tiene la misma probabilidad de entrar).', thm: ['Una muestra a conveniencia puede estar <b>sesgada</b>: su error no se reduce al aumentar n.', 'En una muestra aleatoria el error se debe al azar y disminuye al aumentar n.'], f: ['\\hat{p} = \\frac{x}{n}', 'p = \\frac{X}{N}'], use: 'Numera la lista de la población y elige con una tómbola, una tabla de números aleatorios o =ALEATORIO.ENTRE(1;N) en una hoja de cálculo.', ex: () => 'Lista de 400 alumnos; se generan 40 números distintos entre 1 y 400.' }
  ];
})();
