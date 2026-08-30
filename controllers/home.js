const Product = require("../models/Product")

exports.home = async (req, res) => {
    console.log(req.session.user || null)
    const products = await Product.find({})
    res.render("home", {
        title: "FORME — Barang Rumah & Gaya Hidup Minimalis",
        cartCount: 2,
        products: products,
        user: req.session.user || null
    })
}