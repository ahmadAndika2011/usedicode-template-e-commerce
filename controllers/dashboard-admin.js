const User = require("../models/User")
const Product = require("../models/Product")
const Order = require("../models/Order")

exports.dashboardAdmin = async (req, res) => {
    const userLogin = req.session.user || null
    if(userLogin !== null){
        if(userLogin.role !== "admin"){
            console.log("Anda Bukan Admin")
            return res.redirect("/")
        }

        const produk = await Product.find({})
        const pelanggan = await User.find({role: "user"})

        const ordersRaw = await Order.find({"products.status": "diproses"})
            .populate("user")
            .populate("products.productId")
            .sort({ createdAt: -1 })

        // Filter supaya cuma item yang statusnya "diproses" yang dikirim ke view
        const orders = ordersRaw.map(order => {
            return {
                ...order.toObject(),
                products: order.products.filter(item => item.status === "diproses")
            }
        })

        return res.render("dashboard-admin", {produk, user: userLogin, pelanggan, orders})
    }

    console.log("Silahkan Login")
    return res.redirect("/")
}