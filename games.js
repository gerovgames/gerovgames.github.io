if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  const film = document.querySelector('#movie video');
  document.getElementById('guide').append(document.getElementById('controls'));
  for (const trigger of document.querySelectorAll('[data-open]')) {
    const modal = document.getElementById(trigger.dataset.open);
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      modal.showModal();
      modal.scrollTop = 0;
      if (modal.id === 'movie') {
        if (!film.src) film.src = trigger.href;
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
      if (modal.id === 'movie') film.pause();
      trigger.focus({ preventScroll: true });
    });
  }
}
