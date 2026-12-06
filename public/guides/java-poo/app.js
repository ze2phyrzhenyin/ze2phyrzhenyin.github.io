// Page behaviour: theme, gloss, tabs, contents list, answers, code traces, by-heart filter.
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* the page still works */ } },
  };
  const setParam = (k, on) => {
    const u = new URL(location.href);
    if (on) u.searchParams.set(k, '1'); else u.searchParams.delete(k);
    history.replaceState(null, '', u);
  };

  // theme
  const tb = $('#theme-toggle');
  if (tb) {
    const paint = () => {
      const dark = root.dataset.theme === 'dark';
      tb.textContent = dark ? tb.dataset.light : tb.dataset.dark;
      tb.setAttribute('aria-label', dark ? tb.dataset.toLight : tb.dataset.toDark);
    };
    tb.addEventListener('click', () => window.GuideTheme && window.GuideTheme.toggle());
    document.addEventListener('guide-theme-change', paint);
    paint();
  }

  // gloss (the Chinese or English under the French)
  const gb = $('#gloss-toggle');
  if (gb) {
    const paint = () => {
      const off = root.classList.contains('nogloss');
      gb.setAttribute('aria-pressed', off);
      gb.textContent = off ? gb.dataset.show : gb.dataset.hide;
    };
    gb.addEventListener('click', () => { store.set('gp-gloss', root.classList.toggle('nogloss') ? '0' : '1'); paint(); });
    paint();
  }

  // tabs: keep the strip where it was, with the current tab in view
  const tabs = $('#tabs');
  if (tabs) {
    let saved = 0;
    try { saved = +sessionStorage.getItem('gp-tabs') || 0; } catch { /* no storage */ }
    tabs.scrollLeft = saved;
    const cur = $('[aria-current]', tabs);
    if (cur) {
      const a = cur.offsetLeft, b = a + cur.offsetWidth;
      if (a < tabs.scrollLeft + 8) tabs.scrollLeft = a - 8;
      else if (b > tabs.scrollLeft + tabs.clientWidth - 8) tabs.scrollLeft = b - tabs.clientWidth + 8;
    }
    const keep = () => { try { sessionStorage.setItem('gp-tabs', tabs.scrollLeft); } catch { /* no storage */ } };
    tabs.addEventListener('scroll', keep, {passive: true});
    addEventListener('pagehide', keep);
    // language links keep the place in the page
    $$('.languages a').forEach(a => a.addEventListener('click', () => { a.href = a.href.split('#')[0] + location.search + location.hash; }));
  }

  // contents
  const toc = $('#toc'), open = $('#toc-open');
  if (toc) {
    const links = $$('a', toc);
    const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
    const targets = [...byId.keys()].map(id => document.getElementById(id)).filter(Boolean);
    let current = null;
    const mark = () => {
      const bar = document.querySelector('.bar');
      const y = (bar ? bar.getBoundingClientRect().bottom : 44) + 24;
      let hit = targets[0];
      for (const t of targets) { if (t.getBoundingClientRect().top <= y) hit = t; else break; }
      if (hit && hit.id !== current) {
        current = hit.id;
        links.forEach(a => a.removeAttribute('aria-current'));
        const a = byId.get(current);
        a.setAttribute('aria-current', 'true');
        if (getComputedStyle(toc).position === 'sticky') {
          const r = a.getBoundingClientRect(), tr = toc.getBoundingClientRect();
          if (r.top < tr.top || r.bottom > tr.bottom) toc.scrollTop += r.top - tr.top - tr.height / 2;
        }
      }
    };
    let tick = false;
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; mark(); }); } }, {passive: true});
    mark();
    const close = () => { toc.classList.remove('open'); open.setAttribute('aria-expanded', 'false'); open.textContent = open.dataset.label; };
    if (open) {
      open.dataset.label = open.textContent;
      open.addEventListener('click', () => {
        const on = toc.classList.toggle('open');
        open.setAttribute('aria-expanded', on);
        open.textContent = on ? '×' : open.dataset.label;
        if (on) { const a = $('[aria-current]', toc); if (a) a.scrollIntoView({block: 'center'}); }
      });
      toc.addEventListener('click', e => { if (e.target.closest('a')) close(); });
      addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    }
  }

  // answers
  $$('.rev').forEach(b => b.addEventListener('click', () => {
    const box = document.getElementById(b.getAttribute('aria-controls'));
    const on = box.hidden;
    box.hidden = !on;
    b.setAttribute('aria-expanded', on);
    b.textContent = on ? b.dataset.hide : b.dataset.show;
    if (on) box.dispatchEvent(new Event('gp-shown'));
  }));
  const all = $('#rep-all');
  if (all) {
    const paint = () => {
      const on = root.classList.contains('rep');
      all.setAttribute('aria-pressed', on);
      all.textContent = on ? all.dataset.none : all.dataset.all;
    };
    all.addEventListener('click', () => {
      const on = root.classList.toggle('rep');
      setParam('rep', on);
      if (on) $$('.q-a').forEach(x => x.dispatchEvent(new Event('gp-shown')));
      paint();
    });
    paint();
  }

  // by-heart page: hide the French, tap a line to check it
  const st = $('#self-test');
  if (st) {
    const paint = () => {
      const on = root.classList.contains('selftest');
      st.setAttribute('aria-pressed', on);
      st.textContent = on ? st.dataset.on : st.dataset.off;
    };
    if (new URLSearchParams(location.search).get('test') === '1') root.classList.add('selftest');
    st.addEventListener('click', () => {
      const on = root.classList.toggle('selftest');
      setParam('test', on);
      $$('.pr.seen').forEach(p => p.classList.remove('seen'));
      paint();
    });
    document.addEventListener('click', e => {
      const p = e.target.closest('.copie .pr');
      if (p && root.classList.contains('selftest')) p.classList.toggle('seen');
    });
    paint();
  }


  // code traces: one step at a time, the line being run is marked, the variables are listed
  $$('figure.trace').forEach(f => {
    const steps = JSON.parse(f.dataset.steps);
    const lines = $$('.ln', f), vars = $('.tr-v', f), say = $('.say', f);
    const pv = $('.pv', f), nx = $('.nx', f), cnt = $('.cnt', f);
    let i = 0;
    const show = () => {
      const s = steps[i];
      lines.forEach((l, k) => l.classList.toggle('on', k === s.l));
      vars.replaceChildren(...s.v.map(([k, v]) => {
        const d = document.createElement('span');
        const a = document.createElement('b'); a.textContent = k;
        const b = document.createElement('code'); b.textContent = v;
        d.append(a, b); return d;
      }));
      vars.hidden = !s.v.length;
      say.innerHTML = s.say || '';
      pv.disabled = i === 0; nx.disabled = i === steps.length - 1;
      cnt.textContent = `${i + 1} / ${steps.length}`;
      const on = lines[s.l], pre = $('pre', f);
      if (on && pre.scrollHeight > pre.clientHeight) {
        const t = on.offsetTop - pre.clientHeight / 2;
        pre.scrollTop = Math.max(0, t);
      }
    };
    pv.addEventListener('click', () => { if (i > 0) { i--; show(); } });
    nx.addEventListener('click', () => { if (i < steps.length - 1) { i++; show(); } });
    show();
  });

  // by-heart page: show the sheets up to a mark target, kept in the address
  const tb2 = $$('.tiers button');
  if (tb2.length) {
    const apply = n => {
      tb2.forEach(b => b.setAttribute('aria-pressed', b.dataset.tier === String(n)));
      $$('.w[data-tier]').forEach(w => { w.hidden = +w.dataset.tier > n; });
      // hide headings left with nothing under them
      $$('main h3').forEach(h => {
        let x = h.nextElementSibling, any = false;
        while (x && !/^H[23]$/.test(x.tagName)) { if (x.matches('.w') && !x.hidden) any = true; x = x.nextElementSibling; }
        h.hidden = !any;
      });
      $$('main h2').forEach(h => {
        let x = h.nextElementSibling, any = false;
        while (x && x.tagName !== 'H2') { if (x.matches('.w') && !x.hidden) any = true; x = x.nextElementSibling; }
        h.hidden = !any;
      });
    };
    const q = +new URLSearchParams(location.search).get('tier');
    apply([10, 13, 16, 20].includes(q) ? q : 20);
    tb2.forEach(b => b.addEventListener('click', () => {
      const n = +b.dataset.tier;
      const u = new URL(location.href);
      if (n === 20) u.searchParams.delete('tier'); else u.searchParams.set('tier', n);
      history.replaceState(null, '', u);
      apply(n);
    }));
  }

  // open the <details> that holds the target of a link
  const reveal = () => {
    const t = location.hash && document.getElementById(location.hash.slice(1));
    const d = t && t.closest('details');
    if (d) d.open = true;
  };
  addEventListener('hashchange', reveal);
  reveal();
})();
