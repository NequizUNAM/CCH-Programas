/* «Eventos en Swing» · Anexo A.1 «Swing en tu celular» (CIB2-AX01) y catálogo de componentes (modal).
   Cada evento va en su propia tarjeta: componente simulado para tocar, solo el código del listener (sin la clase completa)
   y una salida que muestra qué pasó. La línea que se ejecuta se ilumina y los valores del evento se muestran al momento. */
(function () {
  'use strict';
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  var KW = /^(public|void|new|if|else|int|return|true|false|this)$/;
  function java(t) {
    var out = '', re = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b\d+\b|[A-Za-z_$][\w$]*)/g, m, last = 0, c, w;
    while ((m = re.exec(t))) {
      out += esc(t.slice(last, m.index)); w = m[0]; c = '';
      if (w.slice(0, 2) === '//') c = 'ide-com'; else if (w[0] === '"') c = 'ide-str'; else if (/^\d/.test(w)) c = 'ide-num';
      else if (KW.test(w)) c = 'ide-kw'; else if (/^[A-Z]/.test(w)) c = 'ide-cls'; else if (t.charAt(re.lastIndex) === '(') c = 'ide-met';
      out += c ? '<span class="' + c + '">' + esc(w) + '</span>' : esc(w); last = re.lastIndex;
    }
    return out + esc(t.slice(last));
  }

  /* Grupos de color: los mismos badges que el catálogo de componentes */
  var GRUPO = { cont: 'Contenedor', boton: 'Botón', texto: 'Texto', lista: 'Selección', menu: 'Menú', tabla: 'Tabla', dialogo: 'Diálogo' };

  /* ---------------- Eventos ----------------
     demo: HTML del componente simulado; enlazar(card, disparar): conecta el toque con el evento;
     disparar(linea, salida, valores) ilumina la línea del método, escribe la salida y muestra los valores del evento. */
  var EVENTOS = [
    { id: 'clic', titulo: 'Clic en un botón', comp: 'JButton', grupo: 'boton', listener: 'ActionListener', metodo: 'actionPerformed(ActionEvent e)',
      desc: 'Ocurre cuando el usuario presiona el botón (con el dedo, el ratón o la tecla Enter cuando tiene el foco).',
      codigo: ['boton.addActionListener(new ActionListener() {', '    public void actionPerformed(ActionEvent e) {', '        etiqueta.setText("¡Hola mundo!");', '    }', '});'],
      demo: '<button type="button" class="jb" data-ev>Saludar</button><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { c.querySelector('[data-ev]').addEventListener('click', function () { f([2, 3], '¡Hola mundo!', { 'e.getActionCommand()': '"Saludar"' }); }); } },
    { id: 'enter', titulo: 'Enter en un campo de texto', comp: 'JTextField', grupo: 'texto', listener: 'ActionListener', metodo: 'actionPerformed(ActionEvent e)',
      desc: 'En un JTextField, el evento de acción ocurre al presionar Enter. Con getText() se lee lo escrito.',
      codigo: ['campo.addActionListener(new ActionListener() {', '    public void actionPerformed(ActionEvent e) {', '        etiqueta.setText("Hola, " + campo.getText());', '    }', '});'],
      demo: '<input class="jt" data-ev type="text" placeholder="Escribe tu nombre y Enter" enterkeyhint="done" maxlength="30"><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { var i = c.querySelector('[data-ev]'); i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); f([2, 3], 'Hola, ' + i.value, { 'campo.getText()': '"' + i.value + '"' }); } }); } },
    { id: 'tecla', titulo: 'Cada tecla que se suelta', comp: 'JTextField', grupo: 'texto', listener: 'KeyListener (KeyAdapter)', metodo: 'keyReleased(KeyEvent e)',
      desc: 'Ocurre cada vez que se suelta una tecla. KeyAdapter permite escribir solo el método que necesitas.',
      codigo: ['campo.addKeyListener(new KeyAdapter() {', '    public void keyReleased(KeyEvent e) {', '        etiqueta.setText("Letras: " + campo.getText().length());', '    }', '});'],
      demo: '<input class="jt" data-ev type="text" placeholder="Escribe algo" maxlength="40"><span class="jl" data-sal>Letras: 0</span>',
      enlazar: function (c, f) { var i = c.querySelector('[data-ev]'); i.addEventListener('input', function () { var k = i.value.slice(-1); f([2, 3], 'Letras: ' + i.value.length, { 'e.getKeyChar()': k ? "'" + k + "'" : '(borrar)' }); }); } },
    { id: 'combo', titulo: 'Elegir en una lista desplegable', comp: 'JComboBox', grupo: 'lista', listener: 'ItemListener', metodo: 'itemStateChanged(ItemEvent e)',
      desc: 'Ocurre cuando cambia la opción elegida. Se pregunta si el cambio fue de selección con ItemEvent.SELECTED.',
      codigo: ['combo.addItemListener(new ItemListener() {', '    public void itemStateChanged(ItemEvent e) {', '        if (e.getStateChange() == ItemEvent.SELECTED) {', '            etiqueta.setText("Hola, elegiste " + e.getItem());', '        }', '    }', '});'],
      demo: '<select class="jc" data-ev><option>Java</option><option>Python</option><option>C++</option><option>JavaScript</option></select><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { var s = c.querySelector('[data-ev]'); s.addEventListener('change', function () { f([2, 3, 4], 'Hola, elegiste ' + s.value, { 'e.getItem()': '"' + s.value + '"', 'e.getStateChange()': 'ItemEvent.SELECTED' }); }); } },
    { id: 'check', titulo: 'Marcar una casilla', comp: 'JCheckBox', grupo: 'boton', listener: 'ItemListener', metodo: 'itemStateChanged(ItemEvent e)',
      desc: 'Ocurre al marcar o desmarcar. isSelected() dice si quedó marcada.',
      codigo: ['casilla.addItemListener(new ItemListener() {', '    public void itemStateChanged(ItemEvent e) {', '        etiqueta.setText(casilla.isSelected() ? "Hola, la marcaste" : "Desmarcada");', '    }', '});'],
      demo: '<label class="jx"><input type="checkbox" data-ev> Acepto saludar</label><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { var x = c.querySelector('[data-ev]'); x.addEventListener('change', function () { f([2, 3], x.checked ? 'Hola, la marcaste' : 'Desmarcada', { 'casilla.isSelected()': String(x.checked) }); }); } },
    { id: 'radio', titulo: 'Elegir una opción', comp: 'JRadioButton', grupo: 'boton', listener: 'ActionListener', metodo: 'actionPerformed(ActionEvent e)',
      desc: 'Los botones de opción se agrupan con ButtonGroup para que solo uno quede elegido. Cada uno avisa con un evento de acción.',
      codigo: ['opcion.addActionListener(new ActionListener() {', '    public void actionPerformed(ActionEvent e) {', '        etiqueta.setText("Hola, turno " + e.getActionCommand());', '    }', '});'],
      demo: '<span class="jr" data-ev><label><input type="radio" name="{{id}}" value="matutino"> Matutino</label><label><input type="radio" name="{{id}}" value="vespertino"> Vespertino</label></span><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { c.querySelectorAll('[data-ev] input').forEach(function (r) { r.addEventListener('change', function () { f([2, 3], 'Hola, turno ' + r.value, { 'e.getActionCommand()': '"' + r.value + '"' }); }); }); } },
    { id: 'slider', titulo: 'Mover un deslizador', comp: 'JSlider', grupo: 'lista', listener: 'ChangeListener', metodo: 'stateChanged(ChangeEvent e)',
      desc: 'Ocurre mientras se mueve el deslizador. getValue() da el valor actual.',
      codigo: ['deslizador.addChangeListener(new ChangeListener() {', '    public void stateChanged(ChangeEvent e) {', '        etiqueta.setText("Valor: " + deslizador.getValue());', '    }', '});'],
      demo: '<input class="js" data-ev type="range" min="0" max="100" value="50" aria-label="Deslizador"><span class="jl" data-sal>Valor: 50</span>',
      enlazar: function (c, f) { var s = c.querySelector('[data-ev]'); s.addEventListener('input', function () { f([2, 3], 'Valor: ' + s.value, { 'deslizador.getValue()': s.value }); }); } },
    { id: 'raton', titulo: 'Tocar el panel', comp: 'JPanel', grupo: 'cont', listener: 'MouseListener (MouseAdapter)', metodo: 'mouseClicked(MouseEvent e)',
      desc: 'Ocurre al hacer clic (o tocar) sobre el componente. e.getX() y e.getY() dicen dónde, medido desde su esquina superior izquierda.',
      codigo: ['panel.addMouseListener(new MouseAdapter() {', '    public void mouseClicked(MouseEvent e) {', '        etiqueta.setText("Hola en (" + e.getX() + ", " + e.getY() + ")");', '    }', '});'],
      demo: '<div class="jp" data-ev role="button" tabindex="0" aria-label="Panel: tócalo"><span class="jp__marca" hidden></span><span class="jp__txt">Toca aquí</span></div><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { var p = c.querySelector('[data-ev]'), mk = p.querySelector('.jp__marca');
        function en(x, y) { mk.hidden = false; mk.style.left = x + 'px'; mk.style.top = y + 'px'; f([2, 3], 'Hola en (' + x + ', ' + y + ')', { 'e.getX()': x, 'e.getY()': y }); }
        p.addEventListener('click', function (e) { var r = p.getBoundingClientRect(); en(Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)); });
        p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); en(Math.round(p.clientWidth / 2), Math.round(p.clientHeight / 2)); } }); } },
    { id: 'arrastre', titulo: 'Arrastrar sobre el panel', comp: 'JPanel', grupo: 'cont', listener: 'MouseMotionListener (MouseMotionAdapter)', metodo: 'mouseDragged(MouseEvent e)',
      desc: 'Ocurre muchas veces mientras se arrastra con el botón presionado o con el dedo sobre la pantalla.',
      codigo: ['panel.addMouseMotionListener(new MouseMotionAdapter() {', '    public void mouseDragged(MouseEvent e) {', '        etiqueta.setText("Arrastrando: " + e.getX() + ", " + e.getY());', '    }', '});'],
      demo: '<div class="jp jp--arr" data-ev aria-label="Panel: arrastra el dedo"><span class="jp__marca" hidden></span><span class="jp__txt">Arrastra el dedo aquí</span></div><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { var p = c.querySelector('[data-ev]'), mk = p.querySelector('.jp__marca'), on = false, t = 0;
        p.addEventListener('pointerdown', function (e) { on = true; p.setPointerCapture(e.pointerId); });
        p.addEventListener('pointermove', function (e) { if (!on) return; var r = p.getBoundingClientRect(), x = Math.round(Math.max(0, Math.min(r.width, e.clientX - r.left))), y = Math.round(Math.max(0, Math.min(r.height, e.clientY - r.top)));
          mk.hidden = false; mk.style.left = x + 'px'; mk.style.top = y + 'px'; var ahora = Date.now(); if (ahora - t > 50) { t = ahora; f([2, 3], 'Arrastrando: ' + x + ', ' + y, { 'e.getX()': x, 'e.getY()': y }); } });
        ['pointerup', 'pointercancel'].forEach(function (n) { p.addEventListener(n, function () { on = false; }); }); } },
    { id: 'foco', titulo: 'Ganar y perder el foco', comp: 'JTextField', grupo: 'texto', listener: 'FocusListener', metodo: 'focusGained(FocusEvent e) · focusLost(FocusEvent e)',
      desc: 'focusGained ocurre al entrar al campo y focusLost al salir de él (por ejemplo, al tocar otro lugar).',
      codigo: ['campo.addFocusListener(new FocusListener() {', '    public void focusGained(FocusEvent e) {', '        etiqueta.setText("Hola, estás en el campo");', '    }', '    public void focusLost(FocusEvent e) {', '        etiqueta.setText("Saliste del campo");', '    }', '});'],
      demo: '<input class="jt" data-ev type="text" placeholder="Toca aquí y luego fuera"><span class="jl" data-sal>(etiqueta vacía)</span>',
      enlazar: function (c, f) { var i = c.querySelector('[data-ev]'); i.addEventListener('focus', function () { f([2, 3], 'Hola, estás en el campo', {}); }); i.addEventListener('blur', function () { f([5, 6], 'Saliste del campo', {}); }); } },
    { id: 'menu', titulo: 'Elegir una opción del menú', comp: 'JMenuItem', grupo: 'menu', listener: 'ActionListener', metodo: 'actionPerformed(ActionEvent e)',
      desc: 'Cada opción de un menú (JMenuItem) avisa con un evento de acción, igual que un botón.',
      codigo: ['saludo.addActionListener(new ActionListener() {', '    public void actionPerformed(ActionEvent e) {', '        JOptionPane.showMessageDialog(null, "Hola desde el menú");', '    }', '});'],
      demo: '<div class="jm"><button type="button" class="jm__menu" aria-expanded="false">Archivo ▾</button><div class="jm__lista" hidden><button type="button" class="jm__item" data-ev>Saludo</button><button type="button" class="jm__item" disabled>Salir</button></div></div><span class="jl" data-sal>(sin mensaje)</span>',
      enlazar: function (c, f) { var b = c.querySelector('.jm__menu'), l = c.querySelector('.jm__lista');
        b.addEventListener('click', function () { var a = l.hidden; l.hidden = !a; b.setAttribute('aria-expanded', a ? 'true' : 'false'); });
        c.querySelector('[data-ev]').addEventListener('click', function () { l.hidden = true; b.setAttribute('aria-expanded', 'false'); f([2, 3], 'Mensaje: «Hola desde el menú»', { 'e.getActionCommand()': '"Saludo"' }); }); } },
    { id: 'ventana', titulo: 'Cerrar la ventana', comp: 'JFrame', grupo: 'cont', listener: 'WindowListener (WindowAdapter)', metodo: 'windowClosing(WindowEvent e)',
      desc: 'Ocurre cuando el usuario intenta cerrar la ventana con la X. Sirve para despedirse o preguntar si desea salir.',
      codigo: ['ventana.addWindowListener(new WindowAdapter() {', '    public void windowClosing(WindowEvent e) {', '        System.out.println("¡Adiós, hasta luego!");', '    }', '});'],
      demo: '<div class="jw"><div class="jw__barra"><span>Mi ventana</span><button type="button" class="jw__x" data-ev aria-label="Cerrar ventana">×</button></div><div class="jw__cuerpo">Contenido</div></div><span class="jl" data-sal>(consola vacía)</span>',
      enlazar: function (c, f) { var w = c.querySelector('.jw'); c.querySelector('[data-ev]').addEventListener('click', function () { w.classList.add('jw--cierra'); setTimeout(function () { w.classList.remove('jw--cierra'); }, 900); f([2, 3], 'Consola: ¡Adiós, hasta luego!', { 'e.getID()': 'WINDOW_CLOSING' }); }); } }
  ];

  function tarjeta(ev, i) {
    var d = document.createElement('details'); d.className = 'ev'; d.id = 'ev-' + ev.id; if (i === 0) d.open = true;
    d.innerHTML = '<summary class="ev__sum"><span class="cbadge cbadge--' + ev.grupo + '">' + ev.comp + '</span><span class="ev__tit">' + esc(ev.titulo) + '</span><span class="ev__lis">' + esc(ev.listener) + '</span></summary>' +
      '<div class="ev__cuerpo"><p class="ev__desc">' + esc(ev.desc) + '</p>' +
      '<p class="ev__met">Método: <code>' + esc(ev.metodo) + '</code></p>' +
      '<div class="ev__demo">' + ev.demo.replace(/\{\{id\}\}/g, 'r-' + ev.id) + '</div>' +
      '<div class="ev__vals" aria-live="polite"></div>' +
      '<div class="sw-ide sw-ide--mini"><div class="sw-ide__barra"><span class="sw-ide__puntos" aria-hidden="true"><i></i><i></i><i></i></span><span class="sw-ide__tab">' + esc(ev.listener.split(' ')[0]) + '</span></div>' +
      '<pre class="sw-ide__pre"><code>' + ev.codigo.map(function (l, n) { return '<span class="ln" data-l="' + (n + 1) + '">' + (java(l) || ' ') + '</span>'; }).join('\n') + '</code></pre></div></div>';
    var sal = d.querySelector('[data-sal]'), vals = d.querySelector('.ev__vals'), tm = null;
    ev.enlazar(d, function (lineas, texto, valores) {
      sal.textContent = texto; sal.classList.remove('jl--on'); void sal.offsetWidth; sal.classList.add('jl--on');
      d.querySelectorAll('.ln').forEach(function (s) { s.classList.toggle('ln--on', lineas.indexOf(+s.dataset.l) >= 0); });
      vals.innerHTML = Object.keys(valores).map(function (k) { return '<span class="ev__val"><code>' + esc(k) + '</code> = <b>' + esc(valores[k]) + '</b></span>'; }).join('');
      clearTimeout(tm); tm = setTimeout(function () { d.querySelectorAll('.ln--on').forEach(function (s) { s.classList.remove('ln--on'); }); }, 2200);
    });
    return d;
  }

  /* ---------------- Catálogo de componentes (modal) ---------------- */
  var COMPONENTES = [
    ['cont', 'JFrame', 'La ventana principal, con barra de título y botones para minimizar, maximizar y cerrar.'],
    ['cont', 'JPanel', 'Contenedor sin borde que agrupa componentes dentro de la ventana; también sirve para dibujar.'],
    ['cont', 'JDialog', 'Ventana secundaria para pedir o mostrar algo sin cerrar la principal.'],
    ['cont', 'JScrollPane', 'Agrega barras de desplazamiento a un componente grande, como un JTextArea o una JTable.'],
    ['cont', 'JTabbedPane', 'Organiza paneles en pestañas.'],
    ['boton', 'JButton', 'Botón que ejecuta una acción al presionarlo.'],
    ['boton', 'JToggleButton', 'Botón que se queda presionado o suelto, como un interruptor.'],
    ['boton', 'JCheckBox', 'Casilla que se marca o desmarca; se pueden marcar varias.'],
    ['boton', 'JRadioButton', 'Opción de un grupo; con ButtonGroup solo una queda elegida.'],
    ['boton', 'ButtonGroup', 'Agrupa botones de opción para que sean excluyentes (no se ve en pantalla).'],
    ['texto', 'JLabel', 'Etiqueta que muestra texto o una imagen; el usuario no la edita.'],
    ['texto', 'JTextField', 'Campo de una sola línea para escribir texto.'],
    ['texto', 'JPasswordField', 'Campo de texto que oculta lo escrito con puntos.'],
    ['texto', 'JTextArea', 'Área de varias líneas para escribir texto largo.'],
    ['texto', 'JFormattedTextField', 'Campo que acepta un formato, como una fecha o un número.'],
    ['lista', 'JComboBox', 'Lista desplegable: muestra una opción y al tocarla se abren las demás.'],
    ['lista', 'JList', 'Lista visible de opciones; permite elegir una o varias.'],
    ['lista', 'JSpinner', 'Campo con flechas para subir o bajar un valor.'],
    ['lista', 'JSlider', 'Deslizador para elegir un número dentro de un rango.'],
    ['lista', 'JProgressBar', 'Barra que muestra el avance de una tarea.'],
    ['menu', 'JMenuBar', 'Barra de menús en la parte superior de la ventana.'],
    ['menu', 'JMenu', 'Menú de la barra (por ejemplo, Archivo) que contiene opciones.'],
    ['menu', 'JMenuItem', 'Opción dentro de un menú; avisa con un evento de acción.'],
    ['menu', 'JPopupMenu', 'Menú emergente que aparece, por ejemplo, con clic derecho.'],
    ['menu', 'JToolBar', 'Barra de herramientas con botones de acceso rápido.'],
    ['tabla', 'JTable', 'Tabla de filas y columnas para mostrar o editar datos.'],
    ['tabla', 'JTree', 'Árbol de elementos que se abren y cierran, como carpetas.'],
    ['dialogo', 'JOptionPane', 'Cuadros listos para mostrar un mensaje, confirmar o pedir un dato.'],
    ['dialogo', 'JFileChooser', 'Ventana para elegir un archivo o una carpeta.'],
    ['dialogo', 'JColorChooser', 'Ventana para elegir un color.']
  ];
  function catalogo(host) {
    var grupos = Object.keys(GRUPO);
    host.innerHTML = '<label class="cat-buscar"><i class="bi bi-search" aria-hidden="true"></i><span class="visually-hidden">Buscar componente</span><input type="search" placeholder="Buscar: JButton, lista, texto…" autocomplete="off"></label>' +
      '<div class="cat-filtros" role="group" aria-label="Filtrar por tipo"><button type="button" class="cat-f on" data-g="" aria-pressed="true">Todos</button>' +
      grupos.map(function (g) { return '<button type="button" class="cat-f cbadge cbadge--' + g + '" data-g="' + g + '" aria-pressed="false">' + GRUPO[g] + '</button>'; }).join('') + '</div>' +
      '<ul class="cat-lista">' + COMPONENTES.map(function (c) {
        return '<li data-g="' + c[0] + '" data-t="' + (c[1] + ' ' + c[2] + ' ' + GRUPO[c[0]]).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '') + '"><span class="cbadge cbadge--' + c[0] + '">' + c[1] + '</span><span class="cat-desc">' + esc(c[2]) + '</span><span class="cat-tipo">' + GRUPO[c[0]] + '</span></li>';
      }).join('') + '</ul><p class="cat-vacio" hidden>Ningún componente coincide.</p>';
    var input = host.querySelector('input'), g = '';
    function filtrar() {
      var q = input.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(), n = 0;
      host.querySelectorAll('.cat-lista li').forEach(function (li) { var ok = (!g || li.dataset.g === g) && (!q || li.dataset.t.indexOf(q) >= 0); li.hidden = !ok; if (ok) n++; });
      host.querySelector('.cat-vacio').hidden = n > 0;
    }
    input.addEventListener('input', filtrar);
    host.querySelector('.cat-filtros').addEventListener('click', function (e) {
      var b = e.target.closest('.cat-f'); if (!b) return; g = b.dataset.g;
      host.querySelectorAll('.cat-f').forEach(function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      filtrar();
    });
  }

  window.SwingEventos = { eventos: EVENTOS, componentes: COMPONENTES, tarjeta: tarjeta, catalogo: catalogo };
  document.addEventListener('DOMContentLoaded', function () {
    var h = document.getElementById('sw-eventos'); if (h && !h.children.length) EVENTOS.forEach(function (ev, i) { h.appendChild(tarjeta(ev, i)); });
    ['sw-catalogo', 'sw-catalogo-vista'].forEach(function (id) { var c = document.getElementById(id); if (c && !c.children.length) catalogo(c); });
  });
})();
