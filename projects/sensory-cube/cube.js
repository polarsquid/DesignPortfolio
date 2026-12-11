// Workbench canvas: pan, zoom, section navigation and list view.
{
const vp = document.getElementById('vp'), world = document.getElementById('world'), zl = document.getElementById('zl');
const chips = [...document.querySelectorAll('#chips button')];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let x = 0, y = 0, k = 1, anim = 0;
const MIN = .12, MAX = 2.5, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const isList = () => document.body.classList.contains('list');

function apply(){ world.style.transform = `translate(${x}px,${y}px) scale(${k})`; zl.textContent = Math.round(k * 100) + '%'; }
function zoomAt(f, cx, cy){ const nk = clamp(k * f, MIN, MAX); x = cx - (cx - x) * nk / k; y = cy - (cy - y) * nk / k; k = nk; apply(); }

// Rectangles are measured live, so they follow cards as they grow.
const box = el => ({x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight});
function union(ids){
  const r = ids.map(id => box(document.getElementById(id)));
  const x0 = Math.min(...r.map(b => b.x)), y0 = Math.min(...r.map(b => b.y));
  return {x: x0, y: y0, w: Math.max(...r.map(b => b.x + b.w)) - x0, h: Math.max(...r.map(b => b.y + b.h)) - y0};
}
function rectOf(id){
  let r;
  if (id === 'all') r = {x: 0, y: 0, w: world.offsetWidth, h: world.offsetHeight};
  else if (id === 'overview') r = union(['overview', 'object']);
  else if (id === 'start') { const b = box(document.getElementById('object')); return {x: b.x - 260, y: b.y - 160, w: b.w + 520, h: b.h + 320}; }
  else { const el = document.getElementById(id); if (!el || !el.classList.contains('cl')) return null; r = box(el); }
  return {x: r.x - 30, y: r.y - 30, w: r.w + 60, h: r.h + 60};
}
function go(id){
  const r = rectOf(id); if (!r) return;
  chips.forEach(c => c.setAttribute('aria-current', c.dataset.go === (id === 'start' ? 'object' : id)));
  if (isList()) { const el = document.getElementById(id); if (el) el.scrollIntoView({behavior: reduce ? 'auto' : 'smooth'}); return; }
  const W = vp.clientWidth, H = vp.clientHeight, nk = clamp(Math.min(W / r.w, H / r.h), MIN, 1.15);
  const tx = (W - r.w * nk) / 2 - r.x * nk, ty = (H - r.h * nk) / 2 - r.y * nk;
  cancelAnimationFrame(anim); vp.scrollTop = 0; vp.scrollLeft = 0;
  if (reduce) { x = tx; y = ty; k = nk; apply(); return; }
  const sx = x, sy = y, sk = k, t0 = performance.now();
  const step = t => { const p = Math.min(1, (t - t0) / 550), e = 1 - Math.pow(1 - p, 3);
    x = sx + (tx - sx) * e; y = sy + (ty - sy) * e; k = sk + (nk - sk) * e; apply(); if (p < 1) anim = requestAnimationFrame(step); };
  anim = requestAnimationFrame(step);
}
// With no #section in the address, open centred on the 3D object with the nearest cards around it.
const fromHash = () => { const h = location.hash.slice(1); go(h && rectOf(h) ? h : 'start'); };
chips.forEach(c => c.addEventListener('click', () => { if (location.hash === '#' + c.dataset.go) go(c.dataset.go); else location.hash = c.dataset.go; }));
addEventListener('hashchange', fromHash);
// Anchor links scroll even overflow:hidden boxes; keep the canvas still.
vp.addEventListener('scroll', () => { if (!isList() && (vp.scrollTop || vp.scrollLeft)) { vp.scrollTop = 0; vp.scrollLeft = 0; } });

// Drag to pan, two fingers to pinch-zoom
const pts = new Map(); let last = null;
vp.addEventListener('pointerdown', e => {
  if (isList() || e.target.closest('[data-nopan],a,button')) return;
  cancelAnimationFrame(anim); getSelection()?.removeAllRanges(); vp.setPointerCapture(e.pointerId); pts.set(e.pointerId, {x: e.clientX, y: e.clientY}); vp.classList.add('drag'); last = null;
});
vp.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return; const p = pts.get(e.pointerId);
  if (pts.size === 1) { x += e.clientX - p.x; y += e.clientY - p.y; apply(); }
  pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
  if (pts.size === 2) {
    const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y), r = vp.getBoundingClientRect();
    const cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
    if (last) { x += cx - last.cx; y += cy - last.cy; zoomAt(d / last.d, cx, cy); }
    last = {d, cx, cy};
  }
});
// Stop browsers (Firefox especially) from picking up images or text as a drag-and-drop
vp.addEventListener('dragstart', e => { if (!isList()) e.preventDefault(); });
const up = e => { pts.delete(e.pointerId); last = null; if (!pts.size) vp.classList.remove('drag'); };
vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up);

// Scroll wheel and trackpad zoom around the cursor (panning is drag). Trackpad pinch arrives as Ctrl + wheel.
vp.addEventListener('wheel', e => {
  if (isList()) return; e.preventDefault(); cancelAnimationFrame(anim); const r = vp.getBoundingClientRect();
  const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
  zoomAt(Math.exp(-d * (e.ctrlKey ? .01 : .0015)), e.clientX - r.left, e.clientY - r.top);
}, {passive: false});
const zc = f => zoomAt(f, vp.clientWidth / 2, vp.clientHeight / 2);
document.getElementById('zin').onclick = () => zc(1.25);
document.getElementById('zout').onclick = () => zc(.8);
addEventListener('keydown', e => {
  if (isList() || e.target.closest('input,textarea')) return;
  const m = {ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80]}[e.key];
  if (m) { x += m[0]; y += m[1]; apply(); e.preventDefault(); }
  else if (e.key === '+' || e.key === '=') zc(1.2);
  else if (e.key === '-') zc(1 / 1.2);
  else if (e.key === '0') go('all');
});

// List view (default on phones), remembered per browser
const vb = document.getElementById('viewbtn');
function setList(on){
  document.body.classList.toggle('list', on); vb.setAttribute('aria-pressed', on); vb.textContent = on ? 'Canvas view' : 'List view';
  try { localStorage.setItem('cube-view', on ? 'list' : 'canvas'); } catch (_) {}
  if (!on) fromHash();
}
vb.onclick = () => setList(!isList());
let saved = null; try { saved = localStorage.getItem('cube-view'); } catch (_) {}
setList(saved ? saved === 'list' : innerWidth < 600);
// Re-centre once fonts and photos have settled card sizes
addEventListener('load', () => { if (!isList()) fromHash(); });
}
