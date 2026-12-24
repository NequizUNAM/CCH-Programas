/* EST1-AX02 · Todo Estadística I: ¿cuántas horas duermen los alumnos del CCH? Usa js/labs/est/motor-est.js.
   Datos ficticios con fines didácticos. Todas las cifras se verificaron con PHP el 2026-12-22 (verificación 113). */
(() => {
  MOTOR.clave = 'est1-ax02';
  MOTOR.grupos = [['c', 'El estudio', '#e8590c', 'bi-moon-stars-fill'], ['u1', 'Unidad 1', '#2f9e44', 'bi-1-circle-fill'], ['u2', 'Unidad 2', '#1c7ed6', 'bi-2-circle-fill'], ['u3', 'Unidad 3', '#7048e8', 'bi-3-circle-fill'], ['t', 'Informe final', '#c2255c', 'bi-clipboard2-data-fill'], ['all', 'Todo', '#0f172a', 'bi-grid-fill']];
  MOTOR.formCats = [['c', 'Muestreo', '#e8590c'], ['u1', 'Unidad 1', '#2f9e44'], ['u2', 'Unidad 2', '#1c7ed6'], ['u3', 'Unidad 3', '#7048e8']];

  /* ===== Código de color por elemento (se usa igual en fórmulas, tablas y figuras) ===== */
  const K = { n: '#e8590c', x: '#1c7ed6', m: '#2f9e44', d: '#7048e8', f: '#c2255c', c: '#0c8599', r: '#e03131', g: '#94a3b8' };
  const tc = (c, t) => colF(t, K[c]);
  const hc = (c, t) => `<b style="color:${K[c]}">${t}</b>`;
  const g = v => String(+(+v).toFixed(4)), g2 = v => (+v).toFixed(2), g1 = v => (+v).toFixed(1);
  const pct = v => String(+(v * 100).toFixed(2)) + ' %';
  const nota = t => `<div class="small text-muted mt-1">${t}</div>`;
  const tabla = (head, rows, sum, cls = '') => `<div class="table-responsive"><table class="ntb ft ax-t ${cls}"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}${sum ? `<tr class="ax-sum">${sum.map(c => `<td>${c}</td>`).join('')}</tr>` : ''}</table></div>`;
  const sum = a => a.reduce((s, v) => s + v, 0);

  /* ===================== Datos del caso (ficticios) ===================== */
  /* 40 alumnos: horas que durmieron la noche anterior a un día de clases (ordenadas de menor a mayor) */
  const ORD = [4.5, 4.8, 5.0, 5.2, 5.4, 5.5, 5.6, 5.8, 5.9, 6.0, 6.0, 6.1, 6.2, 6.3, 6.4, 6.5, 6.5, 6.5, 6.6, 6.8,
    6.9, 7.0, 7.0, 7.0, 7.0, 7.2, 7.3, 7.4, 7.5, 7.6, 7.8, 8.0, 8.0, 8.1, 8.3, 8.5, 8.7, 9.0, 9.2, 9.5];
  const n = ORD.length;
  /* celular en la cama (S/N) y turno (M/V) de cada alumno; RAW es el orden en que se capturaron las encuestas */
  const SIN_CEL = [3, 9, 14, 18, 20], CON_CEL = [21, 23, 26, 28, 30, 33, 36, 38];
  const AL = ORD.map((h, i) => ({ h, cel: i < 21 ? (SIN_CEL.includes(i) ? 'N' : 'S') : (CON_CEL.includes(i) ? 'S' : 'N'), tur: (i * 7) % 40 < 18 ? 'V' : 'M' }));
  const RAW = Array.from({ length: n }, (_, j) => AL[(j * 13 + 5) % 40]);
  /* 10 alumnos de la muestra que también dieron su promedio de calificaciones */
  const RX = [4.8, 5.4, 5.9, 6.2, 6.5, 7.0, 7.3, 7.8, 8.3, 9.0], RY = [6.9, 7.4, 7.1, 7.8, 7.6, 8.3, 8.0, 8.8, 8.6, 9.2];

  /* ---- Medidas (se calculan aquí y coinciden con la verificación en PHP) ---- */
  const SX = sum(ORD), MED = SX / n, SS = sum(ORD.map(x => (x - MED) ** 2)), S2 = SS / (n - 1), SD = Math.sqrt(S2), SIG2 = SS / n;
  const DM = sum(ORD.map(x => Math.abs(x - MED))) / n, CV = SD / MED;
  const ME = (ORD[19] + ORD[20]) / 2;
  const CNT = {}; ORD.forEach(x => { CNT[x] = (CNT[x] || 0) + 1; }); const MOF = Math.max(...Object.values(CNT)), MO = +Object.keys(CNT).find(k => CNT[k] === MOF);
  const qp = p => { const pos = p * (n + 1), i = Math.floor(pos + 1e-9), f = pos - i; return { p, pos, i, f, a: ORD[i - 1], b: ORD[i], v: ORD[i - 1] + f * (ORD[i] - ORD[i - 1]) }; };
  const Q1 = qp(.25), Q2 = qp(.5), Q3 = qp(.75), P90 = qp(.9), IQR = Q3.v - Q1.v, CI = Q1.v - 1.5 * IQR, CS = Q3.v + 1.5 * IQR;
  const EN1S = ORD.filter(x => x >= MED - SD && x <= MED + SD).length;
  /* tabla agrupada: 6 clases (Sturges) de amplitud 0.9 desde 4.5 */
  const KST = 1 + 3.322 * Math.log10(n), AMP = 0.9, RANGO = ORD[n - 1] - ORD[0];
  const CL = [4.5, 5.4, 6.3, 7.2, 8.1, 9.0].map(L => { const U = +(L + .8).toFixed(1); return { L, U, a: +(L - .05).toFixed(2), b: +(U + .05).toFixed(2), m: +((L + U) / 2).toFixed(2), f: ORD.filter(x => x >= L - 1e-9 && x <= U + 1e-9).length }; });
  { let F = 0; CL.forEach(r => { F += r.f; r.F = F; r.fr = r.f / n; r.Fr = F / n; }); }
  const SFM = sum(CL.map(r => r.f * r.m)), MG = SFM / n, SSG = sum(CL.map(r => r.f * (r.m - MG) ** 2)), SG = Math.sqrt(SSG / (n - 1));
  const KM = CL.findIndex(r => r.f === Math.max(...CL.map(c => c.f))), D1 = CL[KM].f - CL[KM - 1].f, D2 = CL[KM].f - CL[KM + 1].f;
  const MOG = CL[KM].a + D1 / (D1 + D2) * AMP;
  const KME = CL.findIndex(r => r.F >= n / 2), MEG = CL[KME].a + (n / 2 - CL[KME - 1].F) / CL[KME].f * AMP;
  /* contingencia: A = usa celular en la cama, B = durmió 7 h o más */
  const T2 = { SB: 0, SN: 0, NB: 0, NN: 0 }; AL.forEach(a => { T2[(a.cel === 'S' ? 'S' : 'N') + (a.h >= 7 ? 'B' : 'N')]++; });
  const nA = T2.SB + T2.SN, nB = T2.SB + T2.NB, nAB = T2.SB, nAc = T2.NB + T2.NN;
  const nM = AL.filter(a => a.tur === 'M').length, nV = n - nM;
  /* regresión */
  const m2 = RX.length, sx2 = sum(RX), sy2 = sum(RY), mx = sx2 / m2, my = sy2 / m2;
  const Sxx = sum(RX.map(x => (x - mx) ** 2)), Syy = sum(RY.map(y => (y - my) ** 2)), Sxy = sum(RX.map((x, i) => (x - mx) * (RY[i] - my)));
  const Qxx = sum(RX.map(x => x * x)), Qyy = sum(RY.map(y => y * y)), Qxy = sum(RX.map((x, i) => x * RY[i]));
  const RR = Sxy / Math.sqrt(Sxx * Syy), BB = Sxy / Sxx, AA = my - BB * mx, YP = AA + BB * 6;

  /* ===================== Figuras ===================== */
  /* 40 datos ordenados como fichas; hl = { índice: color } resalta los que intervienen en el paso */
  function fichas(hl = {}, ley = []) {
    return `<div class="ax-chips">${ORD.map((v, i) => { const c = hl[i]; return `<span class="ax-chip${c ? ' on' : ''}"${c ? ` style="--c:${K[c] || c}"` : ''}><small>${i + 1}</small>${g1(v)}</span>`; }).join('')}</div>`
      + (ley.length ? `<div class="ax-ley">${ley.map(([c, t]) => `<span style="--c:${K[c] || c}">${t}</span>`).join('')}</div>` : '');
  }
  const todos = c => Object.fromEntries(ORD.map((_, i) => [i, c]));
  /* gráfica de puntos (cada punto es un alumno) */
  function puntos(o = {}) {
    const W = 460, H = 170, l = 14, r = 14, b = 34, x0 = 4.2, x1 = 9.8, sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), y0 = H - b;
    let s = '';
    if (o.clases) CL.forEach((c, j) => { s += `<rect x="${sx(c.a)}" y="16" width="${sx(c.b) - sx(c.a)}" height="${y0 - 16}" fill="${j % 2 ? '#e3fafc' : '#f1f5f9'}"/><text x="${(sx(c.a) + sx(c.b)) / 2}" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="${K.c}">${j + 1}</text>`; });
    if (o.banda) s += `<rect x="${sx(o.banda[0])}" y="16" width="${sx(o.banda[1]) - sx(o.banda[0])}" height="${y0 - 16}" fill="${K.d}" opacity=".12"/>`;
    s += `<line x1="${l}" x2="${W - r}" y1="${y0}" y2="${y0}" stroke="#94a3b8"/>`;
    for (let v = 4.5; v <= 9.51; v += .5) s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${y0}" y2="${y0 + 4}" stroke="#64748b"/>` + (Math.abs(v - Math.round(v)) < 1e-9 || o.medio ? `<text x="${sx(v)}" y="${y0 + 16}" text-anchor="middle" font-size="11" fill="#475569">${g1(v)}</text>` : '');
    const cnt = {};
    ORD.forEach((v, i) => { cnt[v] = (cnt[v] || 0) + 1; const c = o.hl ? o.hl(i, v) : null; s += `<circle class="ax-dot" style="--i:${i}" cx="${sx(v)}" cy="${y0 - 6 - (cnt[v] - 1) * 10}" r="4.2" fill="${c ? K[c] || c : '#cbd5e1'}" stroke="#fff" stroke-width="1"/>`; });
    (o.lineas || []).forEach(([x, t, c], j) => { s += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${y0}" y2="${40 + j * 14}" stroke="${K[c] || c}" stroke-width="2" stroke-dasharray="5 3"/><text x="${sx(x) + (o.izq && o.izq[j] ? -4 : 4)}" y="${48 + j * 14}" text-anchor="${o.izq && o.izq[j] ? 'end' : 'start'}" font-size="11" font-weight="800" fill="${K[c] || c}">${t}</text>`; });
    s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">horas de sueño</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Gráfica de puntos de las horas de sueño de los 40 alumnos'}">${s}</svg>`;
  }
  /* histograma, polígono de frecuencias u ojiva */
  function grafFrec(tipo, hl = -1, o = {}) {
    const W = 460, H = 230, l = 34, r = 12, t = 16, b = 40, x0 = 3.55, x1 = 10.75, ym = tipo === 'o' ? 44 : 14;
    const sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), sy = y => H - b - y / ym * (H - t - b);
    let s = '';
    const yt = tipo === 'o' ? [0, 10, 20, 30, 40] : [0, 3, 6, 9, 12];
    yt.forEach(v => { s += `<line x1="${l}" x2="${W - r}" y1="${sy(v)}" y2="${sy(v)}" stroke="#e2e8f0"/><text x="${l - 5}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="#64748b">${v}</text>`; });
    s += `<line x1="${l}" x2="${W - r}" y1="${sy(0)}" y2="${sy(0)}" stroke="#94a3b8"/>`;
    if (tipo === 'h' || tipo === 'p') {
      CL.forEach((c, j) => { const on = j === hl; if (tipo === 'h' || o.conBarras) s += `<rect class="ax-bar-g" style="--i:${j}" x="${sx(c.a)}" y="${sy(c.f)}" width="${sx(c.b) - sx(c.a)}" height="${sy(0) - sy(c.f)}" fill="${on ? K.r : tipo === 'p' ? '#e7f1fb' : '#69db7c'}" stroke="#fff"/>`;
        s += `<text x="${sx(c.m)}" y="${sy(c.f) - 5}" text-anchor="middle" font-size="11" font-weight="800" fill="${on ? K.r : K.f}">${c.f}</text>`; });
      if (tipo === 'p') { const pts = [[CL[0].m - AMP, 0], ...CL.map(c => [c.m, c.f]), [CL[5].m + AMP, 0]];
        s += `<polyline class="ax-draw" points="${pts.map(p => sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${K.x}" stroke-width="2.5"/>` + pts.map(p => `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="4" fill="${K.x}"/>`).join(''); }
      (tipo === 'p' ? [CL[0].m - AMP, ...CL.map(c => c.m), CL[5].m + AMP] : [CL[0].a, ...CL.map(c => c.b)]).forEach((v, j) => { s += `<text x="${sx(v)}" y="${sy(0) + 14 + (tipo === 'h' && j % 2 ? 11 : 0)}" text-anchor="middle" font-size="10" fill="#475569">${tipo === 'p' ? g1(v) : g2(v)}</text>`; });
      s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">${tipo === 'p' ? 'marcas de clase' : 'fronteras de clase'} (horas)</text><text x="${l}" y="${t - 4}" font-size="10" fill="#64748b">f</text>`;
    } else {
      const pts = [[CL[0].a, 0], ...CL.map(c => [c.b, c.F])];
      s += `<polyline class="ax-draw" points="${pts.map(p => sx(p[0]).toFixed(1) + ',' + sy(p[1]).toFixed(1)).join(' ')}" fill="none" stroke="${K.d}" stroke-width="2.5"/>` + pts.map(p => `<circle cx="${sx(p[0])}" cy="${sy(p[1])}" r="4" fill="${K.d}"/><text x="${sx(p[0]) - 4}" y="${sy(p[1]) - 7}" text-anchor="end" font-size="10" font-weight="700" fill="${K.f}">${p[1]}</text>`).join('');
      pts.forEach((p, j) => { s += `<text x="${sx(p[0])}" y="${sy(0) + 14 + (j % 2 ? 11 : 0)}" text-anchor="middle" font-size="10" fill="#475569">${g2(p[0])}</text>`; });
      if (o.mediana) s += `<line x1="${l}" x2="${sx(MEG)}" y1="${sy(20)}" y2="${sy(20)}" stroke="${K.m}" stroke-dasharray="5 3" stroke-width="2"/><line x1="${sx(MEG)}" x2="${sx(MEG)}" y1="${sy(20)}" y2="${sy(0)}" stroke="${K.m}" stroke-dasharray="5 3" stroke-width="2"/><text x="${sx(MEG) + 5}" y="${sy(20) + 16}" font-size="11" font-weight="800" fill="${K.m}">Me ≈ ${g2(MEG)}</text>`;
      s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">fronteras superiores (horas)</text><text x="${l}" y="${t - 4}" font-size="10" fill="#64748b">F</text>`;
    }
    const nom = { h: 'Histograma', p: 'Polígono de frecuencias', o: 'Ojiva (frecuencia acumulada)' }[tipo];
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${nom} de las horas de sueño">${s}</svg>`;
  }
  function barrasCat(items, o = {}) { /* items: [[etiqueta, valor, color]] */
    const W = 460, H = 200, l = 30, r = 10, t = 16, b = 34, ym = o.ym || Math.max(...items.map(i => i[1])) * 1.2, bw = (W - l - r) / items.length;
    const sy = v => H - b - v / ym * (H - t - b);
    let s = `<line x1="${l}" x2="${W - r}" y1="${sy(0)}" y2="${sy(0)}" stroke="#94a3b8"/>`;
    items.forEach(([lab, v, c], j) => { const x = l + j * bw + bw * .2; s += `<rect class="ax-bar-g" style="--i:${j}" x="${x}" y="${sy(v)}" width="${bw * .6}" height="${sy(0) - sy(v)}" rx="4" fill="${c}"/><text x="${x + bw * .3}" y="${sy(v) - 6}" text-anchor="middle" font-size="12" font-weight="800" fill="#334155">${v} (${pct(v / n)})</text><text x="${x + bw * .3}" y="${H - b + 16}" text-anchor="middle" font-size="12" fill="#334155">${lab}</text>`; });
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria || 'Gráfica de barras'}">${s}</svg>`;
  }
  function pastel(items, aria) {
    const W = 460, H = 210, cx = 120, cy = 105, R = 88, tot = sum(items.map(i => i[1]));
    let a0 = -Math.PI / 2, s = '';
    items.forEach(([lab, v, c], j) => { const a1 = a0 + v / tot * 2 * Math.PI, big = a1 - a0 > Math.PI ? 1 : 0;
      s += `<path class="ax-sector" data-cx="${cx}" data-cy="${cy}" data-r="${R}" data-a0="${a0.toFixed(5)}" data-a1="${a1.toFixed(5)}" d="M${cx} ${cy} L${(cx + R * Math.cos(a0)).toFixed(1)} ${(cy + R * Math.sin(a0)).toFixed(1)} A${R} ${R} 0 ${big} 1 ${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)} Z" fill="${c}" stroke="#fff" stroke-width="2"/>`;
      const am = (a0 + a1) / 2; s += `<text x="${(cx + R * .6 * Math.cos(am)).toFixed(1)}" y="${(cy + R * .6 * Math.sin(am) + 4).toFixed(1)}" text-anchor="middle" font-size="13" font-weight="800" fill="#fff">${pct(v / tot)}</text>`;
      s += `<rect x="250" y="${60 + j * 34}" width="18" height="18" rx="4" fill="${c}"/><text x="276" y="${74 + j * 34}" font-size="13" fill="#334155">${lab}: ${v} alumnos · ${g(v / tot * 360)}°</text>`;
      a0 = a1; });
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria}">${s}</svg>`;
  }
  function caja(k = 9) {
    const W = 460, H = 150, l = 16, r = 16, x0 = 3, x1 = 11, sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), y = 70;
    let s = `<line x1="${l}" x2="${W - r}" y1="118" y2="118" stroke="#94a3b8"/>`;
    for (let v = 3; v <= 11; v++) s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="118" y2="122" stroke="#64748b"/><text x="${sx(v)}" y="134" text-anchor="middle" font-size="11" fill="#475569">${v}</text>`;
    if (k >= 5) [[CI, 'cerca inf. ' + g(CI)], [CS, 'cerca sup. ' + g(CS)]].forEach(([v, t], j) => { s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="30" y2="112" stroke="${K.r}" stroke-dasharray="4 3"/><text x="${sx(v) + (j ? -4 : 4)}" y="26" text-anchor="${j ? 'end' : 'start'}" font-size="10" font-weight="700" fill="${K.r}">${t}</text>`; });
    if (k >= 4) s += `<line x1="${sx(ORD[0])}" x2="${sx(Q1.v)}" y1="${y}" y2="${y}" stroke="#334155" stroke-width="2"/><line x1="${sx(Q3.v)}" x2="${sx(ORD[n - 1])}" y1="${y}" y2="${y}" stroke="#334155" stroke-width="2"/><line x1="${sx(ORD[0])}" x2="${sx(ORD[0])}" y1="${y - 12}" y2="${y + 12}" stroke="#334155" stroke-width="2"/><line x1="${sx(ORD[n - 1])}" x2="${sx(ORD[n - 1])}" y1="${y - 12}" y2="${y + 12}" stroke="#334155" stroke-width="2"/>`;
    if (k >= 4) s += `<rect x="${sx(Q1.v)}" y="${y - 22}" width="${sx(Q3.v) - sx(Q1.v)}" height="44" rx="4" fill="${K.x}" opacity=".18" stroke="${K.x}" stroke-width="2"/>`;
    const mk = (v, t, c, dy) => `<line x1="${sx(v)}" x2="${sx(v)}" y1="${y - 22}" y2="${y + 22}" stroke="${K[c]}" stroke-width="3"/><text x="${sx(v)}" y="${y + dy}" text-anchor="middle" font-size="11" font-weight="800" fill="${K[c]}">${t}</text>`;
    if (k >= 1) s += mk(Q1.v, 'Q₁ = ' + g(Q1.v), 'x', -28);
    if (k >= 2) s += mk(Q2.v, 'Q₂ = ' + g(Q2.v), 'm', 36);
    if (k >= 3) s += mk(Q3.v, 'Q₃ = ' + g(Q3.v), 'd', -28);
    if (k >= 4) s += `<text x="${sx(ORD[0])}" y="${y + 30}" text-anchor="middle" font-size="10" fill="#334155">mín ${g1(ORD[0])}</text><text x="${sx(ORD[n - 1])}" y="${y + 30}" text-anchor="middle" font-size="10" fill="#334155">máx ${g1(ORD[n - 1])}</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama de caja de las horas de sueño">${s}</svg>`;
  }
  function apiladas() {
    const W = 460, H = 170, l = 110, r = 16, sx = v => l + v * (W - l - r), filas = [['Con celular', T2.SB, T2.SN], ['Sin celular', T2.NB, T2.NN]];
    let s = '';
    filas.forEach(([lab, a, b], j) => { const y = 30 + j * 56, t = a + b;
      s += `<text x="${l - 8}" y="${y + 22}" text-anchor="end" font-size="12" font-weight="700" fill="#334155">${lab} (${t})</text>`
        + `<rect class="ax-bar-h" x="${sx(0)}" y="${y}" width="${sx(a / t) - sx(0)}" height="34" fill="${K.m}"/><rect class="ax-bar-h" x="${sx(a / t)}" y="${y}" width="${sx(1) - sx(a / t)}" height="34" fill="${K.n}"/>`
        + `<text x="${sx(0) + 6}" y="${y + 22}" font-size="12" font-weight="800" fill="#fff">≥ 7 h: ${pct(a / t)}</text><text x="${sx(1) - 6}" y="${y + 22}" text-anchor="end" font-size="12" font-weight="800" fill="#fff">&lt; 7 h: ${pct(b / t)}</text>`; });
    s += `<text x="${W - r}" y="${H - 4}" text-anchor="end" font-size="10" fill="#64748b">porcentaje de cada fila</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Barras apiladas al 100 por ciento: horas de sueño según el uso del celular">${s}</svg>`;
  }
  function dispersion(k = 9) {
    const W = 460, H = 250, l = 36, r = 14, t = 14, b = 36, x0 = 4.4, x1 = 9.4, y0 = 6.6, y1 = 9.6;
    const sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), sy = y => H - b - (y - y0) / (y1 - y0) * (H - t - b);
    let s = '';
    for (let v = 5; v <= 9; v++) s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="${sy(y0)}" y2="${sy(y0) + 4}" stroke="#64748b"/><text x="${sx(v)}" y="${sy(y0) + 16}" text-anchor="middle" font-size="11" fill="#475569">${v}</text>`;
    for (let v = 7; v <= 9.5; v += .5) s += `<line x1="${l}" x2="${W - r}" y1="${sy(v)}" y2="${sy(v)}" stroke="#eef2f7"/><text x="${l - 5}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="#475569">${g1(v)}</text>`;
    s += `<line x1="${l}" x2="${W - r}" y1="${sy(y0)}" y2="${sy(y0)}" stroke="#94a3b8"/><line x1="${l}" x2="${l}" y1="${t}" y2="${sy(y0)}" stroke="#94a3b8"/>`;
    if (k >= 2) s += `<line x1="${sx(mx)}" x2="${sx(mx)}" y1="${t}" y2="${sy(y0)}" stroke="${K.x}" stroke-dasharray="5 3"/><line x1="${l}" x2="${W - r}" y1="${sy(my)}" y2="${sy(my)}" stroke="${K.n}" stroke-dasharray="5 3"/><text x="${sx(mx) + 4}" y="${t + 10}" font-size="11" font-weight="800" fill="${K.x}">x̄ = ${g(mx)}</text><text x="${W - r}" y="${sy(my) - 5}" text-anchor="end" font-size="11" font-weight="800" fill="${K.n}">ȳ = ${g(my)}</text>`;
    if (k >= 5) s += `<line class="ax-draw" x1="${sx(x0)}" y1="${sy(AA + BB * x0)}" x2="${sx(x1)}" y2="${sy(AA + BB * x1)}" stroke="${K.r}" stroke-width="2.5"/><text x="${l + 8}" y="${t + 28}" font-size="12" font-weight="800" fill="${K.r}">ŷ = ${g(AA)} + ${g(BB)}x</text>`;
    RX.forEach((x, i) => { s += `<circle class="ax-dot" style="--i:${i}" cx="${sx(x)}" cy="${sy(RY[i])}" r="5.5" fill="${k >= 2 ? ((x - mx) * (RY[i] - my) >= 0 ? K.m : K.r) : K.d}" stroke="#fff" stroke-width="1.5"/>`; });
    if (k >= 6) s += `<circle cx="${sx(6)}" cy="${sy(YP)}" r="7" fill="none" stroke="${K.r}" stroke-width="3"/><line x1="${sx(6)}" x2="${sx(6)}" y1="${sy(YP)}" y2="${sy(y0)}" stroke="${K.r}" stroke-dasharray="3 3"/><text x="${sx(6) + 9}" y="${sy(YP) + 16}" font-size="11" font-weight="800" fill="${K.r}">x = 6 → ŷ ≈ ${g2(YP)}</text>`;
    s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">x = horas de sueño</text><text x="${l + 4}" y="${t + 2}" font-size="10" fill="#64748b">y = promedio</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama de dispersión: horas de sueño contra promedio de calificaciones">${s}</svg>`;
  }
  function venn(hl = '') {
    const W = 460, H = 220, on = z => hl.includes(z);
    const fillA = on('a') ? K.x : '#e7f1fb', fillB = on('b') ? K.m : '#e6f6ea';
    let s = `<rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="12" fill="${on('o') ? '#fff4e0' : '#fff'}" stroke="#94a3b8" stroke-width="1.5"/><text x="20" y="28" font-size="12" font-weight="800" fill="#334155">S: 40 alumnos</text>`;
    s += `<circle cx="180" cy="115" r="78" fill="${fillA}" opacity="${on('a') ? .35 : 1}" stroke="${K.x}" stroke-width="2.5"/><circle cx="280" cy="115" r="78" fill="${fillB}" opacity="${on('b') ? .35 : .75}" stroke="${K.m}" stroke-width="2.5"/>`;
    if (on('i')) s += `<path d="M230 55 A78 78 0 0 1 230 175 A78 78 0 0 1 230 55 Z" fill="${K.r}" opacity=".45"/>`;
    s += `<text x="140" y="120" text-anchor="middle" font-size="20" font-weight="800" fill="${K.x}">${T2.SN}</text><text x="230" y="120" text-anchor="middle" font-size="20" font-weight="800" fill="${on('i') ? K.r : '#334155'}">${T2.SB}</text><text x="322" y="120" text-anchor="middle" font-size="20" font-weight="800" fill="${K.m}">${T2.NB}</text><text x="${W - 30}" y="${H - 22}" text-anchor="end" font-size="20" font-weight="800" fill="${K.n}">${T2.NN}</text>`;
    s += `<text x="120" y="50" font-size="13" font-weight="800" fill="${K.x}">A: con celular</text><text x="290" y="50" font-size="13" font-weight="800" fill="${K.m}">B: ≥ 7 h</text><text x="${W - 30}" y="${H - 42}" text-anchor="end" font-size="11" fill="${K.n}">ni A ni B</text>`;
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama de Venn de los eventos A (usa celular) y B (duerme 7 horas o más)">${s}</svg>`;
  }
  function arbol(k = 9) {
    const W = 460, H = 230, ln = (x1, y1, x2, y2, c, w) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"/>`;
    const tx = (x, y, t, c, a = 'start', fs = 12) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${fs}" font-weight="800" fill="${c}">${t}</text>`;
    const hA = k >= 2, hAc = k >= 3;
    let s = ln(20, 115, 150, 60, K.x, 3) + ln(20, 115, 150, 170, K.n, 3) + tx(70, 72, `P(A) = ${nA}/40`, K.x, 'middle', 11) + tx(70, 166, `P(A') = ${nAc}/40`, K.n, 'middle', 11);
    s += tx(156, 64, 'A', K.x) + tx(156, 174, "A'", K.n);
    s += ln(176, 58, 300, 30, hA ? K.m : '#cbd5e1', hA ? 3 : 2) + ln(176, 62, 300, 90, '#cbd5e1', 2) + ln(176, 168, 300, 140, hAc ? K.m : '#cbd5e1', hAc ? 3 : 2) + ln(176, 172, 300, 200, '#cbd5e1', 2);
    s += tx(238, 34, `${T2.SB}/${nA}`, hA ? K.m : '#64748b', 'middle', 11) + tx(238, 92, `${T2.SN}/${nA}`, '#64748b', 'middle', 11) + tx(238, 146, `${T2.NB}/${nAc}`, hAc ? K.m : '#64748b', 'middle', 11) + tx(238, 204, `${T2.NN}/${nAc}`, '#64748b', 'middle', 11);
    [[30, 'B', T2.SB, hA], [90, "B'", T2.SN, false], [140, 'B', T2.NB, hAc], [200, "B'", T2.NN, false]].forEach(([y, e, v, on]) => { s += tx(306, y + 4, e, on ? K.m : '#334155') + tx(W - 10, y + 4, `${v}/40 = ${g(v / 40)}`, on && k >= 4 ? K.r : '#334155', 'end', 11); });
    return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Diagrama de árbol: uso de celular y horas de sueño">${s}</svg>`;
  }

  /* ===================== Problemas paso a paso ===================== */
  const P = {};
  /* U1 · Tabla de frecuencias */
  P.tab = { tit: 'Tabla de frecuencias con datos agrupados', enun: `Con las horas de sueño de los <b>n = 40 alumnos</b> de la muestra (variable <b>X = horas que durmió un alumno la noche anterior a un día de clases</b>), construye una tabla de frecuencias agrupada: número de clases con Sturges, amplitud, límites, fronteras, marcas de clase, f, fr, F y Fr.`,
    vis: k => k >= 5 ? puntos({ clases: true, hl: (i, v) => 'c', aria: 'Los 40 datos repartidos en 6 clases' }) : k >= 1 ? fichas({ 0: 'x', [n - 1]: 'r' }, [['x', 'mínimo'], ['r', 'máximo']]) : fichas(),
    pasos: [
      ['d', 'Datos: tamaño, mínimo y máximo', `${hc('n', 'n = 40')} datos con una cifra decimal. Dato menor ${hc('x', 'x<sub>mín</sub> = 4.5')} y dato mayor ${hc('r', 'x<sub>máx</sub> = 9.5')}.`],
      ['c', 'Rango', fd(`R = ${tc('r', 'x_{máx}')} - ${tc('x', 'x_{mín}')} = ${tc('r', '9.5')} - ${tc('x', '4.5')} = ${g1(RANGO)}`)],
      ['c', 'Número de clases (regla de Sturges)', fd(`${tc('c', 'k')} = 1 + 3.322 \\, \\text{log}_{10}(${tc('n', '40')}) = 1 + 3.322(1.6021) = ${g(KST)} \\approx ${tc('c', '6')}`) + nota('Se redondea al entero más cercano: 6 clases.')],
      ['c', 'Amplitud de clase', fd(`${tc('c', 'c')} = \\frac{R}{${tc('c', 'k')}} = \\frac{5.0}{6} = 0.8333 \\to ${tc('c', '0.9')}`) + nota('Se redondea <b>hacia arriba</b> a la precisión de los datos (décimas) para que quepan todos: 6 × 0.9 = 5.4 ≥ 5.0.')],
      ['c', 'Límites, fronteras y marcas de clase', tabla(['Clase', 'Límites', 'Fronteras', `Marca ${hc('c', 'm')}`], CL.map((c, j) => [j + 1, `${g1(c.L)} – ${g1(c.U)}`, `${g2(c.a)} – ${g2(c.b)}`, hc('c', g2(c.m))])) + nota('Frontera = límite ± 0.05 (la mitad de la décima). Marca = (límite inferior + límite superior) / 2.')],
      ['c', 'Frecuencias', tabla(['Clase', 'Fronteras', 'm', hc('f', 'f'), 'fr = f/n', '%', 'F', 'Fr'], CL.map((c, j) => [j + 1, `${g2(c.a)} – ${g2(c.b)}`, g2(c.m), hc('f', c.f), g(c.fr), pct(c.fr), c.F, g(c.Fr)]), ['Σ', '', '', hc('r', '40'), '1', '100 %', '', ''])],
      ['v', 'Comprobación', `Σf = 4 + 9 + 12 + 8 + 4 + 3 = <b>40 = n</b>; Σfr = 1; la última F es 40. ✓`],
      ['r', 'Lectura de la tabla', ans(`La clase con más alumnos es la 3 (6.3 a 7.1 h): 12 alumnos, el 30 %. F = 25 en la clase 3: el ${pct(25 / 40)} durmió menos de 7.15 h.`)]
    ] };
  /* U1 · Tendencia central */
  P.tc = { tit: 'Medidas de tendencia central (datos sin agrupar)', enun: 'Con los 40 datos ordenados calcula la media, la mediana y la moda de <b>X = horas de sueño</b>, e interpreta.',
    vis: k => k <= 2 ? fichas(todos('x'), [['x', 'cada dato entra en Σx']]) : k === 3 ? fichas({ 19: 'm', 20: 'm' }, [['m', 'datos centrales (posiciones 20 y 21)']]) : k === 4 ? fichas(Object.fromEntries(ORD.map((v, i) => [i, v === MO ? 'f' : null]).filter(e => e[1])), [['f', `el valor más repetido (${MOF} veces)`]])
      : puntos({ hl: () => 'x', lineas: [[MED, 'x̄ = ' + g(MED), 'm'], [ME, 'Me = ' + g(ME), 'd'], [MO, 'Mo = ' + g(MO), 'f']], izq: [1, 1, 0] }),
    pasos: [
      ['f', 'Media aritmética', fd(`${tc('m', '\\bar{x}')} = \\frac{${tc('x', '\\sum x')}}{${tc('n', 'n')}}`)],
      ['c', 'Sustituir', fd(`${tc('x', '\\sum x')} = 4.5 + 4.8 + \\cdots + 9.5 = ${tc('x', g(SX))}`) + fd(`${tc('m', '\\bar{x}')} = \\frac{${tc('x', g(SX))}}{${tc('n', '40')}} = ${tc('r', g(MED))}`)],
      ['c', 'Mediana', `Con n = 40 (par), la mediana es el promedio de los datos en las posiciones ${hc('m', '20')} y ${hc('m', '21')}.` + fd(`Me = \\frac{x_{20} + x_{21}}{2} = \\frac{${tc('m', '6.8')} + ${tc('m', '6.9')}}{2} = ${tc('r', g(ME))}`)],
      ['c', 'Moda', `El valor que más se repite es ${hc('f', '7.0')} (${MOF} alumnos); le sigue 6.5 (3 alumnos).` + fd(`Mo = ${tc('r', g(MO))}`)],
      ['v', 'Comparación', `x̄ = ${g(MED)} y Me = ${g(ME)} casi coinciden: la distribución es aproximadamente simétrica. La moda (7.0) queda un poco a la derecha.`],
      ['r', 'Respuesta', ans(`x̄ = ${g(MED)} h · Me = ${g(ME)} h · Mo = ${g(MO)} h. Un alumno típico de la muestra duerme unas 6.9 horas, menos de las 8 a 10 que se recomiendan a los adolescentes.`)]
    ] };
  /* U1 · Dispersión */
  P.disp = { tit: 'Medidas de dispersión', enun: 'Calcula el rango, la varianza, la desviación estándar (muestrales), el coeficiente de variación y la desviación media de <b>X = horas de sueño</b>. ¿Cuántos alumnos quedan a menos de una desviación estándar de la media?',
    vis: k => puntos({ hl: (i, v) => k >= 6 ? (v >= MED - SD && v <= MED + SD ? 'd' : 'g') : k >= 2 ? (v >= MED ? 'd' : 'x') : (i === 0 || i === n - 1 ? 'r' : null), banda: k >= 6 ? [MED - SD, MED + SD] : null, lineas: k >= 2 ? [[MED, 'x̄ = ' + g(MED), 'm']] : [], aria: 'Gráfica de puntos con la media y la banda de una desviación estándar' }),
    pasos: [
      ['c', 'Rango', fd(`R = 9.5 - 4.5 = ${tc('r', g1(RANGO))}`) + nota('Solo usa los dos extremos: es sensible a un dato atípico.')],
      ['f', 'Varianza y desviación estándar muestrales', fd(`${tc('d', 's^2')} = \\frac{\\sum (${tc('x', 'x')} - ${tc('m', '\\bar{x}')})^2}{${tc('n', 'n - 1')}} \\qquad s = \\sqrt{s^2}`)],
      ['c', 'Desviaciones al cuadrado', tabla(['x', `x − x̄`, '(x − x̄)²'], [0, 1, 19, 20, 38, 39].map(i => [hc('x', g1(ORD[i])), sg(g(ORD[i] - MED)), hc('d', g(((ORD[i] - MED) ** 2)))]), ['Σ (40 datos)', '0', hc('r', g(SS))]) + nota('Se muestran 6 de los 40 renglones; la suma incluye todos. Las desviaciones siempre suman 0.')],
      ['c', 'Varianza y desviación', fd(`${tc('d', 's^2')} = \\frac{${tc('d', g(SS))}}{${tc('n', '39')}} = ${g(S2)} \\qquad s = \\sqrt{${g(S2)}} = ${tc('r', g(SD))}`) + nota(`Si los 40 fueran toda la población se divide entre N = 40: σ² = ${g(SIG2)}, σ = ${g(Math.sqrt(SIG2))}.`)],
      ['c', 'Coeficiente de variación y desviación media', fd(`CV = \\frac{s}{\\bar{x}} \\cdot 100 = \\frac{${g(SD)}}{${g(MED)}} \\cdot 100 = ${tc('r', g(CV * 100) + '\\%')}`) + fd(`DM = \\frac{\\sum |x - \\bar{x}|}{n} = ${tc('r', g(DM))}`)],
      ['v', 'Una desviación estándar alrededor de la media', fd(`\\bar{x} \\pm s = ${g(MED)} \\pm ${g(SD)} \\to [${g(MED - SD)}, \\; ${g(MED + SD)}]`) + `En la banda violeta hay <b>${EN1S} de 40</b> alumnos (${pct(EN1S / 40)}).`],
      ['r', 'Respuesta', ans(`R = 5 h · s² = ${g(S2)} · s = ${g(SD)} h · CV = ${g(CV * 100)} % · DM = ${g(DM)} h. La dispersión es moderada (CV < 20 %): la mayoría duerme entre 5.6 y 8.1 horas.`)]
    ] };
  /* U1 · Posición y caja */
  P.pos = { tit: 'Medidas de posición y diagrama de caja', enun: 'Calcula Q₁, Q₂, Q₃ y el percentil 90 de <b>X = horas de sueño</b> con la posición p(n + 1), el rango intercuartílico y las cercas para datos atípicos. Dibuja el diagrama de caja.',
    vis: k => k <= 3 ? fichas({ [Q1.i - 1]: 'x', [Q1.i]: 'x', [Q2.i - 1]: 'm', [Q2.i]: 'm', [Q3.i - 1]: 'd', [Q3.i]: 'd', ...(k >= 3 ? { [P90.i - 1]: 'f', [P90.i]: 'f' } : {}) }, [['x', 'Q₁'], ['m', 'Q₂'], ['d', 'Q₃'], ...(k >= 3 ? [['f', 'P₉₀']] : [])]) : caja(k),
    pasos: [
      ['f', 'Posición de un cuantil', fd('pos = p \\, (n + 1)') + nota('Si la posición no es entera, se interpola entre el dato anterior y el siguiente.')],
      ['c', 'Cuartiles', fd(`Q_1: \\; 0.25(41) = 10.25 \\Rightarrow x_{10} + 0.25(x_{11} - x_{10}) = 6.0 + 0.25(0) = ${tc('x', g(Q1.v))}`) + fd(`Q_2: \\; 0.5(41) = 20.5 \\Rightarrow \\frac{6.8 + 6.9}{2} = ${tc('m', g(Q2.v))}`) + fd(`Q_3: \\; 0.75(41) = 30.75 \\Rightarrow 7.6 + 0.75(7.8 - 7.6) = ${tc('d', g(Q3.v))}`)],
      ['c', 'Percentil 90', fd(`0.9(41) = 36.9 \\Rightarrow x_{36} + 0.9(x_{37} - x_{36}) = 8.5 + 0.9(0.2) = ${tc('f', g(P90.v))}`) + nota('El 10 % que más duerme pasa de 8.68 horas.')],
      ['c', 'Rango intercuartílico y cercas', fd(`RIC = ${tc('d', 'Q_3')} - ${tc('x', 'Q_1')} = ${g(Q3.v)} - ${g(Q1.v)} = ${g(IQR)}`)],
      ['c', 'Cercas para atípicos', fd(`Q_1 - 1.5 \\, RIC = ${g(Q1.v)} - 1.5(${g(IQR)}) = ${g(CI)} \\qquad Q_3 + 1.5 \\, RIC = ${g(CS)}`)],
      ['v', 'Datos atípicos', `Todos los datos están entre ${g(CI)} y ${g(CS)} (el mínimo es 4.5 y el máximo 9.5): <b>no hay datos atípicos</b>.`],
      ['r', 'Respuesta', ans(`Q₁ = ${g(Q1.v)} · Q₂ = ${g(Q2.v)} · Q₃ = ${g(Q3.v)} · P₉₀ = ${g(P90.v)} · RIC = ${g(IQR)}. La mitad central de los alumnos duerme entre 6 y 7.75 horas.`)]
    ] };
  /* U1 · Datos agrupados */
  P.agr = { tit: 'Medidas con datos agrupados', enun: 'Con la tabla de frecuencias (6 clases de amplitud c = 0.9) estima la media, la mediana, la moda y la desviación estándar, y compáralas con las de los datos sin agrupar.',
    vis: k => k <= 2 ? grafFrec('h', -1) : k === 3 ? grafFrec('o', -1, { mediana: true }) : grafFrec('h', KM),
    pasos: [
      ['f', 'Media con marcas de clase', fd(`\\bar{x} = \\frac{\\sum ${tc('f', 'f')} \\, ${tc('c', 'm')}}{${tc('n', 'n')}}`)],
      ['c', 'Sustituir', tabla(['m', 'f', 'f·m'], CL.map(c => [hc('c', g2(c.m)), hc('f', c.f), g(c.f * c.m)]), ['Σ', hc('n', '40'), hc('r', g(SFM))]) + fd(`\\bar{x} = \\frac{${g(SFM)}}{40} = ${tc('r', g(MG))}`)],
      ['c', 'Mediana (frontera inferior)', `n/2 = 20. La primera F ≥ 20 es F = 25: clase 3, con frontera inferior ${hc('c', 'L = 6.25')}, F<sub>ant</sub> = 13 y f = 12.` + fd(`Me = L + \\frac{n/2 - F_{ant}}{${tc('f', 'f')}} \\, ${tc('c', 'c')} = 6.25 + \\frac{20 - 13}{${tc('f', '12')}}(${tc('c', '0.9')}) = ${tc('r', g(MEG))}`)],
      ['c', 'Moda (clase modal)', `La clase con mayor f es la 3 (f = 12). Δ₁ = 12 − 9 = ${D1} y Δ₂ = 12 − 8 = ${D2}.` + fd(`Mo = L + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2} \\, ${tc('c', 'c')} = 6.25 + \\frac{${D1}}{${D1 + D2}}(${tc('c', '0.9')}) = ${tc('r', g(MOG))}`)],
      ['c', 'Desviación estándar', fd(`s = \\sqrt{\\frac{\\sum f (m - \\bar{x})^2}{n - 1}} = \\sqrt{\\frac{${g(SSG)}}{39}} = ${tc('r', g(SG))}`)],
      ['v', 'Comparación', tabla(['Medida', 'Sin agrupar', 'Agrupados'], [['Media', g(MED), g(MG)], ['Mediana', g(ME), g(MEG)], ['Moda', g(MO), g(MOG)], ['s', g(SD), g(SG)]]) + nota('Agrupar pierde detalle: los valores agrupados son aproximaciones (la moda es la que más cambia).')],
      ['r', 'Respuesta', ans(`Agrupados: x̄ = ${g(MG)} · Me = ${g(MEG)} · Mo = ${g(MOG)} · s = ${g(SG)}.`)]
    ] };
  /* U2 · Dos variables cualitativas */
  P.cont = { tit: 'Tabla de contingencia: celular y horas de sueño', enun: `A cada alumno también se le preguntó si usa el celular en la cama antes de dormir. Organiza en una tabla de contingencia las variables <b>A = usa celular en la cama (sí/no)</b> y <b>B = durmió 7 horas o más (sí/no)</b>. ¿Hay relación entre ellas?`,
    vis: k => k >= 3 ? apiladas() : venn(''),
    pasos: [
      ['d', 'Las dos variables', 'Ambas son <b>cualitativas</b> (dicotómicas): se cruzan en una tabla de 2 × 2 con totales.'],
      ['c', 'Tabla de contingencia', tabla(['', '≥ 7 h', '< 7 h', 'Total'], [[hc('x', 'Con celular'), hc('m', T2.SB), hc('n', T2.SN), nA], [hc('n', 'Sin celular'), hc('m', T2.NB), hc('n', T2.NN), nAc]], ['Total', nB, n - nB, hc('r', '40')])],
      ['c', 'Porcentajes por fila', fd(`\\text{Con celular: } \\frac{${tc('m', T2.SB)}}{${nA}} = ${tc('m', g(T2.SB / nA * 100) + '\\%')} \\qquad \\text{Sin celular: } \\frac{${tc('m', T2.NB)}}{${nAc}} = ${tc('m', g(T2.NB / nAc * 100) + '\\%')}`) + nota('Se compara por filas porque los grupos tienen distinto tamaño (24 y 16).')],
      ['v', 'Comparar', `Si no hubiera relación, los dos porcentajes serían parecidos al total: ${nB}/40 = ${pct(nB / 40)}. Aquí difieren mucho (33.33 % contra 68.75 %).`],
      ['r', 'Conclusión', ans('En la muestra hay asociación: quienes usan el celular en la cama duermen 7 horas o más con menos frecuencia.') + nota('Asociación no es causalidad: el estudio es observacional y puede haber otras causas (tareas, traslados, trabajo).')]
    ] };
  /* U2 · Dos variables cuantitativas */
  P.reg = { tit: 'Correlación y recta de regresión', enun: `Diez alumnos de la muestra dieron también su promedio de calificaciones. Sea <b>x = horas de sueño</b> y <b>y = promedio</b>. Calcula el coeficiente de correlación de Pearson con las dos fórmulas, la recta de regresión y estima el promedio de un alumno que duerme 6 horas.`,
    vis: k => dispersion(k),
    pasos: [
      ['d', 'Datos y sumas', tabla(['x', 'y', 'x²', 'y²', 'xy'], RX.map((x, i) => [hc('x', g1(x)), hc('n', g1(RY[i])), g(x * x), g(RY[i] ** 2), g(x * RY[i])]), [hc('x', g(sx2)), hc('n', g(sy2)), g(Qxx), g(Qyy), hc('d', g(Qxy))])],
      ['c', 'Medias (centroide)', fd(`${tc('x', '\\bar{x}')} = \\frac{${g(sx2)}}{10} = ${g(mx)} \\qquad ${tc('n', '\\bar{y}')} = \\frac{${g(sy2)}}{10} = ${g(my)}`) + nota('En la gráfica, los puntos verdes tienen (x − x̄)(y − ȳ) > 0 y los rojos < 0: dominan los verdes.')],
      ['f', 'Pearson (fórmula estándar)', fd(`r = \\frac{\\sum (x - \\bar{x})(y - \\bar{y})}{\\sqrt{\\sum (x - \\bar{x})^2 \\sum (y - \\bar{y})^2}} = \\frac{${g(Sxy)}}{\\sqrt{(${g(Sxx)})(${g(Syy)})}} = ${tc('r', g(RR))}`)],
      ['f', 'Pearson (fórmula algebraica)', fd(`r = \\frac{n \\sum xy - \\sum x \\sum y}{\\sqrt{[n \\sum x^2 - (\\sum x)^2][n \\sum y^2 - (\\sum y)^2]}}`) + fd(`r = \\frac{10(${g(Qxy)}) - (${g(sx2)})(${g(sy2)})}{\\sqrt{[${g(10 * Qxx - sx2 * sx2)}][${g(10 * Qyy - sy2 * sy2)}]}} = \\frac{${g(10 * Qxy - sx2 * sy2)}}{\\sqrt{${g((10 * Qxx - sx2 * sx2) * (10 * Qyy - sy2 * sy2))}}} = ${tc('r', g(RR))}`) + nota('Las dos fórmulas dan el mismo valor. ✓')],
      ['c', 'Recta de regresión', fd(`b = \\frac{\\sum (x - \\bar{x})(y - \\bar{y})}{\\sum (x - \\bar{x})^2} = \\frac{${g(Sxy)}}{${g(Sxx)}} = ${g(BB)} \\qquad a = \\bar{y} - b \\bar{x} = ${g(my)} - ${g(BB)}(${g(mx)}) = ${g(AA)}`) + fd(`\\hat{y} = ${tc('r', g(AA) + ' + ' + g(BB) + 'x')}`)],
      ['c', 'Predicción', fd(`\\hat{y}(6) = ${g(AA)} + ${g(BB)}(6) = ${tc('r', g(YP))}`) + nota('Solo se predice dentro del rango observado de x (4.8 a 9 h).')],
      ['r', 'Interpretación', ans(`r = ${g(RR)}: correlación lineal positiva fuerte (r² = ${g(RR * RR)}). Por cada hora más de sueño, el promedio sube en promedio ${g2(BB)} puntos; con 6 h se estima ${g2(YP)}.`) + nota('Con 10 datos ficticios es solo un ejemplo: correlación no prueba que dormir más cause mejores calificaciones.')]
    ] };
  /* U3 · Eventos */
  P.ev = { tit: 'Probabilidad de eventos simples y compuestos', enun: `Se elige <b>al azar</b> a un alumno de los 40 de la muestra (todos con la misma probabilidad). Sean <b>A = usa celular en la cama</b> y <b>B = durmió 7 horas o más</b>. Calcula P(A), P(B), P(A ∩ B), P(A ∪ B) y P(A').`,
    vis: k => venn(['', 'ab', 'ab', 'i', 'abi', 'o', 'abi'][Math.min(k, 6)]),
    pasos: [
      ['d', 'Espacio muestral', 'S = {los 40 alumnos}; los resultados son <b>equiprobables</b>, así que se usa el enfoque clásico: casos favorables entre casos posibles.'],
      ['f', 'Probabilidad clásica', fd('P(E) = \\frac{\\text{casos favorables}}{\\text{casos posibles}}')],
      ['c', 'Eventos simples', fd(`P(${tc('x', 'A')}) = \\frac{${tc('x', nA)}}{40} = ${g(nA / 40)} \\qquad P(${tc('m', 'B')}) = \\frac{${tc('m', nB)}}{40} = ${g(nB / 40)}`)],
      ['c', 'Intersección A ∩ B', fd(`P(A \\cap B) = \\frac{${tc('r', nAB)}}{40} = ${tc('r', g(nAB / 40))}`) + nota('Alumnos que usan celular <b>y</b> duermen 7 h o más (la zona común del diagrama).')],
      ['c', 'Unión A ∪ B (regla de la suma)', fd(`P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = ${g(nA / 40)} + ${g(nB / 40)} - ${g(nAB / 40)} = ${tc('r', g((nA + nB - nAB) / 40))}`) + nota('Se resta la intersección porque se contó dos veces. A y B <b>no</b> son mutuamente excluyentes (A ∩ B ≠ ∅).')],
      ['c', 'Complemento', fd(`P(A') = 1 - P(A) = 1 - ${g(nA / 40)} = ${tc('r', g(1 - nA / 40))}`)],
      ['r', 'Respuesta', ans(`P(A) = ${g(nA / 40)} · P(B) = ${g(nB / 40)} · P(A ∩ B) = ${g(nAB / 40)} · P(A ∪ B) = ${g((nA + nB - nAB) / 40)} · P(A') = ${g(1 - nA / 40)}`)]
    ] };
  /* U3 · Condicional e independencia */
  P.cond = { tit: 'Probabilidad condicional y eventos independientes', enun: `Con los mismos eventos (<b>A = usa celular en la cama</b>, <b>B = durmió 7 horas o más</b>): a) P(B | A) y P(B | A'). b) ¿A y B son independientes? c) Se eligen <b>dos alumnos distintos</b> al azar (sin reemplazo); ¿qué probabilidad hay de que ambos hayan dormido 7 h o más?`,
    vis: k => arbol(k),
    pasos: [
      ['f', 'Probabilidad condicional', fd('P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}')],
      ['c', 'a) Dado que usa celular', fd(`P(B \\mid A) = \\frac{${nAB}/40}{${nA}/40} = \\frac{${tc('m', nAB)}}{${tc('x', nA)}} = ${tc('r', g(nAB / nA))}`)],
      ['c', 'a) Dado que no usa celular', fd(`P(B \\mid A') = \\frac{${tc('m', T2.NB)}}{${tc('n', nAc)}} = ${tc('r', g(T2.NB / nAc))}`)],
      ['v', 'b) ¿Independientes?', fd(`P(A) \\, P(B) = (${g(nA / 40)})(${g(nB / 40)}) = ${g(nA / 40 * nB / 40)} \\ne P(A \\cap B) = ${g(nAB / 40)}`) + 'Como no son iguales (y P(B | A) ≠ P(B)), <b>A y B son dependientes</b>: saber que un alumno usa celular cambia la probabilidad de que duerma 7 h o más.'],
      ['c', 'c) Dos alumnos sin reemplazo', fd(`P(B_1 \\cap B_2) = P(B_1) \\, P(B_2 \\mid B_1) = \\frac{19}{40} \\cdot \\frac{18}{39} = \\frac{342}{1560} = ${tc('r', g(19 / 40 * 18 / 39))}`) + nota(`Con reemplazo serían independientes: (19/40)² = ${g((19 / 40) ** 2)}.`)],
      ['r', 'Respuesta', ans(`a) P(B | A) = ${g(nAB / nA)} y P(B | A') = ${g(T2.NB / nAc)} · b) dependientes · c) ${g(19 / 40 * 18 / 39)}`)]
    ] };

  /* ===================== Reproductor de pasos ===================== */
  const ST = {};
  function probR(id) {
    const el = document.getElementById('p-' + id); if (!el) return; const p = P[id], k = ST[id] ?? 1, tot = p.pasos.length;
    el.innerHTML = `<div class="row g-3"><div class="col-lg-5"><div class="ex-card h-100"><div class="fw-bold mb-1"><i class="bi bi-pencil-square me-1"></i>${p.tit}</div><p class="mb-0">${p.enun}</p></div></div><div class="col-lg-7"><div class="ax-vis">${p.vis(k)}</div></div></div>`
      + `<div class="ax-dots" role="group" aria-label="Pasos">${p.pasos.map((s, i) => `<button type="button" class="${i < k ? 'on' : ''}" data-a="axGo" data-p="${id}" data-v="${i + 1}" title="${s[1]}" aria-label="Paso ${i + 1}: ${s[1]}">${i + 1}</button>`).join('')}</div>`
      + `<div class="ax-pasos">${p.pasos.slice(0, k).map((s, i) => stk(i + 1, s[0], s[1], s[2])).join('')}</div>`
      + `<div class="d-flex flex-wrap gap-2 align-items-center mt-2"><button type="button" class="btn btn-sm btn-dark rounded-pill" data-a="axSig" data-p="${id}" ${k >= tot ? 'disabled' : ''}>Siguiente paso <i class="bi bi-chevron-right"></i></button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-a="axGo" data-p="${id}" data-v="${tot}"><i class="bi bi-list-check me-1"></i>Mostrar todo</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-a="axGo" data-p="${id}" data-v="1"><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar</button><span class="small text-muted ms-auto">Paso ${k} de ${tot}</span></div>`;
  }
  ACT.axSig = el => { const id = el.dataset.p; ST[id] = Math.min(P[id].pasos.length, (ST[id] ?? 1) + 1); probR(id); };
  ACT.axGo = el => { ST[el.dataset.p] = +el.dataset.v; probR(el.dataset.p); };
  ACT.axTodos = () => { Object.keys(P).forEach(id => { ST[id] = P[id].pasos.length; probR(id); }); };
  RENDERS.push(() => Object.keys(P).forEach(probR));

  /* ===================== El estudio: tipos de variable ===================== */
  const TV = [
    ['Horas que durmió la noche anterior', 'cc', 'Se mide y puede tomar cualquier valor en un intervalo (6.85 h): cuantitativa continua.'],
    ['Turno (matutino o vespertino)', 'cn', 'Categorías sin orden: cualitativa nominal.'],
    ['¿Usa el celular en la cama? (sí/no)', 'cn', 'Dos categorías sin orden: cualitativa nominal (dicotómica).'],
    ['Veces que despertó en la noche', 'cd', 'Se cuenta (0, 1, 2…): cuantitativa discreta.'],
    ['Calidad del sueño (mala, regular, buena)', 'co', 'Categorías con orden: cualitativa ordinal.']
  ], TVO = [['cn', 'Cualitativa nominal', '#e8590c'], ['co', 'Cualitativa ordinal', '#c2255c'], ['cd', 'Cuantitativa discreta', '#1c7ed6'], ['cc', 'Cuantitativa continua', '#2f9e44']], TVR = {};
  function tvR() { const el = $('#ax-tv'); if (!el) return;
    el.innerHTML = TV.map((q, i) => { const r = TVR[i]; return `<div class="col-md-6"><div class="est-q ${r === undefined ? '' : r === q[1] ? 'ok' : 'mal'}" style="--c:${['#7048e8', '#1c7ed6', '#2f9e44', '#e8590c', '#c2255c'][i]}"><div class="small fw-bold mb-2">${q[0]}</div><div class="d-flex flex-wrap gap-1">${TVO.map(o => `<button type="button" class="est-opt ${r === undefined ? '' : o[0] === q[1] ? 'ok' : r === o[0] ? 'mal' : ''}" style="--c:${o[2]}" data-a="tvA" data-i="${i}" data-v="${o[0]}">${o[1]}</button>`).join('')}</div>${r === undefined ? '' : `<div class="fb">${q[2]}</div>`}</div></div>`; }).join(''); }
  ACT.tvA = el => { TVR[el.dataset.i] = el.dataset.v; tvR(); };
  RENDERS.push(tvR);

  /* ===================== Muestreo: población ficticia y muestras al azar ===================== */
  const NPOB = 2400, NM = 1320;
  const POB = (() => { let a = 20261222; const rnd = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    return Array.from({ length: NPOB }, (_, i) => { const z = Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd()); return { h: Math.min(10, Math.max(4, Math.round((6.85 + 1.2 * z - (i >= NM ? .3 : 0)) * 10) / 10)), tur: i < NM ? 'M' : 'V' }; }); })();
  const MU = sum(POB.map(p => p.h)) / NPOB;
  const MS = { lista: [], ult: null, met: '' };
  const azar = k => Math.floor(Math.random() * k);
  function sinRep(desde, hasta, k) { const s = new Set(); while (s.size < k) s.add(desde + azar(hasta - desde)); return [...s]; }
  ACT.mSimple = () => tomar('Aleatorio simple', sinRep(0, NPOB, 40));
  ACT.mSist = () => { const r = azar(60); tomar(`Sistemático (k = 60, arranque ${r + 1})`, Array.from({ length: 40 }, (_, j) => r + 60 * j)); };
  ACT.mEstr = () => tomar('Estratificado (22 M + 18 V)', [...sinRep(0, NM, 22), ...sinRep(NM, NPOB, 18)]);
  ACT.m20 = () => { for (let j = 0; j < 20; j++) ACT.mSimple(); };
  ACT.mBorra = () => { MS.lista = []; MS.ult = null; muestR(); };
  function tomar(met, idx) { const xs = idx.map(i => POB[i].h), m = sum(xs) / xs.length; MS.lista.push(m); MS.ult = { met, xs, m, idx }; muestR(); }
  function muestR() {
    const el = $('#ax-muestreo'); if (!el) return;
    const W = 460, H = 120, l = 14, r = 14, x0 = 6.2, x1 = 7.4, sx = x => l + (Math.min(x1, Math.max(x0, x)) - x0) / (x1 - x0) * (W - l - r);
    let s = `<line x1="${l}" x2="${W - r}" y1="90" y2="90" stroke="#94a3b8"/>`;
    for (let v = 6.2; v <= 7.41; v += .2) s += `<line x1="${sx(v)}" x2="${sx(v)}" y1="90" y2="94" stroke="#64748b"/><text x="${sx(v)}" y="106" text-anchor="middle" font-size="11" fill="#475569">${g1(v)}</text>`;
    const cnt = {}; MS.lista.forEach((m, j) => { const b = Math.round(m * 50) / 50; cnt[b] = (cnt[b] || 0) + 1; s += `<circle cx="${sx(b)}" cy="${86 - (cnt[b] - 1) * 7}" r="3.4" fill="${j === MS.lista.length - 1 ? K.r : K.x}" opacity=".85"/>`; });
    s += `<line x1="${sx(MU)}" x2="${sx(MU)}" y1="14" y2="90" stroke="${K.m}" stroke-width="2.5" stroke-dasharray="5 3"/><text x="${sx(MU) + 4}" y="24" font-size="11" font-weight="800" fill="${K.m}">μ = ${g2(MU)} (población)</text>`;
    const u = MS.ult, L = MS.lista;
    const prom = L.length ? sum(L) / L.length : 0;
    el.innerHTML = `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis"><svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Medias de las muestras tomadas comparadas con la media de la población">${s}</svg></div></div><div class="col-lg-5">`
      + `<div class="d-flex flex-wrap gap-2 mb-2">${kpi('Población N', NPOB, K.n)}${kpi('μ (todos)', g2(MU), K.m)}${kpi('Muestras tomadas', L.length, K.x)}${u ? kpi('x̄ de la última', g2(u.m), K.r) : ''}${L.length > 1 ? kpi('Promedio de las x̄', g2(prom), K.d) : ''}</div>`
      + (u ? `<div class="small"><b>${u.met}</b>: alumnos n.º ${u.idx.slice(0, 8).map(i => i + 1).join(', ')}… → x̄ = <b style="color:${K.r}">${g2(u.m)}</b> h (diferencia con μ: ${g2(u.m - MU)} h).</div>` : '<div class="small text-muted">Pulsa un botón para tomar una muestra de 40 alumnos de la población ficticia.</div>') + '</div></div>';
  }
  RENDERS.push(muestR);

  /* ===================== Enfoque frecuencial: elegir alumnos al azar muchas veces ===================== */
  const FQ = { t: 0, e: 0, hist: [] };
  function elegir(k) { for (let j = 0; j < k; j++) { FQ.t++; if (ORD[azar(40)] >= 7) FQ.e++; if (FQ.t <= 20 || FQ.t % Math.ceil(FQ.t / 200) === 0) FQ.hist.push([FQ.t, FQ.e / FQ.t]); } frecR(); }
  ACT.fq1 = () => elegir(1); ACT.fq10 = () => elegir(10); ACT.fq100 = () => elegir(100); ACT.fq1000 = () => elegir(1000);
  ACT.fqB = () => { FQ.t = 0; FQ.e = 0; FQ.hist = []; frecR(); };
  function frecR() {
    const el = $('#ax-frec'); if (!el) return;
    const W = 460, H = 180, l = 34, r = 12, t = 12, b = 30, tmax = Math.max(10, FQ.t), sx = x => l + Math.log10(x) / Math.log10(tmax) * (W - l - r), sy = y => H - b - y * (H - t - b);
    let s = '';
    [0, .25, .5, .75, 1].forEach(v => { s += `<line x1="${l}" x2="${W - r}" y1="${sy(v)}" y2="${sy(v)}" stroke="#eef2f7"/><text x="${l - 5}" y="${sy(v) + 4}" text-anchor="end" font-size="10" fill="#64748b">${v}</text>`; });
    s += `<line x1="${l}" x2="${W - r}" y1="${sy(.475)}" y2="${sy(.475)}" stroke="${K.m}" stroke-width="2" stroke-dasharray="5 3"/><text x="${W - r}" y="${sy(.475) - 5}" text-anchor="end" font-size="11" font-weight="800" fill="${K.m}">clásica: 19/40 = 0.475</text>`;
    if (FQ.hist.length) s += `<polyline points="${FQ.hist.map(([x, y]) => sx(x).toFixed(1) + ',' + sy(y).toFixed(1)).join(' ')}" fill="none" stroke="${K.x}" stroke-width="2"/>`;
    [1, 10, 100, 1000, 10000].filter(v => v <= tmax).forEach(v => { s += `<text x="${sx(v)}" y="${H - b + 14}" text-anchor="middle" font-size="10" fill="#475569">${v}</text>`; });
    s += `<text x="${W - r}" y="${H - 2}" text-anchor="end" font-size="10" fill="#64748b">número de elecciones (escala logarítmica)</text>`;
    el.innerHTML = `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis"><svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frecuencia relativa de elegir a un alumno que durmió 7 horas o más">${s}</svg></div></div><div class="col-lg-5"><div class="d-flex flex-wrap gap-2 mb-2">${kpi('Elecciones', FQ.t, K.n)}${kpi('Con ≥ 7 h', FQ.e, K.m)}${kpi('Frecuencia relativa', FQ.t ? g(FQ.e / FQ.t) : '—', K.r)}</div><div class="small">Con pocas elecciones la frecuencia relativa brinca mucho; con miles se estabiliza cerca de la probabilidad clásica <b>19/40 = 0.475</b>. Por eso, cuando no se pueden contar casos, se estima la probabilidad con la frecuencia relativa de muchas repeticiones.</div></div></div>`;
  }
  RENDERS.push(frecR);

  /* ===================== Gráficas de la Unidad 1 (pestañas) ===================== */
  const GR = [['h', 'Histograma'], ['p', 'Polígono'], ['o', 'Ojiva'], ['b', 'Barras (turno)'], ['c', 'Circular (celular)'], ['t', 'Tallo y hoja']];
  let grA = 'h';
  const GTX = {
    h: 'Barras <b>pegadas</b> sobre las fronteras de clase: la variable es continua. La altura es la frecuencia f.',
    p: 'Une los puntos (marca de clase, f) y se cierra en el eje con una clase vacía a cada lado (4.0 y 10.3).',
    o: 'Frecuencia acumulada F en la frontera superior de cada clase. Sirve para leer cuántos alumnos durmieron menos de cierto valor.',
    b: 'Variable cualitativa: barras <b>separadas</b>; el orden de las categorías no importa.',
    c: 'Cada sector mide fr × 360°. Útil para mostrar partes de un todo con pocas categorías.',
    t: 'Cada tallo es la parte entera y cada hoja la décima: se ven la forma y todos los datos a la vez.'
  };
  function talloHoja() {
    const T = {}; ORD.forEach(v => { const t = Math.floor(v + 1e-9), h = Math.round((v - t) * 10); (T[t] = T[t] || []).push(h); });
    return `<div class="ax-th" role="img" aria-label="Diagrama de tallo y hoja de las horas de sueño">${Object.keys(T).map(t => `<div><b>${t}</b><span>${T[t].map((h, j) => `<i style="--i:${j}">${h}</i>`).join('')}</span><small>${T[t].length}</small></div>`).join('')}<div class="small text-muted mt-1">Clave: 6 | 5 = 6.5 horas</div></div>`;
  }
  function grafR() {
    const el = $('#ax-graf'); if (!el) return;
    const fig = grA === 'b' ? barrasCat([['Matutino', nM, K.x], ['Vespertino', nV, K.n]], { aria: 'Gráfica de barras: alumnos por turno', ym: 30 })
      : grA === 'c' ? pastel([['Usa celular', nA, K.r], ['No usa celular', nAc, K.m]], 'Gráfica circular: uso del celular en la cama')
        : grA === 't' ? talloHoja() : grafFrec(grA);
    el.innerHTML = `<div class="ax-tabs" role="tablist">${GR.map(([k, t]) => `<button type="button" role="tab" aria-selected="${k === grA}" class="${k === grA ? 'on' : ''}" data-a="grT" data-v="${k}">${t}</button>`).join('')}</div><div class="row g-3 mt-1"><div class="col-lg-8"><div class="ax-vis">${fig}</div></div><div class="col-lg-4"><div class="tip-box h-100" style="--c:#2f9e44"><b>¿Cómo se lee?</b><div class="small mt-1">${GTX[grA]}</div></div></div></div>`;
  }
  ACT.grT = el => { grA = el.dataset.v; grafR(); };
  RENDERS.push(grafR);

  /* ===================== Datos en bruto → ordenados ===================== */
  let ordenado = false;
  function brutoR() {
    const el = $('#ax-bruto'); if (!el) return;
    const lista = ordenado ? ORD.map((h, i) => ({ h, k: i + 1 })) : RAW.map((a, i) => ({ h: a.h, k: i + 1 }));
    el.innerHTML = `<div class="ax-chips">${lista.map((a, i) => `<span class="ax-chip on" style="--c:${a.h >= 7 ? K.m : K.x};--i:${i}"><small>${a.k}</small>${g1(a.h)}</span>`).join('')}</div>`
      + `<div class="ax-ley"><span style="--c:${K.x}">menos de 7 h</span><span style="--c:${K.m}">7 h o más</span></div>`
      + `<button type="button" class="btn btn-sm btn-dark rounded-pill mt-2" data-a="ordT"><i class="bi bi-sort-numeric-down me-1"></i>${ordenado ? 'Ver en el orden en que se capturaron' : 'Ordenar de menor a mayor'}</button>`;
  }
  ACT.ordT = () => { ordenado = !ordenado; brutoR(); };
  RENDERS.push(brutoR);

  /* ===================== Manual y formulario ===================== */
  MOTOR.manual = () => [
    { k: 'mue', cat: 'c', t: 'Población, muestra y muestreo', c: '#e8590c', def: 'Población: todos los elementos de interés (N). Muestra: la parte que se estudia (n). Parámetro (μ, σ) describe a la población; estadístico (x̄, s) a la muestra.', thm: ['El azar en la selección evita sesgos y produce variabilidad muestral: cada muestra da un x̄ distinto.'], f: ['k = \\frac{N}{n}', 'n_i = n \\cdot \\frac{N_i}{N}'], use: 'Sistemático: un elemento cada k. Estratificado proporcional: n_i alumnos de cada estrato.', ex: () => 'N = 2400, n = 40: k = 60; estratos 1320 M y 1080 V → 22 y 18 alumnos.' },
    { k: 'tab', cat: 'u1', t: 'Tabla de frecuencias agrupada', c: '#2f9e44', def: 'Organiza los datos en k clases de amplitud c con su frecuencia f, relativa fr = f/n y acumulada F.', thm: ['Σf = n y Σfr = 1.'], f: ['k = 1 + 3.322 \\, \\text{log}_{10} n', 'c = \\frac{R}{k} \\qquad m = \\frac{L_i + L_s}{2}'], use: 'Redondea k al entero y c hacia arriba a la precisión de los datos.', ex: () => 'n = 40: k = 6.32 → 6; c = 5/6 → 0.9.' },
    { k: 'tc', cat: 'u1', t: 'Media, mediana y moda', c: '#2f9e44', def: 'Medidas de tendencia central: el valor típico de los datos.', thm: ['La media se afecta por valores extremos; la mediana no.'], f: ['\\bar{x} = \\frac{\\sum x}{n}', 'Me = \\frac{x_{n/2} + x_{n/2 + 1}}{2} \\; (n \\text{ par})'], use: 'Ordena los datos antes de buscar la mediana.', ex: () => `x̄ = ${g(MED)}, Me = ${g(ME)}, Mo = ${g(MO)}.` },
    { k: 'disp', cat: 'u1', t: 'Varianza, desviación estándar y CV', c: '#2f9e44', def: 'Medidas de dispersión: qué tanto se alejan los datos de la media.', thm: ['Σ(x − x̄) = 0 siempre.', 'Muestra: se divide entre n − 1; población: entre N.'], f: ['s^2 = \\frac{\\sum (x - \\bar{x})^2}{n - 1} \\qquad s = \\sqrt{s^2}', 'CV = \\frac{s}{\\bar{x}} \\cdot 100'], use: 'El CV permite comparar dispersiones en unidades distintas.', ex: () => `s = ${g(SD)}, CV = ${g(CV * 100)} %.` },
    { k: 'pos', cat: 'u1', t: 'Cuartiles, percentiles y caja', c: '#2f9e44', def: 'Medidas de posición: dividen los datos ordenados en partes iguales.', thm: ['Atípico: menor que Q₁ − 1.5 RIC o mayor que Q₃ + 1.5 RIC.'], f: ['pos = p \\, (n + 1)', 'RIC = Q_3 - Q_1'], use: 'Interpola si la posición no es entera.', ex: () => `Q₁ = ${g(Q1.v)}, Q₃ = ${g(Q3.v)}, P₉₀ = ${g(P90.v)}.` },
    { k: 'agr', cat: 'u1', t: 'Medidas con datos agrupados', c: '#2f9e44', def: 'Estimaciones con la tabla de frecuencias, usando marcas de clase y fronteras.', thm: ['Mediana y moda se calculan con la frontera inferior L de su clase.'], f: ['\\bar{x} = \\frac{\\sum f m}{n} \\qquad Me = L + \\frac{n/2 - F_{ant}}{f} \\, c', 'Mo = L + \\frac{\\Delta_1}{\\Delta_1 + \\Delta_2} \\, c'], use: 'Δ₁ y Δ₂: diferencias de f con la clase anterior y la siguiente.', ex: () => `x̄ = ${g(MG)}, Me = ${g(MEG)}, Mo = ${g(MOG)}.` },
    { k: 'cont', cat: 'u2', t: 'Tabla de contingencia', c: '#1c7ed6', def: 'Cruza dos variables cualitativas; cada celda cuenta los casos con ambas características.', thm: ['Si no hay asociación, los porcentajes por fila son parecidos entre sí.'], f: ['\\% \\text{ fila} = \\frac{\\text{celda}}{\\text{total de la fila}} \\cdot 100'], use: 'Compara porcentajes por fila (o columna), no frecuencias absolutas.', ex: () => 'Con celular 33.33 % duerme ≥ 7 h; sin celular 68.75 %.' },
    { k: 'pear', cat: 'u2', t: 'Correlación de Pearson', c: '#1c7ed6', def: 'Mide la fuerza y el sentido de la relación lineal entre dos variables cuantitativas; −1 ≤ r ≤ 1.', thm: ['Correlación no implica causalidad.', 'r² es la proporción de la variación de y explicada por la recta.'], f: ['r = \\frac{\\sum (x - \\bar{x})(y - \\bar{y})}{\\sqrt{\\sum (x - \\bar{x})^2 \\sum (y - \\bar{y})^2}}', 'r = \\frac{n \\sum xy - \\sum x \\sum y}{\\sqrt{[n \\sum x^2 - (\\sum x)^2][n \\sum y^2 - (\\sum y)^2]}}'], use: '|r| ≥ 0.8 fuerte; 0.5 a 0.8 moderada; < 0.5 débil.', ex: () => `r = ${g(RR)}.` },
    { k: 'rec', cat: 'u2', t: 'Recta de regresión', c: '#1c7ed6', def: 'Recta de mínimos cuadrados que pasa por el centroide (x̄, ȳ).', thm: ['Solo se predice dentro del rango de x observado.'], f: ['b = \\frac{\\sum (x - \\bar{x})(y - \\bar{y})}{\\sum (x - \\bar{x})^2} \\qquad a = \\bar{y} - b \\bar{x}', '\\hat{y} = a + b x'], use: 'b es el cambio promedio de y por cada unidad de x.', ex: () => `ŷ = ${g(AA)} + ${g(BB)}x.` },
    { k: 'enf', cat: 'u3', t: 'Enfoques de la probabilidad', c: '#7048e8', def: 'Clásico (casos favorables entre posibles, si son equiprobables), frecuencial (frecuencia relativa tras muchas repeticiones) y subjetivo (grado de creencia).', thm: ['Ley de los grandes números: la frecuencia relativa se acerca a la probabilidad al repetir muchas veces.', 'Axiomas: 0 ≤ P(E) ≤ 1 y P(S) = 1.'], f: ['P(E) = \\frac{\\text{casos favorables}}{\\text{casos posibles}}', 'P(E) \\approx \\frac{f}{n}'], use: 'El clásico exige resultados equiprobables.', ex: () => 'P(≥ 7 h) = 19/40 = 0.475.' },
    { k: 'ev', cat: 'u3', t: 'Regla de la suma y complemento', c: '#7048e8', def: 'Probabilidad de la unión y del evento contrario.', thm: ['Si A y B son mutuamente excluyentes, P(A ∩ B) = 0.'], f: ['P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', "P(A') = 1 - P(A)"], use: 'Resta la intersección para no contarla dos veces.', ex: () => 'P(A ∪ B) = 0.6 + 0.475 − 0.2 = 0.875.' },
    { k: 'cond', cat: 'u3', t: 'Condicional, multiplicación e independencia', c: '#7048e8', def: 'P(B | A) es la probabilidad de B sabiendo que ocurrió A.', thm: ['A y B son independientes si P(A ∩ B) = P(A) P(B), es decir, si P(B | A) = P(B).'], f: ['P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}', 'P(A \\cap B) = P(A) \\, P(B \\mid A)'], use: 'Sin reemplazo, la segunda probabilidad cambia (condicional).', ex: () => 'P(B | A) = 8/24 = 0.3333 ≠ P(B) = 0.475: dependientes.' }
  ];
})();
