const mongoose = require("mongoose");

const dietPlanSchema = new mongoose.Schema({
  memberId: mongoose.Types.ObjectId,
  trainerId: mongoose.Types.ObjectId,
  dailyMealPlan: mongoose.Schema.Types.Mixed, // { Breakfast: "Oats", Lunch: ..., ... }
  calories: Number,
  macros: {
    carbs: String,
    protein: String,
    fat: String
  }
});

module.exports = mongoose.model("DietPlan", dietPlanSchema);
