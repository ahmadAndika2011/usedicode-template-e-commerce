const Product = require("../models/Product")
const fs = require("fs")
const path = require("path")

exports.hapusBarang = async (req, res) => {
  const {id} = req.params

  const deletedProduct = await Product.findByIdAndDelete(id)

  if (!deletedProduct) {
    return res.status(404).json({ message: "Pesanan tidak ditemukan" })
  }

  // hapus file gambar dari public/uploads
  if (deletedProduct.images && deletedProduct.images.length > 0) {
    deletedProduct.images.forEach((img) => {
      const filePath = path.join(__dirname, "..", "public", img.image_name)
      fs.unlink(filePath, (err) => {
        if (err) {
          console.log("Gagal hapus file:", filePath, err.message)
        } else {
          console.log("Berhasil hapus file:", filePath)
        }
      })
    })
  }

  res.redirect("/dashboard-admin")
}