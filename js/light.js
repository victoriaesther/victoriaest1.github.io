// The small light. It opens the site, rests after each headline and marks the floor you are on.
(function () {
  var d = document.documentElement,
    $ = function (s, r) {
      return (r || document).querySelector(s);
    },
    $$ = function (s, r) {
      return [].slice.call((r || document).querySelectorAll(s));
    };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    cab = $('#light'),
    ease = function (t) {
      return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
    };
  function docks() {
    $$('.view h1').forEach(function (h) {
      if ($('.dock', h)) return;
      stop(h);
      var i = document.createElement('i');
      i.className = 'dock';
      if (h.id === 'home-title') {
        h.lastElementChild.style.whiteSpace = 'nowrap';
        h.lastElementChild.after(i);
      } else {
        var w = document.createElement('span');
        w.style.whiteSpace = 'nowrap';
        var last = h.lastElementChild || h.lastChild;
        (last.nodeType === 1 ? last : h).appendChild(i);
      }
    });
  }
  /* the light is the full stop, so the headline gives up its own */
  function stop(h) {
    var root = h,
      tw = document.createTreeWalker(root, 4),
      n,
      l = null;
    while ((n = tw.nextNode())) if (n.data.trim()) l = n;
    if (l) l.data = l.data.replace(/\.\s*$/, '');
  }
  function nums() {
    $$('.eyebrow,.cs2-tag').forEach(function (e) {
      if ($('.no', e)) return;
      var n = [].slice.call(e.childNodes).filter(function (x) {
        return x.nodeType === 3 && /\(\d+\)/.test(x.data);
      })[0];
      if (!n) return;
      var m = n.data.match(/^(\s*)(\(\d+\))(.*)$/s);
      if (!m) return;
      var s = document.createElement('span');
      s.className = 'no';
      s.textContent = m[2];
      e.insertBefore(s, n);
      n.data = m[3];
    });
  }
  var now = { x: innerWidth / 2 - 2, y: innerHeight / 2, w: 4, h: 0 },
    from = null,
    t0 = 0,
    D = 1050,
    click = null,
    intro = still ? 0 : performance.now();
  document.addEventListener(
    'click',
    function (e) {
      click = { x: e.clientX, y: e.clientY };
    },
    true,
  );
  function go(delay) {
    from = { x: now.x, y: now.y, w: now.w, h: now.h };
    if ((now.y + now.h < 0 || now.y > innerHeight) && click) from = { x: click.x, y: click.y - 10, w: 7, h: 11 };
    t0 = performance.now() + (delay || 0);
  }
  function dock() {
    var c = window.lightTarget && lightTarget();
    if (c) return c;
    var v = document.getElementById(d.getAttribute('data-view')),
      k = v && $('h1 .dock', v);
    if (!k) return null;
    var r = k.getBoundingClientRect();
    return r.height ? { x: r.left, y: r.top, w: Math.max(4, r.width), h: r.height } : null;
  }
  var until = performance.now() + 4000,
    awake = false;
  function wake(ms) {
    until = Math.max(until, performance.now() + ms);
    if (awake) return;
    awake = true;
    requestAnimationFrame(frame);
  }
  function frame(t) {
    var was = now.x + now.y + now.h;
    if (intro && window.preLight) intro = 0;
    if (intro) {
      var q = Math.min(1, (t - intro) / 620),
        H = Math.min(innerHeight * 0.16, 130) * ease(q);
      now = { x: innerWidth / 2 - 2, y: innerHeight / 2 - H / 2, w: 4, h: H };
      if (q >= 1 && window.Motion && !d.classList.contains('doors')) {
        intro = 0;
        go(60);
      }
    } else {
      var k = dock();
      if (k) {
        if (from) {
          var p = Math.max(0, Math.min(1, (t - t0) / D)),
            e = still ? 1 : ease(p),
            b = Math.sin(Math.PI * p) * 0.55;
          now = {
            x: from.x + (k.x - from.x) * e,
            y: from.y + (k.y - from.y) * e,
            w: from.w + (k.w - from.w) * e,
            h: (from.h + (k.h - from.h) * e) * (1 - b),
          };
          now.y += ((from.h + (k.h - from.h) * e) * b) / 2;
          if (p >= 1) from = null;
        } else now = k;
      }
    }
    cab.style.transform =
      'translate(' + now.x.toFixed(2) + 'px,' + now.y.toFixed(2) + 'px) scale(' + now.w.toFixed(2) + ',' + now.h.toFixed(2) + ')';
    cursor();
    if (t < until || from || intro || on || window.preLight || Math.abs(now.x + now.y + now.h - was) > 0.05) requestAnimationFrame(frame);
    else awake = false;
  }
  document.addEventListener('page:enter', function () {
    docks();
    if (!intro && !(window.Motion && Motion.morph)) go(0);
    wake(2000);
  });
  document.addEventListener('page:lang', function () {
    docks();
    $$('.view h1').forEach(stop);
    nums();
    label();
  });

  /* pointer */
  var cur = $('#cur'),
    ct = cur.firstElementChild,
    mx = 0,
    my = 0,
    cx = 0,
    cy = 0,
    on = false;
  function label() {
    ct.textContent = d.lang === 'fr' ? 'Ouvrir' : 'Open';
  }
  addEventListener(
    'mousemove',
    function (e) {
      mx = e.clientX;
      my = e.clientY;
      var o = !!(e.target.closest && e.target.closest('.cell .dev,.cs-peek'));
      if (o !== on) {
        if (o) {
          cx = mx;
          cy = my;
        }
        on = o;
        cur.classList.toggle('on', o);
      }
      if (o) {
        label();
        wake(300);
      }
    },
    { passive: true },
  );
  document.addEventListener('click', function () {
    on = false;
    cur.classList.remove('on');
    setTimeout(label, 300);
  });
  document.addEventListener('mouseleave', function () {
    on = false;
    cur.classList.remove('on');
  });
  function cursor() {
    if (!on && Math.abs(cx - mx) > 400) return;
    cx += (mx - cx) * 0.16;
    cy += (my - cy) * 0.16;
    cur.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px)';
  }
  docks();
  nums();
  wake(4000);
  addEventListener(
    'scroll',
    function () {
      wake(500);
    },
    { passive: true },
  );
  document.addEventListener('page:lang', function () {
    wake(900);
  });
  if (window.ResizeObserver)
    new ResizeObserver(function () {
      wake(500);
    }).observe(document.body);
})();
