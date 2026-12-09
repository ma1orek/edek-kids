'use strict';
(() => {
  const box = document.querySelector('.weather');
  const sun = document.getElementById('sun');
  const rain = document.getElementById('rain');
  const states = [
    'Nie ma deszczu ani słońca. Wybierzcie, co zmienić na niebie.',
    'Za nami świeci słońce. Brakuje kropelek, w których światło mogłoby się odbić.',
    'Przed nami pada deszcz. Czego jeszcze potrzebują kropelki?',
    'Jest tęcza! Za nami świeci słońce, a przed nami pada deszcz. Co się stanie, gdy przestanie padać?'
  ];
  function update() {
    const lit = sun.getAttribute('aria-pressed') === 'true';
    const wet = rain.getAttribute('aria-pressed') === 'true';
    box.classList.toggle('sun', lit);
    box.classList.toggle('rain', wet);
    document.getElementById('sky').textContent = states[Number(lit)+2*Number(wet)];
  }
  for (const btn of [sun,rain]) btn.addEventListener('click',() => {
    btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed') !== 'true'));
    update();
  });
  const modes = document.querySelectorAll('[data-min]');
  function select(button) {
    for (const option of modes) option.setAttribute('aria-pressed',String(button === option));
    for (const plan of document.querySelectorAll('[data-plan]')) plan.hidden = plan.dataset.plan !== button.dataset.min;
  }
  for (const mode of modes) mode.addEventListener('click',() => select(mode));
  update();
  select(modes[0]);
  box.hidden = false;
  document.getElementById('modes').hidden = false;
})();
