// The building on the About page: a lift that goes where you scroll, and someone riding it.
(function () {
  var box = document.getElementById('building');
  if (!box) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* measures, in drawing units. Floor 0 is the top one, because the page starts there */
  var H = 34,
    TOP = 40,
    LIFT = 180, // middle of the lift shaft
    ROOM = [50, 162];
  var NAMES = ['06', '05', '04', '03', '02', '01', 'G'];
  var ground = function (f) {
    return TOP + (f + 1) * H;
  };

  /* one small thing per floor, so you can tell them apart */
  var THINGS = [
    'M22 0v-10h30v10M37-34v7M31-22a6 5 0 0 1 12 0z', // a desk and a lamp
    'M20 0v-9h34v9M30-12h15v-10H30zM37.500-9v-3', // a screen on a table
    'M20 0v-26h36V0M20-13h36M25-13v-9M29-13v-9M33-13v-7M24 0v-9M28 0v-9M46-13v-9M50-13v-8M42 0v-8', // shelves
    'M22-8h30v-18H22zM27-21l4 4-4 4M34-13h8M30 0l3-8M44 0l-3-8', // a terminal
    'M20-14h9v-11h-9zM33-14h9v-11h-9zM46-14h9v-11h-9z', // three frames
    'M28 0l8-28 8 28M27-9h18M29-11h14v-12H29z', // an easel
    'M30 0v-10M30-9c-11 0-11-17 0-18 11 1 11 18 0 18zM50 0v-6M50-5c-6 0-6-10 0-11 6 1 6 11 0 11z', // two trees
  ];
  /* from back to front: the lit rooms, the lift, the person, and the dark front of the house with its windows cut out */
  var open = '<svg viewBox="0 0 214 292"',
    svg = open + '><path class="dark" d="M44 40H196V278H44z"/>',
    glow = '<defs><filter id="glow" x="-20%" y="-100%" width="140%" height="300%">';
  glow += '<feGaussianBlur stdDeviation="5"/></filter></defs>';
  var front = 'M16 284V34q0-6 6-6H46V22q0-6 6-6H156q6 0 6 6V28H192q6 0 6 6V284zM170 42V277H190V42z',
    signs = '';
  NAMES.forEach(function (n, f) {
    var y = ground(f);
    svg += '<g class="lvl" data-l="' + f + '"><rect class="flat" x="48" y="' + (y - H) + '" width="116" height="' + H + '"/>';
    svg += '<path class="thing" transform="translate(44 ' + y + ')" d="' + THINGS[f] + '"/></g>';
    for (var x = 50; x < 160; x += 28.5) front += 'M' + x + ' ' + (y - 30) + 'v30h26v-30z';
    signs += '<g class="lvl"><rect class="glow" filter="url(#glow)" x="48" y="' + (y - 31) + '" width="116" height="32"/>';
    signs += '<text x="25" y="' + (y - 11) + '">' + n + '</text></g>';
  });
  svg += '</svg>' + open + ' class="cab"><rect x="171" width="18" height="30"/></svg>';
  var someone =
    '<circle cy="-19.800" r="3"/><circle cx="-2.200" cy="-22.600" r="1.700"/><path class="trunk" d="M0-15.500v7"/><path class="leg"/><path class="arm"/>';
  svg += open + ' class="person"><g>' + someone + '</g></svg>';
  svg +=
    open +
    '>' +
    glow +
    '<path class="front" fill-rule="evenodd" d="' +
    front +
    '"/><path class="mast" d="M107 16V3M4 284H210"/>' +
    signs +
    '</svg>';
  box.innerHTML = svg;

  var car = box.querySelector('.cab'),
    rooms = [].slice.call(box.querySelectorAll('.lvl'));
  var target = 0,
    lift = 0,
    speed = 0,
    waited = 0;
  var rider = { el: box.querySelector('.person'), x: 140, f: 0, step: 0, face: -1, home: 140 };

  /* only the cab and the person move, each on its own sheet, so the house is drawn once */
  var limbs = '',
    turned = 0;
  function sheet(el, x, y) {
    el.style.transform = 'translate3d(' + ((x / 214) * 100).toFixed(3) + '%,' + ((y / 292) * 100).toFixed(3) + '%,0)';
  }
  function draw(p, moving) {
    var y = ground(p.f),
      a = moving ? Math.sin(p.step) * 3.4 : 1.3,
      b = moving ? Math.sin(p.step) * 2.6 : 0.6;
    sheet(p.el, p.x, y);
    if (turned !== p.face) p.el.firstChild.setAttribute('transform', 'scale(' + (turned = p.face) + ' 1)');
    var pose = a.toFixed(1) + b.toFixed(1);
    if (pose === limbs) return;
    limbs = pose;
    p.el.querySelector('.leg').setAttribute('d', 'M0-8.500L' + a + ' 0M0-8.500L' + -a + ' 0');
    p.el.querySelector('.arm').setAttribute('d', 'M0-14.500L' + b * 1.3 + '-8.500M0-14.500L' + -b * 1.3 + '-8.500');
  }
  function goX(p, to, v, dt) {
    var gap = to - p.x;
    if (Math.abs(gap) < 0.3) {
      p.x = to;
      return false;
    }
    p.face = gap > 0 ? 1 : -1;
    var s = Math.min(Math.abs(gap), v * dt);
    p.x += p.face * s;
    p.step += s * 0.42;
    return true;
  }

  /* the lift waits for you to step in, then goes, then you step out */
  function moveLift(dt) {
    var here = Math.abs(target - lift) < 0.004 && Math.abs(speed) < 0.02,
      moving = false;
    if (here) {
      waited += dt;
      if (waited > 0.35) moving = goX(rider, rider.home, 30, dt);
    } else if (rider.x < LIFT) {
      draw(rider, goX(rider, LIFT, 120, dt));
      return;
    }
    if (!here) {
      waited = 0;
      speed += ((target - lift) * 26 - speed * 10.2) * dt;
      lift += speed * dt;
    } else {
      lift = target;
      speed = 0;
    }
    rider.f = lift;
    draw(rider, moving);
  }

  var last = 0;
  function frame(t) {
    var dt = Math.min(0.05, (t - last) / 1000 || 0);
    last = t;
    moveLift(dt);
    sheet(car, 0, ground(lift) - 30);
    if (lift === target && speed === 0 && rider.x === rider.home && waited > 0.5) awake = false;
    else if (inView) requestAnimationFrame(frame);
    else {
      awake = false;
      place();
    }
  }
  var awake = false,
    inView = false;
  function wake() {
    if (awake || still || !inView) return;
    awake = true;
    last = performance.now();
    waited = 0;
    requestAnimationFrame(frame);
  }
  if (!still)
    new IntersectionObserver(function (e) {
      inView = e[e.length - 1].isIntersecting;
      inView ? wake() : place();
    }).observe(box);
  function place() {
    lift = rider.f = target;
    rider.x = rider.home;
    sheet(car, 0, ground(lift) - 30);
    draw(rider, false);
  }

  window.Building = {
    go: function (f) {
      target = f;
      rooms.forEach(function (r, i) {
        r.classList.toggle('is-on', i % 7 === f);
      });
      if (still || !inView) place();
      else wake();
    },
  };
  place();
  window.Building.go(0);
})();
