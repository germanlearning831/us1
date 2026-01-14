function formatTime(totalSeconds){
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
}

function initCommon(durationSeconds = 25 * 60){
  const display = document.getElementById('timer-display');
  if (!display) return;

  let remaining = durationSeconds;
  display.textContent = formatTime(remaining);

  window.__timerInterval && clearInterval(window.__timerInterval);
  window.__timerInterval = setInterval(() => {
    remaining = Math.max(0, remaining - 1);
    display.textContent = formatTime(remaining);
    if (remaining === 0) {
      clearInterval(window.__timerInterval);
    }
  }, 1000);
}

function showFeedback(selectId, feedbackId, isCorrect, correctValue){
  const feedback = document.getElementById(feedbackId);
  const select = document.getElementById(selectId);

  if (!feedback) return;

  feedback.classList.remove('good','bad');
  if (isCorrect){
    feedback.classList.add('good');
    feedback.textContent = '✓';
  } else {
    feedback.classList.add('bad');
    feedback.textContent = correctValue ? `✗ (richtig: ${correctValue})` : '✗';
  }

  if (select){
    select.style.borderColor = isCorrect ? 'var(--good)' : 'var(--bad)';
  }
}

function showYNFeedback(feedbackId, isCorrect, correctValue){
  const feedback = document.getElementById(feedbackId);
  if (!feedback) return;

  feedback.classList.remove('good','bad');
  if (isCorrect){
    feedback.classList.add('good');
    feedback.textContent = '✓';
  } else {
    feedback.classList.add('bad');
    const correctText = (correctValue === true) ? 'JA' : 'NEIN';
    feedback.textContent = `✗ (richtig: ${correctText})`;
  }
}

function showResultModal(score, total, title){
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('result-modal');
  const modalTitle = document.getElementById('modal-title');

  if (modalTitle) modalTitle.textContent = title || 'Ergebnis';
  if (overlay) overlay.style.display = 'block';
  if (modal) modal.style.display = 'block';

  const adminScore = document.getElementById('admin-score');
  const scoreText = document.getElementById('score-text');
  const params = new URLSearchParams(window.location.search);
  const isAdmin = params.get('admin') === '1';
  if (adminScore) adminScore.style.display = isAdmin ? 'block' : 'none';
  if (scoreText && isAdmin) scoreText.textContent = `Score: ${score}/${total}`;
}

function closeModal(){
  const overlay = document.getElementById('modal-overlay');
  const modal = document.getElementById('result-modal');
  if (overlay) overlay.style.display = 'none';
  if (modal) modal.style.display = 'none';
}

// Warn user before leaving the page
window.addEventListener('beforeunload', function(e) {
  e.preventDefault();
  e.returnValue = '';
  return '';
});
