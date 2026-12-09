'use strict';
const byId = id => document.getElementById(id);
const sets = JSON.parse(byId('sets').textContent);
const topic = byId('topic');
const requested = new URLSearchParams(location.search).get('temat');
if (sets.some(item => item.slug === requested)) topic.value = requested;
function updatePreview() {
  const item = sets.find(x => x.slug === topic.value) || sets[0];
  const permalink = new URL(location.pathname, location.origin);
  permalink.searchParams.set('temat', item.slug);
  byId('topic-link').href = permalink.href;
  const frame = document.createElement('iframe');
  frame.title = 'Quiz EDEK Kids. ' + item.label;
  frame.src = new URL('ramka.html?temat=' + encodeURIComponent(item.slug), location.href).href;
  frame.width = '100%';
  frame.height = '630';
  frame.style.border = '0';
  frame.loading = 'lazy';
  frame.referrerPolicy = 'no-referrer';
  byId('preview').replaceChildren(frame);
  const external = frame.cloneNode(false);
  external.src = 'https://edek.kids/pytania/dla-redakcji/ramka.html?temat=' + encodeURIComponent(item.slug);
  byId('code').value = external.outerHTML;
  byId('message').value = item.blurb + '\n' + item.url;
  byId('copied').textContent = '';
}
function copier(button, id, label) {
  byId(button).onclick = async () => {
    const field = byId(id);
    try {
      await navigator.clipboard.writeText(field.value);
      byId('copied').textContent = label;
      byId(button).textContent = 'Skopiowano ✓';
      setTimeout(() => {byId(button).textContent = id === 'code' ? 'Kopiuj kod HTML' : 'Kopiuj tekst z linkiem';}, 2000);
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
copier('getmessage','message','Tekst z linkiem skopiowany.');
byId('editor').hidden = false;
updatePreview();
