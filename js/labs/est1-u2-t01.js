/* EST1-U2-T01 · Correlación entre dos variables estadísticas. Usa js/labs/est/motor-est.js.
   Datos reales: faithful y mtcars (paquete datasets de R) y Titanic (Dawson, 1995). */
const EST_BIV = {"faithful":[[3.6,79],[1.8,54],[3.333,74],[2.283,62],[4.533,85],[2.883,55],[4.7,88],[3.6,85],[1.95,51],[4.35,85],[1.833,54],[3.917,84],[4.2,78],[1.75,47],[4.7,83],[2.167,52],[1.75,62],[4.8,84],[1.6,52],[4.25,79],[1.8,51],[1.75,47],[3.45,78],[3.067,69],[4.533,74],[3.6,83],[1.967,55],[4.083,76],[3.85,78],[4.433,79],[4.3,73],[4.467,77],[3.367,66],[4.033,80],[3.833,74],[2.017,52],[1.867,48],[4.833,80],[1.833,59],[4.783,90],[4.35,80],[1.883,58],[4.567,84],[1.75,58],[4.533,73],[3.317,83],[3.833,64],[2.1,53],[4.633,82],[2.0,59],[4.8,75],[4.716,90],[1.833,54],[4.833,80],[1.733,54],[4.883,83],[3.717,71],[1.667,64],[4.567,77],[4.317,81],[2.233,59],[4.5,84],[1.75,48],[4.8,82],[1.817,60],[4.4,92],[4.167,78],[4.7,78],[2.067,65],[4.7,73],[4.033,82],[1.967,56],[4.5,79],[4.0,71],[1.983,62],[5.067,76],[2.017,60],[4.567,78],[3.883,76],[3.6,83],[4.133,75],[4.333,82],[4.1,70],[2.633,65],[4.067,73],[4.933,88],[3.95,76],[4.517,80],[2.167,48],[4.0,86],[2.2,60],[4.333,90],[1.867,50],[4.817,78],[1.833,63],[4.3,72],[4.667,84],[3.75,75],[1.867,51],[4.9,82],[2.483,62],[4.367,88],[2.1,49],[4.5,83],[4.05,81],[1.867,47],[4.7,84],[1.783,52],[4.85,86],[3.683,81],[4.733,75],[2.3,59],[4.9,89],[4.417,79],[1.7,59],[4.633,81],[2.317,50],[4.6,85],[1.817,59],[4.417,87],[2.617,53],[4.067,69],[4.25,77],[1.967,56],[4.6,88],[3.767,81],[1.917,45],[4.5,82],[2.267,55],[4.65,90],[1.867,45],[4.167,83],[2.8,56],[4.333,89],[1.833,46],[4.383,82],[1.883,51],[4.933,86],[2.033,53],[3.733,79],[4.233,81],[2.233,60],[4.533,82],[4.817,77],[4.333,76],[1.983,59],[4.633,80],[2.017,49],[5.1,96],[1.8,53],[5.033,77],[4.0,77],[2.4,65],[4.6,81],[3.567,71],[4.0,70],[4.5,81],[4.083,93],[1.8,53],[3.967,89],[2.2,45],[4.15,86],[2.0,58],[3.833,78],[3.5,66],[4.583,76],[2.367,63],[5.0,88],[1.933,52],[4.617,93],[1.917,49],[2.083,57],[4.583,77],[3.333,68],[4.167,81],[4.333,81],[4.5,73],[2.417,50],[4.0,85],[4.167,74],[1.883,55],[4.583,77],[4.25,83],[3.767,83],[2.033,51],[4.433,78],[4.083,84],[1.833,46],[4.417,83],[2.183,55],[4.8,81],[1.833,57],[4.8,76],[4.1,84],[3.966,77],[4.233,81],[3.5,87],[4.366,77],[2.25,51],[4.667,78],[2.1,60],[4.35,82],[4.133,91],[1.867,53],[4.6,78],[1.783,46],[4.367,77],[3.85,84],[1.933,49],[4.5,83],[2.383,71],[4.7,80],[1.867,49],[3.833,75],[3.417,64],[4.233,76],[2.4,53],[4.8,94],[2.0,55],[4.15,76],[1.867,50],[4.267,82],[1.75,54],[4.483,75],[4.0,78],[4.117,79],[4.083,78],[4.267,78],[3.917,70],[4.55,79],[4.083,70],[2.417,54],[4.183,86],[2.217,50],[4.45,90],[1.883,54],[1.85,54],[4.283,77],[3.95,79],[2.333,64],[4.15,75],[2.35,47],[4.933,86],[2.9,63],[4.583,85],[3.833,82],[2.083,57],[4.367,82],[2.133,67],[4.35,74],[2.2,54],[4.45,83],[3.567,73],[4.5,73],[4.15,88],[3.817,80],[3.917,71],[4.45,83],[2.0,56],[4.283,79],[4.767,78],[4.533,84],[1.85,58],[4.25,83],[1.983,43],[2.25,60],[4.75,75],[4.117,81],[2.15,46],[4.417,90],[1.817,46],[4.467,74]],"mtcars":[["Mazda RX4",2.62,21.0,1,6,110],["Mazda RX4 Wag",2.875,21.0,1,6,110],["Datsun 710",2.32,22.8,1,4,93],["Hornet 4 Drive",3.215,21.4,0,6,110],["Hornet Sportabout",3.44,18.7,0,8,175],["Valiant",3.46,18.1,0,6,105],["Duster 360",3.57,14.3,0,8,245],["Merc 240D",3.19,24.4,0,4,62],["Merc 230",3.15,22.8,0,4,95],["Merc 280",3.44,19.2,0,6,123],["Merc 280C",3.44,17.8,0,6,123],["Merc 450SE",4.07,16.4,0,8,180],["Merc 450SL",3.73,17.3,0,8,180],["Merc 450SLC",3.78,15.2,0,8,180],["Cadillac Fleetwood",5.25,10.4,0,8,205],["Lincoln Continental",5.424,10.4,0,8,215],["Chrysler Imperial",5.345,14.7,0,8,230],["Fiat 128",2.2,32.4,1,4,66],["Honda Civic",1.615,30.4,1,4,52],["Toyota Corolla",1.835,33.9,1,4,65],["Toyota Corona",2.465,21.5,0,4,97],["Dodge Challenger",3.52,15.5,0,8,150],["AMC Javelin",3.435,15.2,0,8,150],["Camaro Z28",3.84,13.3,0,8,245],["Pontiac Firebird",3.845,19.2,0,8,175],["Fiat X1-9",1.935,27.3,1,4,66],["Porsche 914-2",2.14,26.0,1,4,91],["Lotus Europa",1.513,30.4,1,4,113],["Ford Pantera L",3.17,15.8,1,8,264],["Ferrari Dino",2.77,19.7,1,6,175],["Maserati Bora",3.57,15.0,1,8,335],["Volvo 142E",2.78,21.4,1,4,109]]};
(() => {
  MOTOR.clave = 'est1-21';
  const KM = 0.425144, TON = 0.453592;   /* 1 mpg = 0.425144 km/L · 1000 lb = 0.453592 t */
  const gei = EST_BIV.faithful.map(r => ({ x: r[0], y: r[1] }));
  const aut = EST_BIV.mtcars.map(r => ({ nom: r[0], x: +(r[1] * TON).toFixed(3), y: +(r[2] * KM).toFixed(2), am: r[3] }));
  const TIT = { filas: ['1.ª clase', '2.ª clase', '3.ª clase', 'Tripulación'], cols: ['Sobrevivió', 'No sobrevivió'], n: [[203, 122], [118, 167], [178, 528], [212, 673]] };
  const DS = [
    { k: 'gei', t: 'Géiser Old Faithful', c: '#1c7ed6', vx: ['Duración de la erupción', 'min', 'cuantitativa continua'], vy: ['Espera hasta la siguiente', 'min', 'cuantitativa continua'],
      desc: '272 erupciones del géiser Old Faithful (Parque Nacional Yellowstone, EUA). En cada erupción se midió cuánto duró y cuánto tiempo pasó hasta la siguiente.' },
    { k: 'aut', t: 'Peso y rendimiento de autos', c: '#e8590c', vx: ['Peso del auto', 't', 'cuantitativa continua'], vy: ['Rendimiento', 'km/L', 'cuantitativa continua'],
      desc: '32 modelos de automóvil probados por la revista <i>Motor Trend</i> (1974). Se convirtieron libras a toneladas y millas por galón a km/L.' },
    { k: 'tra', t: 'Transmisión y rendimiento', c: '#2f9e44', vx: ['Transmisión', '', 'cualitativa nominal'], vy: ['Rendimiento', 'km/L', 'cuantitativa continua'],
      desc: 'Los mismos 32 autos, ahora según su tipo de transmisión (automática o manual).' },
    { k: 'tit', t: 'Clase y supervivencia (Titanic)', c: '#7048e8', vx: ['Clase en que viajaba', '', 'cualitativa ordinal'], vy: ['¿Sobrevivió?', '', 'cualitativa nominal'],
      desc: 'Las 2 201 personas a bordo del Titanic (1912), según su clase y si sobrevivieron al naufragio (Dawson, 1995).' }
  ];
  const S = { ds: 0, cv: 0 };
  const tipoC = t => t.startsWith('cuanti') ? '#1c7ed6' : '#c2255c';

  /* ===================== 1. Datos bivariados ===================== */
  function s1R() {
    const d = DS[S.ds];
    $('#bv-tabs').innerHTML = DS.map((x, i) => `<button style="--c:${x.c}" class="${i === S.ds ? 'on' : ''}" data-a="bvT" data-v="${i}">${x.t}</button>`).join('');
    $('#bv-desc').innerHTML = `<b>${d.t}.</b> ${d.desc}`;
    $('#bv-tipos').innerHTML = [d.vx, d.vy].map((v, i) => `<span class="pill" style="--c:${tipoC(v[2])}">${i ? 'y' : 'x'}: ${v[0]}${v[1] ? ' (' + v[1] + ')' : ''} · ${v[2]}</span>`).join('');
    let h = `<thead><tr><th>Elemento</th><th class="hf">${d.vx[0]}</th><th style="background:#e8590c">${d.vy[0]}</th>${d.k === 'tit' ? '<th>Personas</th>' : ''}</tr></thead><tbody>`, n;
    if (d.k === 'gei') { h += gei.slice(0, 8).map((r, i) => `<tr><td>Erupción ${i + 1}</td><td class="cf">${r.x}</td><td style="color:#e8590c;font-weight:700">${r.y}</td></tr>`).join(''); n = 272; }
    else if (d.k === 'tit') { h += TIT.filas.flatMap((f, i) => TIT.cols.map((c, j) => `<tr><td>Grupo ${i * 2 + j + 1}</td><td class="cf">${f}</td><td style="color:#e8590c;font-weight:700">${c}</td><td>${TIT.n[i][j]}</td></tr>`)).join(''); n = 2201; }
    else { h += aut.slice(0, 8).map(r => `<tr><td>${escH(r.nom)}</td><td class="cf">${d.k === 'aut' ? r.x : r.am ? 'Manual' : 'Automática'}</td><td style="color:#e8590c;font-weight:700">${r.y}</td></tr>`).join(''); n = 32; }
    $('#bv-tbl').innerHTML = h + '</tbody>';
    $('#bv-n').innerHTML = d.k === 'tit' ? 'Forma resumida: cada combinación de categorías con su número de personas (en total 2 201 filas, una por persona).' : `Primeras 8 de ${n} filas. Cada fila es un elemento con su pareja (x, y).`;
  }
  ACT.bvT = el => { S.ds = +el.dataset.v; S.cv = S.ds; s1R(); s2R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Covariación según el tipo ===================== */
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const pear = (xs, ys) => { const mx = mean(xs), my = mean(ys); let a = 0, b = 0, c = 0; xs.forEach((x, i) => { a += (x - mx) * (ys[i] - my); b += (x - mx) ** 2; c += (ys[i] - my) ** 2; }); return a / Math.sqrt(b * c); };
  function disp(pts, d, col) {
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y), mx = mean(xs), my = mean(ys);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), px = (x1 - x0) * .06, py = (y1 - y0) * .08;
    const c = CH({ x0: x0 - px, x1: x1 + px, y1: 1, H: 300, l: 50 }), sy = y => c.sy((y - (y0 - py)) / (y1 - y0 + 2 * py));
    let s = c.axis(tickSet(x0 - px, x1 + px, niceStep(x1 - x0, 8)), v => +v.toFixed(2));
    tickSet(y0 - py, y1 + py, niceStep(y1 - y0, 6)).forEach(v => { s += `<line class="grd" x1="${c.l}" x2="${c.W - c.r}" y1="${sy(v)}" y2="${sy(v)}"/><text class="axy" x="${c.l - 6}" y="${sy(v) + 4}">${+v.toFixed(2)}</text>`; });
    s += `<rect x="${c.sx(mx)}" y="${c.t}" width="${c.W - c.r - c.sx(mx)}" height="${sy(my) - c.t}" fill="#2f9e44" opacity=".06"/><rect x="${c.l}" y="${sy(my)}" width="${c.sx(mx) - c.l}" height="${c.sy(0) - sy(my)}" fill="#2f9e44" opacity=".06"/>`;
    s += `<line x1="${c.sx(mx)}" x2="${c.sx(mx)}" y1="${c.t}" y2="${c.sy(0)}" stroke="#e03131" stroke-dasharray="5 4"/><line x1="${c.l}" x2="${c.W - c.r}" y1="${sy(my)}" y2="${sy(my)}" stroke="#e03131" stroke-dasharray="5 4"/>`;
    s += pts.map((p, i) => `<circle class="est-drop" style="--d:${(i * 2 / pts.length).toFixed(3)}s" cx="${c.sx(p.x).toFixed(1)}" cy="${sy(p.y).toFixed(1)}" r="${pts.length > 100 ? 3.4 : 5}" fill="${col}" opacity=".75"><title>(${p.x}, ${p.y})${p.nom ? ' ' + escH(p.nom) : ''}</title></circle>`).join('');
    s += c.txt(c.W - c.r, c.H - 4, `${d.vx[0]} (${d.vx[1]})`, 'cap s', 'end') + c.txt(c.l + 4, c.t + 10, `${d.vy[0]} (${d.vy[1]})`, 'cap s', 'start') + c.txt(c.sx(mx) + 4, c.t + 24, 'x̄', 'cap', 'start').replace('class="cap"', 'class="cap" fill="#e03131"');
    const q13 = pts.filter(p => (p.x - mx) * (p.y - my) > 0).length;
    return { svg: c.svg(s), mx, my, r: pear(xs, ys), q13, q24: pts.length - q13 };
  }
  function s2R() {
    const d = DS[S.cv];
    $('#cv-tabs').innerHTML = DS.map((x, i) => `<button style="--c:${x.c}" class="${i === S.cv ? 'on' : ''}" data-a="cvT" data-v="${i}">${x.t}</button>`).join('');
    if (d.k === 'gei' || d.k === 'aut') {
      const g = disp(d.k === 'gei' ? gei : aut, d, d.c); $('#cv-chart').innerHTML = g.svg;
      $('#cv-kpi').innerHTML = kpi('Cuadrantes I y III', g.q13, '#2f9e44') + kpi('Cuadrantes II y IV', g.q24, '#e03131', 1) + kpi('r (Pearson)', g.r.toFixed(4), '#7048e8', 2);
      $('#cv-info').innerHTML = `<b>Diagrama de dispersión</b> (dos cuantitativas). Las líneas rojas pasan por las medias. ${g.r > 0 ? `La mayoría de los puntos está en los cuadrantes I y III (sombreados): cuando una variable está arriba de su media, la otra también tiende a estarlo. Relación <b>positiva</b>${d.k === 'gei' ? ': erupciones más largas van seguidas de esperas más largas. Se ven dos grupos (erupciones cortas y largas).' : '.'}` : `La mayoría de los puntos está en los cuadrantes II y IV: cuando el peso es mayor que el promedio, el rendimiento tiende a ser menor. Relación <b>negativa</b>: los autos más pesados recorren menos kilómetros por litro.`} <span class="text-muted">El coeficiente r se estudia en la temática 2.3.</span>`;
    } else if (d.k === 'tra') {
      const G = [['Automática', 0, '#1c7ed6'], ['Manual', 1, '#e8590c']], ys = aut.map(a => a.y), y0 = Math.min(...ys) - .5, y1 = Math.max(...ys) + .5;
      const c = CH({ x0: y0, x1: y1, y1: 1, H: 250, l: 90 }); let s = c.axis(tickSet(y0, y1, 1), v => v), med = [];
      G.forEach((g, gi) => { const v = aut.filter(a => a.am === g[1]).map(a => a.y), m = mean(v), yy = c.t + 45 + gi * 85; med.push([g[0], m, v.length]);
        s += `<text x="${c.l - 8}" y="${yy + 4}" text-anchor="end" font-size="12" font-weight="800" fill="${g[2]}">${g[0]}</text><line x1="${c.l}" x2="${c.W - c.r}" y1="${yy}" y2="${yy}" stroke="#e2e8f0"/>`;
        const cnt = {}; v.sort((a, b) => a - b).forEach((x, i) => { const b = Math.round(x * 2); cnt[b] = (cnt[b] || 0) + 1; s += `<circle class="est-drop" style="--d:${(i * .05 + gi * .4).toFixed(2)}s" cx="${c.sx(x)}" cy="${yy - (cnt[b] - 1) * 10}" r="5" fill="${g[2]}" opacity=".8"/>`; });
        s += `<path d="M${c.sx(m)} ${yy + 10} l-6 10 h12z" fill="#e03131"/><text x="${c.sx(m)}" y="${yy + 34}" text-anchor="middle" font-size="11" font-weight="800" fill="#e03131">x̄ = ${m.toFixed(2)}</text>`; });
      $('#cv-chart').innerHTML = c.svg(s + c.txt(c.W - c.r, c.H - 4, 'Rendimiento (km/L)', 'cap s', 'end'));
      $('#cv-kpi').innerHTML = med.map((m, i) => kpi(`x̄ ${m[0]} (n=${m[2]})`, m[1].toFixed(2) + ' km/L', i ? '#e8590c' : '#1c7ed6', i)).join('');
      $('#cv-info').innerHTML = `<b>Gráficas de puntos por grupo</b> (cualitativa y cuantitativa). Los autos manuales de esta muestra rinden en promedio ${(med[1][1] - med[0][1]).toFixed(2)} km/L más que los automáticos: el rendimiento <b>cambia según el grupo</b>, así que las variables están relacionadas. <span class="text-muted">Ojo: en esta muestra los autos manuales también son más ligeros (peso medio 1.09 t contra 1.71 t): el peso es una tercera variable que influye.</span>`;
    } else {
      const c = CH({ x0: 0, x1: 4, y1: 1, H: 260, l: 44 }); let s = c.yax([0, .25, .5, .75, 1], v => (v * 100) + ' %');
      TIT.filas.forEach((f, i) => { const tot = TIT.n[i][0] + TIT.n[i][1], ps = TIT.n[i][0] / tot, x = c.sx(i + .18), w = c.sx(i + .82) - x;
        s += `<rect class="est-grow" style="--d:${i * .12}s" x="${x}" y="${c.sy(1)}" width="${w}" height="${c.sy(0) - c.sy(1)}" fill="#ffc9c9"/><rect class="est-grow" style="--d:${i * .12}s" x="${x}" y="${c.sy(ps)}" width="${w}" height="${c.sy(0) - c.sy(ps)}" fill="#2f9e44"/>`
          + `<text x="${x + w / 2}" y="${c.sy(ps) + 16}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">${(ps * 100).toFixed(1)} %</text><text x="${x + w / 2}" y="${c.sy(0) + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#334155">${f}</text>`; });
      $('#cv-chart').innerHTML = c.svg(s);
      $('#cv-kpi').innerHTML = kpi('Sobrevivió (total)', '711 de 2 201', '#2f9e44') + kpi('Porcentaje general', (711 / 2201 * 100).toFixed(1) + ' %', '#e03131', 1);
      $('#cv-info').innerHTML = '<b>Barras con subdivisiones</b> (dos cualitativas). La parte verde es el porcentaje que sobrevivió en cada clase: 62.5 % en primera contra 25.2 % en tercera. Como los porcentajes <b>cambian mucho de un grupo a otro</b>, la clase y la supervivencia están relacionadas. Se estudia a fondo en la temática 2.2.';
    }
  }
  ACT.cvT = el => { S.cv = +el.dataset.v; s2R(); };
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
