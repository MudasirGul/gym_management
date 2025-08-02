// controllers/authController.js
const User = require("../model/usermodel");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generatetoken");

exports.register = async (req, res) => {
  try {
    const { email, password, role, gymId, name, phone } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already registered" });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed, role, gymId, name, phone });

    const token = generateToken(user);
    res.status(201).json({ user, token });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = generateToken(user);
    res.status(200).json({ user, token });

  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
