// Pages, theme, language, the About elevator and the Contact board.
(function () {
  'use strict';
  var doc = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) {
    return (r || document).querySelector(s);
  };
  var $$ = function (s, r) {
    return Array.prototype.slice.call((r || document).querySelectorAll(s));
  };
  var lang = doc.getAttribute('lang') === 'fr' ? 'fr' : 'en';
  var W = function () {
    return (window.WORDS || {})[lang] || (window.WORDS || {}).en || {};
  };
  var store = function (k, v) {
    try {
      localStorage.setItem(k, v);
    } catch {
      // storage can be blocked, the site works without it
    }
  };
  var FLOORS = { home: 'G', work: '01', about: '02', contact: '03' };
  var chip = $('#floor-chip');
  var hooks = { enter: {}, lang: [] };

  // Views
  var CASES = ['case-scennari-plan', 'case-apex', 'case-deer', 'case-venaya'];
  var VIEWS = ['home', 'work', 'about', 'contact'].concat(CASES);
  var current = null;
  function route() {
    var hash = location.hash.slice(1);
    var tour = hash === 'education';
    if (tour) hash = 'about';
    /* Work and Skills are places on the first page */
    var one = true,
      place = hash === 'work' ? 'projects' : one && hash === 'about' ? 'about' : one && hash === 'contact' ? 'contact' : null,
      next = !place && VIEWS.indexOf(hash) > -1 ? hash : 'home';
    if (next === current) {
      if (next === 'home') {
        if (window.Motion && !reduce) Motion.to(place ? spot(place) : 0);
        else place ? spot(place).scrollIntoView() : scrollTo(0, 0);
      }
      return;
    }
    var first = current === null;
    if (!first && window.Motion && !route.go) {
      Motion.page(current, next, function () {
        route.go = 1;
        route();
        route.go = 0;
      });
      return;
    }
    current = next;
    said = '';
    doc.setAttribute('data-view', next);
    $$('[data-view-link]').forEach(function (a) {
      if (a.getAttribute('data-view-link') === (CASES.indexOf(next) > -1 ? 'work' : next)) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    if (chip) chip.textContent = FLOORS[next] || '01';
    var view = document.getElementById(next);
    window.scrollTo(0, 0);
    if (window.Motion) Motion.top();
    if (!first) {
      var h = view.querySelector('h1');
      if (h) {
        h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
      }
    }
    if (hooks.enter[next]) hooks.enter[next]();
    document.dispatchEvent(new CustomEvent('page:enter', { detail: next }));
    if (next === 'home' && window.Motion && Motion.back) Motion.place(Motion.back);
    else if (place) window.Motion && !reduce ? Motion.at(spot(place)) : spot(place).scrollIntoView();
    where();
    var titles = {
      home: 'Victoria Esther | Computer Science student in Fribourg',
      work: 'Work | Victoria Esther',
      about: 'About | Victoria Esther',
      contact: 'Contact | Victoria Esther',
    };
    document.title = titles[next] || $('h1', view).textContent + ' | Victoria Esther';
  }
  /* the projects of the idea you are looking at */
  function spot(place) {
    if (place && place !== 'projects') return $('#p-' + place);
    return $$('[data-place]').filter(function (x) {
      return x.offsetParent;
    })[0];
  }
  var said = '';
  function where() {
    var s = spot();
    if (current !== 'home' || !s) return;
    var now = scrollY > 80 && s.getBoundingClientRect().top < innerHeight * 0.45 ? 'work' : 'home',
      up = function (q) {
        return $(q).getBoundingClientRect().top < innerHeight * 0.45;
      };
    if (doc.dataset.i === '3') now = up('#p-contact') ? 'contact' : up('#p-about') ? 'about' : now;
    if (now === said) return;
    said = now;
    $$('[data-view-link]').forEach(function (a) {
      a.getAttribute('data-view-link') === now ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', where, { passive: true });
  if ($('#home')) {
    window.addEventListener('hashchange', route);
    document.addEventListener('DOMContentLoaded', route);
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('load', function () {
      if (/^#(work|about|contact|education)$/.test(location.hash)) return;
      window.scrollTo(0, 0);
      setTimeout(function () {
        window.scrollTo(0, 0);
      }, 60);
    });
  }

  /* real nav height, so Home fits exactly one screen */
  var navEl = $('.site-nav');
  var setNavH = function () {
    if (navEl) doc.style.setProperty('--nav-h', navEl.offsetHeight + 'px');
  };
  setNavH();
  window.addEventListener('resize', setNavH);

  // Menu (phones)
  var nav = $('.site-nav');
  if (nav) {
    var toggle = $('.nav-toggle', nav),
      list = $('.nav-links', nav);
    var close = function () {
      list.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', function () {
      toggle.setAttribute('aria-expanded', String(list.classList.toggle('is-open')));
    });
    list.addEventListener('click', function (e) {
      if (e.target.closest('a')) close();
    });
    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target)) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && list.classList.contains('is-open')) {
        close();
        toggle.focus();
      }
    });
  }

  // Theme
  var themeBtns = $$('.theme-btn');
  function themeLabel() {
    themeBtns.forEach(function (b) {
      b.setAttribute('aria-label', doc.getAttribute('data-theme') === 'dark' ? W().light : W().dark);
    });
  }
  themeBtns.forEach(function (tb) {
    tb.addEventListener('click', function () {
      var t = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      var turn = function () {
        doc.setAttribute('data-theme', t);
        themeLabel();
        var meta = $('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', t === 'dark' ? '#0B0F17' : '#FBFCFB');
      };
      store('ve-theme2', t);
      window.Motion ? Motion.swap(turn) : turn();
    });
  });

  // Language
  var EN = {},
    ENL = {};
  $$('[data-i18n]').forEach(function (el) {
    EN[el.getAttribute('data-i18n')] = el.innerHTML;
  });
  $$('[data-i18n-label]').forEach(function (el) {
    ENL[el.getAttribute('data-i18n-label')] = el.getAttribute('aria-label');
  });
  function applyLang(l) {
    lang = l;
    doc.setAttribute('lang', l);
    var FR = window.FRENCH || {};
    $$('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = l === 'fr' && FR[k] != null ? FR[k] : EN[k];
      if (v != null && el.innerHTML !== v) el.innerHTML = v;
    });
    $$('[data-i18n-label]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-label');
      var v = l === 'fr' && FR[k] != null ? FR[k] : ENL[k];
      if (v) el.setAttribute('aria-label', v);
    });
    $$('.lang-one').forEach(function (b) {
      b.textContent = l === 'fr' ? 'EN' : 'FR';
      b.setAttribute('lang', l === 'fr' ? 'en' : 'fr');
      b.setAttribute('aria-label', l === 'fr' ? 'EN, read in English' : 'FR, lire en français');
    });
    themeLabel();
    hooks.lang.forEach(function (f) {
      f();
    });
    document.dispatchEvent(new CustomEvent('page:lang'));
  }
  $$('.lang-one').forEach(function (b) {
    b.addEventListener('click', function () {
      var l = lang === 'fr' ? 'en' : 'fr';
      store('ve-lang', l);
      if (l === lang) return;
      if (window.Motion && !reduce)
        Motion.swap(function () {
          applyLang(l);
        });
      else applyLang(l);
    });
  });

  // Clock
  function tick() {
    var t;
    try {
      t = new Date().toLocaleTimeString('en-GB', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Europe/Zurich',
      });
    } catch {
      t = '';
    }
    $$('[data-clock]').forEach(function (el) {
      el.textContent = t;
    });
  }
  tick();
  setInterval(tick, 20000);

  // About: the elevator and the drawings
  var floors = $$('.floor');
  if (floors.length) {
    var floor = 0;
    var ebuttons = $$('#elev-buttons button');
    var CODES = ['06', '05', '04', '03', '02', '01', 'G'];
    var setFloor = function (i) {
      var up = i < floor;
      floor = i;
      floors.forEach(function (f, k) {
        f.classList.toggle('is-on', k === i);
      });
      if (window.Building) window.Building.go(i);
      ebuttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(+b.getAttribute('data-go') === i));
      });
      var d = $('#elev-digit');
      d.textContent = CODES[i];
      if (!reduce) {
        d.classList.remove('flip-in');
        void d.offsetWidth;
        d.classList.add('flip-in');
      }
      $('#elev-arrow').classList.toggle('down', !up);
      $('#elev-name').textContent = W().floors[i];
      if (chip && current === 'home') chip.textContent = CODES[i];
    };
    ebuttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-go');
        setFloor(i);
        if (window.Motion && !reduce) Motion.to(floors[i]);
        else floors[i].scrollIntoView();
      });
    });
    var onScroll = function () {
      if (current !== 'home') return;
      var line = window.innerHeight * 0.45,
        best = 0;
      floors.forEach(function (f, k) {
        if (f.getBoundingClientRect().top < line) best = k;
      });
      if (best !== floor) setFloor(best);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    hooks.enter.home = function () {
      floor = -1;
      setFloor(0);
    };
    hooks.lang.push(function () {
      var f = floor;
      setFloor(f < 0 ? 0 : f);
    });

    /* drawings: drag the sheets around the table (desktop) */
    var table = $('#drawing-table');
    if (table) {
      var z = 10,
        drag = null;
      $$('.sheet', table).forEach(function (s) {
        s.addEventListener('pointerdown', function (e) {
          if (window.matchMedia('(max-width: 860px)').matches) return;
          e.preventDefault();
          var r = table.getBoundingClientRect(),
            sr = s.getBoundingClientRect();
          drag = { s: s, dx: e.clientX - (sr.left - r.left), dy: e.clientY - (sr.top - r.top), r: r };
          s.style.zIndex = ++z;
          s.classList.add('is-drag');
          s.setPointerCapture && s.setPointerCapture(e.pointerId);
        });
        s.addEventListener('pointermove', function (e) {
          if (!drag || drag.s !== s) return;
          var x = Math.max(-40, Math.min(drag.r.width - 150, e.clientX - drag.dx));
          var y = Math.max(-30, Math.min(drag.r.height - 120, e.clientY - drag.dy));
          s.style.setProperty('--x', x + 'px');
          s.style.setProperty('--y', y + 'px');
        });
        var up = function () {
          if (drag && drag.s === s) {
            s.classList.remove('is-drag');
            drag = null;
          }
        };
        s.addEventListener('pointerup', up);
        s.addEventListener('pointercancel', up);
      });
      /* keep sheets inside a narrower table */
      var fit = function () {
        var w = table.clientWidth;
        if (!w) return;
        $$('.sheet', table).forEach(function (s, i) {
          var base = [30, 250, 470, 690][i] || 0;
          s.style.setProperty('--x', Math.round(base * Math.min(1, (w - 200) / 690)) + 'px');
        });
      };
      hooks.enter.home = (function (prev) {
        return function () {
          prev();
          requestAnimationFrame(fit);
        };
      })(hooks.enter.home);
      window.addEventListener('resize', fit);
    }
  }

  // Contact: the departures board, copy email
  var board = $('#board-rows');
  if (board) {
    var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    var flapsTimer = null;
    var line = function (row) {
      return row.getAttribute('data-' + lang) || '';
    };
    var rows = $$('.flaps', board);
    var setBoard = function (turning) {
      clearInterval(flapsTimer);
      rows.forEach(function (row) {
        row.setAttribute('aria-label', line(row));
        row.innerHTML = line(row)
          .split(' ')
          .map(function (w) {
            return '<span class="fw" aria-hidden="true">' + w.replace(/./g, '<i>$&</i>') + '</span>';
          })
          .join('');
      });
      if (!turning || reduce) return;
      var cells = [];
      rows.forEach(function (row, r) {
        $$('i', row).forEach(function (c, i) {
          cells.push({ c: c, to: c.textContent, at: 5 + Math.round(i * 0.9 + r * 3), n: i * 5 + r * 11 });
        });
      });
      var t = 0;
      var turn = function () {
        cells = cells.filter(function (x) {
          if (t < x.at) {
            x.c.textContent = ABC[(t * 7 + x.n) % ABC.length];
            return true;
          }
          x.c.textContent = x.to;
          x.c.animate([{ transform: 'rotateX(-80deg)' }, { transform: 'none' }], { duration: 160, easing: 'ease-out' });
          return false;
        });
        t++;
        if (!cells.length) clearInterval(flapsTimer);
      };
      turn();
      flapsTimer = setInterval(turn, 80);
    };
    new IntersectionObserver(
      function (e) {
        if (e[e.length - 1].isIntersecting) setBoard(true);
      },
      { threshold: 0.35 },
    ).observe(board);
    hooks.lang.push(function () {
      setBoard(false);
    });
    setBoard(false);
  }
  var copyBtn = $('#copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var done = function () {
        copyBtn.textContent = W().copiedBtn;
        $('#copy-note').textContent = W().copied;
        setTimeout(function () {
          copyBtn.textContent = W().copy;
          $('#copy-note').textContent = '';
        }, 2500);
      };
      if (navigator.clipboard) navigator.clipboard.writeText('contact@victoriaesther.com').then(done, done);
      else done();
    });
  }

  /* language last, so every hook above is registered */
  if (lang === 'fr') applyLang('fr');
  else themeLabel();
})();
