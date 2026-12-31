/* LABORATORIO DE JUEGOS DE MATEMÁTICAS · window.JM
   Código, textos y figuras propios. Guía de diseño: docs/simulaciones/README.md
   Uso: <div class="jm" data-juego="nombre" data-op="variante"></div>  (JM.monta(nodo) lo arma)
   Requiere js/labs/motor-mat.js (MX) y js/views/util.js (Util.tex). Son ejercicios: no se guardan (README §11.1). */
(function () {
  'use strict';
  const X = window.MX, Q = X.Q, R = X.R, M = X.M, MD = X.MD, el = X.el, esc = X.esc;
  const COL = ['#1565C0', '#2E7D32', '#B45309', '#7B3FA0', '#C2255C', '#00838F'];
  const h = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const tex = (n) => { if (window.Util && Util.tex) Util.tex(n); };
  const ancho = (n) => Math.round(Math.max(290, Math.min(700, n.clientWidth ? n.clientWidth - 26 : 640)));
  const svgEn = (area, W, H, aria) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'jm-svg mx-fig'); s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.setAttribute('role', 'group'); s.setAttribute('aria-label', aria); area.append(s); return s; };
  const pulsa = (n, f) => { n.addEventListener('click', f); n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(e); } }); };
  const pasos = (l) => '<ol>' + l.map((x) => `<li>${x}</li>`).join('') + '</ol>';
  const frac = (n, d) => `\\dfrac{${n}}{${d}}`;
  const JUEGOS = {};
  let serie = 0;

  /* ===================== Marco común: niveles, 5 retos, comprobar, ver respuesta =====================
     J = { niveles:[…], crear(nivel, area) → { enun, revisa() → {ok, msg}, resp } } */
  function marco(raiz, J) {
    const id = 'jm-r' + (++serie), N = 5;
    raiz.innerHTML = `<div class="jm-top"><div class="jm-niv" role="group" aria-label="Nivel">${J.niveles.map((n, i) => `<button type="button" data-n="${i}" aria-pressed="${!i}">${i + 1}. ${n}</button>`).join('')}</div><div class="jm-marc" aria-live="polite"></div></div>
      <div class="jm-enun" aria-live="polite"></div><div class="jm-area"></div><p class="lab-msg" role="status"></p><div class="jm-resp" id="${id}" hidden></div>
      <div class="jm-bot"><button type="button" class="btn-lab" data-a="ok">Comprobar</button><button type="button" class="btn-lab btn-lab--sec" data-a="sig">Siguiente</button>
      <button type="button" class="btn-lab btn-lab--sec" data-a="ver" aria-expanded="false" aria-controls="${id}"><i class="bi bi-eye" aria-hidden="true"></i> <span>Mostrar respuesta</span></button>
      <button type="button" class="btn-lab btn-lab--sec" data-a="rei">Reiniciar</button></div>`;
    const $ = (s) => raiz.querySelector(s), msg = $('.lab-msg'), resp = $('.jm-resp'), ver = $('[data-a="ver"]');
    let niv = 0, k = 0, bien = 0, reto, intentos, cerrado, fin;
    const marca = () => { $('.jm-marc').innerHTML = `Reto <b>${Math.min(k + 1, N)}</b> de ${N} · Bien al primer intento: <b>${bien}</b>`; };
    function abre(si) { resp.hidden = !si; ver.setAttribute('aria-expanded', String(si)); ver.querySelector('span').textContent = si ? 'Ocultar respuesta' : 'Mostrar respuesta'; ver.querySelector('i').className = 'bi bi-eye' + (si ? '-slash' : ''); }
    function nuevo() {
      intentos = 0; cerrado = false; fin = false; X.sinAviso ? X.sinAviso(msg) : (msg.textContent = '', msg.className = 'lab-msg'); abre(false);
      const area = $('.jm-area'); area.textContent = ''; reto = raiz._reto = J.crear(niv, area); /* _reto: para las pruebas automáticas */
      $('.jm-enun').innerHTML = reto.enun; resp.innerHTML = reto.resp; $('[data-a="sig"]').textContent = 'Siguiente'; $('[data-a="ok"]').disabled = false; marca(); tex(raiz);
    }
    function di(ok, t) { msg.className = 'lab-msg tarjeta ' + (ok ? 'tarjeta--ej' : 'tarjeta--alerta'); msg.innerHTML = t; tex(msg); }
    raiz.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => { niv = +b.dataset.n; k = bien = 0; raiz.querySelectorAll('[data-n]').forEach((o) => o.setAttribute('aria-pressed', String(o === b))); nuevo(); }));
    $('[data-a="ok"]').addEventListener('click', () => {
      const r = reto.revisa(); if (r.falta) { di(false, r.msg); return; }
      intentos++;
      if (r.ok) { if (!cerrado && intentos === 1) { bien++; marca(); } cerrado = true; $('[data-a="ok"]').disabled = true; di(true, '<b>¡Correcto!</b> ' + (r.msg || '')); } else di(false, r.msg);
    });
    $('[data-a="sig"]').addEventListener('click', () => {
      if (fin) { k = bien = 0; nuevo(); return; }
      if (k + 1 >= N) { fin = true; di(true, `<b>Terminaste la ronda.</b> Resolviste ${bien} de ${N} al primer intento.${bien >= 4 && niv < J.niveles.length - 1 ? ' Prueba el siguiente nivel.' : ''}`); $('[data-a="sig"]').textContent = 'Otra ronda'; $('[data-a="ok"]').disabled = true; return; }
      k++; nuevo();
    });
    $('[data-a="rei"]').addEventListener('click', () => { k = bien = 0; nuevo(); });
    ver.addEventListener('click', () => { const si = resp.hidden; if (si) cerrado = true; abre(si); });
    nuevo();
  }

  /* ===================== Figura de fracciones: círculo, barra o recta con partes que se tocan ===================== */
  function figura(svg, o) { /* o: {forma, d, ent, sel:Set, W, cambia} */
    const { forma, d, ent, sel, W } = o; X.clear(svg);
    const pinta = [];
    const parte = (i, tag, at) => {
      const n = el(tag, Object.assign({ class: 'jm-parte', stroke: '#1f2937', 'stroke-width': 1.5, tabindex: 0, role: 'button' }, at), svg);
      const p = () => { const s = sel.has(i); n.setAttribute('fill', s ? COL[Math.floor(i / d) % 6] : '#fff'); n.setAttribute('aria-pressed', String(s)); };
      n.setAttribute('aria-label', `Parte ${i % d + 1} de ${d}, entero ${Math.floor(i / d) + 1}`); p(); pinta.push(p);
      pulsa(n, () => { sel.has(i) ? sel.delete(i) : sel.add(i); p(); o.cambia(); });
    };
    if (forma === 'circulo') {
      const c = W / ent, r = Math.min(c / 2 - 8, 105), H = 2 * r + 16; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      for (let e = 0; e < ent; e++) { const cx = c * e + c / 2, cy = H / 2;
        for (let j = 0; j < d; j++) {
          if (d === 1) { parte(e, 'circle', { cx, cy, r }); continue; }
          const a = 2 * Math.PI * j / d - Math.PI / 2, b = 2 * Math.PI * (j + 1) / d - Math.PI / 2, P = (t) => (cx + r * Math.cos(t)).toFixed(2) + ',' + (cy + r * Math.sin(t)).toFixed(2);
          parte(e * d + j, 'path', { d: `M${cx},${cy}L${P(a)}A${r},${r} 0 0 1 ${P(b)}Z` });
        } }
    } else if (forma === 'barra') {
      const H = ent * 70; svg.setAttribute('viewBox', `0 0 ${W} ${H}`); const w = (W - 8) / d;
      for (let e = 0; e < ent; e++) for (let j = 0; j < d; j++) parte(e * d + j, 'rect', { x: 4 + j * w, y: 6 + e * 70, width: w, height: 56 });
    } else {
      const H = 100, x0 = 22, x1 = W - 22, T = ent * d, sx = (i) => x0 + (x1 - x0) * i / T; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      el('line', { x1: x0 - 12, x2: x1 + 12, y1: 50, y2: 50, stroke: '#1f2937', 'stroke-width': 3 }, svg);
      const tramo = el('line', { x1: x0, x2: x0, y1: 50, y2: 50, stroke: COL[0], 'stroke-width': 9, 'stroke-linecap': 'round' }, svg);
      const bola = el('circle', { cy: 50, r: 11, fill: COL[0], stroke: '#fff', 'stroke-width': 3 }, svg);
      const p = () => { bola.setAttribute('cx', sx(sel.size)); tramo.setAttribute('x2', sx(sel.size)); };
      for (let i = 0; i <= T; i++) {
        const E = i % d === 0; el('line', { x1: sx(i), x2: sx(i), y1: E ? 32 : 40, y2: E ? 68 : 60, stroke: '#1f2937', 'stroke-width': E ? 3 : 1.5 }, svg);
        if (E) el('text', { x: sx(i), y: 90, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 700, text: i / d }, svg);
        const w = (x1 - x0) / T, z = el('rect', { x: sx(i) - w / 2, y: 18, width: w, height: 62, fill: 'transparent', class: 'jm-parte', role: 'button', tabindex: 0, 'aria-label': `Marca ${i} de ${d} partes por entero` }, svg);
        pulsa(z, () => { sel.clear(); for (let k = 0; k < i; k++) sel.add(k); p(); o.cambia(); });
      }
      p();
    }
  }
  const mixto = (n, d) => { const e = Math.floor(n / d), r = n % d; return !r ? String(e) : e ? `${e}\\,${frac(r, d)}` : frac(r, d); };
  const primeros = (n) => new Set(Array.from({ length: n }, (_, i) => i));
  const FORMAS = [['circulo', 'Círculo'], ['barra', 'Barra'], ['recta', 'Recta']];

  /* ---------- Taller de fracciones (exploración libre) ---------- */
  JUEGOS.taller = (raiz) => {
    const st = { forma: 'circulo', d: 4, ent: 1, sel: primeros(3) };
    raiz.innerHTML = `<div class="jm-top"><div class="jm-niv" role="group" aria-label="Representación">${FORMAS.map((f) => `<button type="button" data-f="${f[0]}">${f[1]}</button>`).join('')}</div>
      <div class="jm-niv" role="group" aria-label="Número de enteros">${[1, 2, 3].map((e) => `<button type="button" data-e="${e}">${e} ${e > 1 ? 'enteros' : 'entero'}</button>`).join('')}</div></div>
      <div class="jm-area"><div class="ctl"></div><div class="fig"></div><div class="jm-lee" aria-live="polite"></div></div>
      <div class="jm-bot"><button type="button" class="btn-lab" data-p="2">Partir cada parte en 2</button><button type="button" class="btn-lab" data-p="3">Partir cada parte en 3</button><button type="button" class="btn-lab btn-lab--sec" data-p="s">Simplificar</button><button type="button" class="btn-lab btn-lab--sec" data-p="0">Borrar</button></div><p class="lab-msg" role="status"></p>`;
    const $ = (s) => raiz.querySelector(s), svg = svgEn($('.fig'), 640, 200, 'Figura dividida en partes iguales'), msg = $('.lab-msg');
    const lee = () => { const n = st.sel.size, d = st.d, g = Q.F(n, d), D = X.decimalParts(n, d);
      let t = frac(n, d); if (n && g[1] !== d) t += ' = ' + Q.tex(g); if (n > g[1] * n / g[0] && g[1] > 1 && n > d) t += ' = ' + mixto(g[0], g[1]);
      $('.jm-lee').innerHTML = M(t) + `<span>Decimal: ${M(X.decTex(D))}</span><span>Porcentaje: ${M((D.per ? '\\approx ' : '') + X.fmt(100 * n / d, 2) + '\\,\\%')}</span>`; tex($('.jm-lee')); };
    const di = (t) => { msg.className = 'lab-msg' + (t ? ' tarjeta tarjeta--def' : ''); msg.innerHTML = t; tex(msg); };
    const dib = () => { figura(svg, Object.assign({ W: ancho($('.jm-area')), cambia: () => { di(''); lee(); } }, st));
      raiz.querySelectorAll('[data-f]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === st.forma))); raiz.querySelectorAll('[data-e]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.e === st.ent)));
      raiz.querySelectorAll('[data-p="2"],[data-p="3"]').forEach((b) => { b.disabled = st.d * b.dataset.p > 24; }); lee(); };
    let listo = false;
    const S = X.sliders($('.ctl'), [['d', 'Partes iguales de cada entero', 1, 24, 1, st.d]], (o) => { if (!listo || o.d === st.d) return; st.d = o.d; st.sel = primeros(Math.min(st.sel.size, o.d * st.ent)); di(''); dib(); });
    listo = true;
    const ponD = (d, sel) => { st.d = d; st.sel = sel; S.set('d', d); dib(); };
    raiz.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const n = st.sel.size, d = st.d;
      if (b.dataset.f) { st.forma = b.dataset.f; if (st.forma === 'recta') st.sel = primeros(n); dib(); }
      if (b.dataset.e) { st.ent = +b.dataset.e; st.sel = primeros(Math.min(n, d * st.ent)); dib(); }
      const p = b.dataset.p; if (!p) return;
      if (p === '0') { st.sel = new Set(); di(''); dib(); return; }
      if (p === 's') { const g = X.gcd(n, d); if (!n || g < 2) { di('Ya está en su forma más simple.'); return; } ponD(d / g, primeros(n / g)); di(`Se juntaron las partes de ${g} en ${g}: ${M(`${frac(n, d)} = ${frac(`${n} \\div ${g}`, `${d} \\div ${g}`)} = ${frac(n / g, d / g)}`)}`); return; }
      const s = new Set(); st.sel.forEach((i) => { for (let k = 0; k < +p; k++) s.add(i * p + k); }); ponD(d * p, s);
      di(`Lo coloreado no cambió: ${M(`${frac(n, d)} = ${frac(`${n} \\cdot ${p}`, `${d} \\cdot ${p}`)} = ${frac(n * p, d * p)}`)}`); });
    dib();
  };

  /* ---------- Construye la fracción ---------- */
  JUEGOS.construye = (raiz) => marco(raiz, { niveles: ['Fracción propia', 'Equivalente', 'Mayor que 1'], crear(niv, area) {
    let n, d, veta = 0; const ent = niv === 2 ? 3 : 1;
    if (niv === 0) { d = R.int(3, 10); n = R.int(1, d - 1); } else if (niv === 1) { d = R.pick([2, 3, 4, 5, 6]); do { n = R.int(1, d - 1); } while (X.gcd(n, d) > 1); veta = d; } else { d = R.int(2, 6); do { n = R.int(d + 1, 3 * d - 1); } while (n % d === 0); }
    const st = { forma: R.pick(['circulo', 'barra']), d: 1, ent, sel: new Set(), W: ancho(area), cambia: () => {} };
    area.append(h('<div class="ctl"></div>')); const svg = svgEn(area, 640, 200, 'Colorea las partes');
    X.sliders(area.querySelector('.ctl'), [['d', 'Partes iguales de cada entero', 1, 12, 1, 1]], (o) => { st.d = o.d; st.sel.clear(); figura(svg, st); });
    const k = Math.floor(12 / d);
    return { enun: `Elige en cuántas partes dividir y colorea para mostrar ${M(niv === 2 && R.int(0, 1) ? mixto(n, d) : frac(n, d))}${veta ? `, <b>sin</b> dividir en ${d} partes` : ''}.`,
      revisa() { const a = st.sel.size, b = st.d; if (!a) return { falta: 1, msg: 'Toca las partes de la figura para colorearlas.' };
        if (veta && b === veta) return { ok: false, msg: `El valor puede ser correcto, pero hay que usar otra cantidad de partes que no sea ${d}.` };
        return Q.eq([a, b], [n, d]) ? { ok: true, msg: M(`${frac(a, b)}${b !== d ? ' = ' + frac(n, d) : ''}`) } : { ok: false, msg: `Coloreaste ${M(frac(a, b))}, que es ${a * d < n * b ? 'menor' : 'mayor'} que lo pedido.` }; },
      resp: veta ? pasos([`Multiplica numerador y denominador por el mismo número, por ejemplo 2: ${M(`${frac(n, d)} = ${frac(n * 2, d * 2)}`)}`, `Divide en ${d * 2} partes y colorea ${n * 2}.${k > 2 ? ` También sirve ${M(frac(n * 3, d * 3))}.` : ''}`]) : pasos([`El denominador dice en cuántas partes se divide cada entero: ${d}.`, `El numerador dice cuántas se colorean: ${n}.${n > d ? ` Son ${M(mixto(n, d))}: enteros completos y una parte.` : ''}`]) };
  } });

  /* ---------- Arma con piezas (fracciones unitarias) ---------- */
  const PZ = [[2, '#1565C0'], [3, '#2E7D32'], [4, '#7B3FA0'], [6, '#B45309'], [8, '#C2255C'], [12, '#475569']];
  const NOM = { 2: 'medio', 3: 'tercio', 4: 'cuarto', 6: 'sexto', 8: 'octavo', 12: 'doceavo' };
  JUEGOS.piezas = (raiz) => marco(raiz, { niveles: ['Dos piezas', 'Tres piezas', 'Hasta 2 enteros'], crear(niv, area) {
    const ent = niv === 2 ? 2 : 1, k = niv + 2; let sol, T;
    do { sol = Array.from({ length: niv === 2 ? R.int(4, 5) : k }, () => R.pick(PZ)[0]).sort((a, b) => a - b); T = sol.reduce((s, d) => Q.add(s, [1, d]), [0, 1]); } while (Q.cmp(T, [ent, 1]) > 0 || (niv === 2 && Q.cmp(T, [1, 1]) <= 0) || new Set(sol).size < 2 || T[1] > (niv ? 24 : 12));
    const n = sol.length, puestas = [];
    area.append(h(`<div class="jm-barra" style="--ent:${ent}" aria-label="Barra que mide ${ent} ${ent > 1 ? 'enteros' : 'entero'}"></div>`), h('<div class="jm-lee" aria-live="polite"></div>'), h('<div class="jm-fila" role="group" aria-label="Piezas disponibles"></div>'));
    const barra = area.querySelector('.jm-barra'), lee = area.querySelector('.jm-lee'), caja = area.querySelector('.jm-fila');
    const suma = () => puestas.reduce((s, d) => Q.add(s, [1, d]), [0, 1]);
    const dib = () => { barra.textContent = ''; puestas.forEach((d, i) => { const b = h(`<button type="button" style="width:${100 / d / ent}%;background:${PZ.find((p) => p[0] === d)[1]}" aria-label="Quitar la pieza de un ${NOM[d]}">${d < 12 / ent + 1 ? M(frac(1, d)) : ''}</button>`); b.addEventListener('click', () => { puestas.splice(i, 1); dib(); }); barra.append(b); });
      barra.append(h(`<span class="jm-meta" style="left:calc(${100 * Q.val(T) / ent}% - 2px)"></span>`));
      lee.innerHTML = puestas.length ? M(puestas.map((d) => frac(1, d)).join(' + ')) : 'Toca una pieza o arrástrala a la barra. Toca una pieza colocada para quitarla.'; tex(area); };
    const pon = (d) => { if (Q.cmp(Q.add(suma(), [1, d]), [ent, 1]) <= 0) { puestas.push(d); dib(); } else lee.textContent = 'Esa pieza ya no cabe. Quita alguna.'; };
    PZ.forEach(([d, c]) => { const b = h(`<button type="button" class="jm-ficha" style="--fc:${c}" aria-label="Agregar pieza de un ${NOM[d]}">${M(frac(1, d))}</button>`); caja.append(b); arrastra(b, barra, () => pon(d)); });
    dib();
    return { enun: `Llega justo a la línea roja, ${M(Q.tex(T))}, con <b>exactamente ${n} piezas</b>.`,
      revisa() { if (!puestas.length) return { falta: 1, msg: 'Coloca piezas en la barra.' }; const s = suma(); if (!Q.eq(s, T)) return { ok: false, msg: `Tus piezas suman ${M(Q.tex(s))}. Te ${Q.cmp(s, T) < 0 ? 'falta' : 'sobra'} ${M(Q.tex(Q.sub(Q.cmp(s, T) < 0 ? T : s, Q.cmp(s, T) < 0 ? s : T)))}.` };
        return puestas.length === n ? { ok: true, msg: M(puestas.map((d) => frac(1, d)).join('+') + '=' + Q.tex(T)) } : { ok: false, msg: `La suma es correcta, pero usaste ${puestas.length} piezas y se piden ${n}. Cambia una pieza por otras equivalentes.` }; },
      resp: (() => { const m = sol.reduce((a, b) => X.lcm(a, b), 1); return `<p>Una solución (puede haber otras), con denominador común ${m}:</p>` + MD(sol.map((d) => frac(1, d)).join('+') + ' = ' + sol.map((d) => frac(m / d, m)).join('+') + ' = ' + Q.tex(T)); })() };
  } });
  /* arrastre con ratón o dedo; un toque sin mover equivale a colocar */
  function arrastra(b, zona, pon) {
    let f = null, x0, y0, movio = false;
    b.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; movio = false; b.setPointerCapture(e.pointerId); });
    b.addEventListener('pointermove', (e) => { if (!b.hasPointerCapture(e.pointerId)) return; if (!f && Math.hypot(e.clientX - x0, e.clientY - y0) > 8) { movio = true; f = b.cloneNode(true); f.classList.add('lleva'); document.body.append(f); } if (f) { f.style.left = e.clientX - 26 + 'px'; f.style.top = e.clientY - 26 + 'px'; } });
    const fin = (e) => { if (!f) return; f.remove(); f = null; const r = zona.getBoundingClientRect(); if (e.type === 'pointerup' && e.clientX > r.left - 10 && e.clientX < r.right + 10 && e.clientY > r.top - 25 && e.clientY < r.bottom + 25) pon(); };
    b.addEventListener('pointerup', fin); b.addEventListener('pointercancel', fin);
    b.addEventListener('click', () => { if (movio) { movio = false; return; } pon(); });
  }

  /* ---------- Parejas: cada mazo devuelve [clave, cartaA, cartaB, textoA, textoB] sin claves repetidas ---------- */
  const mini = (n, d, circ) => { let s = '<svg viewBox="0 0 64 64" aria-hidden="true">'; for (let j = 0; j < d; j++) { const f = j < n ? '#1565C0' : '#fff';
    if (circ) { const P = (t) => `${(32 + 29 * Math.cos(t)).toFixed(1)},${(32 + 29 * Math.sin(t)).toFixed(1)}`, a = 2 * Math.PI * j / d - Math.PI / 2, b = a + 2 * Math.PI / d; s += `<path d="M32,32L${P(a)}A29,29 0 0 1 ${P(b)}Z" fill="${f}" stroke="#1f2937"/>`; } else s += `<rect x="${2 + 60 * j / d}" y="16" width="${60 / d}" height="32" fill="${f}" stroke="#1f2937"/>`; } return s + '</svg>'; };
  const RAD = (g, e) => { const [n, d] = Q.F(g, e || 180); return n === 0 ? '0' : d === 1 ? (n === 1 ? '\\pi' : n + '\\pi') : `\\dfrac{${n === 1 ? '' : n}\\pi}{${d}}`; };
  const toma = (l, n) => R.shuffle(l).slice(0, n);
  const MAZOS = {
    fracciones: (n) => toma([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [3, 8], [5, 8]], n).map(([a, b]) => { const k = b <= 5 ? R.int(2, 3) : 1, t = b % 3 ? R.int(0, 3) : R.int(0, 1), B = [mini(a, b, true), mini(a, b, false), M(X.fmt(a / b, 3)), M(X.fmt(100 * a / b, 1) + '\\,\\%')][t]; return [a + '/' + b, M(frac(a * k, b * k)), B, `${a * k} entre ${b * k}`, t < 2 ? `Figura con ${a} de ${b} partes coloreadas` : t === 2 ? X.fmt(a / b, 3) : X.fmt(100 * a / b, 1) + ' por ciento']; }),
    cuadraticas: (n) => { const o = {}; while (Object.keys(o).length < n) { const p = R.nz(-6, 6), q = R.nz(-6, 6), s = p + q, m = p * q, f = (r) => `(x ${r < 0 ? '-' : '+'} ${Math.abs(r)})`; const u = p <= q ? [p, q] : [q, p], A = u[0] === u[1] ? f(p) + '^2' : f(u[0]) + f(u[1]), B = X.terms([[1, 'x^2'], [s, 'x'], [m, '']]); o[u] = [String(u), M(A), M(B), A, B]; } return Object.values(o); },
    trig: (n) => toma([['1/2', ['\\operatorname{sen} 30°', '\\cos 60°'], '\\dfrac{1}{2}'], ['r3/2', ['\\cos 30°', '\\operatorname{sen} 60°'], '\\dfrac{\\sqrt{3}}{2}'], ['r2/2', ['\\operatorname{sen} 45°', '\\cos 45°'], '\\dfrac{\\sqrt{2}}{2}'], ['r3/3', ['\\tan 30°', '\\cot 60°'], '\\dfrac{\\sqrt{3}}{3}'], ['r3', ['\\tan 60°', '\\cot 30°'], '\\sqrt{3}'], ['1', ['\\tan 45°', '\\cot 45°'], '1'], ['2', ['\\sec 60°', '\\csc 30°'], '2'], ['r2', ['\\sec 45°', '\\csc 45°'], '\\sqrt{2}']], n).map(([k, a, b]) => { const A = R.pick(a); return [k, M(A), M(b), A, b]; }),
    angulos: (n) => toma([30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330, 360], n).map((g) => [String(g), M(g + '°'), M(RAD(g)), g + ' grados', RAD(g) + ' radianes']),
    logs: (n) => { const o = {}; while (Object.keys(o).length < n) { const b = R.pick([2, 3, 5, 10]), k = R.int(-2, b === 2 ? 5 : 3), N = k < 0 ? frac(1, Math.pow(b, -k)) : String(Math.pow(b, k)), A = `\\log_{${b}} ${N} = ${k}`, B = `${b}^{${k}} = ${N}`; o[b + '^' + k] = [b + '^' + k, M(A), M(B), A, B]; } return Object.values(o); }
  };
  JUEGOS.parejas = (raiz, mazo) => {
    const NV = [['Fácil', 4, 0], ['Más cartas', 6, 0], ['De memoria', 6, 1]]; let niv = 0, cartas, sel, tapa, ok, intentos, espera = 0;
    raiz.innerHTML = `<div class="jm-top"><div class="jm-niv" role="group" aria-label="Nivel">${NV.map((n, i) => `<button type="button" data-n="${i}">${i + 1}. ${n[0]}</button>`).join('')}</div><div class="jm-marc" aria-live="polite"></div></div>
      <div class="jm-enun">Elige dos cartas que valgan lo mismo.</div><div class="jm-cartas"></div><p class="lab-msg" role="status"></p><div class="jm-bot"><button type="button" class="btn-lab" data-a="n">Cartas nuevas</button><button type="button" class="btn-lab btn-lab--sec" data-a="v"><i class="bi bi-eye" aria-hidden="true"></i> Mostrar respuestas</button></div>`;
    const $ = (s) => raiz.querySelector(s), mesa = $('.jm-cartas'), msg = $('.lab-msg');
    const di = (b, t) => { msg.className = 'lab-msg tarjeta ' + (b ? 'tarjeta--ej' : 'tarjeta--alerta'); msg.innerHTML = t; tex(msg); };
    const marca = () => { $('.jm-marc').innerHTML = `Parejas: <b>${ok}</b> de ${NV[niv][1]} · Intentos: <b>${intentos}</b>`; };
    const cara = (i, on) => { const c = cartas[i], b = mesa.children[i]; b.classList.toggle('tapada', !on); b.innerHTML = on ? c.html : '?'; b.setAttribute('aria-label', on ? c.txt : 'Carta tapada ' + (i + 1)); tex(b); };
    const cierra = (i) => { cartas[i].par = true; const b = mesa.children[i]; cara(i, true); b.classList.add('par'); b.disabled = true; b.setAttribute('aria-pressed', 'false'); };
    function nuevo() { clearTimeout(espera); espera = 0; tapa = NV[niv][2]; sel = []; ok = intentos = 0; msg.className = 'lab-msg'; msg.textContent = '';
      cartas = R.shuffle(MAZOS[mazo || 'fracciones'](NV[niv][1]).flatMap((p) => [{ k: p[0], html: p[1], txt: p[3] }, { k: p[0], html: p[2], txt: p[4] }]));
      mesa.innerHTML = cartas.map((c, i) => `<button type="button" class="jm-carta" data-i="${i}" aria-pressed="false"></button>`).join(''); cartas.forEach((c, i) => cara(i, !tapa));
      raiz.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n === niv))); marca(); }
    mesa.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b || espera) return; const i = +b.dataset.i; if (cartas[i].par) return;
      if (sel.includes(i)) { if (!tapa) { sel = []; b.setAttribute('aria-pressed', 'false'); } return; }
      sel.push(i); b.setAttribute('aria-pressed', 'true'); if (tapa) cara(i, true); if (sel.length < 2) return;
      intentos++; const [a, c] = sel, bien = cartas[a].k === cartas[c].k; sel = [];
      if (bien) { ok++; cierra(a); cierra(c); di(true, ok === NV[niv][1] ? `<b>¡Terminaste!</b> ${ok} parejas en ${intentos} intentos.` : 'Son equivalentes.'); }
      else { di(false, 'No valen lo mismo. Prueba con otra.'); espera = setTimeout(() => { espera = 0; [a, c].forEach((j) => { mesa.children[j].setAttribute('aria-pressed', 'false'); if (tapa) cara(j, false); }); }, tapa ? 1300 : 500); }
      marca(); });
    raiz.addEventListener('click', (e) => { const b = e.target.closest('[data-n],[data-a]'); if (!b) return; if (b.dataset.n) { niv = +b.dataset.n; nuevo(); } if (b.dataset.a === 'n') nuevo();
      if (b.dataset.a === 'v') { clearTimeout(espera); espera = 0; const o = {}; cartas.forEach((c) => { (o[c.k] = o[c.k] || []).push(c.html); }); cartas.forEach((c, i) => cierra(i)); di(true, '<b>Parejas:</b><div class="jm-rejilla">' + Object.values(o).map((p) => `<span class="jm-fila">${p[0]} <b>y</b> ${p[1]}</span>`).join('') + '</div>'); msg.querySelectorAll('svg').forEach((s) => { s.style.width = '48px'; }); } });
    nuevo();
  };

  /* ---------- Saltos en la recta: suma y resta de enteros ---------- */
  JUEGOS.enteros = (raiz) => marco(raiz, { niveles: ['Sumas', 'Restas', 'Tres términos'], crear(niv, area) {
    const par = (v) => v < 0 ? `(${v})` : String(v); let a, t, res;
    do { a = R.int(-9, 9); t = Array.from({ length: niv === 2 ? 2 : 1 }, () => [niv === 0 ? 1 : niv === 1 ? -1 : R.pick([1, -1]), R.nz(-9, 9)]); res = t.reduce((s, q) => s + q[0] * q[1], a); } while (Math.abs(res) > 12 || res === a || t.reduce((s, q) => { s.v += q[0] * q[1]; s.m = Math.max(s.m, Math.abs(s.v)); return s; }, { v: a, m: 0 }).m > 12);
    const W = ancho(area), svg = svgEn(area, W, 170, 'Recta numérica de menos 13 a 13'), lee = h('<div class="jm-lee" aria-live="polite"></div>'); area.append(lee); let p = a;
    const C = X.cart(svg, { W, H: 170, x0: -13, x1: 13, y0: -1, y1: 3, step: 1, lstep: W < 480 ? 4 : 2, yaxis: false, grid: false, xn: '' });
    for (let i = -12; i <= 12; i++) C.seg(i, -0.15, i, 0.15, { col: '#475569', w: i ? 1.5 : 3 });
    C.pt(a, 0, { col: '#B45309', label: 'inicio', dx: 0, dy: 34, anchor: 'middle', r: 6 });
    const di = () => { lee.innerHTML = `Tu punto está en <b>${p}</b>`; };
    C.drag(a, 0, (x) => { p = Math.round(x); di(); return Math.abs(p) <= 12 ? undefined : false; }, { only: 'x', snap: 1, aria: 'Punto de respuesta; muévelo con las flechas', col: '#1565C0' }); di();
    const arco = () => { let v = a; t.forEach((q, i) => { const w = v + q[0] * q[1], x1 = C.sx(v), x2 = C.sx(w), y = C.sy(0) - 14, al = Math.min(100, 26 + Math.abs(x2 - x1) / 2); const f = el('path', { d: `M${x1},${y}Q${(x1 + x2) / 2},${y - al} ${x2},${y}`, fill: 'none', stroke: q[0] * q[1] > 0 ? '#2E7D32' : '#C62828', 'stroke-width': 3 }, C.g); X.animatePath && X.animatePath(f, 700); el('path', { d: `M${x2},${y + 4}l-6,-10h12z`, fill: q[0] * q[1] > 0 ? '#2E7D32' : '#C62828' }, C.g); v = w; }); };
    const ex = a + t.map((q) => (q[0] > 0 ? ' + ' : ' - ') + par(q[1])).join(''), eq = t.map((q) => { const s = q[0] * q[1]; return (s > 0 ? ' + ' : ' - ') + Math.abs(s); }).join('');
    return { enun: `Arrastra el punto azul hasta el resultado de ${M(ex)}.`, revisa() { if (p !== res) return { ok: false, msg: `${p} no es el resultado. Empieza en ${a} y piensa hacia dónde es cada salto.` }; arco(); return { ok: true, msg: M(`${ex} = ${a}${eq} = ${res}`) }; },
      resp: pasos([`Empieza en ${a}.`].concat(t.map((q) => { const s = q[0] * q[1]; return `${q[0] > 0 ? 'Sumar' : 'Restar'} ${M(par(q[1]))} es avanzar ${Math.abs(s)} a la ${s > 0 ? 'derecha' : 'izquierda'}.`; }), [M(`${ex} = ${a}${eq} = ${res}`)])) };
  } });

  /* ---------- Mezclas proporcionales ---------- */
  JUEGOS.mezcla = (raiz) => marco(raiz, { niveles: ['Escala entera', 'Valor faltante', 'Total fijo'], crear(niv, area) {
    let a, b, k, m; do { a = R.int(1, 5); b = R.int(1, 5); } while (a === b || X.gcd(a, b) > 1); k = R.int(2, 4);
    do { m = R.int(2, Math.floor(20 / Math.max(a, b))); } while (niv === 1 && (m === k || (m % k === 0 || k % m === 0) && Math.max(a, b) < 5));
    const g = niv === 1 ? [a * k, b * k] : [a, b], r = [a * m, b * m], fijo = niv < 2, st = { a: fijo ? r[0] : 1, b: 1 };
    const color = (x, y) => { const f = y / (x + y), T = [[30, 100, 200], [40, 150, 60], [245, 205, 20]], k = f < 0.5 ? 0 : 1, t = 2 * f - k; return `rgb(${T[k].map((v, i) => Math.round(v + (T[k + 1][i] - v) * t)).join(',')})`; }, claro = (x, y) => y / (x + y) > 0.7 ? '#1f2937' : '#fff';
    const gotas = (n, c) => `<div class="jm-tubo">${`<i style="background:${c}"></i>`.repeat(n)}</div>`;
    area.append(h('<div class="ctl"></div>'), h('<div class="jm-dos"></div>')); const dos = area.querySelector('.jm-dos');
    X.sliders(area.querySelector('.ctl'), (fijo ? [] : [['a', 'Gotas de azul', 1, 25, 1, 1]]).concat([['b', 'Gotas de amarillo', 1, 25, 1, 1]]), (o) => { Object.assign(st, o);
      dos.innerHTML = [[g[0], g[1], 'Muestra'], [st.a, st.b, 'Tu mezcla']].map((q) => `<div><b>${q[2]}: ${q[0]} azul y ${q[1]} amarillo</b>${gotas(q[0], '#1e64c8')}${gotas(q[1], '#f5cd14')}<div class="jm-color" style="background:${color(q[0], q[1])};color:${claro(q[0], q[1])}">${q[2]}</div></div>`).join(''); });
    return { enun: niv === 2 ? `La muestra lleva ${g[0]} de azul por ${g[1]} de amarillo. Prepara el mismo tono con <b>${r[0] + r[1]} gotas en total</b>.` : `La muestra lleva ${g[0]} de azul por ${g[1]} de amarillo. Con <b>${r[0]} gotas de azul</b>, ¿cuántas de amarillo dan el mismo tono?`,
      revisa() { if (niv === 2 && st.a + st.b !== r[0] + r[1]) return { ok: false, msg: `Llevas ${st.a + st.b} gotas y deben ser ${r[0] + r[1]}.` }; return st.a === r[0] && st.b === r[1] ? { ok: true, msg: M(`${frac(g[0], g[1])} = ${frac(r[0], r[1])}`) } : { ok: false, msg: `${M(`${frac(st.a, st.b)}`)} no es proporcional a ${M(frac(g[0], g[1]))}: tu mezcla tiene ${st.b * r[0] > st.a * r[1] ? 'más' : 'menos'} amarillo del necesario.` }; },
      resp: niv === 2 ? pasos([`Cada tanto completo lleva ${a} + ${b} = ${a + b} gotas.`, `En ${r[0] + r[1]} gotas caben ${M(frac(r[0] + r[1], a + b) + ' = ' + m)} tantos.`, `Azul: ${M(`${a} \\cdot ${m} = ${r[0]}`)}. Amarillo: ${M(`${b} \\cdot ${m} = ${r[1]}`)}.`]) : pasos([`Escribe la proporción: ${M(`${frac(g[0], g[1])} = ${frac(r[0], 'x')}`)}`, `Despeja: ${M(`x = ${frac(`${r[0]} \\cdot ${g[1]}`, g[0])} = ${r[1]}`)}`]) };
  } });

  /* ---------- Junta términos semejantes ---------- */
  JUEGOS.terminos = (raiz) => marco(raiz, { niveles: ['x y números', 'Dos variables', 'Con exponentes'], crear(niv, area) {
    const T = [['x', ''], ['x', 'y', ''], ['x^2', 'x', 'xy', '']][niv]; let L, tot;
    do { L = Array.from({ length: [5, 6, 8][niv] }, (_, i) => ({ c: R.nz(-6, 9), t: T[i < T.length ? i : R.int(0, T.length - 1)] })); tot = T.map((t) => [L.filter((q) => q.t === t).reduce((s, q) => s + q.c, 0), t]); } while (tot.some((q) => q[0] === 0));
    L = R.shuffle(L); const ini = X.terms(L.map((q) => [q.c, q.t])); let sel = -1, cur = L.slice();
    area.append(h('<div class="jm-fila" role="group" aria-label="Términos" style="justify-content:center"></div>'), h('<div class="jm-lee" aria-live="polite"></div>')); const caja = area.firstChild, lee = area.lastChild;
    const dib = (t) => { caja.innerHTML = cur.map((q, i) => `<button type="button" class="jm-ficha" data-i="${i}" style="--fc:${COL[T.indexOf(q.t)]}" aria-pressed="${i === sel}">${M((q.c > 0 ? '+' : '') + X.cx(q.c, q.t))}</button>`).join(''); lee.innerHTML = M(X.terms(cur.map((q) => [q.c, q.t]))) + (t ? `<span>${t}</span>` : ''); tex(area); };
    caja.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; if (sel === i) { sel = -1; dib(); return; } if (sel < 0) { sel = i; dib(); caja.children[i].focus(); return; }
      const p = cur[sel], q = cur[i]; if (p.t !== q.t) { sel = -1; dib('No son semejantes: deben tener las mismas letras con los mismos exponentes.'); return; }
      const s = p.c + q.c; cur = cur.filter((_, j) => j !== sel && j !== i); sel = -1; if (s) cur.push({ c: s, t: p.t }); dib(s ? '' : 'Se anularon: su suma es 0.'); });
    dib();
    return { enun: `Simplifica ${M(ini)}. Toca dos fichas semejantes para sumarlas.`, revisa() { return new Set(cur.map((q) => q.t)).size === cur.length ? { ok: true, msg: M(`${ini} = ${X.terms(tot)}`) } : { ok: false, msg: 'Todavía quedan términos semejantes por juntar.' }; },
      resp: pasos(tot.map(([s, t]) => `Términos ${t ? 'con ' + M(t) : 'independientes'}: ${M(X.terms(L.filter((q) => q.t === t).map((q) => [q.c, q.t])) + ' = ' + X.cx(s, t))}`).concat([M(X.terms(tot))])) };
  } });

  /* ---------- Máquina de funciones; variante «inversa» ---------- */
  const OP = { '+': (x, v) => Q.add(x, [v, 1]), '-': (x, v) => Q.sub(x, [v, 1]), '*': (x, v) => Q.mul(x, [v, 1]), '/': (x, v) => Q.div(x, [v, 1]), '^': (x) => Q.mul(x, x) };
  const opTex = (o) => o[0] === '^' ? '(\\;)^2' : ({ '+': '+', '-': '-', '*': '\\times', '/': '\\div' })[o[0]] + ' ' + o[1];
  const corre = (L, x) => L.reduce((v, o) => OP[o[0]](v, o[1]), x), INV = { '+': '-', '-': '+', '*': '/', '/': '*' };
  const expr = (L) => { let t = 'x', k = 'a'; L.forEach(([o, v]) => { if (o === '+' || o === '-') { t = `${t} ${o} ${v}`; k = 's'; } else if (o === '*') { t = k === 'a' ? v + t : k === 's' ? `${v}(${t})` : `${v}\\cdot ${t}`; k = 'm'; } else if (o === '/') { t = frac(t, v); k = 'm'; } else { t = k === 'a' ? t + '^2' : `\\left(${t}\\right)^2`; k = 'm'; } }); return t; };
  JUEGOS.maquina = (raiz, modo) => { const inv = modo === 'inversa'; marco(raiz, { niveles: inv ? ['Una operación', 'Dos operaciones', 'Tres operaciones'] : ['Una operación', 'Dos operaciones', 'Con cuadrados'], crear(niv, area) {
    const ad = () => [R.pick(['+', '-']), R.int(1, 9)], mu = () => [R.pick(['*', '*', '/']), R.int(2, 5)]; let f = R.int(0, 1) ? [ad(), mu(), ad()] : [mu(), ad(), mu()]; f = f.slice(0, niv === 0 ? 1 : niv === 1 || !inv ? 2 : 3);
    if (!inv && niv === 2) f = R.int(0, 1) ? [ad(), ['^', 0], ad()] : [['^', 0], mu(), ad()];
    const sol = inv ? f.slice().reverse().map((o) => [INV[o[0]], o[1]]) : f, ent = inv ? [0, 1, 2, 5].map((u) => corre(f, [u, 1])) : [[0, 1], [1, 1], [2, 1], [5, 1]];
    const clave = (o) => o.join(''), band = sol.slice(); while (band.length < sol.length + 3) { const o = R.int(0, 1) ? ad() : mu(); if (!band.some((q) => clave(q) === clave(o))) band.push(o); } const fichas = R.shuffle(band), hue = sol.map(() => -1);
    area.append(h('<div class="jm-cadena"></div>'), h('<div class="jm-fila" role="group" aria-label="Operaciones disponibles" style="justify-content:center"></div>'), h('<div class="tb"></div>')); const [cad, caja, tb] = area.children;
    const dib = () => { cad.innerHTML = M('x') + hue.map((i, j) => ` <span aria-hidden="true">→</span> <button type="button" class="jm-hueco ${i < 0 ? '' : 'lleno'}" data-h="${j}" aria-label="Lugar ${j + 1}${i < 0 ? ', vacío' : ', quitar'}">${i < 0 ? '?' : M(opTex(fichas[i]))}</button>`).join('') + ' <span aria-hidden="true">→</span> ' + M('y');
      caja.innerHTML = fichas.map((o, i) => `<button type="button" class="jm-ficha" data-i="${i}" ${hue.includes(i) ? 'disabled style="opacity:.35"' : ''}>${M(opTex(o))}</button>`).join('');
      const L = hue.filter((i) => i >= 0).map((i) => fichas[i]), lleno = !hue.includes(-1);
      tb.innerHTML = `<table><thead><tr><th scope="col">Entra x</th><th scope="col">Debe salir</th><th scope="col">Sale de tu máquina</th></tr></thead><tbody>${ent.map((x) => { const q = corre(sol, x), s = corre(L, x); return `<tr><td>${M(Q.tex(x))}</td><td>${M(Q.tex(q))}</td><td class="${lleno ? (Q.eq(q, s) ? 'bien' : 'mal') : ''}">${lleno ? M(Q.tex(s)) : '—'}</td></tr>`; }).join('')}</tbody></table>`; tex(area); };
    area.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.i != null) { const j = hue.indexOf(-1); if (j >= 0) hue[j] = +b.dataset.i; } if (b.dataset.h != null) hue[+b.dataset.h] = -1; dib(); }); dib();
    return { enun: inv ? `Arma la máquina que <b>deshace</b> ${M(`f(x) = ${expr(f)}`)}, es decir, su inversa.` : 'Arma la máquina que produce los valores de la tabla.',
      revisa() { if (hue.includes(-1)) return { falta: 1, msg: 'Llena todos los lugares de la máquina.' }; const L = hue.map((i) => fichas[i]); return [[0, 1], [1, 1], [2, 1], [5, 1], [-3, 1], [7, 2]].every((x) => Q.eq(corre(L, x), corre(sol, x))) ? { ok: true, msg: M(`${inv ? 'f^{-1}(x)' : 'f(x)'} = ${expr(L)}`) } : { ok: false, msg: 'Mira las celdas rojas: esa salida no coincide. ' + (sol.length > 1 ? 'El orden de las operaciones importa.' : '') }; },
      resp: pasos([inv ? 'Aplica las operaciones contrarias, en orden contrario.' : 'Observa cuánto cambia la salida al pasar de una entrada a otra.', `Operaciones: ${sol.map((o) => M(opTex(o))).join(', después ')}.`, M(`${inv ? 'f^{-1}(x)' : 'f(x)'} = ${expr(sol)}`)]) };
  } }); };

  /* ---------- Traza la recta con dos puntos ---------- */
  JUEGOS.traza = (raiz) => marco(raiz, { niveles: ['Pendiente entera', 'Pendiente fraccionaria', 'Forma general'], crear(niv, area) {
    let m, b; if (niv === 0) { m = [R.nz(-3, 3), 1]; b = R.int(-4, 4); } else { do { m = Q.F(R.nz(-4, 4), R.pick([2, 3])); } while (m[1] === 1); b = R.int(-3, 3); }
    const W = ancho(area), svg = svgEn(area, W, W * 0.75, 'Plano cartesiano con dos puntos movibles'), lee = h('<div class="jm-lee" aria-live="polite"></div>'); area.append(lee);
    const C = X.cart(svg, { W, H: Math.round(W * 0.75), x0: -8, x1: 8, y0: -6, y1: 6, step: 1, lstep: 2, lystep: 2, eq: true }), P = [[-3, 0], [3, 0]]; let l = null;
    const dib = () => { if (l) l.remove(); const [p, q] = P; l = p[0] === q[0] && p[1] === q[1] ? null : C.line(p[0], p[1], q[0], q[1], { col: '#1565C0' }); lee.innerHTML = `P(${p[0]}, ${p[1]}) y Q(${q[0]}, ${q[1]})`; };
    ['P', 'Q'].forEach((n, i) => C.drag(P[i][0], P[i][1], (x, y) => { P[i] = [x, y]; dib(); }, { label: n, col: i ? '#B45309' : '#7B3FA0', aria: `Punto ${n}; muévelo con las flechas` })); dib();
    const y = 'y = ' + X.linTex({ a: m, b: [b, 1] }), gen = X.terms([[Math.abs(m[0]), 'x'], [m[0] > 0 ? -m[1] : m[1], 'y'], [m[0] > 0 ? b * m[1] : -b * m[1], '']]) + ' = 0', en = (p) => Q.eq(Q.add(Q.mul(m, [p[0], 1]), [b, 1]), [p[1], 1]);
    return { enun: `Coloca P y Q para trazar ${M(niv === 2 ? gen : y)}.`, revisa() { const [p, q] = P; if (p[0] === q[0] && p[1] === q[1]) return { ok: false, msg: 'P y Q deben ser puntos distintos.' }; const f = [en(p), en(q)]; if (f[0] && f[1]) return { ok: true, msg: `Los dos puntos cumplen ${M(niv === 2 ? gen : y)}.` };
      return { ok: false, msg: f[0] || f[1] ? `El punto ${f[0] ? 'P' : 'Q'} sí está en la recta; el punto ${f[0] ? 'Q' : 'P'}, no.` : 'Ninguno de los dos puntos está en la recta. Sustituye x en la ecuación para hallar y.' }; },
      resp: pasos((niv === 2 ? [`Despeja y: ${M(y)}`] : []).concat([`Ordenada al origen: la recta pasa por (0, ${b}).`, `Pendiente ${M(Q.tex(m))}: avanza ${m[1]} a la derecha y ${m[0] > 0 ? 'sube' : 'baja'} ${Math.abs(m[0])}, hasta (${m[1]}, ${b + m[0]}).`])) };
  } });

  /* ---------- Ajusta la curva: mismo juego para rectas, cónicas y funciones ---------- */
  const n2 = (v) => X.vtex(v), cte = (v, i) => `\\color{${COL[i]}}{${n2(v)}}`;
  const dif = (v, c, i) => c === 0 ? v : `(${v} ${c < 0 ? '+' : '-'} \\color{${COL[i]}}{${n2(Math.abs(c))}})`;
  const mas = (k, i) => k === 0 ? '' : ` ${k < 0 ? '-' : '+'} \\color{${COL[i]}}{${n2(Math.abs(k))}}`;
  const med = (a, b) => R.int(a * 2, b * 2) / 2, nz = (f) => { let v; do { v = f(); } while (!v); return v; };
  const lleva = (C, x, y, o) => { let d = ''; for (let i = 0; i <= 180; i++) { const t = i * Math.PI / 90; d += (i ? 'L' : 'M') + C.sx(x(t)).toFixed(1) + ',' + C.sy(y(t)).toFixed(1); } el('path', { d, fill: 'none', stroke: o.col, 'stroke-width': o.w || 3, 'stroke-dasharray': o.dash || '' }, C.g); };
  const fun = (f) => ({ dibuja: (C, p, o) => C.plot(f(p), o), igual: (p, q, V) => { for (let i = 0; i <= 24; i++) { const x = V.x0 + (V.x1 - V.x0) * (i + 0.37) / 25, a = f(p)(x), b = f(q)(x); if (Math.abs(a - b) > 1e-6 * (1 + Math.abs(b))) return false; } return true; } });
  const V0 = { x0: -8, x1: 8, y0: -6, y1: 6, step: 1, lstep: 2, lystep: 2, eq: true };
  const param = (p, q) => Object.keys(q).every((k) => Math.abs(p[k] - q[k]) < 1e-9);
  const CURVAS = {
    recta: Object.assign(fun((p) => (x) => p.a * x + p.b), { V: V0, S: { a: ['Pendiente a', -4, 4, 0.5, 1], b: ['Ordenada b', -5, 5, 1, 0] }, fijo: ['b'], gen: () => { let a, b; do { a = nz(() => med(-3, 3)); b = R.int(-4, 4); } while (Math.abs(b) + 2 * Math.abs(a) > 6); return { a, b }; }, html: (p) => X.linABC(p.a, p.b), abc: { a: 'a', b: 'b' },
      datos: (p) => [[-2, p.b - 2 * p.a], [2, p.b + 2 * p.a]], txt: (p) => `Pasa por (−2, ${p.b - 2 * p.a}) y (2, ${p.b + 2 * p.a}).`, resp: (p) => [`Pendiente: ${M(`a = ${frac(`${p.b + 2 * p.a} - (${p.b - 2 * p.a})`, '2 - (-2)')} = ${n2(p.a)}`)}`, `Corta al eje y en ${M('b = ' + p.b)}.`] }),
    parabola: Object.assign(fun((p) => (x) => p.a * (x - p.h) * (x - p.h) + p.k), { V: V0, S: { a: ['Abertura a', -3, 3, 0.5, 1], h: ['h', -5, 5, 1, 0], k: ['k', -5, 5, 1, 0] }, fijo: ['a'], gen: () => ({ a: R.pick([-2, -1, -0.5, 0.5, 1, 2]), h: R.int(-3, 3), k: R.int(-3, 3) }), abc: { a: 'a' }, tex: (p) => `y = ${p.a === 1 ? '' : p.a === -1 ? '-' : cte(p.a, 0)}${p.h ? dif('x', p.h, 1) : 'x'}^2${mas(p.k, 2)}`,
      datos: (p) => [[p.h, p.k], [p.h + 1, p.k + p.a]], txt: (p) => `Vértice (${p.h}, ${p.k}); pasa por (${p.h + 1}, ${p.k + p.a}).`, resp: (p) => [`El vértice es (h, k) = (${p.h}, ${p.k}).`, `Una unidad a la derecha del vértice, y cambia justo ${M('a = ' + n2(p.a))}.`] }),
    circulo: { V: V0, S: { h: ['h', -5, 5, 1, 0], k: ['k', -4, 4, 1, 0], r: ['Radio r', 1, 6, 1, 1] }, fijo: ['r'], igual: param, gen: () => ({ h: R.int(-3, 3), k: R.int(-2, 2), r: R.int(2, 4) }), dibuja: (C, p, o) => lleva(C, (t) => p.h + p.r * Math.cos(t), (t) => p.k + p.r * Math.sin(t), o), tex: (p) => `${dif('x', p.h, 0)}^2 + ${dif('y', p.k, 1)}^2 = \\color{${COL[2]}}{${p.r}}^2`,
      datos: (p) => [[p.h, p.k], [p.h + p.r, p.k]], txt: (p) => `Centro (${p.h}, ${p.k}); pasa por (${p.h + p.r}, ${p.k}).`, resp: (p) => [`Centro: (h, k) = (${p.h}, ${p.k}).`, `Radio: distancia del centro a un punto de la curva, ${M('r = ' + p.r)}.`] },
    parabola3: { V: V0, S: { h: ['h', -5, 5, 1, 0], k: ['k', -4, 4, 1, 0], p: ['p (del vértice al foco)', -3, 3, 0.5, 1] }, fijo: ['p'], igual: param, gen: () => ({ h: R.int(-3, 3), k: R.int(-2, 2), p: R.pick([-2, -1, -0.5, 0.5, 1, 2]) }), tex: (p) => `${dif('x', p.h, 0)}^2 = ${n2(4 * p.p)}${p.k ? dif('y', p.k, 1) : 'y'}`,
      dibuja: (C, p, o) => { if (!p.p) return; C.plot((x) => (x - p.h) * (x - p.h) / (4 * p.p) + p.k, o); C.pt(p.h, p.k + p.p, { col: o.col, r: 4, under: true }); C.hline(p.k - p.p, { col: o.col }); }, datos: (p) => [[p.h, p.k], [p.h, p.k + p.p]], txt: (p) => `Vértice (${p.h}, ${p.k}) y foco (${p.h}, ${p.k + p.p}).`, resp: (p) => [`Vértice: (h, k) = (${p.h}, ${p.k}).`, `Del vértice al foco: ${M(`p = ${n2(p.p)}`)}. Abre hacia ${p.p > 0 ? 'arriba' : 'abajo'}.`, `Lado recto: ${M(`|4p| = ${Math.abs(4 * p.p)}`)}.`] },
    elipse: { V: V0, S: { h: ['h', -4, 4, 1, 0], k: ['k', -4, 4, 1, 0], a: ['Semieje horizontal a', 1, 6, 1, 3], b: ['Semieje vertical b', 1, 5, 1, 2] }, fijo: ['h', 'k'], igual: param, gen: () => { let a, b; do { a = R.int(1, 5); b = R.int(1, 4); } while (a === b); return { h: R.int(-2, 2), k: R.int(-1, 1), a, b }; }, dibuja: (C, p, o) => lleva(C, (t) => p.h + p.a * Math.cos(t), (t) => p.k + p.b * Math.sin(t), o),
      tex: (p) => `\\dfrac{${dif('x', p.h, 0)}^2}{\\color{${COL[2]}}{${p.a}}^2} + \\dfrac{${dif('y', p.k, 1)}^2}{\\color{${COL[3]}}{${p.b}}^2} = 1`, datos: (p) => [[p.h, p.k], [p.h + p.a, p.k], [p.h, p.k + p.b]], txt: (p) => `Centro (${p.h}, ${p.k}); pasa por (${p.h + p.a}, ${p.k}) y (${p.h}, ${p.k + p.b}).`, resp: (p) => [`Centro: (${p.h}, ${p.k}).`, `Semieje horizontal ${p.a} y vertical ${p.b}: el eje mayor es ${p.a > p.b ? 'horizontal' : 'vertical'}.`] },
    seno: Object.assign(fun((p) => (x) => p.A * Math.sin(p.B * x + p.C * Math.PI / 4) + p.D), { V: { x0: -2 * Math.PI, x1: 2 * Math.PI, y0: -5, y1: 5, step: Math.PI / 2, ystep: 1, lstep: Math.PI, lystep: 1, xf: (x) => { const k = Math.round(x / Math.PI); return (k === 1 ? '' : k === -1 ? '−' : k) + 'π'; } }, S: { A: ['Amplitud A', -3, 3, 0.5, 1], B: ['B (ondas en 2π)', 0.5, 4, 0.5, 1], C: ['C, en cuartos de π', -4, 4, 1, 0], D: ['Desplazamiento D', -2, 2, 1, 0] }, fijo: ['C', 'D'], gen: (n) => ({ A: R.pick([1, 1.5, 2, 3]), B: R.pick([0.5, 1, 2, 3]), C: n ? R.int(-2, 2) : 0, D: R.int(-1, 1) }),
      tex: (p) => { const c = Q.F(p.C, 4), s = p.C ? ` ${p.C < 0 ? '-' : '+'} ${RAD(Math.abs(p.C) * 45)}` : ''; return `y = ${p.A === 1 ? '' : p.A === -1 ? '-' : cte(p.A, 0)}\\operatorname{sen}\\left(${p.B === 1 ? '' : cte(p.B, 1)}x${c[0] ? s : ''}\\right)${mas(p.D, 3)}`; }, datos: () => [], txt: (p) => `Máximo ${p.A + p.D}, mínimo ${p.D - p.A}, periodo ${M(p.B === 0.5 ? '4\\pi' : RAD(4, 2 * p.B))} y desfase ${M(p.C ? `-\\dfrac{C}{B} = ${p.C > 0 ? '-' : ''}${RAD(Math.abs(p.C) * 2, 8 * p.B)}` : '0')}, con A &gt; 0.`,
      resp: (p) => [`Línea media: ${M(`D = ${frac(`${p.A + p.D} + (${p.D - p.A})`, 2)} = ${p.D}`)}`, `Amplitud: ${M(`A = ${frac(`${p.A + p.D} - (${p.D - p.A})`, 2)} = ${n2(p.A)}`)}`, `Periodo: ${M(`${frac('2\\pi', 'B')}`)}; entonces ${M('B = ' + n2(p.B))}.`] }),
    expo: Object.assign(fun((p) => (x) => p.a * Math.pow(p.b, x)), { V: { x0: -4, x1: 4, y0: -10, y1: 10, step: 1, ystep: 2, lystep: 4 }, S: { a: ['a (valor en x = 0)', -4, 4, 0.5, 1], b: ['Base b', 0.5, 3, 0.5, 1.5] }, fijo: ['a'], gen: () => ({ a: R.pick([-2, -1, -0.5, 0.5, 1, 2, 3]), b: R.pick([0.5, 1.5, 2, 2.5, 3]) }), abc: { a: 'a', b: 'b' }, tex: (p) => `y = \\color{${COL[0]}}{${n2(p.a)}}\\left(\\color{${COL[1]}}{${n2(p.b)}}\\right)^x`,
      datos: (p) => [[0, p.a], [1, p.a * p.b]], txt: (p) => `Pasa por (0, ${p.a}) y (1, ${p.a * p.b}).`, resp: (p) => [`En x = 0 vale a: ${M('a = ' + n2(p.a))}.`, `Al avanzar 1, se multiplica por b: ${M(`b = ${frac(X.fmt(p.a * p.b), X.fmt(p.a))} = ${n2(p.b)}`)}. La función ${p.b > 1 ? 'tiene factor de crecimiento' : 'tiene factor de decaimiento'}.`] })
  };
  JUEGOS.curva = (raiz, tipo) => marco(raiz, { niveles: ['Con ayuda', 'Todos los parámetros', 'Solo con datos'], crear(niv, area) {
    const K = CURVAS[tipo], ini = {}; Object.keys(K.S).forEach((k) => { ini[k] = K.S[k][4]; }); let G, p;
    do { G = K.gen(niv); p = Object.assign({}, ini); if (niv === 0) K.fijo.forEach((k) => { p[k] = G[k]; }); } while (K.igual(p, G, K.V));
    area.append(h('<div class="jm-lee" aria-live="polite"></div>')); const W = ancho(area), H = Math.round(W * (K.V.eq ? 0.75 : 0.62)), svg = svgEn(area, W, H, 'Gráfica objetivo y tu gráfica'), ctl = h('<div class="ctl"></div>'), lee = area.firstChild; area.append(ctl);
    const html = (q) => K.html ? K.html(q) : M(K.tex(q)), libres = Object.keys(K.S).filter((k) => niv || !K.fijo.includes(k));
    const dib = () => { const C = X.cart(svg, Object.assign({ W, H }, K.V)); if (niv < 2) K.dibuja(C, G, { col: '#C62828', w: 5, dash: '9 7' }); K.dibuja(C, p, { col: '#1565C0', w: 3 }); if (niv === 2) K.datos(G).forEach((q) => C.pt(q[0], q[1], { col: '#C62828', r: 6 })); lee.innerHTML = html(p); tex(lee); };
    X.sliders(ctl, libres.map((k) => [k, K.S[k][0], K.S[k][1], K.S[k][2], K.S[k][3], p[k]]), (o) => { Object.assign(p, o); dib(); }); if (K.abc) X.abcCtl(ctl, K.abc);
    return { enun: niv === 2 ? `Encuentra la ecuación. ${K.txt(G)}` : `Mueve los controles hasta que tu curva <b style="color:#1565C0">azul</b> cubra la <b style="color:#C62828">roja punteada</b>.`,
      revisa() { if (K.igual(p, G, K.V)) return { ok: true, msg: html(G) }; if (K.dibuja === CURVAS.seno.dibuja) return { ok: false, msg: 'Todavía no coincide. Ajusta primero la altura (A y D) y después el periodo (B).' }; const mal = libres.filter((k) => Math.abs(p[k] - G[k]) > 1e-9); return { ok: false, msg: `Todavía no coincide. ${mal.length === 1 ? 'Te falta un parámetro' : `Te faltan ${mal.length} parámetros`} por ajustar.` }; },
      resp: pasos(K.resp(G).concat([html(G)])), _sol: G };
  } });

  /* ---------- Rectángulos algebraicos ---------- */
  JUEGOS.area = (raiz) => marco(raiz, { niveles: ['Productos parciales', 'Producto completo', 'Encuentra los factores'], crear(niv, area) {
    const p = niv === 1 ? R.int(1, 3) : 1, q = niv === 1 ? R.int(1, 2) : 1, a = R.nz(-7, 7), b = R.nz(-7, 7), f = (k, c) => X.terms([[k, 'x'], [c, '']]), tot = X.terms([[p * q, 'x^2'], [p * b + q * a, 'x'], [a * b, '']]);
    const W = ancho(area), H = 230, svg = svgEn(area, W, H, 'Rectángulo dividido en cuatro partes'), x0 = 62, y0 = 40, w1 = (W - x0 - 8) * 0.6, w2 = (W - x0 - 8) * 0.4, h1 = 110, h2 = 72, oc = niv === 2, cel = [[0, 0, p * q, 'x²'], [1, 0, q * a, 'x'], [0, 1, p * b, 'x'], [1, 1, a * b, '']], et = (k, v) => (v && Math.abs(k) === 1 ? (k < 0 ? '−' : '') : String(k).replace('-', '−')) + v, T = [];
    cel.forEach(([i, j, k, v], n) => { const x = x0 + i * w1, y = y0 + j * h1, w = i ? w2 : w1, hh = j ? h2 : h1; el('rect', { x, y, width: w, height: hh, fill: k < 0 ? '#FDECEC' : ['#E8F1FA', '#E8F6EF', '#E8F6EF', '#FDF6E3'][n], stroke: '#1f2937', 'stroke-width': 2 }, svg); T.push(el('text', { x: x + w / 2, y: y + hh / 2 + 7, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 700, text: n === 0 || (oc && n === 3) ? et(k, v) : '?' }, svg)); });
    const lab = [[x0 + w1 / 2, 28, et(p, 'x')], [x0 + w1 + w2 / 2, 28, oc ? 'm' : et(a, '')], [32, y0 + h1 / 2 + 6, et(q, 'x')], [32, y0 + h1 + h2 / 2 + 6, oc ? 'n' : et(b, '')]].map((l) => el('text', { x: l[0], y: l[1], 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 700, fill: '#7B3FA0', text: l[2] }, svg));
    const campos = [[['arriba a la derecha (de x)', 'c1'], ['abajo a la izquierda (de x)', 'c2'], ['abajo a la derecha', 'c3']], [['de x²', 'c1'], ['de x', 'c2'], ['Término independiente', 'c3']], [['m', 'c1'], ['n', 'c2']]][niv], val = [[q * a, p * b, a * b], [p * q, p * b + q * a, a * b], [a, b]][niv];
    area.append(h(`<div class="jm-rejilla">${campos.map((c) => `<label>${niv === 0 && c[1] !== 'c3' ? 'Coeficiente ' : niv === 0 ? 'Número ' : niv === 1 && c[1] !== 'c3' ? 'Coeficiente ' : ''}${c[0]}<br><input class="jm-campo" inputmode="text" autocomplete="off" data-c="${c[1]}"></label>`).join('')}</div>`));
    const lee = () => campos.map((c) => Q.parse(area.querySelector(`[data-c="${c[1]}"]`).value));
    const llena = () => { cel.forEach(([, , k, v], n) => { T[n].textContent = et(k, v); }); lab[1].textContent = et(a, ''); lab[3].textContent = et(b, ''); };
    return { enun: oc ? `El área total es ${M(tot)}. Encuentra m y n para que los lados sean ${M('x + m')} y ${M('x + n')}.` : niv ? `Multiplica ${M(`(${f(p, a)})(${f(q, b)})`)} y escribe el resultado.` : `Completa las áreas parciales de ${M(`(${f(p, a)})(${f(q, b)})`)}.`,
      revisa() { const v = lee(); if (v.some((z) => !z)) return { falta: 1, msg: 'Escribe un número en cada campo.' }; const n = v.map(Q.val), ok = oc ? (n[0] === a && n[1] === b) || (n[0] === b && n[1] === a) : n.every((z, i) => z === val[i]); if (ok) { llena(); return { ok: true, msg: M(`(${f(p, a)})(${f(q, b)}) = ${tot}`) }; }
        if (oc) return { ok: false, msg: `Con esos números la suma es ${X.fmt(n[0] + n[1])} y el producto ${X.fmt(n[0] * n[1])}; se necesita suma ${a + b} y producto ${a * b}.` }; const m = n.filter((z, i) => z !== val[i]).length; return { ok: false, msg: `Revisa ${m === 1 ? 'un valor' : m + ' valores'}. Cuida los signos.` }; },
      resp: oc ? pasos([`Busca dos números cuyo producto sea ${a * b} y cuya suma sea ${a + b}: ${a} y ${b}.`, M(`${tot} = (${f(1, a)})(${f(1, b)})`)]) : pasos([`Multiplica los lados de cada parte: ${cel.map((c) => M(X.cx(c[2], c[3].replace('²', '^2')))).join(', ')}.`, `Junta los términos semejantes: ${M(X.terms([[q * a, 'x'], [p * b, 'x']]) + ' = ' + X.terms([[p * b + q * a, 'x']]))}`, M(tot)]) };
  } });

  /* ---------- Cuadriláteros ---------- */
  function cuad(P) {
    const v = P.map((p, i) => { const q = P[(i + 1) % 4]; return [q[0] - p[0], q[1] - p[1]]; }), cr = (a, b) => a[0] * b[1] - a[1] * b[0], L = v.map((a) => a[0] * a[0] + a[1] * a[1]), g = v.map((a, i) => cr(a, v[(i + 1) % 4]));
    const lado = (a, b, c) => Math.sign(cr([b[0] - a[0], b[1] - a[1]], [c[0] - a[0], c[1] - a[1]])), cruza = (a, b, c, d) => lado(a, b, c) * lado(a, b, d) <= 0 && lado(c, d, a) * lado(c, d, b) <= 0;
    if (g.some((z) => !z) || cruza(P[0], P[1], P[2], P[3]) || cruza(P[1], P[2], P[3], P[0])) return { mal: true };
    const p1 = !cr(v[0], v[2]), p2 = !cr(v[1], v[3]), recto = v.every((a, i) => { const b = v[(i + 1) % 4]; return a[0] * b[0] + a[1] * b[1] === 0; }), ig = L.every((l) => l === L[0]), par = p1 && p2, tr = p1 !== p2;
    const r = { par, rect: recto, rombo: ig, cuadrado: recto && ig, trap: tr, iso: tr && (p1 ? L[1] === L[3] : L[0] === L[2]), cometa: !ig && ((L[0] === L[1] && L[2] === L[3]) || (L[1] === L[2] && L[3] === L[0])), conv: g.every((z) => z > 0) || g.every((z) => z < 0), area: Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % 4]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2, L };
    r.nombre = r.cuadrado ? 'Cuadrado' : r.rect ? 'Rectángulo' : r.rombo ? 'Rombo' : r.par ? 'Romboide (paralelogramo)' : r.iso ? 'Trapecio isósceles' : r.trap ? 'Trapecio' : r.cometa && r.conv ? 'Deltoide (cometa)' : r.conv ? 'Trapezoide' : 'Cuadrilátero cóncavo'; return r;
  }
  JUEGOS.cuadrilatero = (raiz) => marco(raiz, { niveles: ['Básicos', 'Con condiciones', 'Con área'], crear(niv, area) {
    const A = R.pick([12, 16, 20, 24]), B = R.pick([8, 12, 16]), J = [
      [['un rectángulo que no sea cuadrado', (r) => r.rect && !r.cuadrado, [[2, 2], [8, 2], [8, 5], [2, 5]], 'Cuatro ángulos rectos y lados contiguos distintos.'], ['un cuadrado', (r) => r.cuadrado, [[2, 1], [7, 1], [7, 6], [2, 6]], 'Cuatro lados iguales y cuatro ángulos rectos.'], ['un paralelogramo sin ángulos rectos', (r) => r.par && !r.rect, [[1, 1], [7, 1], [9, 5], [3, 5]], 'Los lados opuestos son paralelos.'], ['un trapecio (solo un par de lados paralelos)', (r) => r.trap, [[1, 1], [9, 1], [7, 5], [2, 5]], 'Solo un par de lados es paralelo.']],
      [['un rombo que no sea cuadrado', (r) => r.rombo && !r.cuadrado, [[5, 1], [7, 4], [5, 7], [3, 4]], 'Dibuja diagonales perpendiculares que se corten a la mitad.'], ['un trapecio isósceles', (r) => r.iso, [[1, 1], [9, 1], [7, 5], [3, 5]], 'Los lados no paralelos miden lo mismo.'], ['un deltoide o cometa (dos pares de lados contiguos iguales)', (r) => r.cometa && r.conv, [[5, 1], [7, 5], [5, 7], [3, 5]], 'Usa un eje de simetría que pase por dos vértices.'], ['un cuadrado inclinado (sin lados horizontales)', (r, P) => r.cuadrado && P[0][1] !== P[1][1] && P[0][0] !== P[1][0], [[4, 1], [8, 3], [6, 7], [2, 5]], 'Si un lado avanza (4, 2), el siguiente avanza (−2, 4).']],
      [[`un rectángulo de área ${A}`, (r) => r.rect && r.area === A, [[1, 1], [1 + A / 4, 1], [1 + A / 4, 5], [1, 5]], `Base por altura: ${A / 4} × 4 = ${A}.`], [`un rombo de área ${B} que no sea cuadrado`, (r) => r.rombo && !r.cuadrado && r.area === B, ((p, q) => [[5 - p, 4], [5, 4 - q], [5 + p, 4], [5, 4 + q]])(B === 12 ? 2 : 4, { 8: 1, 12: 3, 16: 2 }[B]), 'El área de un rombo es la mitad del producto de sus diagonales.'], [`un paralelogramo sin ángulos rectos de área ${A}`, (r) => r.par && !r.rect && r.area === A, [[1, 1], [1 + A / 4, 1], [3 + A / 4, 5], [3, 5]], `Base ${A / 4} y altura 4; la inclinación no cambia el área.`]]][niv], [txt, ok, sol, pista] = R.pick(J);
    const W = ancho(area), H = Math.round(W * 0.78), svg = svgEn(area, W, H, 'Cuadrilátero con cuatro vértices movibles'), dat = h('<div class="jm-datos" aria-live="polite"></div>'); area.append(dat);
    const C = X.cart(svg, { W, H, x0: 0, x1: 10, y0: 0, y1: 8, step: 1, lstep: 2, lystep: 2, eq: true, xn: '', yn: '' }), P = [[2, 1], [9, 2], [7, 6], [1, 4]]; let pol = null;
    const dib = () => { if (pol) pol.remove(); const r = cuad(P); pol = C.poly(P, { col: '#1565C0', fill: r.mal ? 'rgba(198,40,40,.12)' : 'rgba(21,101,192,.14)', w: 3 }); dat.innerHTML = r.mal ? '<span>Los lados se cruzan o hay tres vértices alineados</span>' : ['AB', 'BC', 'CD', 'DA'].map((n, i) => `<span>${n} = ${X.fmt(Math.sqrt(r.L[i]), 2)}</span>`).join('') + `<span>Área = ${r.area}</span>`; };
    'ABCD'.split('').forEach((n, i) => C.drag(P[i][0], P[i][1], (x, y) => { P[i] = [x, y]; dib(); }, { label: n, col: COL[i], aria: `Vértice ${n}; muévelo con las flechas` })); dib();
    return { enun: `Mueve los vértices para formar <b>${txt}</b>.`, revisa() { const r = cuad(P); if (r.mal) return { ok: false, msg: 'Así no es un cuadrilátero: separa los vértices.' }; return ok(r, P) ? { ok: true, msg: pista } : { ok: false, msg: `Formaste: ${r.nombre.toLowerCase()} de área ${r.area}.` }; },
      resp: pasos([pista, `Un ejemplo: ${sol.map((q, i) => 'ABCD'[i] + `(${q[0]}, ${q[1]})`).join(', ')}.`]), _sol: sol, _ok: ok };
  } });

  /* ---------- Área y perímetro en la cuadrícula ---------- */
  const per = (S, c) => { let p = 0; S.forEach((i) => { const x = i % c, y = Math.floor(i / c); if (!x || !S.has(i - 1)) p++; if (x === c - 1 || !S.has(i + 1)) p++; if (!y || !S.has(i - c)) p++; if (!S.has(i + c)) p++; }); return p; };
  const vec = (i, c, f) => [i % c ? i - 1 : -1, i % c < c - 1 ? i + 1 : -1, i - c, i + c < c * f ? i + c : -1].filter((j) => j >= 0);
  const unida = (S, c, f) => { const v = [...S].slice(0, 1), o = new Set(v); while (v.length) vec(v.pop(), c, f).forEach((j) => { if (S.has(j) && !o.has(j)) { o.add(j); v.push(j); } }); return o.size === S.size; };
  JUEGOS.cuadricula = (raiz) => marco(raiz, { niveles: ['Área', 'Área y perímetro', 'Figuras grandes'], crear(niv, area) {
    const c = 8, f = 6, n = [R.int(4, 9), R.int(5, 9), R.int(10, 15)][niv], sol = new Set([R.int(2, 3) * c + R.int(3, 4)]); while (sol.size < n) sol.add(R.pick(vec(R.pick([...sol]), c, f))); const P = per(sol, c);
    const W = ancho(area), z = Math.min((W - 8) / c, 62), svg = svgEn(area, z * c + 8, z * f + 8, 'Cuadrícula de 8 por 6; toca los cuadros'), S = new Set(), dat = h('<div class="jm-datos" aria-live="polite"></div>'); svg.style.maxWidth = z * c + 8 + 'px'; svg.style.marginInline = 'auto'; area.append(dat);
    const di = () => { dat.innerHTML = `<span>Área: ${S.size} u²</span><span>Perímetro: ${per(S, c)} u</span>`; }, N = [];
    for (let i = 0; i < c * f; i++) { const q = el('rect', { x: 4 + (i % c) * z, y: 4 + Math.floor(i / c) * z, width: z, height: z, fill: '#fff', stroke: '#94a3b8', class: 'jm-celda jm-parte', role: 'button', tabindex: i ? -1 : 0, 'aria-pressed': 'false', 'aria-label': `Fila ${Math.floor(i / c) + 1}, columna ${i % c + 1}` }, svg); N.push(q);
      pulsa(q, () => { S.has(i) ? S.delete(i) : S.add(i); q.setAttribute('fill', S.has(i) ? '#1565C0' : '#fff'); q.setAttribute('aria-pressed', String(S.has(i))); di(); });
      q.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -c, ArrowDown: c }[e.key]; if (d && N[i + d]) { e.preventDefault(); q.setAttribute('tabindex', -1); N[i + d].setAttribute('tabindex', 0); N[i + d].focus(); } }); }
    di();
    return { enun: `Construye una figura de una sola pieza con área <b>${n} u²</b>${niv ? ` y perímetro <b>${P} u</b>` : ''}.`,
      revisa() { if (!S.size) return { falta: 1, msg: 'Toca los cuadros para construir la figura.' }; if (!unida(S, c, f)) return { ok: false, msg: 'La figura debe ser una sola pieza: los cuadros se unen por un lado completo.' }; if (S.size !== n) return { ok: false, msg: `El área es ${S.size} u² y debe ser ${n} u².` }; if (niv && per(S, c) !== P) return { ok: false, msg: `El área es correcta, pero el perímetro es ${per(S, c)} u. Para ${per(S, c) > P ? 'reducirlo, junta más los cuadros' : 'aumentarlo, separa los cuadros en una forma más alargada'}.` }; return { ok: true, msg: niv ? 'Hay muchas figuras con la misma área y distinto perímetro.' : `Su perímetro es ${per(S, c)} u. ¿Podrías cambiarlo sin cambiar el área?` }; },
      resp: '<p>Un ejemplo:</p>' + `<svg viewBox="0 0 ${c * 20} ${f * 20}" style="width:200px;max-width:100%" role="img" aria-label="Figura de ejemplo">${Array.from({ length: c * f }, (_, i) => `<rect x="${i % c * 20}" y="${Math.floor(i / c) * 20}" width="20" height="20" fill="${sol.has(i) ? '#2E7D32' : '#fff'}" stroke="#94a3b8"/>`).join('')}</svg>`, _sol: sol };
  } });

  /* ---------- Círculo unitario ---------- */
  const EXV = (g, fn) => { const s = fn === 'sen' ? Math.sin(g * Math.PI / 180) : Math.cos(g * Math.PI / 180), v = Math.abs(s), t = v < 1e-9 ? '0' : v > 0.999 ? '1' : Math.abs(v - 0.5) < 1e-9 ? '\\dfrac{1}{2}' : v < 0.8 ? '\\dfrac{\\sqrt{2}}{2}' : '\\dfrac{\\sqrt{3}}{2}'; return (s < -1e-9 ? '-' : '') + t; };
  JUEGOS.circulo = (raiz) => marco(raiz, { niveles: ['De radianes a la figura', 'Seno y coseno', 'Tangente y coterminales'], crear(niv, area) {
    const NOT = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330], g = R.pick(niv ? NOT : NOT.concat([90, 180, 270])), cu = Math.floor(g / 90) + 1; let enun, resp;
    if (niv === 0) { enun = `Coloca el punto en ${M('\\theta = ' + RAD(g))} radianes.`; resp = [`Multiplica por ${M(frac('180°', '\\pi'))}: ${M(`${RAD(g)} = ${g}°`)}`]; }
    else if (niv === 1) { const s = R.int(0, 1), A = s ? 'sen' : 'cos', B = s ? 'cos' : 'sen', n = (f) => f === 'sen' ? '\\operatorname{sen}' : '\\cos'; enun = `Coloca el punto donde ${M(`${n(A)}\\theta = ${EXV(g, A)}`)} y ${M(`${n(B)}\\theta ${EXV(g, B)[0] === '-' ? '<' : '>'} 0`)}.`; resp = ['El seno es la altura y el coseno es la posición horizontal del punto.', `Los signos indican el cuadrante ${['I', 'II', 'III', 'IV'][cu - 1]}.`, M(`\\theta = ${g}°`)]; }
    else if (R.int(0, 1)) { const r = [g, 180 - g, g - 180, 360 - g][cu - 1], t = (cu % 2 ? '' : '-') + { 30: '\\dfrac{\\sqrt{3}}{3}', 45: '1', 60: '\\sqrt{3}' }[r]; enun = `Coloca el punto donde ${M(`\\tan\\theta = ${t}`)}, en el cuadrante ${['I', 'II', 'III', 'IV'][cu - 1]}.`; resp = [`El ángulo de referencia es ${r}°.`, `En ese cuadrante: ${M(`\\theta = ${g}°`)}`]; }
    else { const v = g + R.pick([-360, 360, 720]); enun = `Coloca el punto en el lado final de ${M(`${v}°`)}.`; resp = [`${v < 0 ? 'Suma' : 'Resta'} vueltas completas de 360°: ${M(`${v}° ${v < 0 ? '+ 360°' : v > 720 ? '- 720°' : '- 360°'} = ${g}°`)}`]; }
    const W = Math.min(ancho(area), 460), svg = svgEn(area, W, W, 'Círculo unitario con punto movible'), lee = h('<div class="jm-lee" aria-live="polite"></div>'), bot = h('<div class="jm-fila" style="justify-content:center"><button type="button" class="btn-lab btn-lab--sec" data-g="-15">− 15°</button><button type="button" class="btn-lab btn-lab--sec" data-g="15">+ 15°</button></div>'); svg.style.maxWidth = W + 'px'; svg.style.marginInline = 'auto'; area.append(lee, bot);
    const C = X.cart(svg, { W, H: W, x0: -1.35, x1: 1.35, y0: -1.35, y1: 1.35, step: 0.5, ystep: 0.5, lstep: 1, lystep: 1 }), rad = (d) => d * Math.PI / 180; lleva(C, Math.cos, Math.sin, { col: '#64748b' });
    for (let d = 0; d < 360; d += 15) C.seg(0.96 * Math.cos(rad(d)), 0.96 * Math.sin(rad(d)), 1.04 * Math.cos(rad(d)), 1.04 * Math.sin(rad(d)), { col: '#64748b', w: 1.5 }); const cap = el('g', {}, C.g); let t = 0;
    const dib = () => { X.clear(cap); const x = C.sx(Math.cos(rad(t))), y = C.sy(Math.sin(rad(t))), o = [C.sx(0), C.sy(0)]; [[o[0], o[1], x, y, '#1f2937'], [o[0], o[1], x, o[1], '#1565C0'], [x, o[1], x, y, '#2E7D32']].forEach((l) => el('line', { x1: l[0], y1: l[1], x2: l[2], y2: l[3], stroke: l[4], 'stroke-width': 4, 'stroke-linecap': 'round' }, cap)); lee.innerHTML = `${M(`\\theta = ${t}°`)}<span style="color:#1565C0">coseno (horizontal)</span><span style="color:#2E7D32">seno (vertical)</span>`; tex(lee); };
    const D = C.drag(1, 0, (x, y) => { if (Math.hypot(x, y) < 0.05) return false; t = (Math.round(Math.atan2(y, x) * 12 / Math.PI) * 15 + 360) % 360; dib(); return [Math.cos(rad(t)), Math.sin(rad(t))]; }, { snap: 0, col: '#C2255C', aria: 'Punto del círculo; gira con las flechas' });
    const gira = (d) => D.mover(Math.cos(rad(t + d)), Math.sin(rad(t + d))); bot.addEventListener('click', (e) => { const b = e.target.closest('[data-g]'); if (b) gira(+b.dataset.g); });
    svg.addEventListener('keydown', (e) => { const d = { ArrowLeft: 15, ArrowUp: 15, ArrowRight: -15, ArrowDown: -15 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); gira(d); } }, true); dib();
    return { enun, revisa: () => t === g ? { ok: true, msg: M(`\\theta = ${g}° = ${RAD(g)}`) } : { ok: false, msg: `Tu punto está en ${t}°, en ${t % 90 ? 'el cuadrante ' + ['I', 'II', 'III', 'IV'][Math.floor(t / 90)] : 'un eje'}.` }, resp: pasos(resp) };
  } });

  /* ===================== Arranque ===================== */
  function monta(n) { if (n.dataset.listo) return; n.dataset.listo = '1'; const f = JUEGOS[n.dataset.juego]; if (f) { f(n, n.dataset.op || ''); tex(n); } }
  function arranca() {
    document.querySelectorAll('.jm[data-juego]').forEach((n) => { if (!n.closest('[hidden]')) monta(n); });
    document.querySelectorAll('.jm-abrir').forEach((b) => b.addEventListener('click', () => { const c = document.getElementById(b.getAttribute('aria-controls')), si = c.hidden; c.hidden = !si; b.setAttribute('aria-expanded', String(si)); if (si) monta(c.querySelector('.jm')); }));
  }
  window.JM = { monta, JUEGOS, MAZOS, CURVAS, cuad };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arranca); else arranca();
}());
