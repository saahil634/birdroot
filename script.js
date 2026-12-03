const dialog = document.getElementById('pdf-modal');
const frame = document.getElementById('pdf-modal-frame');
let previousTrigger;
document.querySelectorAll('[data-pdf-viewer]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || typeof dialog.showModal !== 'function') return;
    event.preventDefault();
    previousTrigger = link;
    document.getElementById('pdf-modal-title').textContent = link.dataset.pdfTitle;
    frame.src = link.href;
    document.getElementById('pdf-modal-download').href = link.href;
    document.getElementById('pdf-modal-direct').href = link.href;
    dialog.showModal();
  });
});
document.getElementById('pdf-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => { frame.removeAttribute('src'); previousTrigger?.focus(); });
