const Gym = require("../models/Gym");

exports.createGym = async (req, res) => {
  try {
    const { name, address, logo, subscriptionPlan } = req.body;
    const adminId = req.user.userId; // Coming from auth middleware

    const newGym = await Gym.create({
      name,
      address,
      logo,
      ownername,
      ownernumber,
      gymemail,
      gymid,
      subscriptionPlan,
      createdBy: adminId
    });

    res.status(201).json({ message: "Gym created successfully", gym: newGym });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
