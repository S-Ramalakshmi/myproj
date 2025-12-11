const mongoose = require("mongoose");

const DonationSchema = new mongoose.Schema({
  foodName: String,
  quantity: Number,
  expiryTime: String,
  location: String,
  donorId: String,
  status: { type: String, default: "available" }
});

module.exports = mongoose.model("Donation", DonationSchema);
