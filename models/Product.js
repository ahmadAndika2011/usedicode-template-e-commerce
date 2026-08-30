const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  price: {
    type: Number,
    required: true
  },
  images: [
    {
      image_name: {
        type: String,
        required: true
      }
    }
  ],
  product_name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  jumlah_product: {
    type: Number,
    required: true
  }
});

module.exports = mongoose.model("Product", productSchema);