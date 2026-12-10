'use strict';
const byId = id => document.getElementById(id);
const sets = JSON.parse(byId('sets').textContent);
const topic = byId('topic');
const frameAddress = byId('frame-address');
const requested = new URLSearchParams(location.search).get('temat');
if (sets.some(item => item.slug === requested)) topic.value = requested;
let previewSize;
function updatePreview() {
  const item = sets.find(x => x.slug === topic.value) || sets[0];
  const permalink = new URL(location.pathname, location.origin);
  permalink.searchParams.set('temat', item.slug);
  byId('topic-link').href = permalink.href;
  const frame = document.createElement('iframe');
  frame.title = 'Quiz EDEK Kids. ' + item.label;
  frame.src = new URL('ramka.html?temat=' + encodeURIComponent(item.slug), location.href).href;
  frame.width = '100%';
  frame.height = '680';
  frame.style.border = '0';
  frame.loading = 'lazy';
  frame.referrerPolicy = 'no-referrer';
  // A normal link also works when the host strips the frame or blocks popups inside it.
  const link = document.createElement('a');
  link.href = item.url + '#quiz';
  link.rel = 'noopener noreferrer nofollow';
  link.textContent = 'Rozwiąż quiz · ' + item.label;
  // Only the same-origin editor preview can resize itself. The publisher needs no script.
  previewSize?.disconnect();
  frame.addEventListener('load', () => {
    const body = frame.contentDocument?.body;
    if (!frame.isConnected || !body || !window.ResizeObserver) return;
    previewSize = new ResizeObserver(() => { frame.height = String(body.offsetHeight + 2); });
    previewSize.observe(body);
  }, {once:true});
  byId('preview').replaceChildren(link,frame);
  const external = frame.cloneNode(false);
  external.src = 'https://edek.kids/pytania/dla-redakcji/ramka.html?temat=' + encodeURIComponent(item.slug);
  if (frameAddress) frameAddress.value = external.src;
  const outside = link.cloneNode(true);
  outside.style.display = 'block';
  byId('code').value = outside.outerHTML + '\n' + external.outerHTML;
  byId('quiz-address').value = link.href;
  byId('message').value = item.blurb + '\n' + link.href;
  byId('copied').textContent = '';
}
function copier(button, id, label) {
  const trigger = byId(button);
  const originalLabel = trigger.textContent;
  let resetLabel;
  trigger.onclick = async () => {
    const field = byId(id);
    try {
      await navigator.clipboard.writeText(field.value);
      byId('copied').textContent = label;
      trigger.textContent = 'Skopiowano ✓';
      clearTimeout(resetLabel);
      resetLabel = setTimeout(() => {trigger.textContent = originalLabel;}, 2000);
    } catch {
      field.focus();
      field.select();
      byId('copied').textContent = 'Skopiuj zaznaczoną treść.';
    }
  };
}
topic.onchange = () => {
  updatePreview();
  history.replaceState(null, '', byId('topic-link').href);
};
copier('getcode','code','Kod HTML skopiowany.');
if (frameAddress) copier('getframe','frame-address','Adres ramki skopiowany.');
copier('getaddress','quiz-address','Adres quizu skopiowany.');
copier('getmessage','message','Tekst z linkiem skopiowany.');
updatePreview();
byId('editor').hidden = false;
byId('direct-links').hidden = true;
