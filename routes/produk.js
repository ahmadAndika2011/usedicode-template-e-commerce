const express = require("express");
const router = express.Router();

const produk = require("../controllers/produk")
const checkAuth = require("../middleware/checkAuth")

router.get("/produk", checkAuth, produk.produk);

module.exports = router;