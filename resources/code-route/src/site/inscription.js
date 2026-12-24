import './toc.js';
// Two or three questions, one answer. Without scripts every answer is on the page.
const f = document.querySelector('.fork'), out = [...f.querySelectorAll('[data-r]')], q = n => f.querySelector(`[data-q=${n}]`), val = n => q(n).hidden ? null : f.elements[n].value || null;
f.classList.add('is-on');
function lay() {
  const a = f.elements.q1.value; q('q3').hidden = a !== 'other'; const b = val('q3'); q('q2').hidden = b !== 'work' && b !== 'student'; const c = val('q2');
  const show = a === 'other' ? (b === 'work' ? (c ? c === 'no' ? ['no'] : [c, 'fee'] : []) : b === 'student' ? ['student', ...(c ? c === 'no' ? ['no'] : [c, 'fee'] : [])] : b ? [b] : []) : a ? [a] : [];
  for (const p of out) p.hidden = !show.includes(p.dataset.r);
}
f.addEventListener('change', lay); f.addEventListener('submit', e => e.preventDefault()); lay();
