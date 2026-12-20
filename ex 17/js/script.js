const form = document.getElementById('registerForm');
const fullnameInput = document.getElementById('fullname');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

const fullnameTb = document.getElementById('fullnameTb');
const emailTb = document.getElementById('emailTb');
const passwordTb = document.getElementById('passwordTb');
const confirmPasswordTb = document.getElementById('confirmPasswordTb');
const formStatus = document.getElementById('formStatus');

// Hàm cập nhật giao diện hợp lệ / lỗi cho từng ô
function setStatus(input, msgEl, isValid, message) {
  input.classList.remove('ok', 'loi');
  msgEl.classList.remove('ok', 'loi');

  if (isValid) {
    input.classList.add('ok');
    msgEl.classList.add('ok');
    msgEl.textContent = '✓ Hợp lệ';
  } else {
    input.classList.add('loi');
    msgEl.classList.add('loi');
    msgEl.textContent = '✗ ' + message;
  }
}

// 1. Kiểm tra Họ và tên
function validateFullname() {
  const value = fullnameInput.value.trim();
  if (value === '') {
    setStatus(fullnameInput, fullnameTb, false, 'Họ và tên không được để trống');
    return false;
  }
  if (value.length < 2) {
    setStatus(fullnameInput, fullnameTb, false, 'Họ và tên phải có tối thiểu 2 ký tự');
    return false;
  }
  setStatus(fullnameInput, fullnameTb, true);
  return true;
}

// 2. Kiểm tra Email
function validateEmail() {
  const value = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value === '') {
    setStatus(emailInput, emailTb, false, 'Email không được để trống');
    return false;
  }
  if (!value.includes('@')) {
    setStatus(emailInput, emailTb, false, 'Email không hợp lệ (thiếu ký tự @)');
    return false;
  }
  const parts = value.split('@');
  if (!parts[1] || !parts[1].includes('.')) {
    setStatus(emailInput, emailTb, false, 'Email không hợp lệ (thiếu tên miền)');
    return false;
  }
  if (!emailRegex.test(value)) {
    setStatus(emailInput, emailTb, false, 'Email không đúng định dạng');
    return false;
  }
  setStatus(emailInput, emailTb, true);
  return true;
}

// 3. Kiểm tra Mật khẩu
function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 6) {
    setStatus(passwordInput, passwordTb, false, 'Mật khẩu phải có ít nhất 6 ký tự');
    return false;
  }
  setStatus(passwordInput, passwordTb, true);
  return true;
}

// 4. Kiểm tra Xác nhận mật khẩu
function validateConfirmPassword() {
  const value = confirmPasswordInput.value;
  const passwordValue = passwordInput.value;

  if (value === '') {
    setStatus(confirmPasswordInput, confirmPasswordTb, false, 'Vui lòng xác nhận mật khẩu');
    return false;
  }
  if (value !== passwordValue) {
    setStatus(confirmPasswordInput, confirmPasswordTb, false, 'Mật khẩu xác nhận không khớp');
    return false;
  }
  setStatus(confirmPasswordInput, confirmPasswordTb, true);
  return true;
}

// Kiểm tra trực tiếp khi người dùng gõ (input event)
fullnameInput.addEventListener('input', validateFullname);
emailInput.addEventListener('input', validateEmail);
passwordInput.addEventListener('input', () => {
  validatePassword();
  // Nếu ô xác nhận mật khẩu đã có dữ liệu thì đối chiếu lại ngay
  if (confirmPasswordInput.value !== '') {
    validateConfirmPassword();
  }
});
confirmPasswordInput.addEventListener('input', validateConfirmPassword);

// Kiểm tra toàn bộ khi bấm nút Đăng ký
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isFullnameValid = validateFullname();
  const isEmailValid = validateEmail();
  const isPasswordValid = validatePassword();
  const isConfirmValid = validateConfirmPassword();

  if (isFullnameValid && isEmailValid && isPasswordValid && isConfirmValid) {
    formStatus.className = 'tb-chung ok';
    formStatus.textContent = '✓ Đăng ký tài khoản thành công!';
  } else {
    formStatus.className = 'tb-chung';
    formStatus.textContent = '';
  }
});