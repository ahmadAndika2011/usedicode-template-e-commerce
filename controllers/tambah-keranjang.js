const Product = require("../models/Product")
const Cart = require("../models/Cart")
const asyncHandler = require("../utils/asyncHandler")

exports.tambahKeranjang = asyncHandler(async (req, res) => {
    const {produkId} = req.params
    const {quantity} = req.body
    
    const produk = await Product.findOne({_id: produkId})
    console.log(produk)

    const checkCart = await Cart.findOne({user: req.session.user.id})

    if(!checkCart){
        await Cart.create({
            products: [
                {
                    productId: produk._id,
                    quantity: quantity
                }
            ],
            user: req.session.user.id
        })
        // console.log("belum ada")
        return res.redirect(`/produk/detail/${produkId}`)
    }

    // console.log("Sudah ada")
    console.log(checkCart.products)
    checkCart.products.push({
        productId: produk._id,
        quantity: quantity
    })
    await checkCart.save()


    res.redirect(`/produk/detail/${produkId}`)
})