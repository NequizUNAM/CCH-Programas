/* Motor común de los anexos de repaso de Matemáticas (MAT1-AX01 a MAT4-AX01), 2026-12-22.
   Se carga después de js/labs/est/motor-est.js (grupos, Manual = modal de fórmulas y teoremas, formulario, fd/fi, stk, ans, kpi)
   y antes del archivo propio de cada anexo. Aporta:
   - código de color por elemento (AX.K) con tc() para fórmulas y hc() para texto;
   - reproductor de problemas paso a paso (AX.P, contenedor #p-<id>; la figura vis(k) resalta lo que interviene en el paso k);
   - laboratorios con deslizadores (AX.lab): los controles se pintan una vez y solo se repinta la salida;
   - plano cartesiano SVG (AX.plano) y utilidades numéricas. */
const AX = (() => {
  const K = { a: '#1c7ed6', b: '#e8590c', c: '#2f9e44', d: '#7048e8', e: '#c2255c', f: '#0c8599', r: '#e03131', g: '#94a3b8', k: '#0f172a' };
  const col = c => K[c] || c;
  const tc = (c, t) => colF(String(t), col(c)), hc = (c, t) => `<b style="color:${col(c)}">${t}</b>`;
  const sg = s => String(s).replace(/^-/, '−').replace(/([^e])-/g, '$1−');
  const g = (v, d = 4) => sg(String(+(+v).toFixed(d)));
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  /* y = ax + b en TeX sin «1x», «0x» ni «+ −»; ca/cb colorean a y b */
  const linT = (a, b, ca, cb, v = "x", y = "y") => { const C = (c, t) => c ? tc(c, t) : t; let s = a === 0 ? "" : (a === 1 ? "" : a === -1 ? "−" : C(ca, g(a))) + v;
    if (b !== 0 || !s) s += s ? (b < 0 ? " - " : " + ") + C(cb, g(Math.abs(b))) : C(cb, g(b)); return y + " = " + s; };
  /* polinomio en TeX: [[coef, "x^2", color], [coef, "x"], [coef, ""]]; omite ceros y coeficientes 1, y pone bien los signos */
  const polyT = terms => { let s = ""; terms.forEach(([c, v, cl]) => { if (Math.abs(c) < 1e-12) return; const a = Math.abs(c), t = a === 1 && v ? "" : g(a); s += (s ? (c < 0 ? " - " : " + ") : (c < 0 ? "-" : "")) + (cl && t ? tc(cl, t) : t) + v; }); return s || "0"; };
  const nota = t => `<div class="small text-muted mt-1">${t}</div>`;
  const tabla = (head, rows, sum, cls = '') => `<div class="table-responsive"><table class="ntb ft ax-t ${cls}"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}${sum ? `<tr class="ax-sum">${sum.map(c => `<td>${c}</td>`).join('')}</tr>` : ''}</table></div>`;

  /* ---------- problemas paso a paso ---------- */
  const P = {}, ST = {};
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

  /* ---------- laboratorios con deslizadores ----------
     AX.lab(id, { v: {valores}, ctl: [[clave, etiqueta, min, max, paso, color]], extra: () => html fijo, out: v => html })
     Contenedor: <div id="lab-<id>"></div>. Los botones con data-a="axSet" data-l data-k data-v fijan un valor. */
  const LAB = {};
  function lab(id, o) { LAB[id] = o; RENDERS.push(() => labInit(id)); }
  const fmtV = (o, k) => o.fmt && o.fmt[k] ? o.fmt[k](o.v[k]) : g(o.v[k]);
  function labInit(id) {
    const el = document.getElementById('lab-' + id); if (!el) return; const o = LAB[id];
    el.innerHTML = `<div class="ax-ctl">${(o.ctl || []).map(([k, t, mi, ma, st, c]) => `<label class="ax-rng" style="--c:${col(c || 'k')}"><span>${t} = <output id="o-${id}-${k}">${fmtV(o, k)}</output></span><input type="range" min="${mi}" max="${ma}" step="${st}" value="${o.v[k]}" data-in="axR" data-l="${id}" data-k="${k}" aria-label="${t.replace(/<[^>]+>/g, '')}"></label>`).join('')}</div>${o.extra ? o.extra() : ''}<div id="out-${id}"></div>`;
    labOut(id);
  }
  function labOut(id) { const o = LAB[id], el = document.getElementById('out-' + id); if (el) el.innerHTML = o.out(o.v); (o.ctl || []).forEach(([k]) => { const ou = document.getElementById(`o-${id}-${k}`); if (ou) ou.textContent = fmtV(o, k); }); }
  INP.axR = el => { const o = LAB[el.dataset.l]; o.v[el.dataset.k] = +el.value; labOut(el.dataset.l); };
  ACT.axSet = el => { const o = LAB[el.dataset.l]; const v = el.dataset.v; o.v[el.dataset.k] = isNaN(+v) ? v : +v;
    const inp = document.querySelector(`input[data-l="${el.dataset.l}"][data-k="${el.dataset.k}"]`); if (inp) inp.value = o.v[el.dataset.k];
    if (o.onSet) o.onSet(el); labOut(el.dataset.l);
    document.querySelectorAll(`[data-a="axSet"][data-l="${el.dataset.l}"][data-k="${el.dataset.k}"]`).forEach(b => b.classList.toggle('on', b === el)); };
  const chip = (id, k, v, t, on) => `<button type="button" class="ax-chipb${on ? ' on' : ''}" data-a="axSet" data-l="${id}" data-k="${k}" data-v="${v}">${t}</button>`;

  /* fija varios valores de un laboratorio a la vez (preajustes) y sincroniza los deslizadores */
  function setLab(id, vals) { const o = LAB[id]; Object.assign(o.v, vals); Object.keys(vals).forEach(k => { const i = document.querySelector(`input[data-l="${id}"][data-k="${k}"]`); if (i) i.value = o.v[k]; }); labOut(id); }
  /* sector circular en coordenadas de pantalla: centro (cx, cy), radio r, de a1 a a2 grados (sentido antihorario, a2 > a1) */
  function arco(cx, cy, r, a1, a2, fill, stroke, op = .28) { const R = Math.PI / 180, p = a => [cx + r * Math.cos(a * R), cy - r * Math.sin(a * R)], [x1, y1] = p(a1), [x2, y2] = p(a2); return `<path d="M${cx} ${cy} L${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${col(fill)}" fill-opacity="${op}" stroke="${col(stroke || fill)}" stroke-width="1.5"/>`; }

  /* ---------- plano cartesiano ---------- */
  let NCL = 0;
  function plano(o) {
    const W = o.W || 460, H = o.H || 320, l = o.l ?? 28, r = 10, t = 10, b = o.b ?? 24, x0 = o.x0, x1 = o.x1, y0 = o.y0, y1 = o.y1;
    const sx = x => l + (x - x0) / (x1 - x0) * (W - l - r), sy = y => H - b - (y - y0) / (y1 - y0) * (H - t - b);
    const stx = o.stx || 1, sty = o.sty || 1;
    let base = '';
    for (let x = Math.ceil(x0 / stx) * stx; x <= x1 + 1e-9; x += stx) base += `<line x1="${sx(x)}" x2="${sx(x)}" y1="${sy(y0)}" y2="${sy(y1)}" stroke="#eef2f7"/>` + (Math.abs(x) > 1e-9 ? `<text x="${sx(x)}" y="${Math.min(H - 4, Math.max(t + 10, sy(0) + 13))}" text-anchor="middle" font-size="10" fill="#64748b">${o.fx ? o.fx(x) : g(x)}</text>` : '');
    for (let y = Math.ceil(y0 / sty) * sty; y <= y1 + 1e-9; y += sty) base += `<line x1="${sx(x0)}" x2="${sx(x1)}" y1="${sy(y)}" y2="${sy(y)}" stroke="#eef2f7"/>` + (Math.abs(y) > 1e-9 ? `<text x="${Math.max(l - 4, Math.min(W - r - 2, sx(0) - 4))}" y="${sy(y) + 4}" text-anchor="end" font-size="10" fill="#64748b">${o.fy ? o.fy(y) : g(y)}</text>` : '');
    if (y0 <= 0 && y1 >= 0) base += `<line x1="${sx(x0)}" x2="${sx(x1)}" y1="${sy(0)}" y2="${sy(0)}" stroke="#334155" stroke-width="1.4"/>`;
    if (x0 <= 0 && x1 >= 0) base += `<line x1="${sx(0)}" x2="${sx(0)}" y1="${sy(y0)}" y2="${sy(y1)}" stroke="#334155" stroke-width="1.4"/>`;
    const curva = (f, c, w = 2.5, a = x0, z = x1, cls = '') => { let d = '', on = false; for (let i = 0; i <= 300; i++) { const x = a + (z - a) * i / 300, y = f(x); if (!isFinite(y) || y < y0 - (y1 - y0) || y > y1 + (y1 - y0)) { on = false; continue; } d += (on ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(Math.max(y0 - 1, Math.min(y1 + 1, y))).toFixed(1); on = true; } return `<path class="${cls}" d="${d}" fill="none" stroke="${col(c)}" stroke-width="${w}" stroke-linejoin="round"/>`; };
    const punto = (x, y, c, t, dx = 6, dy = -6, a = 'start') => `<circle cx="${sx(x)}" cy="${sy(y)}" r="5" fill="${col(c)}" stroke="#fff" stroke-width="1.5"/>` + (t ? `<text x="${sx(x) + dx}" y="${sy(y) + dy}" text-anchor="${a}" font-size="11" font-weight="800" fill="${col(c)}">${t}</text>` : '');
    const seg = (xa, ya, xb, yb, c, w = 2, da = '') => `<line x1="${sx(xa)}" y1="${sy(ya)}" x2="${sx(xb)}" y2="${sy(yb)}" stroke="${col(c)}" stroke-width="${w}"${da ? ` stroke-dasharray="${da}"` : ''}/>`;
    const txt = (x, y, t, c, a = 'start', fs = 11) => `<text x="${sx(x)}" y="${sy(y)}" text-anchor="${a}" font-size="${fs}" font-weight="800" fill="${col(c)}">${t}</text>`;
    const svg = (s, aria) => { const id = "clp" + (++NCL); return `<svg class="ax-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${aria || 'Plano cartesiano'}"><defs><clipPath id="${id}"><rect x="${l}" y="${t}" width="${W - l - r}" height="${H - t - b}"/></clipPath></defs>${base}<g clip-path="url(#${id})">${s}</g></svg>`; };
    return { sx, sy, curva, punto, seg, txt, svg, W, H };
  }
  return { K, col, tc, hc, g, sg, gcd, linT, polyT, nota, tabla, P, probR, lab, LAB, labOut, setLab, arco, chip, plano };
})();
