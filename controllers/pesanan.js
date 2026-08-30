const Order = require("../models/Order")

exports.pesanan = async (req, res) => {
    const orders = await Order.find({ user: req.session.user.id })
        .populate("products.productId")
        .sort({ createdAt: -1 });
    console.log(orders);

    res.render("pesanan", {orders, user: req.session.user || null})
}