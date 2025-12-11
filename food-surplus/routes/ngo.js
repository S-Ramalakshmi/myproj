const express = require("express");
const router = express.Router();
const NGO = require("../models/NGO");

// Register NGO
router.post("/register", async (req, res) => {
  const { name, email, password, phone, address } = req.body;
  try {
    const ngo = new NGO({ name, email, password, phone, address });
    await ngo.save();
    res.json({ message: "NGO registered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// NGO Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const ngo = await NGO.findOne({ email });

    if (!ngo || ngo.password !== password) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({ message: "Login successful", ngo });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
