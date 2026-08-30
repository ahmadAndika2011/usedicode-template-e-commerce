const express = require('express');
const router = express.Router();

const asyncHandler = require('../utils/asyncHandler');
const updateKeranjang = require("../controllers/update-keranjang")

// PATCH /keranjang/update/:itemId
router.patch('/keranjang/update/:itemId', asyncHandler(updateKeranjang.update));

// DELETE /keranjang/remove/:itemId
router.delete('/keranjang/remove/:itemId', asyncHandler(updateKeranjang.delete));

module.exports = router;