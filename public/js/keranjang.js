document.addEventListener('DOMContentLoaded', function () {
  const cartItems = document.getElementById('cartItems');
  if (!cartItems) return;

  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryTotal = document.getElementById('summaryTotal');

  function formatRupiah(num) {
    return num.toLocaleString('id-ID');
  }

  function recalcSummary() {
    let total = 0;
    document.querySelectorAll('.cart-item').forEach(function (row) {
      const price = parseInt(row.dataset.price, 10) || 0;
      const qtyEl = row.querySelector('.qty-value');
      const qty = parseInt(qtyEl.textContent, 10) || 0;
      const lineSubtotal = price * qty;

      const subtotalEl = row.querySelector('.item-subtotal');
      if (subtotalEl) subtotalEl.textContent = formatRupiah(lineSubtotal);

      total += lineSubtotal;
    });

    if (summarySubtotal) summarySubtotal.textContent = formatRupiah(total);
    if (summaryTotal) summaryTotal.textContent = formatRupiah(total);

    // update badge cart count di header, kalau ada
    const badge = document.querySelector('.cart-count, [data-cart-count]');
    const totalQty = Array.from(document.querySelectorAll('.qty-value'))
      .reduce((sum, el) => sum + (parseInt(el.textContent, 10) || 0), 0);
    if (badge) badge.textContent = totalQty;

    // kalau semua item terhapus, reload biar tampil empty state
    if (document.querySelectorAll('.cart-item').length === 0) {
      window.location.reload();
    }
  }

  async function updateQuantity(itemId, newQty) {
    try {
      const res = await fetch(`/keranjang/update/${itemId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: newQty })
      });
      if (!res.ok) throw new Error('Gagal update jumlah');
      return true;
    } catch (err) {
      console.error(err);
      alert('Gagal memperbarui jumlah produk. Coba lagi.');
      return false;
    }
  }

  async function removeItem(itemId) {
    try {
      const res = await fetch(`/keranjang/remove/${itemId}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Gagal menghapus item');
      return true;
    } catch (err) {
      console.error(err);
      alert('Gagal menghapus produk. Coba lagi.');
      return false;
    }
  }

  cartItems.addEventListener('click', async function (e) {
    const row = e.target.closest('.cart-item');
    if (!row) return;
    const itemId = row.dataset.itemId;
    const stock = parseInt(row.dataset.stock, 10) || 0;
    const qtyEl = row.querySelector('.qty-value');
    let qty = parseInt(qtyEl.textContent, 10) || 1;

    // tombol tambah
    if (e.target.closest('.qty-plus')) {
      if (qty >= stock) return;
      const newQty = qty + 1;
      const ok = await updateQuantity(itemId, newQty);
      if (ok) {
        qtyEl.textContent = newQty;
        recalcSummary();
      }
    }

    // tombol kurang
    if (e.target.closest('.qty-minus')) {
      if (qty <= 1) return;
      const newQty = qty - 1;
      const ok = await updateQuantity(itemId, newQty);
      if (ok) {
        qtyEl.textContent = newQty;
        recalcSummary();
      }
    }

    // tombol hapus
    if (e.target.closest('.remove-btn')) {
      if (!confirm('Hapus produk ini dari keranjang?')) return;
      const ok = await removeItem(itemId);
      if (ok) {
        row.remove();
        recalcSummary();
      }
    }
  });

  // hitung summary saat halaman pertama kali dibuka
  recalcSummary();
});