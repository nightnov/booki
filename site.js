(function () {
  var c = window.BOOKI || {};

  // Menu téléphone
  var b = document.querySelector('.menu-btn'), m = document.querySelector('.menu-tel');
  if (b && m) {
    b.addEventListener('click', function () {
      var ouvert = m.classList.toggle('ouvert');
      b.setAttribute('aria-expanded', ouvert);
      b.innerHTML = ouvert
        ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>'
        : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>';
      b.setAttribute('aria-label', ouvert ? 'Fermer le menu' : 'Ouvrir le menu');
    });
  }

  // Email
  document.querySelectorAll('[data-email]').forEach(function (el) {
    if (c.email) { el.textContent = c.email; if (el.tagName === 'A') el.href = 'mailto:' + c.email; }
    else { var bloc = el.closest('[data-si-email]'); (bloc || el).hidden = true; }
  });

  // Fichier APK
  document.querySelectorAll('[data-apk]').forEach(function (el) {
    if (c.apk) { el.href = c.apk; el.setAttribute('download', 'Booki.apk'); }
    else { el.setAttribute('aria-disabled', 'true'); var t = el.querySelector('span'); if (t) t.textContent = 'Bientôt disponible'; }
  });
  document.querySelectorAll('[data-version]').forEach(function (el) {
    el.textContent = c.version ? 'Pour Android · version ' + c.version : 'Pour Android';
  });
})();
