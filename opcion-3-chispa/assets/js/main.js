/* ==========================================================================
   MAIN · Chispa Estudio Dental
   Menú, aparición al hacer scroll, pestañas y tarjetas de mitos.
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Menú móvil ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('is-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.matchMedia('(min-width: 1024px)').addEventListener('change', function () { setMenu(false); });
  }

  /* ---------- Header al hacer scroll ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Aparición al hacer scroll ---------- */
  var items = document.querySelectorAll('[data-reveal]');
  items.forEach(function (el) {
    var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
      return c.hasAttribute('data-reveal');
    });
    var i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--reveal-delay', Math.min(i, 6) * 70 + 'ms');
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Pestañas "¿Qué quieres cambiar?" (patrón ARIA tabs) ---------- */
  var tablist = document.querySelector('[role="tablist"]');
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll('[role="tab"]'));

    var selectTab = function (tab, focus) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.setAttribute('aria-selected', String(selected));
        t.tabIndex = selected ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
      });
      if (focus) tab.focus();
    };

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { selectTab(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); selectTab(next, true); }
      });
    });
  }

  /* ---------- Tarjetas de mitos: voltear ---------- */
  document.querySelectorAll('.myth__card').forEach(function (card) {
    card.addEventListener('click', function () {
      var pressed = card.getAttribute('aria-pressed') === 'true';
      card.setAttribute('aria-pressed', String(!pressed));
    });
  });

  /* ---------- Año del pie ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();

/* ==========================================================================
   Reservas por WhatsApp, galería de casos y tarjetas del equipo
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Configuración: edita aquí ---------- */
  var WA_NUMBER = '503XXXXXXXX'; // código de país + número, sin + ni espacios

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Enlaces de WhatsApp con mensaje por servicio ----------
     Cualquier enlace con data-wa="mensaje" se convierte en un enlace de wa.me
     con ese mensaje ya escrito. Sin JS, se usa el href de respaldo. */
  document.querySelectorAll('[data-wa]').forEach(function (link) {
    link.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(link.getAttribute('data-wa'));
    link.target = '_blank';
    link.rel = 'noopener';
  });

  /* ---------- Comparadores antes / después ---------- */
  var compares = document.querySelectorAll('.case__compare');
  compares.forEach(function (box) {
    var range = box.querySelector('.case__range');
    if (!range) return;
    var set = function (v) { box.style.setProperty('--pos', v + '%'); };
    range.addEventListener('input', function () {
      box.dataset.touched = '1';
      set(range.value);
      range.setAttribute('aria-valuetext', range.value + '% mostrando el después');
    });
    set(range.value);
  });

  // Pista animada: el divisor se mueve una vez al aparecer, para indicar que se puede deslizar
  if (!reduceMotion && 'IntersectionObserver' in window) {
    var hintIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        hintIO.unobserve(entry.target);
        var box = entry.target;
        var range = box.querySelector('.case__range');
        var start = null;
        var frames = [50, 30, 70, 50];
        var dur = 1600;
        var step = function (t) {
          if (box.dataset.touched) return;
          if (!start) start = t;
          var p = Math.min((t - start) / dur, 1);
          var seg = Math.min(Math.floor(p * 3), 2);
          var local = p * 3 - seg;
          var ease = local < 0.5 ? 2 * local * local : 1 - Math.pow(-2 * local + 2, 2) / 2;
          var v = frames[seg] + (frames[seg + 1] - frames[seg]) * ease;
          box.style.setProperty('--pos', v + '%');
          range.value = Math.round(v);
          if (p < 1) requestAnimationFrame(step);
        };
        setTimeout(function () { requestAnimationFrame(step); }, 500);
      });
    }, { threshold: 0.6 });
    compares.forEach(function (box) { hintIO.observe(box); });
  }

  /* ---------- Filtros de la galería ---------- */
  var filters = document.querySelectorAll('.filter');
  var cases = document.querySelectorAll('.case');
  var status = document.getElementById('cases-status');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      var shown = 0;
      cases.forEach(function (c) {
        var match = cat === 'todos' || c.getAttribute('data-cat') === cat;
        c.hidden = !match;
        if (match) { shown++; c.classList.add('is-visible'); }
      });
      if (status) status.textContent = 'Mostrando ' + shown + (shown === 1 ? ' caso' : ' casos');
    });
  });

  /* ---------- Tarjetas del equipo ---------- */
  document.querySelectorAll('.member__toggle').forEach(function (btn) {
    var member = btn.closest('.member');
    var label = btn.getAttribute('aria-label');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? label.replace('Ver perfil', 'Cerrar perfil') : label);
      member.classList.toggle('is-open', open);
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = document.querySelector('.member.is-open');
    if (!open) return;
    var btn = open.querySelector('.member__toggle');
    btn.click();
    btn.focus();
  });
})();
