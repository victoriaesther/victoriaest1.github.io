/* The résumé, as a popup, and eight small drawings about me */
(function () {
  const d = document.documentElement;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fr = () => d.lang === 'fr';
  const t = (en, f) => (fr() ? f : en);

  /* ---- what the résumé says */
  const word = () => t('Résumé', 'CV');
  const ico = (p) => '<span class="cv-ico"><svg viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg></span>';
  const box = (k, icon, title, body) => '<section class="cv-box cv-' + k + '"><h3>' + ico(icon) + title + '</h3>' + body + '</section>';
  const chips = (title, list) => '<h4>' + title + '</h4><ul class="cv-chips">' + list.map((x) => '<li>' + x + '</li>').join('') + '</ul>';
  const lang = (name, level, n) =>
    '<li><span>' + name + '</span><span>' + level + '</span><i aria-hidden="true"><b style="width:' + n + '%"></b></i></li>';
  const project = (id, tint, img, name, state, text) =>
    '<li><a href="#case-' +
    id +
    '" data-p="' +
    id +
    '"><span class="cv-pic stage" data-p="' +
    tint +
    '"><img src="img/' +
    img +
    '.webp" alt="" decoding="async" /></span><span class="cv-st">' +
    state +
    '</span><strong>' +
    name +
    '</strong><span class="cv-tx">' +
    text +
    '</span><span class="cv-see">' +
    t('View case study', 'Voir l’étude de cas') +
    ' <span aria-hidden="true">→</span></span></a></li>';
  const page = () =>
    '<header><h2 id="cv-t">Victoria Esther</h2><p>' +
    t('Computer Science student · Project Manager IT', 'Étudiante en informatique · Project Manager IT') +
    '</p><div class="cv-act"><a class="cv-main" href="mailto:contact@victoriaesther.com">' +
    t('Email me', 'M’écrire') +
    '</a><a class="cv-dl" download href="cv/Victoria-Esther-CV-' +
    t('EN', 'FR') +
    '.pdf"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/></svg>' +
    t('Download CV', 'Télécharger le CV') +
    '</a><a href="' +
    $('.me .acts a[href*="linkedin"]').href +
    '" target="_blank" rel="noopener">LinkedIn</a></div></header>' +
    '<div class="cv-hi"><img src="img/portrait.webp" alt="" width="720" height="900" /><p>' +
    t(
      'I’m from Dublin, and I take digital products from first idea to launch: Figma first, then code. I’m open to internships, working-student positions and long-term part-time roles in software development, IT project management or digital products.',
      'Je viens de Dublin, et j’emmène des produits numériques de la première idée au lancement : d’abord Figma, puis le code. Je suis ouverte aux stages, aux jobs étudiants et aux postes à temps partiel de longue durée, en développement, en gestion de projet IT ou en produit numérique.',
    ) +
    '</p></div>' +
    '<div class="cv-cols"><div>' +
    '<section class="cv-exp"><h3>' +
    t('Experience', 'Expérience') +
    '</h3><ol><li><h4>Project Manager IT <em>' +
    t('Now', 'En cours') +
    '</em></h4><p class="cv-s">Junior Entreprise Fribourg · ' +
    t('since October 2026', 'depuis octobre 2026') +
    '</p><p>' +
    t(
      'I help define what clients need, compare technical solutions, and prepare the scope and cost estimates.',
      'J’aide à définir les besoins des clients, à comparer les solutions techniques et à préparer le périmètre et les coûts.',
    ) +
    '</p><p>' +
    t(
      'Internally, I’m restructuring our Notion workspace and helping improve how we work.',
      'En interne, je restructure notre espace Notion et je participe à l’amélioration de notre façon de travailler.',
    ) +
    '</p></li></ol></section>' +
    '<section class="cv-pro"><h3>' +
    t('Projects', 'Projets') +
    '</h3><ul>' +
    project(
      'scennari-plan',
      'plan',
      'find-a-time',
      'Scennari Plan',
      t('Live', 'En ligne'),
      t(
        'A web app for planning as a group. Designed and coded, with React and Supabase.',
        'Une web app pour s’organiser à plusieurs. Conçue et codée, avec React et Supabase.',
      ),
    ) +
    project(
      'venaya',
      'venaya',
      've-subscriptions',
      'Venaya',
      t('In progress', 'En cours'),
      t(
        'A subscription tracker. App designed, website coded with Next.js.',
        'Une app pour suivre ses abonnements. App conçue, site codé avec Next.js.',
      ),
    ) +
    project(
      'apex',
      'apex',
      'apex-race',
      'APEX',
      'Concept',
      t('An app for Formula 1 race weekends. 23 screens in Figma.', 'Une app pour les week-ends de Formule 1. 23 écrans dans Figma.'),
    ) +
    project(
      'deer',
      'cerfs',
      'cerfs-3',
      'CERFS',
      'Concept',
      t('A slow wildlife photo gallery. One long page in Figma.', 'Une galerie de photos animalières. Une longue page dans Figma.'),
    ) +
    '</ul></section>' +
    '</div><div>' +
    box(
      'edu',
      '<path d="M12 5 2.5 9.5 12 14l9.5-4.5zM6 11.5V16c3 2.600 9 2.600 12 0v-4.5M21.5 9.5V15"/>',
      t('Education', 'Formation'),
      '<h4>' +
        t('BSc Computer Science', 'Bachelor en informatique') +
        '</h4><p class="cv-s">' +
        t('University of Fribourg', 'Université de Fribourg') +
        ' · 2026 – 2029</p><p>' +
        t(
          'Minors in Communication &amp; Media and Social Anthropology',
          'Mineures en Communication &amp; Médias et en Anthropologie sociale',
        ) +
        '</p><hr /><h4>' +
        t('Courses', 'Cours suivis') +
        '</h4><p>Google UX Design</p><p>IBM AI Engineering</p><p>IBM Data Science</p><p>Business Concept Fribourg</p>',
    ) +
    box(
      'ski',
      '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',
      t('Skills', 'Compétences'),
      chips('Code', ['Java', 'JavaScript', 'TypeScript', 'Python', 'React', 'Next.js', 'HTML / CSS', 'Tailwind CSS', 'SQL']) +
        chips('Design', [
          'Figma',
          'Canva',
          t('Wireframing', 'Wireframes'),
          t('Prototyping', 'Prototypage'),
          t('User flows', 'Parcours utilisateurs'),
          'Design systems',
          t('Accessibility', 'Accessibilité'),
        ]) +
        chips(t('Project work', 'Gestion de projet'), [t('Requirements', 'Besoins'), t('Scoping', 'Périmètre'), 'Coordination']) +
        chips(t('Tools', 'Outils'), [
          'Git',
          'Vercel',
          'Supabase',
          'Notion',
          'WordPress',
          t('AI tools (Claude Code)', 'Outils IA (Claude Code)'),
        ]),
    ) +
    box(
      'lan',
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18"/>',
      t('Languages', 'Langues'),
      '<ul>' +
        lang(t('English', 'Anglais'), t('Native', 'Langue maternelle'), 100) +
        lang(t('French', 'Français'), t('Fluent', 'Courant'), 85) +
        lang(t('German', 'Allemand'), t('Basic', 'Notions'), 25) +
        '</ul>',
    ) +
    '</div></div>';

  /* ---- the popup */
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'home-link cv-btn';
  btn.setAttribute('aria-haspopup', 'dialog');
  $('.me .acts').append(btn);
  btn.addEventListener('click', () => {
    if ($('.cvd')) return;
    const g = document.createElement('dialog');
    g.className = 'cvd';
    g.setAttribute('aria-labelledby', 'cv-t');
    g.tabIndex = -1;
    g.innerHTML =
      '<div class="cv-stage"><article class="cv-page">' +
      page() +
      '<button type="button" class="cv-x" aria-label="' +
      t('Close', 'Fermer') +
      '"><svg class="ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></article></div>';
    g.setAttribute('data-lenis-prevent', '');
    document.body.append(g);
    d.classList.add('peeking');
    g.showModal();
    g.focus({ preventScroll: true });
    const p = $('.cv-page', g);
    if (!still) {
      p.animate(
        [
          { opacity: 0, transform: 'translateY(46px) scale(.97)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 900, easing: 'cubic-bezier(.16,1,.3,1)' },
      );
      $$('header, .cv-hi, section', p).forEach((s, i) =>
        s.animate(
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 850, delay: 160 + i * 75, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
        ),
      );
    }
    let gone = false;
    const close = (fast) => {
      if (gone) return;
      gone = true;
      const end = () => {
        g.close();
        g.remove();
        d.classList.remove('peeking');
        if (!fast) btn.focus({ preventScroll: true });
      };
      if (still || fast) return end();
      g.classList.add('leaving');
      p.animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(30px) scale(.98)' },
        ],
        { duration: 480, easing: 'cubic-bezier(.5,0,.75,0)', fill: 'forwards' },
      ).onfinish = end;
    };
    g.addEventListener('click', (e) => {
      if (e.target.closest('a[href^="#"]')) close(true);
      else if (e.target.closest('.cv-x') || !e.target.closest('.cv-page')) close();
    });
    g.addEventListener('cancel', (e) => {
      e.preventDefault();
      close();
    });
  });

  /* ---- a few things about me, drawn like the rooms of the building */
  const ART = [
    [
      'dub',
      '<g class="mv"><path d="M31 31c-9-3-13-8-10-13 2-4 7-4 10 0 3-4 8-4 10 0 3 5-1 10-10 13zM31 31c-4 8-10 11-14 7-4-3-3-8 2-9-4-4-2-9 3-9M31 31c4 8 10 11 14 7 4-3 3-8-2-9 4-4 2-9-3-9"/><path d="M31 31c0 10 3 18 9 25"/></g>',
      'From Dublin, Ireland',
      'De Dublin, en Irlande',
    ],
    [
      'pen',
      '<path class="scr" pathLength="1" d="M8 52c6-7 9-7 8-1s4 5 8-1 6-4 5 0 4 4 8-1"/><g class="mv"><path d="M31 43l3-10 19-19 7 7-19 19zM34 33l7 7M49 18l7 7"/></g>',
      'I draw',
      'Je dessine',
    ],
    [
      'car',
      '<path class="spd" d="M3 26h11M1 33h8M5 19h7"/><g class="mv"><path d="M7 32v-7h7M10 25v8M10 33c4-4 9-5 15-5l5-6h5l3 6c6 0 12 2 18 7l3 5H49M16 41h25"/><circle cx="13" cy="41" r="6"/><circle cx="46" cy="41" r="6"/></g>',
      'Formula 1',
      'Formule 1',
    ],
    [
      'dress',
      '<g class="mv"><path d="M25 9c2 4 5 4 7 1 2 3 5 3 7-1l3 12c-2 3-3 5-3 7 7 7 13 16 15 27-14 5-30 5-44 0 2-11 8-20 15-27 0-2-1-4-3-7zM25 28h14M27 33c-3 8-5 16-5 24M37 33c3 8 5 16 5 24M32 33v25"/></g>',
      'Dior and craftsmanship',
      'Dior et le savoir-faire',
    ],
    [
      'kd',
      '<path d="M22 8l10 9 10-9"/><path d="M10 17h44a4 4 0 0 1 4 4v28a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V21a4 4 0 0 1 4-4zM18 53v5M46 53v5"/><path class="mv" d="M32 45c-7-5-10-8-10-12a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 12z"/>',
      'K-dramas',
      'Les K-dramas',
    ],
    [
      'jh',
      '<g class="mv"><path d="M32 6c-11 0-16 8-16 19 0 12-2 22-5 31 5 2 9 1 11-1 2 3 6 4 10 4s8-1 10-4c2 2 6 3 11 1-3-9-5-19-5-31C48 14 43 6 32 6z"/><path d="M32 6c-6 9-8 22-7 49M32 6c4 6 6 12 7 18M42 55c1-7 1-12 0-18"/><path class="eye" d="M33 30c3-3 7-3 10 0-3 3-7 3-10 0z"/></g>',
      'Japanese horror movies',
      'Les films d’horreur japonais',
    ],
    [
      'ten',
      '<g class="mv"><ellipse cx="25" cy="23" rx="14" ry="17" transform="rotate(-38 25 23)"/><path d="M36 36l5 5M41 41l12 13M13 22l18 17M17 13l20 19M32 8 13 30M39 16 20 38"/></g><circle class="ball" cx="51" cy="17" r="5"/>',
      '3 years of tennis as a teen',
      '3 ans de tennis à l’adolescence',
    ],
    [
      'hip',
      '<path d="M17 20v-7a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v7M7 20h50a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V23a3 3 0 0 1 3-3zM27 28h10M27 33h10"/><g class="mv"><circle cx="16" cy="38" r="8"/><circle cx="16" cy="38" r="2.500"/></g><g class="mv"><circle cx="48" cy="38" r="8"/><circle cx="48" cy="38" r="2.500"/></g>',
      '8 years of hip hop',
      '8 ans de hip-hop',
    ],
  ];
  /* these three open their own chapter further down */
  const CHAPTER = ['pen', 'car', 'dress'];
  $$('.extra-i').forEach((e) => {
    e.innerHTML = '<svg viewBox="0 0 64 64">' + ART.find((a) => a[0] === e.dataset.art)[1] + '</svg>';
  });
  const likes = document.createElement('ul');
  likes.className = 'likes';
  const more = document.createElement('h3');
  more.className = 'likes-h';
  const tog = document.createElement('button');
  tog.type = 'button';
  tog.className = 'likes-b';
  tog.setAttribute('aria-expanded', 'false');
  tog.setAttribute('aria-controls', 'likes');
  tog.innerHTML = '<span></span><i class="plus" aria-hidden="true"></i>';
  more.append(tog);
  const fold = document.createElement('div');
  fold.className = 'likes-f';
  fold.id = 'likes';
  const inner = document.createElement('div');
  inner.className = 'likes-in';
  const less = document.createElement('button');
  less.type = 'button';
  less.className = 'likes-less';
  less.addEventListener('click', () => {
    tog.click();
    tog.focus({ preventScroll: true });
    Motion.to($('#floor-0'));
  });
  inner.append(likes, ...$$('#floor-0 .extra'), less);
  fold.append(inner);
  $('#floor-0').append(more, fold);
  let waits = [];
  tog.addEventListener('click', () => {
    const on = tog.getAttribute('aria-expanded') !== 'true';
    tog.setAttribute('aria-expanded', on);
    fold.classList.toggle('unfolded', on);
    waits.forEach(clearTimeout);
    waits = on ? $$('li', likes).map((l, i) => setTimeout(() => play(l), 550 + i * 260)) : [];
  });
  function draw() {
    likes.innerHTML = ART.filter((a) => !CHAPTER.includes(a[0]))
      .map(
        (a, n) =>
          '<li style="--n:' +
          n +
          '" class="m-' +
          a[0] +
          '"><svg viewBox="0 0 64 64" aria-hidden="true">' +
          a[1].replace(/\.500/g, '.5') +
          '</svg><span>' +
          t(a[2], a[3]) +
          '</span></li>',
      )
      .join('');
    $$('li', likes).forEach((l) => ['pointerenter', 'pointerdown'].forEach((n) => l.addEventListener(n, () => play(l))));
  }
  function play(l) {
    if (still || l.classList.contains('lk-go')) return;
    l.classList.add('lk-go');
    setTimeout(() => l.classList.remove('lk-go'), 1700);
  }

  function words() {
    btn.textContent = word();
    $('span', tog).textContent = t('A bit more about me', 'Un peu plus sur moi');
    less.textContent = t('Fold it back up', 'Replier');
    draw();
  }
  words();
  document.addEventListener('page:lang', words);
})();
