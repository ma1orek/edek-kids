'use strict';
for (const bar of document.querySelectorAll('.part-tools')) {
  const button = bar.querySelector('button');
  const status = bar.querySelector('output');
  const url = new URL(bar.querySelector('a').getAttribute('href'),
    document.querySelector('link[rel="canonical"]').href);
  const text = button.dataset.intro + '\n' + url.href;
  let timeout;
  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timeout);
    bar.querySelector('textarea')?.remove();
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Tekst i link skopiowane.';
      timeout = setTimeout(() => { status.textContent = ''; }, 3000);
    } catch {
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.rows = 5;
      field.setAttribute('aria-label', 'Tekst i bezpośredni adres do skopiowania');
      field.value = text;
      bar.append(field);
      status.textContent = 'Skopiuj zaznaczony tekst.';
      field.focus();
      field.select();
    }
  });
}
