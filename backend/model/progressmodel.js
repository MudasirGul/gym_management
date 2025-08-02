const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  memberId: mongoose.Types.ObjectId,
  date: Date,
  weight: Number,
  bodyFat: Number,
  muscleMass: Number,
  strengthLevel: String
});


module.exports = mongoose.model("Progress", progressSchema);
