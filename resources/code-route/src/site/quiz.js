// Behaviour of a question card.
import { answer, state, save } from './store.js';
export const chosen = f => [...f.querySelectorAll('input:checked')].map(i => i.value).sort().join('');
export function reveal(f, t, pick = chosen(f)) {
  const ok = f.dataset.ok, good = pick === ok; f.classList.add('is-done', good ? 'is-good' : 'is-bad');
  for (const l of f.querySelectorAll('label')) { const k = l.dataset.k, yes = ok.includes(k), mine = pick.includes(k); l.classList.toggle('yes', yes); l.classList.toggle('off', mine && !yes); l.classList.toggle('miss', yes && !mine); const i = l.querySelector('input'); i.checked = mine; i.disabled = true; if (yes || mine) l.insertAdjacentHTML('beforeend', `<em>${yes ? t.right : t.wrong}</em>`); }
  f.querySelector('.q-res').textContent = (good ? t.good : pick ? t.bad : t.none).replace('{a}', [...ok].join(t.and)); f.querySelector('.q-why').hidden = false; const go = f.querySelector('.q-go'); go.hidden = true; return good;
}
/** After an answer: bring the verdict and the button below it onto the screen, no further than needed. */
function seen(f) { const w = f.querySelector('.q-why').getBoundingClientRect(), last = f.lastElementChild.getBoundingClientRect(), by = Math.min(last.bottom + 18 - innerHeight, w.top - innerHeight * (innerWidth < 960 ? 0.52 : 0.2)); if (by > 0) scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }
export function reset(f) { f.classList.remove('is-done', 'is-good', 'is-bad'); f.reset(); for (const l of f.querySelectorAll('label')) { l.classList.remove('yes', 'off', 'miss'); l.querySelector('em')?.remove(); l.querySelector('input').disabled = false; } f.querySelector('.q-why').hidden = true; f.querySelector('.q-go').hidden = false; }
// ---- French read aloud by the device ----
let voice; const pickVoice = () => { const v = globalThis.speechSynthesis?.getVoices?.().filter(v => /^fr[-_]?FR/i.test(v.lang)) ?? []; voice = v.find(x => /google|natural|premium|enhanced|audrey|thomas/i.test(x.name)) ?? v[0]; return voice; };
export const canSay = () => !!(voice ?? pickVoice());
export function say(texts, done) { speechSynthesis.cancel(); const list = [].concat(texts); list.forEach((x, i) => { const u = new SpeechSynthesisUtterance(x); u.lang = 'fr-FR'; u.voice = voice; u.rate = 0.95; if (i === list.length - 1 && done) u.onend = done; speechSynthesis.speak(u); }); }
export const hush = () => globalThis.speechSynthesis?.cancel();
export const script = f => [...f.querySelectorAll('fieldset')].flatMap(s => [s.querySelector('legend').textContent, ...[...s.querySelectorAll('label')].map(l => `${l.dataset.k}. ${l.querySelector('[lang=fr]').textContent}`)]);
export function wire(f, t, { onAnswer, learn = true } = {}) {
  const tr = f.querySelector('.q-tr'), show = on => { f.classList.toggle('has-tr', on); tr?.setAttribute('aria-pressed', on); }; show(!!state().opt.tr);
  tr?.addEventListener('click', () => { const on = !f.classList.contains('has-tr'); show(on); state().opt.tr = on; save(); });
  const sb = f.querySelector('.q-say'), voices = () => { sb.hidden = !canSay(); }; voices(); globalThis.speechSynthesis?.addEventListener?.('voiceschanged', () => { voice = null; voices(); }); sb.addEventListener('click', () => say(script(f)));
  f.addEventListener('submit', e => { e.preventDefault(); if (f.classList.contains('is-done')) return; const pick = chosen(f), parts = f.querySelectorAll('fieldset').length; if (!learn) return onAnswer?.(pick); if (!pick || (parts > 1 && f.querySelectorAll('input:checked').length < parts)) return f.querySelector('input:not(:checked)').focus(); const good = reveal(f, t, pick); show(true); answer(f.dataset.q, good); onAnswer?.(good); requestAnimationFrame(() => seen(f)); });
}
