const express = require("express");
const Scheme = require("../models/Scheme");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Admin: Get all schemes for the authenticated admin's siteCode
router.get("/", authMiddleware, async (req, res) => {
  try {
    const schemes = await Scheme.find({ siteCode: req.siteCode }).sort({
      createdAt: -1,
    });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Create scheme
router.post("/", authMiddleware, async (req, res) => {
  const { name, description, status, images } = req.body;
  try {
    const scheme = new Scheme({
      name,
      description,
      status,
      images,
      siteCode: req.siteCode,
      createdAt: new Date(),
    });
    await scheme.save();
    res.status(201).json(scheme);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Update scheme
router.put("/:id", authMiddleware, async (req, res) => {
  const { name, description, status, images } = req.body;
  try {
    const scheme = await Scheme.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      { name, description, status, images },
      { new: true },
    );
    if (!scheme) return res.status(404).json({ message: "Scheme not found" });
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Delete scheme
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const scheme = await Scheme.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!scheme) return res.status(404).json({ message: "Scheme not found" });
    res.json({ message: "Scheme deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
