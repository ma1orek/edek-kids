'use strict';
(() => {
  const find = s => document.querySelector(s);
  const input = find('#term');
  const controls = [...document.querySelectorAll('[data-filter]')];
  const omit = new Set('a i o co to czy jak z ze dla do na sie skad bierze dlaczego czemu po jest sa ten w we mam mi mojej moje nie kiedy tak dzieci dziecka film bajka edek'.split(' '));
  const normalize = s => s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9]+/).filter(Boolean);
  const words = s => normalize(s).filter(t => !omit.has(t));
  // The format describes the catalogue; use the remaining words to find a topic.
  function filmTopic(value) {
    const phrase = normalize(value).join(' ');
    if (!/\b(?:bajka|bajke|bajki|film|filmy|youtube)\b/.test(phrase)) return value;
    const topic = phrase
      .replace(/^(?:jaka|jaki|jakie)\s+/, '')
      .replace(/\bwarto (?:ogladac|obejrzec)\b/g, ' ')
      .replace(/\b(?:bajka|bajke|bajki)(?: dla dzieci)? do czytania\b/g, 'czytanka')
      .replace(/\b(?:bajka|bajke|bajki|film|filmy|youtube|edukacyjne|edukacyjna|edukacyjny)\b/g, ' ');
    const withoutLanguage = topic.replace(/\bpo polsku\b/g, ' ');
    return words(withoutLanguage).length ? topic : withoutLanguage;
  }
  const cards = [...document.querySelectorAll('.result')].map(el => ({
    el, phrases: [el.querySelector('h2').textContent, el.id, ...el.dataset.alias.split('|')].map(t => words(t).join(' ')),
    terms: words(el.querySelector('h2').textContent+' '+el.id+' '+el.dataset.alias)
  }));
  // Match a quoted title separately so words in a compilation title never become chapter keywords.
  const titleKey = text => normalize(text).join(' ').replace(/^(?:edek kids )|(?: edek kids)$/g,'').replace(/ shorts$/,'');
  const films = [...document.querySelectorAll('#film-titles li')].map(el => {
    const title = el.querySelector('a').textContent;
    return {el, titles: [titleKey(title), titleKey(title.split('|')[0])]};
  });
  const lessons = [...document.querySelectorAll('#language [data-topic]')];
  const games = [...document.querySelectorAll('#trip .choices a')];
  const panel = (id, show, expand) => {
    const section = find(id);
    section.hidden = !show;
    section.open = expand;
  };
  const matches = (q, terms) => terms.some(t => t.startsWith(q) ||
    (q.length >= 5 && t.length >= 4 && t.startsWith(q.slice(0,Math.max(4,q.length-2)))));
  const practice = /^(polsk\w*|polish|poloni\w*|dwujezycz\w*|bilingual|nauk\w*|naucz\w*|uczy\w*|jezyk\w*|slow\w*|granica|za|lekcj\w*|cwicz\w*|mowic|rozmawiac|angielsk\w*|learn|learning|for|kids|children|in|to|about|video\w*|show\w*|cartoon\w*)$/;
  const travel = /^(podroz\w*|droge|drodze|wyjazd\w*|trase|trasie|lot|lotu|pociag\w*|wagon\w*|konduktor\w*|peron\w*|sylab\w*|komunikat\w*|samochod\w*|auto|autem|auta|aucie)$/;
  const general = /^(zabaw\w*|zagad\w*|krotk\w*|pol\w*jezycz\w*|filmy|bajki|edukacyjn\w*|dzieck\w*|przedszkol\w*|jakie|jaki|jaka|polecacie|maluch\w*|lat|latka|latkiem|[3-7]|youtube|obejrzec|wlaczyc|puscic|malym|dlug\w*|czym|zajac|bez|ekranu|telefonu|tabletu)$/;
  const readings = cards.filter(card => card.el.querySelector('.story-link'));
  const readingFormat = /\b(?:czytan(?:ka|ki|ke|ek)|(?:prze)?czytani[aeu] na (?:glos|dywanie)|glosn(?:e|ego|emu) czytani[aeu]|poczytaj mi)\b/g;
  const readingFiller = /^(tekst(?:y|ow)?|bajek|bajki|bajke|dzieciom|glos|dywanie|tato|mamo|prosze|temat|wspoln\w*)$/;
  const readingForms = {echu:'echo',grawitacji:'grawitacja',wietrze:'wiatr',sniegu:'snieg',sloncu:'slonce',pogodzie:'pogoda',samolocie:'samolot',magnesie:'magnes',kompasie:'kompas',sercu:'serce',mozgu:'mozg',zebach:'zeby',rekach:'rece',wodzie:'woda',snie:'sen',ziewaniu:'ziewanie',pasach:'pasy'};
  function readingResults(phrase) {
    const rest = phrase.replace(readingFormat,' ');
    if (rest === phrase || /^(dlaczego|czemu|po co|co to|jak dziala) /.test(phrase)) return null;
    const topic = words(rest.replace(/\bpo polsku\b/g, ' ')).filter(t => !readingFiller.test(t) && !general.test(t))
      .map(t => Object.hasOwn(readingForms,t) ? readingForms[t] : t);
    const named = readings.filter(c => topic.length === 1 && c.el.id === topic[0]);
    const found = named.length ? named : readings.filter(c => topic.every(q =>
      q === 'pogoda' ? ['wiatr','snieg','slonce'].includes(c.el.id) : matches(q,c.terms)));
    return new Set(found.map(c => c.el.id));
  }
  // A language or travel request narrows the real film list. Keep ordinary topic queries unchanged.
  function familySearch(value, titleMatch) {
    if (titleMatch) {
      find('#reading-guide').hidden = true;
      panel('#language',false,false);
      panel('#trip',false,false);
      return {active:false,panels:0};
    }
    const tokens = normalize(value);
    const any = pattern => tokens.some(t => pattern.test(t));
    const phrase = tokens.join(' ');
    const reading = readingResults(phrase);
    find('#reading-guide').hidden = !!phrase && !reading;
    if (reading) {
      panel('#language',false,false);
      panel('#trip',false,false);
      return {ids:reading,reading:true,active:true,panels:0};
    }
    const language = any(/^(polsk(i|u|iego|ie|ich|a|im)|polish|dwujezycz\w*|bilingual|poloni\w*)$/) ||
      lessons.some(a => normalize(a.dataset.en).some(w => tokens.includes(w)));
    const train = any(/^(pociag\w*|wagon\w*|konduktor\w*|sylab\w*|peron\w*)$/);
    const car = any(/^(samochod\w*|auto|autem|auta|aucie)$/);
    const offlineGame = any(/^(zabaw\w*|zagad\w*|gry|gra|grac)$/) &&
      /\b(offline|bez (sieci|internetu|zasiegu|wi fi|wifi))\b/.test(phrase);
    const trip = offlineGame || any(travel) ||
      /\b(bez (ekranu|telefonu|tabletu)|za oknem|do samolotu|w samolocie)\b/.test(phrase);
    const gamesOnly = trip && (offlineGame || any(/^(zabaw\w*|zagad\w*|sylab\w*|konduktor\w*|komunikat\w*)$/) ||
      /\b(bez (ekranu|telefonu|tabletu)|czym zajac)\b/.test(phrase));
    const travelGame = any(/^sylab/) ? '#sylaby' : any(/^(konduktor|komunikat)/) ? '#komunikaty' :
      phrase.includes('za oknem') ? '#okno' : '';
    const broad = !tokens.length;
    if (!language && !trip) {
      panel('#language',broad,false);
      panel('#trip',broad,false);
      for (const a of [...lessons,...games]) a.hidden = false;
      return {active:false,panels:0};
    }
    const forms = {wodzie:'woda',myciu:'mycie',zebach:'zeby',mozgu:'mozg',samolocie:'samolot',samolotu:'samolot',sniegu:'snieg'};
    const topic = words(value).filter(t => !practice.test(t) && !general.test(t) && !travel.test(t))
      .map(t => Object.hasOwn(forms,t) ? forms[t] : t);
    const relevant = new Set();
    if (topic.length) {
      const named = cards.filter(c => topic.every(q => matches(q,words(c.el.id))));
      for (const c of (named.length ? named : cards)) {
        const lesson = lessons.find(a => a.dataset.topic === c.el.id);
        const english = lesson ? normalize(lesson.dataset.en) : [];
        if (topic.every(q => english.includes(q) || matches(q,c.terms))) relevant.add(c.el.id);
      }
    }
    const selected = lessons.filter(a => !topic.length || relevant.has(a.dataset.topic));
    const showLessons = language && selected.length > 0 && !gamesOnly;
    panel('#language',showLessons,showLessons);
    panel('#trip',trip,trip);
    for (const a of lessons) a.hidden = !selected.includes(a);
    for (const a of games) a.hidden = !!travelGame && a.hash !== travelGame;
    const ids = new Set();
    if (!gamesOnly) {
      if (topic.length) for (const id of relevant) ids.add(id);
      else {
        if (showLessons) for (const a of selected) ids.add(a.dataset.topic);
        if (trip && !train) for (const id of (car ? ['pasy'] : ['pasy','samolot','kompas'])) ids.add(id);
      }
    }
    return {ids, active:true, panels: Number(showLessons)+Number(trip)};
  }
  let group = 'all';
  function refresh(typing = false) {
    if (typing && location.hash) history.replaceState(null,'',location.pathname+location.search);
    const topic = filmTopic(input.value);
    const title = titleKey(input.value);
    const selected = films.filter(film => film.titles.includes(title));
    const filmIds = new Set(selected.map(film => film.el.dataset.video));
    if (typing && filmIds.size) group = 'all';
    const family = familySearch(topic,filmIds.size > 0);
    if (family.reading || (family.panels && !family.ids.size)) group = 'all';
    const query = words(topic);
    const exact = query.join(' ');
    const included = el => group === 'all' || group === el.dataset.group;
    const precise = exact && cards.some(c => included(c.el) && c.phrases.includes(exact));
    const available = new Set(cards.filter(c => included(c.el)).map(c => c.el.dataset.video));
    const showAllTitles = !query.length && !family.active;
    for (const {el} of films) {
      el.hidden = !available.has(el.dataset.video) || (!showAllTitles && !filmIds.has(el.dataset.video));
    }
    const showTitles = films.some(film => !film.el.hidden);
    panel('#film-titles',showTitles,showTitles && filmIds.size > 0);
    let count = 0;
    for (const {el,terms,phrases} of cards) {
      const match = filmIds.size ? filmIds.has(el.dataset.video) :
        precise ? phrases.includes(exact) : family.active ? family.ids.has(el.id) : query.every(q => matches(q,terms));
      el.hidden = !match || !included(el);
      if (!el.hidden) count++;
    }
    for (const c of controls) c.setAttribute('aria-pressed',String(c.dataset.filter === group));
    const activitiesOnly = family.panels > 0 && !family.ids.size;
    find('.filters').hidden = activitiesOnly || !!family.reading;
    find('#count').textContent = family.reading ? 'Pasujące czytanki · '+count : activitiesOnly ? 'Znaleziono zabawy bez oglądania filmu.' :
      (family.panels ? 'Zestawy zabaw · '+family.panels+' / ' : '') + 'Pytania filmowe · '+count+' z '+cards.length;
    find('#empty').hidden = count !== 0 || family.panels > 0;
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
