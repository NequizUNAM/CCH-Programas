/* EST1-U2-T01 · Correlación entre dos variables estadísticas. Usa js/labs/est/motor-est.js.
   Datos reales: faithful y mtcars (paquete datasets de R) y Titanic (Dawson, 1995). */
const EST_BIV = {"faithful":[[3.6,79],[1.8,54],[3.333,74],[2.283,62],[4.533,85],[2.883,55],[4.7,88],[3.6,85],[1.95,51],[4.35,85],[1.833,54],[3.917,84],[4.2,78],[1.75,47],[4.7,83],[2.167,52],[1.75,62],[4.8,84],[1.6,52],[4.25,79],[1.8,51],[1.75,47],[3.45,78],[3.067,69],[4.533,74],[3.6,83],[1.967,55],[4.083,76],[3.85,78],[4.433,79],[4.3,73],[4.467,77],[3.367,66],[4.033,80],[3.833,74],[2.017,52],[1.867,48],[4.833,80],[1.833,59],[4.783,90],[4.35,80],[1.883,58],[4.567,84],[1.75,58],[4.533,73],[3.317,83],[3.833,64],[2.1,53],[4.633,82],[2.0,59],[4.8,75],[4.716,90],[1.833,54],[4.833,80],[1.733,54],[4.883,83],[3.717,71],[1.667,64],[4.567,77],[4.317,81],[2.233,59],[4.5,84],[1.75,48],[4.8,82],[1.817,60],[4.4,92],[4.167,78],[4.7,78],[2.067,65],[4.7,73],[4.033,82],[1.967,56],[4.5,79],[4.0,71],[1.983,62],[5.067,76],[2.017,60],[4.567,78],[3.883,76],[3.6,83],[4.133,75],[4.333,82],[4.1,70],[2.633,65],[4.067,73],[4.933,88],[3.95,76],[4.517,80],[2.167,48],[4.0,86],[2.2,60],[4.333,90],[1.867,50],[4.817,78],[1.833,63],[4.3,72],[4.667,84],[3.75,75],[1.867,51],[4.9,82],[2.483,62],[4.367,88],[2.1,49],[4.5,83],[4.05,81],[1.867,47],[4.7,84],[1.783,52],[4.85,86],[3.683,81],[4.733,75],[2.3,59],[4.9,89],[4.417,79],[1.7,59],[4.633,81],[2.317,50],[4.6,85],[1.817,59],[4.417,87],[2.617,53],[4.067,69],[4.25,77],[1.967,56],[4.6,88],[3.767,81],[1.917,45],[4.5,82],[2.267,55],[4.65,90],[1.867,45],[4.167,83],[2.8,56],[4.333,89],[1.833,46],[4.383,82],[1.883,51],[4.933,86],[2.033,53],[3.733,79],[4.233,81],[2.233,60],[4.533,82],[4.817,77],[4.333,76],[1.983,59],[4.633,80],[2.017,49],[5.1,96],[1.8,53],[5.033,77],[4.0,77],[2.4,65],[4.6,81],[3.567,71],[4.0,70],[4.5,81],[4.083,93],[1.8,53],[3.967,89],[2.2,45],[4.15,86],[2.0,58],[3.833,78],[3.5,66],[4.583,76],[2.367,63],[5.0,88],[1.933,52],[4.617,93],[1.917,49],[2.083,57],[4.583,77],[3.333,68],[4.167,81],[4.333,81],[4.5,73],[2.417,50],[4.0,85],[4.167,74],[1.883,55],[4.583,77],[4.25,83],[3.767,83],[2.033,51],[4.433,78],[4.083,84],[1.833,46],[4.417,83],[2.183,55],[4.8,81],[1.833,57],[4.8,76],[4.1,84],[3.966,77],[4.233,81],[3.5,87],[4.366,77],[2.25,51],[4.667,78],[2.1,60],[4.35,82],[4.133,91],[1.867,53],[4.6,78],[1.783,46],[4.367,77],[3.85,84],[1.933,49],[4.5,83],[2.383,71],[4.7,80],[1.867,49],[3.833,75],[3.417,64],[4.233,76],[2.4,53],[4.8,94],[2.0,55],[4.15,76],[1.867,50],[4.267,82],[1.75,54],[4.483,75],[4.0,78],[4.117,79],[4.083,78],[4.267,78],[3.917,70],[4.55,79],[4.083,70],[2.417,54],[4.183,86],[2.217,50],[4.45,90],[1.883,54],[1.85,54],[4.283,77],[3.95,79],[2.333,64],[4.15,75],[2.35,47],[4.933,86],[2.9,63],[4.583,85],[3.833,82],[2.083,57],[4.367,82],[2.133,67],[4.35,74],[2.2,54],[4.45,83],[3.567,73],[4.5,73],[4.15,88],[3.817,80],[3.917,71],[4.45,83],[2.0,56],[4.283,79],[4.767,78],[4.533,84],[1.85,58],[4.25,83],[1.983,43],[2.25,60],[4.75,75],[4.117,81],[2.15,46],[4.417,90],[1.817,46],[4.467,74]],"mtcars":[["Mazda RX4",2.62,21.0,1,6,110],["Mazda RX4 Wag",2.875,21.0,1,6,110],["Datsun 710",2.32,22.8,1,4,93],["Hornet 4 Drive",3.215,21.4,0,6,110],["Hornet Sportabout",3.44,18.7,0,8,175],["Valiant",3.46,18.1,0,6,105],["Duster 360",3.57,14.3,0,8,245],["Merc 240D",3.19,24.4,0,4,62],["Merc 230",3.15,22.8,0,4,95],["Merc 280",3.44,19.2,0,6,123],["Merc 280C",3.44,17.8,0,6,123],["Merc 450SE",4.07,16.4,0,8,180],["Merc 450SL",3.73,17.3,0,8,180],["Merc 450SLC",3.78,15.2,0,8,180],["Cadillac Fleetwood",5.25,10.4,0,8,205],["Lincoln Continental",5.424,10.4,0,8,215],["Chrysler Imperial",5.345,14.7,0,8,230],["Fiat 128",2.2,32.4,1,4,66],["Honda Civic",1.615,30.4,1,4,52],["Toyota Corolla",1.835,33.9,1,4,65],["Toyota Corona",2.465,21.5,0,4,97],["Dodge Challenger",3.52,15.5,0,8,150],["AMC Javelin",3.435,15.2,0,8,150],["Camaro Z28",3.84,13.3,0,8,245],["Pontiac Firebird",3.845,19.2,0,8,175],["Fiat X1-9",1.935,27.3,1,4,66],["Porsche 914-2",2.14,26.0,1,4,91],["Lotus Europa",1.513,30.4,1,4,113],["Ford Pantera L",3.17,15.8,1,8,264],["Ferrari Dino",2.77,19.7,1,6,175],["Maserati Bora",3.57,15.0,1,8,335],["Volvo 142E",2.78,21.4,1,4,109]]};
(() => {
  MOTOR.clave = 'est1-21';
  const KM = 0.425144, TON = 0.453592;   /* 1 mpg = 0.425144 km/L · 1000 lb = 0.453592 t */

  /* ---- Datos originales de las fuentes (no se modifican) ---- */
  const ORIG = {
    gei: EST_BIV.faithful.map(r => [r[0], r[1]]),
    aut: EST_BIV.mtcars.map(r => [r[0], +(r[1] * TON).toFixed(3), +(r[2] * KM).toFixed(2), r[3]]),
    tit: { filas: ['1.ª clase', '2.ª clase', '3.ª clase', 'Tripulación'], cols: ['Sobrevivió', 'No sobrevivió'], n: [[203, 122], [118, 167], [178, 528], [212, 673]] }
  };
  const clon = o => JSON.parse(JSON.stringify(o));

  /* ---- Datos de trabajo: ejemplo editable guardado en localStorage (la primera vez se cargan los originales) ---- */
  const KEY = 'nequiz:ej:EST1-U2-T01-EJ01';
  let D = null; try { D = JSON.parse(localStorage.getItem(KEY)); } catch (e) { /* sin almacenamiento */ }
  D = Object.assign(clon(ORIG), D && typeof D === 'object' ? D : {});
  if (!Array.isArray(D.gei)) D.gei = clon(ORIG.gei);
  if (!Array.isArray(D.aut)) D.aut = clon(ORIG.aut);
  if (!D.tit || !Array.isArray(D.tit.filas) || !Array.isArray(D.tit.cols) || !Array.isArray(D.tit.n)) D.tit = clon(ORIG.tit);
  const S = { ds: 0, cv: 0, ok: true };
  const editado = k => JSON.stringify(D[k]) !== JSON.stringify(ORIG[k]);
  const guarda = () => {
    try { if (['gei', 'aut', 'tit'].some(editado)) localStorage.setItem(KEY, JSON.stringify(D)); else localStorage.removeItem(KEY); S.ok = true; }
    catch (e) { S.ok = false; }
  };
  const num = v => { const t = String(v ?? '').trim().replace(',', '.'); return t === '' || !isFinite(+t) ? NaN : +t; };
  const keep = v => { const n = num(v); return Number.isNaN(n) ? String(v) : n; };
  const mil = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  let gei, aut, autT, TIT;
  function deriva() {
    gei = D.gei.map(r => ({ x: num(r[0]), y: num(r[1]) })).filter(p => isFinite(p.x) && isFinite(p.y));
    const A = D.aut.map(r => ({ nom: String(r[0] ?? ''), x: num(r[1]), y: num(r[2]), am: +r[3] ? 1 : 0 }));
    aut = A.filter(p => isFinite(p.x) && isFinite(p.y)); autT = A.filter(p => isFinite(p.y));
    TIT = { filas: D.tit.filas.map(String), cols: D.tit.cols.map(String), n: D.tit.n.map(r => [0, 1].map(j => Math.max(0, Math.round(num(r[j])) || 0))) };
  }
  deriva();

  const DS = [
    { k: 'gei', t: 'Géiser Old Faithful', c: '#1c7ed6', vx: ['Duración de la erupción', 'min', 'cuantitativa continua'], vy: ['Espera hasta la siguiente', 'min', 'cuantitativa continua'],
      desc: '272 erupciones del géiser Old Faithful (Parque Nacional Yellowstone, EUA). En cada erupción se midió cuánto duró y cuánto tiempo pasó hasta la siguiente.' },
    { k: 'aut', t: 'Peso y rendimiento de autos', c: '#e8590c', vx: ['Peso del auto', 't', 'cuantitativa continua'], vy: ['Rendimiento', 'km/L', 'cuantitativa continua'],
      desc: '32 modelos de automóvil probados por la revista <i>Motor Trend</i> (1974). Se convirtieron libras a toneladas y millas por galón a km/L.' },
    { k: 'tra', t: 'Transmisión y rendimiento', c: '#2f9e44', vx: ['Transmisión', '', 'cualitativa nominal'], vy: ['Rendimiento', 'km/L', 'cuantitativa continua'],
      desc: 'Los mismos 32 autos, ahora según su tipo de transmisión (automática o manual). Comparte la tabla con «Peso y rendimiento».' },
    { k: 'tit', t: 'Clase y supervivencia (Titanic)', c: '#7048e8', vx: ['Clase en que viajaba', '', 'cualitativa ordinal'], vy: ['¿Sobrevivió?', '', 'cualitativa nominal'],
      desc: 'Las 2 201 personas a bordo del Titanic (1912), según su clase y si sobrevivieron al naufragio (Dawson, 1995).' }
  ];
  const tipoC = t => t.startsWith('cuanti') ? '#1c7ed6' : '#c2255c';
  /* columnas del editor: [campo, encabezado, tipo, papel]; «tra» edita las mismas filas que «aut» */
  const COLS = {
    gei: [[0, 'Duración (min)', 'num', 'x'], [1, 'Espera (min)', 'num', 'y']],
    aut: [[0, 'Modelo', 'txt', ''], [1, 'Peso (t)', 'num', 'x'], [2, 'Rendimiento (km/L)', 'num', 'y'], [3, 'Transmisión', 'am', '']],
    tra: [[0, 'Modelo', 'txt', ''], [3, 'Transmisión', 'am', 'x'], [2, 'Rendimiento (km/L)', 'num', 'y'], [1, 'Peso (t)', 'num', '']]
  };
  const fuente = k => k === 'tra' ? 'aut' : k;
  const PLH = {
    gei: 'Una pareja por renglón: duración y espera.\nSepara con tabulador (copiar de Excel), espacio o punto y coma.\n3.6\t79\n1.8\t54',
    aut: 'Un auto por renglón: modelo; peso (t); rendimiento (km/L); Manual o Automática.\nSepara con tabulador (copiar de Excel) o punto y coma.\nMazda RX4; 1.188; 8.93; Manual',
    tit: 'Un grupo por renglón: nombre y las dos frecuencias.\nSepara con tabulador (copiar de Excel) o punto y coma.\n1.ª clase; 203; 122'
  };

  /* ===================== 1. Datos bivariados (editables) ===================== */
  const malo = v => String(v ?? '').trim() !== '' && Number.isNaN(num(v));
  function cel(k, i, c) {
    const v = D[k][i][c[0]], at = `data-in="bvE" data-k="${k}" data-r="${i}" data-c="${c[0]}" data-t="${c[2]}"`;
    if (c[2] === 'am') return `<select class="ed-i" ${at} aria-label="Transmisión, fila ${i + 1}"><option value="0"${+v ? '' : ' selected'}>Automática</option><option value="1"${+v ? ' selected' : ''}>Manual</option></select>`;
    const cl = c[2] === 'txt' ? 'txt' : (c[3] ? 'ed-' + c[3] : '') + (malo(v) ? ' bad' : '');
    return `<input class="ed-i ${cl}" ${c[2] === 'num' ? 'inputmode="decimal"' : ''} value="${escH(String(v ?? ''))}" ${at} aria-label="${escH(c[1])}, fila ${i + 1}">`;
  }
  function bvEd() {
    const d = DS[S.ds], k = fuente(d.k), del = (i, n) => `<td><button type="button" class="ed-del" data-a="bvDel" data-r="${i}" aria-label="Quitar fila ${i + 1}" ${n < 2 ? 'disabled' : ''}>×</button></td>`;
    let h;
    if (k === 'tit') {
      const t = D.tit, ni = (v, at, lab, cl) => `<input class="ed-i ${cl}" value="${escH(String(v ?? ''))}" ${at} aria-label="${lab}">`;
      h = `<thead><tr><th class="hf">x: ${d.vx[0]}</th>${t.cols.map((c, j) => `<th style="background:#e8590c">${ni(c, `data-in="bvE" data-k="tit" data-c="h" data-j="${j}" data-t="txt"`, `Categoría ${j + 1} de y`, 'ed-h')}</th>`).join('')}<th>Total</th><th><span class="visually-hidden">Quitar</span></th></tr></thead><tbody>`
        + t.filas.map((f, i) => `<tr><td>${ni(f, `data-in="bvE" data-k="tit" data-r="${i}" data-c="f" data-t="txt"`, `Grupo ${i + 1}`, 'txt')}</td>${[0, 1].map(j => `<td>${ni(t.n[i][j], `data-in="bvE" data-k="tit" data-r="${i}" data-c="${j}" data-t="num" inputmode="numeric"`, `Frecuencia fila ${i + 1}, columna ${j + 1}`, 'ed-n' + (malo(t.n[i][j]) ? ' bad' : ''))}</td>`).join('')}<td class="ed-tot" id="tt-r${i}"></td>${del(i, t.filas.length)}</tr>`).join('')
        + `</tbody><tfoot><tr><td>Total</td><td id="tt-c0"></td><td id="tt-c1"></td><td id="tt-all"></td><td></td></tr></tfoot>`;
    } else {
      const C = COLS[d.k];
      h = `<thead><tr><th>#</th>${C.map(c => `<th class="${c[3] === 'x' ? 'hf' : ''}"${c[3] === 'y' ? ' style="background:#e8590c"' : ''}>${c[3] ? c[3] + ': ' : ''}${c[1]}</th>`).join('')}<th><span class="visually-hidden">Quitar</span></th></tr></thead><tbody>`
        + D[k].map((r, i) => `<tr><td class="text-muted small">${i + 1}</td>${C.map(c => `<td>${cel(k, i, c)}</td>`).join('')}${del(i, D[k].length)}</tr>`).join('') + '</tbody>';
    }
    $('#bv-tbl').innerHTML = h;
  }
  function bvSum() {
    const d = DS[S.ds], k = fuente(d.k), ed = editado(k);
    $('#bv-desc').innerHTML = `<b>${d.t}.</b> ${d.desc}` + (ed ? '<div class="ed-flag mt-2"><i class="bi bi-pencil-square me-1"></i>Editaste estos datos: ya no son los originales de la fuente. Usa «Restaurar originales» para volver a ellos.</div>' : '');
    let kp, nota;
    if (k === 'tit') {
      const fr = TIT.n.map(r => r[0] + r[1]), cs = [0, 1].map(j => TIT.n.reduce((s, r) => s + r[j], 0)), N = cs[0] + cs[1];
      fr.forEach((v, i) => { const e = $('#tt-r' + i); if (e) e.textContent = mil(v); });
      cs.forEach((v, j) => { const e = $('#tt-c' + j); if (e) e.textContent = mil(v); });
      const e = $('#tt-all'); if (e) e.textContent = mil(N);
      kp = kpi('Personas', mil(N), '#e03131') + kpi('Grupos', TIT.filas.length, '#7048e8', 1) + kpi(escH(TIT.cols[0]), N ? (cs[0] / N * 100).toFixed(1) + ' %' : '—', '#2f9e44', 2);
      nota = `Forma resumida: cada fila es un grupo con su número de personas (en total ${mil(N)} personas). Las celdas vacías o con texto cuentan como 0.`;
    } else {
      const tot = D[k].length;
      if (d.k === 'tra') {
        const m = autT.filter(a => a.am).length;
        kp = kpi('Autos válidos', autT.length, '#e03131') + kpi('Automáticos', autT.length - m, '#1c7ed6', 1) + kpi('Manuales', m, '#e8590c', 2);
        nota = `${tot} filas${tot - autT.length ? ` · ${tot - autT.length} sin rendimiento válido se omiten` : ''}.`;
      } else {
        const P = d.k === 'gei' ? gei : aut, n = P.length, mx = n ? mean(P.map(p => p.x)) : NaN, my = n ? mean(P.map(p => p.y)) : NaN, r = n > 1 ? pear(P.map(p => p.x), P.map(p => p.y)) : NaN;
        kp = kpi('Parejas válidas', n, '#e03131') + kpi('x̄', isFinite(mx) ? nf(+mx.toFixed(3)) : '—', '#1565C0', 1) + kpi('ȳ', isFinite(my) ? nf(+my.toFixed(3)) : '—', '#e8590c', 2) + kpi('r', isFinite(r) ? nf(r.toFixed(4)) : '—', '#7048e8', 3);
        nota = `${tot} filas${tot - n ? ` · ${tot - n} incompleta(s) o con texto no numérico se omiten` : ''}.`;
      }
    }
    $('#bv-kpi').innerHTML = kp;
    $('#bv-n').innerHTML = nota + ' Edita cualquier celda: los cálculos y la gráfica de la sección 2 se actualizan al instante.';
    $('#bv-save').innerHTML = !S.ok ? '<span class="text-danger"><i class="bi bi-exclamation-triangle me-1"></i>Este navegador no permite guardar: los cambios duran mientras la página esté abierta.</span>'
      : ['gei', 'aut', 'tit'].some(editado) ? '<span class="text-success"><i class="bi bi-check2-circle me-1"></i>Cambios guardados en este navegador.</span>' : '<span class="text-muted"><i class="bi bi-database me-1"></i>Datos originales de la fuente.</span>';
  }
  function s1R() {
    const d = DS[S.ds];
    $('#bv-tabs').innerHTML = DS.map((x, i) => `<button style="--c:${x.c}" class="${i === S.ds ? 'on' : ''}" data-a="bvT" data-v="${i}">${x.t}</button>`).join('');
    $('#bv-tipos').innerHTML = [d.vx, d.vy].map((v, i) => `<span class="pill" style="--c:${tipoC(v[2])}">${i ? 'y' : 'x'}: ${v[0]}${v[1] ? ' (' + v[1] + ')' : ''} · ${v[2]}</span>`).join('');
    $('#bv-txt').value = ''; $('#bv-txt').placeholder = PLH[fuente(d.k)]; $('#bv-pmsg').textContent = '';
    bvEd(); bvSum();
  }
  function cambio(reEd) { guarda(); deriva(); if (reEd) bvEd(); bvSum(); $('#cv-chart').classList.add('still'); s2R(); }
  ACT.bvT = el => { S.ds = +el.dataset.v; S.cv = S.ds; $('#cv-chart').classList.remove('still'); s1R(); s2R(); };
  INP.bvE = el => {
    const k = el.dataset.k, r = +el.dataset.r, c = el.dataset.c, t = el.dataset.t, v = t === 'am' ? +el.value : t === 'txt' ? el.value : keep(el.value);
    if (k === 'tit') { if (c === 'h') D.tit.cols[+el.dataset.j] = v; else if (c === 'f') D.tit.filas[r] = v; else D.tit.n[r][+c] = v; }
    else D[k][r][+c] = v;
    if (t === 'num') el.classList.toggle('bad', malo(el.value));
    cambio(false);
  };
  ACT.bvAdd = () => {
    const k = fuente(DS[S.ds].k);
    if (k === 'tit') { D.tit.filas.push('Grupo nuevo'); D.tit.n.push(['', '']); } else D[k].push(k === 'gei' ? ['', ''] : ['Auto nuevo', '', '', 0]);
    cambio(true);
    const w = $('#bv-wrap'); w.scrollTop = w.scrollHeight;
    const ins = $$('#bv-tbl tbody tr:last-child .ed-i'); const f = ins[k === 'tit' || k === 'gei' ? 0 : 1]; if (f) f.focus();
  };
  ACT.bvDel = el => {
    const k = fuente(DS[S.ds].k), r = +el.dataset.r;
    if (k === 'tit') { if (D.tit.filas.length < 2) return; D.tit.filas.splice(r, 1); D.tit.n.splice(r, 1); } else { if (D[k].length < 2) return; D[k].splice(r, 1); }
    cambio(true);
  };
  ACT.bvRes = () => {
    const k = fuente(DS[S.ds].k);
    if (!editado(k) || !confirm('¿Restaurar los datos originales de este conjunto? Se perderán tus cambios.')) return;
    D[k] = clon(ORIG[k]); cambio(true);
  };
  ACT.bvPegT = () => { const p = $('#bv-peg'); p.hidden = !p.hidden; if (!p.hidden) $('#bv-txt').focus(); };
  ACT.bvPeg = () => {
    const k = fuente(DS[S.ds].k), out = [];
    $('#bv-txt').value.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach(l => {
      let p = /[\t;]/.test(l) ? l.split(/[\t;]/).map(s => s.trim()) : null;
      if (k === 'gei') { p = p || (/\s/.test(l) ? l.split(/\s+/) : l.split(',')); if (p.length >= 2 && isFinite(num(p[0])) && isFinite(num(p[1]))) out.push([num(p[0]), num(p[1])]); }
      else if (k === 'aut') { p = p || l.split(','); if (p.length >= 3 && isFinite(num(p[1])) && isFinite(num(p[2]))) out.push([p[0], num(p[1]), num(p[2]), /^\s*(m|1)/i.test(p[3] || '') ? 1 : 0]); }
      else { if (!p) { const t = l.split(/\s+/); p = t.length >= 3 ? [t.slice(0, -2).join(' '), t[t.length - 2], t[t.length - 1]] : t; }
        if (p.length >= 3 && isFinite(num(p[1])) && isFinite(num(p[2]))) out.push([p[0], Math.max(0, Math.round(num(p[1]))), Math.max(0, Math.round(num(p[2])))]); }
    });
    const min = k === 'tit' ? 1 : 2;
    if (out.length < min) { $('#bv-pmsg').innerHTML = `<span class="text-danger">No reconocí suficientes renglones válidos (mínimo ${min}). Revisa el formato del ejemplo.</span>`; return; }
    if (k === 'tit') D.tit = { filas: out.map(r => r[0]), cols: D.tit.cols, n: out.map(r => [r[1], r[2]]) }; else D[k] = out;
    cambio(true); $('#bv-txt').value = ''; $('#bv-peg').hidden = true;
    $('#bv-pmsg').textContent = ''; $('#bv-save').innerHTML += ` <span class="text-success">Se cargaron ${out.length} renglones.</span>`;
  };
  RENDERS.push(s1R);

  /* ===================== 2. Covariación según el tipo ===================== */
  function mean(a) { return a.reduce((s, v) => s + v, 0) / a.length; }
  function pear(xs, ys) { const mx = mean(xs), my = mean(ys); let a = 0, b = 0, c = 0; xs.forEach((x, i) => { a += (x - mx) * (ys[i] - my); b += (x - mx) ** 2; c += (ys[i] - my) ** 2; }); return a / Math.sqrt(b * c); }
  function disp(pts, d, col) {
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y), mx = mean(xs), my = mean(ys);
    let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    if (x1 === x0) { x0 -= 1; x1 += 1; } if (y1 === y0) { y0 -= 1; y1 += 1; }
    const px = (x1 - x0) * .06, py = (y1 - y0) * .08;
    const c = CH({ x0: x0 - px, x1: x1 + px, y1: 1, H: 300, l: 50 }), sy = y => c.sy((y - (y0 - py)) / (y1 - y0 + 2 * py));
    let s = c.axis(tickSet(x0 - px, x1 + px, niceStep(x1 - x0, 8)), v => +v.toFixed(2));
    tickSet(y0 - py, y1 + py, niceStep(y1 - y0, 6)).forEach(v => { s += `<line class="grd" x1="${c.l}" x2="${c.W - c.r}" y1="${sy(v)}" y2="${sy(v)}"/><text class="axy" x="${c.l - 6}" y="${sy(v) + 4}">${+v.toFixed(2)}</text>`; });
    s += `<rect x="${c.sx(mx)}" y="${c.t}" width="${c.W - c.r - c.sx(mx)}" height="${sy(my) - c.t}" fill="#2f9e44" opacity=".06"/><rect x="${c.l}" y="${sy(my)}" width="${c.sx(mx) - c.l}" height="${c.sy(0) - sy(my)}" fill="#2f9e44" opacity=".06"/>`;
    s += `<line x1="${c.sx(mx)}" x2="${c.sx(mx)}" y1="${c.t}" y2="${c.sy(0)}" stroke="#e03131" stroke-dasharray="5 4"/><line x1="${c.l}" x2="${c.W - c.r}" y1="${sy(my)}" y2="${sy(my)}" stroke="#e03131" stroke-dasharray="5 4"/>`;
    s += pts.map((p, i) => `<circle class="est-drop" style="--d:${(i * 2 / pts.length).toFixed(3)}s" cx="${c.sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="${pts.length > 100 ? 3.4 : 5}" fill="${col}" opacity=".75"><title>(${p.x}, ${p.y})${p.nom ? ' ' + escH(p.nom) : ''}</title></circle>`).join('');
    s += c.txt(c.W - c.r, c.H - 4, `${d.vx[0]} (${d.vx[1]})`, 'cap s', 'end') + c.txt(c.l + 4, c.t + 10, `${d.vy[0]} (${d.vy[1]})`, 'cap s', 'start') + c.txt(c.sx(mx) + 4, c.t + 24, 'x̄', 'cap', 'start').replace('class="cap"', 'class="cap" fill="#e03131"');
    const q13 = pts.filter(p => (p.x - mx) * (p.y - my) > 0).length, q24 = pts.filter(p => (p.x - mx) * (p.y - my) < 0).length;
    return { svg: c.svg(s), mx, my, r: pear(xs, ys), q13, q24 };
  }
  const vacio = m => { $('#cv-chart').innerHTML = `<div class="tbox text-center text-muted py-5"><i class="bi bi-exclamation-circle me-1"></i>${m}</div>`; $('#cv-kpi').innerHTML = ''; $('#cv-info').innerHTML = 'Corrige los datos en la sección 1.'; };
  function s2R() {
    const d = DS[S.cv], ed = editado(fuente(d.k));
    $('#cv-tabs').innerHTML = DS.map((x, i) => `<button style="--c:${x.c}" class="${i === S.cv ? 'on' : ''}" data-a="cvT" data-v="${i}">${x.t}</button>`).join('');
    if (d.k === 'gei' || d.k === 'aut') {
      const P = d.k === 'gei' ? gei : aut;
      if (P.length < 2) return vacio('Se necesitan al menos 2 parejas (x, y) válidas para dibujar el diagrama de dispersión.');
      const g = disp(P, d, d.c); $('#cv-chart').innerHTML = g.svg;
      $('#cv-kpi').innerHTML = kpi('Cuadrantes I y III', g.q13, '#2f9e44') + kpi('Cuadrantes II y IV', g.q24, '#e03131', 1) + kpi('r (Pearson)', isFinite(g.r) ? nf(g.r.toFixed(4)) : '—', '#7048e8', 2);
      let t;
      if (!isFinite(g.r)) t = 'Una de las dos variables tiene el mismo valor en todas las parejas: no cambia, así que no puede covariar con la otra.';
      else if (Math.abs(g.r) < .1) t = `Los puntos se reparten parejo entre los cuadrantes (${g.q13} en I y III, ${g.q24} en II y IV): <b>no se ve una relación lineal</b> clara.`;
      else if (g.r > 0) t = `La mayoría de los puntos está en los cuadrantes I y III (sombreados): cuando una variable está arriba de su media, la otra también tiende a estarlo. Relación <b>positiva</b>${d.k === 'gei' && !ed ? ': erupciones más largas van seguidas de esperas más largas. Se ven dos grupos (erupciones cortas y largas).' : '.'}`;
      else t = `La mayoría de los puntos está en los cuadrantes II y IV: cuando «${d.vx[0].toLowerCase()}» está arriba de su media, «${d.vy[0].toLowerCase()}» tiende a estar abajo de la suya. Relación <b>negativa</b>${d.k === 'aut' && !ed ? ': los autos más pesados recorren menos kilómetros por litro.' : '.'}`;
      $('#cv-info').innerHTML = `<b>Diagrama de dispersión</b> (dos cuantitativas). Las líneas rojas pasan por las medias. ${t} <span class="text-muted">El coeficiente r se estudia en la temática 2.3.</span>`;
    } else if (d.k === 'tra') {
      if (!autT.length) return vacio('No hay autos con un rendimiento válido.');
      const G = [['Automática', 0, '#1c7ed6'], ['Manual', 1, '#e8590c']], ys = autT.map(a => a.y), y0 = Math.min(...ys) - .5, y1 = Math.max(...ys) + .5;
      const c = CH({ x0: y0, x1: y1, y1: 1, H: 250, l: 90 }); let s = c.axis(tickSet(y0, y1, niceStep(y1 - y0, 10)), v => +v.toFixed(2)), med = [];
      G.forEach((g, gi) => { const v = autT.filter(a => a.am === g[1]).map(a => a.y), m = v.length ? mean(v) : NaN, yy = c.t + 45 + gi * 85; med.push([g[0], m, v.length]);
        s += `<text x="${c.l - 8}" y="${yy + 4}" text-anchor="end" font-size="12" font-weight="800" fill="${g[2]}">${g[0]}</text><line x1="${c.l}" x2="${c.W - c.r}" y1="${yy}" y2="${yy}" stroke="#e2e8f0"/>`;
        const cnt = {}; v.sort((a, b) => a - b).forEach((x, i) => { const b = Math.round(x * 2); cnt[b] = (cnt[b] || 0) + 1; s += `<circle class="est-drop" style="--d:${(i * .05 + gi * .4).toFixed(2)}s" cx="${c.sx(x)}" cy="${yy - (cnt[b] - 1) * 10}" r="5" fill="${g[2]}" opacity=".8"/>`; });
        if (v.length) s += `<path d="M${c.sx(m)} ${yy + 10} l-6 10 h12z" fill="#e03131"/><text x="${c.sx(m)}" y="${yy + 34}" text-anchor="middle" font-size="11" font-weight="800" fill="#e03131">x̄ = ${m.toFixed(2)}</text>`; });
      $('#cv-chart').innerHTML = c.svg(s + c.txt(c.W - c.r, c.H - 4, 'Rendimiento (km/L)', 'cap s', 'end'));
      $('#cv-kpi').innerHTML = med.map((m, i) => kpi(`x̄ ${m[0]} (n=${m[2]})`, m[2] ? m[1].toFixed(2) + ' km/L' : '—', i ? '#e8590c' : '#1c7ed6', i)).join('');
      let t;
      if (!med[0][2] || !med[1][2]) t = 'Falta al menos un auto en cada grupo para poder comparar.';
      else { const df = med[1][1] - med[0][1];
        t = `Los autos manuales de estos datos rinden en promedio ${Math.abs(df).toFixed(2)} km/L ${df >= 0 ? 'más' : 'menos'} que los automáticos: ${Math.abs(df) >= 1 ? 'el rendimiento <b>cambia según el grupo</b>, así que las variables están relacionadas.' : 'la diferencia es pequeña, así que la relación es <b>débil o nula</b>.'}`
          + (ed ? '' : ' <span class="text-muted">Ojo: en esta muestra los autos manuales también son más ligeros (peso medio 1.09 t contra 1.71 t): el peso es una tercera variable que influye.</span>'); }
      $('#cv-info').innerHTML = `<b>Gráficas de puntos por grupo</b> (cualitativa y cuantitativa). ${t}`;
    } else {
      const T = TIT, k = T.filas.length, fr = T.n.map(r => r[0] + r[1]), N = fr.reduce((a, b) => a + b, 0), s0 = T.n.reduce((a, r) => a + r[0], 0);
      if (!N) return vacio('Todas las frecuencias son 0.');
      const c = CH({ x0: 0, x1: k, y1: 1, H: 260, l: 44 }); let s = c.yax([0, .25, .5, .75, 1], v => (v * 100) + ' %');
      const ps = fr.map((t, i) => t ? T.n[i][0] / t : NaN);
      T.filas.forEach((f, i) => { const x = c.sx(i + .18), w = c.sx(i + .82) - x, p = ps[i];
        if (!isFinite(p)) { s += `<text x="${x + w / 2}" y="${c.sy(.5)}" text-anchor="middle" font-size="11" fill="#64748b">sin datos</text>`; }
        else s += `<rect class="est-grow" style="--d:${i * .12}s" x="${x}" y="${c.sy(1)}" width="${w}" height="${c.sy(0) - c.sy(1)}" fill="#ffc9c9"/><rect class="est-grow" style="--d:${i * .12}s" x="${x}" y="${c.sy(p)}" width="${w}" height="${c.sy(0) - c.sy(p)}" fill="#2f9e44"/>`
          + `<text x="${x + w / 2}" y="${p > .12 ? c.sy(p) + 16 : c.sy(p) - 6}" text-anchor="middle" font-size="12" font-weight="800" fill="${p > .12 ? '#fff' : '#2f9e44'}">${(p * 100).toFixed(1)} %</text>`;
        s += `<text x="${x + w / 2}" y="${c.sy(0) + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${escH(f)}</text>`; });
      $('#cv-chart').innerHTML = c.svg(s);
      $('#cv-kpi').innerHTML = kpi(`${escH(T.cols[0])} (total)`, `${mil(s0)} de ${mil(N)}`, '#2f9e44') + kpi('Porcentaje general', (s0 / N * 100).toFixed(1) + ' %', '#e03131', 1);
      const v = ps.map((p, i) => [p, T.filas[i]]).filter(q => isFinite(q[0])), hi = v.reduce((a, b) => b[0] > a[0] ? b : a), lo = v.reduce((a, b) => b[0] < a[0] ? b : a), dif = (hi[0] - lo[0]) * 100;
      $('#cv-info').innerHTML = `<b>Barras con subdivisiones</b> (dos cualitativas). La parte verde es el porcentaje de «${escH(T.cols[0])}» en cada grupo: ${(hi[0] * 100).toFixed(1)} % en ${escH(hi[1])} contra ${(lo[0] * 100).toFixed(1)} % en ${escH(lo[1])}. `
        + (v.length < 2 ? 'Se necesitan al menos dos grupos con datos para comparar.' : dif >= 10 ? `Como los porcentajes <b>cambian mucho de un grupo a otro</b> (${dif.toFixed(1)} puntos), las variables están relacionadas.` : `Los porcentajes son parecidos (${dif.toFixed(1)} puntos de diferencia): <b>poca o ninguna relación</b>.`) + ' Se estudia a fondo en la temática 2.2.';
    }
  }
  ACT.cvT = el => { S.cv = +el.dataset.v; $('#cv-chart').classList.remove('still'); s2R(); };
  RENDERS.push(s2R);

  /* ===================== 3. Construir nubes ===================== */
  const NU = { r: 70, n: 50, curva: false, seed: 5 };
  function s3R() {
    $('#nu-rv').textContent = (NU.r / 100).toFixed(2); $('#nu-nv').textContent = NU.n; $('[data-in="nuR"]').value = NU.r; $('[data-in="nuN"]').value = NU.n;
    const rn = rng(NU.seed), rho = NU.r / 100, pts = Array.from({ length: NU.n }, () => { const x = gauss(rn), e = gauss(rn); return NU.curva ? { x, y: Math.sign(rho || 1) * (x * x - 1) * Math.abs(rho) * 1.2 + e * (1 - Math.abs(rho)) * .9 } : { x, y: rho * x + Math.sqrt(1 - rho * rho) * e }; });
    const c = CH({ x0: -3.2, x1: 3.2, y1: 1, H: 280, l: 20, b: 20 }), y0 = -3.4, y1 = 3.4, sy = y => c.sy((Math.max(y0, Math.min(y1, y)) - y0) / (y1 - y0));
    let s = `<rect x="${c.l}" y="${c.t}" width="${c.W - c.l - c.r}" height="${c.sy(0) - c.t}" fill="#f8fafc" stroke="#e2e8f0"/>`;
    s += pts.map((p, i) => `<circle class="est-drop" style="--d:${(i * 1.2 / NU.n).toFixed(3)}s" cx="${c.sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="5" fill="#7048e8" opacity=".7"/>`).join('');
    $('#nu-chart').innerHTML = c.svg(s);
    const r = pear(pts.map(p => p.x), pts.map(p => p.y)), a = Math.abs(r);
    const sentido = NU.curva ? 'curva' : r > .1 ? 'positiva' : r < -.1 ? 'negativa' : 'sin sentido claro', inten = a >= .7 ? 'fuerte' : a >= .3 ? 'moderada' : 'débil o nula';
    $('#nu-info').innerHTML = NU.curva ? `<b>Relación curva.</b> Hay una relación clara, pero no es lineal: r = ${r.toFixed(2)} ${a < .3 ? 'sale cercano a 0 aunque las variables sí están relacionadas. Por eso siempre hay que <b>ver la gráfica</b>.' : 'no describe bien la forma.'}`
      : `<b>Sentido:</b> ${sentido}. <b>Intensidad:</b> ${inten}. Con estos ${NU.n} puntos el coeficiente de Pearson es r = <b style="color:#e03131">${r.toFixed(2)}</b>. ${a >= .7 ? 'Los puntos se agrupan cerca de una recta.' : a >= .3 ? 'Se ve una tendencia, con bastante dispersión.' : 'Es una nube sin tendencia.'}`;
  }
  INP.nuR = el => { NU.r = +el.value; s3R(); }; INP.nuN = el => { NU.n = +el.value; s3R(); }; INP.nuC = el => { NU.curva = el.checked; s3R(); };
  ACT.nuNew = () => { NU.seed++; s3R(); };
  RENDERS.push(s3R);

  /* ===================== 4. ¿Hay relación? ===================== */
  const HQ = [['Estatura y talla de calzado de los alumnos', 'p', 'Las personas más altas suelen tener pies más grandes.'],
    ['Altitud de una ciudad y su temperatura media', 'n', 'En la atmósfera, la temperatura baja en promedio unos 6.5 °C por cada kilómetro de altura.'],
    ['Día del mes en que naciste y tu estatura', 's', 'No hay ningún mecanismo que las ligue.'],
    ['Horas de videojuego entre semana y horas de sueño', 'n', 'Es razonable esperar que más horas de juego dejen menos horas para dormir (habría que verificarlo con datos).'],
    ['Ventas de helado y accidentes en albercas, por mes', 'p', 'Covarían positivamente, pero <b>ninguna causa a la otra</b>: ambas aumentan en los meses de calor (variable de confusión).'],
    ['Número de calzado y calificación en Estadística', 's', 'No hay razón para esperar relación.']];
  const HR = {};
  function s4R() {
    const O = [['p', 'Positiva', '#2f9e44'], ['n', 'Negativa', '#e03131'], ['s', 'Sin relación', '#64748b']];
    $('#hr-quiz').innerHTML = HQ.map((q, i) => { const r = HR[i]; return `<div class="col-md-6 col-xl-4"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${['#1c7ed6', '#e8590c', '#7048e8'][i % 3]}"><div class="small fw-bold mb-2">${q[0]}</div><div class="d-flex flex-wrap gap-1">${O.map(o => `<button type="button" class="est-opt ${r === undefined ? '' : o[0] === q[1] ? 'ok' : r === o[0] ? 'mal' : ''}" style="--c:${o[2]}" data-a="hrA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb">${q[2]}</div>`}</div></div>`; }).join('');
    const t = Object.keys(HR).length, ok = Object.keys(HR).filter(i => HR[i] === HQ[i][1]).length;
    $('#hr-score').innerHTML = t ? `Aciertos: <span style="color:#e03131">${ok} de ${t}</span>` : '';
  }
  ACT.hrA = el => { HR[el.dataset.i] = el.dataset.v; s4R(); };
  RENDERS.push(s4R);

  MOTOR.manual = () => [
    { k: 'biv', t: 'Datos bivariados', c: '#1c7ed6', def: 'Parejas de valores (x, y) obtenidas al observar dos variables en cada elemento.', thm: ['Las dos observaciones de una pareja pertenecen al <b>mismo</b> elemento: no se pueden reordenar por separado.'], f: ['(x_1, y_1),\\ (x_2, y_2),\\ \\dots,\\ (x_n, y_n)'], use: 'Organízalos en una tabla con una fila por elemento y una columna por variable.', ex: () => 'Erupción 1 del Old Faithful: (3.6 min, 79 min).' },
    { k: 'cov', t: 'Covariación', c: '#2f9e44', def: 'Dos variables covarían si los valores de una tienden a cambiar de forma sistemática cuando cambian los de la otra.', thm: ['Dos cuantitativas → diagrama de dispersión.', 'Una cualitativa y una cuantitativa → gráficas de puntos o de caja por grupo; se comparan las medias.', 'Dos cualitativas → tabla de contingencia y barras con subdivisiones; se comparan porcentajes.', 'Covariación no implica causalidad.'], f: [], use: 'Elige la gráfica según el tipo de variables y describe sentido, forma e intensidad.', ex: () => 'Peso del auto y rendimiento: relación negativa y fuerte (r ≈ −0.87).' }
  ];
})();
