/* LABORATORIO · Cibernética y Computación I · 2.1 Sistemas de numeración y conversiones (G70).
   Réplica adaptada de CCH-Docs «conversiones.html» (mismo autor), por petición del autor (2026-12-28):
   1 tarjetas por sistema con ventana (a las otras tres bases, escalera animada) · 2 tabla de equivalencias ·
   3 conversor en vivo · 3.5 panel de 8 focos con fondo claro u oscuro (G67) · 4 mapa de métodos ·
   5 ejercicios por pestaña con progreso · 6 actividades «palabra secreta» (solución con la contraseña del sitio, js/acceso.js).
   Adaptaciones al sitio: resultados finales en rojo, controles de 44 px, sin desbordes a 390 px, clases cv- para no chocar con main.css. */
(function () {
  'use strict';
  var yo = document.currentScript && document.currentScript.src;
  var RUTA_ACCESO = yo ? yo.replace(/labs\/cib1-conversiones\.js(\?.*)?$/, 'acceso.js') : '';

  const DIGITS = '0123456789ABCDEF';
  const BASES = {
    2: { name: 'Binario', icon: 'bi-toggles', cls: 'b2', digits: '0 y 1' },
    8: { name: 'Octal', icon: 'bi-hash', cls: 'b8', digits: '0 al 7' },
    10: { name: 'Decimal', icon: 'bi-123', cls: 'b10', digits: '0 al 9' },
    16: { name: 'Hexadecimal', icon: 'bi-type', cls: 'b16', digits: '0-9 y A-F (A=10 … F=15)' }
  };
  const ORDER = [2, 8, 10, 16];
  const VALID = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^[0-9]+$/, 16: /^[0-9A-F]+$/ };
  const MAXV = 4294967295;
  const sub = (s, b) => `<span class="text-nowrap nbx ${BASES[b] ? BASES[b].cls : ''}"><code>${s}</code><sub>${b}</sub></span>`;
  const sup = n => String(n).split('').map(c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]).join('');
  const toBase = (n, b) => n.toString(b).toUpperCase();
  const fromBase = (s, b) => parseInt(s, b);
  const dv = ch => DIGITS.indexOf(ch);
  const pad = (s, size) => s.padStart(Math.ceil(s.length / size) * size, '0');
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.prototype.slice.call((r || document).querySelectorAll(s));
  const quietaMov = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pops = r => $$('[data-bs-toggle="popover"]', r).forEach(el => { if (window.bootstrap && !bootstrap.Popover.getInstance(el)) new bootstrap.Popover(el); });
  const tips = r => $$('[data-bs-toggle="tooltip"]', r).forEach(el => { if (window.bootstrap && !bootstrap.Tooltip.getInstance(el)) new bootstrap.Tooltip(el); });
  const suelta = r => $$('[data-bs-toggle="popover"],[data-bs-toggle="tooltip"]', r).forEach(el => {
    if (!window.bootstrap) return; const p = bootstrap.Popover.getInstance(el) || bootstrap.Tooltip.getInstance(el); if (p) p.dispose();
  });

  /* ----- Pasos de cada método ----- */
  function stepsToDecimal(str, b) {
    const ds = str.split(''), n = ds.length;
    let rows = '', terms = [], total = 0;
    ds.forEach((ch, i) => {
      const p = n - 1 - i, v = dv(ch), w = Math.pow(b, p);
      total += v * w; terms.push(v * w);
      rows += `<tr><td class="mono">${ch}${ch !== String(v) ? ` (=${v})` : ''}</td><td>${b}${sup(p)}</td><td>${w}</td><td>${v} × ${w} = <strong>${v * w}</strong></td></tr>`;
    });
    return `
      <div class="step-box"><span class="step-num">1</span>Escribe cada dígito con su <strong>peso</strong> (la base elevada a su posición, empezando por 0 a la derecha).
        <div class="cv-tw mt-2"><table class="cv-t"><thead><tr><th scope="col">Dígito</th><th scope="col">Potencia</th><th scope="col">Peso</th><th scope="col">Producto</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="step-box"><span class="step-num">2</span>Suma todos los productos:
        <div class="cv-fin mt-2">${terms.join(' + ')} = ${total}<sub>10</sub></div></div>`;
  }

  /* ----- Método de la escalera (divisiones sucesivas) ----- */
  function stairData(n, b) {
    const qs = [n], rs = [];
    while (qs[qs.length - 1] > 0) { const q = qs[qs.length - 1]; rs.push(q % b); qs.push(Math.floor(q / b)); }
    return { qs, rs, m: rs.length };
  }
  function stairInner(n, b, k) {
    const { qs, rs, m } = stairData(n, b), done = k > m, kk = Math.min(k, m), cells = [];
    const put = (row, col, cls, html, vis, cur) => cells.push(`<div class="${cls} ${vis ? 'on' : ''} ${cur ? 'cur' : ''}" style="grid-row:${row + 1};grid-column:${col + 1}">${html}</div>`);
    put(0, 0, 'st-q', qs[0], true, kk === 0 && !done);
    for (let i = 0; i < m; i++) {
      const vis = kk >= i + 1, cur = kk === i + 1 && !done;
      put(i, i + 1, 'st-d', b, vis, cur);
      put(i + 1, i, 'st-r' + (done ? ' hl' : ''), `<span>${DIGITS[rs[i]]}</span>`, vis, cur);
      put(i + 1, i + 1, 'st-q' + (qs[i + 1] === 0 ? ' zero' : ''), qs[i + 1], vis, cur);
    }
    const cols = m + 1, small = m > 9;
    let cap;
    if (kk === 0) cap = `Empieza con el número que quieres convertir: <b>${n}</b>. Lo vas a dividir entre la base <b class="cv-rojo">${b}</b> (el divisor se coloca a la derecha).`;
    else if (!done) { const i = kk - 1, r = rs[i]; cap = `<b>${qs[i]} ÷ ${b} = ${qs[i + 1]}</b> y sobra <b>${r}</b>${r > 9 ? ` (= <b>${DIGITS[r]}</b>)` : ''}. El cociente <b>${qs[i + 1]}</b> baja a la siguiente fila y el residuo <b>${DIGITS[r]}</b> se encierra en un círculo. Comprobación: ${b} × ${qs[i + 1]} + ${r} = ${qs[i]} ✔${qs[i + 1] === 0 ? ' · el cociente llegó a 0, ¡se acabó!' : ''}`; }
    else cap = 'Con el cociente en 0 terminamos. Ahora <b>lee los residuos encerrados de abajo hacia arriba</b> (flecha azul): el último residuo es el dígito de más a la izquierda.';
    const cw = small ? 2.7 : 3.4;
    const arrow = done && m > 1 ? `<div class="stair-arrow" style="width:${cols * cw}rem" aria-hidden="true"><svg data-c3d="no" style="width:100%;height:100%;display:block" viewBox="0 0 ${cols} 1" preserveAspectRatio="none"><path d="M ${m - 0.5} 0.05 Q ${(m - 1) / 2 + 0.5} 1.6 0.5 0.15" fill="none" stroke="#1c7ed6" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><span class="st-ah" style="left:${0.5 * cw - 0.55}rem">▲</span></div>` : '';
    const res = done ? `<div class="stair-res">${n}<sub>10</sub> = <b>${rs.slice().reverse().map(r => DIGITS[r]).join('')}</b><sub>${b}</sub></div>` : '';
    return `<div class="stair-ctl"><button type="button" class="btn btn-outline-dark" data-st="first" aria-label="Reiniciar la escalera"><i class="bi bi-skip-start-fill" aria-hidden="true"></i></button><button type="button" class="btn btn-outline-dark" data-st="prev" ${kk === 0 && !done ? 'disabled' : ''}><i class="bi bi-chevron-left" aria-hidden="true"></i> Anterior</button><button type="button" class="btn btn-primary" data-st="next" ${done ? 'disabled' : ''}>Siguiente <i class="bi bi-chevron-right" aria-hidden="true"></i></button><button type="button" class="btn btn-success" data-st="play"><i class="bi bi-play-fill" aria-hidden="true"></i> Animar</button><button type="button" class="btn btn-outline-secondary" data-st="all">Ver todo</button><span class="stair-paso">Paso ${Math.min(k, m + 1) + 1} de ${m + 2}</span></div>
      <div class="stair-scroll"><div class="stair ${small ? 'small' : ''}" style="--cols:${cols}" role="img" aria-label="Escalera de divisiones de ${n} entre ${b}">${cells.join('')}</div>${arrow}</div><div class="stair-cap" aria-live="polite">${cap}</div>${res}`;
  }
  function stairHTML(n, b) {
    const m = stairData(n, b).m;
    return `<div class="stair-box" data-n="${n}" data-b="${b}" data-k="${m + 1}">${stairInner(n, b, m + 1)}</div>`;
  }
  const stairTimers = new WeakMap();
  function stairGo(box, act) {
    const n = +box.dataset.n, b = +box.dataset.b, m = stairData(n, b).m; let k = +box.dataset.k;
    const stop = () => { const t = stairTimers.get(box); if (t) { clearInterval(t); stairTimers.delete(box); } };
    const set = v => { k = Math.max(0, Math.min(m + 1, v)); box.dataset.k = k; box.innerHTML = stairInner(n, b, k); };
    if (act === 'play') {
      if (stairTimers.get(box)) { stop(); return; }
      set(0);
      stairTimers.set(box, setInterval(() => { if (!box.isConnected || k >= m + 1) { stop(); return; } set(k + 1); }, quietaMov() ? 1600 : 1100));
      return;
    }
    stop();
    if (act === 'first') set(0); else if (act === 'prev') set(k - 1); else if (act === 'next') set(k + 1); else if (act === 'all') set(m + 1);
  }

  function stepsFromDecimal(n, b) {
    if (n === 0) return '<div class="step-box">El cero se escribe igual en cualquier base: <strong>0</strong></div>';
    let q = n, rows = '', rems = [];
    while (q > 0) {
      const r = q % b, nq = Math.floor(q / b);
      rows += `<tr><td>${q} ÷ ${b}</td><td>${nq}</td><td><strong>${r}</strong>${r > 9 ? ` → <span class="hex-letter">${DIGITS[r]}</span>` : ''}</td></tr>`;
      rems.push(DIGITS[r]); q = nq;
    }
    return `
      <div class="step-box"><span class="step-num">1</span><strong>Método de la escalera:</strong> divide entre <strong>${b}</strong> una y otra vez. Cada cociente baja a la siguiente fila (debajo del divisor) y cada residuo se encierra en un círculo. Usa los botones para verlo paso a paso.
        ${stairHTML(n, b)}</div>
      <div class="step-box"><span class="step-num">2</span>Lo mismo en forma de tabla: se divide hasta que el cociente sea 0 y se guarda cada residuo.
        <div class="cv-tw mt-2"><table class="cv-t"><thead><tr><th scope="col">División</th><th scope="col">Cociente</th><th scope="col">Residuo</th></tr></thead><tbody>${rows}</tbody></table></div></div>
      <div class="step-box"><span class="step-num">3</span>Lee los residuos <strong>de abajo hacia arriba</strong> <i class="bi bi-arrow-up-circle-fill text-primary" aria-hidden="true"></i>
        <div class="cv-fin mt-2">${rems.slice().reverse().join('')}<sub>${b}</sub></div></div>`;
  }

  function stepsGroup(bin, size, fin) {
    const padded = pad(bin, size), groups = padded.match(new RegExp(`.{${size}}`, 'g'));
    const chips = groups.map(g => `<span class="cv-chip">${g}<small>= ${DIGITS[parseInt(g, 2)]}</small></span>`).join('');
    const out = groups.map(g => DIGITS[parseInt(g, 2)]).join('').replace(/^0+(?=.)/, '');
    return `
      <div class="step-box"><span class="step-num">1</span>Agrupa los bits de <strong>${size} en ${size}</strong>, de derecha a izquierda (rellena con ceros a la izquierda si falta).
        <div class="mt-2">${chips}</div></div>
      <div class="step-box"><span class="step-num">2</span>Convierte cada grupo a su dígito (${size === 3 ? 'pesos 4-2-1' : 'pesos 8-4-2-1'}):
        <div class="${fin === false ? 'result-line' : 'cv-fin'} mt-2">${out}<sub>${size === 3 ? 8 : 16}</sub></div></div>`;
  }

  function stepsExpand(str, b, fin) {
    const size = b === 8 ? 3 : 4;
    const parts = str.split('').map(ch => ({ ch, bits: dv(ch).toString(2).padStart(size, '0') }));
    const chips = parts.map(p => `<span class="cv-chip">${p.ch}<small>${p.bits}</small></span>`).join('');
    const all = parts.map(p => p.bits).join(''), clean = all.replace(/^0+(?=.)/, '');
    return `
      <div class="step-box"><span class="step-num">1</span>Cambia cada dígito por sus <strong>${size} bits</strong>:
        <div class="mt-2">${chips}</div></div>
      <div class="step-box"><span class="step-num">2</span>Une todos los bits${clean !== all ? ' y quita los ceros sobrantes de la izquierda' : ''}:
        <div class="${fin === false ? 'result-line' : 'cv-fin'} mt-2">${clean}<sub>2</sub></div></div>`;
  }

  function explain(from, to, str) {
    const n = fromBase(str, from), result = toBase(n, to);
    let html;
    if (to === 10) html = stepsToDecimal(str, from);
    else if (from === 10) html = stepsFromDecimal(n, to);
    else if (from === 2) html = stepsGroup(str, to === 8 ? 3 : 4);
    else if (to === 2) html = stepsExpand(str, from);
    else { /* octal ↔ hexadecimal pasando por binario */
      const bin = toBase(n, 2);
      html = `<p class="cv-aviso"><i class="bi bi-info-circle me-1" aria-hidden="true"></i>Octal y hexadecimal no se convierten directo: se pasa por <strong>binario</strong>.</p>
        <h5 class="cv-h5 b2"><i class="bi bi-1-circle-fill me-1" aria-hidden="true"></i>${BASES[from].name} → Binario</h5>${stepsExpand(str, from, false)}
        <h5 class="cv-h5 b2 mt-3"><i class="bi bi-2-circle-fill me-1" aria-hidden="true"></i>Binario → ${BASES[to].name}</h5>${stepsGroup(bin, to === 8 ? 3 : 4)}`;
    }
    return { html, result, n };
  }

  /* ===================== 1. TARJETAS: ventana de cada sistema ===================== */
  const INFO = {
    2: { what: 'Es el idioma del hardware: cada bit es un interruptor apagado (0) o encendido (1).', weights: '2⁷=128 · 64 · 32 · 16 · 8 · 4 · 2 · 2⁰=1', tip: 'Memoriza los pesos 128-64-32-16-8-4-2-1 y suma solo donde haya un 1.', example: '11011010' },
    8: { what: 'Cada dígito octal equivale exactamente a 3 bits, por eso abrevia el binario.', weights: '8³=512 · 8²=64 · 8¹=8 · 8⁰=1', tip: 'Un dígito = 3 bits con pesos 4-2-1. Ejemplo: 5 = 4 + 1 = 101.', example: '345' },
    10: { what: 'El sistema de todos los días, con diez dígitos. Cada posición vale 10 veces la anterior.', weights: '10³=1000 · 10²=100 · 10¹=10 · 10⁰=1', tip: 'Para salir del decimal: divide entre la base destino y lee los residuos de abajo hacia arriba.', example: '187' },
    16: { what: 'Cada dígito hexadecimal equivale exactamente a 4 bits. Usa letras para 10 a 15.', weights: '16³=4096 · 16²=256 · 16¹=16 · 16⁰=1', tip: 'Un dígito = 4 bits con pesos 8-4-2-1. A=10, B=11, C=12, D=13, E=14, F=15.', example: 'B7' }
  };
  let modalBase = 10, modalValue = '', modalTab = 0;
  function renderModal() {
    const b = modalBase, m = BASES[b], info = INFO[b], targets = ORDER.filter(x => x !== b);
    const head = $('#cv-modal .modal-header');
    head.className = `modal-header cv-mh ${m.cls}`;
    $('#cv-modal-t').innerHTML = `<i class="bi ${m.icon} me-2" aria-hidden="true"></i>${m.name} (base ${b}) → ${targets.map(t => BASES[t].name).join(', ')}`;
    const valid = VALID[b].test(modalValue);
    let body = `
      <div class="cv-mgrid">
        <div class="cv-mcard"><h5 class="cv-h5 ${m.cls}"><i class="bi bi-mortarboard me-1" aria-hidden="true"></i>Antes de empezar</h5>
          <p class="small mb-2">${info.what}</p><p class="small mb-2"><strong>Dígitos:</strong> ${m.digits}</p><p class="small mb-2"><strong>Pesos:</strong> ${info.weights}</p>
          <div class="tip-box soft-${m.cls}"><i class="bi bi-lightbulb-fill me-1" aria-hidden="true"></i>${info.tip}</div></div>
        <div class="cv-mcard"><label class="form-label fw-bold" for="cv-modal-in">Número de ejemplo en ${m.name.toLowerCase()} <small class="text-muted">(puedes cambiarlo)</small></label>
          <div class="input-group mb-2"><span class="input-group-text bg-${m.cls}"><i class="bi ${m.icon}" aria-hidden="true"></i></span>
            <input type="text" id="cv-modal-in" class="form-control form-control-lg mono ${valid ? '' : 'is-invalid'}" value="${valid ? modalValue : modalValue.replace(/[^0-9A-Z]/g, '')}" autocomplete="off" spellcheck="false" aria-describedby="cv-modal-err">
            <button type="button" class="btn btn-outline-dark" id="cv-modal-reset" aria-label="Restaurar el ejemplo"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i></button></div>
          <div class="cv-err small" id="cv-modal-err" role="alert">${valid ? '' : `Usa solo dígitos válidos de la base ${b}: ${m.digits}.`}</div>`;
    if (valid) { const n = fromBase(modalValue, b); body += `<div class="mt-2">${targets.map(t => `<span class="cv-chip">${toBase(n, t)}<small>${BASES[t].name} (${t})</small></span>`).join('')}</div>`; }
    body += '</div></div>';
    if (valid) {
      const tabs = targets.map((t, idx) => `<li class="nav-item" role="presentation"><button class="nav-link t${t} ${idx === modalTab ? 'active' : ''}" id="cv-mt-${t}-tab" data-bs-toggle="pill" data-bs-target="#cv-mt-${t}" data-idx="${idx}" type="button" role="tab" aria-controls="cv-mt-${t}" aria-selected="${idx === modalTab}"><i class="bi ${BASES[t].icon} me-1" aria-hidden="true"></i>A ${BASES[t].name}</button></li>`).join('');
      const panes = targets.map((t, idx) => { const ex = explain(b, t, modalValue); return `<div class="tab-pane fade ${idx === modalTab ? 'show active' : ''}" id="cv-mt-${t}" role="tabpanel" aria-labelledby="cv-mt-${t}-tab"><h5 class="cv-h5 mb-3">${sub(modalValue, b)} <i class="bi bi-arrow-right" aria-hidden="true"></i> ${sub(ex.result, t)}</h5>${ex.html}</div>`; }).join('');
      body += `<ul class="nav nav-pills nav-fill cv-pills mb-3" role="tablist">${tabs}</ul><div class="tab-content">${panes}</div>`;
    }
    $('#cv-modal-body').innerHTML = body;
    const inp = $('#cv-modal-in');
    inp.addEventListener('input', () => {
      modalValue = inp.value.trim().toUpperCase();
      if (VALID[b].test(modalValue) && fromBase(modalValue, b) > MAXV) modalValue = modalValue.slice(0, -1);
      renderModal();
      const again = $('#cv-modal-in'); again.focus(); again.setSelectionRange(again.value.length, again.value.length);
    });
    $('#cv-modal-reset').addEventListener('click', () => { modalValue = INFO[b].example; modalTab = 0; renderModal(); });
    $$('#cv-modal-body [data-idx]').forEach(btn => btn.addEventListener('shown.bs.tab', e => { modalTab = +e.target.dataset.idx; }));
  }
  function openModal(b) {
    modalBase = b; modalValue = INFO[b].example; modalTab = 0;
    renderModal();
    bootstrap.Modal.getOrCreateInstance($('#cv-modal')).show();
  }

  /* ===================== 2. TABLA DE EQUIVALENCIAS ===================== */
  let fija = null;
  function leeFila(n) {
    const lee = $('#cv-lee'); if (!lee) return;
    if (n == null) { lee.innerHTML = 'Pasa el puntero (o toca) una fila para ver cómo se lee.'; return; }
    const b = n.toString(2), ap = b.split('').map((c, i) => c === '1' ? Math.pow(2, b.length - 1 - i) : 0).filter(Boolean);
    lee.innerHTML = `<b class="b10">${n}</b><sub>10</sub> = ${sub(b, 2)} = ${sub(n.toString(8), 8)} = ${sub(toBase(n, 16), 16)} · pesos encendidos: ${ap.length ? ap.join(' + ') + ' = ' + n : 'ninguno (0)'}`;
  }
  function renderEqTable(max) {
    const bl = max <= 15 ? 4 : max <= 31 ? 5 : 6; let f = '';
    for (let n = 0; n <= max; n++) {
      const bin = n.toString(2).padStart(bl, '0'), hx = toBase(n, 16);
      const pes = bin.split('').map((c, i) => c === '1' ? Math.pow(2, bl - 1 - i) : null).filter(x => x !== null);
      const exTxt = n === 0 ? 'Todos los bits en 0 = 0' : pes.join(' + ') + ' = ' + n;
      f += `<tr data-n="${n}" tabindex="0"><td class="fw-bold b10">${n}</td><td class="mono" data-bs-toggle="popover" data-bs-trigger="hover" data-bs-placement="top" data-bs-title="Pesos activos" data-bs-content="${exTxt}">${bin.split('').map(c => `<span class="${c === '1' ? 'bit-on' : 'bit-off'}">${c}</span>`).join('')}</td><td class="fw-bold b8">${n.toString(8)}</td><td>${n >= 10 ? `<span class="hex-letter fw-bold" data-bs-toggle="tooltip" title="${hx} vale ${n}">${hx}</span>` : `<span class="fw-bold b16">${hx}</span>`}</td></tr>`;
    }
    const box = $('#cv-eq'); suelta(box);
    box.innerHTML = `<div class="tabla-wrap table-eq"><table class="nb-eq"><thead><tr><th scope="col" class="nb-c10"><i class="bi bi-123" aria-hidden="true"></i> Decimal <small>(base 10)</small></th><th scope="col" class="nb-c2"><i class="bi bi-toggles" aria-hidden="true"></i> Binario <small>(base 2)</small></th><th scope="col" class="nb-c8"><i class="bi bi-hash" aria-hidden="true"></i> Octal <small>(base 8)</small></th><th scope="col" class="nb-c16"><i class="bi bi-type" aria-hidden="true"></i> Hexadecimal <small>(base 16)</small></th></tr></thead><tbody>${f}</tbody></table></div>`;
    pops(box); tips(box); fija = null; leeFila(null);
  }

  /* ===================== 3. CONVERSOR EN VIVO ===================== */
  function renderLive() {
    const base = +$('#cv-live-base').value, raw = $('#cv-live-in').value.trim().toUpperCase(), err = $('#cv-live-err'), out = $('#cv-live-res');
    if (!raw) { err.textContent = ''; out.innerHTML = ''; return; }
    if (!VALID[base].test(raw)) { err.innerHTML = `<i class="bi bi-exclamation-triangle-fill me-1" aria-hidden="true"></i>Dígitos no válidos para base ${base} (${BASES[base].digits}).`; out.innerHTML = ''; return; }
    const n = fromBase(raw, base);
    if (n > MAXV) { err.textContent = 'El número es demasiado grande (máximo 4,294,967,295).'; out.innerHTML = ''; return; }
    err.textContent = '';
    out.innerHTML = ORDER.map(b => `<div class="cv-tile soft-${BASES[b].cls} nb-c${b}"><div class="cv-tile__h"><span><i class="bi ${BASES[b].icon} me-1" aria-hidden="true"></i>${BASES[b].name}</span><button type="button" class="cv-copiar" data-copy="${toBase(n, b)}" aria-label="Copiar ${BASES[b].name.toLowerCase()} ${toBase(n, b)}"><i class="bi bi-clipboard" aria-hidden="true"></i></button></div><div class="cv-tile__v mono">${toBase(n, b)}<sub>${b}</sub></div></div>`).join('');
  }

  /* ===================== 3.5. PANEL DE INTERRUPTORES Y FOCOS ===================== */
  const swState = [0, 0, 0, 0, 0, 0, 0, 0], swW = [128, 64, 32, 16, 8, 4, 2, 1];
  let animTimer = null;
  function renderSwitchPanel() {
    $('#cv-bulbs').innerHTML = swState.map((val, idx) => {
      const w = swW[idx], pos = 7 - idx, on = val === 1;
      return `<button type="button" class="cv-bulb ${on ? 'on' : ''}" data-sw="${idx}" aria-pressed="${on}" aria-label="Bit ${pos}, peso ${w}: ${on ? 'encendido (1)' : 'apagado (0)'}"><span class="cv-bulb__w">2<sup>${pos}</sup> = ${w}</span><i class="bi bi-lightbulb-fill cv-bulb__i" aria-hidden="true"></i><span class="cv-bulb__sw" aria-hidden="true"></span><span class="cv-bulb__v">${val}</span></button>`;
    }).join('');
    let dec = 0; const terms = [];
    swState.forEach((v, i) => { if (v) dec += swW[i]; terms.push(`(${v}×${swW[i]})`); });
    $('#cv-sw-bin').textContent = swState.join('');
    $('#cv-sw-dec').textContent = dec;
    $('#cv-sw-hex').textContent = '0x' + toBase(dec, 16).padStart(2, '0');
    $('#cv-sw-oct').textContent = dec.toString(8).padStart(3, '0');
    $('#cv-sw-math').textContent = terms.join(' + ') + ' = ' + dec;
  }
  function setSwitchValue(num) { const s = (num & 0xFF).toString(2).padStart(8, '0'); for (let i = 0; i < 8; i++) swState[i] = +s[i]; renderSwitchPanel(); }
  function paraContador() {
    if (!animTimer) return; clearInterval(animTimer); animTimer = null;
    const b = $('#cv-sw-anim'); b.classList.remove('btn-danger'); b.classList.add('btn-primary'); b.setAttribute('aria-pressed', 'false');
    b.innerHTML = '<i class="bi bi-play-fill me-1" aria-hidden="true"></i><span>Contador +1</span>';
  }
  function fondo(f, guarda) {
    const card = $('#cv-sw'); card.classList.toggle('cv-sw--claro', f === 'claro');
    $$('#cv-sw [data-fondo]').forEach(b => { const on = b.dataset.fondo === f; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    if (guarda) try { localStorage.setItem('fb-fondo', f); } catch (e) { /* sin almacenamiento */ }
  }

  /* ===================== 4. MAPA DE MÉTODOS ===================== */
  const ROUTE_TEXT = {
    '2-8': ['Agrupar 3 bits', 'Agrupa de 3 en 3 desde la derecha y convierte cada grupo (4-2-1).'],
    '2-10': ['Suma de potencias', 'Suma los pesos 2ⁿ donde haya un 1.'],
    '2-16': ['Agrupar 4 bits', 'Agrupa de 4 en 4 desde la derecha y convierte cada grupo (8-4-2-1).'],
    '8-2': ['1 dígito → 3 bits', 'Reemplaza cada dígito octal por 3 bits.'],
    '8-10': ['Suma de potencias de 8', 'Multiplica cada dígito por 8ⁿ y suma.'],
    '8-16': ['Vía binario', 'Octal → bits (3) → reagrupa en 4 → hexadecimal.'],
    '10-2': ['Dividir entre 2', 'Divide entre 2 y lee los residuos de abajo hacia arriba.'],
    '10-8': ['Dividir entre 8', 'Divide entre 8 y lee los residuos de abajo hacia arriba.'],
    '10-16': ['Dividir entre 16', 'Divide entre 16; los residuos 10 a 15 se escriben A a F.'],
    '16-2': ['1 dígito → 4 bits', 'Reemplaza cada dígito hexadecimal por 4 bits.'],
    '16-8': ['Vía binario', 'Hexadecimal → bits (4) → reagrupa en 3 → octal.'],
    '16-10': ['Suma de potencias de 16', 'Multiplica cada dígito por 16ⁿ (A=10 … F=15) y suma.']
  };
  function renderRoutes() {
    const box = $('#cv-rutas');
    box.innerHTML = ORDER.map(f => `<tr><th scope="row" class="soft-${BASES[f].cls} ${BASES[f].cls}"><i class="bi ${BASES[f].icon} me-1" aria-hidden="true"></i>${BASES[f].name}</th>${ORDER.map(t => {
      if (f === t) return '<td class="text-muted">—</td>';
      const [label, tip] = ROUTE_TEXT[`${f}-${t}`];
      return `<td><button type="button" class="cv-ruta bg-${BASES[t].cls}" data-ruta="${f}-${t}" data-bs-toggle="popover" data-bs-trigger="focus" data-bs-placement="top" data-bs-title="${BASES[f].name} → ${BASES[t].name}" data-bs-content="${tip}">${label}</button></td>`;
    }).join('')}</tr>`).join('');
    pops(box);
  }

  /* ===================== 5. EJERCICIOS ===================== */
  const SETS_BANK = {
    2: [['1010', 10], ['1101', 8], ['1111', 16], ['100001', 10], ['101110', 8], ['1101011', 16], ['11100', 10], ['100101', 8], ['10101010', 16], ['11111111', 10]],
    8: [['17', 2], ['25', 10], ['74', 16], ['52', 2], ['100', 10], ['175', 16], ['43', 2], ['66', 10], ['234', 16], ['77', 2]],
    16: [['1A', 2], ['2F', 10], ['3C', 8], ['A5', 2], ['64', 10], ['5D', 8], ['B2', 2], ['FF', 10], ['80', 8], ['E4', 2]],
    10: [['25', 2], ['42', 8], ['60', 16], ['100', 2], ['75', 8], ['128', 16], ['15', 2], ['99', 8], ['255', 16], ['50', 2]]
  };
  const SHOWN = 4, SETS = { 2: [], 8: [], 10: [], 16: [] }, solved = new Set();
  const resetSets = () => ORDER.forEach(b => { SETS[b] = SETS_BANK[b].slice(0, SHOWN); });
  const pickOther = from => { const o = ORDER.filter(b => b !== from); return o[Math.floor(Math.random() * o.length)]; };
  function randomExercise(from) {
    const max = from === 10 ? 511 : 255;
    for (let t = 0; t < 200; t++) {
      const n = 6 + Math.floor(Math.random() * (max - 5)), val = toBase(n, from), to = pickOther(from);
      if (!SETS[from].some(([v, tt]) => v === val && tt === to)) return [val, to];
    }
    return [toBase(37, from), pickOther(from)];
  }
  function exerciseCardHTML(from, idx) {
    const [val, to] = SETS[from][idx], id = `${from}-${idx}`, ex = explain(from, to, val);
    return `<article class="cv-ex" id="cv-card-${id}">
        <div class="cv-ex__top"><span class="badge bg-${BASES[from].cls}">#${idx + 1}</span><span class="badge rounded-pill bg-${BASES[to].cls}"><i class="bi ${BASES[from].icon}" aria-hidden="true"></i> <i class="bi bi-arrow-right" aria-hidden="true"></i> <i class="bi ${BASES[to].icon}" aria-hidden="true"></i><span class="visually-hidden">${BASES[from].name} a ${BASES[to].name}</span></span></div>
        <h5 class="cv-h5 mb-3">Convierte ${sub(val, from)} a ${BASES[to].name}</h5>
        <div class="input-group mb-2"><label class="visually-hidden" for="cv-in-${id}">Tu respuesta en base ${to}</label><input type="text" class="form-control mono" id="cv-in-${id}" placeholder="Tu respuesta (base ${to})" autocomplete="off" spellcheck="false" data-ex="${id}"><button type="button" class="btn btn-outline-primary" data-check="${id}"><i class="bi bi-check2-circle me-1" aria-hidden="true"></i>Comprobar</button></div>
        <div id="cv-fb-${id}" class="mb-2" aria-live="polite"></div>
        <button type="button" class="cv-versol" data-bs-toggle="collapse" data-bs-target="#cv-sol-${id}" aria-expanded="false" aria-controls="cv-sol-${id}"><i class="bi bi-eye me-1" aria-hidden="true"></i>Ver solución paso a paso</button>
        <div class="collapse mt-2" id="cv-sol-${id}"><div class="cv-sol"><p class="cv-resp"><strong>Respuesta:</strong> <span class="mono">${ex.result}</span><sub>${to}</sub></p>${ex.html}</div></div>
      </article>`;
  }
  function renderExercises() { ORDER.forEach(from => { $(`#cv-ex-${from}`).innerHTML = SETS[from].map((_, idx) => exerciseCardHTML(from, idx)).join(''); }); }
  function addExercise(from) {
    SETS[from].push(randomExercise(from));
    const idx = SETS[from].length - 1;
    $(`#cv-ex-${from}`).insertAdjacentHTML('beforeend', exerciseCardHTML(from, idx));
    updateScore();
    const c = $(`#cv-card-${from}-${idx}`); c.scrollIntoView({ behavior: quietaMov() ? 'auto' : 'smooth', block: 'center' }); $('input', c).focus({ preventScroll: true });
  }
  function checkAnswer(id) {
    const [from, idx] = id.split('-').map(Number), [val, to] = SETS[from][idx];
    const raw = $(`#cv-in-${id}`).value.trim().toUpperCase(), fb = $(`#cv-fb-${id}`);
    if (!raw) { fb.innerHTML = '<span class="badge bg-warning text-dark"><i class="bi bi-exclamation-circle me-1" aria-hidden="true"></i>Ingresa un valor</span>'; return; }
    if (!VALID[to].test(raw)) { fb.innerHTML = `<span class="badge bg-warning text-dark text-wrap"><i class="bi bi-exclamation-triangle me-1" aria-hidden="true"></i>Caracteres no válidos para base ${to} (${BASES[to].digits})</span>`; return; }
    if (fromBase(raw, to) === fromBase(val, from)) {
      fb.innerHTML = '<span class="badge bg-success"><i class="bi bi-check-circle-fill me-1" aria-hidden="true"></i>¡Correcto! Excelente.</span>';
      $(`#cv-card-${id}`).classList.add('solved'); solved.add(id); updateScore();
    } else fb.innerHTML = '<span class="badge bg-danger text-wrap"><i class="bi bi-x-circle-fill me-1" aria-hidden="true"></i>Incorrecto. Revisa el procedimiento e inténtalo de nuevo.</span>';
  }
  function updateScore() {
    let total = 0;
    ORDER.forEach(b => { const c = [...solved].filter(k => k.startsWith(b + '-')).length; $(`#cv-badge-${b}`).textContent = `${c}/${SETS[b].length}`; total += SETS[b].length; });
    $('#cv-score').textContent = solved.size; $('#cv-score-max').textContent = total;
    const pct = total ? solved.size / total * 100 : 0, bar = $('#cv-score-bar');
    bar.style.width = pct + '%'; bar.parentNode.setAttribute('aria-valuenow', Math.round(pct));
  }
  function resetAll() { solved.clear(); resetSets(); renderExercises(); updateScore(); }

  /* ===================== 6. ACTIVIDADES: palabra secreta ===================== */
  const ASCII_WORDS = ['Memoria', 'Teclado', 'Registro', 'Variable', 'Procesador', 'Algoritmo', 'Compuerta', 'Transistor', 'Binario', 'Microchip', 'Interruptor', 'Hexadecimal', 'Programa', 'Sistema', 'Circuito', 'Pantalla', 'Servidor', 'Software', 'Hardware', 'Octal'];
  const ACT_FIXED = [
    { title: 'Actividad 2 · Descubre la palabra secreta', badge: 'Planteamiento original', word: 'CyBernetiCs', s: 10, d: 6 },
    { title: 'Ejercicio similar 1', badge: 'Similar', word: 'CompUertas', s: 9, d: 5 },
    { title: 'Ejercicio similar 2', badge: 'Similar', word: 'AlgoRitmo', s: 12, d: 4 },
    { title: 'Ejercicio similar 3', badge: 'Similar', word: 'TranSistor', s: 11, d: 7 },
    { title: 'Ejercicio similar 4', badge: 'Similar', word: 'MemoRia', s: 7, d: 5 }
  ];
  const ACTS = []; let actRandomCount = 0;
  const bin = n => n.toString(2);
  const g4 = str => str.replace(/(.{4})(?=.)/g, '$1 ');
  const abierto = () => { try { return !!(window.APP && APP.abierto()); } catch (e) { return false; } };

  function makeAct(base) {
    const id = 'cvact' + ACTS.length;
    const nums = [...base.word].map(ch => { const code = ch.charCodeAt(0), val = code * base.d + base.s; return { ch, code, val, hex: toBase(val, 16) }; });
    const a = Object.assign({}, base, { id, nums, sel: 0, W: Math.max(...nums.map(n => n.hex.length)) * 4 });
    ACTS.push(a); return a;
  }
  function actProblem(a) {
    const cols = '<td></td>'.repeat(4);
    return `<p class="mb-2">Descubrir la palabra secreta de la siguiente serie de números en sistema <strong>hexadecimal</strong> realizando las siguientes actividades:</p>
      <div class="cv-serie mono">${a.nums.map(n => `<span>${n.hex}</span>`).join('')}</div>
      <ol class="cv-act-pasos">
        <li>Convierte cada número hexadecimal a <strong>binario</strong> utilizando la tabla.</li>
        <li>Al número binario que obtuviste réstale el número binario <b class="mono">${bin(a.s)}</b> mostrando el procedimiento con el algoritmo de <strong>complemento a dos</strong>.</li>
        <li>Al resultado de la resta, divídelo entre el número binario <b class="mono">${bin(a.d)}</b> mostrando el procedimiento de la división.</li>
        <li>El resultado de la división conviértelo a número <strong>decimal</strong> explicando cómo se realiza.</li>
        <li>Busca el valor decimal en la tabla de código <strong>ASCII</strong> y, encontrando cada letra en orden, descubre la palabra secreta.</li>
        <li>De las <strong>primeras cuatro letras</strong>, convierte el valor decimal a <strong>hexadecimal</strong> explicando el procedimiento.</li>
        <li>Convierte el anterior valor hexadecimal a <strong>binario</strong> empleando la tabla.</li>
        <li>Convierte el valor decimal a <strong>octal</strong> explicando el procedimiento.</li>
        <li>Convierte el anterior valor octal a <strong>binario</strong> empleando la tabla.</li>
        <li>Llena la tabla con los resultados de los pasos 4, 5, 6, 7 y 8:</li>
      </ol>
      <div class="cv-tw"><table class="cv-fill"><tr><th scope="row">LETRA</th>${cols}</tr><tr><th scope="row">DECIMAL</th>${cols}</tr><tr><th scope="row">HEXADECIMAL</th>${cols}</tr><tr><th scope="row">BINARIO</th>${cols}</tr><tr><th scope="row">OCTAL</th>${cols}</tr></table></div>`;
  }
  /* pasos 1 a 5 de un número: complemento a dos en W bits y división binaria larga; ok comprueba todo contra el código ASCII */
  function actCalc(a, n) {
    const W = a.W, mask = (1 << W) - 1, A = n.val, B = a.s;
    const notB = (~B) & mask, c2 = (notB + 1) & mask, sum = A + c2, R = sum & mask, carry = sum >> W, Rb = bin(R);
    let rem = 0, qb = '', rows = '';
    [...Rb].forEach(bit => {
      const cur = rem * 2 + (+bit), ge = cur >= a.d, nrem = ge ? cur - a.d : cur;
      qb += ge ? '1' : '0';
      rows += `<tr><td class="mono">${bit}</td><td class="mono">${bin(cur)} <small class="text-muted">(${cur})</small></td><td>${cur} ${ge ? '≥' : '<'} ${a.d}</td><td class="mono fw-bold">${ge ? 1 : 0}</td><td class="mono">${bin(nrem)} <small class="text-muted">(${nrem})</small></td></tr>`;
      rem = nrem;
    });
    const q = qb.replace(/^0+(?=.)/, ''), qn = parseInt(q, 2);
    return { W, A, B, notB, c2, R, Rb, carry, q, qn, rem, rows, ok: R === A - B && qn * a.d + rem === R && qn === n.code && rem === 0 };
  }
  function asciiHint(code) {
    if (code >= 65 && code <= 90) return `${code} está entre 65 (A) y 90 (Z): es una <strong>mayúscula</strong>. ${code} − 64 = ${code - 64}, la letra número ${code - 64} del abecedario inglés.`;
    if (code >= 97 && code <= 122) return `${code} está entre 97 (a) y 122 (z): es una <strong>minúscula</strong>. ${code} − 96 = ${code - 96}, la letra número ${code - 96} del abecedario inglés.`;
    return '';
  }
  function actDetailHTML(a, i) {
    const n = a.nums[i], c = actCalc(a, n), W = c.W;
    const hexChips = n.hex.split('').map(h => `<span class="cv-chip">${h}<small>${dv(h).toString(2).padStart(4, '0')}</small></span>`).join('');
    const w = 11, L = (label, bits, extra = '') => `${label.padEnd(w)} ${g4(bits.toString(2).padStart(W, '0'))}${extra}`;
    const terms = c.q.split('').map((b, k) => b === '1' ? 2 ** (c.q.length - 1 - k) : null).filter(x => x !== null);
    return `
      <div class="step-box"><span class="step-num">1</span><strong>Hexadecimal → binario:</strong> cada dígito hexadecimal se cambia por sus 4 bits.
        <div class="mt-2">${hexChips}</div>
        <div class="result-line mt-2">${n.hex}<sub>16</sub> = ${g4(c.A.toString(2).padStart(W, '0'))}<sub>2</sub> <small>(= ${c.A} en decimal)</small></div></div>
      <div class="step-box"><span class="step-num">2</span><strong>Resta con complemento a dos</strong> (${W} bits): restar ${bin(a.s)}<sub>2</sub> (${a.s}) es sumar su complemento a dos.
        <div class="cv-bits mt-2">${L('A', c.A, `   ← el número del paso 1 (${c.A})`)}
${L('B', c.B, `   ← lo que se resta (${c.B})`)}
${L('Invertir B', c.notB, '   ← cambia 0↔1 (complemento a uno)')}
${L('+ 1', c.c2, `   ← complemento a dos de B (= −${c.B})`)}
${'A + (−B)'.padEnd(w)} ${c.carry ? '<span class="neg">1</span> ' : ''}${g4(c.R.toString(2).padStart(W, '0'))}${c.carry ? '   ← el 1 de más es el acarreo: <span class="neg">se descarta</span>' : ''}</div>
        <div class="result-line mt-2">${g4(c.R.toString(2).padStart(W, '0'))}<sub>2</sub> = ${c.R} <small>(comprobación: ${c.A} − ${c.B} = ${c.A - c.B})</small></div></div>
      <div class="step-box"><span class="step-num">3</span><strong>División binaria</strong> ${c.Rb}<sub>2</sub> ÷ ${bin(a.d)}<sub>2</sub> (${c.R} ÷ ${a.d}): se baja un bit a la vez; si el residuo parcial es mayor o igual al divisor, el bit del cociente es 1 y se resta el divisor; si no, es 0.
        <div class="cv-tw mt-2"><table class="cv-t"><thead><tr><th scope="col">Bit que bajo</th><th scope="col">Residuo parcial</th><th scope="col">¿≥ divisor?</th><th scope="col">Bit del cociente</th><th scope="col">Nuevo residuo</th></tr></thead><tbody>${c.rows}</tbody></table></div>
        <div class="result-line mt-2">Cociente = ${c.q}<sub>2</sub> · Residuo = ${c.rem}</div></div>
      <div class="step-box"><span class="step-num">4</span><strong>Cociente binario → decimal:</strong> suma los pesos 2ⁿ donde hay un 1.
        <div class="result-line mt-2">${c.q}<sub>2</sub> = ${terms.join(' + ')} = ${c.qn}</div></div>
      <div class="step-box"><span class="step-num">5</span><strong>Tabla ASCII:</strong> ${asciiHint(c.qn)}
        <div class="cv-fin mt-2">${c.qn} → <span class="cv-letra">${n.ch}</span></div></div>`;
  }
  function divCompact(n, b) {
    let q = n, rows = '', rems = [];
    while (q > 0) { const r = q % b, nq = Math.floor(q / b); rows += `<tr><td>${q} ÷ ${b}</td><td>${nq}</td><td><strong>${r}</strong>${r > 9 ? ` (${DIGITS[r]})` : ''}</td></tr>`; rems.push(DIGITS[r]); q = nq; }
    return { rows, out: rems.reverse().join('') };
  }
  const chipsOf = (str, size) => str.split('').map(ch => `<span class="cv-chip">${ch}<small>${dv(ch).toString(2).padStart(size, '0')}</small></span>`).join('');
  function actLettersHTML(a) {
    const first = a.nums.slice(0, 4);
    const blocks = first.map(n => {
      const h = divCompact(n.code, 16), o = divCompact(n.code, 8);
      return `<div class="cv-letra-b">
        <div class="fw-bold mb-1"><span class="badge bg-dark fs-6">${n.ch}</span> decimal <span class="mono">${n.code}</span></div>
        <div class="small fw-bold">Paso 6 · decimal → hexadecimal (÷ 16)</div>
        <div class="cv-tw"><table class="cv-t mb-1"><thead><tr><th scope="col">División</th><th scope="col">Cociente</th><th scope="col">Residuo</th></tr></thead><tbody>${h.rows}</tbody></table></div>
        <div class="small mb-2">Residuos de abajo hacia arriba: <strong class="mono cv-rojo">${h.out}</strong><sub>16</sub></div>
        <div class="small fw-bold">Paso 7 · hexadecimal → binario (4 bits por dígito)</div>
        <div class="mb-2">${chipsOf(h.out, 4)} <span class="mono ms-1 cv-rojo">= ${g4(h.out.split('').map(ch => dv(ch).toString(2).padStart(4, '0')).join(''))}</span></div>
        <div class="small fw-bold">Paso 8 · decimal → octal (÷ 8)</div>
        <div class="cv-tw"><table class="cv-t mb-1"><thead><tr><th scope="col">División</th><th scope="col">Cociente</th><th scope="col">Residuo</th></tr></thead><tbody>${o.rows}</tbody></table></div>
        <div class="small mb-2">Residuos de abajo hacia arriba: <strong class="mono cv-rojo">${o.out}</strong><sub>8</sub></div>
        <div class="small fw-bold">Paso 9 · octal → binario (3 bits por dígito)</div>
        <div>${chipsOf(o.out, 3)} <span class="mono ms-1 cv-rojo">= ${o.out.split('').map(ch => dv(ch).toString(2).padStart(3, '0')).join(' ')}</span></div>
      </div>`;
    }).join('');
    const cell = f => first.map(n => `<td class="mono text-center cv-rojo">${f(n)}</td>`).join('');
    const table = `<div class="cv-tw"><table class="cv-fill cv-fill--llena">
      <tr><th scope="row">LETRA</th>${cell(n => `<b>${n.ch}</b>`)}</tr>
      <tr><th scope="row">DECIMAL</th>${cell(n => n.code)}</tr>
      <tr><th scope="row">HEXADECIMAL</th>${cell(n => toBase(n.code, 16))}</tr>
      <tr><th scope="row">BINARIO</th>${cell(n => g4(toBase(n.code, 16).split('').map(ch => dv(ch).toString(2).padStart(4, '0')).join('')))}</tr>
      <tr><th scope="row">OCTAL</th>${cell(n => n.code.toString(8))}</tr></table></div>`;
    return { blocks, table };
  }
  function actSolutionHTML(a) {
    const W = a.W;
    const summary = a.nums.map((n, i) => { const c = actCalc(a, n); return `<tr><td>${i + 1}</td><td class="mono">${n.hex}</td><td class="mono">${g4(c.A.toString(2).padStart(W, '0'))}</td><td class="mono">${g4(c.R.toString(2).padStart(W, '0'))}</td><td class="mono">${c.q}</td><td class="mono">${c.qn}</td><td class="cv-rojo"><b>${n.ch}</b></td></tr>`; }).join('');
    const L = actLettersHTML(a);
    return `
      <div class="cv-fin mb-3"><i class="bi bi-unlock-fill me-1" aria-hidden="true"></i><strong>Palabra secreta:</strong> <span class="mono fs-5">${a.word}</span> <small>(las mayúsculas y minúsculas se distinguen por su código ASCII)</small></div>
      <div class="small fw-bold mb-1">Resumen de los pasos 1 a 5 para toda la serie (a − ${bin(a.s)}<sub>2</sub> y luego ÷ ${bin(a.d)}<sub>2</sub>):</div>
      <div class="cv-tw mb-3"><table class="cv-t"><thead><tr><th scope="col">#</th><th scope="col">Hex</th><th scope="col">Binario (paso 1)</th><th scope="col">Tras la resta (paso 2)</th><th scope="col">Cociente (paso 3)</th><th scope="col">Decimal (paso 4)</th><th scope="col">Letra (paso 5)</th></tr></thead><tbody>${summary}</tbody></table></div>
      <div class="fw-bold mb-1"><i class="bi bi-search me-1" aria-hidden="true"></i>Procedimiento detallado: elige el número</div>
      <div class="cv-pick" role="group" aria-label="Número de la serie">${a.nums.map((n, i) => `<button type="button" class="btn ${i === a.sel ? 'btn-dark' : 'btn-outline-secondary'}" data-act-pick="${a.id}|${i}" aria-pressed="${i === a.sel}">${n.hex}</button>`).join('')}</div>
      <div>${actDetailHTML(a, a.sel)}</div>
      <div class="fw-bold mt-3 mb-2"><i class="bi bi-4-square me-1" aria-hidden="true"></i>Pasos 6 a 9 con las primeras cuatro letras</div>
      <div class="cv-letras mb-3">${L.blocks}</div>
      <div class="fw-bold mb-1"><i class="bi bi-table me-1" aria-hidden="true"></i>Paso 10 · tabla llena</div>${L.table}`;
  }
  const lockedHTML = id => `<div class="cv-lock"><i class="bi bi-lock-fill big" aria-hidden="true"></i><div class="flex-grow-1"><strong>Solución bloqueada.</strong><div class="small text-muted">El paso a paso se muestra con la contraseña del sitio (la misma de la página principal).</div></div><button class="btn btn-outline-dark rounded-pill fw-bold" type="button" data-cv-unlock="${id}"><i class="bi bi-unlock-fill me-1" aria-hidden="true"></i>Desbloquear</button></div>`;
  function renderActSolution(a) {
    const box = $(`[data-act="${a.id}"]`); if (!box) return;
    box.innerHTML = abierto() ? actSolutionHTML(a) : lockedHTML(a.id);
  }
  const renderAllActSolutions = () => ACTS.forEach(renderActSolution);
  function actPick(id, i) { const a = ACTS.find(x => x.id === id); if (!a || !abierto()) return; a.sel = i; renderActSolution(a); const b = $(`[data-act-pick="${id}|${i}"]`); if (b) b.focus(); }
  function conAcceso(listo, fallo) {
    if (window.Acceso) return listo();
    if (!RUTA_ACCESO) return fallo();
    const s = document.createElement('script'); s.src = RUTA_ACCESO;
    s.onload = () => (window.Acceso ? listo() : fallo()); s.onerror = fallo; document.head.appendChild(s);
  }
  function pideClave(id) {
    renderAllActSolutions(); /* solo un candado a la vez (sus ids son fijos) */
    const box = $(`[data-act="${id}"]`); if (!box) return;
    conAcceso(() => {
      box.innerHTML = '<div class="cv-candado"></div>';
      Acceso.candado(renderAllActSolutions, { host: $('.cv-candado', box), ocultos: [], texto: 'Escribe la contraseña para ver la solución paso a paso.' });
      const i = $('#clave', box); if (i) i.focus();
    }, () => { box.innerHTML = '<p class="cv-err" role="alert">No se pudo cargar el candado. Escribe la contraseña en la página principal y vuelve a esta página.</p>'; });
  }
  function actCardHTML(a, open) {
    return `<article class="cv-act" id="cv-card-${a.id}">
        <button class="cv-act__t" type="button" data-bs-toggle="collapse" data-bs-target="#${a.id}-body" aria-expanded="${open}" aria-controls="${a.id}-body"><i class="bi bi-puzzle-fill text-primary fs-5" aria-hidden="true"></i><span>${a.title}</span><span class="badge text-bg-secondary ms-2">${a.badge}</span><i class="bi bi-chevron-down chev" aria-hidden="true"></i></button>
        <div class="collapse ${open ? 'show' : ''}" id="${a.id}-body"><div class="cv-act__b">
          <h5 class="cv-act-h"><i class="bi bi-flag-fill me-1 text-danger" aria-hidden="true"></i>Planteamiento del problema</h5>${actProblem(a)}
          <h5 class="cv-act-h"><i class="bi bi-list-check me-1 text-success" aria-hidden="true"></i>Solución paso a paso</h5><div data-act="${a.id}"></div>
        </div></div></article>`;
  }
  function renderActivities() {
    ACTS.length = 0; ACT_FIXED.forEach(makeAct);
    $('#cv-act-list').innerHTML = ACTS.map((a, i) => actCardHTML(a, i === 0)).join('');
    renderAllActSolutions();
  }
  function randomWord() {
    const w = ASCII_WORDS[Math.floor(Math.random() * ASCII_WORDS.length)].toLowerCase();
    if (Math.random() < 0.4) return w.charAt(0).toUpperCase() + w.slice(1);
    const up = new Set([0]); while (up.size < 3) up.add(Math.floor(Math.random() * w.length));
    return [...w].map((ch, i) => (up.has(i) ? ch.toUpperCase() : ch)).join('');
  }
  function addRandomActivity() {
    let word; const last = ACTS[ACTS.length - 1];
    do { word = randomWord(); } while (last && word === last.word);
    const a = makeAct({ title: `Actividad aleatoria #${++actRandomCount}`, badge: 'Aleatoria', word, s: 5 + Math.floor(Math.random() * 9), d: 4 + Math.floor(Math.random() * 4) });
    $('#cv-act-list').insertAdjacentHTML('beforeend', actCardHTML(a, true));
    renderActSolution(a);
    const c = $(`#cv-card-${a.id}`); c.scrollIntoView({ behavior: quietaMov() ? 'auto' : 'smooth', block: 'start' }); $('.cv-act__t', c).focus({ preventScroll: true });
  }

  /* ===================== INICIO ===================== */
  function inicio() {
    if (!$('#cv-eq')) return;
    pops(document.querySelector('.nb-cards'));
    renderEqTable(15);
    renderRoutes();
    resetSets(); renderExercises(); renderActivities();
    renderLive();
    renderSwitchPanel();
    updateScore();
    let f = 'oscuro'; try { if (localStorage.getItem('fb-fondo') === 'claro') f = 'claro'; } catch (e) { /* sin almacenamiento */ }
    fondo(f, false);

    document.addEventListener('click', e => {
      const t = e.target;
      const open = t.closest('[data-cv-modal]'); if (open) openModal(+open.dataset.cvModal);
      const chk = t.closest('[data-check]'); if (chk) checkAnswer(chk.dataset.check);
      const gen = t.closest('[data-gen]'); if (gen) addExercise(+gen.dataset.gen);
      const pk = t.closest('[data-act-pick]'); if (pk) { const p = pk.dataset.actPick.split('|'); actPick(p[0], +p[1]); }
      const un = t.closest('[data-cv-unlock]'); if (un) pideClave(un.dataset.cvUnlock);
      const st = t.closest('[data-st]'); if (st) stairGo(st.closest('.stair-box'), st.dataset.st);
      const cp = t.closest('[data-copy]');
      if (cp && navigator.clipboard) navigator.clipboard.writeText(cp.dataset.copy).then(() => { cp.innerHTML = '<i class="bi bi-clipboard-check-fill text-success" aria-hidden="true"></i>'; setTimeout(() => { cp.innerHTML = '<i class="bi bi-clipboard" aria-hidden="true"></i>'; }, 1200); }).catch(() => {});
      const bulb = t.closest('[data-sw]'); if (bulb) { const i = +bulb.dataset.sw; swState[i] = swState[i] ? 0 : 1; renderSwitchPanel(); const nb = $(`[data-sw="${i}"]`); if (nb) nb.focus(); }
      const fo = t.closest('#cv-sw [data-fondo]'); if (fo) fondo(fo.dataset.fondo, true);
      const ru = t.closest('[data-ruta]');
      if (ru) { const p = ru.dataset.ruta.split('-'), tx = ROUTE_TEXT[ru.dataset.ruta]; $('#cv-ruta-lee').innerHTML = `<b>${BASES[p[0]].name} → ${BASES[p[1]].name} (${tx[0]}):</b> ${tx[1]}`; }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.dataset && e.target.dataset.ex) checkAnswer(e.target.dataset.ex); });
    document.addEventListener('acceso:abierto', renderAllActSolutions);

    const eqBox = $('#cv-eq');
    const marca = tr => { const on = tr.classList.contains('sel'); $$('tr.sel', eqBox).forEach(r => r.classList.remove('sel')); if (!on) tr.classList.add('sel'); fija = on ? null : +tr.dataset.n; leeFila(fija); };
    eqBox.addEventListener('mouseover', e => { const tr = e.target.closest('tr[data-n]'); if (tr) leeFila(+tr.dataset.n); });
    eqBox.addEventListener('focusin', e => { const tr = e.target.closest('tr[data-n]'); if (tr) leeFila(+tr.dataset.n); });
    eqBox.addEventListener('mouseleave', () => leeFila(fija));
    eqBox.addEventListener('click', e => { const tr = e.target.closest('tr[data-n]'); if (tr) marca(tr); });
    eqBox.addEventListener('keydown', e => { const tr = e.target.closest('tr[data-n]'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); marca(tr); } });
    $('#cv-rango').addEventListener('click', e => {
      const b = e.target.closest('[data-max]'); if (!b) return;
      $$('#cv-rango button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      renderEqTable(+b.dataset.max);
    });

    $('#cv-live-in').addEventListener('input', renderLive);
    $('#cv-live-base').addEventListener('change', renderLive);
    $('#cv-live-azar').addEventListener('click', () => { const base = +$('#cv-live-base').value; $('#cv-live-in').value = toBase(Math.floor(Math.random() * 1000), base); renderLive(); });

    $('#cv-sw-alt').addEventListener('click', () => { paraContador(); setSwitchValue(170); }); /* 10101010 = 170 */
    $('#cv-sw-azar').addEventListener('click', () => { paraContador(); setSwitchValue(Math.floor(Math.random() * 256)); });
    $('#cv-sw-anim').addEventListener('click', function () {
      if (animTimer) { paraContador(); return; }
      this.classList.remove('btn-primary'); this.classList.add('btn-danger'); this.setAttribute('aria-pressed', 'true');
      this.innerHTML = '<i class="bi bi-stop-fill me-1" aria-hidden="true"></i><span>Pausar</span>';
      let count = swState.reduce((acc, bit, idx) => acc + bit * swW[idx], 0);
      animTimer = setInterval(() => { count = (count + 1) % 256; setSwitchValue(count); }, quietaMov() ? 900 : 350);
    });

    $('#cv-reset').addEventListener('click', resetAll);
    $('#cv-act-azar').addEventListener('click', addRandomActivity);
    window.__cv = { explain, actCalc, ACTS, SETS_BANK, toBase, fromBase, setSwitchValue, swState, renderEqTable, openModal, checkAnswer, SETS, solved, makeAct };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inicio); else inicio();
})();
