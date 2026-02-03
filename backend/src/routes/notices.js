const express = require("express");
const Notice = require("../models/Notice");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Admin: Get all notices for the authenticated admin's siteCode
router.get("/", authMiddleware, async (req, res) => {
  try {
    const notices = await Notice.find({ siteCode: req.siteCode }).sort({
      date: -1,
    });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Create notice
router.post("/", authMiddleware, async (req, res) => {
  const { title, description, pdf } = req.body;
  try {
    const notice = new Notice({
      title,
      description,
      pdf,
      date: new Date(),
      siteCode: req.siteCode,
    });
    await notice.save();
    res.status(201).json(notice);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Update notice
router.put("/:id", authMiddleware, async (req, res) => {
  const { title, description, pdf } = req.body;
  try {
    const notice = await Notice.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      { title, description, pdf },
      { new: true },
    );
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Admin: Delete notice
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const notice = await Notice.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode,
    });
    if (!notice) return res.status(404).json({ message: "Notice not found" });
    res.json({ message: "Notice deleted" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
