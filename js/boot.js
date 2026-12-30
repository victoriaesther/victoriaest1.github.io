// Runs before the first paint: sets the page, theme and language so nothing jumps.
(function () {
  var d = document.documentElement;
  var h = location.hash.slice(1);
  if (h === 'education') h = 'about';
  if (d.getAttribute('data-page') !== 'case') {
    d.setAttribute(
      'data-view',
      ['home', 'work', 'about', 'contact'].indexOf(h) > -1 || /^case-(scennari|scennari-plan|apex|deer|venaya)$/.test(h) ? h : 'home',
    );
  }
  var store = {};
  try {
    store.theme = localStorage.getItem('ve-theme2');
    store.lang = localStorage.getItem('ve-lang');
  } catch {
    // storage can be blocked, the defaults are fine
  }
  d.setAttribute('data-theme', store.theme === 'light' ? 'light' : 'dark');
  var lang = store.lang || ((navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en');
  d.setAttribute('lang', lang);
  d.classList.add('js');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce && d.getAttribute('data-page') !== 'case') d.classList.add('doors');
})();
