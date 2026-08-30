const express = require("express")
const router = express.Router()

const hapusBarang = require("../controllers/hapus-barang")
const checkAuth = require("../middleware/checkAuth")

router.delete("/delete-product/:id", checkAuth, hapusBarang.hapusBarang)

module.exports = router