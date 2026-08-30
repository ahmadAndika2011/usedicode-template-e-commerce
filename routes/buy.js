const express = require("express")
const router = express.Router()

const buy = require("../controllers/buy")
const checkAuth = require("../middleware/checkAuth")

router.post("/produk/buy/:produkId", checkAuth, buy.buy)

module.exports = router