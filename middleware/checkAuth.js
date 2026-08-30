// middleware/checkAuth.js
const checkAuth = (req, res, next) => {
  if (!req.session.user) {
    return res.redirect("/#newsletter")
  }
  next()  // lanjut ke controller kalau sudah login
}

module.exports = checkAuth