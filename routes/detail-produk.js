const express = require("express")
const router = express.Router()

const detailProduk = require("../controllers/detail-produk")
const checkAuth = require("../middleware/checkAuth")

router.get("/produk/detail/:id", checkAuth, detailProduk.detailProduk)

module.exports = router