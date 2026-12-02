// Devpit landing page: install tabs, copy buttons, the theme switch and the
// screenshot lightbox. Nothing here animates or loads anything from elsewhere.
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch {
        /* private mode: the choice just isn't remembered */
      }
    },
  };

  // --- Install tabs (WAI-ARIA tabs with arrow keys) -------------------------
  const INSTALL_KEY = 'devpit-install-method';
  const box = $('[data-install]');
  if (box) {
    const tabs = $$('[role="tab"]', box);
    const select = (tab, focus) => {
      for (const t of tabs) {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
      }
      if (focus) tab.focus();
      store.set(INSTALL_KEY, tab.dataset.method);
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t, false));
      t.addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) {
          e.preventDefault();
          select(tabs[(i + step + tabs.length) % tabs.length], true);
        } else if (e.key === 'Home') {
          e.preventDefault();
          select(tabs[0], true);
        } else if (e.key === 'End') {
          e.preventDefault();
          select(tabs[tabs.length - 1], true);
        }
      });
    });
    const saved = tabs.find((t) => t.dataset.method === store.get(INSTALL_KEY));
    if (saved) select(saved, false);
  }

  // --- Copy buttons --------------------------------------------------------
  for (const b of $$('[data-copy]')) {
    b.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(b.dataset.copy);
        b.textContent = 'copied';
      } catch {
        b.textContent = 'press ctrl+c';
        const code = b.parentElement.querySelector('code');
        if (code) getSelection().selectAllChildren(code);
      }
      setTimeout(() => (b.textContent = 'copy'), 1800);
    });
  }

  // --- Header: lifts into a floating panel once the page is scrolled --------
  const top = $('.top');
  if (top) {
    let queued = false;
    const update = () => {
      queued = false;
      top.classList.toggle('is-detached', window.scrollY > 24);
    };
    window.addEventListener(
      'scroll',
      () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true },
    );
    update();
  }

  // --- Lightbox: a native <dialog>, built on first use ---------------------
  let dialog;
  let opener;
  const build = () => {
    const d = document.createElement('dialog');
    d.className = 'lightbox';
    d.setAttribute('aria-label', 'Screenshot');
    d.innerHTML = '<img alt="" decoding="async"><div class="lightbox__bar"><span></span><button type="button">close</button></div>';
    d.querySelector('button').addEventListener('click', () => d.close());
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close();
    });
    d.addEventListener('close', () => opener?.focus({ preventScroll: true }));
    document.body.append(d);
    return d;
  };
  for (const b of $$('.fig__open')) {
    b.addEventListener('click', () => {
      dialog ??= build();
      opener = b;
      const thumb = b.querySelector('img');
      const img = dialog.querySelector('img');
      img.src = thumb.currentSrc || thumb.src;
      img.alt = thumb.alt;
      const full = new Image();
      full.onload = () => {
        if (dialog.open && opener === b) img.src = full.src;
      };
      full.src = b.dataset.full;
      dialog.querySelector('span').textContent = b.closest('figure')?.querySelector('figcaption')?.textContent ?? '';
      dialog.showModal();
      dialog.querySelector('button').focus({ preventScroll: true });
    });
  }
})();
