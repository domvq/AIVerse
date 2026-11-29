/* Empty states for the AI apps.
   Each app registers rules: when an empty-state message (.empty) matches a rule, it gets a clean layout
   and one button that fills it with example data. The app does the filling, saving, redrawing and Undo.
   Register with: (window.AIVEmptyQ = window.AIVEmptyQ || []).push({ rules: [{ m: /^No tasks/, label: 'Add example tasks', fill() {...} }], run(rule) {...} }) */
(function () {
  'use strict';
  if (window.AIVEmpty) return;
  const apps = [];
  const css = document.createElement('style');
  css.textContent = `
.empty.ef-on{display:flex!important;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;padding:20px 12px!important;margin:4px 0!important;color:var(--muted,#6e6e73);font-size:14px;line-height:1.45}
.empty.ef-on .ef-ic{width:38px;height:38px;border-radius:999px;display:grid;place-items:center;background:var(--card,#f4f4f6);color:var(--muted,#6e6e73)}
.empty.ef-on .ef-ic svg{width:19px;height:19px}
.ef-btn{font:inherit;font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line,#e6e6ea);background:var(--box,#fff);color:var(--ink,#111);border-radius:999px;padding:7px 14px;cursor:pointer;min-height:34px}
.ef-btn:hover{border-color:var(--ink,#111)}
.ef-btn:disabled{opacity:.55;cursor:default}
.ef-btn svg{width:15px;height:15px}`;
  document.head.appendChild(css);
  const SPARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>';
  const TRAY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/></svg>';

  function match(el) {
    if (el.closest('dialog,.dlg,.vs-modal')) return null;          // pop-ups don't redraw after a fill
    const text = (el.textContent || '').trim();
    for (const app of apps) for (const r of app.rules) {
      if (r.m.test(text) && (!r.when || r.when(el))) return { app, r };
    }
    return null;
  }
  function decorate(el) {
    el.dataset.ef = '1';
    const hit = match(el); if (!hit) return;
    const { app, r } = hit;
    const msg = el.innerHTML;
    el.classList.add('ef-on');
    el.innerHTML = `<span class="ef-ic">${TRAY}</span><span class="ef-t">${msg}</span>`;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ef-btn'; b.innerHTML = SPARK + '<span></span>';
    b.lastChild.textContent = r.label || 'Fill with an example';
    b.onclick = async e => {
      e.preventDefault(); e.stopPropagation();
      b.disabled = true; b.lastChild.textContent = 'Adding…';
      const y = window.scrollY;
      try { await app.run(r, el); } finally { b.disabled = false; b.lastChild.textContent = r.label || 'Fill with an example'; }
      if (!r.keepScroll) requestAnimationFrame(() => window.scrollTo(0, y));
    };
    el.appendChild(b);
  }
  let queued = false;
  function scan() {
    queued = false;
    if (!apps.length) return;
    document.querySelectorAll('.empty:not([data-ef])').forEach(decorate);
  }
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(scan); } };
  function add(cfg) { if (cfg && cfg.rules) { apps.push(cfg); document.querySelectorAll('.empty[data-ef]:not(.ef-on)').forEach(el => delete el.dataset.ef); later(); } }
  const q = window.AIVEmptyQ || [];
  window.AIVEmptyQ = { push: add };
  q.forEach(add);
  new MutationObserver(later).observe(document.documentElement, { childList: true, subtree: true });
  window.AIVEmpty = { add, scan };
})();
