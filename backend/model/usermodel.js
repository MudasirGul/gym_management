const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: String,
  role: { type: String, enum: ["admin", "trainer", "member"], default: "member" },
  gymId: { type: mongoose.Schema.Types.ObjectId, ref: "Gym" },
  name: String,
  phone: String,
  profileImage: String,
});

module.exports = mongoose.model("User", userSchema);
