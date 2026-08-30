const Product = require("../models/Product")

exports.detailProduk = async (req, res) => {
    const produk = await Product.findOne({_id: req.params.id})

    res.render("detail-produk", {produk, user: req.session.user || null})
}