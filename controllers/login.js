const User = require("../models/User")

exports.loginPost = async (req, res) => {
    const {email} = req.body
    
    const user = await User.findOne({email: email}) || null
    if(user === null){
        console.log("user null")
        res.redirect("/")
    }
    
    res.redirect(`/login/${email}`)
}

exports.loginEmail = (req, res) => {
    const {email} = req.params

    res.render("login", {email})
}

exports.loginEmailPost = async (req, res) => {
    const {email} = req.params

    const {email_user, password} = req.body

    const user = await User.findOne({email: email_user, password: password})
    if(user === null){
        console.log("user null")
        res.redirect("/")
    }

    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      profilePicture: user.profilePicture,
    };

    res.redirect("/")
}