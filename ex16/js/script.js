const congViec = [
  { ten: 'Đọc chương HTML5 cơ bản', done: true },
  { ten: 'Làm bài tập CSS Grid', done: false },
  { ten: 'Quay video OBS nộp bài', done: false }
];

const bieuMau = document.getElementById('thanh-nhap');
const oNhap = document.getElementById('o-nhap');
const danhSach = document.getElementById('danh-sach');
const chanTrang = document.getElementById('chan-trang');

function capNhatChanTrang() {
  const chuaHoanThanh = congViec.filter(viec => !viec.done).length;
  chanTrang.textContent = 'Còn ' + chuaHoanThanh + ' việc chưa hoàn thành';
}

function hienThi() {
  danhSach.textContent = '';

  congViec.forEach((viec, chiSo) => {
    const li = document.createElement('li');
    if (viec.done) {
      li.classList.add('done');
    }

    const oKiem = document.createElement('span');
    oKiem.className = 'o-kiem';

    const tenViec = document.createElement('span');
    tenViec.className = 'ten-viec';
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement('button');
    nutXoa.className = 'nut-xoa';
    nutXoa.type = 'button';
    nutXoa.textContent = 'Xoá';

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);

    li.addEventListener('click', () => {
      congViec[chiSo].done = !congViec[chiSo].done;
      hienThi();
    });

    nutXoa.addEventListener('click', suKien => {
      suKien.stopPropagation();
      congViec.splice(chiSo, 1);
      hienThi();
    });

    danhSach.appendChild(li);
  });

  capNhatChanTrang();
}

bieuMau.addEventListener('submit', suKien => {
  suKien.preventDefault();

  const ten = oNhap.value.trim();
  if (ten === '') {
    return;
  }

  congViec.push({ ten: ten, done: false });
  oNhap.value = '';
  hienThi();
});

hienThi();
