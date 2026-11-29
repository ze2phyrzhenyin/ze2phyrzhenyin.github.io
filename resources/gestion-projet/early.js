// Runs in the head, before the first paint: an address with ?cover=1 opens with the answers already masked.
if (new URLSearchParams(location.search).get('cover') === '1') document.documentElement.classList.add('cover');
