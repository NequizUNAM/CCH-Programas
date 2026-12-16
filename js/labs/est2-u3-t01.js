/* EST2-U3-T01 · Tipos de inferencias estadísticas. Usa js/labs/est/motor-est.js. */
(() => {
  MOTOR.clave = 'est2-31';
  /* ===================== 1. Esquema animado ===================== */
  const TI = { v: '' };
  function s1R() {
    const on = k => !TI.v || TI.v === k, box = (x, y, w, h, c, t, s, k) => `<g opacity="${on(k) ? 1 : .25}" style="transition:opacity .4s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${c}" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + 22}" text-anchor="middle" font-size="13" font-weight="800" fill="${c}">${t}</text>${s.map((l, i) => `<text x="${x + w / 2}" y="${y + 40 + i * 15}" text-anchor="middle" font-size="11" fill="#334155">${l}</text>`).join('')}</g>`;
    const fl = (x1, y1, x2, y2, c, k) => `<line class="${TI.v === k || !k ? 'est-draw' : ''}" pathLength="1" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" marker-end="url(#ar-${c.slice(1)})" opacity="${on(k) ? 1 : .25}"/>`;
    const mk = c => `<marker id="ar-${c.slice(1)}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`;
    let s = `<svg class="ch" viewBox="0 0 600 330" role="img" aria-label="Esquema de la inferencia estadística"><defs>${mk('#334155')}${mk('#1c7ed6')}${mk('#e03131')}</defs>`;
    s += box(10, 10, 170, 80, '#2f9e44', 'Población', ['parámetro desconocido', 'μ o p'], '') + box(215, 10, 170, 80, '#334155', 'Muestra aleatoria', ['tamaño n', 'se observa'], '') + box(420, 10, 170, 80, '#7048e8', 'Estadístico', ['x̄ o p̂', 'se calcula'], '');
    s += fl(180, 50, 213, 50, '#334155', '') + fl(385, 50, 418, 50, '#334155', '');
    s += box(40, 190, 250, 130, '#1c7ed6', 'Estimación', ['¿Cuánto vale el parámetro?', 'Puntual: μ ≈ x̄, p ≈ p̂', 'Por intervalo: x̄ ± E', 'con un nivel de confianza'], 'e');
    s += box(310, 190, 250, 130, '#e03131', 'Contraste de hipótesis', ['¿Es cierta una afirmación?', 'H₀: μ = μ₀ contra H₁', 'Se decide: rechazar o no H₀', 'con un nivel de significancia α'], 'c');
    s += fl(470, 92, 170, 186, '#1c7ed6', 'e') + fl(505, 92, 435, 186, '#e03131', 'c');
    s += `<text x="300" y="150" text-anchor="middle" font-size="11.5" font-weight="700" fill="#64748b">inferencia: de la muestra a la población</text></svg>`;
    $('#ti-esq').innerHTML = s;
    $('#ti-info').innerHTML = TI.v === 'e' ? '<b style="color:#1c7ed6">Estimación.</b> No hay una afirmación previa: se quiere conocer el valor del parámetro. Ejemplo: «¿Cuántas horas duermen en promedio los alumnos?» → x̄ = 6.4 h y un intervalo de 6.1 a 6.7 h con 95 % de confianza.'
      : TI.v === 'c' ? '<b style="color:#e03131">Contraste.</b> Hay una afirmación sobre el parámetro y se revisa si los datos la contradicen. Ejemplo: «Una envasadora afirma que sus botellas tienen 500 ml en promedio» → H₀: μ = 500 contra H₁: μ &lt; 500.'
      : 'Toca una ruta para resaltarla. En ambas se parte de una <b>muestra aleatoria</b> y se usa la distribución muestral del estimador (TLC).';
  }
  ACT.tiV = el => { TI.v = TI.v === el.dataset.v ? '' : el.dataset.v; s1R(); };
  RENDERS.push(s1R);

  /* ===================== 2. Clasificador ===================== */
  const EC = [
    ['¿Qué porcentaje de los alumnos del plantel tiene un trabajo de medio tiempo?', 'e', 'p', 'No hay afirmación previa: se quiere estimar una proporción.'],
    ['Un fabricante asegura que sus pilas duran en promedio 20 horas. ¿Duran menos?', 'c', 'mu', 'Hay una afirmación (μ = 20 h) que se pone a prueba; la duración es cuantitativa.'],
    ['¿Cuál es el gasto medio semanal en transporte de las familias de la colonia?', 'e', 'mu', 'Se busca el valor de una media.'],
    ['El año pasado el 15 % de los alumnos reprobó Estadística. ¿Cambió este año?', 'c', 'p', 'Se contrasta p = 0.15 contra p ≠ 0.15.'],
    ['Una campaña dice que el 70 % de los jóvenes usa redes sociales más de 3 horas diarias. ¿Es cierto?', 'c', 'p', 'Se pone a prueba la afirmación p = 0.70.'],
    ['¿Cuántos minutos tarda en promedio un alumno en llegar al plantel?', 'e', 'mu', 'Estimación de una media (puntual y por intervalo).']
  ], ER = {};
  function s2R() {
    $('#ec-quiz').innerHTML = EC.map((q, i) => { const r = ER[i] || {}, done = r.t && r.p, ok = r.t === q[1] && r.p === q[2];
      const b = (g, v, l, c) => `<button type="button" class="est-opt ${r[g] === undefined ? '' : r[g] === v ? (v === (g === 't' ? q[1] : q[2]) ? 'ok' : 'mal') : done && v === (g === 't' ? q[1] : q[2]) ? 'ok' : ''}" style="--c:${c}" data-a="ecA" data-i="${i}" data-g="${g}" data-v="${v}">${l}</button>`;
      return `<div class="col-md-6"><div class="est-q ${done ? (ok ? 'ok' : 'mal') : ''}" style="--c:${['#1c7ed6', '#e03131', '#2f9e44', '#7048e8', '#e8590c', '#0c8599'][i]}"><div class="small fw-bold mb-2">${i + 1}. ${q[0]}</div><div class="d-flex flex-wrap gap-1 mb-1">${b('t', 'e', 'Estimación', '#1c7ed6')}${b('t', 'c', 'Contraste', '#e03131')}</div><div class="d-flex flex-wrap gap-1">${b('p', 'mu', 'Media μ', '#2f9e44')}${b('p', 'p', 'Proporción p', '#e8590c')}</div>${done ? `<div class="fb">${q[3]}</div>` : ''}</div></div>`; }).join('');
    const t = Object.keys(ER).filter(i => ER[i].t && ER[i].p), ok = t.filter(i => ER[i].t === EC[i][1] && ER[i].p === EC[i][2]).length;
    $('#ec-score').innerHTML = t.length ? `Aciertos completos: <span style="color:#e03131">${ok} de ${t.length}</span>` : '';
  }
  ACT.ecA = el => { const i = el.dataset.i; ER[i] = ER[i] || {}; ER[i][el.dataset.g] = el.dataset.v; s2R(); };
  RENDERS.push(s2R);

  /* ===================== 3. Un estudio, dos inferencias ===================== */
  const UN = { x: 49, n: 64 };
  function s3R() {
    const { x, n } = UN, s = 16, se = s / Math.sqrt(n), z = 1.96, E = z * se, zc = z2((x - 45) / se), pv = 2 * (1 - PhiT(Math.abs(zc)));
    $('#un-xv').textContent = x; $('#un-nv').textContent = n;
    $('#un-est').innerHTML = `<div class="small">Puntual: μ ≈ x̄ = <b>${x}</b> min.</div><div class="small">Intervalo del 95 %: ${fi(`${x} \\pm 1.96 \\cdot \\frac{16}{\\sqrt{${n}}}`)}</div>` + ans(`${(x - E).toFixed(2)} a ${(x + E).toFixed(2)} min`) + `<div class="small text-muted mt-1">Con 95 % de confianza, el traslado medio de todos los alumnos está en ese intervalo.</div>`;
    const rech = pv <= .05;
    $('#un-con').innerHTML = `<div class="small">H₀: μ = 45 contra H₁: μ ≠ 45, α = 0.05.</div><div class="small">${fi(`z = \\frac{${x} - 45}{16 / \\sqrt{${n}}} = ${nf(zc.toFixed(2))}`)}; valor p = ${f4(pv)}.</div>` + ans(rech ? 'Se rechaza H₀' : 'No se rechaza H₀') + `<div class="small text-muted mt-1">${rech ? 'Hay evidencia de que el traslado medio no es de 45 min.' : 'Los datos son compatibles con 45 min.'} ${(45 < x - E || 45 > x + E) === rech ? 'Coincide con el intervalo: 45 ' + (rech ? 'queda fuera' : 'queda dentro') + ' de él.' : ''}</div>`;
    math($('#un-est')); math($('#un-con'));
  }
  INP.unX = el => { UN.x = +el.value; s3R(); }; INP.unN = el => { UN.n = +el.value; s3R(); };
  RENDERS.push(s3R);

  MOTOR.manual = () => [
    { k: 'inf', t: 'Inferencia estadística', c: '#7048e8', def: 'Procedimientos para obtener conclusiones sobre parámetros de una población a partir de una muestra aleatoria, midiendo la incertidumbre con probabilidad.', thm: ['<b>Estimación:</b> puntual (un valor) o por intervalo (rango con un nivel de confianza).', '<b>Contraste de hipótesis:</b> decide si los datos contradicen una afirmación sobre el parámetro, con un nivel de significancia α.', 'Un intervalo del 95 % y un contraste bilateral con α = 0.05 llevan a la misma decisión.'], f: [], use: 'Si la pregunta es «¿cuánto?», estima; si hay una afirmación que revisar, contrasta.', ex: () => '«¿Cuánto tardan en promedio?» → estimación. «¿Tardan más de 45 min?» → contraste.' }
  ];
})();
