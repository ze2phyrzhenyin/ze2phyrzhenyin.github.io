'use strict';
const base = '/guides/claude-3d/', root = document.documentElement, lang = root.lang;
const byId = id => document.getElementById(id);
const all = (selector, where = document) => Array.from(where.querySelectorAll(selector));
// The text for this page and language is written into the page by resources/claude-3d/build.mjs.
const copy = JSON.parse(byId('guide-copy').textContent);
const fill = (template, values) => template.replace(/\{(\w+)\}/g, (match, key) => values[key]);
const plurals = new Intl.PluralRules(lang);
const counted = (forms, n, shown = n) => fill(forms[plurals.select(n)] || forms.other, {n: shown});
// Accents and case are ignored, so "eclairage" finds "éclairage".
const norm = value => value.normalize('NFKC').normalize('NFD').replace(/\p{M}/gu, '').trim().toLowerCase();
const params = new URLSearchParams(location.search);
function setParams(values) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(values)) value ? url.searchParams.set(key, value) : url.searchParams.delete(key);
  if (url.href !== location.href) history.replaceState(history.state, '', url);
}
const press = (buttons, chosen) => buttons.forEach(button => button.setAttribute('aria-pressed', String(button === chosen)));
const plainClick = event => !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button);

function setupMast() {
  const mast = byId('mast'), menu = byId('menu'), theme = byId('theme'), open = menu.textContent;
  const top = document.querySelector('.hero, .cover');
  if (root.dataset.page === 'styles') mast.classList.add('solid');       // the bar would lie on the small pictures
  else new IntersectionObserver(([entry]) => mast.classList.toggle('solid', !entry.isIntersecting), {rootMargin: '-64px 0px 0px'}).observe(top);
  function show(on) {
    root.classList.toggle('menu-open', on);
    menu.setAttribute('aria-expanded', String(on));
    menu.textContent = on ? menu.dataset.close : open;
  }
  menu.addEventListener('click', () => show(!root.classList.contains('menu-open')));
  addEventListener('keydown', event => { if (event.key === 'Escape' && root.classList.contains('menu-open')) { show(false); menu.focus(); } });
  matchMedia('(min-width: 1181px)').addEventListener('change', () => show(false));
  const label = () => theme.setAttribute('aria-label', root.dataset.theme === 'dark' ? copy.theme.toLight : copy.theme.toDark);
  theme.addEventListener('click', () => window.GuideTheme.toggle());
  document.addEventListener('guide-theme-change', label);
  label();
  // The other languages open the same page with the same filters and section.
  for (const link of all('.languages a')) link.addEventListener('click', () => {
    const target = new URL(link.href);
    target.search = location.search;
    target.hash = location.hash;
    link.href = target.href;
  });
}
// The marker in the index stands at the section that is being read.
function setupIndex() {
  const links = all('.section-index a');
  if (!links.length) return;
  const places = links.map(link => byId(link.hash.slice(1)));
  let waiting = false;
  function update() {
    waiting = false;
    const line = innerHeight * .3, end = scrollY + innerHeight >= root.scrollHeight - 4;
    let now = 0;
    places.forEach((place, i) => { if (!place.hidden && place.getBoundingClientRect().top <= line) now = i; });
    if (end) now = Math.max(now, 0);
    links.forEach((link, i) => i === now ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current'));
  }
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } };
  addEventListener('scroll', ask, {passive: true});
  addEventListener('resize', ask);
  update();
}
function setupWipes() {
  for (const figure of all('[data-wipe]')) {
    const frame = figure.querySelector('.frame'), range = figure.querySelector('input'), left = figure.querySelector('.tag.left');
    const pictures = all('.over img', figure), buttons = all('[data-left]', figure);
    const set = value => {
      const x = Math.min(100, Math.max(0, value));
      figure.style.setProperty('--x', x + '%');
      range.value = x;
    };
    const follow = event => {
      const box = frame.getBoundingClientRect();
      set((event.clientX - box.left) / box.width * 100);
    };
    let held = false;
    frame.addEventListener('pointerdown', event => {
      if (event.button) return;
      held = true;
      frame.setPointerCapture(event.pointerId);
      if (event.pointerType === 'mouse') follow(event);       // a finger may only be starting to scroll
    });
    frame.addEventListener('pointermove', event => { if (held) follow(event); });
    frame.addEventListener('pointerup', event => { if (held) follow(event); held = false; });
    frame.addEventListener('pointercancel', () => { held = false; });
    range.addEventListener('input', () => set(range.valueAsNumber));
    for (const button of buttons) button.addEventListener('click', () => {
      const chosen = Number(button.dataset.left);
      pictures.forEach((picture, i) => { picture.hidden = i !== chosen; });
      left.textContent = button.textContent;
      press(buttons, button);
      if (range.valueAsNumber < 12) set(50);
    });
  }
}
function setupCopyButtons() {
  document.addEventListener('click', async event => {
    const button = event.target.closest('[data-copy]');
    if (!button) return;
    const label = button.dataset.label ||= button.textContent, text = button.parentElement.querySelector('pre');
    try {
      await navigator.clipboard.writeText(text.textContent);
      button.textContent = copy.copied;
    } catch {
      const range = document.createRange(); range.selectNodeContents(text);
      const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
      button.textContent = copy.copyFailed;
    }
    setTimeout(() => { button.textContent = label; }, 2400);
  });
}

