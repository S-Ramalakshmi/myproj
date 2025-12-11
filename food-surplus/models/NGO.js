const mongoose = require("mongoose");

const NGOSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: String,
  address: String
});

module.exports = mongoose.model("NGO", NGOSchema);
