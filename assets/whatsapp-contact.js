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

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') link.classList.add('heku-wa-quiet');
  });
  for (const event of ['pointerenter','focus']) link.addEventListener(event, () => link.classList.remove('heku-wa-quiet'));
})();
