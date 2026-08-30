const express = require("express")
const router = express.Router()

const pesanan = require("../controllers/pesanan")

router.get("/pesanan", pesanan.pesanan)

module.exports = router