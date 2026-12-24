import './toc.js';
// The sample question answers like the tablet: press, see which one is chosen, read why.
const box = document.querySelector('.tablet'), out = box.querySelector('.tb-a'), list = [...box.querySelectorAll('.tb-q button')];
for (const b of list) b.addEventListener('click', () => { for (const x of list) x.setAttribute('aria-pressed', x === b); out.querySelector('b').textContent = b.dataset.ok === 'true' ? out.dataset.good : out.dataset.bad; out.hidden = false; });
