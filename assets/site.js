(function () {
  const doc = document.documentElement;
  const theme = document.querySelector('.theme-toggle');
  function setTheme(t) {
    doc.dataset.theme = t;
    if (theme) {theme.textContent = t === 'dark' ? '☀' : '☾';theme.setAttribute('aria-label', 'Switch to ' + (t === 'dark' ? 'light' : 'dark') + ' mode');}
    try {localStorage.setItem('zisan-theme', t);} catch (_) {}
  }
  setTheme(doc.dataset.theme === 'dark' ? 'dark' : 'light');
  theme?.addEventListener('click', () => setTheme(doc.dataset.theme === 'dark' ? 'light' : 'dark'));
  const menu = document.querySelector('.menu'), nav = document.querySelector('#nav');
  menu?.addEventListener('click', () => {const open = nav.classList.toggle('open');menu.setAttribute('aria-expanded', String(open));});
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
  // Place your updated CV at assets/cv.pdf. The public page enables PDF controls automatically.
  const ready = document.getElementById('cv-ready');
  if (ready && location.protocol !== 'file:') {
    fetch('assets/cv.pdf', {method:'HEAD', cache:'no-store'}).then(response => {
      if (response.ok && /pdf/i.test(response.headers.get('content-type') || '')) {
        document.getElementById('cv-pending').hidden = true;
        ready.hidden = false;
        document.getElementById('cv-frame').src = 'assets/cv.pdf';
      }
    }).catch(() => {});
  }
})();
