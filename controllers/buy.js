const Product = require("../models/Product")
const Order = require("../models/Order")

exports.buy = async (req, res) => {
    const {produkId} = req.params
    const {quantity} = req.body

    const produk = await Product.findOne({_id: produkId})
    produk.jumlah_product = produk.jumlah_product - quantity
    await produk.save()

    // const batasPembatalan = new Date(Date.now() + 24 * 60 * 60 * 1000) // +1 hari
    const batasPembatalan = new Date(Date.now() + 10 * 1000)

    const checkOrder = await Order.findOne({user: req.session.user.id})
    if(!checkOrder){
        await Order.create({
            user: req.session.user.id,
            products: [
                {
                    productId: produk._id,
                    quantity: quantity,
                    status: "menunggu",
                    tanggalPesan: new Date(),
                    batasPembatalan: batasPembatalan
                }
            ]
        })
        return res.redirect(`/produk/detail/${produkId}`)
    }

    checkOrder.products.push({
        productId: produk._id,
        quantity: quantity,
        status: "menunggu",
        tanggalPesan: new Date(),
        batasPembatalan: batasPembatalan
    })
    await checkOrder.save()

    res.redirect(`/produk/detail/${produkId}`)
}