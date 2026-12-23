// Everything that moves: the corridor on Home and Work, page changes, and the small demos in the case studies.
(function () {
  var d = document.documentElement,
    $ = function (s, r) {
      return (r || document).querySelector(s);
    },
    $$ = function (s, r) {
      return [].slice.call((r || document).querySelectorAll(s));
    };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    SLIDE = 'cubic-bezier(.76,0,.24,1)',
    OUT = 'cubic-bezier(.16,1,.3,1)';
  var wait = function (ms) {
    return new Promise(function (r) {
      setTimeout(r, ms);
    });
  };
  var lenis = null;
  if (!still && window.Lenis) {
    lenis = new Lenis({ lerp: 0.08, wheelMultiplier: 0.95 });
    (function f(t) {
      lenis.raf(t);
      requestAnimationFrame(f);
    })(performance.now());
  }
  var token = 0,
    src = null,
    cur = function () {
      return document.getElementById(d.getAttribute('data-view'));
    };

  var clamp = function (x) {
    return x < 0 ? 0 : x > 1 ? 1 : x;
  };
  /* the screens keep working while you look at them */
  if (!still)
    setInterval(function () {
      if (document.hidden) return;
      $$('.plays .screen').forEach(function (s) {
        var m = $$('img', s);
        if (m.length < 2 || !s.offsetParent) return;
        var k = m.findIndex(function (x) {
          return x.classList.contains('on');
        });
        m.forEach(function (x, i) {
          x.classList.toggle('on', i === (k + 1) % m.length);
        });
      });
    }, 2700);

  /* the small light: the full stop of each headline, then of my name */
  window.lightTarget = function () {
    if (star) return star;
    var v = d.getAttribute('data-view');
    return v === 'home' ? track() || landing() || atHome() : v === 'about' || v === 'contact' ? landing() : null;
  };

  /* ---- the last picture on About and Contact: the night over Fribourg */
  var fin = $('.finale'),
    sky = $('.finale canvas'),
    shown = false;
  var dome = $('#sky');
  /* no star sits behind the words */
  function room() {
    var t = $('.talk'),
      a = t.getBoundingClientRect();
    if (!a.height) return;
    var b = sky.getBoundingClientRect(),
      e = $('.email', t).getBoundingClientRect(),
      c = sky.getContext('2d'),
      rx = e.width / 2 + 90,
      ry = a.height / 2 + 60;
    c.save();
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'destination-out';
    c.translate(a.left - b.left + a.width / 2, a.top - b.top + a.height / 2);
    c.scale(rx, ry);
    var g = c.createRadialGradient(0, 0, 0.72, 0, 0, 1);
    g.addColorStop(0, '#000');
    g.addColorStop(1, 'transparent');
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  function stars() {
    paint(sky);
    room();
    paint(dome);
  }
  function drift() {
    var y = scrollY / innerHeight,
      o =
        d.getAttribute('data-view') === 'home' && d.dataset.i === '3' && d.getAttribute('data-theme') === 'dark'
          ? clamp((1.25 - fin.getBoundingClientRect().top / innerHeight) / 0.7) * 0.9
          : 0;
    dome.style.visibility = o ? 'visible' : 'hidden';
    dome.style.opacity = o;
    if (o) dome.style.transform = 'translate3d(0,' + (clamp(fin.getBoundingClientRect().top / innerHeight) * 60 - 60).toFixed(1) + 'px,0)';
  }
  addEventListener('scroll', drift, { passive: true });
  function paint(sky, night) {
    var w = sky.clientWidth,
      h = sky.clientHeight,
      q = Math.min(2, devicePixelRatio || 1);
    if (!w) return;
    sky.width = w * q;
    sky.height = h * q;
    var c = sky.getContext('2d'),
      s = 11,
      rnd = function () {
        s = (s * 16807) % 2147483647;
        return s / 2147483647;
      };
    c.scale(q, q);
    c.fillStyle = night || sky === dome ? '#f4f1e8' : getComputedStyle(fin).getPropertyValue('--star');
    /* the Milky Way first, as dust, then the stars: many faint, a few bright */
    var n = Math.round(w * h * (sky === dome ? 0.0012 : 0.0052)),
      i,
      x,
      y,
      a;
    for (i = 0; i < n; i++) {
      x = rnd() * w;
      var g = (rnd() + rnd() + rnd() - 1.5) / 1.5;
      y = h * (0.62 - (0.5 * x) / w) + g * h * 0.3;
      c.globalAlpha = (0.05 + rnd() * 0.2) * (sky === dome && Math.hypot((x / w - 0.5) / 0.44, (y / h - 0.41) / 0.25) < 1 ? 0 : 1);
      c.fillRect(x, y, 0.8, 0.8);
    }
    n = Math.round(w * h * (sky === dome ? 0.00045 : 0.0011));
    for (i = 0; i < n; i++) {
      x = rnd() * w;
      y = Math.pow(rnd(), 1.25) * h * 0.86;
      a = Math.pow(rnd(), 3.2);
      c.globalAlpha =
        (0.28 + a * 0.72) * (sky === dome ? clamp((Math.hypot((x / w - 0.5) / 0.44, (y / h - 0.41) / 0.25) - 0.75) / 0.35) : 1);
      c.beginPath();
      c.arc(x, y, 0.45 + a * 1.15, 0, 7);
      c.fill();
    }
  }
  function sign() {
    var e = $('.signed');
    if (!e.clientWidth) return;
    e.style.fontSize = '100px';
    var r = document.createRange();
    r.selectNodeContents(e);
    e.style.fontSize = (e.clientWidth / r.getBoundingClientRect().width) * 100 + 'px';
  }
  function close() {
    sign();
    stars();
    drift();
  }
  addEventListener('resize', close);
  document.addEventListener('page:enter', function () {
    shown = false;
    setTimeout(close, 30);
  });
  new MutationObserver(close).observe(d, { attributes: true, attributeFilter: ['data-theme'] });
  $('.top').addEventListener('click', function () {
    lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
  });
  /* the light crosses the sky once, like a shooting star, and becomes the full stop after my name */
  var fall = null;
  function landing() {
    if (!fin.clientWidth) return null;
    var b = $('.signed .dock').getBoundingClientRect(),
      s = sky.getBoundingClientRect();
    if (d.dataset.end === '1') {
      /* no name to finish: the light goes back up, and stays as the brightest star */
      if (s.top > innerHeight * 0.35) return null;
      return ease({ x: s.left + s.width * 0.885, y: s.top + s.height * 0.43, w: 5, h: 5 });
    }
    if (s.top > innerHeight * 0.55 || scrollY < 40) {
      if (s.top > innerHeight) shown = false;
      return null;
    }
    if (!shown) {
      shown = true;
      fall = performance.now();
    }
    var p = still ? 1 : clamp((performance.now() - fall) / 1500);
    if (p >= 1) return { x: b.left, y: b.top, w: b.width, h: b.height };
    var e = p * p * (3 - 2 * p),
      z = Math.pow(p, 3),
      x0 = s.left + s.width * 0.16,
      y0 = s.top + s.height * 0.1;
    return {
      x: x0 + (b.left - x0) * e,
      y: y0 + (b.top - y0) * (e * e * 0.75 + e * 0.25),
      w: 3 + (b.width - 3) * z,
      h: 3 + (b.height - 3) * z,
    };
  }

  /* ---- text that rises from behind an edge */
  function split(el) {
    if (still || $('.w', el)) return;
    var tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT),
      n,
      L = [];
    while ((n = tw.nextNode())) if (n.data.trim() && !n.parentNode.closest('.words,.visually-hidden')) L.push(n);
    L.forEach(function (x) {
      var f = document.createDocumentFragment();
      x.data.split(/(\s+)/).forEach(function (p) {
        if (!p) return;
        if (/^\s+$/.test(p)) {
          f.appendChild(document.createTextNode(' '));
          return;
        }
        var w = document.createElement('span'),
          s = document.createElement('span');
        w.className = 'w';
        s.textContent = p;
        w.appendChild(s);
        f.appendChild(w);
      });
      x.parentNode.replaceChild(f, x);
    });
  }
  function play(el, delay) {
    $$('.w>span', el).forEach(function (s, i) {
      s.animate([{ transform: 'translateY(125%)' }, { transform: 'none' }], {
        duration: 1200,
        delay: (delay || 0) + i * 50,
        easing: OUT,
        fill: 'backwards',
      });
    });
  }
  function focus(el, delay) {
    el.animate(
      [
        { opacity: 0, transform: 'translateY(26px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: 1150, delay: delay || 0, easing: 'cubic-bezier(.25,1,.5,1)', fill: 'backwards' },
    );
  }
  function soft(els, delay, step) {
    els.forEach(function (e, i) {
      e.animate(
        [
          { opacity: 0, transform: 'translateY(10px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 1100, delay: (delay || 0) + i * (step || 70), easing: OUT, fill: 'backwards' },
      );
    });
  }
  function leave(els, ms) {
    return els.map(function (e) {
      return e.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: ms || 300,
        easing: 'ease-out',
        fill: 'forwards',
      });
    });
  }
  function roll(el) {
    if (still || $('.rl', el)) return;
    var t = el.textContent.trim();
    if (!t) return;
    el.innerHTML =
      '<span class="visually-hidden">' +
      t.replace('&', '&amp;') +
      '</span><span class="rl" aria-hidden="true">' +
      t
        .split('')
        .map(function (c, i) {
          c = c === '&' ? '&amp;' : c;
          return '<i style="--n:' + i + '" data-c="' + c + '">' + c + '</i>';
        })
        .join('') +
      '</span>';
  }
  function rolls() {
    $$('.nav-links a,.cs-back>span').forEach(roll);
  }

  /* where the letters of a line really start: the block around a centred line is wider than its words */
  function letters(el) {
    var r = document.createRange();
    r.selectNodeContents(el);
    return r.getBoundingClientRect();
  }

  /* ---- pages */
  var flown = false;
  window.Motion = {
    page: function (from, to, swap) {
      var t = ++token,
        old = document.getElementById(from),
        nu = document.getElementById(to),
        s = src;
      src = null;
      flown = false;
      if (lenis) lenis.stop();
      var pic = null,
        ttl = null,
        frame = $('.cs-dev .body', nu),
        r0 = null;
      if (s && frame && s.pic) {
        r0 = s.pic.getBoundingClientRect();
        pic = document.createElement('div');
        pic.className = 'fly ' + s.pic.parentNode.className;
        pic.appendChild(s.pic.cloneNode(true));
        var a0 = s.pic.getAnimations({ subtree: true })[0],
          a1 = null;
        if (s.pic.closest('.cover')) pic.style.width = r0.width + 'px';
        document.body.appendChild(pic);
        pic.style.transform = 'translate(' + r0.left + 'px,' + r0.top + 'px)';
        if (a0) {
          a1 = pic.getAnimations({ subtree: true }).filter(function (x) {
            return x.animationName === a0.animationName;
          })[0];
          if (a1) a1.currentTime = a0.currentTime;
        }
      }
      if (s && s.title) {
        var r = letters(s.title),
          cs = getComputedStyle(s.title);
        ttl = document.createElement('div');
        ttl.className = 'flyt';
        ttl.textContent = s.title.textContent.trim();
        ttl.style.fontSize = cs.fontSize;
        document.body.appendChild(ttl);
        ttl.style.transform = 'translate(' + r.left + 'px,' + (r.top + r.height / 2 - ttl.offsetHeight / 2) + 'px)';
        s.title.style.visibility = 'hidden';
      }
      var foot = $(from === 'about' || from === 'contact' || from === 'home' ? '.finale' : '.site-footer'),
        L = leave([old].concat(foot ? [foot] : []), pic || ttl ? 380 : 300);
      wait(pic || ttl ? 400 : 300).then(function () {
        if (t !== token) {
          [pic, ttl].forEach(function (x) {
            x && x.remove();
          });
          if (s && s.title) s.title.style.visibility = '';
          return;
        }
        flown = pic || ttl ? { pic: !!pic, ttl: !!ttl } : false;
        swap();
        L.forEach(function (a) {
          a.cancel();
        });
        if (s && s.title) s.title.style.visibility = '';
        var end = [];
        if (pic) {
          var b = frame.getBoundingClientRect();
          frame.style.visibility = 'hidden';
          end.push(
            pic
              .animate(
                [
                  { transform: pic.style.transform },
                  {
                    transform: 'translate(' + b.left + 'px,' + b.top + 'px) scale(' + b.width / r0.width + ')',
                  },
                ],
                { duration: 1050, easing: SLIDE, fill: 'forwards' },
              )
              .finished.then(function () {
                if (a1) {
                  var a2 = frame.getAnimations({ subtree: true })[0];
                  if (a2) a2.currentTime = a1.currentTime;
                }
                frame.style.visibility = '';
                pic.remove();
              }),
          );
        }
        if (ttl) {
          var h = $('h1', nu),
            q = letters(h),
            k = parseFloat(getComputedStyle(h).fontSize) / parseFloat(ttl.style.fontSize),
            y = q.top + q.height / 2 - (ttl.offsetHeight * k) / 2;
          h.style.visibility = 'hidden';
          end.push(
            ttl
              .animate([{ transform: ttl.style.transform }, { transform: 'translate(' + q.left + 'px,' + y + 'px) scale(' + k + ')' }], {
                duration: 1050,
                easing: SLIDE,
                fill: 'forwards',
              })
              .finished.then(function () {
                h.style.visibility = '';
                ttl.remove();
              }),
          );
        }
        Promise.all(end).then(function () {
          flown = false;
        });
      });
    },
    words: function (swap) {
      var v = cur(),
        els = [v, $('.site-nav')].concat($('.floor-rail') || []);
      els.forEach(function (e) {
        e.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 220,
          easing: 'ease-in',
          fill: 'forwards',
          id: 'w',
        });
      });
      wait(230).then(function () {
        swap();
        els.forEach(function (e) {
          e.getAnimations().forEach(function (a) {
            if (a.id === 'w') a.cancel();
          });
          e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, easing: 'ease-out' });
        });
      });
    },
    fade: function () {
      d.classList.add('fading');
      clearTimeout(Motion.f);
      Motion.f = setTimeout(function () {
        d.classList.remove('fading');
      }, 760);
    },
    top: function () {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
    },
    at: function (el) {
      if (lenis) {
        lenis.resize();
        lenis.scrollTo(el, { offset: -84, immediate: true, force: true });
      } else el.scrollIntoView();
    },
    to: function (el) {
      if (lenis) lenis.resize();
      lenis
        ? lenis.scrollTo(el, {
            offset: el ? -84 : 0,
            duration: 1.5,
            easing: function (x) {
              return x < 0.5 ? 8 * x * x * x * x : 1 - Math.pow(-2 * x + 2, 4) / 2;
            },
          })
        : el.scrollIntoView
          ? el.scrollIntoView()
          : scrollTo(0, 0);
    },
  };
  /* remember which picture or title was clicked, so it can travel */
  document.addEventListener(
    'click',
    function (e) {
      var a = e.target.closest('a[href^="#case-"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      if (a.closest('.proj')) src = { pic: $('.body', a.closest('.proj')) };
      else if (a.classList.contains('cs-next')) src = { title: $('.v', a) };
    },
    true,
  );

  var io = still
    ? null
    : new IntersectionObserver(
        function (es) {
          es.forEach(function (e) {
            if (!e.isIntersecting) return;
            io.unobserve(e.target);
            e.target.matches('h2') ? play(e.target) : soft([e.target]);
          });
        },
        { rootMargin: '0px 0px -8% 0px' },
      );
  var car = document.createElement('span');
  car.className = 'car';
  var rail = $('.floor-rail');
  rail.appendChild(car);
  car.classList.add('wait');
  function railTo() {
    var a = $('a[aria-current]', rail);
    if (a) car.style.transform = 'translateY(' + a.offsetTop + 'px)';
  }
  function enter(v, first) {
    if (lenis) {
      lenis.start();
      lenis.resize();
    }
    railTo();
    $$('.nav-links a[data-view-link]').forEach(roll);
    if (still) return;
    var s = document.getElementById(v),
      h = $('h1', s),
      cs = v.indexOf('case-') === 0,
      D = first ? 620 : flown ? (v === 'home' ? -180 : 420) : 60;
    if (!flown || !flown.ttl) focus(h, D);
    var T = {
      home: '.lede,.index,.low,.cards',
      about: '.page-head .eyebrow,.page-head-side,.tower>.elevator,#floor-0',
      contact: '.page-head .eyebrow,.page-head-side,.board',
    };
    soft($$(cs ? (flown && flown.pic ? '.cs-back,.cs-line,.cs-meta' : '.cs-back,.cs-line,.cs-dev,.cs-meta') : T[v], s), D + 260, 130);
    $$('.floor:not(#floor-0) h2,.cando h2', s).forEach(function (x) {
      split(x);
      io.observe(x);
    });
    $$('.bullets li,.tiles3>div,.skills>div,.rows li,.rv,.duo>div,.reach>p', s).forEach(function (x) {
      io.observe(x);
    });
  }
  var begun = false;
  document.addEventListener('page:enter', function (e) {
    if (begun) enter(e.detail);
  });
  document.addEventListener('page:lang', function () {
    if (!begun) return;
    $$('.floor h2').forEach(split);
    rolls();
  });
  addEventListener('resize', railTo);

  /* ---- I stay beside the work, and the light shows where you are */
  var near = null;
  function ease(t) {
    if (!near) near = { x: t.x, y: t.y, w: t.w, h: t.h };
    ['x', 'y', 'w', 'h'].forEach(function (k) {
      near[k] += (t[k] - near[k]) * (still ? 1 : 0.13);
    });
    return near;
  }
  var on1 = '',
    dusk = -1;
  function track() {
    var i = d.dataset.i,
      k = '';
    if (innerWidth <= 860) return null;
    $$('.wall .panel').forEach(function (p) {
      if (p.offsetParent && (!k || p.getBoundingClientRect().top < innerHeight * 0.5)) k = p.dataset[i === '3' ? 'b' : 'a'];
    });
    if (k !== on1) {
      on1 = k;
      $$('.index button').forEach(function (x) {
        x.setAttribute('aria-current', x.dataset.k === k);
      });
    }
    d.classList.toggle('moved', scrollY > innerHeight * 0.12);
    d.classList.toggle('riding', k === 'me');
    return null;
  }
  function atHome() {
    var dock = $('.me h1 .dock');
    if (!dock) return null;
    if (innerWidth > 860 && on1 && on1 !== 'me' && scrollY > innerHeight * 0.12)
      dock = $('.index.i' + (d.dataset.i === '3' ? 'b' : 'a') + ' [data-k="' + on1 + '"] i');
    var b = dock.getBoundingClientRect(),
      t = { x: b.left, y: b.top, w: b.width, h: b.height };
    return innerWidth > 860 || performance.now() - landed < 1600 ? ease(t) : t;
  }
  $$('.index button').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.k;
      var p = $('.wall [data-b="' + k + '"]');
      Motion.to(k === 'work' ? 0 : k === 'can' ? $('h2', p) : p);
    });
  });
  /* one scroll: evening falls on the way down, so you arrive under the stars instead of reaching a picture */
  var veil = [$('#dusk'), $('.site-nav > .nd')];
  function evening() {
    var p = 0;
    if (d.getAttribute('data-view') === 'home') {
      var a = $('#floor-3').getBoundingClientRect().top + scrollY,
        z = fin.getBoundingClientRect().top + scrollY - innerHeight * 0.4;
      p = clamp((scrollY - a) / (z - a));
    }
    if (p === dusk) return;
    dusk = p;
    veil.forEach(function (x) {
      x.style.opacity = p.toFixed(3);
    });
  }
  addEventListener('scroll', evening, { passive: true });
  document.addEventListener('page:enter', evening);
  /* the elevator stands beside the floors: in my place on a wide screen, above them on a phone */
  var tall = matchMedia('(max-width: 860px)'),
    house = $('.elevator');
  function park() {
    tall.matches ? $('.tower').prepend(house) : $('.swap').append(house);
  }
  park();
  tall.addEventListener('change', park);

  /* Scennari Plan: the typefaces I compared */
  $$('#faces .pick button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#faces .pick button').forEach(function (x) {
        x.setAttribute('aria-pressed', x === b);
      });
      var p = $('#face-line');
      p.style.fontFamily = "'" + b.dataset.face + "'";
      if (!still) p.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 500, easing: 'ease-out' });
    });
  });
  /* choose what the device shows */
  $$('[data-try]').forEach(function (t) {
    var b = $$('.pick button', t),
      m = $$('.screen img', t).concat($$('.says>div', t));
    b.forEach(function (x, i) {
      x.addEventListener('click', function () {
        b.forEach(function (y) {
          y.setAttribute('aria-pressed', y === x);
        });
        m.forEach(function (y, k) {
          y.classList.toggle('on', k % b.length === i);
        });
      });
    });
  });

  /* the chapters of each case study, taken from its own headings */
  function chapters() {
    $$('.case').forEach(function (c) {
      var ol = $('.chapters ol', c);
      ol.textContent = '';
      $$('h2', c).forEach(function (h) {
        if (h.closest('.brief,.cs-next')) return;
        var li = document.createElement('li'),
          b = document.createElement('button');
        b.type = 'button';
        b.textContent = h.textContent.trim();
        b.addEventListener('click', function () {
          h.setAttribute('tabindex', '-1');
          h.focus({ preventScroll: true });
          Motion.to(h);
        });
        li.appendChild(b);
        ol.appendChild(li);
      });
    });
  }
  chapters();
  document.addEventListener('page:lang', chapters);

  /* how I worked: the step you are reading is lit, and its number waits beside it */
  $$('.way').forEach(function (w) {
    var big = document.createElement('i'),
      li = $$('li', w);
    big.className = 'nth';
    big.setAttribute('aria-hidden', 'true');
    $('h2', w).after(big);
    function light(n) {
      big.textContent = n + 1;
      li.forEach(function (x, i) {
        x.classList.toggle('on', i === n);
      });
    }
    light(0);
    var see = new IntersectionObserver(
      function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) light(li.indexOf(e.target));
        });
      },
      { rootMargin: '-46% 0px -52% 0px' },
    );
    li.forEach(function (x) {
      see.observe(x);
    });
  });

  /* APEX: pull the strip sideways with a mouse, touch scrolls it by itself */
  (function () {
    var s = $('.strip'),
      x = null,
      l = 0;
    s.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      l = s.scrollLeft;
      s.setPointerCapture(e.pointerId);
      s.classList.add('held');
    });
    s.addEventListener('pointermove', function (e) {
      if (x !== null) s.scrollLeft = l - (e.clientX - x);
    });
    ['pointerup', 'pointercancel'].forEach(function (n) {
      s.addEventListener(n, function () {
        x = null;
        s.classList.remove('held');
      });
    });
  })();

  /* ---- the first seconds: four lines of code write themselves. Then the words that belong to the headline fly to
     their place in it, and the cursor becomes its full stop. A touch skips it, and it never waits for anything */
  var star = null,
    landed = 0,
    hurry = null;
  /* where one word stands inside a longer text */
  function word(el, w) {
    var tw = document.createTreeWalker(el, 4),
      r = document.createRange();
    while (tw.nextNode()) {
      var i = tw.currentNode.data.indexOf(w);
      if (i < 0) continue;
      r.setStart(tw.currentNode, i);
      r.setEnd(tw.currentNode, i + w.length);
      return r;
    }
    return null;
  }
  function welcome() {
    if (hurry) hurry();
    var box = document.createElement('div'),
      over = false,
      head = $('.me h1'),
      dock = $('.dock', head),
      paintOver = window.CSS && CSS.highlights ? new Highlight() : null,
      soon = window.CSS && CSS.highlights ? new Highlight() : null,
      T = [],
      go;
    box.id = 'pre';
    box.setAttribute('aria-hidden', 'true');
    box.innerHTML =
      '<i class="pbg"></i><pre><u>const</u> name<i>    = </i><b>"Victoria"</b><i>;</i>\n' +
      '<u>const</u> studies<i> = </i><b>"Computer Science"</b><i>;</i>\n' +
      '<u>const</u> city<i>    = </i><b>"Fribourg"</b><i>;</i>\n\n' +
      '<em>launch</em><i>(</i>name<i>);</i></pre>';
    document.body.appendChild(box);
    d.classList.add('greeting', 'quiet');
    window.preLight = true;
    var pre = $('pre', box),
      at = function (ms, f) {
        T.push(setTimeout(f, ms));
      },
      done = new Promise(function (r) {
        go = function () {
          d.classList.remove('quiet');
          r();
        };
      });
    if (paintOver) {
      CSS.highlights.set('later', paintOver);
      CSS.highlights.set('landing', soon);
    }
    star = { x: innerWidth / 2, y: -40, w: 3, h: 3 };

    function end() {
      if (over) return;
      over = true;
      T.forEach(clearTimeout);
      landed = performance.now();
      near = star;
      star = null;
      window.preLight = false;
      hurry = null;
      if (soon) soon.clear();
      d.classList.remove('greeting');
      go();
      box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: 'forwards' }).finished.then(function () {
        box.remove();
      });
      ['pointerdown', 'keydown', 'wheel'].forEach(function (k) {
        removeEventListener(k, end);
      });
    }

    /* one word travels from the code to the headline, and changes its typeface on the way */
    function travel(w, became, from, to, wait) {
      if (!from || !to) return;
      var a = from.getBoundingClientRect(),
        b = to.getBoundingClientRect(),
        A = getComputedStyle(from.startContainer.parentNode),
        B = getComputedStyle(to.startContainer.parentNode),
        k = b.width / a.width,
        dx = b.left - a.left,
        dy = b.top + b.height / 2 - (a.top + a.height / 2);
      [
        [A, a, 1, 0, w, ['none', 'translate(' + dx + 'px,' + dy + 'px) scale(' + k + ')']],
        [B, b, 0, 1, became, ['translate(' + -dx + 'px,' + -dy + 'px) scale(' + 1 / k + ')', 'none']],
      ].forEach(function (m) {
        var s = document.createElement('span'),
          c = m[0];
        s.className = 'trip';
        s.textContent = m[4];
        s.style.cssText =
          'left:' +
          m[1].left +
          'px;top:' +
          (m[1].top + m[1].height / 2) +
          'px;font:' +
          c.fontStyle +
          ' ' +
          c.fontWeight +
          ' ' +
          c.fontSize +
          '/1 ' +
          c.fontFamily +
          ';letter-spacing:' +
          c.letterSpacing;
        box.appendChild(s);
        var o = { duration: 1050, delay: wait, easing: SLIDE, fill: 'both' };
        s.animate(
          [
            { transform: 'translateY(-50%) ' + m[5][0], color: A.color },
            { transform: 'translateY(-50%) ' + m[5][1], color: B.color },
          ].map(function (f) {
            f.transform = f.transform.replace('translateY(-50%) none', 'translateY(-50%)');
            return f;
          }),
          o,
        );
        s.animate([{ opacity: m[2] }, { opacity: m[2], offset: 0.32 }, { opacity: m[3], offset: 0.62 }, { opacity: m[3] }], {
          duration: 1050,
          delay: wait,
          fill: 'both',
        });
      });
    }

    function open() {
      var first = word(head, 'Victoria'),
        last = $('.it', head),
        lw = last.textContent.trim(),
        lr = word(last, lw);
      if (soon)
        [first, lr].forEach(function (r) {
          r && soon.add(r);
        });
      travel('Victoria', 'Victoria', word(pre, 'Victoria'), first, 0);
      /* in French the last word is "lancement": launch turns into it */
      travel('launch', lw, word(pre, 'launch'), lr, 90);
      pre.style.visibility = 'hidden';
      var rest = pre.cloneNode(true);
      rest.style.visibility = 'visible';
      rest.innerHTML = rest.innerHTML.replace('Victoria', '<s>Victoria</s>').replace('<em>', '<em class="gone">');
      box.appendChild(rest);
      rest.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out', fill: 'forwards' });
      $('.pbg', box).animate([{ opacity: 1 }, { opacity: 0 }], { duration: 640, delay: 420, easing: 'ease-in-out', fill: 'both' });
      at(520, function () {
        flown = { ttl: true };
        go();
        head.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 620, easing: 'ease-out', fill: 'backwards' });
        setTimeout(function () {
          flown = false;
        }, 60);
      });
      var a = star,
        t0 = performance.now() + 120;
      (function fly() {
        if (over) return;
        var p = clamp((performance.now() - t0) / 1080),
          e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
          b = dock.getBoundingClientRect();
        star = {
          x: a.x + (b.left - a.x) * e,
          y: a.y + (b.top - a.y) * e,
          w: a.w + (b.width - a.w) * e,
          h: a.h + (b.height - a.h) * e,
        };
        p < 1 ? requestAnimationFrame(fly) : end();
      })();
    }

    var tw = document.createTreeWalker(pre, 4),
      chars = [];
    while (tw.nextNode()) for (var i = 0; i < tw.currentNode.data.length; i++) chars.push([tw.currentNode, i]);
    /* a hand does not type at one speed: it rests after a line, and flies through spaces */
    var when = [],
      clock = 0;
    chars.forEach(function (c, i) {
      var x = c[0].data[c[1]],
        before = i ? chars[i - 1][0].data[chars[i - 1][1]] : '';
      clock += x === ' ' || x === '\n' ? 2 : before === '\n' ? 80 : 11 + ((i * 7) % 5) * 2.4;
      when.push(clock);
    });
    var t1 = performance.now() + 160,
      n = 0,
      one = document.createRange(),
      z = chars[chars.length - 1],
      size = parseFloat(getComputedStyle(pre).fontSize);
    (function type() {
      if (over || !box.isConnected) return;
      var t = performance.now() - t1;
      while (n < chars.length && when[n] <= t) n++;
      var c = chars[Math.min(n, chars.length - 1)],
        full = n >= chars.length;
      one.setStart(c[0], c[1]);
      one.setEnd(c[0], c[1] + 1);
      var b = one.getBoundingClientRect();
      if (b.height && c[0].data[c[1]] !== '\n')
        star = { x: (full ? b.right : b.left) + 2, y: b.top + b.height / 2 - size * 0.58, w: Math.max(3, size * 0.12), h: size * 1.16 };
      if (paintOver) {
        paintOver.clear();
        if (!full) {
          var r = document.createRange();
          r.setStart(c[0], c[1]);
          r.setEnd(z[0], z[1] + 1);
          paintOver.add(r);
        }
      }
      full ? at(320, open) : requestAnimationFrame(type);
    })();
    hurry = end;
    setTimeout(function () {
      if (!over)
        ['pointerdown', 'keydown', 'wheel'].forEach(function (k) {
          addEventListener(k, end, { passive: true });
        });
    }, 60);
    return done;
  }

  /* the code is a hello: once per visit is enough */
  function met() {
    try {
      if (sessionStorage.getItem('ve-hello')) return true;
      sessionStorage.setItem('ve-hello', '1');
    } catch {
      // without storage it simply plays again
    }
    return false;
  }
  function start() {
    begun = true;
    setTimeout(function () {
      car.classList.remove('wait');
    }, 300);
    d.classList.remove('doors');
    rolls();
    var v = d.getAttribute('data-view');
    if (v === 'home' && !still && !met() && !/^#(work|about|contact|education)$/.test(location.hash)) welcome().then(enter.bind(null, v));
    else enter(v, true);
  }
  var fonts = document.fonts
    ? Promise.race([
        Promise.all([document.fonts.load('40px Host'), document.fonts.load('italic 300 40px News'), document.fonts.load('16px Mono')]),
        wait(1500),
      ])
    : Promise.resolve();
  var go = function () {
    fonts.then(start, start);
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
