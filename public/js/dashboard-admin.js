document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("addProductOverlay");
  const openBtn = document.getElementById("openAddProductBtn");
  const closeBtn = document.getElementById("closeAddProductBtn");
  const cancelBtn = document.getElementById("cancelAddProductBtn");
  const imageList = document.getElementById("imageUploadList");

  const MAX_IMAGES = 5;

  function resetImageList() {
    if (!imageList) return;
    imageList.innerHTML = "";
    imageList.appendChild(createImageRow());
  }

  function createImageRow() {
    const row = document.createElement("div");
    row.className = "image-upload-row";

    const input = document.createElement("input");
    input.type = "file";
    input.name = "images";
    input.accept = "image/*";
    input.className = "image-input";
    input.addEventListener("change", handleImageChange);

    row.appendChild(input);
    return row;
  }

  function handleImageChange(e) {
    const row = e.target.closest(".image-upload-row");
    if (!row) return;

    // hapus tombol/ikon lama di baris ini kalau ada
    const oldBtn = row.querySelector(".image-add-btn, .image-remove-btn");
    if (oldBtn) oldBtn.remove();

    const currentRows = imageList.querySelectorAll(".image-upload-row").length;

    if (e.target.files && e.target.files.length > 0) {
      if (currentRows < MAX_IMAGES) {
        // munculkan ikon tambah baru untuk baris berikutnya
        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "image-add-btn";
        addBtn.setAttribute("aria-label", "Tambah gambar lain");
        addBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 5v14M5 12h14"/></svg>';
        addBtn.addEventListener("click", function () {
          const newRow = createImageRow();
          imageList.appendChild(newRow);
          addBtn.remove();

          const removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "image-remove-btn";
          removeBtn.setAttribute("aria-label", "Hapus gambar");
          removeBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18M6 6l12 12"/></svg>';
          removeBtn.addEventListener("click", function () {
            row.remove();
          });
          row.appendChild(removeBtn);
        });
        row.appendChild(addBtn);
      }
    }
  }

  if (imageList) {
    imageList.querySelectorAll(".image-input").forEach(function (input) {
      input.addEventListener("change", handleImageChange);
    });
  }

  if (!overlay || !openBtn) return;

  function openModal() {
    overlay.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay.hidden = true;
    document.body.style.overflow = "";
    resetImageList();
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) closeModal();
  });
});