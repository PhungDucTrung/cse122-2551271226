const formLich = document.getElementById('formlich');
const oNgay = document.getElementById('ngay');
const oThang = document.getElementById('thang');
const oNam = document.getElementById('nam');

const hienThiNam = document.getElementById('nam-hien-thi');
const hienThiThang = document.getElementById('thang-hien-thi');
const hienThiNgay = document.getElementById('ngay-hien-thi');
const hienThiThu = document.getElementById('thu-hien-thi');
const dongChao = document.getElementById('loi-chao');

const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function inLich() {
  const ngay = parseInt(oNgay.value, 10);
  const thang = parseInt(oThang.value, 10);
  const nam = parseInt(oNam.value, 10);

  if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
    return;
  }

  const ngayDuocChon = new Date(nam, thang - 1, ngay);

  hienThiNam.textContent = String(ngayDuocChon.getFullYear());
  hienThiThang.textContent = 'Tháng ' + (ngayDuocChon.getMonth() + 1);
  hienThiNgay.textContent = String(ngayDuocChon.getDate());
  hienThiThu.textContent = dinhDangThu.format(ngayDuocChon);
}

function capNhatLoiChao() {
  const gio = new Date().getHours();
  let loiChao = 'Chào buổi sáng!';

  if (gio >= 18) {
    loiChao = 'Chào buổi tối!';
  } else if (gio >= 12) {
    loiChao = 'Chào buổi chiều!';
  }

  dongChao.textContent = loiChao;
}

formLich.addEventListener('submit', function (event) {
  event.preventDefault();
  inLich();
});

inLich();
capNhatLoiChao();
