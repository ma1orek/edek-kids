'use strict';
(() => {
  const find = s => document.querySelector(s);
  const input = find('#term');
  const controls = [...document.querySelectorAll('[data-filter]')];
  const omit = new Set('a i o co to czy jak z ze dla do na sie skad bierze dlaczego czemu po jest sa ten w we mam mi mojej moje nie kiedy tak dzieci dziecka film bajka edek'.split(' '));
  const words = s => s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(t => t && !omit.has(t));
  const cards = [...document.querySelectorAll('.result')].map(el => ({
    el, phrases: [el.querySelector('h2').textContent, el.id, ...el.dataset.alias.split('|')].map(t => words(t).join(' ')),
    terms: words(el.querySelector('h2').textContent+' '+el.id+' '+el.dataset.alias)
  }));
  let group = 'all';
  function refresh(typing = false) {
    if (typing && location.hash) history.replaceState(null,'',location.pathname+location.search);
    const query = words(input.value);
    const exact = query.join(' ');
    const included = el => group === 'all' || group === el.dataset.group;
    const precise = exact && cards.some(c => included(c.el) && c.phrases.includes(exact));
    let count = 0;
    for (const {el,terms,phrases} of cards) {
      const match = precise ? phrases.includes(exact) : query.every(q => terms.some(t => t.startsWith(q) ||
        (q.length >= 5 && t.length >= 4 && t.startsWith(q.slice(0,Math.max(4,q.length-2))))));
      el.hidden = !match || !included(el);
      if (!el.hidden) count++;
    }
    for (const c of controls) c.setAttribute('aria-pressed',String(c.dataset.filter === group));
    find('#count').textContent = 'Znalezione pytania · '+count+' z '+cards.length;
    find('#empty').hidden = count !== 0;
    find('#surprise').disabled = count === 0;
  }
  function reset() {
    input.value = '';
    group = 'all';
    refresh(true);
    input.focus();
  }
  function reveal() {
    const target = cards.find(c => '#'+c.el.id === location.hash);
    if (!target) return;
    if (target.el.hidden) {
      input.value = '';
      group = 'all';
      refresh();
    }
    target.el.focus({preventScroll:true});
    target.el.scrollIntoView({block:'start'});
  }
  input.addEventListener('input',() => refresh(true));
  for (const c of controls) c.addEventListener('click',() => {group = c.dataset.filter; refresh(true);});
  find('#clear').addEventListener('click',reset);
  find('#again').addEventListener('click',reset);
  find('#surprise').addEventListener('click',() => {
    const visible = cards.filter(c => !c.el.hidden);
    if (!visible.length) return;
    const pick = visible[Math.floor(Math.random()*visible.length)].el;
    if (location.hash === '#'+pick.id) reveal();
    else location.hash = pick.id;
  });
  for (const {el} of cards) {
    const a = el.querySelector('.copy');
    const question = el.querySelector('h2').textContent;
    const label = 'Kopiuj link do artykułu';
    const message = text => {
      a.textContent = text;
      a.setAttribute('aria-label',text+'. '+question);
    };
    let timer;
    let field;
    message(label);
    a.setAttribute('aria-live','polite');
    a.addEventListener('click',async e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(a.href);
        if (field) field.hidden = true;
        message('Skopiowano ✓');
        timer = setTimeout(() => message(label),2200);
      } catch {
        if (!field) {
          field = document.createElement('input');
          field.type = 'text';
          field.readOnly = true;
          field.setAttribute('aria-label','Adres artykułu do skopiowania. '+question);
          field.style.cssText = 'width:100%;margin-top:16px;padding:10px;font-size:16px';
          field.value = a.href;
          el.querySelector('.links').append(field);
        }
        message('Skopiuj zaznaczony adres');
        field.hidden = false;
        field.focus();
        field.select();
      }
    });
  }
  find('#searchBox').hidden = find('.filters').hidden = false;
  window.addEventListener('hashchange',reveal);
  refresh();
  reveal();
})();
