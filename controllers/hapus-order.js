const Order = require("../models/Order")

exports.hapusOrder = async (req, res) => {
  const { orderId, itemId } = req.params

  const order = await Order.findById(orderId)

  if (!order) {
    return res.status(404).json({ message: "Pesanan tidak ditemukan" })
  }

  // Hapus item dari array products
  order.products = order.products.filter(
    (item) => item._id.toString() !== itemId
  )

  if (order.products.length === 0) {
    // kalau semua item habis, hapus order-nya sekalian
    await Order.findByIdAndDelete(orderId)
  } else {
    await order.save()
  }

  res.redirect("/pesanan")
} 