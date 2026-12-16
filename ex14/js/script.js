const kyQuan = [
  {
    ten: 'Vịnh Hạ Long',
    anh: 'images/1-vinh-ha-long.jpg',
    moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.'
  },
  {
    ten: 'Hang Sơn Đoòng',
    anh: 'images/2-son-doong.jpg',
    moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.'
  },
  {
    ten: 'Thác Bản Giốc',
    anh: 'images/3-thac-ban-gioc.jpg',
    moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.'
  },
  {
    ten: 'Fansipan',
    anh: 'images/4-fansipan.jpg',
    moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.'
  },
  {
    ten: 'Đồng bằng sông Cửu Long',
    anh: 'images/5-mekong.jpg',
    moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.'
  },
  {
    ten: 'Động Phong Nha',
    anh: 'images/6-phongnha.jpg',
    moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.'
  }
];

const luoiKyQuan = document.getElementById('luoiky-quan');

kyQuan.forEach(function (kyQuanItem, chiSo) {
  const the = document.createElement('article');
  the.className = 'the';

  const anh = document.createElement('img');
  anh.src = kyQuanItem.anh;
  anh.alt = kyQuanItem.ten;

  const tieuDe = document.createElement('h2');
  tieuDe.textContent = (chiSo + 1) + '. ' + kyQuanItem.ten;

  const moTa = document.createElement('p');
  moTa.textContent = kyQuanItem.moTa;

  the.appendChild(anh);
  the.appendChild(tieuDe);
  the.appendChild(moTa);
  luoiKyQuan.appendChild(the);
});
