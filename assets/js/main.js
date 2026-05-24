/* =========================================================
   Operating Systems — A Short Lecture
   Slide deck driver. No dependencies. ~120 lines.
   ========================================================= */
(function () {
  'use strict';

  const deck = document.getElementById('deck');
  if (!deck) return;

  document.documentElement.classList.remove('no-js');

  const slides = Array.from(deck.querySelectorAll('.slide'));
  if (slides.length === 0) return;

  const total      = slides.length;
  const totalEl    = document.getElementById('slide-total');
  const currentEl  = document.getElementById('slide-current');
  const progressEl = document.getElementById('progress-bar');
  const prevBtn    = document.getElementById('prev');
  const nextBtn    = document.getElementById('next');
  const themeBtn   = document.getElementById('theme-toggle');

  if (totalEl) totalEl.textContent = String(total);

  /* ---- slide state ---- */

  let index = clamp(parseHash(), 0, total - 1);

  function show(i, push) {
    index = clamp(i, 0, total - 1);
    slides.forEach((el, n) => el.classList.toggle('is-active', n === index));
    if (currentEl) currentEl.textContent = String(index + 1);
    if (progressEl) {
      const pct = total <= 1 ? 100 : (index / (total - 1)) * 100;
      progressEl.style.width = pct + '%';
    }
    if (prevBtn) prevBtn.disabled = (index === 0);
    if (nextBtn) nextBtn.disabled = (index === total - 1);
    const hash = '#' + (index + 1);
    if (push !== false && location.hash !== hash) {
      history.replaceState(null, '', hash);
    }
    // Move focus to the active slide so screen readers re-announce it.
    const active = slides[index];
    if (active) {
      active.setAttribute('tabindex', '-1');
      // Avoid scrolling — slides occupy the whole stage anyway.
      active.focus({ preventScroll: true });
    }
  }

  function next() { show(index + 1); }
  function prev() { show(index - 1); }

  /* ---- input: keyboard ---- */

  document.addEventListener('keydown', (e) => {
    // Ignore when typing in a form field (none today, but future-proof).
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target.isContentEditable) return;

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case 'n':
      case 'N':
        next(); e.preventDefault(); break;
      case 'ArrowLeft':
      case 'PageUp':
      case 'p':
      case 'P':
        prev(); e.preventDefault(); break;
      case ' ':
        e.shiftKey ? prev() : next(); e.preventDefault(); break;
      case 'Home':
        show(0); e.preventDefault(); break;
      case 'End':
        show(total - 1); e.preventDefault(); break;
      case 't':
      case 'T':
        toggleTheme(); e.preventDefault(); break;
    }
  });

  /* ---- input: buttons ---- */

  if (prevBtn) prevBtn.addEventListener('click', prev);
  if (nextBtn) nextBtn.addEventListener('click', next);
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  /* ---- input: touch (swipe) ---- */

  let touchX = null, touchY = null;
  deck.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1) return;
    touchX = e.touches[0].clientX;
    touchY = e.touches[0].clientY;
  }, { passive: true });

  deck.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchX;
    const dy = t.clientY - touchY;
    touchX = touchY = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      dx < 0 ? next() : prev();
    }
  }, { passive: true });

  /* ---- deep links ---- */

  window.addEventListener('hashchange', () => {
    show(parseHash(), false);
  });

  /* ---- theme toggle (persisted) ---- */

  const STORE_KEY = 'os-lecture-theme';
  applyStoredTheme();

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : (current === 'light' ? null : (prefersDark() ? 'light' : 'dark'));
    if (next === null) {
      document.documentElement.removeAttribute('data-theme');
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
    } else {
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(STORE_KEY, next); } catch (e) {}
    }
  }
  function applyStoredTheme() {
    let v = null;
    try { v = localStorage.getItem(STORE_KEY); } catch (e) {}
    if (v === 'light' || v === 'dark') {
      document.documentElement.setAttribute('data-theme', v);
    }
  }
  function prefersDark() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  /* ---- helpers ---- */

  function parseHash() {
    const m = /^#(\d+)$/.exec(location.hash || '');
    if (!m) return 0;
    return clamp(parseInt(m[1], 10) - 1, 0, total - 1);
  }
  function clamp(n, lo, hi) {
    if (isNaN(n)) return lo;
    return Math.max(lo, Math.min(hi, n));
  }

  // First paint
  show(index, false);
})();
