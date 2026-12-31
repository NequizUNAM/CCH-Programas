/* ACCESO: candado de la página principal, del menú «Asignaturas» y de las temáticas del índice de cada asignatura.
   Se calcula el MD5 de lo que se escribe y se compara con APP.accesoMd5 (config.js); la contraseña no se guarda en el sitio.
   Al acertar, la sesión del navegador queda abierta (sessionStorage) hasta cerrar la pestaña o pulsar «Bloquear de nuevo».
   Aviso: es un candado de interfaz en un sitio estático; quien conozca la URL de una página puede abrirla directamente. */
(function () {
  'use strict';

  /* MD5 (RFC 1321) sobre los bytes UTF-8 del texto. Devuelve 32 dígitos hexadecimales en minúsculas. */
  var S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  var K = []; for (var q = 0; q < 64; q++) K[q] = Math.floor(Math.abs(Math.sin(q + 1)) * 4294967296) | 0;
  function md5(texto) {
    var s = unescape(encodeURIComponent(String(texto))), n = s.length, w = [], i;
    for (i = 0; i < n; i++) w[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8);
    w[n >> 2] |= 0x80 << ((n % 4) * 8);
    var nw = (((n + 8) >> 6) + 1) * 16;
    for (i = 0; i < nw; i++) w[i] = w[i] | 0;
    w[nw - 2] = n * 8;
    var h = [0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476];
    for (var b = 0; b < nw; b += 16) {
      var a = h[0], B = h[1], c = h[2], d = h[3], f, g, t, x;
      for (i = 0; i < 64; i++) {
        if (i < 16) { f = (B & c) | (~B & d); g = i; }
        else if (i < 32) { f = (d & B) | (~d & c); g = (5 * i + 1) % 16; }
        else if (i < 48) { f = B ^ c ^ d; g = (3 * i + 5) % 16; }
        else { f = c ^ (B | ~d); g = (7 * i) % 16; }
        t = d; d = c; c = B;
        x = (a + f + K[i] + w[b + g]) | 0;
        B = (B + ((x << S[i]) | (x >>> (32 - S[i])))) | 0;
        a = t;
      }
      h[0] = (h[0] + a) | 0; h[1] = (h[1] + B) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    }
    return h.map(function (v) { var r = ''; for (var j = 0; j < 4; j++) r += ('0' + ((v >>> (j * 8)) & 255).toString(16)).slice(-2); return r; }).join('');
  }

  /* Muestra el candado en lugar de la lista de asignaturas; al acertar llama a alAbrir().
     op (opcional): { host: elemento donde va el candado, texto: indicación, ocultos: elementos que se esconden mientras tanto }.
     Sin op es el candado de la página principal. */
  function candado(alAbrir, op) {
    op = op || {};
    var host = op.host || document.getElementById('lista-materias'),
      ocultos = op.ocultos || [document.getElementById('chips'), document.querySelector('.buscador')],
      texto = op.texto || 'Escribe la contraseña para ver las asignaturas y usar el menú «Asignaturas».';
    ocultos.forEach(function (e) { if (e) e.style.display = 'none'; });
    host.innerHTML =
      '<section class="candado rv" id="acceso" aria-labelledby="candado-t">' +
        '<span class="candado__ico" aria-hidden="true"><i class="bi bi-lock-fill"></i></span>' +
        '<h2 id="candado-t">Contenido protegido</h2>' +
        '<p>' + texto + '</p>' +
        '<form class="candado__form" novalidate>' +
          '<input type="text" name="usuario" value="aula" autocomplete="username" class="visually-hidden" tabindex="-1" aria-hidden="true" readonly>' +
          '<label class="visually-hidden" for="clave">Contraseña</label>' +
          '<input type="password" id="clave" name="clave" placeholder="Contraseña" autocomplete="current-password" required>' +
          '<button type="button" class="candado__ver" aria-label="Mostrar la contraseña" aria-pressed="false"><i class="bi bi-eye" aria-hidden="true"></i></button>' +
          '<button type="submit" class="candado__btn"><i class="bi bi-unlock-fill" aria-hidden="true"></i> Desbloquear</button>' +
        '</form>' +
        '<p class="candado__err" role="alert"></p>' +
      '</section>';
    var form = host.querySelector('form'), inp = host.querySelector('#clave'), err = host.querySelector('.candado__err'), ver = host.querySelector('.candado__ver');
    ver.addEventListener('click', function () {
      var mostrar = inp.type === 'password'; inp.type = mostrar ? 'text' : 'password';
      ver.setAttribute('aria-pressed', mostrar ? 'true' : 'false'); ver.setAttribute('aria-label', mostrar ? 'Ocultar la contraseña' : 'Mostrar la contraseña');
      ver.innerHTML = '<i class="bi ' + (mostrar ? 'bi-eye-slash' : 'bi-eye') + '" aria-hidden="true"></i>'; inp.focus();
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var h = md5(inp.value);
      if (APP.claveValida ? APP.claveValida(h) : h === APP.accesoMd5) {
        APP.abrir(h);
        ocultos.forEach(function (el) { if (el) el.style.display = ''; });
        document.dispatchEvent(new CustomEvent('acceso:abierto'));
        alAbrir();
      } else {
        err.textContent = inp.value ? 'Contraseña incorrecta. Revisa mayúsculas y minúsculas e inténtalo de nuevo.' : 'Escribe la contraseña.';
        form.classList.remove('candado__form--mal'); void form.offsetWidth; form.classList.add('candado__form--mal');
        inp.select();
      }
    });
    if (location.hash === '#acceso') inp.focus();
  }

  window.Acceso = { md5: md5, candado: candado };
})();