function setupClips() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const seen = new IntersectionObserver(entries => { for (const {target, isIntersecting} of entries) isIntersecting ? target.play().catch(() => {}) : target.pause(); }, {threshold: .6});
  for (const clip of all('[data-clip]')) seen.observe(clip);
}

function setupCover() {
  // Once the page is ready its first picture fades to the start of a clip, the last orange rolls in, and the clip ends on that same picture.
  const roll = byId('roll'), saving = navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType));
  if (!saving && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const start = () => {
      roll.addEventListener('canplaythrough', () => { roll.classList.add('on'); setTimeout(() => roll.play().catch(() => roll.classList.remove('on')), 900); }, {once: true});
      roll.addEventListener('ended', () => roll.classList.remove('on'));
      roll.preload = 'auto';
      roll.src = roll.dataset.src;
    };
    document.readyState === 'complete' ? start() : addEventListener('load', start);
  }
  const dialog = byId('film'), film = byId('study'), views = all('[data-view]');
  function load(name) {
    const time = film.currentTime, playing = !film.paused;
    film.preload = 'auto';                                             // otherwise a paused film would stay at its poster
    film.poster = `${base}media/${name}.webp`;
    film.src = `${base}media/${name}.mp4`;
    if (time) film.addEventListener('loadedmetadata', () => { film.currentTime = time; }, {once: true});
    if (playing || !time) film.play().catch(() => {});
  }
  byId('play').addEventListener('click', () => {
    dialog.showModal();
    film.src ? film.play().catch(() => {}) : load('film');
  });
  for (const button of views) button.addEventListener('click', () => {
    load(button.dataset.view === 'grey' ? 'film-grey' : 'film');
    press(views, button);
  });
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => film.pause());
}
// One frame, four passes: the next pass is wiped over the last one while the reader scrolls.
function setupStage() {
  const stage = byId('stage'), pictures = all('.stage-view > img', stage), words = all('.stage-words li', stage), head = stage.querySelector('.stage-line i');
  for (const picture of pictures) picture.loading = 'lazy';
  let waiting = false;
  function update() {
    waiting = false;
    const box = stage.getBoundingClientRect(), way = box.height - innerHeight;
    if (box.bottom < 0 || box.top > innerHeight) return;
    const at = Math.min(1, Math.max(0, -box.top / way)), last = pictures.length - 1;
    // Each pass rests for half of its part of the way, then the next one is wiped over it.
    const part = Math.min(last, Math.floor(at * pictures.length)), inside = at * pictures.length - part;
    const edge = part === last ? 0 : Math.min(1, Math.max(0, (inside - .42) / .58));
    pictures.forEach((picture, i) => { picture.style.clipPath = i <= part ? 'none' : i === part + 1 ? `inset(0 ${100 - edge * 100}% 0 0)` : 'inset(0 100% 0 0)'; });
    const now = edge > .3 ? part + 1 : part;
    words.forEach((word, i) => word.classList.toggle('now', i === now));
    head.style.left = at * 100 + '%';
  }
  const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } };
  addEventListener('scroll', ask, {passive: true});
  addEventListener('resize', ask);
  update();
}

