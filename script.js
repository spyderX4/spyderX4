if (ok) {
  showToast(`Copied: ${value}`);
  const isButtonStyle = btn.classList.contains('btn');
  if (isButtonStyle) {
    const originalHTML = btn.dataset.originalHtml || (btn.dataset.originalHtml = btn.innerHTML);
    btn.innerHTML = `${checkIcon}<span>Copied!</span>`;
    btn.dataset.busy = '1';
    setTimeout(() => {
      btn.innerHTML = originalHTML;
      btn.dataset.busy = '0';
    }, 1800);
  }
}