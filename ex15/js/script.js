const oPhepTinh = document.getElementById('phep-tinh');
const oKetQua = document.getElementById('ket-qua');
const cacNut = document.querySelectorAll('.nut');

let phepTinh = '';
let daTinh = false;

function laPhepTinh(kyTu) {
  return '+−×÷%'.indexOf(kyTu) !== -1;
}

function kyTuCuoi() {
  return phepTinh.slice(-1);
}

function demNgoac(kyTu) {
  let dem = 0;
  for (let i = 0; i < phepTinh.length; i++) {
    if (phepTinh[i] === kyTu) dem++;
  }
  return dem;
}

function soDangNhap() {
  const khop = phepTinh.match(/[0-9.]+$/);
  return khop ? khop[0] : '';
}

function hienThi() {
  oPhepTinh.textContent = phepTinh;
}

function batDauBieuThucMoi() {
  phepTinh = '';
  daTinh = false;
  oKetQua.textContent = '0';
}

function themSo(kyTu) {
  if (daTinh) batDauBieuThucMoi();

  const cuoi = kyTuCuoi();
  if (kyTu === '.') {
    if (soDangNhap().indexOf('.') !== -1) return;
    if (cuoi === ')') phepTinh += ' × 0.';
    else if (!/[0-9]/.test(cuoi)) phepTinh += '0.';
    else phepTinh += '.';
  } else {
    if (cuoi === ')') phepTinh += ' × ';
    phepTinh += kyTu;
  }
  hienThi();
}

function themPhepTinh(kyTu) {
  if (daTinh) {
    phepTinh = oKetQua.textContent === 'Lỗi' ? '' : oKetQua.textContent;
    daTinh = false;
  }

  let chuoi = phepTinh.replace(/\s+$/, '');
  const cuoi = chuoi.slice(-1);

  if (cuoi === '(') {
    if (kyTu === '−') {
      phepTinh = chuoi + '−';
      hienThi();
    }
    return;
  }

  while (chuoi !== '' && laPhepTinh(chuoi.slice(-1))) {
    chuoi = chuoi.slice(0, -1).replace(/\s+$/, '');
  }

  if (chuoi === '') {
    if (kyTu === '−') {
      phepTinh = '−';
      hienThi();
    }
    return;
  }

  phepTinh = chuoi + ' ' + kyTu + ' ';
  hienThi();
}

function themNgoac() {
  if (daTinh) batDauBieuThucMoi();

  const cuoi = kyTuCuoi();
  const mo = demNgoac('(');
  const dong = demNgoac(')');

  if (mo > dong && /[0-9.)]$/.test(cuoi)) {
    phepTinh += ')';
  } else if (/[0-9.)]$/.test(cuoi)) {
    phepTinh = phepTinh.replace(/\s+$/, '') + ' × (';
  } else {
    phepTinh += '(';
  }
  hienThi();
}

function tachToken(chuoi) {
  const token = [];
  let i = 0;
  while (i < chuoi.length) {
    const kyTu = chuoi[i];
    if (kyTu === ' ') {
      i++;
    } else if (/[0-9.]/.test(kyTu)) {
      let so = '';
      while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) {
        so += chuoi[i];
        i++;
      }
      const giaTri = Number(so);
      if (so === '' || isNaN(giaTri)) throw new Error('Biểu thức không hợp lệ');
      token.push(giaTri);
    } else if ('+-*/%()'.indexOf(kyTu) !== -1) {
      token.push(kyTu);
      i++;
    } else {
      throw new Error('Biểu thức không hợp lệ');
    }
  }
  return token;
}

function tinhBieuThuc(chuoi) {
  const token = tachToken(chuoi);
  let viTri = 0;

  function xem() {
    return token[viTri];
  }

  function doc() {
    return token[viTri++];
  }

  function congTru() {
    let giaTri = nhanChia();
    while (xem() === '+' || xem() === '-') {
      const phep = doc();
      const phai = nhanChia();
      giaTri = phep === '+' ? giaTri + phai : giaTri - phai;
    }
    return giaTri;
  }

  function nhanChia() {
    let giaTri = donVi();
    while (xem() === '*' || xem() === '/' || xem() === '%') {
      const phep = doc();
      const phai = donVi();
      if (phep === '*') giaTri *= phai;
      else if (phep === '/') giaTri /= phai;
      else giaTri %= phai;
    }
    return giaTri;
  }

  function donVi() {
    if (xem() === '-') {
      doc();
      return -donVi();
    }
    if (xem() === '+') {
      doc();
      return donVi();
    }
    if (xem() === '(') {
      doc();
      const giaTri = congTru();
      if (doc() !== ')') throw new Error('Biểu thức không hợp lệ');
      return giaTri;
    }
    const giaTri = xem();
    if (typeof giaTri !== 'number') throw new Error('Biểu thức không hợp lệ');
    doc();
    return giaTri;
  }

  const ketQua = congTru();
  if (viTri !== token.length) throw new Error('Biểu thức không hợp lệ');
  if (!isFinite(ketQua)) throw new Error('Không tính được');
  return ketQua;
}

function dinhDang(so) {
  return String(parseFloat(so.toFixed(10)));
}

function tinhKetQua() {
  if (phepTinh.trim() === '') return;

  const chuoi = phepTinh
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/\s+/g, '');

  try {
    oKetQua.textContent = dinhDang(tinhBieuThuc(chuoi));
  } catch (loi) {
    oKetQua.textContent = 'Lỗi';
  }
  daTinh = true;
}

function xoaManHinh() {
  phepTinh = '';
  daTinh = false;
  oPhepTinh.textContent = '';
  oKetQua.textContent = '0';
}

cacNut.forEach(function (nut) {
  nut.addEventListener('click', function () {
    const loai = nut.dataset.loai;
    const giaTri = nut.dataset.giaTri;

    if (loai === 'so') themSo(giaTri);
    else if (loai === 'phep-tinh') themPhepTinh(giaTri);
    else if (loai === 'ngoac') themNgoac();
    else if (loai === 'xoa') xoaManHinh();
    else if (loai === 'bang') tinhKetQua();
  });
});
