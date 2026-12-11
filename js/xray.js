// X-ray lens for project cards: the render on top, the real photo underneath.
// <div class="ts-card__media" data-xray data-r="90"> — the lens follows the pointer.
// Touch: the first tap shows the whole photo, the second tap opens the project.
// Reduced motion: hovering shows the whole photo, with no moving lens.
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FULL = '2000px';
  document.querySelectorAll('[data-xray]').forEach(media => {
    const card = media.closest('a');
    const r = (media.dataset.r || 90) + 'px';
    const led = media.querySelector('.ts-led');
    const label = media.querySelector('[data-state]');
    const set = (radius, live) => {
      media.style.setProperty('--r', radius);
      led?.classList.toggle('is-live', live);
      if (label) label.textContent = live ? 'X-ray: photo' : 'Render';
    };
    const at = e => {
      const b = media.getBoundingClientRect();
      media.style.setProperty('--x', (e.clientX - b.left) + 'px');
      media.style.setProperty('--y', (e.clientY - b.top) + 'px');
    };
    media.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      at(e); set(reduce ? FULL : r, true);
    });
    media.addEventListener('pointerleave', e => { if (e.pointerType !== 'touch') set('0px', false); });
    let revealed = false;
    media.addEventListener('pointerdown', e => { if (e.pointerType === 'touch') media.dataset.touch = '1'; });
    card?.addEventListener('click', e => {
      if (media.dataset.touch !== '1') return;
      if (!revealed) { e.preventDefault(); revealed = true; set(FULL, true); }
    });
    card?.addEventListener('blur', () => { revealed = false; delete media.dataset.touch; set('0px', false); }, true);
  });
}
