const mongoose = require("mongoose");

const workoutPlanSchema = new mongoose.Schema({
  memberId: mongoose.Types.ObjectId,
  trainerId: mongoose.Types.ObjectId,
  weekDayWisePlan: mongoose.Schema.Types.Mixed, // { Monday: ["Chest", "Triceps"], ... }
  notes: String,
});

module.exports = mongoose.model("WorkoutPlan", workoutPlanSchema);
