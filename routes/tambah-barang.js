const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const tambahBarang = require("../controllers/tambah-barang")
const uploadImage = require("../middleware/upload-image")

router.post("/tambah-barang", uploadImage.upload.array("images") ,tambahBarang.tambahProduk);

module.exports = router;
