/* LIBRERÍA «Swing en tu celular» · Cibernética y Computación II · Anexo A.1 (CIB2-AX01).
   Lienzo táctil que imita el JPanel de Java Swing: el alumno coloca figuras, las mueve y redimensiona con el dedo
   o con deslizadores, y ve en tiempo real el método de Graphics con sus argumentos dentro de paintComponent.
   Coordenadas como en Java: origen (0, 0) arriba a la izquierda, x crece a la derecha y y crece hacia abajo.
   Uso: SwingMovil.crear(contenedor, { ancho: 300, alto: 300 }). Sin dependencias; si existe window.CIB usa su resaltado Java. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------------- utilidades ---------------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function ent(v) { return Math.round(v); }
  function svg(tag, at) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); return e; }
  /* Resaltado Java con la paleta del estándar IDE del sitio (infografias/spec/sistema-diseno.json, estilo_v2.grafica_ide) */
  var KW = /^(import|public|protected|private|class|extends|void|int|new|static|super|return|true|false|null|final)$/;
  function resaltar(t) {
    var out = '', re = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+\b|@\w+|[A-Za-z_$][\w$]*)/g, m, last = 0, c, w;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index)); w = m[0]; c = '';
      if (w.slice(0, 2) === '//') c = 'ide-com';
      else if (w[0] === '"') c = 'ide-str';
      else if (/^\d/.test(w)) c = 'ide-num';
      else if (w[0] === '@') c = 'ide-ann';
      else if (KW.test(w)) c = 'ide-kw';
      else if (/^[A-Z]/.test(w)) c = 'ide-cls';
      else if (t.charAt(re.lastIndex) === '(') c = 'ide-met';
      out += c ? '<span class="' + c + '">' + esc(w) + '</span>' : esc(w);
      last = re.lastIndex;
    }
    return out + esc(t.slice(last));
  }

  /* Colores de cada argumento: el mismo en la llamada, en el deslizador y en las guías del lienzo */
  var ARG = { x: '#0d6efd', y: '#198754', x1: '#0d6efd', y1: '#198754', x2: '#6f42c1', y2: '#c2185b',
    ancho: '#e8590c', alto: '#7b3fa0', arcAncho: '#0f766e', arcAlto: '#a16207', inicio: '#c2185b', arco: '#0f766e',
    lados: '#a16207', radio: '#e8590c', tam: '#7b3fa0' };

  var COLORES = [
    { n: 'Azul', rgb: [13, 110, 253] }, { n: 'Rojo', rgb: [220, 53, 69] }, { n: 'Verde', rgb: [25, 135, 84] },
    { n: 'Naranja', rgb: [232, 89, 12] }, { n: 'Morado', rgb: [111, 66, 193] }, { n: 'Negro', rgb: [33, 37, 41] }];
  function rgb(c) { return 'rgb(' + c.join(',') + ')'; }

  /* ---------------- catálogo de figuras ----------------
     Cada figura: nombre, ícono, método draw/fill, argumentos con su rango, explicación y cómo se dibuja en SVG. */
  var FIG = {
    linea: { nombre: 'Línea', icono: 'bi-slash-lg', draw: 'drawLine', fill: null,
      args: [['x1', 'x del punto inicial'], ['y1', 'y del punto inicial'], ['x2', 'x del punto final'], ['y2', 'y del punto final']],
      nuevo: function () { return { x1: 40, y1: 60, x2: 220, y2: 200 }; } },
    rect: { nombre: 'Rectángulo', icono: 'bi-square', draw: 'drawRect', fill: 'fillRect',
      args: [['x', 'distancia del borde izquierdo a la esquina superior izquierda'], ['y', 'distancia del borde superior a esa esquina'],
        ['ancho', 'ancho del rectángulo'], ['alto', 'alto del rectángulo']],
      nuevo: function () { return { x: 50, y: 70, ancho: 160, alto: 100 }; } },
    redondo: { nombre: 'Rectángulo redondeado', corto: 'Rect. redondeado', icono: 'bi-app', draw: 'drawRoundRect', fill: 'fillRoundRect',
      args: [['x', 'esquina superior izquierda (x)'], ['y', 'esquina superior izquierda (y)'], ['ancho', 'ancho del rectángulo'], ['alto', 'alto del rectángulo'],
        ['arcAncho', 'diámetro horizontal de la curva de cada esquina'], ['arcAlto', 'diámetro vertical de la curva de cada esquina']],
      nuevo: function () { return { x: 50, y: 70, ancho: 180, alto: 110, arcAncho: 40, arcAlto: 40 }; } },
    ovalo: { nombre: 'Óvalo o círculo', icono: 'bi-circle', draw: 'drawOval', fill: 'fillOval', circulo: true,
      args: [['x', 'esquina superior izquierda del rectángulo que encierra al óvalo (x)'], ['y', 'esquina superior izquierda de ese rectángulo (y)'],
        ['ancho', 'ancho del óvalo; si es igual al alto, es un círculo'], ['alto', 'alto del óvalo']],
      nuevo: function () { return { x: 80, y: 80, ancho: 120, alto: 120, bloqueo: true }; } },
    arco: { nombre: 'Arco', icono: 'bi-pie-chart', draw: 'drawArc', fill: 'fillArc',
      args: [['x', 'esquina superior izquierda del rectángulo que encierra al arco (x)'], ['y', 'esquina superior izquierda de ese rectángulo (y)'],
        ['ancho', 'ancho del óvalo completo'], ['alto', 'alto del óvalo completo'],
        ['inicio', 'ángulo inicial en grados; 0 está a las 3 en punto y crece contra las manecillas'], ['arco', 'cuántos grados abarca el arco']],
      nuevo: function () { return { x: 60, y: 60, ancho: 180, alto: 180, inicio: 30, arco: 270 }; } },
    poligono: { nombre: 'Polígono', icono: 'bi-pentagon', draw: 'drawPolygon', fill: 'fillPolygon',
      args: [['xs', 'arreglo con la x de cada vértice'], ['ys', 'arreglo con la y de cada vértice'], ['n', 'número de vértices']],
      ctl: [['x', 'centro (x)'], ['y', 'centro (y)'], ['radio', 'distancia del centro a cada vértice'], ['lados', 'número de lados']],
      nuevo: function () { return { x: 150, y: 150, radio: 90, lados: 5 }; } },
    texto: { nombre: 'Texto', icono: 'bi-fonts', draw: 'drawString', fill: null,
      args: [['"texto"', 'el texto entre comillas'], ['x', 'inicio del texto (x)'], ['y', 'línea base del texto (y): la letra se apoya ahí']],
      ctl: [['x', 'inicio (x)'], ['y', 'línea base (y)'], ['tam', 'tamaño de la letra en puntos']],
      nuevo: function () { return { x: 60, y: 160, tam: 32, texto: 'Hola' }; } },
    /* Modo libre: cada trazo del dedo o del lápiz es un drawPolyline; un toque sin arrastrar es un punto (fillOval) */
    trazo: { nombre: 'Trazo libre', icono: 'bi-pencil', draw: 'drawPolyline', fill: null, libre: true,
      args: [['xs', 'arreglo con la x de cada punto del trazo'], ['ys', 'arreglo con la y de cada punto'], ['n', 'número de puntos']],
      ctl: [], nuevo: function () { return { pts: [] }; } }
  };
  /* Límites para que el navegador del celular no se trabe: figuras, trazos libres y puntos por trazo */
  var MAXFIG = 8, MAXTRAZOS = 40, MAXPTS = 60;

  function rango(campo, W, H) {
    return { x: [0, W], y: [0, H], x1: [0, W], y1: [0, H], x2: [0, W], y2: [0, H], ancho: [4, W], alto: [4, H],
      arcAncho: [0, 120], arcAlto: [0, 120], inicio: [0, 359], arco: [1, 360], radio: [10, Math.min(W, H) / 2], lados: [3, 10], tam: [10, 80] }[campo];
  }

  function vertices(f) {
    var p = [], i, a;
    for (i = 0; i < f.lados; i++) { a = -Math.PI / 2 + 2 * Math.PI * i / f.lados; p.push([ent(f.x + f.radio * Math.cos(a)), ent(f.y + f.radio * Math.sin(a))]); }
    return p;
  }

  /* Punto de un óvalo en un ángulo de Java (grados, contra las manecillas, y hacia abajo en pantalla) */
  function punto(f, g) { var r = g * Math.PI / 180, cx = f.x + f.ancho / 2, cy = f.y + f.alto / 2; return [cx + f.ancho / 2 * Math.cos(r), cy - f.alto / 2 * Math.sin(r)]; }

  /* ---------------- código Java ---------------- */
  function llamada(f, i) {
    var d = FIG[f.tipo], m = (f.relleno && d.fill) ? d.fill : d.draw, c = ARG;
    function a(k, v) { return { k: k, v: v, c: c[k] }; }
    switch (f.tipo) {
      case 'linea': return { m: m, a: [a('x1', f.x1), a('y1', f.y1), a('x2', f.x2), a('y2', f.y2)] };
      case 'rect': case 'ovalo': return { m: m, a: [a('x', f.x), a('y', f.y), a('ancho', f.ancho), a('alto', f.alto)] };
      case 'redondo': return { m: m, a: [a('x', f.x), a('y', f.y), a('ancho', f.ancho), a('alto', f.alto), a('arcAncho', f.arcAncho), a('arcAlto', f.arcAlto)] };
      case 'arco': return { m: m, a: [a('x', f.x), a('y', f.y), a('ancho', f.ancho), a('alto', f.alto), a('inicio', f.inicio), a('arco', f.arco)] };
      case 'poligono': return { m: m, a: [{ k: 'xs', v: 'xs' + i }, { k: 'ys', v: 'ys' + i }, { k: 'n', v: f.lados, c: ARG.lados }] };
      case 'trazo': if (f.pts.length === 1) return { m: 'fillOval', a: [{ k: 'x', v: f.pts[0][0] - 3, c: ARG.x }, { k: 'y', v: f.pts[0][1] - 3, c: ARG.y }, { k: 'ancho', v: 6, c: ARG.ancho }, { k: 'alto', v: 6, c: ARG.alto }] };
        return { m: m, a: [{ k: 'xs', v: 'xs' + i }, { k: 'ys', v: 'ys' + i }, { k: 'n', v: f.pts.length, c: ARG.lados }] };
      case 'texto': return { m: m, a: [{ k: 'texto', v: '"' + f.texto.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"' }, a('x', f.x), a('y', f.y)] };
    }
  }
  function lineasFigura(f, i) {
    var d = FIG[f.tipo], L = [], ll = llamada(f, i), nom = f.tipo === 'ovalo' && f.ancho === f.alto ? 'Círculo' : (f.tipo === 'trazo' && f.pts.length === 1 ? 'Punto (modo libre)' : d.nombre);
    L.push('        // ' + i + '. ' + nom);
    L.push('        g.setColor(new Color(' + f.color.join(', ') + '));');
    if (f.tipo === 'poligono') {
      var v = vertices(f);
      L.push('        int[] xs' + i + ' = {' + v.map(function (p) { return p[0]; }).join(', ') + '};');
      L.push('        int[] ys' + i + ' = {' + v.map(function (p) { return p[1]; }).join(', ') + '};');
    }
    if (f.tipo === 'trazo' && f.pts.length > 1) {
      L.push('        int[] xs' + i + ' = {' + f.pts.map(function (p) { return p[0]; }).join(', ') + '};');
      L.push('        int[] ys' + i + ' = {' + f.pts.map(function (p) { return p[1]; }).join(', ') + '};');
    }
    if (f.tipo === 'texto') L.push('        g.setFont(new Font("SansSerif", Font.BOLD, ' + f.tam + '));');
    L.push('        g.' + ll.m + '(' + ll.a.map(function (x) { return x.v; }).join(', ') + ');');
    return L;
  }
  function programa(figs, completo, W, H) {
    var L = ['import java.awt.*;', 'import javax.swing.*;', '', 'public class MiDibujo extends JPanel {', '',
      '    @Override', '    protected void paintComponent(Graphics g) {', '        super.paintComponent(g);',
      '        // Tamaño del panel ahora: getWidth() = ' + W + ', getHeight() = ' + H], mapa = [];
    if (!figs.length) L.push('        // Coloca una figura o dibuja en modo libre para ver aquí su método');
    if (figs.some(function (f) { return f.tipo === 'trazo'; })) L.push('        ((Graphics2D) g).setStroke(new BasicStroke(3)); // grosor de los trazos');
    figs.forEach(function (f, i) { var desde = L.length + 1; L.push(''); lineasFigura(f, i + 1).forEach(function (l) { L.push(l); }); mapa.push([desde + 1, L.length]); });
    L.push('    }');
    if (completo) {
      L.push('', '    public static void main(String[] args) {', '        JFrame ventana = new JFrame("Mi dibujo");',
        '        MiDibujo panel = new MiDibujo();', '        panel.setPreferredSize(new Dimension(' + W + ', ' + H + ')); // ancho, alto', '        panel.setBackground(Color.WHITE);',
        '        ventana.add(panel);', '        ventana.pack();', '        ventana.setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);', '        ventana.setVisible(true);', '    }');
    }
    L.push('}');
    return { texto: L.join('\n'), lineas: L, mapa: mapa };
  }

  /* ---------------- componente ---------------- */
  function crear(host, op) {
    op = op || {};
    if (host.dataset.swListo) return host._sw; host.dataset.swListo = '1';
    var W = op.ancho || 300, H = op.alto || 300, figs = [], tema = 'oscuro', sel = -1, completo = false, guias = true, cuenta = 0;
    host.classList.add('sw');
    host.innerHTML =
      '<div class="sw-elegir"><label class="sw-elegir__l" for="' + host.id + '-fig">Figura de Java Swing</label>' +
        '<div class="sw-elegir__fila"><select id="' + host.id + '-fig" class="sw-sel">' + Object.keys(FIG).filter(function (k) { return !FIG[k].libre; }).map(function (k) {
          var d = FIG[k]; return '<option value="' + k + '">' + d.nombre + ' · ' + d.draw + '</option>'; }).join('') +
        '<option value="libre">Modo libre · dibuja con el dedo o el lápiz</option></select>' +
        '<button type="button" class="btn-lab sw-colocar"><i class="bi bi-plus-lg" aria-hidden="true"></i> Colocar</button></div>' +
        '<div class="sw-libre" hidden><p class="sw-libre__aviso"><i class="bi bi-pencil" aria-hidden="true"></i> Dibuja sobre el panel. Cada trazo se escribe como <code>g.drawPolyline(...)</code> y un toque como <code>g.fillOval(...)</code>.</p>' +
          '<div class="sw-fila" role="group" aria-label="Herramienta del modo libre"><button type="button" class="sw-tog sw-herr" data-h="lapiz" aria-pressed="true"><i class="bi bi-pencil" aria-hidden="true"></i> Lápiz</button>' +
          '<button type="button" class="sw-tog sw-herr" data-h="borrador" aria-pressed="false"><i class="bi bi-eraser" aria-hidden="true"></i> Borrador</button>' +
          '<button type="button" class="sw-tog sw-deshacer"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Deshacer</button></div>' +
          '<div class="sw-fila sw-colores-libre" role="group" aria-label="Color del lápiz">' + COLORES.map(function (c, i) {
            return '<button type="button" class="sw-color sw-color-libre" data-c="' + i + '" style="--sw:' + rgb(c.rgb) + '" aria-label="Lápiz ' + c.n + '" aria-pressed="' + (i === 5 ? 'true' : 'false') + '"></button>'; }).join('') + '</div>' +
          '<p class="sw-libre__cuenta" aria-live="polite"></p></div></div>' +
      '<div class="sw-area">' +
        '<div class="sw-lienzo-col">' +
          '<div class="sw-ventana"><div class="sw-ventana__barra"><span class="sw-ventana__tit">JPanel</span><span class="sw-medida" aria-live="polite"></span></div>' +
          '<div class="sw-lienzo-wrap"><svg class="sw-lienzo" viewBox="-14 -14 ' + (W + 28) + ' ' + (H + 28) + '" role="application" tabindex="0" aria-label="Lienzo de ' + W + ' por ' + H + ' píxeles. Toca una figura para elegirla; arrástrala para moverla y arrastra el punto naranja para cambiar su tamaño. Con el teclado, las flechas la mueven."></svg></div></div>' +
          '<p class="sw-coord" aria-live="off"><span>(0, 0) arriba a la izquierda · 1 unidad = 1 píxel de tu pantalla</span><span class="sw-dedo"></span></p>' +
          '<p class="sw-giro">Gira el celular: el panel cambia su <b class="sw-w">ancho</b> y su <b class="sw-h">alto</b>, como cuando alguien redimensiona la ventana. Las figuras conservan sus coordenadas y lo que queda fuera del panel no se ve.</p>' +
        '</div>' +
        '<div class="sw-lado">' +
        '<div class="sw-panel">' +
          '<div class="sw-vacio">Toca una figura de arriba para colocarla en el lienzo.</div>' +
          '<div class="sw-edit" hidden>' +
            '<div class="sw-llamada" aria-live="polite"></div>' +
            '<div class="sw-fila sw-modo" role="group" aria-label="Contorno o relleno"><button type="button" class="sw-tog" data-modo="draw" aria-pressed="true">Contorno <code>draw</code></button><button type="button" class="sw-tog" data-modo="fill" aria-pressed="false">Relleno <code>fill</code></button></div>' +
            '<label class="sw-check sw-circ"><input type="checkbox" class="sw-bloqueo"> Círculo: ancho = alto</label>' +
            '<label class="sw-texto">Texto <input type="text" maxlength="20" class="sw-texto-in" autocomplete="off"></label>' +
            '<div class="sw-sliders"></div>' +
            '<div class="sw-fila sw-colores" role="group" aria-label="Color (setColor)">' + COLORES.map(function (c, i) {
              return '<button type="button" class="sw-color" data-c="' + i + '" style="--sw:' + rgb(c.rgb) + '" aria-label="' + c.n + '" aria-pressed="false"></button>'; }).join('') + '</div>' +
            '<div class="sw-fila sw-acc"><button type="button" class="btn-lab btn-lab--sec sw-dup"><i class="bi bi-copy" aria-hidden="true"></i> Duplicar</button><button type="button" class="btn-lab btn-lab--sec sw-quitar"><i class="bi bi-trash" aria-hidden="true"></i> Quitar</button></div>' +
            '<details class="sw-que"><summary>¿Qué significa cada argumento?</summary><ul class="sw-args"></ul></details>' +
          '</div>' +
        '</div>' +
        '<div class="sw-ide"><div class="sw-ide__barra"><span class="sw-ide__puntos" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="sw-ide__tab">MiDibujo.java</span>' +
          '<span class="sw-ide__acc"><button type="button" class="sw-ide__btn sw-tema" aria-pressed="false"><i class="bi bi-sun" aria-hidden="true"></i><span>Claro</span></button><button type="button" class="sw-ide__btn sw-completo" aria-pressed="false"><i class="bi bi-file-earmark-code" aria-hidden="true"></i><span>Con main</span></button>' +
          '<button type="button" class="sw-ide__btn sw-copiar"><i class="bi bi-clipboard" aria-hidden="true"></i><span>Copiar</span></button></span></div>' +
          '<pre class="sw-ide__pre" tabindex="0" aria-label="Código Java generado"><code></code></pre>' +
          '<div class="sw-ide__estado"><span>Java</span><span class="sw-ide__pos"></span></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="sw-fila sw-pie"><label class="sw-check"><input type="checkbox" class="sw-guias" checked> Ver guías de medidas</label><button type="button" class="btn-lab btn-lab--sec sw-limpiar"><i class="bi bi-arrow-counterclockwise" aria-hidden="true"></i> Empezar de nuevo</button></div>';

    var $ = function (s) { return host.querySelector(s); };
    var lienzo = $('.sw-lienzo'), codeEl = $('.sw-ide code'), pre = $('.sw-ide__pre');

    /* fondo: rejilla cada 50 px con números, como un JPanel blanco */
    function fondo() {
      var g = svg('g', { class: 'sw-fondo', 'aria-hidden': 'true' });
      g.appendChild(svg('rect', { x: 0, y: 0, width: W, height: H, class: 'sw-panel-bg' }));
      for (var x = 50; x < W; x += 50) g.appendChild(svg('line', { x1: x, y1: 0, x2: x, y2: H, class: 'sw-rej' }));
      for (var y = 50; y < H; y += 50) g.appendChild(svg('line', { x1: 0, y1: y, x2: W, y2: y, class: 'sw-rej' }));
      g.appendChild(svg('line', { x1: 0, y1: H + 8, x2: W, y2: H + 8, class: 'sw-dim sw-dim--w' }));
      g.appendChild(svg('line', { x1: W + 8, y1: 0, x2: W + 8, y2: H, class: 'sw-dim sw-dim--h' }));
      for (x = 0; x <= W; x += 100) { var t = svg('text', { x: x, y: -4, class: 'sw-num', 'text-anchor': 'middle' }); t.textContent = x; g.appendChild(t); }
      for (y = 100; y <= H; y += 100) { var u = svg('text', { x: -4, y: y + 3, class: 'sw-num', 'text-anchor': 'end' }); u.textContent = y; g.appendChild(u); }
      g.appendChild(svg('circle', { cx: 0, cy: 0, r: 3, class: 'sw-origen' }));
      return g;
    }

    function dibujaFig(f, i) {
      var g = svg('g', { class: 'sw-fig' + (i === sel ? ' sw-fig--sel' : ''), 'data-i': i }), col = rgb(f.color), lleno = f.relleno && FIG[f.tipo].fill;
      var est = lleno ? { fill: col, stroke: 'none' } : { fill: 'none', stroke: col, 'stroke-width': 3 };
      var e;
      switch (f.tipo) {
        case 'linea': e = svg('line', { x1: f.x1, y1: f.y1, x2: f.x2, y2: f.y2, stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round' });
          g.appendChild(svg('line', { x1: f.x1, y1: f.y1, x2: f.x2, y2: f.y2, class: 'sw-toque', 'stroke-width': 26 })); break;
        case 'rect': e = svg('rect', Object.assign({ x: f.x, y: f.y, width: f.ancho, height: f.alto }, est)); break;
        case 'redondo': e = svg('rect', Object.assign({ x: f.x, y: f.y, width: f.ancho, height: f.alto, rx: Math.min(f.arcAncho / 2, f.ancho / 2), ry: Math.min(f.arcAlto / 2, f.alto / 2) }, est)); break;
        case 'ovalo': e = svg('ellipse', Object.assign({ cx: f.x + f.ancho / 2, cy: f.y + f.alto / 2, rx: f.ancho / 2, ry: f.alto / 2 }, est)); break;
        case 'arco':
          var a0 = f.inicio, a1 = f.inicio + f.arco, p0 = punto(f, a0), p1 = punto(f, a1), grande = f.arco > 180 ? 1 : 0, cx = f.x + f.ancho / 2, cy = f.y + f.alto / 2, d;
          if (f.arco >= 360) d = 'M' + (f.x + f.ancho) + ' ' + cy + 'A' + f.ancho / 2 + ' ' + f.alto / 2 + ' 0 1 0 ' + f.x + ' ' + cy + 'A' + f.ancho / 2 + ' ' + f.alto / 2 + ' 0 1 0 ' + (f.x + f.ancho) + ' ' + cy;
          else d = 'M' + p0[0] + ' ' + p0[1] + 'A' + f.ancho / 2 + ' ' + f.alto / 2 + ' 0 ' + grande + ' 0 ' + p1[0] + ' ' + p1[1];
          if (lleno && f.arco < 360) d = 'M' + cx + ' ' + cy + 'L' + p0[0] + ' ' + p0[1] + d.slice(d.indexOf('A')) + 'Z';
          e = svg('path', Object.assign({ d: d }, est));
          if (!lleno) g.appendChild(svg('ellipse', { cx: cx, cy: cy, rx: f.ancho / 2, ry: f.alto / 2, class: 'sw-toque', 'stroke-width': 26 }));
          break;
        case 'poligono': e = svg('polygon', Object.assign({ points: vertices(f).map(function (p) { return p.join(','); }).join(' ') }, est)); break;
        case 'trazo':
          if (f.pts.length === 1) { e = svg('circle', { cx: f.pts[0][0], cy: f.pts[0][1], r: 3, fill: col }); g.appendChild(svg('circle', { cx: f.pts[0][0], cy: f.pts[0][1], r: 12, class: 'sw-toque-lleno' })); break; }
          var pts = f.pts.map(function (p) { return p.join(','); }).join(' ');
          e = svg('polyline', { points: pts, fill: 'none', stroke: col, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
          g.appendChild(svg('polyline', { points: pts, class: 'sw-toque', 'stroke-width': 24 })); break;
        case 'texto': e = svg('text', { x: f.x, y: f.y, fill: col, 'font-size': f.tam, 'font-weight': 700, 'font-family': 'Arial, Helvetica, sans-serif' }); e.textContent = f.texto || ' '; break;
      }
      if (!lleno && f.tipo !== 'linea' && f.tipo !== 'texto' && f.tipo !== 'arco' && f.tipo !== 'trazo') {
        /* área de toque invisible para tomar figuras de contorno por dentro */
        var t = e.cloneNode(true); t.setAttribute('class', 'sw-toque-lleno'); g.appendChild(t);
      }
      g.appendChild(e);
      return g;
    }

    /* guías con el color de cada argumento */
    function guiasDe(f) {
      var g = svg('g', { class: 'sw-guias', 'aria-hidden': 'true' });
      function seg(x1, y1, x2, y2, k, lx, ly, anc) {
        g.appendChild(svg('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: ARG[k], class: 'sw-guia' }));
        var v = f[k] !== undefined ? f[k] : (k === 'x' ? x2 : y2);
        var t = svg('text', { x: lx, y: ly, fill: ARG[k], class: 'sw-guia-txt', 'text-anchor': anc || 'middle' }); t.textContent = (f.tipo === 'trazo' ? k + '[0]' : k) + ' = ' + v; g.appendChild(t);
      }
      if (f.tipo === 'linea') {
        seg(0, f.y1, f.x1, f.y1, 'x1', f.x1 / 2, f.y1 - 5); seg(f.x1, 0, f.x1, f.y1, 'y1', f.x1 + 4, f.y1 / 2, 'start');
        seg(0, f.y2, f.x2, f.y2, 'x2', f.x2 / 2, f.y2 + 13); seg(f.x2, 0, f.x2, f.y2, 'y2', f.x2 + 4, f.y2 / 2 + 12, 'start');
        return g;
      }
      if (f.tipo === 'trazo') { var q = f.pts[0]; seg(0, q[1], q[0], q[1], 'x', q[0] / 2, q[1] - 5); seg(q[0], 0, q[0], q[1], 'y', q[0] + 4, Math.max(12, q[1] / 2), 'start'); return g; }
      if (f.tipo === 'poligono' || f.tipo === 'texto') {
        seg(0, f.y, f.x, f.y, 'x', f.x / 2, f.y - 5); seg(f.x, 0, f.x, f.y, 'y', f.x + 4, Math.max(12, f.y / 2), 'start');
        if (f.tipo === 'poligono') { var v = vertices(f)[0]; seg(f.x, f.y, v[0], v[1], 'radio', f.x + 4, (f.y + v[1]) / 2, 'start'); }
        return g;
      }
      seg(0, f.y, f.x, f.y, 'x', f.x / 2, f.y - 5); seg(f.x, 0, f.x, f.y, 'y', f.x + 4, Math.max(12, f.y / 2), 'start');
      var by = f.y + f.alto + 12 > H ? f.y - 10 : f.y + f.alto + 12, bx = f.x + f.ancho + 6 > W - 30 ? f.x - 6 : f.x + f.ancho + 6;
      seg(f.x, by, f.x + f.ancho, by, 'ancho', f.x + f.ancho / 2, by + (by > f.y ? 12 : -4));
      seg(bx, f.y, bx, f.y + f.alto, 'alto', bx + (bx > f.x ? 4 : -4), f.y + f.alto / 2, bx > f.x ? 'start' : 'end');
      if (f.tipo !== 'rect') g.appendChild(svg('rect', { x: f.x, y: f.y, width: f.ancho, height: f.alto, class: 'sw-caja' }));
      return g;
    }

    /* asas: puntos que se arrastran para cambiar el tamaño */
    function asas(f) {
      var l = [];
      if (f.tipo === 'linea') l = [['p1', f.x1, f.y1], ['p2', f.x2, f.y2]];
      else if (f.tipo === 'poligono') { var v = vertices(f)[0]; l = [['radio', v[0], v[1]]]; }
      else if (f.tipo === 'texto' || f.tipo === 'trazo') l = [];
      else l = [['esq', f.x + f.ancho, f.y + f.alto]];
      if (f.tipo === 'arco') { var p = punto(f, f.inicio + f.arco); l.push(['fin', p[0], p[1]]); }
      var g = svg('g', { class: 'sw-asas' });
      l.forEach(function (a) { var c = svg('g', { class: 'sw-asa', 'data-asa': a[0] }); c.appendChild(svg('circle', { cx: a[1], cy: a[2], r: 24, class: 'sw-asa-toque' })); c.appendChild(svg('circle', { cx: a[1], cy: a[2], r: 9, class: 'sw-asa-punto' + (a[0] === 'fin' ? ' sw-asa-punto--fin' : '') })); g.appendChild(c); });
      return g;
    }

    function pintar() {
      lienzo.innerHTML = ''; lienzo.appendChild(fondo());
      figs.forEach(function (f, i) { lienzo.appendChild(dibujaFig(f, i)); });
      if (sel >= 0) { if (guias) lienzo.appendChild(guiasDe(figs[sel])); lienzo.appendChild(asas(figs[sel])); }
    }

    function codigo() {
      var p = programa(figs, completo, W, H), on = sel >= 0 ? p.mapa[sel] : null;
      codeEl.innerHTML = p.lineas.map(function (l, i) {
        var n = i + 1, act = on && n >= on[0] && n <= on[1];
        return '<span class="ln' + (act ? ' ln--on' : '') + '" data-l="' + n + '"' + (act ? ' style="--m:' + rgb(figs[sel].color) + '"' : '') + '>' + (resaltar(l) || ' ') + '</span>';
      }).join('\n');
      $('.sw-ide__pos').textContent = on ? 'Líneas ' + on[0] + '–' + on[1] + ' · figura ' + (sel + 1) : p.lineas.length + ' líneas';
      codeEl._texto = p.texto;
      var x = codeEl.querySelector('.ln--on');
      if (x && pre.scrollHeight > pre.clientHeight) { var top = x.offsetTop - 40; if (top < pre.scrollTop || top > pre.scrollTop + pre.clientHeight - 60) pre.scrollTop = Math.max(0, top); }
    }

    function sliders() {
      var f = figs[sel], d = FIG[f.tipo], cont = $('.sw-sliders'), lista = (d.ctl || d.args).filter(function (a) { return f[a[0]] !== undefined; });
      cont.innerHTML = lista.map(function (a) {
        var r = rango(a[0], W, H), id = host.id + '-s-' + a[0];
        return '<div class="sw-sl" style="--a:' + ARG[a[0]] + '"><label for="' + id + '"><code>' + a[0] + '</code> <span class="sw-sl-v">' + f[a[0]] + '</span></label>' +
          '<input type="range" id="' + id + '" data-k="' + a[0] + '" min="' + r[0] + '" max="' + r[1] + '" step="1" value="' + f[a[0]] + '"></div>';
      }).join('');
      $('.sw-args').innerHTML = d.args.map(function (a) { return '<li><code style="color:' + (ARG[a[0]] || '#334155') + '">' + esc(a[0]) + '</code>: ' + esc(a[1]) + '.</li>'; }).join('') +
        (f.tipo === 'poligono' ? '<li>Los vértices se calculan a partir del centro, el radio y el número de lados; en el código quedan en los arreglos <code>xs</code> y <code>ys</code>.</li>' : '') +
        (f.tipo === 'texto' ? '<li><code>setFont</code> cambia la letra y su tamaño antes de <code>drawString</code>.</li>' : '') +
        '<li><code>setColor</code> elige el color con sus componentes rojo, verde y azul (0 a 255).</li>';
    }

    function llamadaHtml() {
      var f = figs[sel], ll = llamada(f, sel + 1);
      $('.sw-llamada').innerHTML = '<span class="sw-llamada__g">g.</span><b>' + ll.m + '</b>(' + ll.a.map(function (a) {
        return '<span class="sw-arg"' + (a.c ? ' style="--a:' + a.c + '"' : '') + '><small>' + esc(a.k) + '</small>' + esc(a.v) + '</span>'; }).join('<span class="sw-coma">,</span>') + ');';
    }

    function panel() {
      var hay = sel >= 0; $('.sw-vacio').hidden = hay; $('.sw-edit').hidden = !hay;
      $('.sw-vacio').textContent = libre ? 'Modo libre: dibuja en el panel con el dedo o el lápiz.' : 'Elige una figura en la lista y toca «Colocar». Toca una figura del panel para editarla.';
      if (!hay) return;
      var f = figs[sel], d = FIG[f.tipo];
      $('.sw-modo').hidden = !d.fill;
      host.querySelectorAll('.sw-tog').forEach(function (b) { b.setAttribute('aria-pressed', (b.dataset.modo === 'fill') === !!f.relleno ? 'true' : 'false'); });
      $('.sw-circ').hidden = !d.circulo; $('.sw-bloqueo').checked = !!f.bloqueo;
      $('.sw-texto').hidden = f.tipo !== 'texto'; if (f.tipo === 'texto') $('.sw-texto-in').value = f.texto;
      host.querySelectorAll('.sw-colores .sw-color').forEach(function (b, i) { b.setAttribute('aria-pressed', COLORES[i].rgb.join() === f.color.join() ? 'true' : 'false'); });
      $('.sw-dup').disabled = f.tipo === 'trazo' ? nTrazos() >= MAXTRAZOS : nFig() >= MAXFIG;
      sliders(); llamadaHtml();
    }

    function nFig() { return figs.filter(function (f) { return f.tipo !== 'trazo'; }).length; }
    function nTrazos() { return figs.length - nFig(); }
    function cuentaLibre() {
      var n = nTrazos(), c = $('.sw-libre__cuenta');
      c.textContent = 'Trazos: ' + n + ' de ' + MAXTRAZOS + (n >= MAXTRAZOS ? '. Llegaste al límite: borra o deshaz un trazo para seguir dibujando.' : '');
      c.classList.toggle('sw-limite', n >= MAXTRAZOS);
    }
    function todo() { pintar(); codigo(); panel(); $('.sw-colocar').disabled = nFig() >= MAXFIG; cuentaLibre(); }
    var libre = false, herr = 'lapiz', colorLibre = COLORES[5].rgb.slice();
    function modoLibre(on) {
      libre = on; host.classList.toggle('sw--libre', on); host.classList.toggle('sw--borrar', on && herr === 'borrador');
      $('.sw-libre').hidden = !on; $('.sw-colocar').hidden = on;
      sel = -1; todo();
    }
    /* Un solo repintado por cuadro de animación mientras se arrastra o se dibuja */
    var pend = false;
    function pronto(fn) { if (pend) return; pend = true; (window.requestAnimationFrame || setTimeout)(function () { pend = false; fn(); }); }
    /* actualización rápida mientras se arrastra o se mueve un deslizador */
    function vivo() {
      pintar(); codigo(); llamadaHtml();
      var f = figs[sel];
      host.querySelectorAll('.sw-sl input').forEach(function (s) { var k = s.dataset.k; if (document.activeElement !== s) s.value = f[k]; s.parentNode.querySelector('.sw-sl-v').textContent = f[k]; });
    }

    function ajustar(f) {
      var k, r;
      for (k in f) { r = rango(k, W, H); if (r && typeof f[k] === 'number') f[k] = ent(lim(f[k], r[0], r[1])); }
      if (f.ancho !== undefined) { f.x = Math.min(f.x, W - 4); f.ancho = Math.min(f.ancho, W - f.x); }
      if (f.alto !== undefined) { f.y = Math.min(f.y, H - 4); f.alto = Math.min(f.alto, H - f.y); }
      if (f.pts) f.pts = f.pts.map(function (p) { return [ent(lim(p[0], 0, W)), ent(lim(p[1], 0, H))]; });
      if (f.bloqueo) { var m = Math.min(f.ancho, f.alto, W - f.x, H - f.y); if (f.ancho !== f.alto) { f.ancho = f.alto = Math.max(4, m); } }
    }

    function agregar(tipo) {
      if (tipo === 'libre') { modoLibre(true); return; }
      if (nFig() >= MAXFIG) return;
      var f = FIG[tipo].nuevo(); f.tipo = tipo; f.relleno = false; f.color = COLORES[cuenta % COLORES.length].rgb.slice(); cuenta++;
      var dx = (figs.length % 4) * 12; ['x', 'x1', 'x2'].forEach(function (k) { if (f[k] !== undefined) f[k] += dx; }); ['y', 'y1', 'y2'].forEach(function (k) { if (f[k] !== undefined) f[k] += dx; });
      ajustar(f); figs.push(f); sel = figs.length - 1; todo();
    }

    /* ---------------- eventos del panel ---------------- */
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !host.contains(b)) return;
      if (b.classList.contains('sw-colocar')) return agregar($('.sw-sel').value);
      if (b.classList.contains('sw-herr')) { herr = b.dataset.h; host.querySelectorAll('.sw-herr').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); host.classList.toggle('sw--borrar', herr === 'borrador'); return; }
      if (b.classList.contains('sw-deshacer')) { for (var j = figs.length - 1; j >= 0; j--) if (figs[j].tipo === 'trazo') { figs.splice(j, 1); sel = -1; todo(); break; } return; }
      if (b.classList.contains('sw-color-libre')) { colorLibre = COLORES[+b.dataset.c].rgb.slice(); host.querySelectorAll('.sw-color-libre').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); return; }
      if (sel < 0 && !b.matches('.sw-completo,.sw-copiar,.sw-limpiar,.sw-tema')) return;
      var f = figs[sel];
      if (b.classList.contains('sw-tog')) { f.relleno = b.dataset.modo === 'fill'; todo(); }
      else if (b.classList.contains('sw-color')) { f.color = COLORES[+b.dataset.c].rgb.slice(); todo(); }
      else if (b.classList.contains('sw-quitar')) { figs.splice(sel, 1); sel = figs.length ? figs.length - 1 : -1; todo(); }
      else if (b.classList.contains('sw-dup')) { if (f.tipo === 'trazo' ? nTrazos() >= MAXTRAZOS : nFig() >= MAXFIG) return; var c = JSON.parse(JSON.stringify(f)); if (c.pts) c.pts = c.pts.map(function (q) { return [q[0] + 15, q[1] + 15]; }); ['x', 'x1', 'x2'].forEach(function (k) { if (c[k] !== undefined) c[k] += 15; }); ['y', 'y1', 'y2'].forEach(function (k) { if (c[k] !== undefined) c[k] += 15; }); ajustar(c); figs.push(c); sel = figs.length - 1; todo(); }
      else if (b.classList.contains('sw-tema')) { aplicarTema(tema === 'oscuro' ? 'claro' : 'oscuro'); }
      else if (b.classList.contains('sw-completo')) { completo = !completo; b.setAttribute('aria-pressed', completo ? 'true' : 'false'); b.querySelector('span').textContent = completo ? 'Sin main' : 'Con main'; codigo(); }
      else if (b.classList.contains('sw-copiar')) {
        var ok = function () { b.querySelector('span').textContent = 'Copiado'; setTimeout(function () { b.querySelector('span').textContent = 'Copiar'; }, 1500); };
        try { navigator.clipboard.writeText(codeEl._texto).then(ok, function () {}); } catch (x) { /* sin portapapeles */ }
      }
      else if (b.classList.contains('sw-limpiar')) { figs = []; sel = -1; cuenta = 0; todo(); }
    });
    host.addEventListener('input', function (e) {
      var t = e.target;
      if (t.matches('.sw-sel')) { modoLibre(t.value === 'libre'); return; }
      if (sel < 0) return; var f = figs[sel];
      if (t.matches('.sw-sl input')) {
        var k = t.dataset.k; f[k] = +t.value;
        if (f.bloqueo && (k === 'ancho' || k === 'alto')) { f.ancho = f.alto = +t.value; }
        ajustar(f); vivo();
      } else if (t.matches('.sw-texto-in')) { f.texto = t.value.slice(0, 20); vivo(); }
    });
    host.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('.sw-bloqueo') && sel >= 0) { var f = figs[sel]; f.bloqueo = t.checked; if (t.checked) f.alto = f.ancho; ajustar(f); todo(); }
      if (t.matches('.sw-guias')) { guias = t.checked; pintar(); }
    });

    /* ---------------- toque y arrastre en el lienzo ---------------- */
    var arr = null;
    function pos(ev) { var p = lienzo.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; var m = lienzo.getScreenCTM(); if (!m) return { x: 0, y: 0 }; p = p.matrixTransform(m.inverse()); return { x: p.x, y: p.y }; }
    function dedo(p) { $('.sw-dedo').textContent = 'Dedo en (' + ent(lim(p.x, 0, W)) + ', ' + ent(lim(p.y, 0, H)) + ')'; }
    lienzo.addEventListener('pointerdown', function (ev) {
      var p = pos(ev), asa = ev.target.closest('.sw-asa'), g = ev.target.closest('.sw-fig');
      if (libre) {
        dedo(p); ev.preventDefault(); lienzo.setPointerCapture(ev.pointerId);
        if (herr === 'borrador') { arr = { modo: 'borrar' }; borrarEn(ev); return; }
        if (nTrazos() >= MAXTRAZOS) { arr = null; cuentaLibre(); return; }
        var f = FIG.trazo.nuevo(); f.tipo = 'trazo'; f.relleno = false; f.color = colorLibre.slice();
        f.pts.push([ent(lim(p.x, 0, W)), ent(lim(p.y, 0, H))]); figs.push(f); sel = -1; arr = { modo: 'trazar', i: figs.length - 1 };
        pintar(); codigoPronto(); return;
      }
      if (asa && sel >= 0) arr = { modo: asa.dataset.asa, ini: p, f0: JSON.parse(JSON.stringify(figs[sel])) };
      else if (g) { var i = +g.dataset.i; if (i !== sel) { sel = i; todo(); } arr = { modo: 'mover', ini: p, f0: JSON.parse(JSON.stringify(figs[sel])) }; }
      else { if (sel !== -1) { sel = -1; todo(); } arr = null; }
      if (arr) { lienzo.setPointerCapture(ev.pointerId); ev.preventDefault(); }
      dedo(p);
    });
    lienzo.addEventListener('pointermove', function (ev) {
      var p = pos(ev); dedo(p); if (!arr) return;
      if (arr.modo === 'borrar') { borrarEn(ev); return; }
      if (arr.modo === 'trazar') {
        var tr = figs[arr.i]; if (!tr) return; var u = tr.pts[tr.pts.length - 1], q = [ent(lim(p.x, 0, W)), ent(lim(p.y, 0, H))];
        if (Math.hypot(q[0] - u[0], q[1] - u[1]) >= 6) {
          if (tr.pts.length >= MAXPTS) {
            /* trazo muy largo: sigue en un trazo nuevo para que los arreglos no crezcan sin límite */
            if (nTrazos() < MAXTRAZOS) { var nt = FIG.trazo.nuevo(); nt.tipo = 'trazo'; nt.relleno = false; nt.color = tr.color.slice(); nt.pts.push(u.slice(), q); figs.push(nt); arr.i = figs.length - 1; }
            else { arr = null; cuentaLibre(); }
          } else tr.pts.push(q);
          trazoVivo();
        }
        return;
      }
      if (sel < 0) return;
      var f = figs[sel], o = arr.f0, dx = p.x - arr.ini.x, dy = p.y - arr.ini.y, k;
      if (arr.modo === 'mover') {
        if (o.pts) f.pts = o.pts.map(function (q) { return [q[0] + dx, q[1] + dy]; });
        for (k in o) if (typeof o[k] === 'number' && /^(x|x1|x2)$/.test(k)) f[k] = o[k] + dx;
        for (k in o) if (typeof o[k] === 'number' && /^(y|y1|y2)$/.test(k)) f[k] = o[k] + dy;
        if (f.ancho !== undefined) { f.x = lim(f.x, 0, W - f.ancho); f.y = lim(f.y, 0, H - f.alto); }
        if (f.tipo === 'linea') { var mx = Math.min(0, Math.min(o.x1, o.x2) + dx), Mx = Math.max(W, Math.max(o.x1, o.x2) + dx), my = Math.min(0, Math.min(o.y1, o.y2) + dy), My = Math.max(H, Math.max(o.y1, o.y2) + dy);
          var cx = mx < 0 ? -mx : (Mx > W ? W - Mx : 0), cy = my < 0 ? -my : (My > H ? H - My : 0); f.x1 += cx; f.x2 += cx; f.y1 += cy; f.y2 += cy; }
      } else if (arr.modo === 'p1') { f.x1 = p.x; f.y1 = p.y; }
      else if (arr.modo === 'p2') { f.x2 = p.x; f.y2 = p.y; }
      else if (arr.modo === 'esq') { f.ancho = Math.max(4, o.ancho + dx); f.alto = Math.max(4, o.alto + dy); if (f.bloqueo) f.ancho = f.alto = Math.max(f.ancho, f.alto); }
      else if (arr.modo === 'radio') f.radio = Math.hypot(p.x - f.x, p.y - f.y);
      else if (arr.modo === 'fin') { var cx2 = f.x + f.ancho / 2, cy2 = f.y + f.alto / 2, ang = Math.atan2(-(p.y - cy2) / (f.alto / 2), (p.x - cx2) / (f.ancho / 2)) * 180 / Math.PI; f.arco = ((ang - f.inicio) % 360 + 360) % 360 || 360; }
      ajustar(f); pronto(vivo);
    });
    function soltar() { if (arr) { arr = null; todo(); } }
    /* Mientras se dibuja: solo se actualizan los puntos del trazo actual (sin repintar todo) y el código como máximo cada 120 ms */
    var ultCod = 0, codPend = null;
    function codigoPronto() {
      var ahora = Date.now(); if (ahora - ultCod > 120) { ultCod = ahora; codigo(); return; }
      if (!codPend) codPend = setTimeout(function () { codPend = null; ultCod = Date.now(); codigo(); }, 120);
    }
    function trazoVivo() {
      pronto(function () {
        if (!arr || arr.modo !== 'trazar') return; var f = figs[arr.i], g = lienzo.querySelector('.sw-fig[data-i="' + arr.i + '"]');
        if (!f) return;
        if (!g || f.pts.length < 3 || g.querySelector('circle')) { pintar(); }
        else { var pts = f.pts.map(function (p) { return p.join(','); }).join(' '); g.querySelectorAll('polyline').forEach(function (pl) { pl.setAttribute('points', pts); }); }
        codigoPronto();
      });
    }
    /* Borrador: quita el trazo libre que toca el dedo (solo trazos; las figuras se quitan con «Quitar») */
    function borrarEn(ev) {
      var t = document.elementFromPoint ? document.elementFromPoint(ev.clientX, ev.clientY) : ev.target, g = t && t.closest ? t.closest('.sw-fig') : null;
      if (!g || !lienzo.contains(g)) return; var i = +g.dataset.i; if (figs[i] && figs[i].tipo === 'trazo') { figs.splice(i, 1); sel = -1; todo(); }
    }
    lienzo.addEventListener('pointerup', soltar); lienzo.addEventListener('pointercancel', soltar);
    lienzo.addEventListener('keydown', function (ev) {
      if (sel < 0) return; var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key]; if (!d) return;
      ev.preventDefault(); var f = figs[sel], s = ev.shiftKey ? 10 : 1, k;
      if (ev.altKey && f.ancho !== undefined) { f.ancho += d[0] * s; f.alto += d[1] * s; if (f.bloqueo) f.alto = f.ancho = Math.max(f.ancho, f.alto); }
      else if (f.pts) f.pts = f.pts.map(function (q) { return [q[0] + d[0] * s, q[1] + d[1] * s]; });
      else for (k in f) { if (/^(x|x1|x2)$/.test(k)) f[k] += d[0] * s; if (/^(y|y1|y2)$/.test(k)) f[k] += d[1] * s; }
      ajustar(f); vivo();
    });

    function aplicarTema(t) {
      tema = t; var ide = $('.sw-ide'), b = $('.sw-tema');
      ide.classList.toggle('sw-ide--claro', t === 'claro');
      b.setAttribute('aria-pressed', t === 'claro' ? 'true' : 'false');
      b.innerHTML = t === 'claro' ? '<i class="bi bi-moon-stars" aria-hidden="true"></i><span>Oscuro</span>' : '<i class="bi bi-sun" aria-hidden="true"></i><span>Claro</span>';
      try { localStorage.setItem('nequiz:tema-codigo', t); } catch (e) { /* sin almacenamiento */ }
    }
    function medida() { $('.sw-medida').innerHTML = '<span class="sw-w">getWidth() = ' + W + '</span> · <span class="sw-h">getHeight() = ' + H + '</span>'; }
    /* El panel mide lo que mide en tu pantalla: en vertical es un poco más alto que ancho; en horizontal usa el alto disponible */
    var wrap = $('.sw-lienzo-wrap');
    function medir() {
      var w = wrap.clientWidth; if (!w) { medida(); return; }
      var horiz = window.matchMedia && window.matchMedia('(orientation: landscape) and (max-height: 520px)').matches;
      var nw = Math.max(160, Math.round(w) - 28), nh = horiz ? Math.max(140, Math.round(window.innerHeight - 150)) : Math.round(nw * 1.15);
      if (nw !== W || nh !== H) {
        W = nw; H = nh; lienzo.setAttribute('viewBox', '-14 -14 ' + (W + 28) + ' ' + (H + 28));
        lienzo.setAttribute('aria-label', 'Lienzo de ' + W + ' por ' + H + ' píxeles. Toca una figura para elegirla; arrástrala para moverla y arrastra el punto naranja para cambiar su tamaño. Con el teclado, las flechas la mueven.');
        todo();
      }
      medida();
    }
    if (window.ResizeObserver) new ResizeObserver(function () { medir(); }).observe(wrap);
    window.addEventListener('orientationchange', function () { setTimeout(medir, 250); });
    var guardado = null; try { guardado = localStorage.getItem('nequiz:tema-codigo'); } catch (e) { /* sin almacenamiento */ }
    aplicarTema(guardado === 'claro' ? 'claro' : 'oscuro');
    todo(); medir();
    host._sw = { agregar: agregar, figuras: function () { return figs; }, codigo: function () { return programa(figs, completo, W, H).texto; }, seleccionar: function (i) { sel = i; todo(); } };
    return host._sw;
  }

  window.SwingMovil = { crear: crear, figuras: FIG, programa: programa, vertices: vertices };

  /* Vistas de la página: el inicio muestra las cards; al tocar una, el contenido se reemplaza por ese apartado
     y aparece arriba el botón «Inicio». El botón Atrás del celular también regresa (historial con #figuras, #eventos, #componentes). */
  var TITULOS = { figuras: 'Swing: figuras', eventos: 'Eventos en Swing', componentes: 'Componentes de Swing' };
  function vistas() {
    var barra = document.getElementById('sw-volver'), btn = document.getElementById('sw-volver-btn'), tit = document.getElementById('sw-volver-tit');
    if (!barra || barra.dataset.listo) return; barra.dataset.listo = '1';
    var base = document.title;
    function mostrar(v, foco) {
      if (!TITULOS[v]) v = 'inicio';
      document.querySelectorAll('[data-vista]').forEach(function (el) { el.hidden = el.getAttribute('data-vista').split(' ').indexOf(v) < 0; });
      document.body.classList.toggle('sw-subvista', v !== 'inicio');
      barra.hidden = v === 'inicio'; tit.textContent = TITULOS[v] || '';
      document.title = v === 'inicio' ? base : TITULOS[v] + ' · ' + base;
      document.querySelectorAll('.revela[data-vista]').forEach(function (el) { if (!el.hidden) el.classList.add('visto'); });
      window.scrollTo(0, 0);
      if (foco) { var h = v === 'inicio' ? document.querySelector('.sw-entrada') : document.querySelector('[data-vista~="' + v + '"] h2'); if (h) { if (!h.hasAttribute('tabindex') && h.tagName === 'H2') h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); } }
    }
    function actual() { return (location.hash || '').replace('#', ''); }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-ir]'); if (!a) return;
      e.preventDefault(); history.pushState({ sw: 1 }, '', '#' + a.dataset.ir); mostrar(a.dataset.ir, true);
    });
    btn.addEventListener('click', function () {
      if (history.state && history.state.sw) history.back();
      else { history.replaceState(null, '', location.pathname + location.search); mostrar('inicio', true); }
    });
    window.addEventListener('popstate', function () { mostrar(actual(), true); });
    mostrar(actual(), false);
  }

  /* App instalable (PWA): service worker solo para esta página y aviso de instalación.
     Chrome/Android ofrece «Instalar»; en iPhone/iPad se instala desde Compartir → «Agregar a inicio». */
  function instalable() {
    var caja = document.getElementById('sw-instalar'), btn = document.getElementById('sw-instalar-btn'), txt = document.getElementById('sw-instalar-txt');
    if (!caja) return;
    var app = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
    if ('serviceWorker' in navigator && window.isSecureContext) {
      navigator.serviceWorker.register('swing-sw.js', { scope: './anexo-01-swing-en-tu-celular.html' }).catch(function (e) { console.warn('Service worker no registrado:', e); });
    }
    if (app) return;
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), aviso = null;
    if (ios) { txt.innerHTML = 'En Safari toca <b>Compartir</b> <i class="bi bi-box-arrow-up" aria-hidden="true"></i> y luego <b>Agregar a inicio</b>.'; caja.hidden = false; }
    window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); aviso = e; btn.hidden = false; caja.hidden = false; });
    btn.addEventListener('click', function () {
      if (!aviso) return; aviso.prompt();
      aviso.userChoice.then(function () { aviso = null; btn.hidden = true; caja.hidden = true; }, function () {});
    });
    window.addEventListener('appinstalled', function () { caja.hidden = true; });
  }

  /* Arranque en la página del anexo */
  document.addEventListener('DOMContentLoaded', function () {
    var h = document.getElementById('sw-lab'); if (!h || h.dataset.swListo) return;
    var lab = crear(h, { ancho: 300, alto: 300 });
    lab.agregar('ovalo');
    instalable();
    vistas();
    /* referencia de métodos (sección 3) generada desde el mismo catálogo */
    var tb = document.getElementById('sw-ref');
    if (tb) tb.innerHTML = Object.keys(FIG).map(function (k) {
      var d = FIG[k], firma = function (m) { return m ? '<code>g.' + m + '(' + d.args.map(function (a) { return '<span style="color:' + (ARG[a[0]] || '#334155') + '">' + esc(a[0]) + '</span>'; }).join(', ') + ')</code>' : ''; };
      return '<article class="sw-ref__item"><h3><i class="bi ' + d.icono + '" aria-hidden="true"></i> ' + d.nombre + '</h3><p>' + firma(d.draw) + (d.fill ? '<br>' + firma(d.fill) : '') + '</p>' +
        '<ul>' + d.args.map(function (a) { return '<li><code style="color:' + (ARG[a[0]] || '#334155') + '">' + esc(a[0]) + '</code>: ' + esc(a[1]) + '.</li>'; }).join('') + '</ul></article>';
    }).join('');
  });
})();
