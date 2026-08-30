const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler'); // sesuaikan kalau nama/lokasi beda

// PATCH /keranjang/update/:itemId
router.patch('/keranjang/update/:itemId', asyncHandler(async (req, res) => {
  const userId = req.session.user.id; // ganti ke req.user._id kalau pakai passport
  const { itemId } = req.params;
  const { quantity } = req.body;

  if (!quantity || quantity < 1) {
    return res.status(400).json({ message: 'Jumlah tidak valid' });
  }

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    return res.status(404).json({ message: 'Keranjang tidak ditemukan' });
  }

  const item = cart.products.id(itemId); // cari sub-dokumen berdasarkan _id
  if (!item) {
    return res.status(404).json({ message: 'Item tidak ditemukan di keranjang' });
  }

  // validasi stok di server (jangan cuma andalkan frontend)
  const product = await Product.findById(item.productId);
  if (!product) {
    return res.status(404).json({ message: 'Produk tidak ditemukan' });
  }
  if (quantity > product.jumlah_product) {
    return res.status(400).json({ message: 'Stok tidak mencukupi' });
  }

  item.quantity = quantity;
  await cart.save();

  res.json({ message: 'Jumlah berhasil diperbarui', quantity: item.quantity });
}));

// DELETE /keranjang/remove/:itemId
router.delete('/keranjang/remove/:itemId', asyncHandler(async (req, res) => {
  const userId = req.session.user.id; // ganti ke req.user._id kalau pakai passport
  const { itemId } = req.params;

  const cart = await Cart.findOne({ user: userId });
  if (!cart) {
    return res.status(404).json({ message: 'Keranjang tidak ditemukan' });
  }

  const item = cart.products.id(itemId);
  if (!item) {
    return res.status(404).json({ message: 'Item tidak ditemukan di keranjang' });
  }

  item.deleteOne(); // hapus sub-dokumen dari array
  await cart.save();

  res.json({ message: 'Item berhasil dihapus' });
}));

module.exports = router;