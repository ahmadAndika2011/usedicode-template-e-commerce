const Order = require("../models/Order");
const User = require("../models/User");
const Product = require("../models/Product");

exports.detailPesanan = async (req, res) => {
    const {userId} = req.params

    const user = await User.findOne({_id: userId})
    const order = await Order.findOne({user: userId})

    const products = order.products
    const listProduct = await Promise.all(
        products.map(async (p) => {
            return await Product.findOne({_id: p.productId})
        })
    )

    res.render("detail-pesanan", {user, order, listProduct})
    // res.json([user, order, listProduct])
}