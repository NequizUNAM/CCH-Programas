/* FOCOS BINARIOS Y CARDS DE CONVERSIÓN (G42). Pieza única para todo Cibernética; sin librerías externas.
   Base: «Conversiones numéricas» del Aula (CCH-Docs): conversor en vivo y simulador de interruptores y focos.
   - Focos.fila(bits, op): fila de focos en grupos de 4 bits. La usan 2.1 (panel), 2.2 (entero en n bits) y el anexo A.2 (ASCII).
       op.signo: el primer foco pesa −2^(n−1) (complemento a dos) · op.hex: dígito hexadecimal bajo cada grupo · op.grupos: nombres
   - Focos.panel(raiz): cards editables (decimal, hexadecimal, binario, octal) enlazadas con los focos. Solo en 2.1.
   - Fondo claro u oscuro para los focos (G67): botones «Claro / Oscuro» sobre la caja; la elección se guarda en localStorage (fb-fondo).
   Colores: css/main.css, «Paleta común». */
(function () {
  'use strict';
  var FOCO = '<svg class="fb-foco" viewBox="0 0 24 30" aria-hidden="true"><path class="fb-luz" d="M12 2a8 8 0 0 0-4.6 14.5c.9.7 1.4 1.6 1.4 2.6V20h6.4v-.9c0-1 .5-1.9 1.4-2.6A8 8 0 0 0 12 2z"/><path class="fb-rosca" d="M9 22.5h6M9.6 25.2h4.8M11 27.8h2"/></svg>';
  function pad(s, n) { s = String(s); while (s.length < n) s = '0' + s; return s; }
  function pesos(n, signo) { var P = []; for (var i = 0; i < n; i++) P.push((signo && i === 0 ? -1 : 1) * Math.pow(2, n - 1 - i)); return P; }
  function txt(v) { return String(v).replace('-', '−'); }
  function valor(bits, signo) { var P = pesos(bits.length, signo), v = 0; bits.split('').forEach(function (b, i) { if (b === '1') v += P[i]; }); return v; }
  /* suma de los pesos encendidos: «128 + 32 + 8» */
  function suma(bits, signo) {
    var P = pesos(bits.length, signo), T = P.filter(function (p, i) { return bits[i] === '1'; });
    return T.length ? T.map(function (p, i) { return (i ? ' + ' : '') + '<span class="fb-p">' + txt(p) + '</span>'; }).join('') : '<span class="fb-p">0</span>';
  }
  function fila(bits, op) {
    op = op || {}; var n = bits.length, P = pesos(n, op.signo), h = '', i = 0, g = 0, largo = n % 4 || 4;
    while (i < n) {
      var gr = '';
      for (var k = 0; k < largo; k++, i++) {
        var on = bits[i] === '1', e = n - 1 - i;
        gr += '<button type="button" class="fb-bit' + (on ? ' on' : '') + (P[i] < 0 ? ' fb-neg' : '') + '" data-bit="' + i + '" aria-pressed="' + on + '" aria-label="Foco de peso ' + txt(P[i]) + ', ' + (on ? 'encendido' : 'apagado') + '">' +
          '<span class="fb-pot">' + (P[i] < 0 ? '−' : '') + '2<sup>' + e + '</sup></span><span class="fb-peso">' + txt(P[i]) + '</span>' + FOCO + '<span class="fb-v">' + bits[i] + '</span></button>';
      }
      var t = bits.slice(i - largo, i);
      h += '<div class="fb-grupo" style="--n:' + largo + '">' + (op.grupos ? '<span class="fb-gt">' + op.grupos[g] + '</span>' : '') + '<div class="fb-bits">' + gr + '</div>' +
        (op.hex ? '<span class="fb-hex"><span class="b2">' + t + '</span> = <b class="b16">' + parseInt(t, 2).toString(16).toUpperCase() + '</b></span>' : '') + '</div>';
      largo = 4; g++;
    }
    return '<div class="fb-fila" role="group" aria-label="' + n + ' focos: un bit por posición">' + h + '</div>';
  }
  /* avisa del foco pulsado y conserva el foco del teclado al repintar */
  function alPulsar(caja, f) {
    caja.addEventListener('click', function (e) {
      var b = e.target.closest('[data-bit]'); if (!b || !caja.contains(b)) return;
      var i = +b.dataset.bit; f(i); var q = caja.querySelector('[data-bit="' + i + '"]'); if (q) q.focus({ preventScroll: true });
    });
  }
  function cambia(bits, i) { return bits.slice(0, i) + (bits[i] === '1' ? '0' : '1') + bits.slice(i + 1); }

  var VALIDO = { 2: /^[01]+$/, 8: /^[0-7]+$/, 10: /^[0-9]+$/, 16: /^[0-9A-F]+$/ }, DIG = { 2: '0 y 1', 8: '0 a 7', 10: '0 a 9', 16: '0 a 9 y A a F' }, MAX = 65535;
  function panel(raiz) {
    var $ = function (s) { return raiz.querySelector(s); }, caja = $('.fb-caja'), out = $('.fb-suma'), msg = $('.fb-msg'), reto = $('.fb-reto'), cards = [].slice.call(raiz.querySelectorAll('[data-fb-base]'));
    var v = 0, n = 8, meta = null, reloj = null, bCont = $('[data-fb="cont"]');
    fondo(raiz, caja);
    function escribe(menos) { cards.forEach(function (c) { c.classList.remove('fb-mal'); c.removeAttribute('aria-invalid'); if (c !== menos) c.value = v.toString(+c.dataset.fbBase).toUpperCase(); }); }
    function pinta(menos) {
      var bits = pad(v.toString(2), n);
      escribe(menos);
      caja.innerHTML = fila(bits, { hex: true });
      out.innerHTML = suma(bits) + ' = <b class="b10">' + v + '</b>';
      if (meta !== null) {
        var ok = v === meta; reto.className = 'fb-reto' + (ok ? ' ok' : '');
        reto.innerHTML = ok ? '¡Lo lograste! ' + suma(bits) + ' = <b class="b10">' + meta + '</b>. Pulsa «Reto» para otro número.' : 'Reto: enciende los focos que suman <b class="b10">' + meta + '</b>. Llevas ' + v + (v > meta ? ' (te pasaste).' : '.');
        if (ok) meta = null;
      }
    }
    function pon(x, menos) { v = x; n = x > 255 ? 16 : 8; msg.textContent = ''; pinta(menos); }
    function para() { if (!reloj) return; clearInterval(reloj); reloj = null; bCont.textContent = 'Contar de 1 en 1'; bCont.setAttribute('aria-pressed', 'false'); }
    cards.forEach(function (c) {
      c.addEventListener('input', function () {
        para(); var b = +c.dataset.fbBase, s = c.value.trim().toUpperCase(), e = '';
        if (!s) e = 'Escribe un número.'; else if (!VALIDO[b].test(s)) e = 'En base ' + b + ' solo se usan los dígitos ' + DIG[b] + '.'; else if (parseInt(s, b) > MAX) e = 'El número más grande es 65535 (16 focos encendidos).';
        if (e) { c.classList.add('fb-mal'); c.setAttribute('aria-invalid', 'true'); msg.textContent = e; return; }
        pon(parseInt(s, b), c);
      });
      c.addEventListener('blur', function () { msg.textContent = ''; escribe(); }); /* sin redibujar los focos: se perdería el toque que quitó el cursor */
    });
    alPulsar(caja, function (i) { para(); v = parseInt(cambia(pad(v.toString(2), n), i), 2); msg.textContent = ''; pinta(); });
    raiz.addEventListener('click', function (e) {
      var b = e.target.closest('[data-fb]'); if (!b) return; var f = b.dataset.fb;
      if (f === 'cont') {
        if (reloj) { para(); return; }
        b.textContent = 'Pausar'; b.setAttribute('aria-pressed', 'true'); reloj = setInterval(function () { v = (v + 1) % Math.pow(2, n); pinta(); }, 700); return;
      }
      para();
      if (f === 'cero') pon(0); else if (f === 'todo') pon(255); else if (f === 'azar') pon(Math.floor(Math.random() * 256));
      else if (f === 'reto') { do { meta = 1 + Math.floor(Math.random() * 255); } while (meta === v); reto.hidden = false; pon(0); }
    });
    pon(parseInt($('[data-fb-base="10"]').value, 10) || 0);
    return { pon: pon };
  }
  /* selector de fondo de los focos: claro (por defecto) u oscuro */
  function fondo(raiz, caja) {
    var g = document.createElement('div'), f = 'claro';
    try { f = localStorage.getItem('fb-fondo') === 'oscuro' ? 'oscuro' : 'claro'; } catch (e) {}
    g.className = 'fb-fondo'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Fondo de los focos');
    g.innerHTML = '<span>Fondo de los focos:</span><button type="button" data-fb-fondo="claro"><i class="bi bi-sun-fill" aria-hidden="true"></i> Claro</button><button type="button" data-fb-fondo="oscuro"><i class="bi bi-moon-stars-fill" aria-hidden="true"></i> Oscuro</button>';
    caja.parentNode.insertBefore(g, caja);
    function usa(x) { f = x; caja.classList.toggle('fb-oscuro', x === 'oscuro'); [].forEach.call(g.querySelectorAll('[data-fb-fondo]'), function (b) { b.setAttribute('aria-pressed', b.dataset.fbFondo === x); }); }
    g.addEventListener('click', function (e) { var b = e.target.closest('[data-fb-fondo]'); if (!b) return; usa(b.dataset.fbFondo); try { localStorage.setItem('fb-fondo', f); } catch (e2) {} });
    usa(f);
  }
  window.Focos = { fila: fila, suma: suma, valor: valor, cambia: cambia, alPulsar: alPulsar, panel: panel };
})();
