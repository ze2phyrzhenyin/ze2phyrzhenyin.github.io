// /guides/phone-automation/ without a language: ?lang=, then ?from= (the guides index the reader came from), then the browser language, then English.
(() => {
  const url = new URL(location.href);
  const locales = ['en', 'fr', 'zh'];
  const nav = (navigator.languages || [navigator.language || '']).map(l => l.slice(0, 2).toLowerCase());
  const locale = [url.searchParams.get('lang'), url.searchParams.get('from'), ...nav].find(v => locales.includes(v)) || 'en';
  const target = new URL('/guides/phone-automation/' + locale + '/', url);
  target.search = url.search; target.searchParams.delete('lang'); target.searchParams.delete('from');
  target.hash = url.hash;
  location.replace(target.href);
})();
