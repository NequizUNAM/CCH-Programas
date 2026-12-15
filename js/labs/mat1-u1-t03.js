/* Laboratorio interactivo · MAT1-U1-T03: comparación de números racionales. */
(function () {
  'use strict';
  var raiz = document.getElementById('comparador');
  var svg = document.getElementById('orden-recta');
  if (!raiz || !svg) return;

  var inputA = document.getElementById('orden-a');
  var inputB = document.getElementById('orden-b');
  var error = document.getElementById('orden-error');
  var simbolo = document.getElementById('orden-simbolo');
  var frase = document.getElementById('orden-frase');
  var valorA = raiz.querySelector('[data-valor="a"]');
  var valorB = raiz.querySelector('[data-valor="b"]');
  var ns = 'http://www.w3.org/2000/svg';

  function parsear(raw) {
    var texto = String(raw || '').trim().replace(/−/g, '-');
    var porcentaje = /%$/.test(texto);
    if (porcentaje) texto = texto.slice(0, -1).trim();

    var fraccion = texto.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);
    var valor;
    if (fraccion) {
      var numerador = Number(fraccion[1]);
      var denominador = Number(fraccion[2]);
      if (!denominador) return { error: 'El denominador de una fracción no puede ser cero.' };
      valor = numerador / denominador;
    } else {
      var decimal = texto.replace(',', '.');
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(decimal)) {
        return { error: 'Formato no válido. Escribe una fracción, un decimal o un porcentaje.' };
      }
      valor = Number(decimal);
    }

    if (!isFinite(valor) || Math.abs(valor) > 10000) {
      return { error: 'Usa cantidades entre −10 000 y 10 000.' };
    }
    return { valor: porcentaje ? valor / 100 : valor };
  }

  function formato(n) {
    var texto = String(Number(n.toFixed(5)));
    return texto.replace('.', ',').replace('-', '−');
  }

  function nodo(tag, attrs, text) {
    var e = document.createElementNS(ns, tag);
    Object.keys(attrs).forEach(function (key) { e.setAttribute(key, attrs[key]); });
    if (text != null) e.textContent = text;
    return e;
  }

  function dibujar(a, b) {
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var titulo = nodo('title', {}, 'Recta numérica: A vale ' + formato(a) + ' y B vale ' + formato(b));
    svg.appendChild(titulo);

    var bajo = Math.min(a, b);
    var alto = Math.max(a, b);
    var min = Math.floor(bajo);
    var max = Math.ceil(alto);
    if (max - min < 2) {
      min -= 1;
      max += 1;
    }
    var paso = Math.max(1, Math.ceil((max - min) / 8));
    var inicio = Math.floor(min / paso) * paso;
    var fin = Math.ceil(max / paso) * paso;
    var x0 = 55;
    var x1 = 645;
    var y = 80;
    var posicion = function (v) { return x0 + ((v - inicio) / (fin - inicio)) * (x1 - x0); };

    svg.appendChild(nodo('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: '#002663', 'stroke-width': 3, 'stroke-linecap': 'round' }));
    svg.appendChild(nodo('polygon', { points: (x1 + 9) + ',' + y + ' ' + (x1 - 2) + ',' + (y - 6) + ' ' + (x1 - 2) + ',' + (y + 6), fill: '#002663' }));
    for (var t = inicio; t <= fin; t += paso) {
      var xt = posicion(t);
      svg.appendChild(nodo('line', { x1: xt, y1: y - 8, x2: xt, y2: y + 8, stroke: '#002663', 'stroke-width': 2 }));
      svg.appendChild(nodo('text', { x: xt, y: y + 25, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 700, fill: '#334155' }, formato(t)));
    }
    [
      { letra: 'A', valor: a, color: '#1565C0', puntoY: 72, textoY: 40 },
      { letra: 'B', valor: b, color: '#EF6C00', puntoY: 88, textoY: 145 }
    ].forEach(function (dato) {
      var x = posicion(dato.valor);
      svg.appendChild(nodo('line', { x1: x, y1: dato.puntoY, x2: x, y2: y, stroke: dato.color, 'stroke-width': 2 }));
      svg.appendChild(nodo('circle', { cx: x, cy: dato.puntoY, r: 8, fill: dato.color, stroke: '#fff', 'stroke-width': 2, 'class': 'orden-punto' }));
      svg.appendChild(nodo('text', { x: x, y: dato.textoY, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: dato.color }, dato.letra + ': ' + formato(dato.valor)));
    });
    svg.setAttribute('aria-label', 'Recta numérica. A vale ' + formato(a) + ' y B vale ' + formato(b) + '.');
  }

  function comparar() {
    valorA.textContent = inputA.value.trim() || '—';
    valorB.textContent = inputB.value.trim() || '—';
    var a = parsear(inputA.value);
    var b = parsear(inputB.value);
    if (a.error || b.error) {
      error.className = 'lab-msg tarjeta tarjeta--alerta';
      error.textContent = a.error || b.error;
      simbolo.textContent = '?';
      frase.textContent = 'Corrige las cantidades para ver la comparación.';
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      svg.setAttribute('aria-label', 'Corrige los datos para mostrar la recta numérica.');
      return;
    }
    error.className = 'lab-msg';
    error.textContent = '';
    var relacion = a.valor < b.valor ? '<' : (a.valor > b.valor ? '>' : '=');
    simbolo.textContent = relacion;
    frase.textContent = relacion === '='
      ? 'Las dos escrituras representan el mismo número.'
      : 'La cantidad ' + (relacion === '<' ? 'A queda a la izquierda de B: es menor.' : 'A queda a la derecha de B: es mayor.');
    dibujar(a.valor, b.valor);
  }

  raiz.querySelector('form').addEventListener('submit', function (event) {
    event.preventDefault();
    comparar();
  });
  inputA.addEventListener('input', comparar);
  inputB.addEventListener('input', comparar);
  raiz.querySelectorAll('[data-ejemplo]').forEach(function (boton) {
    boton.addEventListener('click', function () {
      var partes = boton.getAttribute('data-ejemplo').split('|');
      inputA.value = partes[0];
      inputB.value = partes[1];
      comparar();
    });
  });
  raiz.querySelector('[data-restablecer]').addEventListener('click', function () {
    inputA.value = '3/4';
    inputB.value = '0.8';
    comparar();
    inputA.focus();
  });

  var retos = [
    { a: '3/8', b: '5/8', relacion: '<' },
    { a: '0.6', b: '3/5', relacion: '=' },
    { a: '75%', b: '2/3', relacion: '>' },
    { a: '5/8', b: '0.7', relacion: '<' },
    { a: '4/6', b: '2/3', relacion: '=' },
    { a: '-1/4', b: '0.1', relacion: '<' }
  ];
  var numeroReto = 0;
  var aciertos = 0;
  var pregunta = document.getElementById('quiz-pregunta');
  var progreso = document.getElementById('quiz-progreso');
  var puntaje = document.getElementById('quiz-puntaje');
  var retro = document.getElementById('quiz-retro');
  var siguiente = document.getElementById('quiz-siguiente');
  var opciones = document.querySelectorAll('[data-respuesta]');

  function mostrarReto() {
    var reto = retos[numeroReto];
    pregunta.textContent = reto.a + '  ?  ' + reto.b;
    progreso.textContent = 'Reto ' + (numeroReto + 1) + ' de ' + retos.length;
    puntaje.textContent = 'Aciertos: ' + aciertos;
    retro.className = 'orden-retro';
    retro.textContent = 'Elige el símbolo que completa la comparación.';
    siguiente.disabled = true;
    siguiente.textContent = numeroReto === retos.length - 1 ? 'Reiniciar desafío' : 'Siguiente reto';
    opciones.forEach(function (boton) { boton.disabled = false; });
  }

  opciones.forEach(function (boton) {
    boton.addEventListener('click', function () {
      var reto = retos[numeroReto];
      var correcta = boton.getAttribute('data-respuesta') === reto.relacion;
      if (correcta) aciertos += 1;
      var valA = parsear(reto.a).valor;
      var valB = parsear(reto.b).valor;
      retro.className = 'orden-retro ' + (correcta ? 'ok' : 'no');
      retro.textContent = (correcta ? '¡Correcto! ' : 'Casi. La respuesta es ' + reto.relacion + '. ')
        + (reto.relacion === '='
          ? 'Ambas expresiones son fracciones equivalentes y representan el mismo número.'
          : reto.a + ' vale ' + formato(valA) + ' y ' + reto.b + ' vale ' + formato(valB) + '.');
      puntaje.textContent = 'Aciertos: ' + aciertos;
      opciones.forEach(function (opcion) { opcion.disabled = true; });
      siguiente.disabled = false;
    });
  });

  siguiente.addEventListener('click', function () {
    if (numeroReto === retos.length - 1) {
      numeroReto = 0;
      aciertos = 0;
    } else {
      numeroReto += 1;
    }
    mostrarReto();
  });

  comparar();
  mostrarReto();
})();
