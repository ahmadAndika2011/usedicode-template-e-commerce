const cron = require("node-cron")
const Order = require("../models/Order")

function jalankanCronOrder() {
    console.log("✅ Cron order status diaktifkan")

    cron.schedule("*/5 * * * * *", async () => {
        console.log("⏱️  Cron jalan, cek jam:", new Date().toISOString())

        try {
            const now = new Date()

            const orders = await Order.find({
                "products.status": "menunggu",
                "products.batasPembatalan": { $lte: now }
            })

            for (const order of orders) {
                let adaPerubahan = false

                order.products.forEach(item => {
                    if (item.status === "menunggu" && item.batasPembatalan <= now) {
                        item.status = "diproses"
                        adaPerubahan = true
                    }
                })

                if (adaPerubahan) {
                    await order.save()
                }
            }

            if (orders.length > 0) {
                console.log(`[CRON] Update status order selesai. ${orders.length} order diperbarui pada ${now}`)
            }
        } catch (err) {
            console.error("[CRON] Gagal update status order:", err)
        }
    })
}

module.exports = jalankanCronOrder