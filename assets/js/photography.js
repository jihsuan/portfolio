(() => {
  'use strict';
  const lightbox = document.getElementById('photo-lightbox');
  const picture = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const projectLabel = document.getElementById('lightbox-project');
  let activePictures = [];
  let selected = 0;
  let opener;
  function showPicture(index) {
    selected = (index + activePictures.length) % activePictures.length;
    const item = activePictures[selected];
    picture.src = item.dataset.fullImage;
    picture.alt = item.dataset.caption;
    caption.textContent = [item.dataset.caption, item.dataset.captionEn].filter(Boolean).join('\n');
    counter.textContent = `${selected + 1} / ${activePictures.length}`;
    const next = new Image();
    next.src = activePictures[(selected + 1) % activePictures.length].dataset.fullImage;
  }
  document.querySelectorAll('[data-photo-open]').forEach(button => {
    button.addEventListener('click', () => {
      opener = button;
      const project = button.closest('[data-photo-case]');
      activePictures = [...project.querySelectorAll('[data-photo-open]')];
      projectLabel.textContent = project.dataset.projectName;
      showPicture(activePictures.indexOf(button));
      lightbox.showModal();
      document.body.classList.add('pf-dialog-open');
    });
  });
  document.getElementById('lightbox-close').addEventListener('click', () => lightbox.close());
  document.getElementById('lightbox-previous').addEventListener('click', () => showPicture(selected - 1));
  document.getElementById('lightbox-next').addEventListener('click', () => showPicture(selected + 1));
  lightbox.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); showPicture(selected - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); showPicture(selected + 1); }
  });
  lightbox.addEventListener('click', event => {
    if (event.target !== lightbox) return;
    const r = lightbox.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    document.body.classList.remove('pf-dialog-open');
    picture.removeAttribute('src');
    opener?.focus();
  });
})();
