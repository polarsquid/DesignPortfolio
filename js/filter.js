// Discipline filter for the project grid.
// Chips: <button class="ts-chip" data-filter="Objects" aria-pressed="false">.
// Cards: <a class="ts-card" data-discipline="Soft goods">. "All" shows everything.
{
  const chips = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.cards .ts-card')];
  const count = document.querySelector('[data-count]');
  const empty = document.querySelector('.cards-empty');
  const pad = n => String(n).padStart(2, '0');
  function apply(f) {
    let n = 0;
    cards.forEach(c => { const show = f === 'All' || c.dataset.discipline === f; c.hidden = !show; if (show) n++; });
    chips.forEach(ch => ch.setAttribute('aria-pressed', String(ch.dataset.filter === f)));
    if (count) count.textContent = pad(n);
    if (empty) empty.hidden = n > 0;
  }
  chips.forEach(ch => ch.addEventListener('click', () => apply(ch.dataset.filter)));
  apply('All');
}