function setupStyles() {
  const articles = all('#gallery article'), dialog = byId('style'), search = byId('search'), found = byId('found');
  const groups = all('[data-group]', document.querySelector('.filters')), ways = all('button[data-route]');
  const choice = (buttons, key, name) => buttons.find(button => button.dataset[key] === params.get(name)) || buttons[0];
  let group = choice(groups, 'group', 'group'), way = choice(ways, 'route', 'route'), open = null;
  search.value = params.get('q') || '';
  const texts = new Map(articles.map(article => [article, norm(article.textContent)]));
  const shown = () => articles.filter(article => !article.hidden);
  function filter() {
    const query = norm(search.value), g = group.dataset.group, r = way.dataset.route;
    for (const article of articles) article.hidden = g !== 'all' && article.dataset.group !== g || r !== 'all' && article.dataset.route !== r || !texts.get(article).includes(query);
    const n = shown().length;
    found.textContent = counted(copy.found, n);
    byId('none').hidden = n > 0;
    press(groups, group); press(ways, way);
    setParams({group: g === 'all' ? '' : g, route: r === 'all' ? '' : r, q: search.value.trim()});
  }
  const toTop = () => { const top = byId('gallery').getBoundingClientRect().top; if (top < 0) scrollBy({top: top - 140, behavior: 'instant'}); };
  for (const button of groups) button.addEventListener('click', () => { group = button; filter(); toTop(); button.scrollIntoView({inline: 'center', block: 'nearest', behavior: 'smooth'}); });
  for (const button of ways) button.addEventListener('click', () => { way = button; filter(); toTop(); });
  search.addEventListener('input', () => { filter(); toTop(); });
  byId('reset').addEventListener('click', () => { group = groups[0]; way = ways[0]; search.value = ''; filter(); search.focus(); });

  const image = dialog.querySelector('img'), body = dialog.querySelector('.style-body'), pane = dialog.querySelector('.style-text');
  function show(article) {
    open = article;
    const name = article.querySelector('h2').textContent;
    image.src = article.querySelector('img').src;                      // the small one is there at once
    const large = new Image();
    large.src = `${base}media/styles/${article.id}.webp`;
    large.decode().then(() => { if (open === article) image.src = large.src; }).catch(() => {});
    image.alt = name;
    dialog.querySelector('h2').textContent = name;
    dialog.setAttribute('aria-label', name);
    const [facts, prompt] = article.querySelector('.detail').cloneNode(true).children;
    body.replaceChildren(facts);
    dialog.querySelector('.style-prompt').replaceChildren(prompt);
    if (!dialog.open) dialog.showModal();
    pane.scrollTop = dialog.scrollTop = 0;                              // the focus on the first button scrolls past the picture on a phone
  }
  // The address names the open style, so it can be shared and the back button closes it.
  function go(article, first) {
    const url = new URL(location.href);
    url.hash = article.id;
    first ? history.pushState({style: true}, '', url) : history.replaceState(history.state, '', url);
    show(article);
  }
  function step(by) {
    const list = shown().length ? shown() : articles, at = list.indexOf(open);
    go(list[(at + by + list.length) % list.length]);
  }
  for (const article of articles) article.querySelector('.open').addEventListener('click', event => {
    if (!plainClick(event)) return;
    event.preventDefault();
    go(article, true);
  });
  for (const button of all('[data-step]', dialog)) button.addEventListener('click', () => step(Number(button.dataset.step)));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  });
  dialog.addEventListener('close', () => {
    const article = open;
    open = null;
    if (!location.hash) return;
    if (history.state && history.state.style) history.back();
    else { const url = new URL(location.href); url.hash = ''; history.replaceState(null, '', url.pathname + url.search); }
    article.scrollIntoView({block: 'nearest', behavior: 'instant'});
    article.querySelector('.open').focus({preventScroll: true});
  });
  function fromAddress() {
    const article = location.hash && articles.find(item => item.id === location.hash.slice(1));
    if (article) { if (article !== open) show(article); }
    else if (dialog.open) dialog.close();
  }
  addEventListener('popstate', fromAddress);
  filter();
  fromAddress();
}

