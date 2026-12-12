// Runs in the head, before the first paint. This guide is dark unless the reader chose light here.
(() => {
  const key = 'claude-3d-theme', root = document.documentElement;
  let theme = 'dark';
  try { if (localStorage.getItem(key) === 'light') theme = 'light'; } catch { /* Storage may be disabled. */ }
  const apply = () => { root.dataset.theme = theme; root.style.colorScheme = theme; document.dispatchEvent(new Event('guide-theme-change')); };
  window.GuideTheme = {toggle() {
    theme = theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, theme); } catch { /* The current page still switches. */ }
    apply();
  }};
  root.classList.add('js');
  apply();
})();
