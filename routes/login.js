const express = require("express");
const router = express.Router();

const login = require("../controllers/login")

router.post("/login", login.loginPost)

router.get("/login/:email", login.loginEmail)

router.post("/login/:email", login.loginEmailPost)

module.exports = router