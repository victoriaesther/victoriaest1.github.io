// Lines that end where their column ends: my name, the two big sentences and the text under them.
(function () {
  const $ = (s) => document.querySelector(s);
  const wide = matchMedia('(min-width: 861px)');
  const put = (e, px) => (px ? e.style.setProperty('font-size', px + 'px', 'important') : e.style.removeProperty('font-size'));
  /* one line, exactly as wide as its column */
  function line(e, parts, max) {
    put(e);
    e.style.removeProperty('text-wrap');
    if (!wide.matches) return;
    e.style.setProperty('text-wrap', 'nowrap', 'important');
    /* twice, because letters change shape a little with their size */
    for (let px = 40, k = 0; k < 3; k++) {
      put(e, px);
      if (k === 2) break;
      const w = Math.max(
        ...parts(e).map((x) => {
          const r = document.createRange();
          r.selectNodeContents(x);
          return r.getBoundingClientRect().width;
        }),
      );
      px = Math.floor(Math.min(max, (px * (e.clientWidth - 1)) / w) * 10) / 10;
    }
  }
  /* two full lines: the largest size that still fits in two */
  function two(e) {
    put(e);
    if (!wide.matches) return;
    let px = 30;
    for (; px > 16; px -= 0.25) {
      put(e, px);
      if (e.clientHeight < px * 1.4 * 2.5) break;
    }
  }
  function fit() {
    const h1 = $('.me h1');
    if (!h1 || !h1.offsetParent) return;
    line(h1, (e) => [...e.children].filter((x) => x.textContent.trim()), innerHeight * 0.088);
    ['#about-title', '#contact-title'].forEach((s) => line($(s), (e) => [e], 110));
    two($('#about .page-head-side p'));
    /* the contact line is short: one line when it stays large enough to read, two otherwise */
    const c = $('#contact .page-head-side p');
    line(c, (e) => [e], 26);
    if (wide.matches && parseFloat(c.style.fontSize) < 17) {
      c.style.removeProperty('text-wrap');
      two(c);
    }
  }
  let last = 0;
  addEventListener('resize', () => {
    cancelAnimationFrame(last);
    last = requestAnimationFrame(fit);
  });
  document.addEventListener('page:enter', fit);
  document.addEventListener('page:lang', fit);
  document.fonts.ready.then(fit);
  fit();
})();
