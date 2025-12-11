const express = require("express");
const router = express.Router();
const Donation = require("../models/Donation");

router.post("/add", async (req, res) => {
  const donation = new Donation(req.body);
  await donation.save();
  res.send("Donation added");
});

router.get("/all", async (req, res) => {
  const donations = await Donation.find();
  res.json(donations);
});

module.exports = router;
