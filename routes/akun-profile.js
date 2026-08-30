const express = require("express")
const router = express.Router()

const User = require("../models/User")

router.get("/akun/:email", async (req, res) => {
    const {email} = req.params

    const user = await User.findOne({email: email}) || null

    if(user === null){
        return res.redirect("/")
    }

    res.render("akun-profile", {user})
})

router.post("/akun/:email/edit", async (req, res) => {
    const {email} = req.params

    const {
        username,
        no_hp,
        address
    } = req.body

    const user = await User.findOne({email: email})
    user.username = username
    user.no_hp = no_hp
    user.address = address

    await user.save()

    console.log(username)
    console.log(no_hp)
    console.log(address)

    res.redirect(`/akun/${email}`)
})

router.post("/akun/:email/logout", async (req, res) => {
    const {email} = req.params

    req.session.destroy((err) => {
        if (err) {
            console.log(err);
            return res.redirect(`/akun/${req.params.email}`);
        }

        res.clearCookie("ecommerce_session");
        
        res.clearCookie("ecommerce_session");
        return res.redirect("/");
    });
})

module.exports = router
