'use strict';
const one = selector => document.querySelector(selector);
const watch = one('[data-play]');
if (watch) {
  watch.addEventListener('click', event => {
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || location.protocol === 'file:') return;
    event.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = one('h1').textContent;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.src = 'https://www.youtube-nocookie.com/embed/' + watch.dataset.play + '?autoplay=1&playsinline=1&rel=0';
    watch.replaceWith(frame);
    frame.focus();
  });
}
const data = one('#questions');
if (data) {
  const questions = JSON.parse(data.textContent);
  const step = one('#step'), prompt = one('#prompt'), options = one('#options');
  const feedback = one('#feedback'), next = one('#next');
  let i = 0;
  function show() {
    const item = questions[i];
    step.textContent = 'Pytanie ' + (i + 1) + ' z ' + questions.length;
    prompt.textContent = item.q;
    options.replaceChildren();
    next.hidden = feedback.hidden = true;
    feedback.textContent = '';
    item.choices.forEach((text, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option';
      button.textContent = text;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        for (const option of options.children) option.setAttribute('aria-pressed', String(option === button));
        feedback.hidden = false;
        feedback.textContent = (index === item.correct ? 'Zgadza się! ' : 'Sprawdźmy razem. ') + item.why;
        next.textContent = i + 1 === questions.length ? 'Jeszcze raz' : 'Kolejne pytanie →';
        next.hidden = false;
      });
      options.append(button);
    });
  }
  next.addEventListener('click', () => { i = (i + 1) % questions.length; show(); prompt.focus(); });
  show();
  one('#quiz').hidden = false;
  one('#jump').hidden = false;
}
const share = one('#share'), copy = one('#copy'), statusMessage = one('#status');
const url = one('link[rel=canonical]').href;
function fallback() {
  const field = one('#address');
  field.value = url;
  field.hidden = false;
  field.focus();
  field.select();
  statusMessage.textContent = 'Skopiuj zaznaczony adres.';
}
if (navigator.share) {
  share.hidden = false;
  share.addEventListener('click', async () => {
    try { await navigator.share({title: document.title, url}); }
    catch (error) { if (error.name !== 'AbortError') fallback(); }
  });
}
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(url);
    one('#address').hidden = true;
    statusMessage.textContent = 'Link skopiowany.';
  } catch { fallback(); }
});
one('#tools').hidden = false;
