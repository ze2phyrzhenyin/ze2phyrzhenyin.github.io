// /guides/rex-pitch/ : theme button; on the collection, cover previews and old pitch links; on a deck page, the slide language,
// full screen for the player, the video window, and language links that keep the place. All text comes from the page.
(() => {
  'use strict';
  const root = document.documentElement;
  root.classList.add('js');
  const page = root.dataset.page;

  // Theme. The choice is stored by /guides/theme.js and shared with the other guides.
  const themeButton = document.getElementById('theme-toggle');
  function showTheme() {
    const dark = root.dataset.theme === 'dark';
    themeButton.textContent = dark ? themeButton.dataset.light : themeButton.dataset.dark;
    themeButton.setAttribute('aria-label', dark ? themeButton.dataset.toLight : themeButton.dataset.toDark);
  }
  if (themeButton && window.GuideTheme) {
    themeButton.addEventListener('click', () => window.GuideTheme.toggle());
    document.addEventListener('guide-theme-change', showTheme);
    showTheme();
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)');

  if (page === 'collection') {
    // Until 2026-11-29 this address was the REX pitch itself: its anchors now live on the pitch page.
    if (/^#(stage|deck|downloads|script|full|aid|sources|versions|s-\d+)$/.test(location.hash)) {
      location.replace('pitch/' + location.hash);
      return;
    }
    // A pointer resting on a cover plays the deck's first slide once; leaving shows the picture again.
    const hover = matchMedia('(hover: hover) and (pointer: fine)');
    for (const card of document.querySelectorAll('.talk')) {
      const video = card.querySelector('video');
      if (!video) continue;
      const start = () => {
        if (!hover.matches || still.matches) return;
        if (!video.getAttribute('src')) video.src = video.dataset.src;
        try { video.currentTime = 0; } catch { /* Not loaded yet: it starts at 0 anyway. */ }
        const played = video.play();
        if (played && played.catch) played.catch(() => {});
        card.classList.add('playing');
      };
      const stop = () => {
        card.classList.remove('playing');
        video.pause();
      };
      card.addEventListener('pointerenter', start);
      card.addEventListener('pointerleave', stop);
      card.addEventListener('focus', start);
      card.addEventListener('blur', stop);
    }
    return;
  }
  if (page !== 'deck') return;

  const frame = document.getElementById('player');
  const stateNode = document.getElementById('deck-state');
  const state = stateNode ? JSON.parse(stateNode.textContent) : null;

  // Cover over the player's empty first frame: a click on it starts the deck; any use of the player removes it.
  const poster = document.querySelector('.poster');
  const hidePoster = () => { if (poster) poster.hidden = true; };
  function watchPlayer() {
    let inner;
    try { inner = frame.contentDocument; } catch { return; }
    if (!inner) return;
    inner.addEventListener('pointerdown', hidePoster);
    inner.addEventListener('keydown', hidePoster);
  }
  if (poster) {
    poster.addEventListener('click', () => {
      hidePoster();
      try { frame.contentWindow.__deck.play(); } catch { /* Space or a click on the player starts it. */ }
      focusPlayer();
    });
    frame.addEventListener('load', watchPlayer);
    watchPlayer();
  }

  // Slide language: the player, the newest files named in the text, the video button and the highlighted row follow it.
  // It is kept in the address (?deck=es) so that a shared link opens the same language.
  let current = state ? state.initial : null;
  function setLanguage(lang, push) {
    if (!state || !state.languages.includes(lang)) return;
    const changed = lang !== current;
    current = lang;
    const src = state.player.replace('{lang}', lang);
    if (frame.getAttribute('src') !== src) {
      frame.setAttribute('src', src);
      // The player starts again from its empty first frame: show that language's cover on it.
      if (poster) {
        poster.querySelector('img').src = state.covers[lang];
        poster.hidden = false;
      }
    }
    const newtab = document.querySelector('.newtab');
    if (newtab) newtab.href = src;
    for (const link of document.querySelectorAll('a[data-kind]')) {
      const file = state.files[lang][link.dataset.kind];
      if (!file) continue;
      link.href = file.href;
      link.setAttribute('download', file.name);
      link.textContent = file.name;
    }
    const video = document.querySelector('[data-current-video]');
    if (video && state.files[lang].video) {
      video.href = state.files[lang].video.href;
      video.dataset.title = state.videoTitle[lang];
    }
    for (const button of document.querySelectorAll('.deck-languages button')) button.setAttribute('aria-pressed', String(button.dataset.deckLanguage === lang));
    for (const row of document.querySelectorAll('.row[data-deck-language]')) {
      if (row.dataset.deckLanguage === lang) row.setAttribute('aria-current', 'true');
      else row.removeAttribute('aria-current');
    }
    if (push && changed) {
      const url = new URL(location.href);
      if (lang === state.initial) url.searchParams.delete(state.param);
      else url.searchParams.set(state.param, lang);
      history.replaceState(history.state, '', url);
    }
  }
  if (state && state.languages.length > 1) {
    const asked = new URL(location.href).searchParams.get(state.param);
    if (asked && asked !== current) setLanguage(asked, false);
    for (const button of document.querySelectorAll('.deck-languages button')) button.addEventListener('click', () => setLanguage(button.dataset.deckLanguage, true));
  }

  // Full screen. The frame itself goes full screen, then takes the keyboard so that Space, arrows and a clicker reach the player.
  const button = document.getElementById('fullscreen');
  const request = frame && (frame.requestFullscreen || frame.webkitRequestFullscreen);
  const enabled = document.fullscreenEnabled || document.webkitFullscreenEnabled;
  const fullElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
  function focusPlayer() {
    frame.focus();
    try { frame.contentWindow.focus(); } catch { /* The player still gets clicks. */ }
  }
  if (button && request && enabled) {
    button.hidden = false;
    // Without a user gesture or with full screen refused, the new-tab link next to the button stays the way out.
    button.addEventListener('click', () => {
      hidePoster();
      try {
        const result = request.call(frame);
        if (result && result.catch) result.catch(() => focusPlayer());
      } catch { focusPlayer(); }
    });
    let wasFull = false;
    const changed = () => {
      if (fullElement() === frame) { wasFull = true; focusPlayer(); }
      else if (wasFull) { wasFull = false; button.focus(); }
    };
    document.addEventListener('fullscreenchange', changed);
    document.addEventListener('webkitfullscreenchange', changed);
    // Keys that still reach this page while the player fills the screen are passed on to it.
    const keys = new Set([' ', 'Enter', 'ArrowRight', 'ArrowLeft', 'PageDown', 'PageUp']);
    document.addEventListener('keydown', event => {
      if (fullElement() !== frame || !keys.has(event.key)) return;
      let inner;
      try { inner = frame.contentDocument; } catch { return; }
      if (!inner) return;
      event.preventDefault();
      inner.dispatchEvent(new KeyboardEvent('keydown', {key: event.key, code: event.code, bubbles: true, cancelable: true}));
      focusPlayer();
    });
  }

  // Video window. Without <dialog>, the links open the MP4 in a new tab as written.
  const dialog = document.getElementById('video-dialog');
  if (dialog && typeof dialog.showModal === 'function') {
    const player = dialog.querySelector('video');
    const title = document.getElementById('video-title');
    let opener = null;
    const close = () => dialog.close();
    dialog.addEventListener('close', () => {
      player.pause();
      player.removeAttribute('src');
      player.load();
      if (opener) opener.focus();
    });
    dialog.querySelector('.dialog-close').addEventListener('click', close);
    // A click on the dimmed backdrop closes the window; clicks on the video do not.
    dialog.addEventListener('click', event => { if (event.target === dialog) close(); });
    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-video]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      title.textContent = link.dataset.title || '';
      player.src = link.getAttribute('href');
      dialog.showModal();
      const played = player.play();
      if (played && played.catch) played.catch(() => {});
    });
  }

  // Language links carry the section or slide being read, and the slide language.
  const bar = document.querySelector('.topbar');
  function place() {
    if (scrollY < 8) return '';
    const line = bar.getBoundingClientRect().bottom + 20;
    let found = '';
    for (const anchor of document.querySelectorAll('[data-anchor]')) if (anchor.getBoundingClientRect().top <= line) found = anchor.id;
    return found;
  }
  for (const link of document.querySelectorAll('.languages a')) {
    const carry = () => {
      const url = new URL(link.getAttribute('href'), location.href);
      const id = place();
      url.hash = id ? '#' + id : '';
      if (state && current && current !== state.initial) url.searchParams.set(state.param, current);
      link.href = url.href;
    };
    for (const type of ['click', 'auxclick', 'contextmenu']) link.addEventListener(type, carry);
  }
})();
