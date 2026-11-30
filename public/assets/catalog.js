(() => {
  'use strict';
  const catalog = document.querySelector('[data-catalog]');
  if (!catalog) return;
  const search = catalog.querySelector('#catalog-search');
  const height = catalog.querySelector('#catalog-height');
  const cards = [...catalog.querySelectorAll('.catalog-product')];
  const types = [...catalog.querySelectorAll('[data-catalog-type]')];
  const grid = catalog.querySelector('.catalog-grid');
  const empty = catalog.querySelector('.catalog-empty');
  const count = catalog.querySelector('.catalog-count');
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const index = new Map(cards.map(card => [card,normalize(`${card.textContent} ${card.dataset.search}`)]));
  let type = 'all';
  function filter() {
    const words = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    let visible = 0;
    cards.forEach(card => {
      const matches = (type === 'all' || card.dataset.type === type)
        && (height.value === 'all' || card.dataset.height === height.value)
        && words.every(word => index.get(card).includes(word));
      card.hidden = !matches;
      if (matches) visible++;
    });
    types.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.catalogType === type)));
    count.textContent = `${visible} ${visible === 1 ? catalog.dataset.resultOne : catalog.dataset.resultMany}`;
    grid.hidden = visible === 0;
    empty.hidden = visible !== 0;
  }
  search.addEventListener('input',filter);
  height.addEventListener('change',filter);
  types.forEach(button => button.addEventListener('click',() => {type = button.dataset.catalogType;filter();}));
  catalog.querySelector('[data-catalog-reset]').addEventListener('click',() => {
    search.value = '';
    height.value = 'all';
    type = 'all';
    filter();
    search.focus();
  });
  catalog.querySelector('[data-catalog-controls]').hidden = false;
  filter();
})();
