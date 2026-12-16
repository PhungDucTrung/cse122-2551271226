const anhGioChuc = document.getElementById('gio-chuc');
const anhGioDon = document.getElementById('gio-don');
const anhPhutChuc = document.getElementById('phut-chuc');
const anhPhutDon = document.getElementById('phut-don');
const anhGiayChuc = document.getElementById('giay-chuc');
const anhGiayDon = document.getElementById('giay-don');
const anhHaiCham = document.querySelectorAll('.hai-cham');
const dongChao = document.getElementById('loi-chao');

function tachChuSo(n) {
  return [Math.floor(n / 10), n % 10];
}

function datChuSo(anh, chuSo) {
  anh.src = 'images/0' + chuSo + '.gif';
}

function loiChaoTheoGio(gio) {
  if (gio >= 18) {
    return 'Chào buổi tối';
  }
  if (gio >= 12) {
    return 'Chào buổi chiều';
  }
  return 'Chào buổi sáng';
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  const chuSoGio = tachChuSo(gio);
  const chuSoPhut = tachChuSo(phut);
  const chuSoGiay = tachChuSo(giay);

  datChuSo(anhGioChuc, chuSoGio[0]);
  datChuSo(anhGioDon, chuSoGio[1]);
  datChuSo(anhPhutChuc, chuSoPhut[0]);
  datChuSo(anhPhutDon, chuSoPhut[1]);
  datChuSo(anhGiayChuc, chuSoGiay[0]);
  datChuSo(anhGiayDon, chuSoGiay[1]);

  const hienHaiCham = giay % 2 === 0;
  anhHaiCham.forEach(function (anh) {
    anh.style.visibility = hienHaiCham ? 'visible' : 'hidden';
  });

  dongChao.textContent = loiChaoTheoGio(gio);
}

capNhat();
setInterval(capNhat, 1000);
