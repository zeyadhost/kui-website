{
  const viewer = document.getElementById('viewer');
  const scrim = viewer.querySelector('.scrim');
  const closeButton = viewer.querySelector('button');
  let trigger, image;
  let closing = false;

  function transition() {
    // Remeasure on exit in case the viewport changed while the dialog was open.
    const slot = trigger.querySelector('img').getBoundingClientRect();
    const full = image.getBoundingClientRect();
    const offset = `translate(${slot.left - full.left}px, ${slot.top - full.top}px) scale(${slot.width / full.width})`;
    const timing = { duration: 260, easing, direction: closing ? 'reverse' : 'normal' };
    scrim.animate({ opacity: [0, 1] }, timing);
    closeButton.animate({ opacity: [0, 1] }, timing);
    return image.animate({ transform: [offset, 'none'] }, timing);
  }

  function openViewer(link) {
    trigger = link;
    image = link.querySelector('img').cloneNode();
    image.loading = 'eager';
    viewer.append(image);
    // Reserve only the space a non-overlay scrollbar was already taking.
    document.body.style.paddingRight = `${innerWidth - document.documentElement.clientWidth}px`;
    document.documentElement.classList.add('viewer-open');
    trigger.setAttribute('aria-expanded', 'true');
    viewer.showModal();
    closeButton.focus({ preventScroll: true });
    if (!reducedMotion.matches) transition();
  }

  function restore() {
    trigger.setAttribute('aria-expanded', 'false');
    viewer.close();
    document.documentElement.classList.remove('viewer-open');
    document.body.style.removeProperty('padding-right');
    image.remove();
    trigger.focus({ preventScroll: true });
    closing = false;
  }

  function closeViewer() {
    if (closing || !viewer.open) return;
    closing = true;
    if (reducedMotion.matches) return restore();
    const [opening] = image.getAnimations();
    if (opening) {
      // A second click during expansion should reverse from the current frame.
      viewer.getAnimations({ subtree: true }).forEach(animation => animation.reverse());
      opening.finished.then(restore);
    } else {
      transition().finished.then(restore);
    }
  }

  viewer.addEventListener('cancel', event => {
    event.preventDefault();
    closeViewer();
  });
  viewer.addEventListener('click', closeViewer);

  // Keep direct PNG links available when scripting or native dialogs are unavailable.
  if (viewer.showModal) {
    document.querySelectorAll('figure > a').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.setAttribute('aria-expanded', 'false');
      link.addEventListener('click', event => {
        event.preventDefault();
        openViewer(link);
      });
      link.addEventListener('keydown', event => {
        if (event.key !== ' ') return;
        event.preventDefault();
        openViewer(link);
      });
    });
  }
}
