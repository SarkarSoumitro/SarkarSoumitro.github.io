// Research slider arrows. Swiping and keyboard scrolling work without this file.
const slider = document.getElementById('slider');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const controls = prev.parentElement;

function update() {
  const max = slider.scrollWidth - slider.clientWidth;
  controls.hidden = max <= 1;
  prev.disabled = slider.scrollLeft <= 1;
  next.disabled = slider.scrollLeft >= max - 1;
}

function move(direction) {
  const card = slider.querySelector('article');
  const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  slider.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: smooth ? 'smooth' : 'auto' });
}

prev.addEventListener('click', () => move(-1));
next.addEventListener('click', () => move(1));
slider.addEventListener('scroll', update, { passive: true });
addEventListener('resize', update);
update();
