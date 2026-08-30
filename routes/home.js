const express = require("express");
const router = express.Router();

const home = require("../controllers/home")

// const products = [
//   {
//     _id: "670f1a2b3c4d5e6f7a8b9c01",
//     images: [
//       { image_name: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=800&auto=format&fit=crop" }
//     ],
//     product_name: "Set Mangkuk Keramik Bumi",
//     description: "Set tiga mangkuk keramik buatan tangan dengan glasir warna tanah, cocok untuk hidangan sehari-hari maupun sajian tamu.",
//     jumlah_product: 24,
//   },
//   {
//     _id: "670f1a2b3c4d5e6f7a8b9c02",
//     images: [
//       { image_name: "https://images.unsplash.com/photo-1600166898405-da9535204843?q=80&w=800&auto=format&fit=crop" }
//     ],
//     product_name: "Taplak Linen Alami",
//     description: "Taplak meja berbahan linen 100% tanpa pewarna sintetis, tekstur ringan dan mudah dirawat.",
//     jumlah_product: 12,
//   },
//   {
//     _id: "670f1a2b3c4d5e6f7a8b9c03",
//     images: [
//       { image_name: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=800&auto=format&fit=crop" }
//     ],
//     product_name: "Lampu Meja Rotan",
//     description: "Lampu meja dengan rangka rotan anyaman tangan, memberi cahaya hangat yang lembut untuk ruang baca.",
//     jumlah_product: 0,
//   },
//   {
//     _id: "670f1a2b3c4d5e6f7a8b9c04",
//     images: [
//       { image_name: "https://images.unsplash.com/photo-1523419409543-a5e549c1faa8?q=80&w=800&auto=format&fit=crop" }
//     ],
//     product_name: "jaket rotan",
//     description: "Keranjang serbaguna dari anyaman bambu untuk menyimpan barang rumah tangga atau sebagai dekorasi rak.",
//     jumlah_product: 8,
//   },
// ];

router.get("/", home.home);

module.exports = router;
