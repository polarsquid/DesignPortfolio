// Featured object stage: switch between views (3D, Render, Photo).
// Stage:   <div class="feature-stage" id="stage" data-view="3d"> with one <div class="layer layer-3d|layer-render|layer-photo"> per view.
// Buttons: <div class="ts-seg" data-view-switch><button data-view="3d" data-label="3D · drag to orbit">…
// Optional: #view-led (lit while the 3D view is live) and #view-label.
{
  const stage = document.getElementById('stage');
  const led = document.getElementById('view-led');
  const label = document.getElementById('view-label');
  const buttons = [...document.querySelectorAll('[data-view-switch] [data-view]')];
  const set = v => {
    if (!stage) return;
    stage.dataset.view = v;
    buttons.forEach(b => {
      const on = b.dataset.view === v;
      b.setAttribute('aria-pressed', String(on));
      if (on && label) label.textContent = b.dataset.label || b.textContent;
    });
    led?.classList.toggle('is-live', v === '3d');
  };
  buttons.forEach(b => b.addEventListener('click', () => set(b.dataset.view)));
  // With reduced motion a 3D stage starts on the photo; the 3D view is one tap away.
  if (stage?.dataset.view === '3d' && matchMedia('(prefers-reduced-motion: reduce)').matches) set('photo');
}
