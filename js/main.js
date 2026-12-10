// Comportamiento del sitio (reemplaza webflow.js)
(function () {
  // Menú mobile
  var nav = document.querySelector('.nav');
  var button = document.getElementById('menu-button');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  }
  if (nav && button) {
    button.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
    nav.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
  }

  // Aviso si el dispositivo no tiene cliente de correo (mismo código que en Webflow)
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener('click', function () {
      var timeout = setTimeout(function () {
        alert('Parece que tu dispositivo no tiene configurado un cliente de correo. Podés copiar este correo y enviarlo manualmente: ' + link.href.replace('mailto:', ''));
      }, 1000);
      window.addEventListener('blur', function () { clearTimeout(timeout); }, { once: true });
    });
  });
})();
