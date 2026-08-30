const express = require("express")
const router = require("router")

const batalOrder = require("../controllers/batal-order")

router.post("/pesanan/batalkan/:orderId/:productItemId", checkAuth, batalOrder.batalkanPesanan)