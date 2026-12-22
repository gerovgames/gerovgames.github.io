if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  document.getElementById('driving-guide').append(document.getElementById('driving'));
  document.getElementById('guide').append(document.getElementById('controls'));
  for (const trigger of document.querySelectorAll('[data-open]')) {
    const modal = document.getElementById(trigger.dataset.open);
    const film = modal.querySelector('video');
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.showModal();
      modal.scrollTop = 0;
      if (film) {
        if (!film.src) {
          const compact = matchMedia('(max-width: 900px)').matches || navigator.connection?.saveData;
          film.src = compact && trigger.dataset.mobile ? trigger.dataset.mobile : trigger.href;
        }
        film.currentTime = 0;
        film.play().catch(() => {}); // Native controls stay available if autoplay is denied.
      }
    });
    modal.addEventListener('click', event => {
      if (event.target !== modal) return;
      const r = modal.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right ||
          event.clientY < r.top || event.clientY > r.bottom) modal.close();
    });
    modal.addEventListener('close', () => {
      if (film) film.pause();
      trigger.focus({ preventScroll: true });
    });
  }
}
