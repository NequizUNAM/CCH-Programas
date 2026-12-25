/* EST1-U3-T04 · Probabilidad condicional e independencia: secciones agregadas a la app «Probabilidad».
   sVP  Venn a fondo: del lenguaje al símbolo (∪ = «o», ∩ = «y», ′ = «no»), Venn con probabilidades por regiones
        (se construye de adentro hacia afuera) y los ejercicios del profesor (hombres y biología, caballos, deportes).
   sEJ  Ejercicios de repaso con figuras SVG animadas (tetraedros, drogas, comité). Inician colapsados (README §9.3);
        el árbol, el espacio muestral y el Venn van dentro de la solución, con el árbol colapsado al inicio del planteamiento.
   s3   El diagrama de árbol de la app inicia colapsado.
   Nada se guarda en localStorage (README: solo los ejemplos). */
(function () {
  'use strict';
  const $ = s => document.querySelector(s), X = window.EX;
  if (!$('#sVP') || !X) return;
  const quieto = () => document.body.classList.contains('no-anim') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const d2 = x => X.r(Math.round(x * 1e9) / 1e9), pc = x => X.f(Math.round(x * 1e5) / 1e3, 1).replace(/\.0$/, '');
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  /* fracción apilada, su forma simplificada (si cambia) y su decimal (Regla 10.2) */
  const FR = (m, n) => { const g = gcd(m, n) || 1; return `\\frac{${m}}{${n}}` + (m && g > 1 ? ` = \\frac{${m / g}}{${n / g}}` : '') + (m ? ` \\approx ${d2(m / n)}` : ' = 0'); };
  const rnd = n => Math.floor(Math.random() * n);
  let uid = 0;

  /* =================== diagrama de Venn genérico ===================
     Cada región es «dentro de estos círculos y fuera de los demás»: clipPath anidados para la intersección y una
     máscara que borra los círculos excluidos. Así cualquier región (incluso una media luna) se puede sombrear sola. */
  function venn(o) {
    const id = 'u34v' + (++uid), S = o.sets, k = S.length, W = o.W, H = o.H;
    const den = (i, x, y) => (x - S[i].x) ** 2 + (y - S[i].y) ** 2 <= S[i].r ** 2;
    const acc = Array.from({ length: 1 << k }, () => [0, 0, 0]);
    for (let y = 12; y < H - 10; y += 3) for (let x = 12; x < W - 10; x += 3) { let m = 0; for (let i = 0; i < k; i++) if (den(i, x, y)) m |= 1 << i; const a = acc[m]; a[0] += x; a[1] += y; a[2]++; }
    let defs = S.map((s, i) => `<clipPath id="${id}c${i}"><circle cx="${s.x}" cy="${s.y}" r="${s.r}"/></clipPath>`).join(''), regs = '', labs = '';
    acc.forEach((a, m) => {
      if (!a[2]) return;
      defs += `<mask id="${id}m${m}" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="#fff"/>${S.map((s, i) => m & (1 << i) ? '' : `<circle cx="${s.x}" cy="${s.y}" r="${s.r}" fill="#000"/>`).join('')}</mask>`;
      let g = `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="14"/>`;
      S.forEach((s, i) => { if (m & (1 << i)) g = `<g clip-path="url(#${id}c${i})">${g}</g>`; });
      regs += `<g class="u34-rg" data-r="${m}" mask="url(#${id}m${m})">${g}</g>`;
      const p = m === 0 && o.out ? o.out : [a[0] / a[2], a[1] / a[2]];
      labs += `<text class="u34-v${o.sm ? ' sm' : ''}" data-r="${m}" x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}"></text>`;
    });
    const circ = S.map(s => `<circle class="u34-ci" cx="${s.x}" cy="${s.y}" r="${s.r}" style="--c:${s.c}"/>`).join('');
    const nom = S.map(s => `<text class="u34-sn" x="${s.lx}" y="${s.ly}" text-anchor="${s.la || 'middle'}" fill="${s.c}">${s.n}</text>`).join('');
    return `<svg class="u34-venn" viewBox="0 0 ${W} ${H}" role="img" aria-label="${o.aria}"><defs>${defs}</defs><rect class="u34-om" x="6" y="6" width="${W - 12}" height="${H - 12}" rx="14"/>${regs}${circ}<text class="u34-omt" x="16" y="28">Ω</text>${nom}${o.extra || ''}${labs}</svg>`;
  }
  /* texto de una región: una línea o varias (lista de resultados) */
  function rot(svg, m, v, cls) {
    const t = svg.querySelector(`.u34-v[data-r="${m}"]`); if (!t) return;
    t.setAttribute('class', 'u34-v' + (t.classList.contains('sm') ? ' sm' : '') + (cls ? ' ' + cls : ''));
    if (Array.isArray(v)) { const x = t.getAttribute('x'); t.innerHTML = v.map((s, i) => `<tspan x="${x}" dy="${i ? '1.15em' : `${-(v.length - 1) * 0.575}em`}">${s}</tspan>`).join(''); }
    else t.textContent = v;
  }
  const sombrea = (svg, f, cls = 'on') => svg.querySelectorAll('.u34-rg').forEach(g => { const on = f ? !!f(+g.dataset.r) : false; g.classList.remove(cls); if (on) { void g.getBoundingClientRect(); g.classList.add(cls); } });

  /* dos círculos que se traslapan, tres círculos, y tres excluyentes con área proporcional a la probabilidad */
  const L2 = (a, b, ca, cb, extra) => ({ W: 360, H: 230, out: [312, 206], extra,
    sets: [{ x: 140, y: 120, r: 82, n: a, c: ca, lx: 96, ly: 28 }, { x: 220, y: 120, r: 82, n: b, c: cb, lx: 266, ly: 28 }] });
  const L3 = { W: 360, H: 300, out: [326, 62], aria: 'Diagrama de Venn de tres eventos: futbol, basquetbol y natación',
    sets: [{ x: 140, y: 116, r: 82, n: 'F futbol', c: '#1c7ed6', lx: 92, ly: 25 }, { x: 220, y: 116, r: 82, n: 'B basquetbol', c: '#e8590c', lx: 262, ly: 25 },
      { x: 180, y: 186, r: 82, n: 'N natación', c: '#2f9e44', lx: 300, ly: 284 }] };
  const LC = { W: 360, H: 230, out: [40, 208], aria: 'Diagrama de Venn de tres eventos mutuamente excluyentes con áreas proporcionales a su probabilidad',
    extra: '<text class="u34-nt" x="350" y="222" text-anchor="end">área ∝ probabilidad</text>',
    sets: [{ x: 105, y: 120, r: 78, n: 'A', c: '#7048e8', lx: 105, ly: 32 }, { x: 245, y: 96, r: 55, n: 'B', c: '#1c7ed6', lx: 245, ly: 32 }, { x: 300, y: 184, r: 32, n: 'C', c: '#e8590c', lx: 300, ly: 142 }] };

  /* =================== diagrama de árbol genérico =================== */
  function arbol(T, o = {}) {
    const hojas = []; let D = 0;
    (function walk(n, d) { n.d = d; D = Math.max(D, d); if (!n.ch) { n.y = hojas.length; hojas.push(n); } else { n.ch.forEach(c => walk(c, d + 1)); n.y = (n.ch[0].y + n.ch[n.ch.length - 1].y) / 2; } })(T, 0);
    const dy = o.dy || 30, W = o.W || 560, top = 18, X0 = 22, X1 = W - (o.hw || 230);
    const px = d => X0 + (X1 - X0) * d / D, py = y => top + y * dy;
    let e = '', n = '';
    (function walk(nd) {
      (nd.ch || []).forEach(c => {
        const x1 = px(nd.d), y1 = py(nd.y), x2 = px(c.d), y2 = py(c.y), mx = (x1 + x2) / 2;
        e += `<path class="u34-te" pathLength="1" style="--d:${((c.d - 1) * 0.35).toFixed(2)}s" d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/>`;
        if (c.p) e += `<text class="u34-tp" x="${mx}" y="${(y1 + y2) / 2 - 5}">${c.p}</text>`;
        n += `<g class="u34-tn" style="--d:${(c.d * 0.35).toFixed(2)}s"><circle cx="${x2}" cy="${y2}" r="11" fill="${c.c || '#7048e8'}"/><text class="u34-tl" x="${x2}" y="${y2}">${c.l}</text></g>`;
        if (c.hoja) n += `<text class="u34-th" x="${x2 + 17}" y="${y2}" fill="${c.hc || '#1e293b'}" style="--d:${(c.d * 0.35 + 0.2).toFixed(2)}s">${c.hoja}</text>`;
        walk(c);
      });
    })(T);
    n += `<g class="u34-tn"><circle cx="${X0}" cy="${py(T.y)}" r="12" fill="#0f172a"/><text class="u34-tl" x="${X0}" y="${py(T.y)}">Ω</text></g>`;
    return `<div class="u34-tw"><svg class="u34-tree" viewBox="0 0 ${W} ${top * 2 + (hojas.length - 1) * dy}" style="min-width:${o.mw || 460}px" role="img" aria-label="${o.aria}">${e}${n}</svg></div>`;
  }
  /* botón accesible que abre un árbol colapsado (README §9.3) */
  const colArbol = (id, txt, cuerpo) => `<button type="button" class="btn btn-sm btn-outline-primary rounded-pill ex-tog u34-ab" data-bs-toggle="collapse" data-bs-target="#${id}" aria-expanded="false" aria-controls="${id}"><i class="bi bi-chevron-down me-1"></i><span><i class="bi bi-diagram-3-fill me-1"></i>${txt}</span></button><div class="collapse" id="${id}"><div class="pt-2">${cuerpo}</div></div>`;

  /* =================== 1 · del lenguaje al símbolo =================== */
  const TOR = [
    { k: 'y', f: 'Torta y refresco', u: 'T ∩ R', fn: r => r === 3, w: 'Compras las dos cosas. <b>«y» es la intersección</b>: lo que está en T y también en R.' },
    { k: 'o', f: 'Torta o refresco', u: 'T ∪ R', fn: r => r > 0, w: 'Al menos una: solo torta, solo refresco <b>o las dos</b>. En probabilidad <b>«o» es incluyente</b>: la unión también contiene la intersección.' },
    { k: 'x', f: 'Solo una cosa, no ambas', u: '(T ∪ R) − (T ∩ R)', fn: r => r === 1 || r === 2, w: 'Si no te alcanza para las dos, compras torta o refresco, <b>pero no ambas</b>: es la unión sin la intersección («o» exclusivo). P = P(T) + P(R) − 2·P(T ∩ R).' },
    { k: 't', f: 'Torta pero no refresco', u: 'T ∩ R′ = T − R', fn: r => r === 1, w: '<b>«pero no»</b> quita a T la parte que también está en R. P(T ∩ R′) = P(T) − P(T ∩ R).' },
    { k: 'n', f: 'Ni torta ni refresco', u: '(T ∪ R)′ = T′ ∩ R′', fn: r => r === 0, w: 'Ninguna de las dos: lo que queda <b>fuera de los dos círculos</b>. Ley de De Morgan: «no (T o R)» = «no T y no R».' },
    { k: 'nt', f: 'No torta', u: 'T′', fn: r => !(r & 1), w: '<b>«no» es el complemento</b>: todo lo que no está en T, incluso quien solo compra refresco. P(T′) = 1 − P(T).' }];
  const TR = { k: 'o' };
  function traductor() {
    const dic = [['∪', '«o»', 'unión', '#1c7ed6'], ['∩', '«y»', 'intersección', '#2f9e44'], ['′', '«no»', 'complemento', '#7048e8'], ['−', '«pero no»', 'diferencia', '#e8590c']];
    $('#vp-tr').innerHTML = `<div class="row g-3 align-items-start"><div class="col-lg-5">
      <div class="u34-dic">${dic.map(d => `<span style="--c:${d[3]}"><b class="s">${d[0]}</b> = ${d[1]} <small>${d[2]}</small></span>`).join('')}</div>
      <div class="small fw-bold mt-3 mb-1">Toca una frase y mira su región:</div>
      <div class="u34-fr" role="group" aria-label="Frases">${TOR.map(t => `<button type="button" data-tor="${t.k}" aria-pressed="${t.k === TR.k}">${t.f}</button>`).join('')}</div></div>
      <div class="col-lg-7"><div class="u34-vbox" id="vp-tv">${venn(Object.assign(L2('🥪 T torta', '🥤 R refresco', '#e8590c', '#1c7ed6'), { sm: 1, aria: 'Diagrama de Venn de torta y refresco' }))}</div>
      <div class="u34-sym" id="vp-ts" aria-live="polite"></div><div class="small" id="vp-tw"></div></div></div>`;
    const sv = $('#vp-tv svg');
    [[1, ['solo', 'torta']], [3, ['las', 'dos']], [2, ['solo', 'refresco']], [0, 'ninguna']].forEach(([m, v]) => rot(sv, m, v));
    torta(false);
  }
  function torta(anima) {
    const t = TOR.find(x => x.k === TR.k), sv = $('#vp-tv svg');
    document.querySelectorAll('[data-tor]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tor === TR.k));
    sombrea(sv, t.fn);
    $('#vp-ts').innerHTML = `<span class="w">«${t.f}»</span><i class="bi bi-arrow-right"></i><span class="s">${t.u}</span>`;
    $('#vp-tw').innerHTML = t.w;
    if (anima && !quieto()) X.replay($('#vp-ts'), 'pop');
  }

  /* =================== 2 · Venn con probabilidades (ejercicios del profesor) =================== */
  const PR = {
    hb: { t: 'Hombres y biología', ic: 'bi-gender-ambiguous', c: '#1c7ed6',
      lay: L2('H hombres', 'B biología', '#1c7ed6', '#2f9e44', '<text class="u34-nt" x="16" y="220" fill="#d6336c">M = H′ (mujeres: fuera de H)</text>'),
      enun: 'En una institución, el <b>40 %</b> de los estudiantes son hombres y el <b>60 %</b> son mujeres. <b>La mitad</b> de los hombres estudia biología y <b>la mitad</b> de las mujeres estudia biología. Calcula la probabilidad de que un estudiante elegido al azar:',
      val: { 3: 0.2, 1: 0.2, 2: 0.3, 0: 0.3 },
      arbol: { ch: [{ l: 'H', p: '0.40', c: '#1c7ed6', ch: [{ l: 'B', p: '0.50', c: '#2f9e44', hoja: 'P(H ∩ B) = 0.40 · 0.50 = 0.20' }, { l: 'B′', p: '0.50', c: '#868e96', hoja: 'P(H ∩ B′) = 0.40 · 0.50 = 0.20' }] },
        { l: 'M', p: '0.60', c: '#d6336c', ch: [{ l: 'B', p: '0.50', c: '#2f9e44', hoja: 'P(M ∩ B) = 0.60 · 0.50 = 0.30' }, { l: 'B′', p: '0.50', c: '#868e96', hoja: 'P(M ∩ B′) = 0.60 · 0.50 = 0.30' }] }] },
      arbN: 'Las ramas del segundo nivel son <b>condicionales</b>: P(B | H) = 0.50 y P(B | M) = 0.50. Cada hoja es una región del Venn (regla del producto).',
      cons: [[3, 'f', 'Regla del producto: hombres que estudian biología', 'P(H \\cap B) = P(H) \\cdot P(B \\mid H) = 0.40 \\cdot 0.50 = 0.20'],
        [1, 'c', 'Hombres que no estudian biología: el resto de H', "P(H \\cap B') = P(H) - P(H \\cap B) = 0.40 - 0.20 = 0.20"],
        [2, 'f', 'Mujeres que estudian biología: dentro de B y fuera de H', 'P(M \\cap B) = P(M) \\cdot P(B \\mid M) = 0.60 \\cdot 0.50 = 0.30'],
        [0, 'c', 'Mujeres que no estudian biología: fuera de los dos círculos', "P(M \\cap B') = 0.60 - 0.30 = 0.30"],
        [-1, 'v', 'Las cuatro regiones forman Ω: suman 1', '0.20 + 0.20 + 0.30 + 0.30 = 1']],
      tip: '<b>¿Son independientes H y B?</b> P(B) = 0.20 + 0.30 = 0.50 y P(B | H) = 0.50: saber que es hombre <b>no cambia</b> la probabilidad de estudiar biología. Por eso P(H ∩ B) = P(H) · P(B) = 0.40 · 0.50 = 0.20: H y B son <b>independientes</b>.',
      inc: [{ k: 'a', t: 'Sea hombre o estudie biología', u: 'H ∪ B', f: r => (r & 1) || (r & 2), val: 0.7,
        pasos: [['f', '«o» es unión: regla de la adición', 'P(H \\cup B) = P(H) + P(B) - P(H \\cap B)'], ['d', 'Datos del Venn', 'P(H) = 0.40 \\qquad P(B) = 0.20 + 0.30 = 0.50 \\qquad P(H \\cap B) = 0.20'], ['c', 'Sustituye', 'P(H \\cup B) = 0.40 + 0.50 - 0.20 = 0.70']] },
      { k: 'b', t: 'Sea mujer o estudie biología', u: 'M ∪ B', f: r => !(r & 1) || (r & 2), val: 0.8,
        pasos: [['d', 'Ser mujer es «no ser hombre»: M = H′ (todo lo que está fuera de H)', 'P(M) = 0.60 \\qquad P(M \\cap B) = 0.30'], ['f', '«o» es unión: regla de la adición', 'P(M \\cup B) = P(M) + P(B) - P(M \\cap B)'], ['c', 'Sustituye', 'P(M \\cup B) = 0.60 + 0.50 - 0.30 = 0.80']] },
      { k: 'c', t: 'No sea hombre o no estudie biología', u: 'H′ ∪ B′', f: r => !(r & 1) || !(r & 2), val: 0.8,
        pasos: [['f', 'Ley de De Morgan: «no H o no B» es lo contrario de «H y B»', "H' \\cup B' = (H \\cap B)'"], ['c', 'Regla del complemento', "P(H' \\cup B') = 1 - P(H \\cap B) = 1 - 0.20 = 0.80"]] },
      { k: 'd', t: 'No sea mujer o no estudie biología', u: 'M′ ∪ B′', f: r => (r & 1) || !(r & 2), val: 0.7,
        pasos: [['d', 'No ser mujer es ser hombre: M′ = H', "M' \\cup B' = H \\cup B'"], ['f', 'Ley de De Morgan', "M' \\cup B' = (M \\cap B)'"], ['c', 'Regla del complemento', "P(M' \\cup B') = 1 - P(M \\cap B) = 1 - 0.30 = 0.70"]] }] },

    cab: { t: 'Carrera de caballos', ic: 'bi-trophy-fill', c: '#7048e8', lay: LC,
      enun: 'Tres caballos, A, B y C, intervienen en una carrera. Por experiencia se sabe que el caballo A tiene <b>el doble</b> de probabilidad de ganar que el caballo B, y que el caballo B tiene <b>el triple</b> de probabilidad de ganar que el caballo C. No hay empates (<i>foto finish</i>). Calcula la probabilidad de que:',
      val: { 1: 0.6, 2: 0.3, 4: 0.1, 0: 0 },
      arbol: { ch: [{ l: 'A', p: '6p', c: '#7048e8', hoja: 'gana A: 6p = 0.60' }, { l: 'B', p: '3p', c: '#1c7ed6', hoja: 'gana B: 3p = 0.30' }, { l: 'C', p: 'p', c: '#e8590c', hoja: 'gana C: p = 0.10' }] },
      arbN: 'Una sola etapa: ¿quién gana? Las tres ramas salen de Ω y sus probabilidades suman 1.',
      cons: [[-1, 'd', 'Plantea: llama p a la probabilidad de que gane C', 'P(C) = p \\qquad P(B) = 3p \\qquad P(A) = 2 \\cdot P(B) = 6p'],
        [-1, 'f', 'No hay empates y siempre gana alguno: los eventos son excluyentes y juntos forman Ω', 'P(A) + P(B) + P(C) = 1 \\;\\Rightarrow\\; 6p + 3p + p = 10p = 1 \\;\\Rightarrow\\; p = \\frac{1}{10} = 0.10'],
        [4, 'c', 'Gana C', 'P(C) = p = 0.10'], [2, 'c', 'Gana B', 'P(B) = 3p = 0.30'], [1, 'c', 'Gana A', 'P(A) = 6p = 0.60'],
        [0, 'v', 'Fuera de los círculos no queda nada: siempre gana alguno', '1 - (0.60 + 0.30 + 0.10) = 0']],
      tip: '<b>Eventos mutuamente excluyentes:</b> los círculos no se tocan (no hay empates), así que P(A ∩ B) = P(B ∩ C) = P(A ∩ C) = 0 y en la unión <b>no se resta nada</b>. No son independientes: si gana A, la probabilidad de que gane B baja a 0.',
      inc: [{ k: 'a', t: 'Gane A, gane B, gane C', u: 'A, B, C', f: r => r > 0, noV: 1,
        pasos: [['c', 'Con p = 0.10', 'P(A) = 6p = 0.60 \\qquad P(B) = 3p = 0.30 \\qquad P(C) = p = 0.10'], ['v', 'Las tres suman 1 (siempre gana alguno)', '0.60 + 0.30 + 0.10 = 1']],
        res: 'P(A) = 0.60 · P(B) = 0.30 · P(C) = 0.10' },
      { k: 'b', t: 'Gane B o gane C', u: 'B ∪ C', f: r => r === 2 || r === 4, val: 0.4,
        pasos: [['f', 'B y C son mutuamente excluyentes (no hay empates): P(B ∩ C) = 0', 'P(B \\cup C) = P(B) + P(C)'], ['c', 'Sustituye', 'P(B \\cup C) = 0.30 + 0.10 = 0.40']] },
      { k: 'c', t: 'No gane B', u: 'B′', f: r => r !== 2, val: 0.7,
        pasos: [['f', '«no» es el complemento: regla del complemento', "P(B') = 1 - P(B)"], ['c', 'Sustituye', "P(B') = 1 - 0.30 = 0.70"]] }] },

    dep: { t: 'Actividades deportivas', ic: 'bi-dribbble', c: '#2f9e44', lay: L3,
      enun: 'Los estudiantes de una escuela se inscriben en actividades deportivas en estas proporciones: futbol, 60 %; basquetbol, 30 %; natación, 30 %; futbol y basquetbol, 5 %; basquetbol y natación, 18 %; natación y futbol, 10 %; futbol, basquetbol y natación, 3 %. Se elige un alumno al azar. Calcula la probabilidad de que practique:',
      val: { 7: 0.03, 3: 0.02, 6: 0.15, 5: 0.07, 1: 0.48, 2: 0.10, 4: 0.05, 0: 0.10 },
      cons: [[7, 'd', 'Empieza por el centro: los tres deportes (dato)', 'P(F \\cap B \\cap N) = 0.03'],
        [3, 'c', 'Futbol y basquetbol, sin natación: al traslape se le quita el centro', "P(F \\cap B \\cap N') = 0.05 - 0.03 = 0.02"],
        [6, 'c', 'Basquetbol y natación, sin futbol', "P(B \\cap N \\cap F') = 0.18 - 0.03 = 0.15"],
        [5, 'c', 'Natación y futbol, sin basquetbol', "P(N \\cap F \\cap B') = 0.10 - 0.03 = 0.07"],
        [1, 'c', 'Solo futbol: a F se le quitan las tres regiones que ya están llenas', 'P(\\text{solo } F) = 0.60 - 0.02 - 0.07 - 0.03 = 0.48'],
        [2, 'c', 'Solo basquetbol', 'P(\\text{solo } B) = 0.30 - 0.02 - 0.15 - 0.03 = 0.10'],
        [4, 'c', 'Solo natación', 'P(\\text{solo } N) = 0.30 - 0.07 - 0.15 - 0.03 = 0.05'],
        [0, 'v', 'Ningún deporte: lo que falta para completar 1', '1 - (0.48 + 0.10 + 0.05 + 0.02 + 0.15 + 0.07 + 0.03) = 1 - 0.90 = 0.10']],
      tip: '<b>Regla de oro con tres conjuntos:</b> llena el Venn <b>de adentro hacia afuera</b>. Si empiezas por «futbol 60 %», ese dato ya incluye los traslapes y se contaría dos veces.',
      inc: [{ k: 'a', t: 'Futbol o natación', u: 'F ∪ N', f: r => (r & 1) || (r & 4), val: 0.8,
        pasos: [['f', '«o» es unión: regla de la adición', 'P(F \\cup N) = P(F) + P(N) - P(F \\cap N)'], ['c', 'Sustituye', 'P(F \\cup N) = 0.60 + 0.30 - 0.10 = 0.80']] },
      { k: 'b', t: 'Basquetbol y futbol', u: 'B ∩ F', f: r => (r & 3) === 3, val: 0.05,
        pasos: [['d', '«y» es intersección; es un dato del enunciado (incluye a quienes también nadan)', 'P(B \\cap F) = 0.05']] },
      { k: 'c', t: 'Basquetbol o natación, pero no ambos', u: '(B ∪ N) − (B ∩ N)', f: r => !!(r & 2) !== !!(r & 4), val: 0.24,
        pasos: [['f', '«o…, pero no ambos» es la unión sin la intersección («o» exclusivo)', 'P(B \\cup N) - P(B \\cap N) = P(B) + P(N) - 2\\,P(B \\cap N)'], ['c', 'Sustituye', '0.30 + 0.30 - 2(0.18) = 0.24']] },
      { k: 'd', t: 'Natación y futbol, pero no basquetbol', u: 'N ∩ F ∩ B′', f: r => (r & 5) === 5 && !(r & 2), val: 0.07,
        pasos: [['f', '«pero no B» quita al traslape N ∩ F la parte que también está en B', "P(N \\cap F \\cap B') = P(N \\cap F) - P(F \\cap B \\cap N)"], ['c', 'Sustituye', '0.10 - 0.03 = 0.07']] },
      { k: 'e', t: 'Futbol, pero no basquetbol ni natación', u: 'F ∩ B′ ∩ N′', f: r => r === 1, val: 0.48,
        pasos: [['f', 'Solo futbol: a F se le quitan sus traslapes; el centro se quitó dos veces y se suma una', "P(F \\cap B' \\cap N') = P(F) - P(F \\cap B) - P(F \\cap N) + P(F \\cap B \\cap N)"], ['c', 'Sustituye', '0.60 - 0.05 - 0.10 + 0.03 = 0.48']] },
      { k: 'f', t: 'Basquetbol únicamente', u: 'B ∩ F′ ∩ N′', f: r => r === 2, val: 0.1,
        pasos: [['f', 'Solo basquetbol: el mismo razonamiento', "P(B \\cap F' \\cap N') = P(B) - P(F \\cap B) - P(B \\cap N) + P(F \\cap B \\cap N)"], ['c', 'Sustituye', '0.30 - 0.05 - 0.18 + 0.03 = 0.10']] },
      { k: 'g', t: 'Al menos un deporte', u: 'F ∪ B ∪ N', f: r => r > 0, val: 0.9,
        pasos: [['f', '«Al menos uno» es la unión de los tres: regla de la adición para tres eventos', 'P(F \\cup B \\cup N) = P(F) + P(B) + P(N) - P(F \\cap B) - P(B \\cap N) - P(F \\cap N) + P(F \\cap B \\cap N)'], ['c', 'Sustituye', '0.60 + 0.30 + 0.30 - 0.05 - 0.18 - 0.10 + 0.03 = 0.90']] },
      { k: 'h', t: 'A lo más 2 deportes', u: '(F ∩ B ∩ N)′', f: r => r !== 7, val: 0.97,
        pasos: [['f', '«A lo más 2» es 0, 1 o 2 deportes: todo menos los tres a la vez', "P(\\text{a lo más } 2) = 1 - P(F \\cap B \\cap N)"], ['c', 'Sustituye', '1 - 0.03 = 0.97']] },
      { k: 'i', t: 'Únicamente 3 deportes', u: 'F ∩ B ∩ N', f: r => r === 7, val: 0.03,
        pasos: [['d', 'Los tres a la vez: es un dato del enunciado', 'P(F \\cap B \\cap N) = 0.03']] },
      { k: 'j', t: 'Ningún deporte', u: '(F ∪ B ∪ N)′', f: r => r === 0, val: 0.1,
        pasos: [['f', '«Ninguno» es la negación de «al menos uno»', "P((F \\cup B \\cup N)') = 1 - P(F \\cup B \\cup N)"], ['c', 'Sustituye (inciso g)', '1 - 0.90 = 0.10']] }] }
  };
  const VP = { p: 'hb', k: 'a', paso: 0, tm: 0 };
  const P0 = () => PR[VP.p], I0 = () => P0().inc.find(i => i.k === VP.k);
  const visto = P => new Set(P.cons.slice(0, VP.paso).map(c => c[0]).filter(m => m >= 0));
  const listo = P => VP.paso >= P.cons.length;
  function lab() {
    clearInterval(VP.tm); VP.tm = 0;
    const P = P0();
    $('#vp-tabs').innerHTML = Object.entries(PR).map(([k, p]) => `<button type="button" class="${k === VP.p ? 'on' : ''}" style="--c:${p.c}" data-vpp="${k}"><i class="bi ${p.ic} me-1"></i>${p.t}</button>`).join('');
    $('#vp-lab').innerHTML = `<div class="row g-3"><div class="col-lg-5">
        <div class="u34-enun" style="--c:${P.c}"><b>Planteamiento.</b> ${P.enun}</div>
        ${P.arbol ? `<div class="mt-2">${colArbol('vp-arb', 'Diagrama de árbol del planteamiento', arbol(P.arbol, { dy: 34, mw: 440, aria: 'Diagrama de árbol del problema ' + P.t }) + `<div class="small text-muted mt-1">${P.arbN}</div>`)}</div>` : ''}
        <div class="u34-incs" role="group" aria-label="Incisos">${P.inc.map(i => `<button type="button" data-vpi="${i.k}" aria-pressed="${i.k === VP.k}"><b>${i.k})</b> ${i.t}</button>`).join('')}</div></div>
      <div class="col-lg-7"><div class="u34-vbox" id="vp-v">${venn(Object.assign({ aria: 'Diagrama de Venn del problema ' + P.t }, P.lay))}</div>
        <div class="u34-sym" id="vp-s" aria-live="polite"></div>
        <div class="d-flex flex-wrap gap-2"><button type="button" class="btn btn-sm btn-dark rounded-pill fw-bold" id="vp-b"><i class="bi bi-play-fill me-1"></i>Construir el Venn paso a paso</button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" id="vp-t">Mostrar todo</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" id="vp-0"><i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar</button></div>
        <div id="vp-c" class="mt-2"></div></div></div>
      <div class="tip-box mt-3 small" id="vp-tip">${P.tip}</div>
      <div class="mt-2"><button type="button" class="btn btn-sm btn-dark rounded-pill ex-tog" data-bs-toggle="collapse" data-bs-target="#vp-sol" aria-expanded="false" aria-controls="vp-sol"><i class="bi bi-chevron-down me-1"></i><span>Ejercicio: Inténtalo tú mismo</span></button>
        <div class="collapse" id="vp-sol"><div class="pt-2" id="vp-st"></div></div></div>`;
    construido(false); inciso(false);
  }
  function construido(nuevo) {
    const P = P0(), sv = $('#vp-v svg'), vs = visto(P), ult = VP.paso ? P.cons[VP.paso - 1][0] : -2;
    sv.querySelectorAll('.u34-v').forEach(t => { const m = +t.dataset.r; rot(sv, m, vs.has(m) ? d2(P.val[m]) : '?', vs.has(m) ? (nuevo && m === ult ? 'nw' : '') : 'q'); });
    sombrea(sv, nuevo && ult >= 0 ? (m => m === ult) : null, 'bld');
    $('#vp-c').innerHTML = VP.paso ? `<div class="u34-cons">${P.cons.slice(0, VP.paso).map((c, i) => X.st(i, c[1], c[2], X.fd(c[3]))).join('')}</div>` : `<div class="small text-muted"><i class="bi bi-info-circle me-1"></i>Las regiones muestran «?». Construye el Venn para llenarlas con su probabilidad.</div>`;
    X.math($('#vp-c'));
    const ul = $('#vp-c .est-st:last-child'); if (nuevo && ul && !quieto()) ul.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    simbolo();
  }
  function simbolo() {
    const P = P0(), I = I0();
    $('#vp-s').innerHTML = `<span class="w">${I.k}) «${I.t}»</span><i class="bi bi-arrow-right"></i><span class="s">${I.u}</span><span class="p">${listo(P) ? (I.val != null ? `P = ${d2(I.val)}` : I.res) : 'construye el Venn'}</span>`;
  }
  function inciso(anima) {
    const P = P0(), I = I0();
    document.querySelectorAll('[data-vpi]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vpi === VP.k));
    sombrea($('#vp-v svg'), I.f);
    simbolo(); if (anima && !quieto()) X.replay($('#vp-s'), 'pop');
    const reg = Object.keys(P.val).map(Number), ms = reg.filter(m => I.f(m) && P.val[m] > 0), tot = ms.reduce((s, m) => s + P.val[m], 0);
    if (I.val != null && Math.abs(tot - I.val) > 1e-9) console.error('u34: el inciso no coincide con las regiones', VP.p, I.k, tot, I.val);
    let h = I.pasos.map((p, i) => X.st(i, p[0], p[1], X.fd(p[2]))).join(''), i = I.pasos.length;
    if (!I.noV) h += X.st(i++, 'v', ms.length > 1 ? 'Comprobación: suma de las regiones sombreadas del Venn' : 'Comprobación: es una sola región del Venn', X.fd(ms.map(m => d2(P.val[m])).join(' + ') + (ms.length > 1 ? ` = ${d2(tot)}` : '')));
    h += X.st(i, 'r', 'Respuesta', `<div class="u33-ans">${I.res || `P(${I.u}) = ${d2(I.val)} <span>(${pc(I.val)} %)</span>`}</div>`);
    $('#vp-st').innerHTML = h; X.math($('#vp-st'));
  }
  function construir() {
    const P = P0(); clearInterval(VP.tm);
    if (listo(P)) VP.paso = 0;
    if (quieto()) { VP.paso = P.cons.length; construido(false); return; }
    const paso = () => { VP.paso++; construido(true); if (listo(P)) { clearInterval(VP.tm); VP.tm = 0; } };
    paso(); VP.tm = setInterval(paso, 1300);
  }

  /* formulario de la sección */
  function formulario() {
    const F = [['Unión («o»): regla de la adición', 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', '#1c7ed6', 'Si A y B son mutuamente excluyentes, P(A ∩ B) = 0.'],
      ['Intersección («y»): regla del producto', 'P(A \\cap B) = P(A) \\cdot P(B \\mid A)', '#2f9e44', 'Si son independientes, P(B | A) = P(B).'],
      ['Complemento («no»)', "P(A') = 1 - P(A)", '#7048e8', 'Todo lo que queda fuera del círculo A.'],
      ['Leyes de De Morgan', "(A \\cup B)' = A' \\cap B' \\qquad (A \\cap B)' = A' \\cup B'", '#d6336c', '«Ni A ni B» y «no A o no B».'],
      ['Diferencia («pero no») y «o» exclusivo', "P(A \\cap B') = P(A) - P(A \\cap B) \\qquad P(\\text{solo uno}) = P(A) + P(B) - 2\\,P(A \\cap B)", '#e8590c', 'Para quitar una parte del Venn, réstala.'],
      ['Regla de la adición para tres eventos', 'P(A \\cup B \\cup C) = P(A) + P(B) + P(C) - P(A \\cap B) - P(A \\cap C) - P(B \\cap C) + P(A \\cap B \\cap C)', '#0f172a', 'Se suman los tres, se restan los traslapes dobles y se devuelve el centro.']];
    $('#vp-form').innerHTML = `<div class="demo"><div class="demo-t"><i class="bi bi-journal-bookmark-fill"></i>Formulario de Venn</div><div class="row g-2">${F.map((f, j) => `<div class="${j > 3 ? 'col-12' : 'col-md-6'}"><div class="u34-fc" style="--c:${f[2]}"><div class="fw-bold small">${f[0]}</div>${X.fd(f[1])}<div class="small text-muted">${f[3]}</div></div></div>`).join('')}</div></div>`;
    X.math($('#vp-form'));
  }

  /* =================== 3 · ejercicios de repaso =================== */
  /* --- tetraedros: dos caras visibles y la cara de abajo con sus puntos --- */
  const TCOL = ['#1c7ed6', '#2f9e44', '#e8590c'];
  const PUN = { 1: [[0, 0]], 2: [[-6, 0], [6, 0]], 3: [[0, -5], [-6, 4], [6, 4]], 4: [[-6, -4], [6, -4], [-6, 5], [6, 5]] };
  const pts = (v, x, y, s, f) => PUN[v].map(([a, b]) => `<circle cx="${(x + a * s).toFixed(1)}" cy="${(y + b * s).toFixed(1)}" r="${(2.9 * s).toFixed(1)}" fill="${f}"/>`).join('');
  function tetras(ab) {
    return `<svg class="u34-fsv" data-c3d-el="42" viewBox="0 0 360 170" role="img" aria-label="Tres tetraedros; caras de abajo: ${ab.join(', ')}">${ab.map((v, i) => {
      const x = 60 + i * 120, c = TCOL[i], o1 = v % 4 + 1, o2 = (v + 1) % 4 + 1;
      return `<g class="u34-tet" style="--d:${i * 0.15}s"><polygon points="${x},10 ${x - 46},86 ${x + 6},100" fill="${c}"/><polygon points="${x},10 ${x + 6},100 ${x + 46},86" fill="${c}"/><polygon points="${x},10 ${x + 6},100 ${x + 46},86" fill="#000" opacity=".25"/>
        <polyline points="${x - 46},86 ${x},10 ${x + 46},86 ${x + 6},100 ${x - 46},86" fill="none" stroke="#0f172a" stroke-width="1.5" stroke-linejoin="round"/><line x1="${x}" y1="10" x2="${x + 6}" y2="100" stroke="#0f172a" stroke-width="1.2"/>
        ${pts(o1, x - 13, 66, 1, '#fff')}${pts(o2, x + 17, 66, 1, '#fff')}</g>
        <g class="u34-bot" style="--d:${0.5 + i * 0.15}s"><polygon points="${x - 24},146 ${x + 24},146 ${x},118" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>${pts(v, x, 136, 0.8, c)}<text x="${x}" y="164" text-anchor="middle" class="u34-fl">${i + 1}.º abajo: ${v}</text></g>`;
    }).join('')}</svg>`;
  }
  const NT = { 3: 1, 4: 3, 5: 6, 6: 10, 7: 12, 8: 12, 9: 10, 10: 6, 11: 3, 12: 1 };
  function barras(obs, n) {
    const W = 340, H = 120, bw = 26, y0 = 98, sc = 400;
    let h = '';
    for (let s = 3; s <= 12; s++) {
      const x = 14 + (s - 3) * 32, t = NT[s] / 64, f = n ? Math.min((obs[s] || 0) / n, 0.235) : 0, top = s === 7 || s === 8;
      if (n) h += `<rect class="u34-bar" x="${x}" y="${(y0 - f * sc).toFixed(1)}" width="${bw}" height="${(f * sc).toFixed(1)}" rx="3" fill="${top ? '#e03131' : '#1c7ed6'}" fill-opacity=".75"/>`;
      h += `<line x1="${x - 2}" x2="${x + bw + 2}" y1="${(y0 - t * sc).toFixed(1)}" y2="${(y0 - t * sc).toFixed(1)}" stroke="#7048e8" stroke-width="2.5" stroke-dasharray="4 2"/><text x="${x + bw / 2}" y="${y0 + 14}" text-anchor="middle" class="u34-fl"${top ? ' fill="#e03131"' : ''}>${s}</text>`;
    }
    return `<svg class="u34-fsv" viewBox="0 0 ${W} ${H}" role="img" aria-label="Frecuencia relativa de cada suma comparada con la probabilidad teórica"><line x1="8" x2="${W - 4}" y1="${y0}" y2="${y0}" stroke="#94a3b8"/>${h}</svg>`;
  }
  const TE = { ab: [1, 2, 3], obs: {}, n: 0 };
  function tetraTira(k) { for (let j = 0; j < k; j++) { TE.ab = [1 + rnd(4), 1 + rnd(4), 1 + rnd(4)]; const s = TE.ab.reduce((a, b) => a + b); TE.obs[s] = (TE.obs[s] || 0) + 1; TE.n++; } pintaTetra(); }
  function pintaTetra() {
    $('#tt-fig').innerHTML = tetras(TE.ab); arranca($('#tt-fig'));
    const s = TE.ab.reduce((a, b) => a + b);
    $('#tt-res').innerHTML = TE.n ? `Caras de abajo: <b>${TE.ab.join(' + ')} = <span class="text-danger">${s}</span></b> · ${TE.n} lanzamientos` : 'Lanza los tres tetraedros y observa qué sumas salen más.';
    $('#tt-bar').innerHTML = barras(TE.obs, TE.n) + `<div class="u34-ley"><span style="--c:#1c7ed6">frecuencia relativa observada</span><span style="--c:#7048e8" class="dash">probabilidad teórica</span></div>`;
  }
  function gridTetra() {
    return `<div class="u34-g4w">${[1, 2, 3, 4].map(t => `<div><div class="u34-g4t">3.º tetraedro = ${t}</div><div class="u34-g4"><span class="hd">1.º \\ 2.º</span>${[1, 2, 3, 4].map(b => `<span class="hd">${b}</span>`).join('')}${[1, 2, 3, 4].map(a => `<span class="hd">${a}</span>${[1, 2, 3, 4].map(b => { const s = a + b + t; return `<span class="u34-c${s === 7 || s === 8 ? ' hit' : ''}" style="--h:${(s - 3) * 33}">${s}</span>`; }).join('')}`).join('')}</div></div>`).join('')}</div>`;
  }
  /* --- drogas: tres frascos y la adivinanza del estudiante --- */
  const SAB = [{ k: 'A', n: 'ácido', e: '🍋', c: '#e67700' }, { k: 'D', n: 'dulce', e: '🍬', c: '#d6336c' }, { k: 'M', n: 'amargo', e: '☕', c: '#6d4c41' }];
  const DR = { rep: true, g: null, n: 0, dos: 0 };
  function frascos(g) {
    return `<svg class="u34-fsv" data-c3d-el="34" data-c3d-az="-10" viewBox="0 0 360 180" role="img" aria-label="Tres frascos de drogas${g ? '; el estudiante dijo ' + g.map(i => SAB[i].n).join(', ') : ''}">${[0, 1, 2].map(i => {
      const x = 70 + i * 110, ok = g && g[i] === i;
      return `<g class="u34-vial" style="--d:${i * 0.4}s"><rect x="${x - 15}" y="14" width="30" height="11" rx="3" fill="#a0522d"/><rect x="${x - 12}" y="24" width="24" height="16" fill="#e7f5ff" stroke="#94a3b8" stroke-width="1.5"/>
        <rect x="${x - 24}" y="38" width="48" height="84" rx="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><rect class="u34-liq" x="${x - 21}" y="72" width="42" height="47" rx="9" fill="#a5d8ff"/><text x="${x}" y="100" text-anchor="middle" class="u34-fq">?</text></g>
        <text x="${x}" y="140" text-anchor="middle" class="u34-fl">Droga ${i + 1}</text>
        ${g ? `<g class="u34-tag"><rect x="${x - 44}" y="148" width="88" height="24" rx="12" fill="${ok ? '#e6f6ea' : '#fdeaea'}" stroke="${ok ? '#2f9e44' : '#e03131'}" stroke-width="1.5"/><text x="${x}" y="164" text-anchor="middle" class="u34-fl">${SAB[g[i]].e} ${SAB[g[i]].n} ${ok ? '✓' : '✗'}</text></g>` : ''}`;
    }).join('')}</svg>`;
  }
  function adivina(k) {
    for (let j = 0; j < k; j++) {
      DR.g = DR.rep ? [rnd(3), rnd(3), rnd(3)] : [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]][rnd(6)];
      DR.n++; if (DR.g.filter((v, i) => v === i).length === 2) DR.dos++;
    }
    pintaDrogas();
  }
  function pintaDrogas() {
    $('#dr-fig').innerHTML = frascos(DR.g); arranca($('#dr-fig'));
    document.querySelectorAll('[data-drr]').forEach(b => { const on = (b.dataset.drr === '1') === DR.rep; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    const a = DR.g ? DR.g.filter((v, i) => v === i).length : 0;
    $('#dr-res').innerHTML = (DR.g ? `Aciertos: <b class="text-danger">${a}</b> · ` : '') + (DR.n ? `«Exactamente 2 aciertos» salió ${DR.dos} de ${DR.n} veces → frecuencia relativa <b>${d2(DR.dos / DR.n)}</b> (teórica ${DR.rep ? '2/9 ≈ 0.22' : '0'})` : 'Supón que la droga 1 es ácida, la 2 dulce y la 3 amarga. El estudiante adivina al azar.');
  }
  /* agrupa resultados por número de aciertos (lista agrupada) */
  function grupos(L) {
    const C = { 3: '#2f9e44', 2: '#e03131', 1: '#1c7ed6', 0: '#868e96' }, G = { 3: [], 2: [], 1: [], 0: [] };
    L.forEach(t => G[t.filter((v, i) => v === i).length].push(t));
    return `<div class="u34-gl">${[3, 2, 1, 0].map(k => `<div class="u34-gr" style="--c:${C[k]}"><span class="u34-gk">${k} acierto${k === 1 ? '' : 's'}</span><div class="u34-gch">${G[k].length ? G[k].map(t => `<span>${t.map((v, i) => `<b class="${v === i ? 'ok' : 'no'}">${SAB[v].k}</b>`).join('')}</span>`).join('') : '<em>ninguno (∅)</em>'}</div><span class="u34-gn">${G[k].length}</span></div>`).join('')}</div>`;
  }
  const TRI = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) TRI.push([a, b, c]);
  const PER = TRI.filter(t => new Set(t).size === 3);
  function arbolDrogas(rep) {
    const col = t => ({ 3: '#2f9e44', 2: '#e03131', 1: '#1c7ed6', 0: '#868e96' })[t.filter((v, i) => v === i).length];
    const nodo = (pre, d) => d === 3 ? null : [0, 1, 2].filter(v => rep || !pre.includes(v)).map(v => {
      const t = pre.concat(v), ch = nodo(t, d + 1);
      return Object.assign({ l: SAB[v].k, c: SAB[v].c }, ch ? { ch } : { hoja: `${t.map(i => SAB[i].k).join(' ')} · ${((a) => `${a} acierto${a === 1 ? '' : 's'}`)(t.filter((x, i) => x === i).length)}`, hc: col(t) });
    });
    return arbol({ ch: nodo([], 0) }, { dy: rep ? 21 : 30, mw: 460, hw: 170, aria: `Árbol ${rep ? 'con' : 'sin'} reemplazo de las adivinanzas` });
  }
  /* --- comité: cinco personas --- */
  const PCOL = ['#7048e8', '#1c7ed6', '#2f9e44', '#e8590c', '#d6336c'], NOM = 'ABCDE';
  const COM = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) for (let k = j + 1; k < 5; k++) COM.push(NOM[i] + NOM[j] + NOM[k]);
  const CO = { sel: '', n: 0, b: 0 };
  function personas(sel) {
    return `<svg class="u34-fsv" data-c3d-el="34" data-c3d-az="-10" viewBox="0 0 360 150" role="img" aria-label="Cinco personas: A, B, C, D y E${sel ? '; comité ' + sel.split('').join(', ') : ''}">${[...NOM].map((l, i) => {
      const x = 40 + i * 70, on = sel.includes(l);
      return `<g class="u34-per${on ? ' sel' : ''}" style="--d:${i * 0.12}s"><circle class="u34-ring" cx="${x}" cy="78" r="31" fill="none" stroke="#fab005" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="${x}" cy="54" r="14" fill="${PCOL[i]}"/><path d="M${x - 22},112 Q${x - 22},74 ${x},74 Q${x + 22},74 ${x + 22},112 Z" fill="${PCOL[i]}"/><text x="${x}" y="101" text-anchor="middle" class="u34-pl">${l}</text>
        ${on ? `<text x="${x}" y="30" text-anchor="middle" class="u34-star">★</text>` : ''}</g>`;
    }).join('')}<text x="180" y="140" text-anchor="middle" class="u34-fl">${sel ? 'Comité: ' + sel.split('').join(', ') : 'Grupo de 5 personas'}</text></svg>`;
  }
  function comite(k) { for (let j = 0; j < k; j++) { CO.sel = COM[rnd(10)]; CO.n++; if (CO.sel.includes('B')) CO.b++; } pintaComite(); }
  function pintaComite() {
    $('#co-fig').innerHTML = personas(CO.sel); arranca($('#co-fig'));
    $('#co-res').innerHTML = CO.n ? `B quedó en el comité ${CO.b} de ${CO.n} veces → frecuencia relativa <b>${d2(CO.b / CO.n)}</b> (teórica 3/5 = 0.60)` : 'Forma comités al azar y observa con qué frecuencia queda B.';
  }

  const EJ = [
    { id: 'tt', c: '#1c7ed6', t: 'Tres tetraedros regulares tienen 1, 2, 3 y 4 puntos en sus caras. ¿Qué resultado tiene mayor probabilidad de ocurrir cuando se lanzan los 3 tetraedros en forma simultánea? Por resultado queremos decir la suma de los puntos de las caras que quedan hacia abajo.',
      inc: ['¿Qué suma es la más probable?'],
      ctl: '<button type="button" class="btn btn-sm btn-warning fw-bold rounded-pill" data-tt="1"><i class="bi bi-hand-index-thumb-fill me-1"></i>Lanzar</button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-tt="100"><i class="bi bi-fast-forward-fill me-1"></i>100 veces</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-tt="0"><i class="bi bi-eraser me-1"></i>Borrar</button>',
      extra: '<div id="tt-bar" class="mt-2"></div>',
      arb: () => colArbol('tt-arb', 'Diagrama de árbol (dos primeros tetraedros)', arbol({ ch: [1, 2, 3, 4].map(a => ({ l: a, c: TCOL[0], ch: [1, 2, 3, 4].map(b => ({ l: b, c: TCOL[1], hoja: `(${a}, ${b}, ·): suma ${a + b} + 3.º → 4 ramas más` })) })) }, { dy: 20, mw: 460, hw: 230, aria: 'Árbol de los dos primeros tetraedros' }) + '<div class="small text-muted mt-1">Cada una de las 16 hojas se abre en 4 ramas del tercer tetraedro: 16 · 4 = 64 caminos. Por eso conviene contar en el espacio muestral.</div>'),
      pasos: () => [['d', 'Espacio muestral: ternas (1.º, 2.º, 3.º). Principio multiplicativo', 'n(\\Omega) = 4 \\cdot 4 \\cdot 4 = 64', gridTetra() + '<div class="small text-muted mt-1">Cada casilla es la suma de una terna. En rojo, las sumas 7 y 8.</div>'],
        ['c', 'Cuenta cuántas ternas dan cada suma: el patrón sube y baja de forma simétrica', null, `<div class="table-responsive"><table class="u34-tc"><tr><th>Suma</th>${Object.keys(NT).map(s => `<td${s === '7' || s === '8' ? ' class="hit"' : ''}>${s}</td>`).join('')}</tr><tr><th>n</th>${Object.entries(NT).map(([s, v]) => `<td${s === '7' || s === '8' ? ' class="hit"' : ''}>${v}</td>`).join('')}</tr></table></div>`],
        ['v', 'Comprobación: los conteos suman n(Ω)', '1 + 3 + 6 + 10 + 12 + 12 + 10 + 6 + 3 + 1 = 64'],
        ['c', 'Probabilidad clásica de las sumas con más casos', `P(7) = P(8) = ${FR(12, 64)}`]],
      res: () => X.fi(`P(7) = P(8) = \\frac{12}{64} = \\frac{3}{16} \\approx 0.19`) + ' <span>Las sumas 7 y 8 empatan como las más probables (18.75 % cada una).</span>' },
    { id: 'dr', c: '#d6336c', t: 'A un estudiante se le pide que diga el sabor (ácido, dulce o amargo) que tienen 3 drogas diferentes; cada sabor corresponde a una droga. El estudiante desconoce las drogas y su sentido del gusto es defectuoso, de modo que tratará de adivinar.',
      inc: ['a) Construye el espacio muestral con reemplazo y sin reemplazo.', 'b) ¿Cuál es la probabilidad de que acierte exactamente en 2 de los casos?'],
      ctl: '<div class="u33-seg" role="group" aria-label="Tipo de adivinanza"><button type="button" data-drr="1">Con reemplazo</button><button type="button" data-drr="0">Sin reemplazo</button></div><button type="button" class="btn btn-sm btn-warning fw-bold rounded-pill" data-dr="1"><i class="bi bi-question-lg me-1"></i>Adivinar</button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-dr="100">100 veces</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-dr="0"><i class="bi bi-eraser me-1"></i>Borrar</button>',
      arb: () => colArbol('dr-arb0', 'Diagrama de árbol sin reemplazo (3 · 2 · 1 = 6)', arbolDrogas(false)) + ' ' + colArbol('dr-arb1', 'Diagrama de árbol con reemplazo (3 · 3 · 3 = 27)', arbolDrogas(true)),
      pasos: () => [['d', 'Planteamiento: supón, sin perder generalidad, que la droga 1 es ácida, la 2 dulce y la 3 amarga. El estudiante adivina al azar', '\\text{Correcto: } (A,\\ D,\\ M)', '<div class="u34-chips"><span>A = ácido 🍋</span><span>D = dulce 🍬</span><span>M = amargo ☕</span></div>'],
        ['d', 'a) Con reemplazo: cada droga puede recibir cualquiera de los 3 sabores (se pueden repetir)', 'n(\\Omega) = 3 \\cdot 3 \\cdot 3 = 27', grupos(TRI)],
        ['d', 'a) Sin reemplazo: cada sabor se usa una sola vez (es un orden de los 3 sabores)', 'n(\\Omega) = 3 \\cdot 2 \\cdot 1 = 6', grupos(PER)],
        ['c', 'b) Con reemplazo: elige cuáles 2 drogas acierta (3 formas); la que falla recibe uno de los 2 sabores incorrectos', `n(E) = 3 \\cdot 2 = 6 \\qquad P(E) = ${FR(6, 27)}`],
        ['v', 'b) Sin reemplazo: si acierta 2, el sabor que sobra es justo el de la tercera droga, que también acierta', 'n(E) = 0 \\qquad P(E) = \\frac{0}{6} = 0', '<span class="badge rounded-pill text-bg-secondary">evento imposible (∅)</span>']],
      res: () => 'Con reemplazo: ' + X.fi('P = \\frac{6}{27} = \\frac{2}{9} \\approx 0.22') + ' · Sin reemplazo: ' + X.fi('P = 0') + ' <span>(evento imposible)</span>' },
    { id: 'co', c: '#2f9e44', t: 'Se va a seleccionar un comité de 3 miembros a partir de un grupo de 5 personas: A, B, C, D y E. Si la selección se hace en forma aleatoria, ¿cuál es la probabilidad de que:',
      inc: ['a) sea seleccionada B?', 'b) sean seleccionados A y B?', 'c) no sea seleccionado ni A ni B?'],
      ctl: '<button type="button" class="btn btn-sm btn-warning fw-bold rounded-pill" data-co="1"><i class="bi bi-people-fill me-1"></i>Formar un comité al azar</button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-co="100">100 comités</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-co="0"><i class="bi bi-eraser me-1"></i>Borrar</button>',
      pasos: () => [['d', 'Espacio muestral: comités de 3 (el orden no importa)', 'n(\\Omega) = C_{5,3} = \\frac{5 \\cdot 4 \\cdot 3}{3 \\cdot 2 \\cdot 1} = 10', `<div class="u34-chips">${COM.map(c => `<span>${c}</span>`).join('')}</div>`],
        ['d', 'Venn: A = «A está en el comité», B = «B está en el comité». Cada comité cae en una región', 'n(A \\cap B) = 3 \\qquad n(A \\cap B\') = 3 \\qquad n(A\' \\cap B) = 3 \\qquad n(A\' \\cap B\') = 1', '<div class="u34-vbox u34-vco" id="co-venn"></div>'],
        ['c', 'a) Comités con B: se fija a B y se eligen 2 de los otros 4', `n(B) = C_{4,2} = 6 \\qquad P(B) = ${FR(6, 10)}`],
        ['c', 'b) Comités con A y B: falta 1 de los otros 3', `n(A \\cap B) = 3 \\qquad P(A \\cap B) = ${FR(3, 10)}`],
        ['c', 'c) «Ni A ni B»: los 3 miembros salen de C, D y E', `n(A' \\cap B') = 1 \\qquad P(A' \\cap B') = ${FR(1, 10)}`],
        ['v', 'Comprobación con De Morgan y la regla de la adición', "P(A' \\cap B') = 1 - P(A \\cup B) = 1 - \\frac{6 + 6 - 3}{10} = \\frac{1}{10}"]],
      res: () => 'a) ' + X.fi('\\frac{3}{5} = 0.60') + ' · b) ' + X.fi('\\frac{3}{10} = 0.30') + ' · c) ' + X.fi('\\frac{1}{10} = 0.10') }
  ];
  function ejercicios() {
    $('#ej-list').innerHTML = EJ.map((e, n) => `<div class="col-12"><div class="u33-ej u34-ej" style="--c:${e.c}"><div class="row g-3"><div class="col-lg-6">
        <div class="u33-ejh"><span class="u33-ejn">${n + 1}</span><div class="u33-ejt">${e.t}</div></div>
        <div class="u33-inc">${e.inc.map(t => `<span>${t}</span>`).join('')}</div></div>
        <div class="col-lg-6"><div class="u34-fig pre" id="${e.id}-fig"></div><div class="d-flex flex-wrap gap-2 justify-content-center mt-2">${e.ctl}</div><div class="small text-center mt-1" id="${e.id}-res" aria-live="polite"></div>${e.extra || ''}</div></div>
      <div class="mt-2"><button type="button" class="btn btn-sm btn-dark rounded-pill ex-tog" data-bs-toggle="collapse" data-bs-target="#ej-s${n}" aria-expanded="false" aria-controls="ej-s${n}"><i class="bi bi-chevron-down me-1"></i><span>Ejercicio: Inténtalo tú mismo</span></button></div>
      <div class="collapse" id="ej-s${n}"><div class="pt-2">${e.arb ? `<div class="u34-plan"><span class="small fw-bold me-1"><i class="bi bi-lightbulb-fill text-warning me-1"></i>Planteamiento:</span>${e.arb()}</div>` : ''}
        ${e.pasos().map((p, i) => X.st(i, p[0], p[1], (p[2] ? X.fd(p[2]) : '') + (p[3] || ''))).join('')}${X.st(e.pasos().length, 'r', 'Respuesta', `<div class="u33-ans">${e.res()}</div>`)}</div></div></div></div>`).join('');
    const sv = venn(Object.assign(L2('A en el comité', 'B en el comité', '#7048e8', '#1c7ed6'), { sm: 1, aria: 'Diagrama de Venn de los 10 comités' }));
    $('#co-venn').innerHTML = sv;
    const cv = $('#co-venn svg'), reg = c => (c.includes('A') ? 1 : 0) | (c.includes('B') ? 2 : 0);
    [3, 1, 2, 0].forEach(m => rot(cv, m, COM.filter(c => reg(c) === m)));
    X.math($('#ej-list'));
    pintaTetra(); pintaDrogas(); pintaComite();
  }
  /* las figuras se animan al entrar en pantalla; sin movimiento quedan quietas desde el inicio */
  function arranca(el) { if (!el || quieto()) { if (el) el.classList.remove('pre'); return; } if (el.dataset.vis) { el.classList.remove('pre'); X.replay(el, 'go'); } }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const el = en.target; el.dataset.vis = 1; el.classList.remove('pre'); X.replay(el, 'go'); io.unobserve(el); } }), { threshold: 0.35 });
    setTimeout(() => document.querySelectorAll('.u34-fig').forEach(f => quieto() ? f.classList.remove('pre') : io.observe(f)), 0);
  } else document.querySelectorAll('.u34-fig').forEach(f => f.classList.remove('pre'));

  /* =================== el árbol de la app inicia colapsado =================== */
  function arbolColapsado() {
    const s3 = $('#s3'), h = s3 && s3.querySelector('.sec-h'); if (!h || $('#u34-tr')) return;
    const w = document.createElement('div'); w.className = 'collapse'; w.id = 'u34-tr';
    while (h.nextSibling) w.appendChild(h.nextSibling);
    s3.appendChild(w);
    h.insertAdjacentHTML('afterend', `<div class="u34-colh"><div class="small"><i class="bi bi-diagram-3-fill text-primary me-1"></i>El <b>diagrama de árbol</b> ordena un experimento por etapas y multiplica por rama (regla del producto). Ábrelo cuando lo necesites para plantear un problema.</div><button type="button" class="btn btn-sm btn-dark rounded-pill ex-tog" data-bs-toggle="collapse" data-bs-target="#u34-tr" aria-expanded="false" aria-controls="u34-tr"><i class="bi bi-chevron-down me-1"></i><span>Mostrar el diagrama de árbol</span></button></div>`);
  }

  /* =================== eventos =================== */
  document.addEventListener('click', e => {
    const t = e.target, q = s => t.closest(s);
    let b;
    if ((b = q('[data-tor]'))) { TR.k = b.dataset.tor; torta(true); return; }
    if ((b = q('[data-vpp]'))) { if (b.dataset.vpp !== VP.p) { VP.p = b.dataset.vpp; VP.k = P0().inc[0].k; VP.paso = 0; lab(); } return; }
    if ((b = q('[data-vpi]'))) { VP.k = b.dataset.vpi; inciso(true); return; }
    if (q('#vp-b')) { construir(); return; }
    if (q('#vp-t')) { clearInterval(VP.tm); VP.tm = 0; VP.paso = P0().cons.length; construido(false); return; }
    if (q('#vp-0')) { clearInterval(VP.tm); VP.tm = 0; VP.paso = 0; construido(false); return; }
    if ((b = q('[data-tt]'))) { const k = +b.dataset.tt; if (k) tetraTira(k); else { TE.obs = {}; TE.n = 0; TE.ab = [1, 2, 3]; pintaTetra(); } return; }
    if ((b = q('[data-drr]'))) { DR.rep = b.dataset.drr === '1'; DR.g = null; DR.n = 0; DR.dos = 0; pintaDrogas(); return; }
    if ((b = q('[data-dr]'))) { const k = +b.dataset.dr; if (k) adivina(k); else { DR.g = null; DR.n = 0; DR.dos = 0; pintaDrogas(); } return; }
    if ((b = q('[data-co]'))) { const k = +b.dataset.co; if (k) comite(k); else { CO.sel = ''; CO.n = 0; CO.b = 0; pintaComite(); } }
  });
  /* un árbol que estaba colapsado se dibuja de nuevo al abrirlo, para ver crecer sus ramas */
  document.addEventListener('shown.bs.collapse', e => { if (quieto()) return; e.target.querySelectorAll(':scope .u34-tree').forEach(s => { const c = s.cloneNode(true); s.replaceWith(c); }); });

  traductor(); lab(); formulario(); ejercicios(); arbolColapsado();
})();
