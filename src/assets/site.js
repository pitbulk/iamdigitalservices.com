// Theme switch (Halo by day, Terminal by night), mobile menu, catalogue filter, YouTube on click.
(function () {
  var root = document.documentElement;

  /* ---------- theme: the day/night switch in the corner */
  var toggle = document.querySelector('.theme-switch');
  var current = function () { return root.getAttribute('data-theme') === 'terminal' ? 'terminal' : 'halo'; };
  function paint() {
    if (toggle) toggle.setAttribute('aria-checked', current() === 'terminal' ? 'true' : 'false');
  }
  if (toggle) {
    toggle.hidden = false;
    paint();
    toggle.addEventListener('click', function () {
      var t = current() === 'terminal' ? 'halo' : 'terminal';
      root.setAttribute('data-theme', t);
      try { localStorage.setItem('theme', t); } catch (e) { /* private mode */ }
      toggle.classList.remove('peek');
      paint();
    });
    // First visit: show the tip for a moment, so the switch is noticed.
    var seen = null;
    try { seen = localStorage.getItem('theme-hint'); localStorage.setItem('theme-hint', '1'); } catch (e) { seen = '1'; }
    if (!seen) {
      setTimeout(function () { toggle.classList.add('peek'); }, 1200);
      setTimeout(function () { toggle.classList.remove('peek'); }, 4700);
    }
  }
  // Follow the system while the visitor has not chosen.
  if (window.matchMedia) {
    var mq = matchMedia('(prefers-color-scheme: dark)');
    var follow = function (e) {
      var saved = null;
      try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
      if (saved) return;
      root.setAttribute('data-theme', e.matches ? 'terminal' : 'halo');
      paint();
    };
    if (mq.addEventListener) mq.addEventListener('change', follow);
  }

  /* ---------- headline: the platform name is deleted and the next one typed, in turn */
  var rot = document.querySelector('.rot[data-words]');
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rot && !still) {
    var words = rot.getAttribute('data-words').split('|');
    var word = rot.querySelector('.rot-w');
    // Screen readers get the whole list once, not every keystroke.
    var said = document.createElement('span');
    said.className = 'vh';
    said.textContent = words.slice(0, -1).join(', ') + ' and ' + words[words.length - 1];
    rot.parentNode.insertBefore(said, rot);
    rot.setAttribute('aria-hidden', 'true');
    var caret = document.createElement('span');
    caret.className = 'rot-caret';
    rot.appendChild(caret);
    // Type only while the headline is on screen and the tab is visible.
    var seen = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; }).observe(rot);
    var at = 0;
    var later = function (fn, ms) { setTimeout(function wait() { if (seen && !document.hidden) fn(); else setTimeout(wait, 500); }, ms); };
    var next = function () {
      var text = words[at = (at + 1) % words.length];
      rot.classList.add('busy');
      (function erase() {
        if (word.textContent) { word.textContent = word.textContent.slice(0, -1); return setTimeout(erase, 45); }
        var n = 0;
        setTimeout(function type() {
          if (n < text.length) { word.textContent = text.slice(0, ++n); return setTimeout(type, 85); }
          rot.classList.remove('busy');
          later(next, 2200);
        }, 260);
      })();
    };
    later(next, 2200);
  }

  /* ---------- mobile menu */
  var navBtn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (navBtn && nav) {
    navBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- catalogue filter */
  var bar = document.querySelector('.filters');
  if (bar) {
    bar.hidden = false;
    var buttons = bar.querySelectorAll('button');
    var cards = document.querySelectorAll('.sec-catalogue .pcard');
    var groups = document.querySelectorAll('.sec-catalogue .pgroup');
    var parts = document.querySelectorAll('.sec-catalogue .catalogue-part');
    var empty = document.querySelector('.sec-catalogue .empty');
    var apply = function (f) {
      var shown = 0;
      cards.forEach(function (c) {
        var ok = f === 'all' || (' ' + c.getAttribute('data-platform') + ' ').indexOf(' ' + f + ' ') !== -1 || c.getAttribute('data-kind') === f;
        c.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector('.pcard:not([hidden])'); });
      var top = bar.getBoundingClientRect().top;
      parts.forEach(function (p) {
        p.hidden = !p.querySelector('.pcard:not([hidden])');
        // The filter is between the heading of the first part and its products, so that heading is not inside the part
        var head = document.getElementById(p.getAttribute('data-head'));
        if (head) head.hidden = p.hidden;
      });
      window.scrollBy({ top: bar.getBoundingClientRect().top - top, behavior: 'instant' }); // the filter stays under the pointer
      if (empty) empty.hidden = shown > 0;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-filter') === f ? 'true' : 'false'); });
    };
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        apply(f);
        history.replaceState(null, '', f === 'all' ? location.pathname : '#' + f);
      });
    });
    var fromHash = function () {
      var h = location.hash.slice(1);
      if (bar.querySelector('[data-filter="' + h + '"]')) apply(h);
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* ---------- YouTube: load the player only when asked */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.yt[data-yt]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(a.getAttribute('data-yt')) + '?autoplay=1&rel=0&modestbranding=1';
    f.title = a.getAttribute('data-title') || 'YouTube video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    var holder = document.createElement('div');
    holder.className = 'yt';
    holder.appendChild(f);
    a.replaceWith(holder);
    f.focus();
  });
})();

// Conversions for Matomo, when analytics is configured (company.mjs > site.analytics):
// clicks on a purchase link and on an email address are sent as events.
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href]');
  if (!a || !window._paq) return;
  var page = location.pathname;
  if (a.getAttribute('data-track') === 'buy') window._paq.push(['trackEvent', 'Purchase', 'Marketplace click', a.getAttribute('data-product')]);
  else if (a.href.indexOf('mailto:') === 0) window._paq.push(['trackEvent', 'Contact', 'Email click', page]);
  else if (a.hostname.indexOf('youtube.com') !== -1 || a.hasAttribute('data-yt')) window._paq.push(['trackEvent', 'Video', 'Play', a.getAttribute('data-yt') || a.href]);
});
