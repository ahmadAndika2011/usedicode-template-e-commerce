const express = require("express")
const router = express.Router()

const tambahKeranjang = require("../controllers/tambah-keranjang")

router.post("/produk/tambah-keranjang/:produkId", tambahKeranjang.tambahKeranjang)

module.exports = router