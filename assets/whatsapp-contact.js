/* Lightweight local contact link; no third-party request until activation. */
(() => {
  if (document.querySelector('.heku-wa-chat')) return;
  const link = document.createElement('a');
  link.className = 'heku-wa-chat';
  link.href = 'https://wa.me/49521200066';
  link.rel = 'noreferrer';
  link.setAttribute('aria-label', 'HEKU per WhatsApp kontaktieren');
  const label = document.createElement('span');
  label.className = 'heku-wa-hint';
  label.textContent = 'Fragen? Schreiben Sie uns per WhatsApp.';
  label.setAttribute('aria-hidden', 'true');
  link.append(label);
  document.body.append(link);

  // Keep the tested header position where it fits. On narrower shop headers,
  // leave the cart, logo and navigation untouched.
  const nav = document.querySelector('nav');
  const compact = matchMedia('(max-width: 768px)');
  function position() {
    link.removeAttribute('style');
    if (!nav || !compact.matches) return;
    const logo = nav.querySelector('.nav-logo')?.getBoundingClientRect();
    const burger = nav.querySelector('.nav-burger')?.getBoundingClientRect();
    if (!logo || !burger?.width) return;
    const rightEdge = Math.min(burger.left - 10, innerWidth - 76,
      ...Array.from(nav.querySelectorAll('.nav-right a, .nav-right button'))
        .map(el => el.getBoundingClientRect()).filter(r => r.width && r.height).map(r => r.left - 8));
    if (rightEdge - 58 >= logo.right + 8) {
      link.style.right = (innerWidth - rightEdge) + 'px';
      link.style.top = '3px';
      link.style.zIndex = '205';
    }
  }
  position();
  window.addEventListener('resize', position, {passive:true});
  if (nav && window.ResizeObserver) {
    const observer = new ResizeObserver(position);
    [nav, ...nav.querySelectorAll('.nav-right,.nav-logo,.cart-btn')].forEach(el => observer.observe(el));
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') link.classList.add('heku-wa-quiet');
  });
  for (const event of ['pointerenter','focus']) link.addEventListener(event, () => link.classList.remove('heku-wa-quiet'));
})();
