const express = require("express");
const path = require("path");
const dotenv = require("dotenv");
const methodOverride = require("method-override")
const jalankanCronOrder = require("./jobs/updateOrderStatus")

dotenv.config();

const connectDB = require("./config/db");
const sessionMiddleware = require("./config/session");

const app = express();

connectDB();

jalankanCronOrder()

app.use(  
  express.urlencoded({
    extended: true,
  }),
);
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(sessionMiddleware);

// server.js, paling bawah, setelah semua app.use(routes)
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({
    success: false,
    message: err.message || "Terjadi kesalahan server"
  })
})
app.use(methodOverride("_method"))

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/", require("./routes/signup"));
app.use("/", require("./routes/home"));
app.use("/", require("./routes/akun-profile"));
app.use("/", require("./routes/login"));
app.use("/", require("./routes/produk"));
app.use("/", require("./routes/detail-produk"));
app.use("/", require("./routes/dashboard-admin"));
app.use("/", require("./routes/tambah-barang"));
app.use("/", require("./routes/tambah-keranjang"));
app.use("/", require("./routes/keranjang"));
app.use("/", require("./routes/buy"));
app.use("/", require("./routes/pesanan"));
app.use("/", require("./routes/hapus-barang"));
app.use("/", require("./routes/hapus-order"));
app.use("/", require("./routes/update-keranjang"));
app.use("/", require("./routes/detail-pesanan"));
app.use("/api/chat-ai", require("./routes/chat-ai"));


app.use((req, res) => {
  res.status(404).send("Halaman tidak ditemukan.");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
