(function () {
  const qtyInput = document.getElementById("qtyInput");
  const qtyMinus = document.getElementById("qtyMinus");
  const qtyPlus = document.getElementById("qtyPlus");
  const cartQtyHidden = document.getElementById("cartQtyHidden");
  const buyQtyHidden = document.getElementById("buyQtyHidden");
  const productPrice = document.getElementById("productPrice");

  if (qtyInput) {
    const maxStock = parseInt(qtyInput.max, 10);
    const unitPrice = productPrice
      ? parseFloat(productPrice.dataset.unitPrice)
      : 0;

    function formatRupiah(num) {
      return "Rp" + Number(num).toLocaleString("id-ID");
    }

    function syncHiddenInputs() {
      let val = parseInt(qtyInput.value, 10);
      if (isNaN(val) || val < 1) val = 1;
      if (val > maxStock) val = maxStock;
      qtyInput.value = val;
      if (cartQtyHidden) cartQtyHidden.value = val;
      if (buyQtyHidden) buyQtyHidden.value = val;

      // update harga total = unitPrice * qty
      if (productPrice) {
        productPrice.textContent = formatRupiah(unitPrice * val);
      }
    }

    qtyMinus.addEventListener("click", function () {
      qtyInput.value = (parseInt(qtyInput.value, 10) || 1) - 1;
      syncHiddenInputs();
    });

    qtyPlus.addEventListener("click", function () {
      qtyInput.value = (parseInt(qtyInput.value, 10) || 1) + 1;
      syncHiddenInputs();
    });

    qtyInput.addEventListener("change", syncHiddenInputs);
    syncHiddenInputs();
  }
})();
