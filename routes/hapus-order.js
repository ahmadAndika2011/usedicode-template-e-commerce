const express = require("express")
const router = express.Router()

const hapusOrder = require("../controllers/hapus-order")
const checkAuth = require("../middleware/checkAuth")

router.post("/delete-order/:orderId/:itemId", checkAuth, hapusOrder.hapusOrder)

module.exports = router