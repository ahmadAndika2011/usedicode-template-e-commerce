const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  products: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
      quantity: {
        type: Number,
        default: 1,
      },
      status: {
        type: String,
        enum: ["menunggu", "diproses", "dikirim", "dibatalkan"],
        default: "menunggu",
      },
      tanggalPesan: {
        type: Date,
        default: Date.now,
      },
      batasPembatalan: {
        type: Date,
      },
    },
  ],
});

module.exports = mongoose.model("Order", orderSchema)
