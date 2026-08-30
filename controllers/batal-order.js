const Order = require("../models/Order")
const Product = require("../models/Product")

exports.batalkanPesanan = async (req, res) => {
    const { orderId, productItemId } = req.params

    const order = await Order.findOne({ _id: orderId, user: req.session.user.id })
    if (!order) return res.status(404).send("Order tidak ditemukan")

    const item = order.products.id(productItemId)
    if (!item) return res.status(404).send("Item tidak ditemukan")

    if (item.status !== "menunggu") {
        return res.status(400).send("Pesanan sudah diproses, tidak bisa dibatalkan")
    }

    // Kembalikan stok produk
    const produk = await Product.findOne({ _id: item.productId })
    if (produk) {
        produk.jumlah_product += item.quantity
        await produk.save()
    }

    item.status = "dibatalkan"
    await order.save()

    res.redirect("/pesanan")
}