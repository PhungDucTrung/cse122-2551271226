const form = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    ketQua.classList.add('d-none');
    form.reportValidity();
    return;
  }

  const hoTen = document.getElementById('hoTen').value.trim();
  const maSv = document.getElementById('maSv').value.trim();
  const lop = document.getElementById('lop').value;
  const kyNangEl = form.querySelector('input[name="kn"]:checked');
  const kyNang = kyNangEl ? kyNangEl.value : '';

  ketQua.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
  ketQua.classList.remove('d-none');
});

form.addEventListener('reset', () => {
  ketQua.classList.add('d-none');
  ketQua.textContent = '';
});