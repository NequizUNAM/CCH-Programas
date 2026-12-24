/* Est II 1.1 · Valor esperado y juego justo (Tema IV del Cuaderno de Estadística 2) · checklist.json, verificación 61.
   Banco de problemas 15–32 con paso a paso (resultados verificados con código) y simulador de la martingala.
   Depende de fdp.js (función global math() que dibuja las fórmulas $…$). */
(function () {
  'use strict';
  /* arranca después del math(document.body) de fdp.js (DOMContentLoaded), para que el $ del dinero no se lea como fórmula */
  function init() {
  const root = document.getElementById('jj-app');
  if (!root) return;
  const $ = (s, el) => (el || document).querySelector(s);
  const render = el => { try { if (typeof math === 'function') math(el); } catch (e) { /* sin fórmulas */ }
    /* el dinero se escribe con § para no chocar con los delimitadores $…$ y aquí se convierte en $ */
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) if (n.nodeValue.includes('§')) n.nodeValue = n.nodeValue.replace(/§/g, '$'); };

  /* ---------- fracciones exactas ---------- */
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const Fr = (n, d = 1) => { if (d < 0) { n = -n; d = -d; } const k = gcd(n, d); return { n: n / k, d: d / k }; };
  const fadd = (a, b) => Fr(a.n * b.d + b.n * a.d, a.d * b.d);
  const fmul = (a, b) => Fr(a.n * b.n, a.d * b.d);
  const fsub = (a, b) => fadd(a, Fr(-b.n, b.d));
  const fval = f => f.n / f.d;
  const tx = f => f.d === 1 ? String(f.n) : (f.n < 0 ? '-' : '') + `\\frac{${Math.abs(f.n)}}{${f.d}}`;
  const nfmt = (x, dmax = 4) => { const r = Math.round(x * 10 ** dmax) / 10 ** dmax; return r.toLocaleString('es-MX', { maximumFractionDigits: dmax }); };
  const money = x => (x < 0 ? '−' : '') + '§' + Math.abs(x).toLocaleString('es-MX', { minimumFractionDigits: Number.isInteger(Math.round(x * 100) / 100) ? 0 : 2, maximumFractionDigits: 2 });
  const sgn = x => x < 0 ? `(${x})` : String(x);

  /* tabla g(x) · P(x) · g(x)P(x) con fila Σ; rows: [g, num, den, etiquetaP?] */
  function tablaG(rows, o = {}) {
    let sp = Fr(0), se = Fr(0);
    const tr = rows.map(([g, n, d, lab]) => { const p = Fr(n, d), gp = fmul(Fr(g), p); sp = fadd(sp, p); se = fadd(se, gp);
      const dec = d !== 1 && /^10+$/.test(String(d));
      return `<tr><td><b>${g.toLocaleString('es-MX')}</b></td><td>${lab || (dec ? nfmt(n / d) : `${n}/${d}`)}</td><td>${dec ? nfmt(g * n / d, 2) : `${(g * n).toLocaleString('es-MX')}/${d}`}</td></tr>`; }).join('');
    return { html: `<table class="ntb ft jj-t"><tr><th>${o.x || 'g(x)'}</th><th>P(x)</th><th>${o.x || 'g(x)'} · P(x)</th></tr>${tr}<tr class="jj-sum"><td>Σ</td><td>${tx(sp) === '1' ? '1' : tx(sp)}</td><td>${nfmt(fval(se), 4)}</td></tr></table>`, E: se, S: sp };
  }
  /* tabla de FDP con x·P y x²·P para μ, σ², σ */
  function tablaX(rows) {
    let sp = Fr(0), e = Fr(0), e2 = Fr(0);
    const tr = rows.map(([x, n, d]) => { const p = Fr(n, d), xp = fmul(Fr(x), p), x2p = fmul(Fr(x * x), p); sp = fadd(sp, p); e = fadd(e, xp); e2 = fadd(e2, x2p);
      return `<tr><td><b>${x}</b></td><td>$${tx(p)}$</td><td>$${tx(xp)}$</td><td>$${tx(x2p)}$</td></tr>`; }).join('');
    const V = fsub(e2, fmul(e, e));
    return { html: `<table class="ntb ft jj-t"><tr><th>x</th><th>P(x)</th><th>x · P(x)</th><th>x² · P(x)</th></tr>${tr}<tr class="jj-sum"><td>Σ</td><td>$${tx(sp)}$</td><td>$${tx(e)}$</td><td>$${tx(e2)}$</td></tr></table>`, E: e, E2: e2, V, S: sp };
  }
  const veredicto = E => E > 1e-9 ? '<span class="jj-v ok">E &gt; 0: conviene</span>' : E < -1e-9 ? '<span class="jj-v bad">E &lt; 0: no conviene</span>' : '<span class="jj-v fair">E = 0: juego justo</span>';

  /* ---------- banco 15–32 (enunciados del cuaderno; resultados verificados) ---------- */
  const P = [];
  const add = o => P.push(o);

  add({ n: '15', ico: '🎲', tit: 'Juan con suerte', enun: 'Se tiran <b>3 dados</b> y el apostador juega a que sale un «5». Si sale un 5 en cualquiera de los tres dados gana §1,000; si salen dos 5 gana §2,000 y si salen tres 5 gana §3,000. Si no aparece ningún 5 pierde §1,000. Sea <b>X = ganancia del apostador</b>. Determina el valor esperado del juego. <i>Antes de resolver: ¿tú apostarías?</i>',
    build() { const t = tablaG([[-1000, 125, 216], [1000, 75, 216], [2000, 15, 216], [3000, 1, 216]]);
      return [['d', 'Probabilidades (binomial, n = 3, p = 1/6)', 'Cada dado: $P(5)=\\frac{1}{6}$ y $P(\\text{no }5)=\\frac{5}{6}$. Ningún 5: $\\left(\\frac{5}{6}\\right)^3=\\frac{125}{216}$; un 5: $3\\cdot\\frac{1}{6}\\cdot\\frac{25}{36}=\\frac{75}{216}$; dos 5: $3\\cdot\\frac{1}{36}\\cdot\\frac{5}{6}=\\frac{15}{216}$; tres 5: $\\frac{1}{216}$.'],
        ['f', 'Modelo', '$$E(X)=\\sum_{i=1}^{k} g(x_i)\\,P(x_i)$$ donde g(x) es el valor en dinero de cada resultado y k el número de valores distintos.'],
        ['c', 'Tabla', t.html], ['c', 'Sumar', `$$E(X)=\\frac{-125000+75000+30000+3000}{216}=\\frac{-17000}{216}\\approx ${nfmt(fval(t.E), 2)}$$`],
        ['r', 'Respuesta', `E(X) ≈ <b>${money(Math.round(fval(t.E) * 100) / 100)}</b> por juego. ${veredicto(fval(t.E))}: a la larga el apostador pierde unos §78.70 por partida.`]]; } });

  add({ n: '16 (1)', ico: '🎟️', tit: 'Rifa de 100 boletos', enun: 'Una rifa consta de <b>100 boletos</b> de §30.00 cada uno. Premios: uno de §1,000.00, cinco de §200.00 y diez de §50.00. Calcula el valor esperado para una persona que compra a) un boleto, b) cinco boletos, c) cien boletos. Sea <b>X = ganancia neta del comprador</b>.',
    build() { const t = tablaG([[0, 84, 100], [50, 10, 100], [200, 5, 100], [1000, 1, 100]], { x: 'premio' });
      return [['d', 'Datos', '100 boletos: 1 gana §1,000, 5 ganan §200, 10 ganan §50 y 84 no ganan. Cada boleto cuesta §30.'],
        ['c', 'Premio esperado de un boleto', t.html + `<div class="small">Premio esperado = ${money(fval(t.E))}.</div>`],
        ['c', 'Restar el costo', '$E(X)=25-30=-5$ por boleto.'],
        ['r', 'Respuesta', `a) <b>−§5</b> · b) $5\\cdot(-5)=$ <b>−§25</b> · c) $100\\cdot(-5)=$ <b>−§500</b> (compra todos los boletos: cobra §2,500 en premios y pagó §3,000). ${veredicto(-5)}.`]]; },
    nota: { dice: 'En la tabla, P(§1,000) = 1/1000', debe: 'P(§1,000) = 1/100', porque: 'Es 1 boleto premiado de 100; con 1/100 las probabilidades suman 1 y el premio esperado es 2500/100 = §25.' } });

  add({ n: '16 (2)', ico: '🛋️', tit: 'Rifa de 1000 boletos', enun: 'Premios: dos refrigeradores de §20,750, dos salas de §18,500 c/u, dos comedores de §15,000 y diez juegos de cubiertos de §500 c/u. La rifa consta de <b>1000 boletos</b> de §150 cada uno. ¿Cuál es el valor esperado para una persona que compra <b>4 boletos</b>? Sea <b>X = ganancia neta del comprador</b>.',
    build() { const t = tablaG([[0, 984, 1000], [500, 10, 1000], [15000, 2, 1000], [18500, 2, 1000], [20750, 2, 1000]], { x: 'premio' });
      return [['c', 'Tabla por boleto', t.html], ['c', 'Premio esperado y costo', `$\\frac{113500}{1000}=113.5$, así que $E(X)=113.5-150=-36.5$ por boleto.`],
        ['r', 'Respuesta', `Con 4 boletos: $4\\cdot(-36.5)=$ <b>−§146</b>. ${veredicto(-1)}: en promedio pierde §146.`]]; } });

  add({ n: '17', ico: '🔵', tit: 'Pelotas: ¿cuánto pagar?', enun: 'Una caja contiene 3 pelotas azules, 2 blancas y 5 rojas. Se saca una al azar: azul recibe §60, blanca recibe §80 y roja no recibe nada. ¿Cuánto debe pagar por participar para que sea un <b>juego justo</b>? Sea <b>X = lo que recibe el jugador</b>.',
    build() { const t = tablaG([[0, 5, 10], [60, 3, 10], [80, 2, 10]]);
      return [['c', 'Lo que espera recibir', t.html + '$$E=\\frac{180+160}{10}=\\frac{340}{10}=34$$'], ['f', 'Juego justo', 'Es justo cuando lo que paga es igual a lo que espera recibir: $E(\\text{ganancia})=34-c=0$.'],
        ['r', 'Respuesta', 'Debe pagar <b>§34</b>. Si paga más de §34 (por ejemplo §40) pierde en promedio; si paga menos de §34 el juego le favorece. Solo con §34 exactos es justo.']]; },
    nota: { dice: '«Si paga 40 ya pierde, si es menos a 34 es justo»', debe: '«Si paga más de §34 pierde en promedio; si paga menos de §34 gana en promedio; solo con §34 es justo»', porque: 'Juego justo significa E = 0, y eso ocurre solo con un pago de exactamente §34.' } });

  add({ n: '18', ico: '🪙', tit: 'Tres monedas (ley de la goma)', enun: 'Una persona recibe §30 si aparece un águila, §60 si aparecen dos y §90 si aparecen tres. Se lanzan tres monedas. ¿Cuánto debe pagar cuando aparecen <b>3 soles</b> (la única forma de perder) para que el juego sea justo? Sea <b>X = ganancia del jugador</b>.',
    build() { return [['d', 'Probabilidades', '1 águila: $\\frac{3}{8}$ · 2 águilas: $\\frac{3}{8}$ · 3 águilas: $\\frac{1}{8}$ · 3 soles: $\\frac{1}{8}$.'],
      ['f', 'Ley de la goma', 'Se pone la incógnita x en lugar de lo que se paga y se iguala la esperanza a 0: $$\\frac{x}{8}+\\frac{90}{8}+\\frac{180}{8}+\\frac{90}{8}=0$$'],
      ['c', 'Despejar', '$x+360=0\\;\\Rightarrow\\;x=-360$'], ['r', 'Respuesta', 'Debe pagar <b>§360</b> cuando salen 3 soles.']]; } });

  add({ n: '19', ico: '⛏️', tit: 'Mina de oro', enun: 'Una inversión de 2,000 dólares en una mina de oro puede redituar 20,000 dólares si se encuentra oro, o perder la inversión si no se encuentra. La probabilidad de éxito es 0.1. Sea <b>X = ganancia del inversionista</b>. Determina la ganancia esperada.',
    build() { const t = tablaG([[-2000, 9, 10], [20000, 1, 10]]);
      return [['c', 'Tabla (20,000 como ganancia neta)', t.html], ['c', 'Sumar', '$E=-1800+2000=200$'],
        ['v', 'Otra lectura', 'Si los 20,000 dólares incluyen la inversión recuperada, la ganancia neta es 18,000: $E=0.1\\cdot 18000-0.9\\cdot 2000=0$ (juego justo).'],
        ['r', 'Respuesta', `<b>200 dólares</b> (con 20,000 como ganancia). ${veredicto(200)}: le conviene la inversión.`]]; },
    nota: { dice: 'g(x) = 20,000 si encuentra oro', debe: 'Aclarar si 20,000 es la ganancia neta o el total que regresa', porque: 'Si 20,000 incluye los 2,000 invertidos, la ganancia neta es 18,000 y E = 0 en lugar de 200.' } });

  add({ n: '20', ico: '☂️', tit: 'Vendedor de paraguas', enun: 'Si llueve, un vendedor de paraguas puede esperar ganar §10,500 por día; si no llueve, espera perder §200. La probabilidad de que llueva es 0.4. Sea <b>X = ganancia diaria</b>. ¿Cuál es su esperanza matemática?',
    build() { const t = tablaG([[10500, 4, 10], [-200, 6, 10]]);
      return [['d', 'Datos', 'Llueve: g = 10,500 con P = 0.4. No llueve: g = −200 con P = 1 − 0.4 = 0.6.'], ['c', 'Tabla', t.html], ['c', 'Sumar', '$E=4200-120=4080$'],
        ['r', 'Respuesta', `E(X) = <b>§4,080</b> por día. ${veredicto(1)}. (En la vida real hay que restar comida, transporte y renta.)`]]; },
    nota: { dice: 'Tabla: −200 con 0.4 y 10,500 con 0.6; E = 6,220', debe: '10,500 con 0.4 (llueve) y −200 con 0.6; E = 4,080', porque: 'El enunciado dice que la probabilidad de que llueva es 0.4: ganar §10,500 va con 0.4.' } });

  add({ n: '21', ico: '🧥', tit: 'Vendedor de suéteres', enun: 'Un vendedor de suéteres gana §7,500 en día frío, §4,000 si llueve y §700 en día de calor, con probabilidades 0.2, 0.3 y 0.5. Sea <b>X = ganancia del día</b>. Determina el valor esperado.',
    build() { const t = tablaG([[700, 5, 10], [4000, 3, 10], [7500, 2, 10]]);
      return [['c', 'Tabla', t.html], ['r', 'Respuesta', `E(X) = 350 + 1,200 + 1,500 = <b>§3,050</b> por día. ${veredicto(1)}.`]]; } });

  add({ n: '22', ico: '🏎️', tit: 'Carrera de autos', enun: 'Corren 4 autos. El auto de un ingeniero queda 1.º con probabilidad 0.4, 2.º con 0.3, 3.º con 0.2 y último con 0.1. Gana §24,000, §18,000, §13,500 o §9,000 según el lugar. ¿Cuál es la esperanza matemática si debe pagar §14,000 por participar? Sea <b>X = ganancia neta del ingeniero</b>.',
    build() { const t = tablaG([[9000, 1, 10], [13500, 2, 10], [18000, 3, 10], [24000, 4, 10]]);
      return [['c', 'Premio esperado', t.html], ['c', 'Restar la inscripción', '$E=18600-14000=4600$'], ['r', 'Respuesta', `E(X) = <b>§4,600</b>. ${veredicto(1)}: le conviene participar.`]]; } });

  add({ n: '23', ico: '🚗', tit: '¿Poner el anuncio?', enun: 'El dueño de un automóvil piensa venderlo en §25,000 y considera gastar §1,000 en un anuncio. Si no lo vende, se lo cede a un amigo en §22,000. Con anuncio, la probabilidad de venderlo es 0.9. Sea <b>X = lo que obtiene por el auto</b> (menos el anuncio, si lo pone). ¿Debe poner el anuncio?',
    build() { const t = tablaG([[25000, 9, 10], [22000, 1, 10]]);
      return [['d', 'Dos opciones', 'Sin anuncio no hay venta al público: se lo cede al amigo con seguridad y recibe <b>§22,000</b>.'], ['c', 'Con anuncio', t.html + '$$E=24700-1000=23700$$'],
        ['v', 'Comparar', '$23700>22000$: el anuncio aumenta lo esperado en §1,700.'], ['r', 'Respuesta', 'Sí: con anuncio espera <b>§23,700</b> contra <b>§22,000</b> sin anuncio.']]; },
    nota: { dice: 'Sin anuncio: 22,000 y 25,000 con probabilidad 0.5 cada uno (E = 23,500)', debe: 'Sin anuncio: 22,000 con seguridad', porque: 'El enunciado no da una probabilidad de 0.5 para vender sin anuncio: si no lo anuncia, se lo cede al amigo en §22,000.' } });

  add({ n: '24', ico: '🌧️', tit: 'Seguro contra lluvia', enun: 'Un promotor deportivo gana §10,000 netos si no llueve y solo §2,000 si llueve. Una póliza que paga §7,000 le cuesta §3,000. Determina la probabilidad P de lluvia para que su esperanza sea la misma con o sin seguro. Sea <b>X = ganancia neta del promotor</b>.',
    build() { return [['d', 'Ganancias con seguro', 'No llueve: $10000-3000=7000$. Llueve: $2000+7000-3000=6000$.'],
      ['f', 'Esperanzas', 'Sin seguro: $E_1=10000(1-P)+2000P=10000-8000P$. Con seguro: $E_2=7000(1-P)+6000P=7000-1000P$.'],
      ['c', 'Igualar', '$10000-8000P=7000-1000P\\;\\Rightarrow\\;3000=7000P\\;\\Rightarrow\\;P=\\frac{3}{7}$'],
      ['v', 'Comprobar', 'Con $P=\\frac{3}{7}$: $E_1=10000-\\frac{24000}{7}=\\frac{46000}{7}$ y $E_2=7000-\\frac{3000}{7}=\\frac{46000}{7}$ ✓'],
      ['r', 'Respuesta', '<b>P = 3/7 ≈ 0.4286</b>. Si la probabilidad de lluvia es mayor, conviene asegurarse.']]; } });

  add({ n: '25', ico: '📊', tit: 'Varianza de una FDP', enun: 'Dada la FDP <b>X</b> = 3, 4, 5, 6, 7, 8, 9 con P(X) = 0.08, 0.14, 0.22, 0.30, 0.14, 0.08, 0.04, calcula σ² y σ.',
    build() { const r = [[3, 8, 100], [4, 14, 100], [5, 22, 100], [6, 30, 100], [7, 14, 100], [8, 8, 100], [9, 4, 100]], t = tablaX(r);
      return [['c', 'Tabla', t.html], ['c', 'Media y E(X²)', `$\\mu=${nfmt(fval(t.E))}$ y $E(X^2)=${nfmt(fval(t.E2))}$.`],
        ['c', 'Varianza', `$$\\sigma^2=E(X^2)-\\mu^2=34.48-5.68^2=34.48-32.2624=${nfmt(fval(t.V))}$$`],
        ['r', 'Respuesta', `σ² = <b>${nfmt(fval(t.V))}</b> y σ = √2.2176 ≈ <b>${nfmt(Math.sqrt(fval(t.V)))}</b>.`]]; } });

  add({ n: '26', ico: '🧬', tit: 'Alumnos de Biología', enun: 'De 10 alumnos, 6 están inscritos en Biología, 3 en Química y 1 en Física. Se escogen dos sin reemplazamiento. Sea <b>X = número de alumnos de Biología</b>. Calcula la varianza de la FDP.',
    build() { const t = tablaX([[0, 6, 45], [1, 24, 45], [2, 15, 45]]);
      return [['d', 'Casos', '$\\binom{10}{2}=45$ pares. X = 0: $\\binom{4}{2}=6$; X = 1: $6\\cdot 4=24$; X = 2: $\\binom{6}{2}=15$.'], ['c', 'Tabla', t.html],
        ['c', 'Varianza', `$$\\sigma^2=${tx(t.E2)}-\\left(${tx(t.E)}\\right)^2=${tx(t.V)}\\approx ${nfmt(fval(t.V))}$$`],
        ['r', 'Respuesta', `σ² = <b>32/75 ≈ ${nfmt(fval(t.V))}</b> (μ = 6/5 = 1.2).`]]; } });

  add({ n: '27', ico: '🌻', tit: 'Semillas de cártamo', enun: 'Una bolsa tiene 5 semillas de girasol y 4 de cártamo. Se sacan 3 al azar sin reemplazamiento. Sea <b>X = número de semillas de cártamo</b>. Construye la gráfica de la FDP acumulada.',
    build() { return [['d', 'Casos', '$\\binom{9}{3}=84$. X = 0: $\\binom{5}{3}=10$; X = 1: $4\\cdot\\binom{5}{2}=40$; X = 2: $\\binom{4}{2}\\cdot 5=30$; X = 3: $\\binom{4}{3}=4$.'],
      ['c', 'FDP y acumulada', '<table class="ntb ft jj-t"><tr><th>x</th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>P(x)</td><td>10/84</td><td>40/84</td><td>30/84</td><td>4/84</td></tr><tr><td>F(x)</td><td>10/84</td><td>50/84</td><td>80/84</td><td>1</td></tr></table>'],
      ['r', 'Respuesta', 'F(x) = 0 si x &lt; 0; <b>5/42</b> si 0 ≤ x &lt; 1; <b>25/42</b> si 1 ≤ x &lt; 2; <b>20/21</b> si 2 ≤ x &lt; 3; <b>1</b> si x ≥ 3 (gráfica escalonada).']]; } });

  add({ n: '28', ico: '📚', tit: 'Materias aprobadas', enun: 'Un alumno aprueba Biología con probabilidad 2/3, Estadística con 3/5 y Filosofía con 3/4 (independientes). Construye la FDP de <b>X = número de materias aprobadas</b>.',
    build() { return [['d', 'Ocho caminos', 'Se multiplican las probabilidades de cada rama (aprobar o no cada materia), con $\\frac{1}{3}$, $\\frac{2}{5}$ y $\\frac{1}{4}$ para reprobar.'],
      ['c', 'Agrupar', 'X = 0: $\\frac{1}{3}\\cdot\\frac{2}{5}\\cdot\\frac{1}{4}=\\frac{2}{60}$ · X = 1: $\\frac{4+3+6}{60}=\\frac{13}{60}$ · X = 2: $\\frac{6+12+9}{60}=\\frac{27}{60}$ · X = 3: $\\frac{2}{3}\\cdot\\frac{3}{5}\\cdot\\frac{3}{4}=\\frac{18}{60}$'],
      ['v', 'Suma', '$\\frac{2+13+27+18}{60}=1$ ✓'],
      ['r', 'Respuesta', 'P(0) = <b>1/30</b>, P(1) = <b>13/60</b>, P(2) = <b>9/20</b>, P(3) = <b>3/10</b>. Además μ = 2/3 + 3/5 + 3/4 = 121/60 ≈ 2.02 materias.']]; } });

  add({ n: '29', ico: '🔑', tit: 'Llavero con 4 llaves', enun: 'Un llavero tiene 4 llaves idénticas en apariencia; solo una abre. A oscuras, una persona prueba cada una (sin repetir) hasta encontrarla. Calcula σ de <b>X = número de llaves que prueba</b>.',
    build() { const t = tablaX([[1, 1, 4], [2, 1, 4], [3, 1, 4], [4, 1, 4]]);
      return [['d', 'Cada posición es igual de probable', 'P(1.ª) = 1/4; P(2.ª) = 3/4 · 1/3 = 1/4; P(3.ª) = 3/4 · 2/3 · 1/2 = 1/4; P(4.ª) = 1/4.'], ['c', 'Tabla', t.html],
        ['c', 'Varianza', `$$\\sigma^2=\\frac{30}{4}-\\left(\\frac{5}{2}\\right)^2=\\frac{5}{4}$$`], ['r', 'Respuesta', `σ = √1.25 ≈ <b>${nfmt(Math.sqrt(1.25))}</b> llaves (μ = 2.5).`]]; } });

  add({ n: '30', ico: '🪙', tit: 'Moneda hasta 3 veces', enun: 'Se lanza una moneda hasta un máximo de 3 veces; el juego termina cuando aparece la cara elegida. Si aparece en el 1.º lanzamiento gana §100, en el 2.º gana §50 y en el 3.º pierde §25. ¿Cuánto debe pagar si no aparece la cara para que el juego sea justo? Sea <b>X = ganancia del jugador</b>.',
    build() { return [['d', 'Probabilidades', '1.º: $\\frac{1}{2}$ · 2.º: $\\frac{1}{4}$ · 3.º: $\\frac{1}{8}$ · nunca: $\\frac{1}{8}$.'],
      ['f', 'Ley de la goma', '$$100\\cdot\\frac{1}{2}+50\\cdot\\frac{1}{4}-25\\cdot\\frac{1}{8}-x\\cdot\\frac{1}{8}=0$$'],
      ['c', 'Despejar', '$50+12.5-3.125=\\frac{x}{8}\\;\\Rightarrow\\;\\frac{x}{8}=59.375\\;\\Rightarrow\\;x=475$'],
      ['r', 'Respuesta', 'Debe pagar <b>§475</b> si no aparece la cara.']]; } });

  add({ n: '31', ico: '🎯', tit: 'Tiro al blanco', enun: 'La probabilidad de dar en el blanco es 1/4 y se lanza hasta 3 veces. Acertar en el 1.º intento gana §150, en el 2.º gana §80, en el 3.º pierde §30 y si no acierta paga §20. Sea <b>X = ganancia del tirador</b>. Calcula el valor esperado.',
    build() { const t = tablaG([[150, 16, 64, '1/4 = 16/64'], [80, 12, 64, '3/16 = 12/64'], [-30, 9, 64], [-20, 27, 64]]);
      return [['d', 'Ramas', '1.º: $\\frac{1}{4}$ · 2.º: $\\frac{3}{4}\\cdot\\frac{1}{4}=\\frac{3}{16}$ · 3.º: $\\left(\\frac{3}{4}\\right)^2\\frac{1}{4}=\\frac{9}{64}$ · ninguno: $\\left(\\frac{3}{4}\\right)^3=\\frac{27}{64}$.'],
        ['c', 'Tabla con denominador 64', t.html], ['c', 'Sumar', '$$E=\\frac{2400+960-270-540}{64}$$$$=\\frac{2550}{64}\\approx 39.84$$'],
        ['r', 'Respuesta', `E(X) ≈ <b>§39.84</b>. ${veredicto(1)}.`]]; },
    nota: { dice: 'E = 2550/60 = 42.50', debe: 'E = 2550/64 ≈ 39.84', porque: 'El denominador común es 64, no 60.' } });

  add({ n: '32', ico: '🏀', tit: 'Torneo de básquet', enun: 'Los equipos A y B juegan un torneo: gana el primero que gane <b>dos juegos consecutivos o un total de tres</b>. Cada equipo gana un juego con probabilidad 1/2. Construye la FDP de <b>X = número de juegos jugados</b>.',
    build() { const t = tablaX([[2, 1, 2], [3, 1, 4], [4, 1, 8], [5, 1, 8]]);
      return [['d', 'Secuencias que terminan', 'X = 2: AA, BB · X = 3: ABB, BAA · X = 4: ABAA, BABB · X = 5: ABABA, ABABB, BABAB, BABAA (en el 5.º juego siempre termina).'],
        ['c', 'Probabilidades', 'Cada secuencia de n juegos vale $\\left(\\frac{1}{2}\\right)^n$: P(2) = 2/4, P(3) = 2/8, P(4) = 2/16, P(5) = 4/32.'], ['c', 'FDP', t.html],
        ['r', 'Respuesta', `P(2) = <b>1/2</b>, P(3) = <b>1/4</b>, P(4) = <b>1/8</b>, P(5) = <b>1/8</b>; μ = 23/8 ≈ ${nfmt(fval(t.E), 3)} juegos.`]]; } });

  const S = { i: 0, st: 1 };
  const KC = { f: 'jj-f', d: 'jj-d', c: 'jj-c', v: 'jj-v2', r: 'jj-r' };
  function drawList() {
    $('#jj-list', root).innerHTML = P.map((p, i) => `<button type="button" class="exb${i === S.i ? ' on' : ''}" data-i="${i}" aria-pressed="${i === S.i}"><span class="exn">${p.n}</span><span class="exi" aria-hidden="true">${p.ico}</span><span class="ext">${p.tit}</span></button>`).join('');
  }
  function drawProb() {
    const p = P[S.i], steps = p.build(), n = steps.length, st = Math.min(S.st, n);
    const nota = p.nota ? `<details class="jj-nota"><summary><i class="bi bi-pencil-square me-1"></i>Nota de revisión del cuaderno</summary><div><b>Dice:</b> ${p.nota.dice}<br><b>Debe decir:</b> ${p.nota.debe}<br><b>Por qué:</b> ${p.nota.porque}</div></details>` : '';
    const box = $('#jj-prob', root);
    box.innerHTML = `<div class="jj-enun"><span class="badge text-bg-dark me-1">Ej. ${p.n} del cuaderno</span>${p.enun}</div>${nota}
      <div class="jj-steps">${steps.slice(0, st).map((s, k) => `<div class="stp jj-stp ${KC[s[0]]}${k === st - 1 ? ' fresh' : ''}"><div class="sh"><span class="sn">${s[0] === 'r' ? '✓' : k + 1}</span>${s[1]}</div><div>${s[2]}</div></div>`).join('')}</div>
      <div class="d-flex flex-wrap gap-2 mt-2"><button type="button" class="btn btn-sm btn-dark rounded-pill" data-a="sig" ${st >= n ? 'disabled' : ''}><i class="bi bi-skip-forward-fill me-1"></i>Siguiente paso (${st}/${n})</button><button type="button" class="btn btn-sm btn-outline-dark rounded-pill" data-a="todo" ${st >= n ? 'disabled' : ''}>Mostrar todo</button><button type="button" class="btn btn-sm btn-outline-secondary rounded-pill" data-a="rei">Reiniciar</button></div>`;
    render(box);
  }
  root.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !root.contains(b)) return;
    if (b.dataset.i !== undefined) { S.i = +b.dataset.i; S.st = 1; drawList(); drawProb(); return; }
    if (b.dataset.a === 'sig') { S.st++; drawProb(); } else if (b.dataset.a === 'todo') { S.st = 99; drawProb(); } else if (b.dataset.a === 'rei') { S.st = 1; drawProb(); }
  });
  drawList(); drawProb();

  /* ---------- simulador de la martingala ---------- */
  const mg = document.getElementById('mg-app');
  if (!mg) return;
  const G = { cap: 0, bet: 0, racha: 0, hist: [], series: 0, ganadas: 0, perdidas: 0, ronda: 0, quiebra: false };
  const cfg = () => ({ C: Math.max(1, +$('#mg-cap', mg).value || 1000), b: Math.max(1, +$('#mg-base', mg).value || 10), L: Math.max(1, +$('#mg-lim', mg).value || 500), p: +$('#mg-p', mg).value });
  function teoria() {
    const { C, b, L, p } = cfg(), q = 1 - p; let k = 0;
    while (b * 2 ** k <= L && b * (2 ** (k + 1) - 1) <= C) k++;
    const pq = q ** k, perd = b * (2 ** k - 1), E = b * (1 - pq) - perd * pq;
    $('#mg-teo', mg).innerHTML = `<div class="jj-kpis"><span class="kpi" style="--c:#1c7ed6"><span class="kl">pérdidas seguidas que aguantas</span><span class="kv">${k}</span></span><span class="kpi" style="--c:#2f9e44"><span class="kl">si ganas la serie ganas</span><span class="kv">${money(b)}</span></span><span class="kpi" style="--c:#e03131"><span class="kl">si pierdes ${k} seguidas pierdes</span><span class="kv">${money(perd)}</span></span><span class="kpi" style="--c:#7048e8"><span class="kl">P(perder la serie) = q<sup>${k}</sup></span><span class="kv">${pq < 0.001 ? pq.toExponential(2) : nfmt(pq, 4)}</span></span><span class="kpi" style="--c:#e03131"><span class="kl">E por serie</span><span class="kv">${money(Math.round(E * 100) / 100)}</span></span></div>
      <div class="small mt-1">$E=b\\,(1-q^{k})-b\\,(2^{k}-1)\\,q^{k}$. ${Math.abs(p - 0.5) < 1e-9 ? 'Con una moneda justa sale <b>E = 0</b>: la martingala no cambia el valor esperado, solo cambia muchas ganancias pequeñas por una pérdida rara pero enorme.' : 'Con la ruleta (p &lt; 1/2) sale <b>E &lt; 0</b>: doblar la apuesta no vence la ventaja de la casa.'}</div>`;
    render($('#mg-teo', mg));
  }
  function reset() { const { C, b } = cfg(); Object.assign(G, { cap: C, bet: b, racha: 0, hist: [{ r: 0, c: C }], series: 0, ganadas: 0, perdidas: 0, ronda: 0, quiebra: false, log: [] }); draw(); teoria(); }
  function jugar1() {
    const { b, L, p } = cfg();
    if (G.quiebra) return false;
    if (G.bet > G.cap || G.bet > L) { G.perdidas++; G.series++; G.log.push({ t: 'x', m: G.bet }); G.bet = b; G.racha = 0; if (G.bet > G.cap) { G.quiebra = true; return false; } }
    const gana = Math.random() < p; G.ronda++;
    if (gana) { G.cap += G.bet; G.log.push({ t: 'w', m: G.bet }); G.series++; G.ganadas++; G.bet = b; G.racha = 0; }
    else { G.cap -= G.bet; G.log.push({ t: 'l', m: G.bet }); G.racha++; G.bet *= 2; }
    G.hist.push({ r: G.ronda, c: G.cap }); if (G.cap < b) G.quiebra = true; return !G.quiebra;
  }
  function serie() { const s0 = G.series; let g = 0; while (G.series === s0 && !G.quiebra && g++ < 60) jugar1(); draw(); }
  function rondas(n) { for (let i = 0; i < n && jugar1(); i++); draw(); }
  function draw() {
    const { C } = cfg(), h = G.hist, W = 640, H = 170, l = 46, r = 10, t = 10, bt = 24;
    const xs = h.length > 1 ? h[h.length - 1].r : 1, ys = h.map(o => o.c), y0 = Math.min(0, ...ys), y1 = Math.max(C * 1.2, ...ys);
    const sx = x => l + x / Math.max(1, xs) * (W - l - r), sy = y => H - bt - (y - y0) / (y1 - y0 || 1) * (H - t - bt);
    const pts = h.map(o => `${sx(o.r).toFixed(1)},${sy(o.c).toFixed(1)}`).join(' ');
    $('#mg-svg', mg).innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="chs" role="img" aria-label="Capital en cada ronda"><line class="cax" x1="${l}" x2="${W - r}" y1="${sy(C)}" y2="${sy(C)}" stroke-dasharray="4 4"/><text class="ctx" x="${l - 4}" y="${sy(C) + 4}" text-anchor="end">${C}</text><text class="ctx" x="${l - 4}" y="${sy(y0) + 4}" text-anchor="end">${Math.round(y0)}</text><polyline points="${pts}" fill="none" stroke="${G.cap >= C ? '#2f9e44' : '#e03131'}" stroke-width="2.5"/><text class="ctx" x="${W - r}" y="${H - 6}" text-anchor="end">ronda ${G.ronda}</text></svg>`;
    $('#mg-chips', mg).innerHTML = G.log.slice(-28).map(o => `<span class="mg-chip ${o.t}" title="${o.t === 'w' ? 'ganó' : o.t === 'l' ? 'perdió' : 'no pudo doblar'} ${o.m}">${o.t === 'x' ? '✕' : o.m}</span>`).join('') || '<span class="small text-muted">Aún no hay apuestas.</span>';
    $('#mg-est', mg).innerHTML = (`Capital: <b class="${G.cap >= C ? 'text-success' : 'text-danger'}">${money(G.cap)}</b> · apuesta siguiente: <b>${money(G.bet)}</b> · racha de pérdidas: <b>${G.racha}</b> · series ganadas: <b>${G.ganadas}</b> · series perdidas: <b>${G.perdidas}</b>${G.quiebra ? ' · <b class="text-danger">quiebra: ya no alcanza para apostar</b>' : ''}`).replace(/§/g, '$');
  }
  function monte() {
    const { C, b, L, p } = cfg(), N = 1000, R = 200; let quiebras = 0, suma = 0, arriba = 0;
    for (let j = 0; j < N; j++) { let cap = C, bet = b;
      for (let i = 0; i < R; i++) { if (bet > cap || bet > L) { bet = b; if (bet > cap) break; }
        if (Math.random() < p) { cap += bet; bet = b; } else { cap -= bet; bet *= 2; } if (cap < b) break; }
      if (cap < b) quiebras++; if (cap > C) arriba++; suma += cap - C; }
    $('#mg-mc', mg).innerHTML = (`<b>1000 jugadores</b>, hasta 200 rondas cada uno: <span class="text-success fw-bold">${(arriba / 10).toFixed(1)} %</span> terminan arriba, <span class="text-danger fw-bold">${(quiebras / 10).toFixed(1)} %</span> quiebran y la ganancia promedio es <b>${money(Math.round(suma / N * 100) / 100)}</b> (el valor teórico es E por serie × número de series; con moneda justa es 0 y lo que se ve es variación del azar). La mayoría gana poco; unos pocos pierden mucho.`).replace(/§/g, '$');
  }
  mg.addEventListener('click', e => { const b = e.target.closest('button[data-m]'); if (!b) return;
    ({ paso: () => { jugar1(); draw(); }, serie, r50: () => rondas(50), rei: reset, mc: monte })[b.dataset.m](); });
  mg.addEventListener('change', e => { if (e.target.matches('input,select')) reset(); });
  reset();
  window.JJ_PROBS = P;   /* para pruebas */
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
