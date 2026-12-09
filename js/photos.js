// Swaps each photo placeholder for the real photo once it exists.
// <figure class="ph" data-src="images/S05.jpg"> shows images/S05.jpg if the file is there,
// and keeps the dashed placeholder if it isn't. Caption text becomes the image's alt text.
document.querySelectorAll('.ph[data-src]').forEach(fig => {
  const slot = fig.querySelector('.slot');
  if (!slot) return;
  const img = new Image();
  img.alt = fig.dataset.alt || fig.querySelector('figcaption')?.textContent.trim() || '';
  img.decoding = 'async';
  img.onload = () => slot.replaceWith(img);
  img.src = fig.dataset.src;
});
