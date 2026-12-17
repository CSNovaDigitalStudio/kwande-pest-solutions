(() => {
  const dialog = document.querySelector('.gal-dialog');
  if (!dialog?.showModal) return;
  const links = [...document.querySelectorAll('.gal-open')];
  const photo = dialog.querySelector('#photo-full');
  const title = dialog.querySelector('#photo-title');
  const count = dialog.querySelector('#photo-count');
  let current = 0;
  let opener;
  function show(index) {
    current = (index + links.length) % links.length;
    const anchor = links[current];
    photo.src = anchor.href;
    photo.alt = anchor.querySelector('img').alt;
    title.textContent = anchor.closest('figure').querySelector('figcaption').textContent;
    count.textContent = (current + 1) + ' / ' + links.length;
  }
  links.forEach((anchor, index) => anchor.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = anchor;
    show(index);
    dialog.showModal();
  }));
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.querySelector('[data-prev]').onclick = () => show(current - 1);
  dialog.querySelector('[data-next]').onclick = () => show(current + 1);
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
  });
})();
