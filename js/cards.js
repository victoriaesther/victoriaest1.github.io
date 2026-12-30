/* the four projects: small working copies of the real screens. They play by themselves, and anyone can take over */
(function () {
  const d = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SIZE = { scennari: [1240, 775], plan: [1200, 836], cerfs: [1400, 900], venaya: [390, 640], apex: [390, 844] };
  const ic = (p) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  const face = (l) => '<i class="fa">' + l + '</i>';
  const APP = {
    scennari: [
      '<div class="hp-p"><img class="w" src="img/sc-homepage.webp" alt="" width="1700" height="5200" loading="lazy" /><img class="s" src="img/sc-homepage-s.webp" alt="" width="1140" height="6750" loading="lazy" /></div>',
      '<div class="hp-h"><img class="w" src="img/sc-homepage.webp" alt="" width="1700" height="5200" loading="lazy" /><img class="s" src="img/sc-homepage-s.webp" alt="" width="1140" height="6750" loading="lazy" /></div>',
    ].join(''),
    plan:
      '<header><b>Scennari <span>plan</span></b><nav>Your plans<span>Resources</span></nav><em>New plan</em></header>' +
      '<div class="pl-in"><section class="pl-a"><small>Find a time</small><h4>When are you free?</h4><div class="pl-g"><i></i><u>Fri</u><u>Sat</u><u>Sun</u><u>Mon</u>' +
      'MAJL'
        .split('')
        .map(
          (l, r) =>
            face(l) +
            [0, 1, 2, 3]
              .map((c) => '<s class="c' + c + '" style="--r:' + r + '">' + ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>') + '</s>')
              .join(''),
        )
        .join('') +
      '</div><p>Sunday works for everyone</p></section>' +
      '<section class="pl-b"><small>Decide together</small><h4>Weekend with friends</h4><div class="pl-f">' +
      'MAJL'.split('').map(face).join('') +
      '</div>' +
      [
        ['Coffee by the lake', 4],
        ['Brunch in town', 2],
        ['Museum afternoon', 1],
      ]
        .map((o, i) => '<div class="pl-o o' + i + '"><span>' + o[0] + '</span><output data-n="' + o[1] + '">0 yes</output><b></b></div>')
        .join('') +
      '</section></div><div class="pl-ok"><i>' +
      ic('<path d="m5 12.5 4.5 4.5L19 7.5"/>') +
      '</i><h4>Coffee by the lake</h4><p>Sunday · 14:00</p><div class="pl-f">' +
      'MAJL'.split('').map(face).join('') +
      '</div></div>',
    venaya:
      '<div class="ve-s"><b>9:41</b><span>' +
      ic('<path d="M5 18v-3M9.7 18v-6M14.4 18V9M19 18V6"/>') +
      ic('<rect x="3" y="8" width="16" height="9" rx="2.5"/><path d="M21.5 11v3M6 11v3M9 11v3M12 11v3"/>') +
      '</span></div><div class="ve-h"><b>Subscriptions</b><span>Bills</span><i>' +
      ic('<path d="M12 5.5v13M5.5 12h13"/>') +
      '</i></div>' +
      '<div class="ve-c"><p><output class="sum">€103</output> a month</p><output class="ve-n">€1,236 a year</output><div class="ve-m"><i></i><i></i><i></i></div></div><div class="ve-l">' +
      [
        ['Gym', 588, '<path d="M4 9.5v5M7 7v10M17 7v10M20 9.5v5M7 12h10"/>', 'g'],
        ['Netflix', 216, 'N', 'w'],
        ['Language lessons', 156, '<path d="M12 7c-2-1.5-4.5-2-8-2v13c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V5c-3.5 0-6 .5-8 2zM12 7v13"/>', 'b'],
        ['News', 144, '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7.5 9h6M7.5 12.5h6M7.5 16h4"/>', 'r'],
        ['Spotify', 132, 'S', 'w'],
      ]
        .map(
          (b, i) =>
            '<div class="ve-b b' +
            i +
            '"><em class="t' +
            b[3] +
            '">' +
            (b[2].length > 1 ? ic(b[2]) : b[2]) +
            '</em><p>' +
            b[0] +
            '<small>€' +
            b[1] +
            ' a year</small></p><i></i></div>',
        )
        .join('') +
      '</div><u class="tap"></u>',
    apex:
      '<div class="ax-i"></div><h4>RACE CENTER</h4><nav><b>LIVE</b><span>STANDINGS</span><span>RESULTS</span></nav><div class="ax-l"><span>Lap <output>41</output> / 78</span><i></i></div>' +
      [
        ['Verstappen', 'LEADER', 'M', '#2a3f8f'],
        ['Norris', 0.8, 'S', '#b8661a'],
        ['Leclerc', 2.4, 'H', '#8f1f1f'],
        ['Sainz', 4.1, 'M', '#7d1f2c'],
        ['Piastri', 6.8, 'S', '#b8661a'],
      ]
        .map(
          (r, i) =>
            '<div class="ax-r" style="--c:' +
            r[3] +
            '"><b>' +
            (i + 1) +
            '</b><p>' +
            r[0] +
            '<output></output>' +
            '</p><i class="t' +
            r[2] +
            '">' +
            r[2] +
            '</i></div>',
        )
        .join('') +
      '<div class="ax-d"><span>DRS CLOSED</span><span>DRS OPEN · Zones 1 &amp; 2</span></div><footer><span>Grid</span><span>Drivers</span><b>Race</b><span>Decoded</span><span>Paddock</span></footer>',
    cerfs: '<img src="img/d-cf.webp" alt="" width="1400" height="4205" decoding="async">',
  };
  /* each app is a list of moments: [how long it lasts, what happens] */
  const $ = (r, s) => r.querySelector(s);
  const $$ = (r, s) => [...r.querySelectorAll(s)];
  const swap = (e, t) => {
    if (!e || e.textContent === t) return;
    e.textContent = t;
    if (!still)
      e.animate(
        [
          { opacity: 0, transform: 'translateY(.28em)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
  };

  /* ---- Scennari Plan */
  const DAYS = ['Friday', 'Saturday', 'Sunday', 'Monday'];
  const plan = (a, st) => {
    $$(a, '.pl-g s').forEach((e, i) => e.classList.toggle('y', st.free[i]));
    const n = DAYS.map((x, c) => [0, 1, 2, 3].filter((r) => st.free[r * 4 + c]).length);
    const most = Math.max(...n),
      day = DAYS[n.indexOf(most)];
    swap(
      $(a, '.pl-a p'),
      most === 4 ? day + ' works for everyone' : most ? day + ' works for ' + most + ' of 4' : 'Nobody has answered yet',
    );
    $$(a, '.pl-o').forEach((o, i) => {
      const v = st.votes[i] + (st.me === i ? 1 : 0);
      swap($(o, 'output'), v + ' yes');
      o.classList.toggle('mine', st.me === i);
      $(o, 'b').style.setProperty('--w', v / (st.me == null ? 4 : 5));
    });
    a.dataset.s = st.s;
  };
  const sunday = (k) => Array.from({ length: 16 }, (x, i) => k && i % 4 === 2);
  const P = (s, free, votes) => (a, o) => plan(a, (o.st = { s, free: sunday(free), votes, me: null }));

  /* ---- Scennari: its real homepage, one section after the other */
  const H = (n) => (a, o) => {
    a.dataset.s = o.st = n;
  };

  /* ---- Venaya: €1,540 still to save for Japan at €60 a month, plus whatever is stopped */
  const COST = [49, 18, 13, 12, 11];
  const venaya = (a, off, tap) => {
    const cut = off.reduce((s, i) => s + COST[i], 0),
      sooner = 26 - Math.ceil(1540 / (60 + cut)),
      on = (i) => (off.includes(i) ? 0 : COST[i]);
    swap($(a, '.sum'), '€' + (103 - cut));
    swap(
      $(a, '.ve-n'),
      cut ? 'You’d save €' + (cut * 12).toLocaleString('en-US') + ' a year, Japan trip ' + sooner + ' months sooner' : '€1,236 a year',
    );
    [on(0), on(1) + on(3) + on(4), on(2)].forEach((v, i) => ($$(a, '.ve-m i')[i].style.width = (v / 103) * 100 + '%'));
    $$(a, '.ve-b').forEach((e, i) => e.classList.toggle('off', off.includes(i)));
    if (tap != null && !still) {
      const t = $(a, '.tap'),
        b = $(a, '.b' + tap);
      t.style.top = b.offsetTop + b.offsetHeight / 2 + 'px';
      t.animate(
        [
          { opacity: 0, transform: 'scale(1.7)' },
          { opacity: 0.5, transform: 'scale(1)', offset: 0.35 },
          { opacity: 0, transform: 'scale(1.3)' },
        ],
        { duration: 760, easing: 'ease-out' },
      );
    }
  };
  const V = (off, tap) => (a, o) => venaya(a, (o.st = off), tap);

  /* ---- APEX: gaps to the leader, or to the driver you tap */
  const gaps = (a, st) => {
    const g = [0, ...st.g],
      z = g[st.who];
    $$(a, '.ax-r').forEach((r, i) => {
      const e = $(r, 'output'),
        v = g[i] - z;
      e.textContent = i === st.who ? (i ? 'YOUR DRIVER' : 'LEADER') : (v > 0 ? '+' : '−') + Math.abs(v).toFixed(1) + 's';
      e.classList.toggle('near', i === st.who || Math.abs(v) < 1);
      r.classList.toggle('sel', i === st.who && i > 0);
    });
    swap($(a, '.ax-l output'), String(st.lap));
    a.classList.toggle('drs', g[1] < 1);
  };
  const X =
    (lap, ...g) =>
    (a, o) =>
      gaps(a, (o.st = { lap, g, who: 0 }));
  const C = (n) => (a, o) => (a.dataset.s = o.st = n);

  /* each app is a list of moments: [how long it lasts, what happens] */
  const PLAY = {
    scennari: [
      [4200, H(0)],
      [3800, H(1)],
      [3800, H(2)],
      [3800, H(3)],
      [3800, H(4)],
    ],
    plan: [
      [500, P(0, 0, [0, 0, 0])],
      [1700, P(1, 1, [0, 0, 0])],
      [900, P(2, 1, [0, 0, 0])],
      [600, P(2, 1, [1, 0, 0])],
      [600, P(2, 1, [2, 1, 0])],
      [600, P(2, 1, [3, 2, 0])],
      [1300, P(2, 1, [4, 2, 1])],
      [3000, P(3, 1, [4, 2, 1])],
    ],
    venaya: [
      [1700, V([])],
      [2900, V([0], 0)],
      [1200, V([], 0)],
      [2700, V([1], 1)],
      [300, V([], 1)],
    ],
    apex: [
      [1300, X(40, 1.4, 2.9, 4.6, 7.1)],
      [900, X(40, 1.3, 2.7, 4.5, 7)],
      [900, X(41, 1.1, 2.6, 4.3, 6.9)],
      [900, X(41, 0.9, 2.5, 4.2, 6.8)],
      [2600, X(41, 0.8, 2.4, 4.1, 6.8)],
      [900, X(42, 0.6, 2.4, 4, 6.7)],
      [1600, X(42, 0.5, 2.3, 4, 6.7)],
    ],
    cerfs: [
      [1400, C(0)],
      [4200, C(1)],
      [4200, C(2)],
      [4200, C(3)],
      [2600, C(0)],
    ],
  };
  const REST = { scennari: 0, plan: 7, venaya: 1, apex: 4, cerfs: 0 };

  /* someone takes over: what a tap on the screen does */
  const HAND = {
    scennari: (a, o) => {
      a.dataset.s = o.st = (o.st + 1) % 5;
      return true;
    },
    plan: (a, o, t) => {
      const c = t.closest('.pl-g s'),
        v = t.closest('.pl-o');
      if (!c && !v) return false;
      const st = o.st;
      st.votes = [4, 2, 1];
      if (c) {
        const i = $$(a, '.pl-g s').indexOf(c);
        st.free[i] = !st.free[i];
        st.s = 1;
      } else {
        const i = $$(a, '.pl-o').indexOf(v);
        st.me = st.me === i ? null : i;
        st.s = 2;
      }
      plan(a, st);
      return true;
    },
    venaya: (a, o, t) => {
      const b = t.closest('.ve-b');
      if (!b) return false;
      const i = $$(a, '.ve-b').indexOf(b);
      venaya(a, (o.st = o.st.includes(i) ? o.st.filter((x) => x !== i) : [...o.st, i]), i);
      return true;
    },
    apex: (a, o, t) => {
      const r = t.closest('.ax-r');
      if (!r) return false;
      const i = $$(a, '.ax-r').indexOf(r);
      o.st.who = o.st.who === i ? 0 : i;
      gaps(a, o.st);
      return true;
    },
    cerfs: (a, o) => {
      a.dataset.s = o.st = (o.st + 1) % 4;
      return true;
    },
  };
  const HINT = {
    en: {
      scennari: 'Tap to look around',
      plan: 'Tap an answer',
      venaya: 'Stop a subscription',
      apex: 'Tap a driver',
      cerfs: 'Tap to wander',
    },
    fr: {
      scennari: 'Touchez pour parcourir',
      plan: 'Touchez une réponse',
      venaya: 'Arrêtez un abonnement',
      apex: 'Touchez un pilote',
      cerfs: 'Touchez pour avancer',
    },
  };
  const all = [];
  function mount(box, pic, key, small, name) {
    const st = document.createElement('span');
    st.className = 'stage';
    st.dataset.p = key;
    st.setAttribute('aria-hidden', 'true');
    st.innerHTML = '<span class="app a-' + key + '">' + APP[key] + '</span>';
    $(pic, '.screen').append(st);
    const app = $(st, '.app');
    const hint = document.createElement('span');
    hint.className = 'hintp';
    hint.setAttribute('aria-hidden', 'true');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pp';
    btn.innerHTML = ic('<path class="p1" d="M8.5 6v12M15.5 6v12"/><path class="p2" d="M9 6.5v11l8.5-5.5z"/>');
    const ctl = document.createElement('span');
    ctl.className = 'ctl';
    ctl.append(hint, btn);
    if (pic === box) box.append(ctl);
    else pic.after(ctl);
    const o = { app, key, box, i: 0, on: false, seen: false, user: null };
    o.want = () => (still ? o.user === true : o.user !== false);
    o.show = (k) => PLAY[key][k][1](app, o);
    o.tick = () => {
      o.show(o.i);
      const wait = PLAY[key][o.i][0];
      o.i = (o.i + 1) % PLAY[key].length;
      o.t = setTimeout(o.tick, wait);
    };
    o.sync = () => {
      const fr = d.lang === 'fr',
        p = o.want(),
        go = p && o.seen && !document.hidden;
      if (go !== o.on) {
        o.on = go;
        clearTimeout(o.t);
        if (go) o.tick();
      }
      box.classList.toggle('plays', p);
      hint.textContent =
        box.classList.contains('used') && box.matches('.card')
          ? fr
            ? 'Restez appuyé pour agrandir'
            : 'Hold to enlarge'
          : HINT[fr ? 'fr' : 'en'][key];
      btn.setAttribute('aria-label', (fr ? (p ? 'Mettre en pause ' : 'Lire ') : p ? 'Pause ' : 'Play ') + name);
    };
    o.fit = () => {
      const W = pic.clientWidth,
        H = $(pic, '.screen').clientHeight;
      if (!W || !H) return;
      /* on a narrow picture the plan stands upright, so that a finger can reach a day */
      const slim = (key === 'plan' || key === 'scennari') && W < 560;
      app.classList.toggle('slim', slim);
      const w = slim ? (key === 'plan' ? 600 : 760) : SIZE[key][0],
        h = slim ? (key === 'plan' ? 790 : 860) : SIZE[key][1],
        wide = w > h;
      app.style.width = w + 'px';
      app.style.height = h + 'px';
      box.style.setProperty('--ph', H + 'px');
      const s = slim
        ? (W * 0.8) / w
        : wide
          ? Math.min((W * 0.86) / w, (H * 1.02) / h)
          : Math.min((W * (small ? 0.7 : 0.62)) / w, (H * (key === 'venaya' ? 1.26 : 1.3)) / h);
      app.style.transform = 'translate(' + (W / 2 - (w * s) / 2) + 'px,' + H * (wide ? 0.13 : 0.1) + 'px) scale(' + s + ')';
    };
    btn.addEventListener('click', () => {
      o.user = !o.want();
      o.sync();
    });
    if (box.matches('.card')) hold(box, pic, key, name);
    pic.addEventListener(
      'click',
      (e) => {
        if (!e.target.closest || !e.target.closest('.app')) return;
        /* a tap on the app is for the app, even when it just misses a button. The colour around it opens the project */
        e.preventDefault();
        e.stopImmediatePropagation();
        if (HAND[key](app, o, e.target)) {
          box.classList.add('used');
          clearTimeout(o.h);
          o.h = setTimeout(() => box.classList.add('rest'), 5000);
        }
        o.user = false;
        o.sync();
      },
      true,
    );
    for (let k = key === 'plan' ? 0 : REST[key]; k <= REST[key]; k++) o.show(k);
    o.sync();
    o.fit();
    new IntersectionObserver(
      (x) => {
        o.seen = x[x.length - 1].isIntersecting;
        o.sync();
      },
      { threshold: 0.3 },
    ).observe(pic);
    new ResizeObserver(o.fit).observe(pic);
    all.push(o);
    return o;
  }

  /* ---- press and hold a card: the same app, large, without leaving the page */
  function hold(card, pic, key, name) {
    let t,
      x,
      y,
      held = false;
    const stop = () => clearTimeout(t);
    pic.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      held = false;
      [x, y] = [e.clientX, e.clientY];
      stop();
      t = setTimeout(() => {
        held = true;
        peek(card, pic, key, name);
      }, 480);
    });
    pic.addEventListener('pointermove', (e) => {
      if (Math.hypot(e.clientX - x, e.clientY - y) > 10) stop();
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => pic.addEventListener(n, stop));
    pic.addEventListener('contextmenu', (e) => {
      if (held || matchMedia('(pointer: coarse)').matches) e.preventDefault();
    });
    pic.addEventListener('dragstart', (e) => e.preventDefault());
    pic.addEventListener(
      'click',
      (e) => {
        if (held) {
          held = false;
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true,
    );
  }
  function peek(card, pic, key, name) {
    if (document.querySelector('.peek')) return;
    const fr = d.lang === 'fr',
      g = document.createElement('dialog'),
      r = pic.getBoundingClientRect();
    g.className = 'peek';
    g.setAttribute('aria-label', name);
    g.innerHTML =
      '<div class="peek-in"><div class="peek-pic"><span class="screen"></span></div><div class="peek-w"><div></div></div><button type="button" class="peek-x" aria-label="' +
      (fr ? 'Fermer' : 'Close') +
      '">' +
      ic('<path d="M6 6l12 12M18 6 6 18"/>') +
      '</button></div>';
    const w = $(g, '.peek-w > div');
    const h = $(card, 'h2').cloneNode(true),
      why = $(card, '.why').cloneNode(true),
      acts = $(card, '.acts').cloneNode(true);
    $(h, 'a').replaceWith(...$(h, 'a').childNodes);
    w.append(h, why);
    $(g, '.peek-w').append(acts);
    document.body.append(g);
    d.classList.add('peeking');
    g.showModal();
    const box = $(g, '.peek-in'),
      o = mount($(g, '.peek-pic'), $(g, '.peek-pic'), key, false, name);
    const b = $(g, '.peek-pic').getBoundingClientRect();
    if (!still)
      box.animate(
        [
          {
            transform:
              'translate(' +
              (r.left + r.width / 2 - b.left - b.width / 2) +
              'px,' +
              (r.top + r.height / 2 - b.top - b.height / 2) +
              'px) scale(' +
              r.width / b.width +
              ')',
            opacity: 0.6,
          },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 560, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
    let gone = false;
    const close = () => {
      if (gone) return;
      gone = true;
      clearTimeout(o.t);
      all.splice(all.indexOf(o), 1);
      d.classList.remove('peeking');
      const end = () => {
        g.close();
        g.remove();
      };
      if (still) end();
      else g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }).finished.then(end);
    };
    /* the finger that opened it lifts over it: that is not a tap yet */
    let armed = false;
    g.addEventListener('pointerdown', () => (armed = true), true);
    g.addEventListener(
      'click',
      (e) => {
        if (!armed && e.detail) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      },
      true,
    );
    g.addEventListener('click', (e) => {
      if (e.target === g || e.target.closest('.peek-x') || e.target.closest('.acts a')) close();
    });
    g.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
  }
  const KEYS = ['scennari', 'plan', 'venaya', 'apex', 'cerfs'];
  $$(document, '#p-work .card').forEach((c, n) => mount(c, $(c, '.pic'), KEYS[n], n > 2, $(c, 'h2 a').dataset.name));
  ['scennari', 'scennari-plan', 'venaya', 'apex', 'deer'].forEach((id, n) => {
    const s = document.getElementById('case-' + id),
      c = $(s, '.cs-dev.cover');
    s.dataset.tone = KEYS[n];
    mount(c, c, KEYS[n], false, $(s, 'h1').textContent.trim());
  });
  window.Cards = {
    same: (id) => {
      const s = document.getElementById(id),
        to = all.find((o) => s.contains(o.box)),
        from = all.find((o) => o.key === to.key && o !== to);
      if (!from) return;
      to.i = from.i;
      to.show((from.i || PLAY[to.key].length) - 1);
      requestAnimationFrame(to.fit);
    },
  };
  document.addEventListener('visibilitychange', () => all.forEach((o) => o.sync()));

  /* ---- the code, running: intersection() is copied from src/plan-match.js in Scennari Plan */
  function intersection(a, b) {
    if (a === 'no' || b === 'no') return 'no';
    if (a === 'unanswered' || b === 'unanswered') return 'unanswered';
    return a === 'yes' && b === 'yes' ? 'yes' : 'maybe';
  }
  const lab = $(document, '#lab');
  const rows = [
    ['M', 'yes', 'yes'],
    ['A', 'yes', 'yes'],
    ['J', 'yes', 'no'],
    ['L', 'maybe', 'yes'],
  ];
  const NEXT = { yes: 'maybe', maybe: 'no', no: 'unanswered', unanswered: 'yes' };
  const SAY = {
    en: {
      yes: 'Yes',
      maybe: 'Maybe',
      no: 'No',
      unanswered: 'No answer',
      free: 'Free on Sunday',
      want: 'Coffee by the lake',
      both: 'can do both',
      sum: (f, c) => f + ' free, ' + c + ' for coffee',
      all: 'It’s the same four. Plan confirmed.',
      per: 'Person',
    },
    fr: {
      yes: 'Oui',
      maybe: 'Peut-être',
      no: 'Non',
      unanswered: 'Pas de réponse',
      free: 'Libre dimanche',
      want: 'Café au bord du lac',
      both: 'peuvent faire les deux',
      sum: (f, c) => f + ' libres, ' + c + ' pour le café',
      all: 'Ce sont les quatre mêmes. C’est confirmé.',
      per: 'Personne',
    },
  };
  const line = (a, b) => (a === 'no' || b === 'no' ? 1 : a === 'unanswered' || b === 'unanswered' ? 2 : 3);
  let last = 2;
  const cells = rows.map((r, i) => {
    const tr = document.createElement('div');
    tr.className = 'lab-r';
    tr.innerHTML = '<b>' + r[0] + '</b><button type="button"></button><button type="button"></button><output></output>';
    $$(tr, 'button').forEach((b, k) =>
      b.addEventListener('click', () => {
        r[k + 1] = NEXT[r[k + 1]];
        last = i;
        draw();
      }),
    );
    $(lab, '.lab-rows').append(tr);
    return tr;
  });
  function draw() {
    const T = SAY[d.lang === 'fr' ? 'fr' : 'en'];
    $$(lab, '.lab-h span').forEach((e, i) => (e.textContent = [T.free, T.want][i]));
    rows.forEach((r, i) => {
      const res = intersection(r[1], r[2]),
        b = $$(cells[i], 'button');
      [r[1], r[2]].forEach((v, k) => {
        b[k].textContent = T[v];
        b[k].dataset.v = v;
        b[k].setAttribute('aria-label', r[0] + ', ' + [T.free, T.want][k] + ': ' + T[v]);
      });
      const out = $(cells[i], 'output');
      out.textContent = T[res];
      out.dataset.v = res;
      cells[i].classList.toggle('last', i === last);
    });
    const n = (f) => rows.filter(f).length,
      both = n((r) => intersection(r[1], r[2]) === 'yes');
    $(lab, '.lab-n b').textContent = both + '/4';
    $(lab, '.lab-n span').textContent = both === 4 ? T.all : T.both;
    $(lab, '.lab-n small').textContent = T.sum(
      n((r) => r[1] === 'yes'),
      n((r) => r[2] === 'yes'),
    );
    $$(lab, '.src-0 i').forEach((e, i) => e.classList.toggle('hit', i === line(rows[last][1], rows[last][2])));
  }
  $$(lab, '.lab-t button').forEach((b, i) =>
    b.addEventListener('click', () => {
      $$(lab, '.lab-t button').forEach((x, k) => x.setAttribute('aria-pressed', k === i));
      $$(lab, 'pre').forEach((x, k) => (x.hidden = k !== i));
      $(lab, '.lab-f').textContent = i ? 'match.test.mjs' : 'src/plan-match.js';
    }),
  );
  draw();
  new MutationObserver(() => {
    all.forEach((o) => o.sync());
    draw();
  }).observe(d, { attributes: true, attributeFilter: ['lang'] });

  /* ---- the drawings are dealt onto the table when they come into view */
  const table = $(document, '#drawing-table');
  if (table && !still) {
    const sheets = $$(table, '.sheet');
    sheets.forEach((s) => (s.style.opacity = 0));
    const io = new IntersectionObserver(
      (x) => {
        if (!x[x.length - 1].isIntersecting) return;
        io.disconnect();
        sheets.forEach((s, i) => {
          s.style.opacity = '';
          s.animate(
            [
              { opacity: 0, translate: '40px 150px', rotate: 14 - i * 5 + 'deg' },
              { opacity: 1, offset: 0.35 },
              { opacity: 1, translate: '0 0', rotate: '0deg' },
            ],
            { duration: 1000, delay: i * 130, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
          );
        });
      },
      { threshold: 0.25 },
    );
    io.observe(table);
  }
})();
