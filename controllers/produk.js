const Product = require("../models/Product")

exports.produk = async (req, res) => {
  try {
    const query = req.query.q;
    let resultProduk;

    if (query) {
      resultProduk = await Product.find({
        product_name: { $regex: query.trim(), $options: "i" }
      });
    } else {
      resultProduk = await Product.find({});
    }

    res.render("produk", {
      resultProduk,
      query,
      user: req.session.user || null
    });
  } catch (err) {
    console.log(err);
    res.render("produk", {
      resultProduk: [],
      query: req.query.q,
      user: req.session.user || null
    });
  }
}




