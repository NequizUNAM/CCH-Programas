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
    $('#ma-kpi').innerHTML = kpi('Parámetro p', P.toFixed(2), '#2f9e44') + (n ? kpi('Estadístico p̂', ph.toFixed(3), '#e03131', 1) + kpi('Error p̂ − p', nf((ph - P).toFixed(3)), Math.abs(ph - P) > .1 ? '#e03131' : '#7048e8', 2) : '');
    $('#ma-info').innerHTML = !n ? 'En la población, <b>140 de 400</b> alumnos usan metro: p = 0.35. Toma una muestra y compara.'
      : S4.modo === 'azar' ? '<span class="okb"><i class="bi bi-check-circle-fill"></i> Muestra aleatoria simple:</span> cada alumno tuvo la misma probabilidad de ser elegido (como sacar papelitos de una tómbola). Su p̂ se acerca a p y el error se debe solo al azar.'
      : '<span class="nob"><i class="bi bi-x-circle-fill"></i> Muestra a conveniencia:</span> se eligió a los primeros que entraron por la puerta. Ahí se concentran los que llegan juntos en metro, así que p̂ queda <b>sesgada</b> hacia arriba. Repetirla no corrige el sesgo.';
    $('#ma-pasos').innerHTML = n ? stk(1, 'd', 'Datos de la muestra', `n = ${n}; usan metro x = ${x}.`) + stk(2, 'f', 'Proporción muestral', fd('\\hat{p} = \\frac{x}{n}')) + stk(3, 'c', 'Sustituir', fd(`\\hat{p} = \\frac{${x}}{${n}} = ${ph.toFixed(3)}`)) + stk(4, 'v', 'Comparar con la población', `p = 140/400 = 0.35; diferencia ${nf((ph - P).toFixed(3))}.`) : '';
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
    $('#az-kpi').innerHTML = kpi('Muestras', m, '#334155') + (m ? kpi('Promedio de p̂', mu.toFixed(3), '#e03131', 1) + kpi('Mín – máx', `${Math.min(...S5.ps).toFixed(2)} – ${Math.max(...S5.ps).toFixed(2)}`, '#7048e8', 2) + kpi('Desv. de p̂', sd.toFixed(3), '#e8590c', 3) : '');
    $('#az-info').innerHTML = m < 2 ? 'Cada punto es la proporción p̂ de <b>una</b> muestra aleatoria de tamaño n. Agrega muestras.' : `Con n = ${S5.n}, las proporciones van de ${Math.min(...S5.ps).toFixed(2)} a ${Math.max(...S5.ps).toFixed(2)}: <b>el azar produce variabilidad</b>, pero se agrupan alrededor de p = 0.35 (su promedio es ${mu.toFixed(3)}). Cambia n y compara qué tan dispersas quedan.`;
  }
  const otra = k => { for (let i = 0; i < k; i++) { const s = muestra(S5.n, Math.random); S5.ps.push(s.filter(j => POB[j]).length / S5.n); } s5R(); };
  ACT.az1 = () => otra(1); ACT.az50 = () => otra(50); ACT.az0 = () => { S5.ps = []; s5R(); };
  INP.azN = el => { S5.n = +el.value; S5.ps = []; s5R(); };
  RENDERS.push(s5R);

  /* ===================== Manual ===================== */
  MOTOR.manual = () => [
    { k: 'pob', t: 'Población, muestra y variable', c: '#1c7ed6', def: 'La <b>población</b> es el conjunto de todos los elementos de interés; la <b>muestra</b>, la parte que se observa. La <b>variable</b> es la característica observada en cada elemento.', thm: ['Un <b>censo</b> observa a toda la población; casi siempre se trabaja con muestras por costo y tiempo.'], f: ['N = \\text{tamaño de la población} \\qquad n = \\text{tamaño de la muestra}'], use: 'Antes de recolectar datos, define con precisión la población, la variable y cómo se elegirá la muestra.', ex: () => 'Población: 3 200 alumnos; muestra: 120; variable: horas de sueño.' },
    { k: 'var', t: 'Variabilidad', c: '#e8590c', def: 'Es el cambio de los valores de una variable de un elemento a otro. Una característica es homogénea si casi no varía y heterogénea si varía mucho.', thm: ['Sin variabilidad no se necesita la estadística: basta observar un elemento.'], f: ['CV = \\frac{s}{\\bar{x}} \\cdot 100\\,\\%'], use: 'El coeficiente de variación permite comparar la variabilidad de características con unidades o medias distintas.', ex: () => 'Monedas de $1: CV ≈ 0.5 % (homogénea); masa de alumnos: CV ≈ 18 % (heterogénea).' },
    { k: 'ciclo', t: 'Investigación estadística', c: '#7048e8', def: 'Proceso cíclico: Problema → Plan → Datos → Análisis → Conclusión (PPDAC).', thm: ['Los datos se obtienen por <b>levantamiento</b> (observar, preguntar) o por <b>experimentación</b> (intervenir y medir el efecto).'], f: [], use: 'Úsalo para planear proyectos: cada etapa responde a la pregunta inicial.', ex: () => '¿Influye dormir poco en las calificaciones? → muestra, encuesta, gráfica de dispersión, conclusión.' },
    { k: 'mas', t: 'Muestreo aleatorio simple', c: '#2f9e44', def: 'Procedimiento en el que <b>cada muestra posible de tamaño n</b> tiene la misma probabilidad de ser elegida (en particular, cada elemento tiene la misma probabilidad de entrar).', thm: ['Una muestra a conveniencia puede estar <b>sesgada</b>: su error no se reduce al aumentar n.', 'En una muestra aleatoria el error se debe al azar y disminuye al aumentar n.'], f: ['\\hat{p} = \\frac{x}{n}', 'p = \\frac{X}{N}'], use: 'Numera la lista de la población y elige con una tómbola, una tabla de números aleatorios o =ALEATORIO.ENTRE(1;N) en una hoja de cálculo.', ex: () => 'Lista de 400 alumnos; se generan 40 números distintos entre 1 y 400.' }
  ];
})();
