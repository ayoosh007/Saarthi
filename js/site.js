/* ============================================================
   SAARTHI — shared site behaviour
   ============================================================ */
(function () {
  'use strict';

  /* ===========================================================
     REALISTIC PEACOCK FEATHER (generated SVG)
     - faint rachis (shaft)
     - fine radiating barbs (green → bronze)
     - loose blue-green crown barbs behind the eye
     - ocellus "eye": green halo · bronze ring · cobalt ring ·
       indigo heart core · specular highlight
     =========================================================== */
  function lerp(a, b, t) { return Math.round(a + (b - a) * t); }
  function mix(c1, c2, t) {
    return 'rgb(' + lerp(c1[0], c2[0], t) + ',' + lerp(c1[1], c2[1], t) + ',' + lerp(c1[2], c2[2], t) + ')';
  }
  function ln(x1, y1, x2, y2, col, w, op) {
    return '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) +
      '" y2="' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" opacity="' + op + '"/>';
  }

  function featherSVG() {
    const cx = 80, eyeCY = 152, baseY = 510, topY = 196;
    const GREEN = [34, 120, 78], GOLD = [196, 150, 56];
    const TEAL = [20, 132, 138], JADE = [70, 196, 168];
    let s = '';

    // central rachis
    s += '<path d="M' + cx + ' ' + baseY + ' Q' + (cx - 3) + ' ' + (eyeCY + 120) + ' ' + cx + ' ' + (eyeCY + 18) +
      '" stroke="#b9863a" stroke-width="2.4" fill="none" opacity="0.55"/>';

    // loose crown barbs behind the eye (drawn first → behind)
    const cn = 34, cBaseY = eyeCY + 34;
    for (let i = 0; i < cn; i++) {
      const a = (-142 + (284 / (cn - 1)) * i) * Math.PI / 180;   // fan around top
      const reach = 52 + Math.max(0, Math.cos(a * 0.82)) * 60;
      const ex = cx + Math.sin(a) * reach;
      const ey = cBaseY - Math.cos(a) * reach;
      const mx = cx + Math.sin(a) * reach * 0.5 - 4;             // slight bow
      const my = cBaseY - Math.cos(a) * reach * 0.5;
      const t = Math.abs(Math.sin(a));
      s += '<path d="M' + cx + ' ' + cBaseY + ' Q' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' +
        ex.toFixed(1) + ' ' + ey.toFixed(1) + '" stroke="' + mix(TEAL, JADE, t) +
        '" stroke-width="1.5" fill="none" stroke-linecap="round" opacity="0.5"/>';
    }

    // shaft barbs (herringbone) — green at base → bronze near eye
    for (let y = baseY; y >= topY; y -= 6.5) {
      const t = (baseY - y) / (baseY - topY);
      const len = 18 + Math.sin(t * Math.PI) * 50 + t * 12;
      const ang = (40 - t * 9) * Math.PI / 180;
      const dx = Math.sin(ang) * len, dy = Math.cos(ang) * len;
      const col = mix(GREEN, GOLD, Math.min(1, t * 1.15));
      const op = 0.78 - t * 0.18;
      s += ln(cx, y, cx - dx, y - dy, col, 1.5, op);
      s += ln(cx, y, cx + dx, y - dy, col, 1.5, op);
    }

    // ---- ocellus (the eye) ----
    s += '<ellipse cx="' + cx + '" cy="' + eyeCY + '" rx="44" ry="58" fill="url(#pfHalo)"/>';        // green halo, soft edge
    s += '<ellipse cx="' + cx + '" cy="' + (eyeCY + 2) + '" rx="29" ry="39" fill="url(#pfBronze)"/>'; // bronze ring
    s += '<ellipse cx="' + cx + '" cy="' + (eyeCY + 3) + '" rx="19" ry="26" fill="url(#pfBlue)"/>';   // cobalt ring
    // indigo heart core (notch at top, point at bottom)
    const cy = eyeCY + 4;
    s += '<path d="M' + cx + ' ' + (cy - 11) +
      ' C' + (cx - 5) + ' ' + (cy - 20) + ' ' + (cx - 17) + ' ' + (cy - 18) + ' ' + (cx - 16) + ' ' + (cy - 3) +
      ' C' + (cx - 15) + ' ' + (cy + 9) + ' ' + (cx - 6) + ' ' + (cy + 14) + ' ' + cx + ' ' + (cy + 22) +
      ' C' + (cx + 6) + ' ' + (cy + 14) + ' ' + (cx + 15) + ' ' + (cy + 9) + ' ' + (cx + 16) + ' ' + (cy - 3) +
      ' C' + (cx + 17) + ' ' + (cy - 18) + ' ' + (cx + 5) + ' ' + (cy - 20) + ' ' + cx + ' ' + (cy - 11) +
      ' Z" fill="url(#pfCore)"/>';
    s += '<ellipse cx="' + (cx - 4) + '" cy="' + (cy - 8) + '" rx="3" ry="4.5" fill="#eaf7ff" opacity="0.42"/>'; // highlight

    return '<svg viewBox="0 0 160 540" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  // shared gradient/filter defs (injected once)
  function injectFeatherDefs() {
    if (document.getElementById('pf-defs')) return;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.id = 'pf-defs'; svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
    svg.style.position = 'absolute';
    svg.innerHTML =
      '<defs>' +
      '<radialGradient id="pfHalo" cx="50%" cy="46%" r="58%">' +
        '<stop offset="0%" stop-color="#8cb83f"/><stop offset="48%" stop-color="#4f9444"/>' +
        '<stop offset="78%" stop-color="#2f7d57"/><stop offset="100%" stop-color="#2f7d57" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="pfBronze" cx="50%" cy="42%" r="60%">' +
        '<stop offset="0%" stop-color="#e6ab4d"/><stop offset="55%" stop-color="#c2832f"/><stop offset="100%" stop-color="#8f5e1f"/>' +
      '</radialGradient>' +
      '<radialGradient id="pfBlue" cx="50%" cy="40%" r="62%">' +
        '<stop offset="0%" stop-color="#56a8ef"/><stop offset="50%" stop-color="#2a6fdb"/><stop offset="100%" stop-color="#16489c"/>' +
      '</radialGradient>' +
      '<radialGradient id="pfCore" cx="50%" cy="34%" r="70%">' +
        '<stop offset="0%" stop-color="#2a2f74"/><stop offset="55%" stop-color="#141a52"/><stop offset="100%" stop-color="#0a0f33"/>' +
      '</radialGradient>' +
      '</defs>';
    document.body.appendChild(svg);
  }

  /* ---------- Real peacock feather image config ---------- */
  var FEATHER = 'assets/feather.png';
  var FQX = 0.12, FQY = 0.965;        // quill-base position within the PNG (fraction)
  var FAR = 2262 / 1956;              // image aspect (height / width)

  function featherImg(fw) {
    var img = document.createElement('img');
    img.src = FEATHER; img.alt = ''; img.draggable = false;
    var fh = fw * FAR;
    img.style.position = 'absolute';
    img.style.width = fw + 'px';
    img.style.height = 'auto';
    img.style.left = (-FQX * fw) + 'px';   // place quill at wrapper origin
    img.style.top = (-FQY * fh) + 'px';
    return img;
  }

  /* ---------- Peacock feather-fan loader ---------- */
  function buildFan() {
    const fan = document.querySelector('.fan');
    if (!fan) return;
    const COUNT = 11, BASE = -20, SPREAD = 140, half = (COUNT - 1) / 2, FW = 300;
    for (let i = 0; i < COUNT; i++) {
      const rel = (i - half) / half;                  // -1 … 1
      const rot = BASE + rel * (SPREAD / 2);
      const scl = (1 - Math.abs(rel) * 0.16).toFixed(3);
      const f = document.createElement('div');
      f.className = 'fan__feather';
      f.style.setProperty('--rot', rot + 'deg');
      f.style.setProperty('--scl', scl);
      f.style.animationDelay = (Math.abs(rel) * 0.5 + 0.05).toFixed(2) + 's';
      f.style.zIndex = Math.round(10 - Math.abs(rel) * 8);
      f.appendChild(featherImg(FW));
      fan.appendChild(f);
    }
  }

  /* ---------- Hero peacock plume (real feathers) ---------- */
  function buildHeroPlume() {
    const plume = document.querySelector('.hero__plume');
    if (!plume) return;
    plume.innerHTML = '';
    const cfg = [
      { r: -34, w: 210, d: 0.0, z: 1 },
      { r: -14, w: 250, d: 0.3, z: 3 },
      { r: 8,   w: 205, d: 0.6, z: 2 }
    ];
    cfg.forEach(function (o) {
      const f = document.createElement('div');
      f.className = 'pf';
      f.style.setProperty('--r', o.r + 'deg');
      f.style.animationDelay = o.d + 's';
      f.style.zIndex = o.z;
      f.appendChild(featherImg(o.w));
      plume.appendChild(f);
    });
  }

  function runLoader() {
    const loader = document.getElementById('loader');
    buildHeroPlume();
    if (!loader) return;
    buildFan();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hold = reduce ? 600 : 2400;
    const finish = function () {
      loader.classList.add('done');
      document.body.style.overflow = '';
      setTimeout(function () { loader.remove(); }, 950);
    };
    document.body.style.overflow = 'hidden';
    setTimeout(finish, hold);
    loader.addEventListener('click', finish);     // allow skip
  }

  /* ---------- Sticky header state ---------- */
  function header() {
    const h = document.querySelector('.site-header');
    if (!h) return;
    const onScroll = function () {
      h.classList.toggle('scrolled', window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile nav ---------- */
  function mobileNav() {
    const toggle = document.querySelector('.nav__toggle');
    const links = document.querySelector('.nav__links');
    if (!toggle || !links) return;
    toggle.addEventListener('click', function () {
      const open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        links.classList.remove('open');
        toggle.classList.remove('open');
      });
    });
  }

  /* ---------- Moving nav underline ---------- */
  function navUnderline() {
    const links = document.querySelector('.nav__links');
    if (!links) return;
    const tabs = Array.prototype.slice.call(links.querySelectorAll('.nav__link'));
    if (!tabs.length) return;

    const place = function (tab) {
      if (!tab) {
        links.style.setProperty('--nav-underline-opacity', '0');
        return;
      }
      const pad = 15;
      const linkBox = links.getBoundingClientRect();
      const tabBox = tab.getBoundingClientRect();
      links.style.setProperty('--nav-underline-x', (tabBox.left - linkBox.left + pad) + 'px');
      links.style.setProperty('--nav-underline-w', Math.max(0, tabBox.width - pad * 2) + 'px');
      links.style.setProperty('--nav-underline-opacity', '1');
    };

    const active = function () {
      return links.querySelector('.nav__link.active') || tabs[0];
    };

    links.classList.add('nav__links--ready');
    place(active());

    tabs.forEach(function (tab) {
      tab.addEventListener('mouseenter', function () { place(tab); });
      tab.addEventListener('focus', function () { place(tab); });
    });
    links.addEventListener('mouseleave', function () { place(active()); });
    links.addEventListener('focusout', function () {
      setTimeout(function () {
        if (!links.contains(document.activeElement)) place(active());
      }, 0);
    });
    window.addEventListener('resize', function () { place(active()); });
    window.addEventListener('scroll', function () { place(active()); }, { passive: true });
  }

  /* ---------- Reveal on scroll ---------- */
  function reveals() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window) || !els.length) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Counters ---------- */
  function counters() {
    const nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;
    const run = function (el) {
      const target = parseFloat(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      const dur = 1800;
      const start = performance.now();
      const tick = function (now) {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.floor(eased * target);
        el.textContent = val.toLocaleString('en-IN') + suffix;
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = target.toLocaleString('en-IN') + suffix;
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ---------- FAQ accordion ---------- */
  function faq() {
    document.querySelectorAll('.faq__q').forEach(function (q) {
      q.addEventListener('click', function () {
        const item = q.closest('.faq__item');
        const a = item.querySelector('.faq__a');
        const open = item.classList.toggle('open');
        a.style.maxHeight = open ? a.scrollHeight + 'px' : 0;
      });
    });
  }

  /* ---------- Forms (demo, no backend) ---------- */
  function forms() {
    document.querySelectorAll('form[data-demo]').forEach(function (f) {
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        const note = f.querySelector('.form-note');
        if (note) note.classList.add('show');
        f.querySelectorAll('.input, .select, .textarea').forEach(function (i) { i.value = ''; });
        if (note) setTimeout(function () { note.classList.remove('show'); }, 5000);
      });
    });
  }

  /* ---------- Parallax feather drift (hero) ---------- */
  function drift() {
    const els = document.querySelectorAll('[data-drift]');
    if (!els.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      els.forEach(function (el) {
        const s = parseFloat(el.getAttribute('data-drift'));
        el.style.transform = 'translateY(' + (y * s) + 'px)';
      });
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    runLoader();
    header();
    mobileNav();
    navUnderline();
    reveals();
    counters();
    faq();
    forms();
    drift();
  });
})();
