const Product = require("../models/Product")

exports.tambahProduk = async (req, res) => {
  try {
    const { product_name, product_price, jumlah_product, description } = req.body;
    const files = req.files;

    if (Number(product_price) < 0) {
      return res.status(400).send("Harga barang tidak boleh kurang dari 0");
    }

    const images = files.map((file) => ({
      image_name: "/uploads/" + file.filename,
    }));

    await Product.create({
      price: product_price,
      images,
      product_name,
      description,
      jumlah_product,
    });

    return res.redirect("/dashboard-admin");
  } catch (err) {
    console.error("Gagal tambah produk:", err.message);
    return res.status(400).send("Gagal menambahkan barang: " + err.message);
  }
};