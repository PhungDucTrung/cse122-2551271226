const toggleBtn = document.getElementById('toggleTheme');
const statusText = document.getElementById('statusText');

function updateStatusText() {
  const isDark = document.body.classList.contains('toi');
  toggleBtn.setAttribute('aria-pressed', String(isDark));

  if (isDark) {
    statusText.textContent = 'Đây là giao diện ở chế độ TỐI (đang bật).';
  } else {
    statusText.textContent = 'Đây là giao diện ở chế độ SÁNG (đang bật).';
  }
}

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('toi');
  updateStatusText();
});