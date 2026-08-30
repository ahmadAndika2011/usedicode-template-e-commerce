const express = require("express");
const router = express.Router();

const signup = require("../controllers/signup")

router.get("/signup", signup.signup);

router.post("/signup/google", signup.signupGoogle);

router.post("/signup/complete", signup.signupComplete);

module.exports = router;
