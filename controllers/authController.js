const crypto = require("crypto");
const db = require("../models");
const User = db.User;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const config = require("../config/config");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    const hashedPassword = bcrypt.hashSync(password, 8);

    const apiKey = crypto.randomBytes(24).toString("hex");

    const user = await User.create({
      username,
      password: hashedPassword,
      apiKey
    });

    // 🔥 INI YANG PENTING
    res.status(201).json({
      message: "Register berhasil",
      apiKey: user.apiKey
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// LOGIN
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ where: { username } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const passwordIsValid = bcrypt.compareSync(
      password,
      user.password
    );

    if (!passwordIsValid) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      config.jwtSecret,
      { expiresIn: "15m" }
    );

    res.json({
      token,
      apiKey: user.apiKey,
      role: user.role
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.me = async (req, res) => {
  try {
    const user = await User.findByPk(req.userId, {
      attributes: ["username", "role", "apiKey"]
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
