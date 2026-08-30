document.addEventListener('DOMContentLoaded', function () {
  const orderList = document.querySelector('.order-list');
  if (!orderList) return;

  // Placeholder interaksi ringan — misalnya animasi highlight saat kartu diklik,
  // atau bisa dikembangkan untuk fetch detail order via AJAX/modal nantinya.
  orderList.addEventListener('click', function (e) {
    const link = e.target.closest('.order-detail-link');
    if (!link) return;

    // Contoh: bisa ditambah loading state sebelum redirect
    link.textContent = 'Memuat...';
  });
});