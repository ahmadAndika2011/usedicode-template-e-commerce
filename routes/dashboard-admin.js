const express = require("express")
const router = express.Router()

const dashboardAdmin = require("../controllers/dashboard-admin")

router.get("/dashboard-admin", dashboardAdmin.dashboardAdmin)

module.exports = router