function setupTools() {
  const rows = all('[data-row]'), search = byId('search'), sections = all('.reading > section');
  search.value = params.get('q') || '';
  const texts = new Map(rows.map(row => [row, norm(row.textContent)]));
  function filter() {
    const query = norm(search.value);
    for (const row of rows) row.hidden = !texts.get(row).includes(query);
    for (const section of sections) section.hidden = !section.querySelector('[data-row]:not([hidden])');
    for (const link of all('.section-index a')) link.hidden = byId(link.hash.slice(1)).hidden;
    const n = rows.filter(row => !row.hidden).length;
    byId('found').textContent = counted(copy.found, n);
    byId('none').hidden = n > 0;
    setParams({q: search.value.trim()});
  }
  search.addEventListener('input', filter);
  byId('reset').addEventListener('click', () => { search.value = ''; filter(); search.focus(); });
  filter();
}
function setupCases() {
  const rows = all('#works [data-row]'), ways = all('button[data-route]');
  let way = ways.find(button => button.dataset.route === params.get('route')) || ways[0];
  function filter() {
    const r = way.dataset.route;
    for (const row of rows) row.hidden = r !== 'all' && row.dataset.route !== r;
    byId('found').textContent = counted(copy.found, rows.filter(row => !row.hidden).length);
    press(ways, way);
    setParams({route: r === 'all' ? '' : r});
  }
  for (const button of ways) button.addEventListener('click', () => { way = button; filter(); });
  filter();
}
function setupEstimates() {
  // Sections that stood on this page in the second edition.
  const gone = {settings: 'settings', passes: 'passes', noise: 'noise', traps: 'traps', checks: 'checks'}[location.hash.slice(1)];
  if (gone && !byId(gone)) return location.replace(`../3d/#${gone}`);
  const format = (n, precision = 2) => n.toLocaleString(lang, {maximumFractionDigits: precision});
  // The wording follows the number as displayed: "1 minute", "1.5 minutes", « 1,5 minute ».
  const amount = (forms, n, precision = 2) => {
    const shown = Number(n.toFixed(precision));
    return counted(forms, shown, format(shown, precision));
  };
  const calculators = {
    render: ([sec, fps, per]) => {
      const frames = Math.ceil(sec * fps), time = frames * per;
      return Number.isFinite(time) && amount(copy.frames, frames, 0) + copy.renderJoin + amount(copy.minutes, time / 60);
    },
    generate: ([length, rate, takes]) => {
      const made = length * takes, cost = made * rate;
      return Number.isFinite(cost) && fill(copy.generated, {n: format(made), cost: format(cost)});
    },
    quota: ([pct, tested, shots]) => {
      const estimate = pct * shots / tested;
      return Number.isFinite(estimate) && fill(copy.quota, {n: format(estimate)});
    },
    api: ([input, output, inprice, outprice]) => {
      const cost = (input * inprice + output * outprice) / 1e6;
      return Number.isFinite(cost) && fill(copy.cost, {n: format(cost, 6)});
    }
  };
  // Changed values go into the address, so they follow the reader to another language or a reload.
  for (const [key, calculate] of Object.entries(calculators)) {
    const inputs = all('input', byId('calc-' + key)), result = byId(key + '-result');
    for (const input of inputs) if (params.has(input.id)) input.value = params.get(input.id);
    function update() {
      const invalid = inputs.find(input => !input.validity.valid);
      const answer = !invalid && calculate(inputs.map(input => input.valueAsNumber));
      result.dataset.invalid = String(!answer);
      result.textContent = answer || (invalid ? fill(copy.invalid, {label: invalid.parentElement.firstChild.textContent}) : copy.range);
      setParams(Object.fromEntries(inputs.map(input => [input.id, input.value === input.defaultValue ? '' : input.value])));
    }
    for (const input of inputs) input.addEventListener('input', update);
    update();
  }
}
function setupPrompt() {
  const preview = byId('prompt-text'), original = preview.textContent, fields = all('[data-brief]'), status = byId('copy-status');
  function update() {
    const parts = fields.filter(field => field.value.trim()).map(field => field.dataset.brief + copy.briefJoin + field.value.trim());
    preview.textContent = parts.length ? parts.join('\n') + '\n\n' + original : original;
    status.textContent = '';
  }
  for (const field of fields) field.addEventListener('input', update);
  byId('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(preview.textContent);
      status.textContent = copy.copied;
    } catch {
      byId('prompt-details').open = true;
      const range = document.createRange(); range.selectNodeContents(preview);
      const selection = getSelection(); selection.removeAllRanges(); selection.addRange(range);
      status.textContent = copy.selectedAll;
    }
  });
  byId('download').addEventListener('click', () => {
    const url = URL.createObjectURL(new Blob([preview.textContent], {type: 'text/plain;charset=utf-8'})), save = document.createElement('a');
    save.href = url; save.download = copy.fileName;
    document.body.append(save); save.click(); save.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  });
  update();
}

setupMast();
setupWipes();
setupClips();
setupCopyButtons();
({home() { setupCover(); setupStage(); }, styles: setupStyles, tools: setupTools, cases: setupCases, estimate: setupEstimates, handbook: setupPrompt}[document.documentElement.dataset.page] || (() => {}))();
setupIndex();
root.classList.add('ready');
