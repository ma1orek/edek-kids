'use strict';
for (const bar of document.querySelectorAll('.part-tools')) {
  const status = bar.querySelector('output');
  const url = new URL(bar.querySelector('a').getAttribute('href'),
    document.querySelector('link[rel="canonical"]').href);
  let timeout;
  let attempt = 0;
  for (const button of bar.querySelectorAll('button[data-intro]')) {
    const english = button.lang === 'en';
    const text = button.dataset.intro + '\n' + url.href;
    button.addEventListener('click', async () => {
      const current = ++attempt;
      clearTimeout(timeout);
      bar.querySelector('textarea')?.remove();
      status.textContent = '';
      status.lang = english ? 'en' : 'pl';
      try {
        await navigator.clipboard.writeText(text);
        if (current !== attempt) return;
        status.textContent = english ? 'Note and link copied.' : 'Tekst i link skopiowane.';
        timeout = setTimeout(() => { status.textContent = ''; }, 3000);
      } catch {
        if (current !== attempt) return;
        const field = document.createElement('textarea');
        field.readOnly = true;
        field.rows = 5;
        field.lang = status.lang;
        field.setAttribute('aria-label', english ? 'Note and lesson link to copy' : 'Tekst i bezpośredni adres do skopiowania');
        field.value = text;
        bar.append(field);
        status.textContent = english ? 'Copy the selected text.' : 'Skopiuj zaznaczony tekst.';
        field.focus();
        field.select();
      }
    });
    button.hidden = false;
    bar.querySelector('.manual')?.remove();
  }
}
