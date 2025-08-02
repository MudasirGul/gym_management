const express = require("express");
const router = express.Router();
const { createGym } = require("../controllers/gymController");
const protect = require("../middleware/authMiddleware");

router.post("/create", protect, createGym); // 🛡️ Protected

module.exports = router;
