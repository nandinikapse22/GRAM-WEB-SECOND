const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const Gallery = require("../models/Gallery");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

// Configure multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/images/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});
const upload = multer({ storage });

// Admin: Get all gallery images for the authenticated admin's siteCode
router.get('/', authMiddleware, async (req, res) => {
  try {
    const images = await Gallery.find({ siteCode: req.siteCode }).sort({ createdAt: -1 });
    res.json(images);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Upload image
router.post('/', authMiddleware, upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  try {
    const image = new Gallery({
      title: req.body.title || 'Gallery Image',
      image: '/uploads/images/' + req.file.filename,
      siteCode: req.siteCode
    });
    await image.save();
    res.status(201).json(image);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Update image
router.put('/:id', authMiddleware, async (req, res) => {
  const { title } = req.body;
  try {
    const image = await Gallery.findOneAndUpdate(
      { _id: req.params.id, siteCode: req.siteCode },
      { title },
      { new: true }
    );
    if (!image) return res.status(404).json({ message: 'Image not found' });
    res.json(image);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: Delete image
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const image = await Gallery.findOneAndDelete({
      _id: req.params.id,
      siteCode: req.siteCode
    });
    if (!image) return res.status(404).json({ message: 'Image not found' });
    
    // Delete file from uploads
    const filePath = path.join(process.cwd(), image.image);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    
    res.json({ message: 'Image deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
