const express = require("express")
const router = express.Router()

const keranjang = require("../controllers/keranjang")

router.get("/keranjang", keranjang.keranjang)

module.exports = router