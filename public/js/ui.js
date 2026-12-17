/* EcoQuest UI effects: scroll reveal, ripples, counters, flip cards, scrollspy, confetti. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Header shadow on scroll */
  var header = document.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Scroll reveal: fade/slide elements in when they enter the screen */
  var selectors = '.card, .fact, .badge, .mf-item, .figure, .flip, .callout, .my-corner, .activity, .quiz-q, .section h2, .section-tight h2, .bars, .level-banner';
  var items = Array.prototype.slice.call(document.querySelectorAll(selectors))
    .filter(function (el) { return !el.closest('.hero') && !el.closest('.level-side'); });
  items.forEach(function (el) {
    el.classList.add('reveal');
    // Stagger siblings in the same grid for a smooth cascade
    var parent = el.parentElement;
    if (parent && (parent.classList.contains('grid') || parent.classList.contains('facts') || parent.classList.contains('badges') || parent.classList.contains('flip-grid') || parent.classList.contains('figure-row'))) {
      var idx = Array.prototype.indexOf.call(parent.children, el);
      el.style.transitionDelay = Math.min(idx, 6) * 90 + 'ms';
    }
  });
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
    document.querySelectorAll('.bars').forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
    document.querySelectorAll('.bars').forEach(function (el) { el.classList.add('in'); });
  }

  /* Click ripple on buttons */
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.btn, .choice, .bin, .chain-card');
    if (!btn || reduce) return;
    var rect = btn.getBoundingClientRect();
    var size = Math.max(rect.width, rect.height);
    var r = document.createElement('span');
    r.className = 'ripple';
    r.style.width = r.style.height = size + 'px';
    r.style.left = (e.clientX - rect.left - size / 2) + 'px';
    r.style.top = (e.clientY - rect.top - size / 2) + 'px';
    btn.appendChild(r);
    setTimeout(function () { r.remove(); }, 650);
  });

  /* Count-up numbers (e.g. Eco Points) */
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var target = Number(el.getAttribute('data-count'));
    if (!target || reduce) return;
    var start = null, dur = 1000;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    el.textContent = '0';
    requestAnimationFrame(step);
  });

  /* Flip cards */
  document.querySelectorAll('.flip').forEach(function (card) {
    card.addEventListener('click', function () {
      var flipped = card.classList.toggle('flipped');
      card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    });
  });

  /* Green pledge counter */
  document.querySelectorAll('[data-pledge]').forEach(function (box) {
    var boxes = box.querySelectorAll('input[type="checkbox"]');
    var out = box.querySelector('[data-pledge-count]');
    var bar = box.querySelector('.progress-bar span');
    function update() {
      var n = Array.prototype.filter.call(boxes, function (b) { return b.checked; }).length;
      if (out) out.textContent = n + ' of ' + boxes.length + ' habits chosen';
      if (bar) bar.style.width = Math.round(n / boxes.length * 100) + '%';
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    update();
  });

  /* Scrollspy: highlight the current step in the level menu */
  var stepLinks = document.querySelectorAll('.steps a[href^="#"]');
  if (stepLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    stepLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && map[e.target.id]) {
          stepLinks.forEach(function (a) { a.classList.remove('current'); });
          map[e.target.id].classList.add('current');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* Confetti burst (used when a level is completed) */
  window.EcoQuestConfetti = function () {
    if (reduce) return;
    var colors = ['#16A34A', '#22C55E', '#F59E0B', '#0EA5E9', '#FACC15', '#F472B6'];
    for (var i = 0; i < 90; i++) {
      var c = document.createElement('span');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 2 + Math.random() * 2.5 + 's';
      c.style.animationDelay = Math.random() * 0.6 + 's';
      c.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      document.body.appendChild(c);
      setTimeout(function (el) { return function () { el.remove(); }; }(c), 5500);
    }
  };
  if (document.querySelector('[data-celebrate]')) {
    setTimeout(window.EcoQuestConfetti, 300);
  }
})();
