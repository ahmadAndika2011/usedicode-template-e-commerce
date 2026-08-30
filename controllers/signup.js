const { OAuth2Client } = require("google-auth-library");
const User = require("../models/User");
const client = new OAuth2Client(process.env.CLIENT_ID);

exports.signup = (req, res) => {
  console.log(process.env.CLIENT_ID)
  res.render("signup", {
    cid: process.env.CLIENT_ID,
  });
}

exports.signupGoogle = async (req, res) => {
  try {
    if(req.session.user){
        return res.redirect("/")
    }
    
    const { credential } = req.body;
    if (!credential) {
      return res.status(400).json({
        success: false,
        message: "Credential Google tidak ditemukan",
      });
    }

    const ticket = await client.verifyIdToken({
      idToken: credential,
      audience: process.env.CLIENT_ID,
    });

    const payload = ticket.getPayload();
    const googleId = payload.sub;
    const email = payload.email;
    const name = payload.name;
    const picture = payload.picture;

    const existingUser = await User.findOne({
      email: email,
    });

    if (existingUser) {
      return res.json({
        success: false,

        message: "Email ini sudah terdaftar. Silakan login.",
      });
    }

    req.session.googleSignup = {
      googleId: googleId,
      email: email,
      name: name,
      picture: picture,
    };

    res.json({
      success: true,

      email: email,
    });
  } catch (error) {
    console.error("Google signup error:", error);

    res.status(500).json({
      success: false,
      message: "Google signup gagal",
    });
  }
}

exports.signupComplete = async (req, res) => {
  try {
    const googleSignup = req.session.googleSignup;

    if (!googleSignup) {
      return res
        .status(401)
        .send("Session Google tidak ditemukan. Silakan signup ulang.");
    }

    const { username, password, no_hp, address } = req.body;
    if (!username || !no_hp || !address) {
      return res.status(400).send("Semua field harus diisi.");
    }

    const usernameExists = await User.findOne({
      username: username,
    });
    if (usernameExists) {
      return res.status(400).send("Username sudah digunakan.");
    }

    const user = await User.create({
      username: username,
      password: password,
      email: googleSignup.email,
      googleId: googleSignup.googleId,
      profilePicture: googleSignup.picture,
      no_hp: no_hp,
      address: address,
      role: "user",
    });

    delete req.session.googleSignup;

    req.session.user = {
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
      profilePicture: user.profilePicture,
    };
    res.redirect("/");
  } catch (error) {
    console.error("Complete signup error:", error);

    res.status(500).send("Terjadi kesalahan saat membuat akun.");
  }
}