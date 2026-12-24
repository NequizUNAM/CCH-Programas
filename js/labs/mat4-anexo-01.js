/* MAT4-AX01 · Todo Matemáticas IV (repaso interactivo). Usa js/labs/est/motor-est.js y js/labs/mat/anexo-mat.js.
   Cifras de los ejemplos verificadas con PHP el 2026-12-22 (verificación 117). */
(() => {
  const { K, col, tc, hc, g, polyT, nota, tabla, P, lab, chip, plano, arco } = AX;
  MOTOR.clave = 'mat4-ax01';
  MOTOR.grupos = [['c', 'Mapa', '#e8590c', 'bi-signpost-split-fill'], ['u1', 'Unidad 1', '#1c7ed6', 'bi-1-circle-fill'], ['u2', 'Unidad 2', '#2f9e44', 'bi-2-circle-fill'], ['u3', 'Unidad 3', '#7048e8', 'bi-3-circle-fill'], ['u4', 'Unidad 4', '#c2255c', 'bi-4-circle-fill'], ['t', 'Resumen', '#0f172a', 'bi-journal-richtext'], ['all', 'Todo', '#334155', 'bi-grid-fill']];
  MOTOR.formCats = [['u1', 'Unidad 1', '#1c7ed6'], ['u2', 'Unidad 2', '#2f9e44'], ['u3', 'Unidad 3', '#7048e8'], ['u4', 'Unidad 4', '#c2255c']];
  const PI = Math.PI, R = PI / 180;
  /* múltiplos de π/4 como texto: π/2, −3π/4, 2π… */
  const piLab = x => { const q = Math.round(x / PI * 4); if (!q) return '0'; const d = AX.gcd(q, 4), n = q / d, m = 4 / d, s = n < 0 ? '−' : '', a = Math.abs(n); return s + (a === 1 ? '' : a) + 'π' + (m === 1 ? '' : '/' + m); };
  const fracPi = deg => { if (!deg) return '0'; const d = AX.gcd(deg, 180), n = deg / d, m = 180 / d; return (n === 1 ? '' : n) + 'π' + (m === 1 ? '' : '/' + m); };

  /* ===================== U1 · Función polinomial (laboratorio) ===================== */
  lab('po', { v: { a: 1, r1: -2, r2: 1, r3: 3 }, ctl: [['a', 'coeficiente principal a', -2, 2, .5, 'd'], ['r1', 'raíz r₁', -4, 4, 1, 'a'], ['r2', 'raíz r₂', -4, 4, 1, 'b'], ['r3', 'raíz r₃', -4, 4, 1, 'c']],
    out: v => {
      const { a, r1, r2, r3 } = v; if (a === 0) return `<div class="tip-box" style="--c:${K.r}">Con a = 0 el polinomio se anula: no es de grado 3.</div>`;
      const f = x => a * (x - r1) * (x - r2) * (x - r3), s1 = r1 + r2 + r3, s2 = r1 * r2 + r1 * r3 + r2 * r3, s3 = r1 * r2 * r3;
      const p = plano({ x0: -5, x1: 5, y0: -20, y1: 20, sty: 5 }); let s = p.curva(f, 'd', 3) + p.punto(r1, 0, 'a') + p.punto(r2, 0, 'b') + p.punto(r3, 0, 'c') + p.punto(0, f(0), 'k', `(0, ${g(f(0))})`, 6, -6);
      const rs = [...new Set([r1, r2, r3])].sort((x, y) => x - y), cuts = [-Infinity, ...rs, Infinity], fil = [];
      for (let i = 0; i < cuts.length - 1; i++) { const lo = cuts[i], hi = cuts[i + 1], tx = lo === -Infinity ? hi - 1 : hi === Infinity ? lo + 1 : (lo + hi) / 2, sg = f(tx) > 0; fil.push([`(${lo === -Infinity ? '−∞' : g(lo)}, ${hi === Infinity ? '∞' : g(hi)})`, g(tx), hc(sg ? 'c' : 'r', sg ? '+ (arriba del eje)' : '− (abajo del eje)')]); }
      const fac = (r, c) => tc(c, r === 0 ? 'x' : `(x ${r < 0 ? '+' : '-'} ${g(Math.abs(r))})`);
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(s, 'Polinomio de grado 3')}</div></div><div class="col-lg-6"><div class="small fw-bold">Forma factorizada y forma desarrollada</div>${fd(`f(x) = ${a === 1 ? '' : a === -1 ? '-' : g(a)}${fac(r1, 'a')}${fac(r2, 'b')}${fac(r3, 'c')}`)}${fd(`f(x) = ${polyT([[a, 'x^3'], [-a * s1, 'x^2'], [a * s2, 'x'], [-a * s3, '']])}`)}${tabla(['Intervalo', 'Prueba', 'Signo de f'], fil)}<div class="small mt-1"><b>Dominio:</b> todos los reales. <b>Ordenada al origen:</b> f(0) = ${g(f(0))}. <b>Comportamiento:</b> ${a > 0 ? 'baja a la izquierda y sube a la derecha' : 'sube a la izquierda y baja a la derecha'} (a ${a > 0 ? '&gt;' : '&lt;'} 0, grado impar).${rs.length < 3 ? ' Hay una raíz repetida: ahí la curva toca el eje sin cruzarlo.' : ''}</div></div></div>`;
    } });

  /* ===================== U1 · División sintética, residuo y factor ===================== */
  function sint(c, r, k, res) {
    const n = c.length, b = [c[0]], pr = ['']; for (let i = 1; i < n; i++) { pr.push(r * b[i - 1]); b.push(c[i] + r * b[i - 1]); }
    const show = i => i < k;
    return `<div class="table-responsive"><table class="ax-mat" style="border-left:0;border-right:0"><tbody><tr><td style="border-right:2.5px solid #334155;color:${K.d}">${AX.sg(r)}</td>${c.map(x => `<td style="color:${K.a}">${AX.sg(x)}</td>`).join('')}</tr><tr><td style="border-right:2.5px solid #334155"></td>${pr.map((x, i) => `<td style="color:${K.b}">${i && show(i) ? AX.sg(x) : ''}</td>`).join('')}</tr><tr style="border-top:2.5px solid #334155"><td style="border-right:2.5px solid #334155"></td>${b.map((x, i) => `<td style="border-top:2.5px solid #334155;color:${i === n - 1 ? K.r : K.c}">${show(i) || i === 0 ? AX.sg(x) : ''}</td>`).join('')}</tr></tbody></table></div><div class="ax-ley justify-content-center"><span style="--c:${K.a}">coeficientes</span><span style="--c:${K.b}">productos</span><span style="--c:${K.c}">cociente</span><span style="--c:${K.r}">residuo</span></div>`;
  }
  P.sin = { tit: 'División sintética, teorema del residuo y del factor', enun: 'Sea f(x) = x³ − 2x² − 5x + 6. a) Divide f(x) entre (x − 2) y comprueba con el teorema del residuo. b) Divide entre (x − 3), factoriza f(x) por completo y da sus raíces.',
    vis: k => k <= 2 ? `<div class="w-100 text-center"><div class="small fw-bold mb-1">Entre (x − 2)</div>${sint([1, -2, -5, 6], 2, k === 1 ? 1 : 4)}</div>` : `<div class="w-100 text-center"><div class="small fw-bold mb-1">Entre (x − 3)</div>${sint([1, -2, -5, 6], 3, k === 3 ? 1 : 4)}</div>`,
    pasos: [
      ['d', 'Preparar', 'Se escriben los coeficientes en orden (1, −2, −5, 6) y, a la izquierda, el número r de (x − r). Se baja el primer coeficiente; cada número se multiplica por r, se escribe en la columna siguiente y se suma.'],
      ['c', 'a) Entre (x − 2)', fd(`x^3 - 2x^2 - 5x + 6 = (x - 2)(${tc('c', 'x^2 - 5')}) ${tc('r', '- 4')}`) + 'Teorema del residuo: el residuo es f(2):' + fd(`f(2) = 8 - 8 - 10 + 6 = ${tc('r', '-4')} \\; \\checkmark`)],
      ['f', 'Teorema del factor', 'Si f(r) = 0, entonces (x − r) es factor de f(x), y viceversa. Como f(2) ≠ 0, (x − 2) no es factor.'],
      ['c', 'b) Entre (x − 3)', fd(`f(x) = (x - 3)(${tc('c', 'x^2 + x - 2')}) + ${tc('r', '0')}`) + nota('Residuo 0: (x − 3) sí es factor y 3 es raíz.')],
      ['c', 'b) Factorizar el cociente', fd(`x^2 + x - 2 = (x + 2)(x - 1) \\Rightarrow f(x) = ${tc('r', '(x - 3)(x + 2)(x - 1)')}`)],
      ['v', 'Comprobación', fd('f(1) = 1 - 2 - 5 + 6 = 0 \\qquad f(-2) = -8 - 8 + 10 + 6 = 0 \\; \\checkmark')],
      ['r', 'Respuesta', ans('a) cociente x² − 5, residuo −4 = f(2) · b) f(x) = (x − 3)(x + 2)(x − 1); raíces 3, −2 y 1.')]
    ] };
  P.caja = { tit: 'La caja sin tapa', enun: 'De una lámina de 20 cm × 12 cm se recortan cuadrados de lado <b>x</b> en las esquinas y se doblan los bordes para formar una caja sin tapa. Modela el volumen V(x), da su dominio y estima el valor de x que da el volumen máximo.',
    vis: k => { const p = plano({ x0: 0, x1: 6, y0: 0, y1: 300, stx: 1, sty: 50, l: 34 }); let s = p.curva(x => x * (20 - 2 * x) * (12 - 2 * x), 'd', 3, 0, 6, 'ax-draw'); if (k >= 3) [1, 2, 3, 4, 5].forEach(x => { s += p.punto(x, x * (20 - 2 * x) * (12 - 2 * x), 'a'); }); if (k >= 4) s += p.seg(2.4, 0, 2.4, 262.656, 'r', 2, '5 4') + p.punto(2.4, 262.656, 'r', '≈ (2.4, 262.7)', 8, -6); return p.svg(s, 'Volumen de la caja V(x)'); },
    pasos: [
      ['d', 'Medidas de la caja', `Altura ${hc('a', 'x')}, largo ${hc('b', '20 − 2x')} y ancho ${hc('c', '12 − 2x')} (a cada lado se quita x).`],
      ['f', 'Modelo y dominio', fd(`V(x) = ${tc('a', 'x')}(${tc('b', '20 - 2x')})(${tc('c', '12 - 2x')}) = 4x^3 - 64x^2 + 240x`) + 'Las medidas deben ser positivas: x > 0 y 12 − 2x > 0, así que el dominio es ' + hc('r', '0 &lt; x &lt; 6') + '.'],
      ['c', 'Tabla de valores', tabla(['x (cm)', '1', '2', '3', '4', '5'], [['V (cm³)', 180, 256, 252, 192, 100]]) + nota('El volumen crece y luego decrece: el máximo está entre 2 y 3.')],
      ['c', 'Afinar la tabla', tabla(['x (cm)', '2.2', '2.3', '2.4', '2.5', '2.6'], [['V (cm³)', 260.832, 262.108, hc('r', 262.656), 262.5, 261.664]])],
      ['v', 'Lectura de la gráfica', 'El punto más alto de la curva en el dominio está cerca de x ≈ 2.4 cm. (Con cálculo diferencial se obtiene x ≈ 2.4274 y V ≈ 262.68 cm³.)'],
      ['r', 'Respuesta', ans('V(x) = 4x³ − 64x² + 240x, con 0 < x < 6; el volumen máximo es de unos 262.7 cm³ con x ≈ 2.4 cm.')]
    ] };

  /* ===================== U2 · Funciones racionales y con radicales (laboratorios) ===================== */
  lab('ra', { v: { k: 2, h: 1, v: -1 }, ctl: [['k', 'k', -4, 4, .5, 'd'], ['h', 'h (asíntota vertical)', -4, 4, 1, 'a'], ['v', 'v (asíntota horizontal)', -4, 4, 1, 'b']],
    out: o => {
      const { k, h, v } = o; if (k === 0) return `<div class="tip-box" style="--c:${K.r}">Con k = 0 la función es constante: y = ${g(v)}.</div>`;
      const f = x => k / (x - h) + v, p = plano({ x0: -8, x1: 8, y0: -8, y1: 8, stx: 2, sty: 2 });
      let s = p.seg(h, -8, h, 8, 'a', 2, '7 5') + p.seg(-8, v, 8, v, 'b', 2, '7 5') + p.curva(f, 'd', 3, -8, h - 0.002) + p.curva(f, 'd', 3, h + 0.002, 8);
      const yi = h !== 0 ? f(0) : null, xi = v !== 0 ? h - k / v : null; if (yi !== null && Math.abs(yi) < 8) s += p.punto(0, yi, 'k', `(0, ${g(yi, 3)})`, 6, -6); if (xi !== null && Math.abs(xi) < 8) s += p.punto(xi, 0, 'r', `(${g(xi, 3)}, 0)`, 6, 16);
      const fil = [['Asíntota vertical', hc('a', `x = ${g(h)}`)], ['Asíntota horizontal', hc('b', `y = ${g(v)}`)], ['Dominio', `ℝ − {${g(h)}}`], ['Rango', `ℝ − {${g(v)}}`], ['Ordenada al origen', yi === null ? 'no hay (x = 0 es la asíntota)' : g(yi, 4)], ['Raíz', xi === null ? 'no hay (y = 0 es la asíntota)' : g(xi, 4)]];
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(s, 'Función racional con sus asíntotas')}</div></div><div class="col-lg-6">${fd(`f(x) = \\frac{${tc('d', g(k))}}{x ${h < 0 ? '+' : '-'} ${tc('a', g(Math.abs(h)))}} ${v < 0 ? '-' : '+'} ${tc('b', g(Math.abs(v)))}`)}${tabla(['Elemento', 'Valor'], fil)}<div class="small text-muted mt-1">Cerca de x = ${g(h)} el denominador se acerca a 0 y |f(x)| crece sin límite; lejos, el término k/(x − h) se acerca a 0 y f(x) se acerca a ${g(v)}.</div></div></div>`;
    } });
  P.rac = { tit: 'Elementos de una función racional', enun: 'Para f(x) = (2x + 1)/(x − 3), encuentra el dominio, las asíntotas, las intersecciones con los ejes y el rango.',
    vis: k => { const f = x => (2 * x + 1) / (x - 3), p = plano({ x0: -8, x1: 10, y0: -8, y1: 10, stx: 2, sty: 2 }); let s = p.curva(f, 'd', 3, -8, 2.998) + p.curva(f, 'd', 3, 3.002, 10); if (k >= 2) s += p.seg(3, -8, 3, 10, 'a', 2, '7 5') + p.txt(3.2, 9, 'x = 3', 'a'); if (k >= 3) s += p.seg(-8, 2, 10, 2, 'b', 2, '7 5') + p.txt(-7.6, 2.5, 'y = 2', 'b'); if (k >= 4) s += p.punto(-0.5, 0, 'r', '(−1/2, 0)', -6, -8, 'end') + p.punto(0, -1 / 3, 'r', '(0, −1/3)', 6, 16); return p.svg(s, 'Gráfica de (2x + 1)/(x − 3)'); },
    pasos: [
      ['d', 'Dominio', 'El denominador no puede valer cero: x − 3 ≠ 0.' + fd(`D = ${tc('r', 'ℝ - \\{3\\}')}`)],
      ['c', 'Asíntota vertical', 'En x = 3 el denominador es 0 y el numerador vale 7 ≠ 0:' + fd(`${tc('a', 'x = 3')}`)],
      ['c', 'Asíntota horizontal', 'Numerador y denominador tienen el mismo grado: se dividen los coeficientes principales.' + fd(`y = \\frac{2}{1} = ${tc('b', '2')} \\qquad \\text{pues } \\frac{2x + 1}{x - 3} = 2 + \\frac{7}{x - 3}`)],
      ['c', 'Intersecciones', fd(`f(x) = 0 \\Rightarrow 2x + 1 = 0 \\Rightarrow x = ${tc('r', '-\\frac{1}{2}')} \\qquad f(0) = \\frac{1}{-3} = ${tc('r', '-\\frac{1}{3}')}`)],
      ['c', 'Rango', 'Como 7/(x − 3) nunca vale 0, f(x) nunca vale 2:' + fd(`\\text{Rango} = ${tc('r', 'ℝ - \\{2\\}')}`)],
      ['v', 'Comprobación', fd('f(4) = \\frac{9}{1} = 9 = 2 + \\frac{7}{1} \\; \\checkmark')],
      ['r', 'Respuesta', ans('Dominio ℝ − {3}; asíntotas x = 3 y y = 2; cortes (−1/2, 0) y (0, −1/3); rango ℝ − {2}.')]
    ] };
  lab('rd', { v: { a: 2, h: -3, k: -1 }, ctl: [['a', 'a', -3, 3, .5, 'd'], ['h', 'h', -5, 5, 1, 'a'], ['k', 'k', -5, 5, 1, 'b']],
    out: o => {
      const { a, h, k } = o, f = x => a * Math.sqrt(x - h) + k, p = plano({ x0: -6, x1: 10, y0: -8, y1: 8, stx: 2, sty: 2 });
      const s = p.curva(f, 'd', 3, h, 10) + p.punto(h, k, 'b', `(${g(h)}, ${g(k)})`, 6, a >= 0 ? 16 : -8);
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(s, 'Función con radical')}</div></div><div class="col-lg-6">${fd(`f(x) = ${tc('d', g(a))}\\sqrt{x ${h < 0 ? '+' : '-'} ${tc('a', g(Math.abs(h)))}} ${k < 0 ? '-' : '+'} ${tc('b', g(Math.abs(k)))}`)}${tabla(['Elemento', 'Valor'], [['Dominio', hc('a', `x ≥ ${g(h)}`) + ' (el radicando no puede ser negativo)'], ['Rango', a === 0 ? `y = ${g(k)}` : hc('b', a > 0 ? `y ≥ ${g(k)}` : `y ≤ ${g(k)}`)], ['Punto inicial', `(${g(h)}, ${g(k)})`], ['f(h + 4)', g(f(h + 4))]])}<div class="small text-muted mt-1">Con a &lt; 0 la gráfica se refleja hacia abajo; h la mueve a los lados y k hacia arriba o abajo.</div></div></div>`;
    } });
  P.pen = { tit: 'El periodo de un péndulo', enun: 'El periodo de un péndulo simple (tiempo de una oscilación completa) es T = 2π√(L/g), con g = 9.8 m/s². a) ¿Cuál es el periodo de un péndulo de 1 m? b) ¿Qué longitud debe tener para que su periodo sea de 3 s?',
    vis: k => { const p = plano({ x0: 0, x1: 3, y0: 0, y1: 4, stx: .5, sty: 1 }); let s = p.curva(L => 2 * PI * Math.sqrt(L / 9.8), 'd', 3, 0, 3, 'ax-draw'); if (k >= 2) s += p.punto(1, 2.0071, 'a', '(1, 2.0071)', 6, 16); if (k >= 5) s += p.seg(0, 3, 2.2341, 3, 'r', 2, '5 4') + p.seg(2.2341, 0, 2.2341, 3, 'r', 2, '5 4') + p.punto(2.2341, 3, 'r', '(2.2341, 3)', -6, -8, 'end'); return p.svg(s, 'Periodo T en función de la longitud L'); },
    pasos: [
      ['f', 'Modelo', fd(`T(L) = 2\\pi\\sqrt{\\frac{${tc('a', 'L')}}{9.8}}`) + nota('Dominio en el contexto: L > 0. Es una función con radical: crece cada vez más despacio.')],
      ['c', 'a) L = 1 m', fd(`T = 2\\pi\\sqrt{\\frac{1}{9.8}} = 2\\pi(0.319438) = ${tc('r', '2.0071 \\text{ s}')}`)],
      ['c', 'b) Despejar L', fd(`3 = 2\\pi\\sqrt{\\frac{L}{9.8}} \\Rightarrow \\sqrt{\\frac{L}{9.8}} = \\frac{3}{2\\pi} = 0.477465`)],
      ['c', 'b) Elevar al cuadrado', fd(`\\frac{L}{9.8} = 0.227973 \\Rightarrow L = 9.8(0.227973) = ${tc('r', '2.2341 \\text{ m}')}`)],
      ['v', 'Comprobación', fd('2\\pi\\sqrt{\\frac{2.2341}{9.8}} = 2\\pi(0.477465) = 3.0000 \\; \\checkmark')],
      ['r', 'Respuesta', ans('a) T ≈ 2.0071 s · b) L ≈ 2.2341 m')]
    ] };

  /* ===================== U3 · Exponencial y logaritmo (laboratorio) ===================== */
  lab('ex', { v: { b: 2, inv: 1 }, ctl: [['b', 'base b', .25, 4, .25, 'd']], extra: () => `<div class="d-flex flex-wrap gap-2 my-2"><span class="small fw-bold">Inversa:</span>${chip('ex', 'inv', 1, 'Mostrar log<sub>b</sub> x', true)}${chip('ex', 'inv', 0, 'Ocultar')}</div>`,
    out: o => {
      const { b, inv } = o; if (b === 1) return `<div class="tip-box" style="--c:${K.r}">Con b = 1, 1ˣ = 1 para todo x: no es exponencial y no tiene inversa. La base debe ser positiva y distinta de 1.</div>`;
      const p = plano({ x0: -4, x1: 6, y0: -3.5, y1: 5.6475, H: 420 }), lg = x => Math.log(x) / Math.log(b);
      let s = p.curva(x => Math.pow(b, x), 'd', 3) + p.punto(0, 1, 'd', '(0, 1)', -6, -6, 'end') + (Math.pow(b, 1) < 5.6 ? p.punto(1, b, 'd', `(1, ${g(b)})`, 6, -6) : '');
      if (inv) s += p.seg(-3.5, -3.5, 5.6, 5.6, 'g', 1.5, '4 4') + p.curva(lg, 'e', 3, 0.0005, 6) + p.punto(1, 0, 'e', '(1, 0)', 6, 16) + (b < 6 ? p.punto(b, 1, 'e', `(${g(b)}, 1)`, 6, 16) : '');
      return `<div class="row g-3"><div class="col-lg-6"><div class="ax-vis">${p.svg(s, 'Función exponencial y su inversa logarítmica')}</div><div class="ax-ley"><span style="--c:${K.d}">y = bˣ</span>${inv ? `<span style="--c:${K.e}">y = log<sub>b</sub> x</span><span style="--c:${K.g}">y = x (espejo)</span>` : ''}</div></div><div class="col-lg-6">${tabla(['', `y = ${g(b)}ˣ`, `y = log<sub>${g(b)}</sub> x`], [['Dominio', 'ℝ', 'x &gt; 0'], ['Rango', 'y &gt; 0', 'ℝ'], ['Asíntota', 'y = 0', 'x = 0'], ['Punto fijo', '(0, 1)', '(1, 0)'], ['Comportamiento', b > 1 ? 'creciente' : 'decreciente', b > 1 ? 'creciente' : 'decreciente']])}<div class="tip-box mt-2" style="--c:${b > 1 ? K.c : K.r}"><b>${b > 1 ? 'Crecimiento' : 'Decaimiento'} exponencial</b> (b ${b > 1 ? '&gt;' : '&lt;'} 1).${fd(`y = ${g(b)}^x \\iff x = \\text{log}_{${g(b)}}\\,y`)}<div class="small">Son funciones inversas: una deshace a la otra y sus gráficas son simétricas respecto a y = x.</div></div></div></div>`;
    } });
  P.bac = { tit: 'Crecimiento de un cultivo de bacterias', enun: 'Un cultivo (ficticio) empieza con 500 bacterias y se duplica cada 3 horas. a) Escribe el modelo N(t). b) ¿Cuántas bacterias hay a las 12 h? c) ¿En cuánto tiempo llega a 20 000?',
    vis: k => { const p = plano({ x0: 0, x1: 18, y0: 0, y1: 25000, stx: 3, sty: 5000, l: 40, fy: y => g(y / 1000) + ' mil' }); let s = p.curva(t => 500 * Math.pow(2, t / 3), 'd', 3, 0, 18, 'ax-draw'); if (k >= 2) [0, 3, 6, 9, 12].forEach(t => { s += p.punto(t, 500 * Math.pow(2, t / 3), 'a'); }); if (k >= 3) s += p.punto(12, 8000, 'r', '(12, 8000)', -6, -8, 'end'); if (k >= 5) s += p.seg(0, 20000, 15.9658, 20000, 'r', 2, '5 4') + p.seg(15.9658, 0, 15.9658, 20000, 'r', 2, '5 4') + p.punto(15.9658, 20000, 'r', '≈ 15.97 h', -6, -8, 'end'); return p.svg(s, 'Crecimiento exponencial de bacterias'); },
    pasos: [
      ['f', 'a) Modelo', fd(`N(t) = ${tc('a', '500')} \\cdot ${tc('d', '2')}^{t/3}`) + nota('500 es la cantidad inicial; la base 2 indica que se duplica, y t/3 cuenta cuántos periodos de 3 h han pasado.')],
      ['c', 'Tabla', tabla(['t (h)', '0', '3', '6', '9', '12'], [['N', 500, 1000, 2000, 4000, 8000]])],
      ['c', 'b) A las 12 h', fd(`N(12) = 500 \\cdot 2^{12/3} = 500 \\cdot 2^4 = ${tc('r', '8000')}`)],
      ['c', 'c) Plantear', fd('500 \\cdot 2^{t/3} = 20\\,000 \\Rightarrow 2^{t/3} = 40')],
      ['c', 'c) Usar logaritmos', 'Se aplica logaritmo en ambos lados (propiedad de la potencia):' + fd(`\\frac{t}{3}\\,\\text{log}\\,2 = \\text{log}\\,40 \\Rightarrow t = \\frac{3\\,\\text{log}\\,40}{\\text{log}\\,2} = \\frac{3(1.602060)}{0.301030} = ${tc('r', '15.9658')}`)],
      ['v', 'Comprobación', fd('500 \\cdot 2^{15.9658/3} = 500 \\cdot 2^{5.3219} = 500(40.000) = 20\\,000 \\; \\checkmark')],
      ['r', 'Respuesta', ans('N(t) = 500 · 2^(t/3) · 8000 bacterias a las 12 h · llega a 20 000 en unas 15.97 h.')]
    ] };
  P.log = { tit: 'Logaritmos y sus propiedades', enun: 'a) Calcula log₂ 32. b) Desarrolla log(x²y/z). c) Resuelve 5 · 3ˣ = 120.',
    vis: k => `<div class="w-100">${[['\\text{log}_b(MN) = \\text{log}_b M + \\text{log}_b N', 'Producto'], ['\\text{log}_b\\frac{M}{N} = \\text{log}_b M - \\text{log}_b N', 'Cociente'], ['\\text{log}_b M^n = n\\,\\text{log}_b M', 'Potencia'], ['\\text{log}_b b^x = x', 'Inversa']].map((l, i) => `<div class="ax-ley-f${({ 1: [3], 2: [0, 1, 2], 3: [], 4: [2] }[k] || []).includes(i) ? ' on' : ''}" style="--c:${[K.a, K.b, K.c, K.d][i]}"><span class="ax-ln">${l[1]}</span>${fi(l[0])}</div>`).join('')}</div>`,
    pasos: [
      ['c', 'a) Definición de logaritmo', fd(`\\text{log}_2 32 = y \\iff 2^y = 32 = 2^5 \\Rightarrow ${tc('r', 'y = 5')}`)],
      ['c', 'b) Producto, cociente y potencia', fd(`\\text{log}\\frac{x^2 y}{z} = \\text{log}\\,x^2 + \\text{log}\\,y - \\text{log}\\,z = ${tc('r', '2\\,\\text{log}\\,x + \\text{log}\\,y - \\text{log}\\,z')}`)],
      ['c', 'c) Aislar la potencia', fd('5 \\cdot 3^x = 120 \\Rightarrow 3^x = 24')],
      ['c', 'c) Logaritmo en ambos lados', fd(`x\\,\\text{log}\\,3 = \\text{log}\\,24 \\Rightarrow x = \\frac{\\text{log}\\,24}{\\text{log}\\,3} = \\frac{1.380211}{0.477121} = ${tc('r', '2.8928')}`)],
      ['v', 'Comprobación', fd('5 \\cdot 3^{2.8928} = 5(24.000) = 120 \\; \\checkmark')],
      ['r', 'Respuesta', ans('a) 5 · b) 2 log x + log y − log z · c) x ≈ 2.8928')]
    ] };

  /* ===================== U4 · Círculo unitario y senoides (laboratorios) ===================== */
  lab('cu', { v: { t: 150 }, ctl: [['t', 'ángulo θ', 0, 360, 5, 'd']], fmt: { t: v => v + '°' },
    out: o => {
      const t = o.t, c = Math.cos(t * R), s = Math.sin(t * R), r = 120, cx = 150, cy = 150, X = cx + r * c, Y = cy - r * s, q = t % 90 === 0 ? 'sobre un eje' : 'cuadrante ' + ['I', 'II', 'III', 'IV'][Math.floor(t / 90) % 4], ref = t <= 90 ? t : t <= 180 ? 180 - t : t <= 270 ? t - 180 : 360 - t;
      let sv = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${K.f}" fill-opacity=".06" stroke="#334155" stroke-width="2"/><line x1="10" x2="290" y1="${cy}" y2="${cy}" stroke="#94a3b8"/><line y1="10" y2="290" x1="${cx}" x2="${cx}" stroke="#94a3b8"/>` + (t ? arco(cx, cy, 34, 0, t, 'd', 'd', .3) : '') + `<line x1="${cx}" y1="${cy}" x2="${X}" y2="${Y}" stroke="#0f172a" stroke-width="2.5"/><line x1="${cx}" y1="${cy}" x2="${X}" y2="${cy}" stroke="${K.a}" stroke-width="5"/><line x1="${X}" y1="${cy}" x2="${X}" y2="${Y}" stroke="${K.b}" stroke-width="5"/><circle cx="${X}" cy="${Y}" r="6" fill="${K.r}"/><text x="${X + (c >= 0 ? 8 : -8)}" y="${Y + (s >= 0 ? -8 : 18)}" text-anchor="${c >= 0 ? 'start' : 'end'}" font-size="13" font-weight="800" fill="${K.r}">P(${g(c, 3)}, ${g(s, 3)})</text>` + ['1', '−1'].map((l, i) => `<text x="${i ? cx - r - 4 : cx + r + 4}" y="${cy + 14}" font-size="11" text-anchor="${i ? 'end' : 'start'}" fill="#64748b">${l}</text>`).join('');
      const p = plano({ x0: 0, x1: 2 * PI, y0: -1.3, y1: 1.3, stx: PI / 2, sty: .5, fx: piLab, W: 460, H: 300 }); let w = p.curva(Math.sin, 'g', 1.5) + (t ? p.curva(Math.sin, 'b', 3.5, 0, t * R) : '') + p.seg(t * R, 0, t * R, s, 'b', 2, '4 3') + p.punto(t * R, s, 'r');
      return `<div class="row g-3"><div class="col-md-5"><div class="ax-vis"><svg class="ax-svg" viewBox="-80 0 460 300" role="img" aria-label="Círculo unitario con ángulo de ${t} grados">${sv}</svg></div></div><div class="col-md-7"><div class="ax-vis">${p.svg(w, 'La función seno se obtiene al desenrollar el círculo')}</div></div></div><div class="row g-3 mt-1"><div class="col-lg-6">${fd(`\\theta = ${t}° = ${t} \\cdot \\frac{\\pi}{180} = ${tc('d', fracPi(t))} \\approx ${g(t * R, 4)} \\text{ rad}`)}${fd(`${tc('a', '\\text{cos}\\,\\theta = ' + g(c, 4))} \\qquad ${tc('b', '\\text{sen}\\,\\theta = ' + g(s, 4))}`)}</div><div class="col-lg-6"><div class="tip-box" style="--c:${K.d}"><b>${q}</b>${t % 90 ? `; ángulo de referencia ${ref}°: cos ${t}° = ${c < 0 ? '−' : ''}cos ${ref}° y sen ${t}° = ${s < 0 ? '−' : ''}sen ${ref}°` : ''}.<div class="small mt-1">En el círculo de radio 1, el punto P tiene coordenadas (cos θ, sen θ): el <b style="color:${K.a}">segmento horizontal</b> es el coseno y el <b style="color:${K.b}">vertical</b> es el seno. ${Math.abs(c) > 1e-9 ? `tan θ = sen θ / cos θ = ${g(s / c, 4)}.` : 'tan θ no está definida (cos θ = 0).'}</div></div></div></div>`;
    } });
  lab('sn', { v: { A: 2, B: 1, C: 0, D: 0, f: 's' }, ctl: [['A', 'A (amplitud)', -3, 3, .5, 'a'], ['B', 'B', .5, 3, .5, 'b'], ['C', 'C (en múltiplos de π/4)', -4, 4, 1, 'c'], ['D', 'D (desplazamiento vertical)', -3, 3, .5, 'd']], fmt: { C: v => piLab(v * PI / 4) },
    extra: () => `<div class="d-flex flex-wrap gap-2 my-2">${chip('sn', 'f', 's', 'A sen(Bx + C) + D', true)}${chip('sn', 'f', 'c', 'A cos(Bx + C) + D')}</div>`,
    out: o => {
      const { A, B, D } = o, C = o.C * PI / 4, fn = o.f === 's' ? Math.sin : Math.cos, nm = o.f === 's' ? 'sen' : 'cos', f = x => A * fn(B * x + C) + D, p = plano({ x0: -2 * PI, x1: 2 * PI, y0: -6, y1: 6, stx: PI / 2, sty: 1, fx: piLab });
      const s = p.curva(fn, 'g', 1.5) + p.seg(-2 * PI, D, 2 * PI, D, 'd', 1.5, '6 4') + p.seg(-2 * PI, D + Math.abs(A), 2 * PI, D + Math.abs(A), 'a', 1, '3 4') + p.seg(-2 * PI, D - Math.abs(A), 2 * PI, D - Math.abs(A), 'a', 1, '3 4') + p.curva(f, 'k', 3) + p.seg(-C / B, D, -C / B + 2 * PI / B, D, 'b', 4);
      const per = 2 * PI / B, des = -C / B;
      return `<div class="row g-3"><div class="col-lg-7"><div class="ax-vis">${p.svg(s, 'Senoide')}</div><div class="ax-ley"><span style="--c:${K.g}">y = ${nm} x (referencia)</span><span style="--c:${K.b}">un periodo</span><span style="--c:${K.d}">eje y = D</span></div></div><div class="col-lg-5">${fd(`y = ${A === 1 ? '' : A === -1 ? '-' : tc('a', g(A))}\\,\\text{${nm}}\\left(${B === 1 ? '' : tc('b', g(B))}x${C ? ` ${C < 0 ? '-' : '+'} ` + tc('c', piLab(Math.abs(C))) : ''}\\right)${D ? ` ${D < 0 ? '-' : '+'} ` + tc('d', g(Math.abs(D))) : ''}`)}${tabla(['Elemento', 'Fórmula', 'Valor'], [['Amplitud', '|A|', hc('a', g(Math.abs(A)))], ['Periodo', '2π/B', hc('b', `${g(2 / B, 4)}π ≈ ${g(per, 4)}`)], ['Desfase', '−C/B', hc('c', g(des, 4))], ['Eje', 'y = D', hc('d', g(D))], ['Máximo', 'D + |A|', g(D + Math.abs(A))], ['Mínimo', 'D − |A|', g(D - Math.abs(A))]])}${A < 0 ? '<div class="small text-muted">A &lt; 0 refleja la curva respecto a su eje.</div>' : ''}</div></div>`;
    } });
  P.mar = { tit: 'La marea', enun: 'La altura del agua en un puerto (ficticio) se modela con h(t) = 1.5 sen(πt/6) + 3, en metros, con t en horas desde la medianoche. Encuentra la amplitud, el periodo, las alturas máxima y mínima y cuándo ocurren (en las primeras 12 h), y la altura a las 2:00.',
    vis: k => { const p = plano({ x0: 0, x1: 24, y0: 0, y1: 5, stx: 3, sty: 1 }); let s = p.curva(t => 1.5 * Math.sin(PI * t / 6) + 3, 'k', 3, 0, 24, 'ax-draw') + p.seg(0, 3, 24, 3, 'd', 1.5, '6 4'); if (k >= 2) s += p.seg(0, 3, 12, 3, 'b', 4); if (k >= 3) s += p.punto(3, 4.5, 'r', 'máx (3, 4.5)', 6, -6) + p.punto(9, 1.5, 'r', 'mín (9, 1.5)', 6, 16); if (k >= 4) s += p.punto(2, 4.299, 'a', '(2, 4.299)', -6, -8, 'end'); return p.svg(s, 'Altura de la marea durante 24 horas'); },
    pasos: [
      ['d', 'Identificar A, B, C y D', fd(`h(t) = ${tc('a', '1.5')}\\,\\text{sen}\\left(${tc('b', '\\frac{\\pi}{6}')}t\\right) + ${tc('d', '3')} \\qquad A = 1.5, \\; B = \\frac{\\pi}{6}, \\; C = 0, \\; D = 3`)],
      ['c', 'Amplitud y periodo', fd(`|A| = ${tc('r', '1.5 \\text{ m}')} \\qquad T = \\frac{2\\pi}{B} = \\frac{2\\pi}{\\pi/6} = ${tc('r', '12 \\text{ h}')}`)],
      ['c', 'Máximo y mínimo', fd(`h_{máx} = 3 + 1.5 = ${tc('r', '4.5')} \\text{ cuando } \\frac{\\pi t}{6} = \\frac{\\pi}{2} \\Rightarrow t = 3`) + fd(`h_{mín} = 3 - 1.5 = ${tc('r', '1.5')} \\text{ cuando } \\frac{\\pi t}{6} = \\frac{3\\pi}{2} \\Rightarrow t = 9`)],
      ['c', 'Altura a las 2:00', fd(`h(2) = 1.5\\,\\text{sen}\\frac{\\pi}{3} + 3 = 1.5(0.866025) + 3 = ${tc('r', '4.2990')}`)],
      ['v', 'Comprobación', fd('h(3) = 1.5\\,\\text{sen}\\frac{\\pi}{2} + 3 = 4.5 \\qquad h(9) = 1.5\\,\\text{sen}\\frac{3\\pi}{2} + 3 = 1.5 \\; \\checkmark')],
      ['r', 'Respuesta', ans('Amplitud 1.5 m, periodo 12 h; máximo 4.5 m a las 3:00, mínimo 1.5 m a las 9:00; a las 2:00 la altura es de unos 4.30 m.')]
    ] };

  /* ===================== Fórmulas y teoremas (modal y formulario) ===================== */
  MOTOR.manual = () => [
    { k: 'fun', cat: 'u1', t: 'Función, dominio y rango', c: '#1c7ed6', def: 'Una función asigna a cada elemento del dominio exactamente un elemento del codominio; el rango es el conjunto de valores que toma.', thm: ['Prueba de la recta vertical: una gráfica es función si ninguna recta vertical la corta en más de un punto.'], f: ['f: A \\to B \\qquad y = f(x)'], use: 'Para el dominio, excluye los valores que anulan un denominador o hacen negativo un radicando (índice par).', ex: () => 'f(x) = (2x + 1)/(x − 3): dominio ℝ − {3}.' },
    { k: 'po', cat: 'u1', t: 'Funciones polinomiales', c: '#1c7ed6', def: 'f(x) = aₙxⁿ + … + a₁x + a₀, con dominio en todos los reales.', thm: ['Una función polinomial de grado n tiene a lo más n raíces reales.', 'El signo de aₙ y la paridad de n determinan el comportamiento en los extremos.'], f: ['f(x) = a(x - r_1)(x - r_2)(x - r_3)'], use: 'Entre dos raíces consecutivas el signo de f no cambia: basta un punto de prueba.', ex: () => 'f(x) = (x − 3)(x + 2)(x − 1) = x³ − 2x² − 5x + 6.' },
    { k: 'res', cat: 'u1', t: 'Teoremas del residuo y del factor', c: '#1c7ed6', def: 'Resultados sobre la división de f(x) entre (x − r).', thm: ['Residuo: el residuo de dividir f(x) entre (x − r) es f(r).', 'Factor: (x − r) es factor de f(x) si y solo si f(r) = 0.'], f: ['f(x) = (x - r)\\,q(x) + f(r)'], use: 'La división sintética da el cociente y el residuo con solo los coeficientes.', ex: () => 'f(2) = −4: residuo de dividir entre (x − 2).' },
    { k: 'ra', cat: 'u2', t: 'Funciones racionales', c: '#2f9e44', def: 'Cociente de dos polinomios, f(x) = p(x)/q(x), con q(x) ≠ 0.', thm: ['Asíntota vertical donde q(x) = 0 y p(x) ≠ 0.', 'Asíntota horizontal: grado de p < grado de q → y = 0; grados iguales → cociente de coeficientes principales.'], f: ['f(x) = \\frac{k}{x - h} + v \\qquad x = h, \\; y = v'], use: 'Divide para escribir la función como «constante + residuo/divisor».', ex: () => '(2x + 1)/(x − 3) = 2 + 7/(x − 3): asíntotas x = 3, y = 2.' },
    { k: 'rd', cat: 'u2', t: 'Funciones con radicales', c: '#2f9e44', def: 'Funciones como f(x) = a√(x − h) + k.', thm: ['Con índice par, el radicando debe ser mayor o igual que cero.'], f: ['f(x) = a\\sqrt{x - h} + k \\qquad x \\ge h'], use: 'Para despejar la variable de un radical, aíslalo y eleva al cuadrado; comprueba al final.', ex: () => 'T = 2π√(L/9.8): con T = 3 s, L ≈ 2.2341 m.' },
    { k: 'ex', cat: 'u3', t: 'Función exponencial', c: '#7048e8', def: 'f(x) = a · bˣ con b > 0, b ≠ 1.', thm: ['Si b > 1 hay crecimiento; si 0 < b < 1, decaimiento.', 'Dominio ℝ, rango y > 0 (con a > 0), asíntota y = 0.'], f: ['N(t) = N_0 \\cdot b^{t/T} \\qquad f(x) = e^x, \\; e \\approx 2.71828'], use: 'T es el tiempo que tarda en multiplicarse por b.', ex: () => 'N(t) = 500 · 2^(t/3): N(12) = 8000.' },
    { k: 'log', cat: 'u3', t: 'Logaritmos y sus propiedades', c: '#7048e8', def: 'log_b x = y significa b^y = x (x > 0, b > 0, b ≠ 1).', thm: ['La función logarítmica es la inversa de la exponencial: log_b(bˣ) = x y b^(log_b x) = x.'], f: ['\\text{log}_b(MN) = \\text{log}_b M + \\text{log}_b N \\qquad \\text{log}_b\\frac{M}{N} = \\text{log}_b M - \\text{log}_b N', '\\text{log}_b M^n = n\\,\\text{log}_b M \\qquad \\text{log}_b x = \\frac{\\text{log}\\,x}{\\text{log}\\,b}'], use: 'Para despejar un exponente, aplica logaritmo en ambos lados.', ex: () => '5 · 3ˣ = 120 → x = log 24 / log 3 ≈ 2.8928.' },
    { k: 'cu', cat: 'u4', t: 'Círculo unitario y radianes', c: '#c2255c', def: 'En el círculo de radio 1, el punto del ángulo θ es (cos θ, sen θ). Un radián es el ángulo que subtiende un arco igual al radio.', thm: ['sen²θ + cos²θ = 1 para todo θ.', 'El signo de seno y coseno depende del cuadrante.'], f: ['\\theta_{rad} = \\theta° \\cdot \\frac{\\pi}{180} \\qquad 180° = \\pi \\text{ rad}'], use: 'Para cualquier ángulo, usa el ángulo de referencia y el signo del cuadrante.', ex: () => '150° = 5π/6; cos 150° = −√3/2 ≈ −0.8660; sen 150° = 1/2.' },
    { k: 'sn', cat: 'u4', t: 'Funciones senoidales', c: '#c2255c', def: 'y = A sen(Bx + C) + D y y = A cos(Bx + C) + D modelan fenómenos periódicos.', thm: ['Amplitud |A|, periodo 2π/B, desfase −C/B, eje y = D.'], f: ['T = \\frac{2\\pi}{B} \\qquad y_{máx} = D + |A| \\qquad y_{mín} = D - |A|'], use: 'Identifica primero A, B, C y D comparando con la forma general.', ex: () => 'h(t) = 1.5 sen(πt/6) + 3: amplitud 1.5, periodo 12 h.' }
  ];
})();
