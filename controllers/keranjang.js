const Cart = require("../models/Cart")

exports.keranjang = async (req, res) => {
    const cart = await Cart.findOne({user: req.session.user.id}).populate("products.productId");

    console.log(cart)

    res.render("keranjang", {cart, user: req.session.user || null})
}