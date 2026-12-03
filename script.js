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

const askDialog = document.getElementById('ask-dialog');
const askLauncher = document.getElementById('ask-launcher');
const askQuestion = document.getElementById('ask-question');
const askMessages = document.getElementById('ask-messages');
const askStatus = document.getElementById('ask-status');
const askEmail = document.getElementById('ask-email');
let askCloseTimer;
askLauncher.addEventListener('click', () => {
  clearTimeout(askCloseTimer);
  askDialog.showModal();
  document.body.classList.add('ask-active');
  requestAnimationFrame(() => requestAnimationFrame(() => askDialog.classList.add('is-visible')));
  askQuestion.focus({preventScroll:true});
});
function closeAsk() {
  askDialog.classList.remove('is-visible');
  document.body.classList.remove('ask-active');
  askCloseTimer = setTimeout(() => askDialog.close(), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 700);
}
document.getElementById('ask-close').addEventListener('click', closeAsk);
askDialog.addEventListener('cancel', event => {event.preventDefault(); closeAsk();});
askDialog.addEventListener('close', () => {document.body.classList.remove('ask-active');askLauncher.focus({preventScroll:true});});
document.querySelectorAll('[data-question]').forEach(button => button.addEventListener('click', () => {
  askQuestion.value = button.dataset.question;
  askQuestion.focus();
}));
function addAskMessage(author, text, isUser = false) {
  const message = document.createElement('div');
  message.className = 'ask-message' + (isUser ? ' is-user' : '');
  const label = document.createElement('span');
  label.className = 'message-author';
  label.textContent = author;
  const paragraph = document.createElement('p');
  paragraph.textContent = text;
  message.append(label, paragraph);
  askMessages.append(message);
  message.scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.getElementById('ask-form').addEventListener('submit', event => {
  event.preventDefault();
  const question = askQuestion.value.trim();
  if (!question) {askQuestion.setCustomValidity('Please write a question first.');askQuestion.reportValidity();return;}
  askQuestion.setCustomValidity('');
  addAskMessage('You', question, true);
  const emailUrl = 'mailto:onebuyen@gmail.com?subject=' + encodeURIComponent('A question from Birdroot') + '&body=' + encodeURIComponent('Hello Turam,\n\n' + question + '\n\nSent from the Birdroot question experience.');
  askEmail.href = emailUrl;
  askEmail.hidden = false;
  window.location.href = emailUrl;
  addAskMessage('Birdroot', 'Your email record is ready. Review the draft in your email app and send it to Turam to start a human-to-human conversation. If it did not open, use the email draft link below.');
  askStatus.textContent = 'Nothing has been sent yet. Your email app handles delivery. If no email app is configured, copy your question and email onebuyen@gmail.com.';
  document.querySelector('.ask-suggestions').hidden = true;
  askQuestion.value = '';
});
askQuestion.addEventListener('input', () => askQuestion.setCustomValidity(''));
