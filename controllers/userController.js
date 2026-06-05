const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const SECRET = "my_secret_key";

// Signup
async function handleSignup(req, res) {
  try {
    const result = await User.createUser(req.body);

    // بعد إنشاء المستخدم نرجع نبحث عنه
    const user = await User.findUser(req.body.email);

    // إنشاء التوكن مثل login
    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1h" });

    // تخزين التوكن في الكوكي
    res.cookie("token", token, { httpOnly: true });

    res.json({
      message: "Signup successful!",
      name: user.name
    });

    // إرجاع الاسم حتى يستطيع الـ frontend التحويل مباشرة
    // res.json({
    //   message: "Signup successful!",
    //   name: req.body.name
    // });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// Login
async function handleLogin(req, res) {
  try {
    const user = await User.findUser(req.body.email);
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const match = await bcrypt.compare(req.body.password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: "1h" });

    res.cookie("token", token, { httpOnly: true });

    // لاحظ هنا:
    // نرجّع اسم المستخدم عشان الواجهة تعرف تنقله للصفحة الجديدة
    res.json({
      message: "Login successful!",
      name: user.name
    });

  } catch (err) {
    res.status(500).json({ message: "Login error", error: err.message });
  }
}

// Middleware
function requireLogin(req, res, next) {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    jwt.verify(token, SECRET);
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
}

module.exports = {
  handleSignup,
  handleLogin,
  requireLogin
};
