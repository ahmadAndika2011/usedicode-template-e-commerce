const express = require("express");
const router = express.Router();

const detailPesanan = require("../controllers/detail-pesanan")

router.get("/detail-pesanan/:userId", detailPesanan.detailPesanan)

module.exports = router