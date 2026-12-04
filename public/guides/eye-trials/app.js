(() => {
  'use strict';
  const ET = window.ET;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const KEY = 'eye-trials-list-v1';
  const TABS = ['first', 'all', 'list', 'prep', 'cost', 'src'];
  document.documentElement.classList.add('js');

  // ---------- storage ----------
  let S = { items: [], who: '', note: '' };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* storage blocked */ }
  S.items = (S.items || []).filter(it => it && ET.trials[it.id]);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
  const has = id => S.items.some(it => it.id === id);

  // ---------- URL state ----------
  const url = new URL(location.href);
  const P = url.searchParams;
  function setParam(k, v) {
    const u = new URL(location.href);
    if (v) u.searchParams.set(k, v); else u.searchParams.delete(k);
    history.replaceState(null, '', u.pathname + u.search + u.hash);
  }

  // list sent by e-mail: ?list=a,b&from=name&sub=ID
  if (P.get('list')) {
    const ids = P.get('list').split(',').filter(id => ET.trials[id]);
    for (const id of ids) if (!has(id)) S.items.push({ id, state: 'todo', note: '' });
    save();
    const from = $('[data-from]');
    if (from && (P.get('from') || P.get('sub'))) {
      from.textContent = ET.fromLink.replace('{who}', P.get('from') || '').replace('{date}', P.get('sub') ? P.get('sub') : '');
      from.hidden = false;
    }
  }

  // ---------- tabs ----------
  let current = '';
  function show(tab, push) {
    if (!TABS.includes(tab)) tab = 'first';
    current = tab;
    $$('.pane').forEach(p => p.classList.toggle('on', p.dataset.pane === tab));
    $$('.tabs a').forEach(a => a.setAttribute('aria-selected', String(a.dataset.tab === tab)));
    setParam('tab', tab === 'first' ? '' : tab);
    if (tab === 'list') renderList();
    tray();
    if (push) {
      const tabs = $('.tabs');
      const y = tabs.getBoundingClientRect().top + scrollY - 2;
      if (scrollY > y) scrollTo({ top: y });
    }
    $('.tabs a[aria-selected=true]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-tab],[data-tab-link]');
    if (a) { e.preventDefault(); show(a.dataset.tab || a.dataset.tabLink, true); return; }
    const g = e.target.closest('[data-goto]');
    if (g) { e.preventDefault(); goto(g.dataset.goto); }
  });
  function goto(id) {
    show('all', false);
    const el = document.getElementById('t-' + id);
    if (!el || el.hidden) resetFilters();
    history.replaceState(null, '', location.pathname + location.search + '#t-' + id);
    const t = document.getElementById('t-' + id);
    if (t) { t.scrollIntoView({ block: 'start' }); t.querySelector('details')?.setAttribute('open', ''); }
  }

  // ---------- filters ----------
  const q = $('#q');
  const sels = $$('[data-f]');
  const cards = $$('[data-all] .trial');
  const miniBox = $('[data-mini]');
  const minis = miniBox ? $$('li', miniBox) : [];
  const miniN = $('[data-mini-n]');
  function applyFilters() {
    const term = (q.value || '').trim().toLowerCase();
    const f = Object.fromEntries(sels.map(s => [s.dataset.f, s.value]));
    const hit = c => {
      const d = c.dataset;
      return (!f.eye || d.eye === f.eye || d.eye === 'AB')
        && (!f.region || d.region === f.region)
        && (!f.cat || d.cat === f.cat)
        && (!f.city || d.cities.split('|').includes(f.city))
        && (!f.tier || d.tier === f.tier)
        && (!term || term.split(/\s+/).every(w => (c._s ||= (c.textContent + ' ' + (d.s || '')).toLowerCase()).includes(w)));
    };
    let n = 0, m = 0;
    for (const c of cards) { const ok = hit(c); c.hidden = !ok; if (ok) n++; }
    for (const c of minis) { const ok = hit(c); c.hidden = !ok; if (ok) m++; }
    $('[data-shown]').textContent = ET.count.replace('{n}', n);
    $('[data-none]').hidden = n > 0 || m > 0;
    const any = term || Object.values(f).some(Boolean);
    if (miniN) miniN.textContent = any ? ET.miniShown.replace('{n}', m) : '';
    if (miniBox && any && n === 0 && m > 0) miniBox.open = true;
    $('[data-reset]').hidden = !any;
    setParam('q', term);
    for (const [k, v] of Object.entries(f)) setParam(k, v);
  }
  function resetFilters() { q.value = ''; sels.forEach(s => { s.value = ''; }); applyFilters(); }
  q.value = P.get('q') || '';
  sels.forEach(s => { const v = P.get(s.dataset.f); if (v && [...s.options].some(o => o.value === v)) s.value = v; });
  q.addEventListener('input', applyFilters);
  sels.forEach(s => s.addEventListener('change', applyFilters));
  $('[data-reset]').addEventListener('click', resetFilters);
  applyFilters();

  // ---------- pick ----------
  function syncPicks() {
    $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', String(has(b.dataset.pick))));
    const n = S.items.length;
    $$('[data-count]').forEach(x => { x.textContent = n ? String(n) : ''; });
    tray();
  }
  function tray() {
    const t = $('[data-tray]');
    const n = S.items.length;
    const on = n > 0 && current !== 'list';
    t.hidden = !on;
    document.body.classList.toggle('has-tray', on);
    $('[data-traytext]').textContent = ET.picked.replace('{n}', n);
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-pick]');
    if (!b) return;
    const id = b.dataset.pick;
    if (has(id)) S.items = S.items.filter(it => it.id !== id);
    else S.items.push({ id, state: 'todo', note: '' });
    save();
    syncPicks();
  });

  // ---------- list ----------
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function telHref(p) {
    const s = String(p).trim();
    if (/^\+/.test(s)) return 'tel:' + s.replace(/[^\d+]/g, '');
    const m = s.match(/^(0\d{2,3})-(\d{7,8})(?:-(\d{1,5}))?$/);
    if (m) return 'tel:+86' + m[1].slice(1) + m[2] + (m[3] ? ',' + m[3] : '');
    const d = s.replace(/\D/g, '');
    return 'tel:' + (/^1\d{10}$/.test(d) ? '+86' + d : d);
  }
  function renderList() {
    const box = $('[data-picked]');
    const n = S.items.length;
    $('[data-empty]').hidden = n > 0;
    $('[data-listwrap]').hidden = n === 0;
    $('#who').value = S.who || '';
    $('#note').value = S.note || '';
    box.innerHTML = S.items.map(it => {
      const t = ET.trials[it.id];
      const contacts = t.contacts.filter(c => c.phone || c.email).map(c => `<li class="ct"><div class="who"><b>${esc(c.name)}</b>${c.role ? `<span class="role">${esc(c.role)}</span>` : ''}${c.org ? `<span class="org">${esc(c.org)}</span>` : ''}</div><div class="vals">${String(c.phone).split(' / ').filter(Boolean).map(p => `<span class="cv"><a class="ph" href="${telHref(p)}"><span>${esc(p)}</span></a><button type="button" class="cp" data-copy="${esc(p)}" aria-label="${esc(ET.copy)}"></button></span>`).join('')}${String(c.email).split(' / ').filter(Boolean).map(m => `<span class="cv"><a class="em" href="mailto:${esc(m)}"><span>${esc(m)}</span></a><button type="button" class="cp" data-copy="${esc(m)}" aria-label="${esc(ET.copy)}"></button></span>`).join('')}</div></li>`).join('');
      const opts = Object.entries(ET.states).map(([k, v]) => `<option value="${k}"${it.state === k ? ' selected' : ''}>${esc(v)}</option>`).join('');
      return `<li data-item="${it.id}"><div class="ph-h"><h3>${esc(t.title)}</h3><button type="button" class="link rm" data-rm="${it.id}">${esc(ET.remove)}</button></div>
<p class="meta">${esc([t.hosp, t.nct].filter(Boolean).join(' · '))} · <a href="#t-${it.id}" data-goto="${it.id}">${esc(ET.registry === '登记页' ? '详情' : 'Details')}</a></p>
${t.him ? `<p class="ask"><b>对患者：</b>${esc(t.him)}</p>` : ''}
${t.ask.length ? `<p class="ask">${esc(ET.hAsk)}：${esc(t.ask.join(' '))}</p>` : ''}
${contacts ? `<ul class="contacts" style="list-style:none;padding:0;margin:.3rem 0">${contacts}</ul>` : ''}
<div class="track"><div><label for="st-${it.id}">${esc(ET.stateLabel)}</label><select id="st-${it.id}" data-state="${it.id}">${opts}</select></div><div><label for="nt-${it.id}">${esc(ET.itemNote)}</label><input id="nt-${it.id}" data-inote="${it.id}" maxlength="500" value="${esc(it.note || '')}"></div></div></li>`;
    }).join('');
    mailHref();
  }
  document.addEventListener('change', e => {
    const s = e.target.closest('[data-state]');
    if (s) { const it = S.items.find(x => x.id === s.dataset.state); if (it) { it.state = s.value; save(); mailHref(); } }
  });
  document.addEventListener('input', e => {
    const i = e.target.closest('[data-inote]');
    if (i) { const it = S.items.find(x => x.id === i.dataset.inote); if (it) { it.note = i.value; save(); mailHref(); } }
    if (e.target.id === 'who') { S.who = e.target.value; save(); mailHref(); }
    if (e.target.id === 'note') { S.note = e.target.value; save(); mailHref(); }
  });
  document.addEventListener('click', e => {
    const r = e.target.closest('[data-rm]');
    if (!r) return;
    S.items = S.items.filter(x => x.id !== r.dataset.rm);
    save(); syncPicks(); renderList();
  });

  // ---------- text export ----------
  function today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function pageLink() { return location.origin + ET.base + ET.lang + '/?list=' + S.items.map(i => i.id).join(',') + (S.who ? '&from=' + encodeURIComponent(S.who) : '') + '#list'; }
  function listText(full) {
    const L = [ET.fileTitle, `${ET.fileDate}：${today()}`];
    if (S.who) L.push(`${ET.fileWho}：${S.who}`);
    if (S.note) L.push(`${ET.fileNote}：${S.note}`);
    L.push('');
    S.items.forEach((it, i) => {
      const t = ET.trials[it.id];
      L.push(`${i + 1}. ${t.title}${t.nct ? '（' + t.nct + '）' : ''}`);
      if (t.hosp) L.push('   ' + t.hosp);
      if (it.state && it.state !== 'todo') L.push(`   ${ET.stateLabel}：${ET.states[it.state]}`);
      if (it.note) L.push(`   ${ET.itemNote}：${it.note}`);
      if (full) {
        if (t.ask.length) L.push(`   ${ET.hAsk}：${t.ask.join(' ')}`);
        for (const c of t.contacts) {
          const v = [c.phone, c.email].filter(Boolean).join(' · ');
          if (v || c.name) L.push(`   ${[c.name, c.role, c.org].filter(Boolean).join(' · ')}${v ? '：' + v : ''}`);
        }
      }
      L.push('');
    });
    L.push(`${ET.fileLink}：${pageLink()}`);
    return L.join('\n');
  }
  function mailHref() {
    const a = $('[data-act=mail]');
    if (!a) return;
    let body = listText(false);
    if (body.length > 1600) body = body.slice(0, 1600) + '\n…\n' + pageLink();
    const subj = ET.fileTitle + (S.who ? ' · ' + S.who : '') + ' · ' + today();
    a.href = `mailto:${ET.owner}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
  }
  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
      let ok = false; try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
      ta.remove(); return ok;
    }
  }
  function msg(text, cls) { const m = $('[data-msg]'); m.textContent = text; m.className = 'msg ' + (cls || ''); }

  document.addEventListener('click', async e => {
    const c = e.target.closest('[data-copy],[data-copy-from]');
    if (c) {
      const text = c.dataset.copy ?? document.getElementById(c.dataset.copyFrom).textContent;
      if (await copyText(text)) {
        c.classList.add('done');
        const old = c.dataset.copyFrom ? c.textContent : null;
        if (old) c.textContent = ET.copied;
        setTimeout(() => { c.classList.remove('done'); if (old) c.textContent = old; }, 1500);
      }
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'copy') { if (await copyText(listText(true))) msg(ET.copied, 'ok'); }
    if (act === 'download') {
      const blob = new Blob(['﻿' + listText(true).replace(/\n/g, '\r\n')], { type: 'text/plain;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${ET.fileTitle}-${today()}.txt`;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    if (act === 'clear') { S.items = []; save(); syncPicks(); renderList(); msg(''); }
    if (act === 'send') {
      b.disabled = true; msg(ET.sending);
      try {
        const r = await fetch(ET.base + 'api/send', {
          method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Guide-Host': location.host },
          body: JSON.stringify({ who: S.who, note: S.note, lang: ET.lang, items: S.items, website: $('.hp').value }),
        });
        const j = await r.json().catch(() => ({}));
        if (r.ok && j.ok) msg(ET.sent.replace('{id}', j.id), 'ok'); else msg(ET.sendFail, 'bad');
      } catch (err) { msg(ET.sendFail, 'bad'); }
      b.disabled = false;
    }
  });

  // ---------- theme ----------
  $('[data-theme-toggle]')?.addEventListener('click', () => window.GuideTheme?.toggle());

  // ---------- start ----------
  syncPicks();
  const h = location.hash.slice(1);
  if (h.startsWith('t-') && document.getElementById(h)) { goto(h.slice(2)); }
  else show(TABS.includes(h) ? h : (P.get('tab') || 'first'), false);
})();
