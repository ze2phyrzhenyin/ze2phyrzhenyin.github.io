import './toc.js';
const root = document.querySelector('.lex'), q = root.querySelector('[name=q]'), cover = root.querySelector('.cover'), items = [...root.querySelectorAll('.lx li')], toast = document.querySelector('.toast'), none = root.querySelector('.lx-none');
const flat = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, "'").toLowerCase(); // "Cédez" on the sign, "céder" in the list: endings of verbs and plurals are left aside.
const stem = w => { const s = w.replace(/(erai|eront|erez|era|ait|ant|ons|ent|ez|er|es|ee|ees|ir|is|it|re|s|x|e|t)$/, ''); return s.length > 2 ? s : w; }, parts = s => s.split(/[^a-z\u4e00-\u9fff]+/).filter(w => w.length > 3).map(stem);
for (const li of items) { li._w = flat(li.dataset.w); li._s = new Set(parts(li._w)); }
q.addEventListener('input', () => { const s = flat(q.value.trim()), k = parts(s); root.classList.toggle('is-finding', !!s); let n = 0; for (const li of items) { li.hidden = !!s && !li._w.includes(s) && !(k.length && k.every(w => li._s.has(w))); n += !li.hidden; } for (const sec of root.querySelectorAll('.parts>section')) { const l = sec.querySelector('.lx'); sec.hidden = !!s && (!l || !l.querySelector('li:not([hidden])')); } none.hidden = n > 0; });
cover?.addEventListener('click', () => { const on = root.classList.toggle('is-cover'); cover.setAttribute('aria-pressed', on); cover.textContent = on ? cover.dataset.on : cover.dataset.off; for (const t of root.querySelectorAll('.is-seen')) t.classList.remove('is-seen'); for (const t of root.querySelectorAll('.tr')) on ? t.setAttribute('tabindex', '0') : t.removeAttribute('tabindex'); });
const voice = () => speechSynthesis.getVoices().filter(v => /^fr/i.test(v.lang)).sort((a, b) => /FR/.test(b.lang) - /FR/.test(a.lang) || b.localService - a.localService)[0]; let t;
root.addEventListener('click', e => {
  const tr = e.target.closest('.is-cover .tr'); if (tr) return void tr.classList.toggle('is-seen');
  const b = e.target.closest('.say'); if (!b) return; if (!('speechSynthesis' in window)) return tell(); speechSynthesis.cancel(); const v = voice(), u = new SpeechSynthesisUtterance(b.dataset.say); u.lang = 'fr-FR'; if (v) u.voice = v; else if (speechSynthesis.getVoices().length) return tell(); u.rate = 0.92; b.classList.add('is-on'); u.onend = u.onerror = () => b.classList.remove('is-on'); speechSynthesis.speak(u);
});
root.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('.is-cover .tr')) e.target.classList.toggle('is-seen'); });
function tell() { toast.hidden = false; clearTimeout(t); t = setTimeout(() => { toast.hidden = true; }, 3500); }
