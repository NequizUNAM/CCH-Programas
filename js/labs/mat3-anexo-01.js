/* MAT3-AX01 · Todo Matemáticas III (repaso interactivo). Usa js/labs/est/motor-est.js y js/labs/mat/anexo-mat.js.
   Cifras de los ejemplos verificadas con PHP el 2026-12-22 (verificación 116). */
(() => {
  const { K, col, tc, hc, g, polyT, nota, tabla, P, lab, chip, plano, setLab, arco } = AX;
  MOTOR.clave = 'mat3-ax01';
  MOTOR.grupos = [['c', 'Mapa', '#e8590c', 'bi-signpost-split-fill'], ['u1', 'Unidad 1', '#1c7ed6', 'bi-1-circle-fill'], ['u2', 'Unidad 2', '#2f9e44', 'bi-2-circle-fill'], ['u3', 'Unidad 3', '#7048e8', 'bi-3-circle-fill'], ['u4', 'Unidad 4', '#c2255c', 'bi-4-circle-fill'], ['u5', 'Unidad 5', '#0c8599', 'bi-5-circle-fill'], ['t', 'Resumen', '#0f172a', 'bi-journal-richtext'], ['all', 'Todo', '#334155', 'bi-grid-fill']];
  MOTOR.formCats = [['u1', 'Unidad 1', '#1c7ed6'], ['u2', 'Unidad 2', '#2f9e44'], ['u3', 'Unidad 3', '#7048e8'], ['u4', 'Unidad 4', '#c2255c'], ['u5', 'Unidad 5', '#0c8599']];
  const R = Math.PI / 180;
  /* plano con la misma escala en ambos ejes (para circunferencias y elipses) */
  const pl = (o = {}) => plano(Object.assign({ x0: -8, x1: 8, y0: -7.3175, y1: 7.3175, H: 420 }, o));
  const sq = (h, v) => (h === 0 ? v + '^2' : `(${v} ${h < 0 ? '+' : '-'} ${g(Math.abs(h))})^2`);

  /* ===================== U1 · Razones trigonométricas (laboratorio) ===================== */
  const EXA = { 30: ['\\frac{1}{2}', '\\frac{\\sqrt{3}}{2}', '\\frac{\\sqrt{3}}{3}'], 45: ['\\frac{\\sqrt{2}}{2}', '\\frac{\\sqrt{2}}{2}', '1'], 60: ['\\frac{\\sqrt{3}}{2}', '\\frac{1}{2}', '\\sqrt{3}'] };
  lab('tr', { v: { t: 35, c: 10, ref: 'A', not: 'g' }, ctl: [['t', 'α (ángulo en A)', 5, 85, 1, 'd'], ['c', 'hipotenusa c', 2, 20, 1, 'c']], fmt: { t: v => v + '°' },
    extra: () => `<div class="d-flex flex-wrap gap-2 align-items-center my-2"><span class="small fw-bold">Ángulo de referencia:</span>${chip('tr', 'ref', 'A', 'el de A', true)}${chip('tr', 'ref', 'B', 'el de B')}<span class="small fw-bold ms-2">Notación:</span>${chip('tr', 'not', 'g', 'α, β, γ', true)}${chip('tr', 'not', 'v', 'A, B, C')}<span class="small fw-bold ms-2">Especiales:</span>${[30, 45, 60].map(x => `<button type="button" class="ax-chipb" data-a="trP" data-v="${x}">${x}°</button>`).join('')}</div>`,
    out: v => {
      const t = v.t, c = v.c, a = c * Math.sin(t * R), b = c * Math.cos(t * R), s = Math.min(380 / b, 230 / a), A = [40, 270], C = [40 + b * s, 270], B = [40 + b * s, 270 - a * s];
      const refA = v.ref === 'A', th = refA ? t : 90 - t, op = refA ? 'a' : 'b', ad = refA ? 'b' : 'a', LO = { a, b }, nm = v.not === 'g' ? (refA ? 'α' : 'β') : (refA ? '∠A' : '∠B');
      const sd = (p, q, cl, w) => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${col(cl)}" stroke-width="${w}" stroke-linecap="round"/>`;
      /* colores: cateto opuesto azul, adyacente naranja, hipotenusa verde */
      let sv = sd(A, C, refA ? 'b' : 'a', 5) + sd(C, B, refA ? 'a' : 'b', 5) + sd(A, B, 'c', 5);
      sv += refA ? arco(A[0], A[1], 40, 0, t, 'd', 'd', .4) : arco(B[0], B[1], 40, 180 + t, 270, 'd', 'd', .4);
      sv += `<path d="M${C[0] - 16} ${C[1]} v-16 h16" fill="none" stroke="#0f172a" stroke-width="2"/>`;
      const lt = v.not === 'g' ? ['α', 'β', 'γ'] : ['∠A', '∠B', '∠C'];
      sv += `<text x="${A[0] + 48}" y="${A[1] - 8}" font-size="14" font-weight="800" fill="${refA ? K.d : '#64748b'}">${lt[0]} = ${t}°</text><text x="${B[0] - 8}" y="${B[1] + 52}" text-anchor="end" font-size="14" font-weight="800" fill="${refA ? '#64748b' : K.d}">${lt[1]} = ${90 - t}°</text><text x="${C[0] - 22}" y="${C[1] - 22}" text-anchor="end" font-size="12" font-weight="800" fill="#0f172a">${lt[2]} = 90°</text>`;
      if (v.not === 'v') sv += `<text x="${A[0] - 14}" y="${A[1] + 6}" font-size="17" font-weight="900" text-anchor="end">A</text><text x="${C[0] + 8}" y="${C[1] + 16}" font-size="17" font-weight="900">C</text><text x="${B[0] + 8}" y="${B[1] + 4}" font-size="17" font-weight="900">B</text>`;
      sv += `<text x="${(A[0] + C[0]) / 2}" y="${A[1] + 20}" text-anchor="middle" font-size="14" font-weight="800" fill="${col(refA ? 'b' : 'a')}">b = ${g(b, 3)} (${refA ? 'adyacente' : 'opuesto'})</text><text x="${C[0] + 8}" y="${(C[1] + B[1]) / 2}" font-size="14" font-weight="800" fill="${col(refA ? 'a' : 'b')}" transform="rotate(90 ${C[0] + 8} ${(C[1] + B[1]) / 2})" text-anchor="middle">a = ${g(a, 3)} (${refA ? 'opuesto' : 'adyacente'})</text><text x="${(A[0] + B[0]) / 2 - 12}" y="${(A[1] + B[1]) / 2 - 10}" text-anchor="end" font-size="14" font-weight="800" fill="${K.c}">c = ${c} (hipotenusa)</text>`;
      const sn = LO[op] / c, cs = LO[ad] / c, tn = LO[op] / LO[ad], ex = EXA[th];
      const fr = (n, nu, cn, de, cd, val, e) => fd(`\\text{${n}}\\,${nm} = \\frac{${tc(cn, nu)}}{${tc(cd, de)}} = ${tc('r', g(val))}${e ? ' = ' + tc('r', e) : ''}`);
      const filas = fr('sen', op, 'a', 'c', 'c', sn, ex && ex[0]) + fr('cos', ad, 'b', 'c', 'c', cs, ex && ex[1]) + fr('tan', op, 'a', ad, 'b', tn, ex && ex[2]) + nota(`Respecto a ${nm}: opuesto = ${op}, adyacente = ${ad}, hipotenusa = c.`);
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis"><svg class="ax-svg" viewBox="0 0 470 300" role="img" aria-label="Triángulo rectángulo con ángulo de ${t} grados en A">${sv}</svg></div></div><div class="col-lg-5">${filas}<div class="tip-box mt-2" style="--c:${K.d}"><b>Identidades.</b>${fd(`\\text{sen}^2${nm} + \\text{cos}^2${nm} = ${g(sn * sn, 4)} + ${g(cs * cs, 4)} = 1`)}<div class="small">Los cocientes no dependen del tamaño: cambia la hipotenusa y las razones siguen iguales (triángulos semejantes). Al cambiar el ángulo de referencia, el cateto <b>opuesto</b> y el <b>adyacente</b> se intercambian; la hipotenusa no cambia.</div></div></div></div>`;
    } });
  ACT.trP = el => setLab('tr', { t: +el.dataset.v });

  P.alt = { tit: 'Ángulo de elevación', enun: 'Desde un punto a 20 m de la base de un edificio, se observa su azotea con un ángulo de elevación de 35°. ¿Cuál es la altura del edificio?',
    vis: k => { const hgt = 14.004 * 11; return `<svg class="ax-svg" viewBox="0 0 330 230" role="img" aria-label="Observador a 20 metros de un edificio con ángulo de elevación de 35 grados"><rect x="250" y="${210 - hgt}" width="50" height="${hgt}" fill="#cbd5e1" stroke="#64748b"/><line x1="10" y1="210" x2="320" y2="210" stroke="#334155" stroke-width="2"/><line x1="30" y1="210" x2="250" y2="210" stroke="${K.b}" stroke-width="5"/><line x1="250" y1="210" x2="250" y2="${210 - hgt}" stroke="${K.a}" stroke-width="5"/><line x1="30" y1="210" x2="250" y2="${210 - hgt}" stroke="${K.c}" stroke-width="3" stroke-dasharray="6 4"/>${arco(30, 210, 46, 0, 35, 'd', 'd', .4)}<text x="82" y="200" font-size="13" font-weight="800" fill="${K.d}">35°</text><text x="140" y="226" text-anchor="middle" font-size="13" font-weight="800" fill="${K.b}">20 m (adyacente)</text><text x="242" y="${210 - hgt / 2}" text-anchor="end" font-size="13" font-weight="800" fill="${k >= 4 ? K.r : K.a}">h = ${k >= 4 ? '14.0042 m' : '?'}</text></svg>`; },
    pasos: [
      ['d', 'Identificar', `Respecto al ángulo de 35°, la distancia es el ${hc('b', 'cateto adyacente (20 m)')} y la altura es el ${hc('a', 'cateto opuesto (h)')}.`],
      ['f', 'Razón que relaciona opuesto y adyacente', fd(`\\text{tan}\\,35° = \\frac{${tc('a', 'h')}}{${tc('b', '20')}}`)],
      ['c', 'Despejar', fd(`h = ${tc('b', '20')} \\cdot \\text{tan}\\,35° = 20(0.700208)`)],
      ['c', 'Calcular', fd(`h = ${tc('r', '14.0042')}`) + nota('La calculadora debe estar en grados (DEG).')],
      ['r', 'Respuesta', ans('El edificio mide aproximadamente 14.00 m.')]
    ] };

  P.obl = { tit: 'Triángulo oblicuángulo: leyes de cosenos y senos', enun: 'En un triángulo, a = 8, b = 11 y el ángulo comprendido C = 40°. Calcula el lado c y los ángulos A y B.',
    vis: k => { const sc = 22, Bp = [110, 200], Cp = [110 + 8 * sc, 200];
      const A2 = [Cp[0] + 11 * sc * Math.cos(140 * R), 200 - 11 * sc * Math.sin(140 * R)];
      return `<svg class="ax-svg" viewBox="0 0 320 230" role="img" aria-label="Triángulo con a = 8, b = 11 y C = 40 grados"><line x1="${Bp[0]}" y1="${Bp[1]}" x2="${Cp[0]}" y2="${Cp[1]}" stroke="${K.a}" stroke-width="5"/><line x1="${Cp[0]}" y1="${Cp[1]}" x2="${A2[0]}" y2="${A2[1]}" stroke="${K.b}" stroke-width="5"/><line x1="${A2[0]}" y1="${A2[1]}" x2="${Bp[0]}" y2="${Bp[1]}" stroke="${k >= 3 ? K.r : K.c}" stroke-width="5"/>${arco(Cp[0], Cp[1], 30, 140, 180, 'd', 'd', .4)}<text x="${Cp[0] - 40}" y="${Cp[1] - 8}" text-anchor="end" font-size="13" font-weight="800" fill="${K.d}">C = 40°</text><text x="${(Bp[0] + Cp[0]) / 2}" y="${Bp[1] + 20}" text-anchor="middle" font-size="13" font-weight="800" fill="${K.a}">a = 8</text><text x="${(Cp[0] + A2[0]) / 2 + 22}" y="${(Cp[1] + A2[1]) / 2 + 4}" font-size="13" font-weight="800" fill="${K.b}">b = 11</text><text x="${(Bp[0] + A2[0]) / 2 - 10}" y="${(Bp[1] + A2[1]) / 2}" text-anchor="end" font-size="13" font-weight="800" fill="${k >= 3 ? K.r : K.c}">c${k >= 3 ? ' = 7.0835' : ''}</text><text x="${Bp[0] - 6}" y="${Bp[1] + 16}" font-size="15" font-weight="900" text-anchor="end">B</text><text x="${Cp[0] + 6}" y="${Cp[1] + 16}" font-size="15" font-weight="900">C</text><text x="${A2[0]}" y="${A2[1] - 8}" font-size="15" font-weight="900" text-anchor="middle">A</text></svg>`; },
    pasos: [
      ['d', '¿Qué ley se usa?', 'Se conocen dos lados y el ángulo <b>comprendido</b> entre ellos (LAL): la ley de senos no basta; se empieza con la <b>ley de cosenos</b>.'],
      ['f', 'Ley de cosenos', fd(`${tc('c', 'c')}^2 = ${tc('a', 'a')}^2 + ${tc('b', 'b')}^2 - 2${tc('a', 'a')}${tc('b', 'b')}\\,\\text{cos}\\,${tc('d', 'C')}`)],
      ['c', 'Sustituir', fd(`c^2 = ${tc('a', '8')}^2 + ${tc('b', '11')}^2 - 2(${tc('a', '8')})(${tc('b', '11')})\\,\\text{cos}\\,${tc('d', '40°')} = 185 - 134.8238 = 50.1762`) + fd(`c = \\sqrt{50.1762} = ${tc('r', '7.0835')}`)],
      ['f', 'Ley de senos para el ángulo menor', fd('\\frac{\\text{sen}\\,A}{a} = \\frac{\\text{sen}\\,C}{c}') + nota('Se calcula primero el ángulo opuesto al lado menor de los que faltan (A, opuesto a 8), que seguro es agudo; así se evita la ambigüedad del seno.')],
      ['c', 'Ángulo A', fd(`\\text{sen}\\,A = \\frac{8\\,\\text{sen}\\,40°}{7.0835} = 0.725973 \\Rightarrow A = ${tc('r', '46.5482°')}`)],
      ['c', 'Ángulo B', fd(`B = 180° - 40° - 46.5482° = ${tc('r', '93.4518°')}`) + nota('B es obtuso: está frente al lado mayor, b = 11.')],
      ['v', 'Comprobación con la ley de senos', fd('\\frac{11}{\\text{sen}\\,93.4518°} = 11.0200 \\qquad \\frac{7.0835}{\\text{sen}\\,40°} = 11.0200 \\; \\checkmark')],
      ['r', 'Respuesta', ans('c ≈ 7.0835 · A ≈ 46.55° · B ≈ 93.45°')]
    ] };

  /* ===================== U2 · Segmentos en el plano (laboratorio) ===================== */
  lab('sg', { v: { x1: -2, y1: 1, x2: 4, y2: 6, r: 2 }, ctl: [['x1', 'x₁', -6, 6, 1, 'a'], ['y1', 'y₁', -6, 6, 1, 'a'], ['x2', 'x₂', -6, 6, 1, 'b'], ['y2', 'y₂', -6, 6, 1, 'b'], ['r', 'razón r = AP/PB', .25, 4, .25, 'd']],
    out: v => {
      const { x1, y1, x2, y2, r } = v, dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), mx = (x1 + x2) / 2, my = (y1 + y2) / 2, px = (x1 + r * x2) / (1 + r), py = (y1 + r * y2) / (1 + r);
      const p = pl(); let s = p.seg(x1, y1, x2, y1, 'b', 2, '5 4') + p.seg(x2, y1, x2, y2, 'a', 2, '5 4') + p.seg(x1, y1, x2, y2, 'c', 4) + p.punto(x1, y1, 'a', `A(${g(x1)}, ${g(y1)})`, -6, 16, 'end') + p.punto(x2, y2, 'b', `B(${g(x2)}, ${g(y2)})`, 6, -6) + p.punto(mx, my, 'k', 'M', 6, 14) + p.punto(px, py, 'd', 'P', -8, -6, 'end');
      if (d === 0) return '<div class="tip-box" style="--c:#e03131">A y B coinciden: no hay segmento.</div>';
      const inc = dx === 0 ? 90 : (Math.atan(dy / dx) / R + 180) % 180, m = dx === 0 ? null : dy / dx;
      if (dx !== 0 && dy !== 0) s += arco(p.sx(x1), p.sy(y1), 24, 0, inc, 'g', 'k', .2) + `<text x="${p.sx(x1) + 30 * Math.cos(inc / 2 * R)}" y="${p.sy(y1) - 30 * Math.sin(inc / 2 * R) + 4}" font-size="11" font-weight="800" fill="#0f172a">θ</text>`;
      const lst = [['Distancia', fd(`d = \\sqrt{(${tc('b', 'x_2')} - ${tc('a', 'x_1')})^2 + (${tc('b', 'y_2')} - ${tc('a', 'y_1')})^2} = \\sqrt{${g(dx)}^2 + ${g(dy)}^2} = ${tc('r', g(d))}`)], ['Punto medio', fd(`M = \\left(\\frac{${tc('a', g(x1))} + ${tc('b', g(x2))}}{2}, \\frac{${tc('a', g(y1))} + ${tc('b', g(y2))}}{2}\\right) = ${tc('r', `(${g(mx)}, ${g(my)})`)}`)], ['Pendiente e inclinación', m === null ? '<div class="text-center">Segmento vertical: la pendiente no está definida; θ = 90°.</div>' : fd(`m = \\frac{${g(dy)}}{${g(dx)}} = ${tc('r', g(m))} \\qquad \\theta = ${tc('r', g(inc, 2) + '°')}`)], ['Punto que divide en la razón r', fd(`P = \\left(\\frac{x_1 + r x_2}{1 + r}, \\frac{y_1 + r y_2}{1 + r}\\right) = ${tc('d', `(${g(px)}, ${g(py)})`)}`)]];
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(s, 'Segmento de A a B')}</div></div><div class="col-lg-6">${lst.map(([t, h]) => `<div class="small fw-bold mt-1">${t}</div>${h}`).join('')}<div class="small text-muted">Los catetos punteados (Δx en naranja y Δy en azul) muestran que la distancia es el teorema de Pitágoras. Con m &lt; 0 el ángulo de inclinación es mayor que 90°.</div></div></div>`;
    } });

  /* ===================== U3 · La recta (laboratorio) ===================== */
  const ggcd = (...a) => a.reduce((u, w) => AX.gcd(u, w));
  lab('re', { v: { m: 2, b: 0, x0: 5, y0: 0 }, ctl: [['m', 'pendiente m', -3, 3, .5, 'a'], ['b', 'ordenada b', -5, 5, 1, 'b'], ['x0', 'x₀ del punto P', -6, 6, 1, 'd'], ['y0', 'y₀ del punto P', -6, 6, 1, 'd']],
    out: v => {
      const { m, b, x0, y0 } = v; let A = 2 * m, B = -2, C = 2 * b; const gg = ggcd(A, B, C); A /= gg; B /= gg; C /= gg; if (A < 0 || (A === 0 && B < 0)) { A = -A; B = -B; C = -C; }
      const num = A * x0 + B * y0 + C, den = A * A + B * B, d = Math.abs(num) / Math.sqrt(den), t = num / den, fx = x0 - A * t, fy = y0 - B * t;
      const p = pl(); let s = p.curva(x => m * x + b, 'a', 3) + p.punto(0, b, 'b', '', 0, 0) + (d > 1e-9 ? p.seg(x0, y0, fx, fy, 'r', 3, '6 4') + p.punto(fx, fy, 'r', 'pie', 6, 14) : '') + p.punto(x0, y0, 'd', `P(${x0}, ${y0})`, 6, -6) + (m !== 0 ? p.curva(x => -1 / m * (x - x0) + y0, 'g', 1.5) : p.seg(x0, -8, x0, 8, 'g', 1.5)) + p.curva(x => m * (x - x0) + y0, 'c', 1.5);
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(s, 'Recta, punto P y su distancia')}</div><div class="ax-ley"><span style="--c:${K.a}">recta</span><span style="--c:${K.c}">paralela por P</span><span style="--c:${K.g}">perpendicular por P</span><span style="--c:${K.r}">distancia</span></div></div><div class="col-lg-6"><div class="small fw-bold">Forma pendiente-ordenada y forma general</div>${fd(`y = ${polyT([[m, 'x', 'a'], [b, '', 'b']])}`)}${fd(`${polyT([[A, 'x'], [B, 'y'], [C, '']])} = 0`)}<div class="small fw-bold">Paralela y perpendicular por P</div>${fd(`m_{∥} = ${g(m)} \\qquad ${m !== 0 ? `m_{⊥} = -\\frac{1}{m} = ${g(-1 / m, 4)}` : 'm_{⊥} \\text{ no definida (vertical)}'}`)}<div class="small fw-bold">Distancia de P a la recta</div>${fd(`d = \\frac{|${g(A)}(${tc('d', g(x0))}) + (${g(B)})(${tc('d', g(y0))}) + (${g(C)})|}{\\sqrt{${g(A)}^2 + (${g(B)})^2}} = \\frac{${g(Math.abs(num))}}{\\sqrt{${g(den)}}} = ${tc('r', g(d))}`)}<div class="small text-muted">Paralelas: m₁ = m₂. Perpendiculares: m₁ · m₂ = −1.</div></div></div>`;
    } });
  P.rec = { tit: 'Recta por dos puntos, distancia y ángulo', enun: 'a) Encuentra la ecuación de la recta que pasa por A(1, 2) y B(4, 8). b) Calcula la distancia del punto P(5, 0) a esa recta. c) Calcula el ángulo que forma con la recta y = −x + 3.',
    vis: k => { const p = pl(); let s = p.curva(x => 2 * x, 'a', 3) + p.punto(1, 2, 'a', 'A(1, 2)', 8, 14);
      if (k >= 3) s += p.seg(5, 0, 1, 2, 'r', 3, '6 4') + p.punto(5, 0, 'd', 'P(5, 0)', 6, 16);
      if (k >= 5) s += p.curva(x => -x + 3, 'b', 3);
      return p.svg(s, 'Recta y = 2x, punto P y recta y = −x + 3'); },
    pasos: [
      ['c', 'a) Pendiente', fd(`m = \\frac{${tc('b', '8')} - ${tc('a', '2')}}{${tc('b', '4')} - ${tc('a', '1')}} = \\frac{6}{3} = ${tc('r', '2')}`)],
      ['f', 'a) Punto-pendiente', fd(`y - ${tc('a', '2')} = 2(x - ${tc('a', '1')}) \\Rightarrow ${tc('r', 'y = 2x')} \\qquad ${tc('r', '2x - y = 0')}`) + nota('B(4, 8) queda fuera de la gráfica, pero cumple 8 = 2(4).')],
      ['c', 'b) Distancia de P(5, 0)', fd(`d = \\frac{|2(5) - 0 + 0|}{\\sqrt{2^2 + (-1)^2}} = \\frac{10}{\\sqrt{5}} = ${tc('r', '4.4721')}`)],
      ['v', 'b) Comprobación', 'El pie de la perpendicular desde P es justamente A(1, 2):' + fd('\\sqrt{(5 - 1)^2 + (0 - 2)^2} = \\sqrt{20} = 4.4721 \\; \\checkmark')],
      ['f', 'c) Ángulo entre dos rectas', fd(`\\text{tan}\\,\\theta = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right| = \\left| \\frac{-1 - 2}{1 + 2(-1)} \\right| = 3`)],
      ['c', 'c) Ángulo', fd(`\\theta = \\text{tan}^{-1}(3) = ${tc('r', '71.5651°')}`) + nota('Es el ángulo agudo; el otro ángulo que forman mide 180° − 71.5651° = 108.4349°.')],
      ['r', 'Respuesta', ans('a) y = 2x (2x − y = 0) · b) d = 10/√5 ≈ 4.4721 · c) θ ≈ 71.57°')]
    ] };

  /* ===================== U4 · La parábola (laboratorio) ===================== */
  lab('pb', { v: { h: 2, k: -1, p: 2, t: 3, o: 'v' }, ctl: [['h', 'h', -4, 4, 1, 'a'], ['k', 'k', -4, 4, 1, 'b'], ['p', 'p', -3, 3, .5, 'e'], ['t', 'punto P (recorre)', -6, 6, .5, 'd']],
    extra: () => `<div class="d-flex flex-wrap gap-2 my-2"><span class="small fw-bold">Eje:</span>${chip('pb', 'o', 'v', 'vertical', true)}${chip('pb', 'o', 'h', 'horizontal')}</div>`,
    out: v => {
      const { h, k, p: pp, t } = v; if (pp === 0) return `<div class="tip-box" style="--c:${K.r}">Con p = 0 no hay parábola: el foco estaría en la directriz.</div>`;
      const vert = v.o === 'v', q = pl(); let s = '';
      const F = vert ? [h, k + pp] : [h + pp, k], Pt = vert ? [h + t, k + t * t / (4 * pp)] : [h + t * t / (4 * pp), k + t], dF = Math.hypot(Pt[0] - F[0], Pt[1] - F[1]), dD = vert ? Math.abs(Pt[1] - (k - pp)) : Math.abs(Pt[0] - (h - pp)), Dp = vert ? [Pt[0], k - pp] : [h - pp, Pt[1]];
      s += vert ? q.seg(-8, k - pp, 8, k - pp, 'e', 2.5, '8 5') + q.seg(h, -8, h, 8, 'g', 1.5, '4 4') + q.curva(x => k + (x - h) ** 2 / (4 * pp), 'k', 3) + q.seg(h - 2 * pp, k + pp, h + 2 * pp, k + pp, 'c', 3)
        : q.seg(h - pp, -8, h - pp, 8, 'e', 2.5, '8 5') + q.seg(-8, k, 8, k, 'g', 1.5, '4 4') + q.seg(h + pp, k - 2 * pp, h + pp, k + 2 * pp, 'c', 3);
      if (!vert) { let d = ''; for (let i = 0; i <= 200; i++) { const yy = -8 + 16 * i / 200, xx = h + (yy - k) ** 2 / (4 * pp); d += (i ? 'L' : 'M') + q.sx(xx).toFixed(1) + ' ' + q.sy(yy).toFixed(1); } s += `<path d="${d}" fill="none" stroke="${K.k}" stroke-width="3"/>`; }
      s += q.seg(Pt[0], Pt[1], F[0], F[1], 'd', 2.5) + q.seg(Pt[0], Pt[1], Dp[0], Dp[1], 'd', 2.5, '3 3') + q.punto(h, k, 'b', `V(${g(h)}, ${g(k)})`, 6, vert && pp > 0 ? 16 : -6) + q.punto(F[0], F[1], 'r', 'F', 6, -6) + q.punto(Pt[0], Pt[1], 'd', 'P', 6, -6);
      const ord = vert ? `${sq(h, 'x')} = ${tc('e', g(4 * pp))}${k === 0 ? 'y' : `(y ${k < 0 ? '+' : '-'} ${g(Math.abs(k))})`}` : `${sq(k, 'y')} = ${tc('e', g(4 * pp))}${h === 0 ? 'x' : `(x ${h < 0 ? '+' : '-'} ${g(Math.abs(h))})`}`;
      const gen = vert ? polyT([[1, 'x^2'], [-2 * h, 'x'], [-4 * pp, 'y'], [h * h + 4 * pp * k, '']]) : polyT([[1, 'y^2'], [-4 * pp, 'x'], [-2 * k, 'y'], [k * k + 4 * pp * h, '']]);
      const fil = [['Vértice', hc('b', `(${g(h)}, ${g(k)})`)], ['Foco', hc('r', `(${g(F[0])}, ${g(F[1])})`)], ['Directriz', hc('e', vert ? `y = ${g(k - pp)}` : `x = ${g(h - pp)}`)], ['Eje de simetría', vert ? `x = ${g(h)}` : `y = ${g(k)}`], ['Lado recto', hc('c', `|4p| = ${g(Math.abs(4 * pp))}`)], ['Abre hacia', vert ? (pp > 0 ? 'arriba' : 'abajo') : (pp > 0 ? 'la derecha' : 'la izquierda')]];
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${q.svg(s, 'Parábola con foco, directriz y lado recto')}</div></div><div class="col-lg-6"><div class="small fw-bold">Ecuación ordinaria y general</div>${fd(ord)}${fd(gen + ' = 0')}${tabla(['Elemento', 'Valor'], fil)}<div class="tip-box mt-2" style="--c:${K.d}"><b>Lugar geométrico:</b> todo punto P de la parábola está a la misma distancia del foco y de la directriz.${fd(`\\overline{PF} = ${tc('d', g(dF, 4))} \\qquad d(P, \\text{directriz}) = ${tc('d', g(dD, 4))}`)}</div></div></div>`;
    } });
  P.pgo = { tit: 'De la ecuación general a la ordinaria', enun: 'Encuentra el vértice, el foco, la directriz y el lado recto de la parábola x² − 4x − 8y − 4 = 0.',
    vis: k => { const q = pl(); let s = q.curva(x => (x - 2) ** 2 / 8 - 1, 'k', 3); if (k >= 3) s += q.punto(2, -1, 'b', 'V(2, −1)', 8, 16); if (k >= 4) s += q.punto(2, 1, 'r', 'F(2, 1)', 8, -6) + q.seg(-8, -3, 8, -3, 'e', 2.5, '8 5') + q.txt(-7.6, -2.6, 'y = −3', 'e') + q.seg(-2, 1, 6, 1, 'c', 3); return q.svg(s, 'Parábola (x − 2)² = 8(y + 1)'); },
    pasos: [
      ['c', 'Agrupar', 'Los términos con x de un lado y lo demás del otro:' + fd('x^2 - 4x = 8y + 4')],
      ['c', 'Completar el cuadrado', 'Se suma (4/2)² = 4 en ambos lados:' + fd('x^2 - 4x + 4 = 8y + 8 \\Rightarrow (x - 2)^2 = 8(y + 1)')],
      ['d', 'Comparar con la forma ordinaria', fd(`(x - ${tc('a', 'h')})^2 = 4${tc('e', 'p')}(y - ${tc('b', 'k')}) \\Rightarrow ${tc('a', 'h = 2')}, \\; ${tc('b', 'k = -1')}, \\; 4p = 8 \\Rightarrow ${tc('e', 'p = 2')}`)],
      ['c', 'Elementos', fd(`V(2, -1) \\qquad F(h, k + p) = ${tc('r', '(2, 1)')} \\qquad \\text{directriz: } y = k - p = ${tc('r', '-3')} \\qquad LR = |4p| = ${tc('r', '8')}`)],
      ['v', 'Comprobación', 'El punto (6, 1) está en la curva:' + fd('6^2 - 4(6) - 8(1) - 4 = 36 - 24 - 8 - 4 = 0 \\; \\checkmark') + 'Y está a 4 del foco (2, 1) y a 4 de la directriz y = −3.'],
      ['r', 'Respuesta', ans('(x − 2)² = 8(y + 1): V(2, −1), F(2, 1), directriz y = −3, lado recto 8; abre hacia arriba.')]
    ] };
  P.rp = { tit: 'Sistema recta-parábola', enun: 'Encuentra los puntos donde se cortan la parábola y = x² − 2x − 3 y la recta y = x + 1.',
    vis: k => { const q = pl(); let s = q.curva(x => x * x - 2 * x - 3, 'k', 3) + q.curva(x => x + 1, 'a', 3); if (k >= 4) s += q.punto(4, 5, 'r', '(4, 5)', 8, 0) + q.punto(-1, 0, 'r', '(−1, 0)', -8, -8, 'end'); return q.svg(s, 'Parábola y recta que se cortan en dos puntos'); },
    pasos: [
      ['d', 'Igualar', 'En los puntos de corte las dos y son iguales:' + fd(`${tc('k', 'x^2 - 2x - 3')} = ${tc('a', 'x + 1')}`)],
      ['c', 'Ecuación cuadrática', fd('x^2 - 3x - 4 = 0 \\Rightarrow (x - 4)(x + 1) = 0')],
      ['c', 'Valores de x', fd(`x_1 = ${tc('r', '4')} \\qquad x_2 = ${tc('r', '-1')}`) + nota('Δ = 9 + 16 = 25 > 0: la recta es secante (dos puntos). Con Δ = 0 sería tangente y con Δ < 0 no se cortarían.')],
      ['c', 'Valores de y', 'Se sustituye en la recta:' + fd('y_1 = 4 + 1 = 5 \\qquad y_2 = -1 + 1 = 0')],
      ['v', 'Comprobación en la parábola', fd('4^2 - 2(4) - 3 = 5 \\qquad (-1)^2 - 2(-1) - 3 = 0 \\; \\checkmark')],
      ['r', 'Respuesta', ans('Se cortan en (4, 5) y (−1, 0).')]
    ] };

  /* ===================== U5 · Circunferencia y elipse (laboratorios) ===================== */
  lab('ci', { v: { h: 3, k: -2, r: 5, t: 40 }, ctl: [['h', 'h', -4, 4, 1, 'a'], ['k', 'k', -3, 3, 1, 'b'], ['r', 'radio r', 1, 6, .5, 'c'], ['t', 'punto P (ángulo)', 0, 355, 5, 'd']], fmt: { t: v => v + '°' },
    out: v => {
      const { h, k, r, t } = v, q = pl(), Px = h + r * Math.cos(t * R), Py = k + r * Math.sin(t * R); let d = ''; for (let i = 0; i <= 120; i++) { const a = i * 3 * R; d += (i ? 'L' : 'M') + q.sx(h + r * Math.cos(a)).toFixed(1) + ' ' + q.sy(k + r * Math.sin(a)).toFixed(1); }
      const s = `<path d="${d}" fill="${K.f}" fill-opacity=".08" stroke="${K.k}" stroke-width="3"/>` + q.seg(h, k, Px, Py, 'c', 3) + q.punto(h, k, 'b', `C(${g(h)}, ${g(k)})`, 6, 16) + q.punto(Px, Py, 'd', 'P', 6, -6);
      const D = -2 * h, E = -2 * k, F = h * h + k * k - r * r;
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${q.svg(s, 'Circunferencia de centro (' + h + ', ' + k + ') y radio ' + r)}</div></div><div class="col-lg-6"><div class="small fw-bold">Ecuación ordinaria</div>${fd(`${sq(h, 'x')} + ${sq(k, 'y')} = ${tc('c', g(r * r))}`)}<div class="small fw-bold">Ecuación general x² + y² + Dx + Ey + F = 0</div>${fd(polyT([[1, 'x^2'], [1, 'y^2'], [D, 'x'], [E, 'y'], [F, '']]) + ' = 0')}${fd(`D = -2h = ${g(D)} \\qquad E = -2k = ${g(E)} \\qquad F = h^2 + k^2 - r^2 = ${g(F)}`)}<div class="tip-box mt-2" style="--c:${K.d}"><b>Lugar geométrico:</b> P(${g(Px, 3)}, ${g(Py, 3)}) está a la distancia r del centro:${fd(`\\sqrt{(${g(Px, 3)} ${h < 0 ? '+' : '-'} ${g(Math.abs(h))})^2 + (${g(Py, 3)} ${k < 0 ? '+' : '-'} ${g(Math.abs(k))})^2} = ${tc('c', g(Math.hypot(Px - h, Py - k), 4))}`)}</div></div></div>`;
    } });
  P.cg = { tit: 'Circunferencia: de la forma general a la ordinaria', enun: 'Encuentra el centro y el radio de la circunferencia x² + y² − 6x + 4y − 12 = 0.',
    vis: k => { const q = pl(); let d = ''; for (let i = 0; i <= 120; i++) { const a = i * 3 * R; d += (i ? 'L' : 'M') + q.sx(3 + 5 * Math.cos(a)).toFixed(1) + ' ' + q.sy(-2 + 5 * Math.sin(a)).toFixed(1); } let s = `<path d="${d}" fill="none" stroke="${K.k}" stroke-width="3"/>`; if (k >= 3) s += q.punto(3, -2, 'r', 'C(3, −2)', 6, 16) + q.seg(3, -2, 8, -2, 'c', 3) + q.txt(5.5, -1.6, 'r = 5', 'c', 'middle'); return q.svg(s, 'Circunferencia de centro (3, −2) y radio 5'); },
    pasos: [
      ['c', 'Agrupar', fd(`(x^2 ${tc('a', '- 6x')}) + (y^2 ${tc('b', '+ 4y')}) = 12`)],
      ['c', 'Completar dos cuadrados', 'Se suma (6/2)² = ' + hc('a', '9') + ' y (4/2)² = ' + hc('b', '4') + ' en ambos lados:' + fd(`(x^2 - 6x ${tc('a', '+ 9')}) + (y^2 + 4y ${tc('b', '+ 4')}) = 12 ${tc('a', '+ 9')} ${tc('b', '+ 4')}`)],
      ['c', 'Forma ordinaria', fd(`(x - ${tc('a', '3')})^2 + (y + ${tc('b', '2')})^2 = 25`)],
      ['r', 'Centro y radio', fd(`C = ${tc('r', '(3, -2)')} \\qquad r = \\sqrt{25} = ${tc('r', '5')}`)],
      ['v', 'Comprobación', 'El punto (8, −2) está a 5 del centro y cumple la ecuación general:' + fd('64 + 4 - 48 - 8 - 12 = 0 \\; \\checkmark')],
      ['r', 'Respuesta', ans('Centro (3, −2) y radio 5.')]
    ] };
  lab('el', { v: { a: 5, b: 4, h: 0, k: 0, t: 60, o: 'h' }, ctl: [['a', 'semieje mayor a', 1, 7, .5, 'a'], ['b', 'semieje menor b', 1, 7, .5, 'b'], ['h', 'h', -3, 3, 1, 'g'], ['k', 'k', -3, 3, 1, 'g'], ['t', 'punto P (ángulo)', 0, 355, 5, 'd']], fmt: { t: v => v + '°' },
    extra: () => `<div class="d-flex flex-wrap gap-2 my-2"><span class="small fw-bold">Eje mayor:</span>${chip('el', 'o', 'h', 'horizontal', true)}${chip('el', 'o', 'v', 'vertical')}</div>`,
    out: v => {
      const { a, b, h, k, t } = v; if (a <= b) return `<div class="tip-box" style="--c:${K.r}">En una elipse, el semieje mayor <b>a</b> debe ser mayor que el menor <b>b</b> (si a = b es una circunferencia). Aumenta a o disminuye b.</div>`;
      const hor = v.o === 'h', c = Math.sqrt(a * a - b * b), q = pl(), ax = hor ? a : b, by = hor ? b : a, F1 = hor ? [h - c, k] : [h, k - c], F2 = hor ? [h + c, k] : [h, k + c], Px = h + ax * Math.cos(t * R), Py = k + by * Math.sin(t * R), d1 = Math.hypot(Px - F1[0], Py - F1[1]), d2 = Math.hypot(Px - F2[0], Py - F2[1]);
      let d = ''; for (let i = 0; i <= 120; i++) { const u = i * 3 * R; d += (i ? 'L' : 'M') + q.sx(h + ax * Math.cos(u)).toFixed(1) + ' ' + q.sy(k + by * Math.sin(u)).toFixed(1); }
      let s = `<path d="${d}" fill="${K.f}" fill-opacity=".08" stroke="${K.k}" stroke-width="3"/>` + (hor ? q.seg(h - a, k, h + a, k, 'a', 2) + q.seg(h, k - b, h, k + b, 'b', 2) : q.seg(h, k - a, h, k + a, 'a', 2) + q.seg(h - b, k, h + b, k, 'b', 2));
      s += q.seg(Px, Py, F1[0], F1[1], 'e', 2.5) + q.seg(Px, Py, F2[0], F2[1], 'f', 2.5) + q.punto(F1[0], F1[1], 'r', 'F₁', -6, 16, 'end') + q.punto(F2[0], F2[1], 'r', 'F₂', 6, 16) + q.punto(Px, Py, 'd', 'P', 6, -6) + q.punto(h, k, 'k', '', 0, 0);
      const A2 = a * a, B2 = b * b, ord = hor ? `\\frac{${sq(h, 'x')}}{${tc('a', g(A2))}} + \\frac{${sq(k, 'y')}}{${tc('b', g(B2))}} = 1` : `\\frac{${sq(h, 'x')}}{${tc('b', g(B2))}} + \\frac{${sq(k, 'y')}}{${tc('a', g(A2))}} = 1`;
      const Ax = hor ? B2 : A2, By = hor ? A2 : B2, gen = polyT([[Ax, 'x^2'], [By, 'y^2'], [-2 * Ax * h, 'x'], [-2 * By * k, 'y'], [Ax * h * h + By * k * k - A2 * B2, '']]);
      const fil = [['Centro', `(${g(h)}, ${g(k)})`], ['Vértices', hc('a', hor ? `(${g(h - a)}, ${g(k)}) y (${g(h + a)}, ${g(k)})` : `(${g(h)}, ${g(k - a)}) y (${g(h)}, ${g(k + a)})`)], ['Focos', hc('r', hor ? `(${g(h - c, 4)}, ${g(k)}) y (${g(h + c, 4)}, ${g(k)})` : `(${g(h)}, ${g(k - c, 4)}) y (${g(h)}, ${g(k + c, 4)})`)], ['c = √(a² − b²)', g(c, 4)], ['Excentricidad e = c/a', g(c / a, 4)], ['Lado recto 2b²/a', g(2 * B2 / a, 4)]];
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${q.svg(s, 'Elipse con sus focos')}</div></div><div class="col-lg-6">${fd(ord)}${fd(gen + ' = 0')}${tabla(['Elemento', 'Valor'], fil)}<div class="tip-box mt-2" style="--c:${K.d}"><b>Lugar geométrico:</b> la suma de distancias de P a los focos es constante e igual a 2a.${fd(`${tc('e', g(d1, 4))} + ${tc('f', g(d2, 4))} = ${tc('r', g(d1 + d2, 4))} = 2(${g(a)})`)}</div></div></div>`;
    } });
  P.el = { tit: 'Elipse a partir de vértices y focos', enun: 'Una elipse tiene centro en el origen, vértices en (±5, 0) y focos en (±3, 0). Encuentra su ecuación ordinaria y general, su excentricidad y su lado recto.',
    vis: k => { const q = pl(); let d = ''; for (let i = 0; i <= 120; i++) { const u = i * 3 * R; d += (i ? 'L' : 'M') + q.sx(5 * Math.cos(u)).toFixed(1) + ' ' + q.sy(4 * Math.sin(u)).toFixed(1); } let s = `<path d="${d}" fill="none" stroke="${K.k}" stroke-width="3"/>` + q.punto(-5, 0, 'a', 'V₁', -6, -8, 'end') + q.punto(5, 0, 'a', 'V₂', 6, -8) + q.punto(-3, 0, 'r', 'F₁', 0, 16, 'middle') + q.punto(3, 0, 'r', 'F₂', 0, 16, 'middle'); if (k >= 2) s += q.seg(0, 0, 0, 4, 'b', 3) + q.txt(0.3, 2, 'b = 4', 'b') + q.seg(0, 4, 3, 0, 'g', 1.5, '4 3'); return q.svg(s, 'Elipse x²/25 + y²/16 = 1'); },
    pasos: [
      ['d', 'Datos', fd(`${tc('a', 'a = 5')} \\; (\\text{vértices}) \\qquad c = 3 \\; (\\text{focos})`) + nota('El eje mayor está sobre el eje x.')],
      ['c', 'Semieje menor', fd(`${tc('b', 'b')} = \\sqrt{a^2 - c^2} = \\sqrt{25 - 9} = ${tc('b', '4')}`) + nota('En la figura: el segmento punteado del covértice (0, 4) al foco mide a = 5 (triángulo 3-4-5).')],
      ['f', 'Ecuación ordinaria', fd(`\\frac{x^2}{${tc('a', '25')}} + \\frac{y^2}{${tc('b', '16')}} = 1`)],
      ['c', 'Ecuación general', 'Se multiplica por 400 (mcm de 25 y 16):' + fd('16x^2 + 25y^2 - 400 = 0')],
      ['c', 'Excentricidad y lado recto', fd(`e = \\frac{c}{a} = \\frac{3}{5} = ${tc('r', '0.6')} \\qquad LR = \\frac{2b^2}{a} = \\frac{32}{5} = ${tc('r', '6.4')}`)],
      ['v', 'Comprobación', 'El covértice (0, 4) cumple la ecuación y está a 5 + 5 = 10 = 2a de los dos focos:' + fd('\\sqrt{3^2 + 4^2} + \\sqrt{3^2 + 4^2} = 5 + 5 = 10 \\; \\checkmark')],
      ['r', 'Respuesta', ans('x²/25 + y²/16 = 1 · 16x² + 25y² − 400 = 0 · e = 0.6 · LR = 6.4')]
    ] };

  /* ===================== Fórmulas y teoremas (modal y formulario) ===================== */
  MOTOR.manual = () => [
    { k: 'tr', cat: 'u1', t: 'Razones trigonométricas', c: '#1c7ed6', def: 'Cocientes entre los lados de un triángulo rectángulo respecto a un ángulo agudo.', thm: ['No dependen del tamaño del triángulo (semejanza).', 'Identidades fundamentales: sen²θ + cos²θ = 1; tan θ = sen θ / cos θ.'], f: ['\\text{sen}\\,\\theta = \\frac{\\text{op}}{\\text{hip}} \\qquad \\text{cos}\\,\\theta = \\frac{\\text{ady}}{\\text{hip}} \\qquad \\text{tan}\\,\\theta = \\frac{\\text{op}}{\\text{ady}}', '\\text{sen}\\,30° = \\frac{1}{2} \\qquad \\text{cos}\\,30° = \\frac{\\sqrt{3}}{2} \\qquad \\text{tan}\\,45° = 1'], use: 'Primero ubica el ángulo de referencia: el cateto opuesto está frente a él.', ex: () => 'h = 20 tan 35° ≈ 14.0042 m.' },
    { k: 'obl', cat: 'u1', t: 'Leyes de senos y cosenos', c: '#1c7ed6', def: 'Relaciones para resolver triángulos oblicuángulos (sin ángulo recto).', thm: ['Ley de senos: para ALA, LAA o LLA (cuidado: caso ambiguo).', 'Ley de cosenos: para LAL o LLL.'], f: ['\\frac{a}{\\text{sen}\\,A} = \\frac{b}{\\text{sen}\\,B} = \\frac{c}{\\text{sen}\\,C}', 'c^2 = a^2 + b^2 - 2ab\\,\\text{cos}\\,C'], use: 'Con LAL usa cosenos para el tercer lado y luego senos para el ángulo menor.', ex: () => 'a = 8, b = 11, C = 40° → c ≈ 7.0835, A ≈ 46.55°, B ≈ 93.45°.' },
    { k: 'sg', cat: 'u2', t: 'Distancia, punto medio y división', c: '#2f9e44', def: 'Fórmulas para segmentos en el plano cartesiano.', thm: ['La distancia es el teorema de Pitágoras con catetos Δx y Δy.'], f: ['d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}', 'M = \\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right) \\qquad P = \\left(\\frac{x_1 + r x_2}{1 + r}, \\frac{y_1 + r y_2}{1 + r}\\right)'], use: 'r = AP/PB; con r = 1 se obtiene el punto medio.', ex: () => 'A(−2, 1), B(4, 9): d = 10, M(1, 5).' },
    { k: 'pend', cat: 'u2', t: 'Pendiente e inclinación', c: '#2f9e44', def: 'La pendiente mide la inclinación de una recta o segmento.', thm: ['m = tan θ, con θ el ángulo de inclinación (0° ≤ θ < 180°).', 'Una recta vertical no tiene pendiente definida.'], f: ['m = \\frac{y_2 - y_1}{x_2 - x_1} = \\text{tan}\\,\\theta'], use: 'Si m < 0, θ = 180° + tan⁻¹(m).', ex: () => 'm = 4/3 → θ ≈ 53.13°.' },
    { k: 're', cat: 'u3', t: 'Ecuaciones de la recta', c: '#7048e8', def: 'Formas de la ecuación de una recta.', thm: ['Paralelas: m₁ = m₂. Perpendiculares: m₁ · m₂ = −1.'], f: ['y - y_1 = m(x - x_1) \\qquad y = mx + b', 'Ax + By + C = 0 \\qquad m = -\\frac{A}{B}'], use: 'Con dos puntos, calcula m y usa punto-pendiente.', ex: () => 'A(1, 2), B(4, 8) → y = 2x.' },
    { k: 'dist', cat: 'u3', t: 'Distancia punto-recta y ángulo entre rectas', c: '#7048e8', def: 'Distancia perpendicular de un punto a una recta y ángulo agudo entre dos rectas.', thm: ['La distancia se mide sobre la perpendicular.'], f: ['d = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}', '\\text{tan}\\,\\theta = \\left| \\frac{m_2 - m_1}{1 + m_1 m_2} \\right|'], use: 'Escribe primero la recta en forma general.', ex: () => 'P(5, 0) a 2x − y = 0: d = 10/√5 ≈ 4.4721.' },
    { k: 'pb', cat: 'u4', t: 'La parábola', c: '#c2255c', def: 'Lugar geométrico de los puntos que equidistan de un punto fijo (foco) y de una recta fija (directriz).', thm: ['|p| es la distancia del vértice al foco y del vértice a la directriz.', 'Lado recto = |4p|.'], f: ['(x - h)^2 = 4p(y - k) \\qquad F(h, k + p) \\qquad y = k - p', '(y - k)^2 = 4p(x - h) \\qquad F(h + p, k) \\qquad x = h - p'], use: 'De la general a la ordinaria: completa el cuadrado de la variable que está al cuadrado.', ex: () => 'x² − 4x − 8y − 4 = 0 → (x − 2)² = 8(y + 1).' },
    { k: 'rp', cat: 'u4', t: 'Sistemas recta-parábola', c: '#c2255c', def: 'Puntos comunes de una recta y una parábola.', thm: ['Al igualar resulta una ecuación cuadrática: Δ > 0 secante (2 puntos), Δ = 0 tangente (1), Δ < 0 no se cortan.'], f: ['ax^2 + bx + c = mx + n'], use: 'Iguala, resuelve la cuadrática y sustituye en la ecuación más sencilla.', ex: () => 'y = x² − 2x − 3 y y = x + 1 → (4, 5) y (−1, 0).' },
    { k: 'ci', cat: 'u5', t: 'La circunferencia', c: '#0c8599', def: 'Lugar geométrico de los puntos a la misma distancia r de un punto fijo (centro).', thm: ['Si D² + E² − 4F > 0 la ecuación general representa una circunferencia real.'], f: ['(x - h)^2 + (y - k)^2 = r^2', 'x^2 + y^2 + Dx + Ey + F = 0 \\qquad h = -\\frac{D}{2}, \\; k = -\\frac{E}{2}, \\; r = \\frac{\\sqrt{D^2 + E^2 - 4F}}{2}'], use: 'De la general a la ordinaria: completa dos cuadrados.', ex: () => 'x² + y² − 6x + 4y − 12 = 0 → C(3, −2), r = 5.' },
    { k: 'el', cat: 'u5', t: 'La elipse', c: '#0c8599', def: 'Lugar geométrico de los puntos cuya suma de distancias a dos puntos fijos (focos) es constante, igual a 2a.', thm: ['a² = b² + c² (a: semieje mayor, b: menor, c: centro-foco).', '0 < e = c/a < 1.'], f: ['\\frac{(x - h)^2}{a^2} + \\frac{(y - k)^2}{b^2} = 1 \\qquad \\frac{(x - h)^2}{b^2} + \\frac{(y - k)^2}{a^2} = 1', 'c = \\sqrt{a^2 - b^2} \\qquad e = \\frac{c}{a} \\qquad LR = \\frac{2b^2}{a}'], use: 'El denominador mayor (a²) indica la dirección del eje mayor.', ex: () => 'Vértices (±5, 0), focos (±3, 0) → x²/25 + y²/16 = 1.' }
  ];
})();
